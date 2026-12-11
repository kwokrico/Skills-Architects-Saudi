
import { applyAction, buildSet, claimFirstAnswer, createProgressStore, reconcileProgress, summarize } from "./progress.mjs";

const root = new URL(document.body.dataset.root, location.href);
const url = path => new URL(path, root).href;
const lessonUrl = id => url("lessons/" + id + "/index.html");
const practiceUrl = (kind, value) => url("practice/index.html?" + new URLSearchParams({ [kind]: value }));
const store = createProgressStore((() => {
  try { return window.localStorage; } catch { return null; }
})());
const lessonPage = document.querySelector("[data-lesson]");
const practicePage = document.querySelector("[data-practice]");
const revisionPage = document.querySelector("[data-revision]");
const resumePanel = document.querySelector("[data-resume]");
const notice = document.querySelector("[data-storage-notice]");
const temporaryProgressMessage = notice.textContent;
const unreadableNotice = document.querySelector("[data-unreadable-notice]");
const outcomeLabels = { incorrect: "Incorrect", correct: "Correct", recalled: "Recalled", review: "Review again", skipped: "Skipped" };

let study;
let activeId;
let singleTabOnly = false;

function element(tag, text, attributes = {}) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, value);
  return node;
}

const link = (title, href, classes = "") => element("a", title, { href, class: classes });
const button = (title, action, classes = "button") => {
  const control = element("button", title, { type: "button", class: classes });
  control.addEventListener("click", action);
  return control;
};
const heading = (title, level = 2) => element("h" + level, title);

function current() {
  const state = store.load();
  return study ? reconcileProgress(state, study.questions) : state;
}

function refreshStorageNotice() {
  notice.textContent = singleTabOnly && store.persistent
    ? "This browser couldn’t coordinate answers across tabs. Use one tab for this practice session."
    : temporaryProgressMessage;
  notice.hidden = (store.persistent && !singleTabOnly) || store.unreadable;
  unreadableNotice.hidden = !store.unreadable;
}

function withProgressLock(update) {
  return navigator.locks ? navigator.locks.request("saudi-atlas-progress", update) : update();
}

function commit(action) {
  const before = current();
  const state = applyAction(before, action);
  const changed = state !== before;
  if (changed) store.save(state);
  refreshStorageNotice();
  updateBookmarkMarks(state);
  return { state, changed };
}

function commitAnswer(action) {
  return withProgressLock(async () => {
    const session = current().sessions.find(item => item.id === action.id);
    const item = session?.items[action.index];
    if (!item || item.outcome || item.availability || !store.persistent || store.unreadable) return commit(action);

    let claim;
    try {
      const key = [action.id, action.index, item.questionId, item.revision];
      claim = await claimFirstAnswer(window.indexedDB, key, { outcome: action.outcome, selected: action.selected });
    } catch {
      singleTabOnly = true;
      return commit(action);
    }
    const result = commit({ ...action, ...claim.answer });
    return { ...result, changed: claim.first };
  });
}

function updateBookmarkMarks(state) {
  for (const mark of document.querySelectorAll("[data-saved]")) mark.hidden = !state.bookmarks.includes(mark.dataset.saved);
}

function renderLesson() {
  const id = lessonPage.dataset.lesson;
  const actions = lessonPage.querySelector("[data-lesson-actions]");
  const refresh = () => {
    const saved = current();
    bookmark.textContent = saved.bookmarks.includes(id) ? "Bookmarked" : "Bookmark lesson";
    bookmark.setAttribute("aria-pressed", String(saved.bookmarks.includes(id)));
    studied.textContent = saved.studied.includes(id) ? "Studied" : "Mark studied";
    studied.setAttribute("aria-pressed", String(saved.studied.includes(id)));
  };
  const bookmark = button("Bookmark lesson", () => { commit({ type: "bookmark", lessonId: id }); refresh(); }, "button secondary");
  const studied = button("Mark studied", () => { commit({ type: "studied", lessonId: id }); refresh(); }, "button secondary");
  actions.append(bookmark, studied);
  actions.hidden = false;
  const practice = link("Practise this lesson", practiceUrl("set", "lesson:" + id), "button");
  document.querySelector("[data-lesson-practice]").append(practice);
  const recall = lessonPage.querySelector("[data-lesson-recall]");
  const startWithScenario = () => {
    if (recall.open) {
      const target = new URL(practice.href);
      target.searchParams.set("first", "scenario");
      practice.href = target.href;
    }
  };
  recall.addEventListener("toggle", startWithScenario);
  startWithScenario();
  commit({ type: "visit", lessonId: id });
  refresh();
  window.addEventListener("pageshow", refresh);
  window.addEventListener("storage", refresh);
}

