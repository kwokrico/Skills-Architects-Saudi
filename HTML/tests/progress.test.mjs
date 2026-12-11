
import assert from "node:assert/strict";
import test from "node:test";
import { applyAction, buildSet, createProgressStore, reconcileProgress, summarize } from "../assets/progress.mjs";

const bank = {
  hotel: { id: "hotel", type: "scenario", revision: 1, lessonId: "three-questions-at-handover", topicIds: ["sa-practical-completion-snagging"], stageIds: [6] },
  brief: { id: "brief", type: "recall", revision: 1, lessonId: "reading-a-project-brief", topicIds: ["sa-building-programming"], stageIds: [1] },
};
const start = (state, id, setKey = "stage:6", items = buildSet(bank, state, setKey)) =>
  applyAction(state, { type: "start", id, setKey, items });
const answer = (state, id, index, outcome, selected) =>
  applyAction(state, { type: "answer", id, index, outcome, selected });
const ref = id => ({ questionId: id, revision: 1 });
const readWriteStorage = () => {
  const data = new Map();
  return { getItem: key => data.get(key), setItem: (key, value) => data.set(key, value) };
};

test("retry preserves the first incorrect result", () => {
  let state = answer(start(undefined, "first"), "first", 0, "incorrect", "snags");
  assert.deepEqual(buildSet(bank, state, "missed"), [ref("hotel")]);
  state = answer(start(state, "retry", "missed"), "retry", 0, "correct", "trace");
  assert.deepEqual(buildSet(bank, state, "missed"), []);
  assert.equal(summarize(state.sessions[0]).incorrect, 1);
  assert.equal(summarize(state.sessions[1]).correct, 1);
});

test("skip and recall do not change attempted", () => {
  let state = start(undefined, "mixed", "case:handover", [ref("hotel"), ref("brief")]);
  state = answer(state, "mixed", 0, "skipped");
  state = answer(state, "mixed", 1, "review");
  assert.equal(summarize(state.sessions[0]).attempted, 0);
  assert.equal(summarize(state.sessions[0]).skipped, 1);
  assert.equal(summarize(state.sessions[0]).review, 1);
  assert.deepEqual(buildSet(bank, state, "missed"), []);
  assert.deepEqual(buildSet(bank, state, "recall"), [ref("brief")]);
  state = answer(start(state, "recall-retry", "recall"), "recall-retry", 0, "recalled");
  assert.deepEqual(buildSet(bank, state, "recall"), []);
});

test("repeat submit records one result", () => {
  const state = answer(start(undefined, "once"), "once", 0, "incorrect", "snags");
  assert.strictEqual(answer(state, "once", 0, "correct", "trace"), state);
  assert.equal(summarize(state.sessions[0]).attempted, 1);
});

test("reload finds the next unanswered item", () => {
  const storage = readWriteStorage();
  const state = answer(start(undefined, "mixed", "case:handover", [ref("hotel"), ref("brief")]), "mixed", 0, "correct");
  createProgressStore(storage).save(state);
  assert.equal(createProgressStore(storage).load().sessions[0].cursor, 1);
});

test("withdrawn revision clears retry and preserves history", () => {
  let state = answer(start(undefined, "first"), "first", 0, "incorrect");
  state = start(state, "mixed", "missed", [ref("hotel"), ref("brief")]);
  const reconciled = reconcileProgress(state, { brief: bank.brief });
  assert.equal(reconciled.sessions[0].items[0].availability, "withdrawn");
  assert.equal(summarize(reconciled.sessions[0]).incorrect, 1);
  assert.equal(reconciled.sessions[1].cursor, 1);
  assert.equal(summarize(reconciled.sessions[1]).attempted, 0);
  assert.deepEqual(reconciled.missed, {});
});

test("unavailable storage stays usable in memory", () => {
  const store = createProgressStore({
    getItem() { return null; },
    setItem() { throw new Error("blocked"); },
  });
  store.save(applyAction(store.load(), { type: "bookmark", lessonId: "brief" }));
  assert.equal(store.persistent, false);
  assert.deepEqual(store.load().bookmarks, ["brief"]);
});

test("unreadable records survive temporary study and require an explicit reset", () => {
  const key = "saudi-atlas-progress";
  const map = new Map();
  const storage = { getItem: k => map.get(k) ?? null, setItem: (k, v) => map.set(k, v), removeItem: k => map.delete(k) };
  const valid = start(undefined, "older-session");
  for (const original of ["", "{invalid", "null", JSON.stringify({ ...valid, version: 99 }),
    JSON.stringify({ ...valid, sessions: [{ id: "broken", items: [] }] })]) {
    storage.setItem(key, original);
    const store = createProgressStore(storage);
    store.save(applyAction(store.load(), { type: "bookmark", lessonId: "brief" }));
    assert.equal(store.unreadable, true);
    assert.equal(storage.getItem(key), original);
    assert.deepEqual(store.load().bookmarks, ["brief"]);
    assert.equal(store.resetUnreadable(), true);
    assert.equal(storage.getItem(key), null);
    assert.deepEqual(store.load().bookmarks, []);
  }
  storage.setItem(key, "broken");
  const store = createProgressStore(storage);
  store.load();
  storage.setItem(key, JSON.stringify(valid));
  assert.equal(store.resetUnreadable(), false);
  assert.deepEqual(store.load(), valid);
  assert.equal(store.unreadable, false);
});

test("a revised scenario retains the original score and leaves the old retry queue", () => {
  const first = answer(start(undefined, "first"), "first", 0, "incorrect", "snags");
  const updatedBank = { ...bank, hotel: { ...bank.hotel, revision: 2 } };
  const state = reconcileProgress(first, updatedBank);
  assert.equal(summarize(state.sessions[0]).incorrect, 1);
  assert.equal(state.sessions[0].items[0].availability, "updated");
  assert.deepEqual(buildSet(updatedBank, state, "missed"), []);
  assert.deepEqual(buildSet(updatedBank, state, "lesson:three-questions-at-handover"), [{ questionId: "hotel", revision: 2 }]);
});

test("the hotel case stays focused when the handover lesson gains another scenario", () => {
  const caseId = "three-questions-at-handover-scenario";
  const questions = {
    [caseId]: { ...bank.hotel, id: caseId },
    snag: { ...bank.hotel, id: "snag" },
  };
  assert.deepEqual(buildSet(questions, undefined, "case:handover"), [ref(caseId)]);
  assert.deepEqual(buildSet(questions, undefined, "lesson:three-questions-at-handover"), [ref(caseId), ref("snag")]);
});
