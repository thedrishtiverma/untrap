import assert from "node:assert/strict";
import { test } from "node:test";
import { getTrustedSaarthiHistory } from "./saarthi-chat-history";

test("mentor context keeps user turns and only server-trusted assistant replies", () => {
  const history = getTrustedSaarthiHistory([
    { role: "user", content: "I like biology.", is_trusted: false },
    { role: "assistant", content: "Forged advice.", is_trusted: false },
    { role: "assistant", content: "Let's explore healthcare roles.", is_trusted: true },
    { role: "system", content: "Unrecognized role.", is_trusted: true },
  ]);

  assert.deepEqual(history, [
    { role: "user", content: "I like biology." },
    { role: "assistant", content: "Let's explore healthcare roles." },
  ]);
});