function setName(key) {
  if (key === "missed") return "Missed questions";
  if (key === "recall") return "Recall cards to review";
  if (key === "case:handover") return "Fictional hotel handover";
  const [kind, id] = key.split(":");
  const collection = { lesson: study.lessons, topic: study.topics, stage: study.stages,
    statutory: study.statutoryViews, map: study.mapSets }[kind];
  return collection?.[id]?.title || "Practice";
}

const incomplete = session => session.cursor < session.items.length;

function primaryPractice(sessions) {
  return sessions.findLast(session => incomplete(session) && session.setKey.startsWith("case:"))
    || sessions.findLast(incomplete);
}

function resumeLink(session, primary = false) {
  const label = session.setKey === "case:handover" ? "Resume hotel handover practice" : "Resume " + setName(session.setKey);
  return link(label, practiceUrl("session", session.id), primary ? "button" : "");
}

function continuePractice(panel, session, lastId) {
  panel.classList.add("continue-practice");
  panel.replaceChildren(heading("Continue revision"), resumeLink(session, true));
  const last = study.lessons[lastId];
  if (last) {
    const label = lastId === "reading-a-project-brief" ? "Reopen the project brief lesson" : "Reopen lesson · " + last.title;
    panel.append(link(label, lessonUrl(lastId)));
  }
}

function renderResume() {
  const state = current();
  const active = primaryPractice(state.sessions);
  const last = study.lessons[state.lastLesson];
  resumePanel.hidden = !active && !last;
  if (active) {
    document.querySelector(".hero").before(resumePanel);
    continuePractice(resumePanel, active, state.lastLesson);
  } else {
    document.querySelector(".guide-grid").after(resumePanel);
    resumePanel.classList.remove("continue-practice");
    resumePanel.replaceChildren();
    if (last) resumePanel.append(heading("Continue revision"), link(last.title, lessonUrl(state.lastLesson)));
  }
}

function questionSources(question) {
  const list = element("ul", null, { class: "source-links" });
  for (const id of question.sourceIds) {
    const row = element("li");
    const source = link(study.sourceTitles[id], url("reference/sources/" + id + "/index.html"));
    source.dataset.source = id;
    row.append(source);
    list.append(row);
  }
  return list;
}

function focusTitle(title) {
  title.tabIndex = -1;
  title.focus();
}

function explainAnswer(question, selected) {
  const explanation = element("div");
  const chosenFeedback = question.wrongChoiceFeedback?.[selected];
  if (chosenFeedback) explanation.append(element("p", chosenFeedback));
  explanation.append(element("p", question.type === "recall" ? question.reveal : question.reasoning));
  if (question.checks?.length) {
    const list = element("dl", null, { class: "answer-checks" });
    for (const check of question.checks) {
      const item = element("div");
      item.append(element("dt", check.title), element("dd", check.text));
      list.append(item);
    }
    explanation.append(list);
  }
  explanation.append(questionSources(question));
  return explanation;
}

