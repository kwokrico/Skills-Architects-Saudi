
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
