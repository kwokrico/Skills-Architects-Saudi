
const STORAGE_KEY = "saudi-atlas-progress";
const VERSION = 1;
const outcomes = new Set(["correct", "incorrect", "recalled", "review", "skipped"]);

export function emptyProgress() {
  return { version: VERSION, lastLesson: null, bookmarks: [], studied: [], sessions: [], missed: {}, recallReview: {} };
}

function nextItem(items) {
  const index = items.findIndex(item => !item.outcome && !item.availability);
  return index === -1 ? items.length : index;
}

export function applyAction(state = emptyProgress(), action) {
  if (action.type === "visit") return { ...state, lastLesson: action.lessonId };
  if (action.type === "bookmark" || action.type === "studied") {
    const key = action.type === "bookmark" ? "bookmarks" : "studied";
    const values = state[key];
    return {
      ...state,
      [key]: values.includes(action.lessonId)
        ? values.filter(id => id !== action.lessonId)
        : [...values, action.lessonId],
    };
  }
  if (action.type === "start") {
    if (!action.items.length || state.sessions.some(session => session.id === action.id)) return state;
    const session = { id: action.id, setKey: action.setKey, items: action.items, cursor: 0 };
    return { ...state, sessions: [...state.sessions, session] };
  }
  if (action.type !== "answer" || !outcomes.has(action.outcome)) return state;
  const session = state.sessions.find(item => item.id === action.id);
  const current = session?.items[action.index];
  if (!current || session.cursor !== action.index || current.outcome || current.availability) return state;

  const items = session.items.map((item, index) => index === action.index
    ? { ...item, outcome: action.outcome, selected: action.selected } : item);
  const missed = { ...state.missed };
  const recallReview = { ...state.recallReview };
  if (action.outcome === "incorrect") missed[current.questionId] = current.revision;
  if (action.outcome === "correct") delete missed[current.questionId];
  if (action.outcome === "review") recallReview[current.questionId] = current.revision;
  if (action.outcome === "recalled") delete recallReview[current.questionId];

  return {
    ...state, missed, recallReview,
    sessions: state.sessions.map(item => item.id === session.id ? { ...item, items, cursor: nextItem(items) } : item),
  };
}

export function reconcileProgress(state, questionBank) {
  const currentQueue = queue => Object.fromEntries(
    Object.entries(queue).filter(([id, revision]) => questionBank[id]?.revision === revision),
  );
  return {
    ...state, missed: currentQueue(state.missed), recallReview: currentQueue(state.recallReview),
    sessions: state.sessions.map(session => {
      const items = session.items.map(item => {
        const published = questionBank[item.questionId];
        const availability = !published ? "withdrawn" : published.revision !== item.revision ? "updated" : undefined;
        return { ...item, availability };
      });
      return { ...session, items, cursor: nextItem(items) };
    }),
  };
}

export function buildSet(questionBank, progress, setKey) {
  const state = progress || emptyProgress();
  const [kind, id] = setKey.split(":");
  return Object.values(questionBank).filter(question => {
    if (setKey === "missed") return state.missed[question.id] === question.revision;
    if (setKey === "recall") return state.recallReview[question.id] === question.revision;
    if (setKey === "case:handover") return question.lessonId === "three-questions-at-handover" && question.type === "scenario";
    if (kind === "lesson") return question.lessonId === id;
    if (kind === "topic") return question.topicIds.includes(id);
    if (kind === "stage") return question.stageIds.includes(Number(id));
    return false;
  }).map(question => ({ questionId: question.id, revision: question.revision }));
}

export function summarize(session) {
  const summary = { correct: 0, incorrect: 0, skipped: 0, recalled: 0, review: 0, unavailable: 0 };
  for (const item of session.items) {
    if (item.outcome) summary[item.outcome]++;
    else if (item.availability) summary.unavailable++;
  }
  return { ...summary, attempted: summary.correct + summary.incorrect };
}

function validProgress(state) {
  return state?.version === VERSION
    && Array.isArray(state.bookmarks) && Array.isArray(state.studied)
    && state.missed && typeof state.missed === "object"
    && state.recallReview && typeof state.recallReview === "object"
    && Array.isArray(state.sessions)
    && state.sessions.every(session => session && typeof session.id === "string"
      && Array.isArray(session.items) && session.items.every(item => item && typeof item.questionId === "string"
        && (!item.outcome || outcomes.has(item.outcome))));
}

export function createProgressStore(storage) {
  let memory = emptyProgress();
  let persistent = Boolean(storage);
  return {
    get persistent() { return persistent; },
    load() {
      if (persistent) {
        try {
          const text = storage.getItem(STORAGE_KEY);
          if (text) {
            let stored;
            try { stored = JSON.parse(text); } catch { stored = null; }
            memory = validProgress(stored) ? stored : emptyProgress();
          } else memory = emptyProgress();
        } catch { persistent = false; }
      }
      return memory;
    },
    save(state) {
      memory = state;
      if (persistent) {
        try { storage.setItem(STORAGE_KEY, JSON.stringify(state)); }
        catch { persistent = false; }
      }
    },
  };
}