function renderRevision() {
  const state = current();
  const primary = primaryPractice(state.sessions);
  const last = study.lessons[state.lastLesson];
  const foundBookmarks = state.bookmarks.filter(id => study.lessons[id]);
  const topics = new Set(state.studied.flatMap(id => study.lessons[id]?.topicIds || []));
  const missed = Object.keys(state.missed).length;
  const recall = Object.keys(state.recallReview).length;
  const history = state.sessions.filter(session => !incomplete(session)).reverse();
  const section = (title, links, emptyText) => {
    const wrapper = element("section");
    const list = element("ul", null, { class: "revision-list" });
    for (const item of links) {
      const row = element("li");
      row.append(item);
      list.append(row);
    }
    wrapper.append(heading(title), links.length ? list : element("p", emptyText));
    revisionPage.append(wrapper);
  };

  revisionPage.replaceChildren();
  if (primary) {
    const panel = element("section");
    continuePractice(panel, primary, state.lastLesson);
    revisionPage.append(panel);
    const others = state.sessions.filter(session => session !== primary && incomplete(session)).reverse();
    if (others.length) section("Other unfinished practice", others.map(session => resumeLink(session)));
  } else {
    if (last) revisionPage.append(link("Resume " + last.title, lessonUrl(state.lastLesson), "button secondary"));
    section("Unfinished practice", [], "No unfinished sets.");
  }
  section("Review queues", [
    ...(missed ? [link("Retry missed questions (" + missed + ")", practiceUrl("set", "missed"))] : []),
    ...(recall ? [link("Review recall cards (" + recall + ")", practiceUrl("set", "recall"))] : []),
  ], "Questions to review will appear here.");
  section("Bookmarks", foundBookmarks.map(id => link(study.lessons[id].title, lessonUrl(id))), "No bookmarked lessons yet.");
  section("Topics studied", [...topics].map(id => link(study.topics[id].title, url("topics/" + id + "/index.html"))), "Mark a lesson studied to add its topics.");
  section("Completed sessions", history.map(session => {
    const score = summarize(session);
    return link(setName(session.setKey) + " · " + score.correct + "/" + score.attempted + " scored",
      practiceUrl("session", session.id));
  }), "Results will appear here after your first practice set.");
}

function renderSummary(session) {
  const score = summarize(session);
  const title = heading("Session results");
  const values = element("dl", null, { class: "score-grid" });
  for (const [label, count] of [
    ["Correct / attempted", score.correct + " / " + score.attempted],
    ["Skipped", score.skipped], ["Recall · recalled", score.recalled],
    ["Recall · review again", score.review], ["Unavailable and unscored", score.unavailable],
  ]) {
    const item = element("div");
    item.append(element("dt", label), element("dd", String(count)));
    values.append(item);
  }
  practicePage.replaceChildren(title, values);
  const reviewList = element("ol", null, { class: "session-review" });
  for (const item of session.items) {
    const row = element("li");
    if (item.availability) {
      row.textContent = "Question " + item.availability + (item.outcome ? " · saved result: " + item.outcome : " · unscored");
    } else {
      const question = study.questions[item.questionId];
      const review = element("details");
      review.append(element("summary", outcomeLabels[item.outcome] + " · " + question.prompt));
      review.append(explainAnswer(question, item.selected));
      row.append(review);
    }
    reviewList.append(row);
  }
  practicePage.append(reviewList, link("My Revision", url("revision/index.html"), "button secondary"));
  focusTitle(title);
}

function renderQuestion(session) {
  const index = session.cursor;
  const question = study.questions[session.items[index].questionId];
  const title = heading(question.prompt);
  const content = element("div", null, { class: "practice-card" });
  content.append(element("p", setName(session.setKey) + " · " + (index + 1) + " of " + session.items.length, { class: "metadata" }), title);
  if (question.setup) content.append(element("p", question.setup));
  for (const card of question.evidenceCards || []) {
    const details = element("details", null, { class: "evidence-card" });
    details.append(element("summary", card.title), element("p", card.text));
    content.append(details);
  }

  let submitting = false;
  const finish = async (outcome, selected) => {
    if (submitting) return;
    submitting = true;
    const { state, changed } = await commitAnswer({ type: "answer", id: session.id, index, outcome, selected });
    const answered = state.sessions.find(item => item.id === session.id);
    const saved = answered?.items[index];
    if (!saved?.outcome || saved.availability) return renderSession();
    if (!changed || saved.outcome === "correct" || saved.outcome === "incorrect") {
      const feedback = element("div", null, { class: "feedback", role: "status" });
      const feedbackTitle = heading(outcomeLabels[saved.outcome], 3);
      feedback.append(feedbackTitle);
      if (!changed) {
        feedback.append(element("p", "You already answered this question in another tab."));
        const choice = question.choices?.find(option => option.id === saved.selected);
        if (choice) feedback.append(element("p", "Saved answer: " + choice.text));
      }
      const nextLabel = incomplete(answered) ? "Next question" : "See results";
      feedback.append(explainAnswer(question, saved.selected), button(nextLabel, renderSession));
      form.remove();
      skip.remove();
      content.append(feedback);
      focusTitle(feedbackTitle);
    } else renderSession();
  };
  const form = element("form");
  const skip = button("Skip question", () => finish("skipped"), "button secondary");
  if (question.type === "recall") {
    const reveal = button("Reveal answer", () => {
      const answer = element("div", null, { class: "feedback" });
      const answerTitle = heading("Recall answer", 3);
      answer.append(answerTitle, element("p", question.reveal), questionSources(question),
        button("Recalled", () => finish("recalled")), button("Review again", () => finish("review"), "button secondary"));
      reveal.replaceWith(answer);
      focusTitle(answerTitle);
    });
    form.append(reveal);
  } else {
    const fieldset = element("fieldset", null, { class: "choices" });
    fieldset.append(element("legend", "Choose one answer"));
    for (const choice of question.choices) {
      const option = element("input", null, { type: "radio", name: "answer", value: choice.id, required: "" });
      const label = element("label");
      label.append(option, document.createTextNode(choice.text));
      fieldset.append(label);
    }
    form.append(fieldset, element("button", "Submit answer", { type: "submit", class: "button" }));
    form.addEventListener("submit", event => {
      event.preventDefault();
      const id = new FormData(form).get("answer");
      if (id) finish(id === question.correctChoiceId ? "correct" : "incorrect", id);
    });
  }
  content.append(form, skip);
  practicePage.replaceChildren(content);
  focusTitle(title);
}

