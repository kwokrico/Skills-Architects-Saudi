
import assert from "node:assert/strict";
import test from "node:test";
import { resolveMapSelection } from "../assets/maps.mjs";

const authority = {
  defaultContextId: "authority-unknown",
  contexts: [
    { id: "authority-unknown", missing: ["Authority Having Jurisdiction", "Approved use"] },
    { id: "municipal-example" },
    { id: "special-authority-example" },
  ],
  selections: [
    { id: "verify-route", contextIds: ["authority-unknown"] },
    { id: "permit-review", contextIds: ["municipal-example"] },
    { id: "confirm-special-channel", contextIds: ["special-authority-example"] },
  ],
};

test("a map deep link resolves its applicable item", () => {
  assert.deepEqual(resolveMapSelection(authority, { contextId: "municipal-example", selectionId: "permit-review" }), {
    contextId: "municipal-example", selectionId: "permit-review", visibleSelectionIds: ["permit-review"],
  });
});

test("changing to an unknown authority clears the old route", () => {
  assert.deepEqual(resolveMapSelection(authority, { contextId: "authority-unknown", selectionId: "permit-review" }), {
    contextId: "authority-unknown", selectionId: null, visibleSelectionIds: ["verify-route"],
  });
});

test("invalid context falls back to the authored default", () => {
  assert.equal(resolveMapSelection(authority, { contextId: "missing", selectionId: "verify-route" }).contextId, "authority-unknown");
});
