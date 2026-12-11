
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

export function buildSet(questionBank, progress, setKey, curatedSets = {}) {
  const state = progress || emptyProgress();
  const [kind, id] = setKey.split(":");
  if (kind === "statutory" || kind === "map") {
    return (curatedSets[id]?.questionIds || []).map(questionId => ({
      questionId, revision: questionBank[questionId].revision,
    }));
  }
  return Object.values(questionBank).filter(question => {
    if (setKey === "missed") return state.missed[question.id] === question.revision;
    if (setKey === "recall") return state.recallReview[question.id] === question.revision;
    if (setKey === "case:handover") return question.id === "three-questions-at-handover-scenario";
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

// A readwrite transaction sees the preceding tab's committed answer, even
// when the browser has not yet delivered that tab's localStorage update.
export function claimFirstAnswer(database, key, answer) {
  return new Promise((resolve, reject) => {
    const open = database.open("saudi-atlas-practice", 1);
    open.onupgradeneeded = () => open.result.createObjectStore("answers");
    open.onerror = () => reject(open.error);
    open.onblocked = () => {
      open.onsuccess = () => open.result.close();
      reject(new Error("Another tab is blocking practice storage"));
    };
    open.onsuccess = () => {
      const db = open.result;
      if (!db.objectStoreNames.contains("answers")) {
        db.close();
        reject(new Error("Practice answer storage is unavailable"));
        return;
      }
      const transaction = db.transaction("answers", "readwrite");
      const answers = transaction.objectStore("answers");
      const lookup = answers.get(key);
      let saved;
      lookup.onsuccess = () => {
        saved = lookup.result;
        if (!saved) answers.add(answer, key);
      };
      transaction.oncomplete = () => {
        db.close();
        resolve({ answer: saved || answer, first: !saved });
      };
      transaction.onabort = () => {
        db.close();
        reject(transaction.error);
      };
    };
  });
}

const record = value => value !== null && typeof value === "object" && !Array.isArray(value);
const strings = values => Array.isArray(values) && values.every(value => typeof value === "string");
const revisionNumber = value => Number.isInteger(value) && value > 0;
const validQueue = queue => record(queue) && Object.values(queue).every(revisionNumber);

function validSession(session) {
  return record(session) && typeof session.id === "string" && typeof session.setKey === "string"
    && Array.isArray(session.items) && Number.isInteger(session.cursor)
    && session.cursor >= 0 && session.cursor <= session.items.length
    && session.items.every(item => record(item) && typeof item.questionId === "string"
      && revisionNumber(item.revision) && (item.outcome === undefined || outcomes.has(item.outcome))
      && (item.selected === undefined || typeof item.selected === "string"));
}

function validProgress(state) {
  return state?.version === VERSION
    && (state.lastLesson === null || typeof state.lastLesson === "string")
    && strings(state.bookmarks) && strings(state.studied)
    && validQueue(state.missed) && validQueue(state.recallReview)
    && Array.isArray(state.sessions) && state.sessions.every(validSession);
}

export function createProgressStore(storage) {
  let memory = emptyProgress();
  let persistent = Boolean(storage);
  let unreadable = null;
  function load() {
    if (!persistent) return memory;
    try {
      const raw = storage.getItem(STORAGE_KEY);
      if (raw == null) {
        memory = emptyProgress();
        unreadable = null;
      } else {
        if (raw === unreadable) return memory;
        let parsed;
        try { parsed = JSON.parse(raw); } catch { parsed = null; }
        unreadable = validProgress(parsed) ? null : raw;
        memory = unreadable === null ? parsed : emptyProgress();
      }
    } catch { persistent = false; }
    return memory;
  }
  return {
    get persistent() { return persistent; },
    get unreadable() { return unreadable !== null; },
    load,
    save(state) {
      load();
      memory = state;
      if (persistent && unreadable === null) {
        try { storage.setItem(STORAGE_KEY, JSON.stringify(state)); }
        catch { persistent = false; }
      }
    },
    resetUnreadable() {
      if (!persistent || unreadable === null) return false;
      try {
        if (storage.getItem(STORAGE_KEY) !== unreadable) return false;
        storage.removeItem(STORAGE_KEY);
        unreadable = null;
        memory = emptyProgress();
        return true;
      } catch { persistent = false; return false; }
    },
  };
}
