
import assert from "node:assert/strict";
import test from "node:test";

import { searchEntries } from "../assets/search.mjs";

const entries = [
  { id: "sbc-601", kind: "term", title: "SBC 601", aliases: ["SBC601"], topicIds: ["sa-building-envelope"], stageIds: [4], coverage: "lesson" },
  { id: "ishar", kind: "term", title: "Is’har", aliases: ["occupancy certificate"], topicIds: ["sa-certificate-of-compliance"], stageIds: [6], coverage: "reading" },
  { id: "scd-noc", kind: "term", title: "Saudi Civil Defence and No Objection Certificate", aliases: ["SCD NOC"], topicIds: ["sa-fire-life-safety"], stageIds: [6], coverage: "lesson" },
];

test("SBC and Is’har aliases resolve identically", () => {
  for (const [query, expected] of [["SBC 601", "sbc-601"], ["sBc601", "sbc-601"], ["Is'har", "ishar"], ["Is’har", "ishar"]]) {
    assert.deepEqual(searchEntries(entries, { q: query }).term.map(item => item.id), [expected]);
  }
});

test("clearing filters restores an SCD NOC match", () => {
  const restricted = searchEntries(entries, { q: "SCD NOC", topic: "sa-building-envelope", stage: "0", coverage: "planned" });
  assert.deepEqual(restricted.term, []);
  assert.equal(searchEntries(entries, { q: "SCD NOC" }).term[0].id, "scd-noc");
});
