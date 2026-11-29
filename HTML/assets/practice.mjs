
import { applyAction, buildSet, createProgressStore, reconcileProgress, summarize } from "./progress.mjs";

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

let study;
let activeId;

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

function commit(action) {
  const result = applyAction(current(), action);
  store.save(result);
  notice.hidden = store.persistent;
  updateBookmarkMarks(result);
  return result;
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
  document.querySelector("[data-lesson-practice]").append(link("Practise this lesson", practiceUrl("set", "lesson:" + id)));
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
  const collection = { lesson: study.lessons, topic: study.topics, stage: study.stages }[kind];
  return collection?.[id]?.title || "Practice";
}

const incomplete = session => session.cursor < session.items.length;

function renderResume() {
  const state = current();
  const active = state.sessions.findLast(incomplete);
  const last = study.lessons[state.lastLesson];
    resumePanel.replaceChildren();
    resumePanel.hidden = !active && !last;
    if (resumePanel.hidden) return;
  resumePanel.append(heading("Continue revision"));
  if (last) resumePanel.append(link(last.title, lessonUrl(state.lastLesson)));
  if (active) resumePanel.append(link("Resume " + setName(active.setKey), practiceUrl("session", active.id)));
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
  const active = state.sessions.filter(incomplete).reverse();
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
  if (last) revisionPage.append(link("Resume " + last.title, lessonUrl(state.lastLesson), "button secondary"));
  section("Unfinished practice", active.map(session => link("Resume " + setName(session.setKey), practiceUrl("session", session.id))), "No unfinished sets.");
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
      const status = { incorrect: "Incorrect", correct: "Correct", recalled: "Recalled", review: "Review again", skipped: "Skipped" };
      review.append(element("summary", status[item.outcome] + " · " + question.prompt));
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

  const finish = (outcome, selected) => {
    const progress = commit({ type: "answer", id: session.id, index, outcome, selected });
    if (outcome === "correct" || outcome === "incorrect") {
      const feedback = element("div", null, { class: "feedback", role: "status" });
      const feedbackTitle = heading(outcome === "correct" ? "Correct" : "Incorrect", 3);
      const answered = progress.sessions.find(item => item.id === session.id);
      const nextLabel = answered && incomplete(answered) ? "Next question" : "See results";
      feedback.append(feedbackTitle, explainAnswer(question, selected), button(nextLabel, renderSession));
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

function initPractice() {
  const params = new URL(location.href).searchParams;
  activeId = params.get("session");
  const setKey = params.get("set");
  if (!activeId && setKey) {
    const items = buildSet(study.questions, current(), setKey);
    if (!items.length) {
      practicePage.replaceChildren(element("p", "No questions in this set."),
        link("Choose another set", url("practice/index.html")));
      return;
    }
    activeId = globalThis.crypto?.randomUUID?.() || (Date.now() + "-" + Math.random().toString(36).slice(2));
    commit({ type: "start", id: activeId, setKey, items });
    history.replaceState(null, "", practiceUrl("session", activeId));
  }
  if (activeId) renderSession();
}

function refreshPanels() {
  if (!study) return;
  if (revisionPage) renderRevision();
  if (resumePanel) renderResume();
}

const refreshMarks = () => updateBookmarkMarks(current());
refreshMarks();
window.addEventListener("pageshow", event => {
  refreshMarks();
  if (event.persisted) refreshPanels();
});
window.addEventListener("storage", () => {
  refreshMarks();
  refreshPanels();
});
notice.hidden = store.persistent;
if (lessonPage) renderLesson();

if (practicePage || revisionPage || resumePanel) {
  try {
    const data = await fetch(url("data/study.json"));
    if (!data.ok) throw new Error("Study catalogue unavailable");
    study = await data.json();
    if (practicePage || revisionPage) {
      store.save(current());
      notice.hidden = store.persistent;
    }
    if (practicePage) initPractice();
    refreshPanels();
  } catch {
    (practicePage || revisionPage)?.replaceChildren(element("p", "Study data could not load. Reload the page to try again."));
  }
}
