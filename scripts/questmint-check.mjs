import { questmintGuard } from "../src/questmint.mjs";
import assert from "node:assert/strict";

assert.equal(questmintGuard({ id: "a", value: 5, limit: 10 }).ok, true);
assert.equal(questmintGuard({ id: "a", value: 11, limit: 10 }).ok, false);
console.log("QuestMint guard OK");