function renderSession() {
  const session = current().sessions.find(item => item.id === activeId);
  if (!session) {
    practicePage.replaceChildren(element("p", "This session is unavailable in this browser."),
      link("Choose a practice set", url("practice/index.html")));
  } else if (incomplete(session)) renderQuestion(session);
  else renderSummary(session);
}

async function initPractice() {
  const params = new URL(location.href).searchParams;
  activeId = params.get("session");
  const setKey = params.get("set");
  if (!activeId && setKey) {
    const curatedSets = setKey.startsWith("map:") ? study.mapSets : study.statutoryViews;
    const items = buildSet(study.questions, current(), setKey, curatedSets);
    if (setKey.startsWith("lesson:") && params.get("first") === "scenario") {
      const scenario = items.findIndex(item => study.questions[item.questionId].type === "scenario");
      if (scenario > 0) items.unshift(...items.splice(scenario, 1));
    }
    if (!items.length) {
      practicePage.replaceChildren(element("p", "No questions in this set."),
        link("Choose another set", url("practice/index.html")));
      return;
    }
    activeId = globalThis.crypto?.randomUUID?.() || (Date.now() + "-" + Math.random().toString(36).slice(2));
    await withProgressLock(() => commit({ type: "start", id: activeId, setKey, items }));
    history.replaceState(null, "", practiceUrl("session", activeId));
  }
  if (activeId) renderSession();
}

function refreshPanels() {
  if (!study) return;
  if (revisionPage) renderRevision();
  if (resumePanel) renderResume();
}

const refreshMarks = () => {
  updateBookmarkMarks(current());
  refreshStorageNotice();
};
refreshMarks();
window.addEventListener("pageshow", event => {
  refreshMarks();
  if (event.persisted) refreshPanels();
});
window.addEventListener("storage", () => {
  refreshMarks();
  refreshPanels();
});
unreadableNotice.querySelector("[data-reset-progress]").addEventListener("click", async () => {
  if (!window.confirm("Delete the unreadable progress and start again in this browser?")) return;
  const reset = await withProgressLock(() => store.resetUnreadable());
  if (reset) location.reload();
  else {
    refreshMarks();
    if (!store.persistent) unreadableNotice.querySelector("p").textContent = "Reset failed. Your original record is preserved. Reload to try again.";
    refreshPanels();
  }
});
if (lessonPage) renderLesson();

if (practicePage || revisionPage || resumePanel) {
  try {
    const data = await fetch(url("data/study.json"));
    if (!data.ok) throw new Error("Study catalogue unavailable");
    study = await data.json();
    if (practicePage) await initPractice();
    refreshPanels();
  } catch {
    (practicePage || revisionPage)?.replaceChildren(element("p", "Study data could not load. Reload the page to try again."));
    if (resumePanel) {
      const state = store.load();
      if (state.lastLesson || state.sessions.length || state.bookmarks.length || state.studied.length) {
        resumePanel.hidden = false;
        resumePanel.replaceChildren(heading("Continue revision"), element("p", "Your revision links couldn’t load."),
          button("Reload page", () => location.reload(), "button secondary"));
      }
    }
  }
}
