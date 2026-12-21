import assert from "node:assert/strict";
import { test } from "node:test";
import { formatKey } from "./acoes.mjs";

test("formatKey: teclas do GPUI e da Web viram o rótulo da página Atalhos", () => {
  assert.equal(formatKey("ctrl-shift-=", false), "Ctrl+Shift+=");
  assert.equal(formatKey("ctrl--", false), "Ctrl+-");
  assert.equal(formatKey("shift-k", false), "Shift+K");
  assert.equal(formatKey("secondary-shift-k", false), "Ctrl+Shift+K");
  assert.equal(formatKey("secondary-shift-k", true), "Cmd+Shift+K");
  assert.equal(formatKey("escape", false), "Esc");
  assert.equal(formatKey("f2", false), "F2");
  assert.equal(formatKey("alt-up", false), "Alt+↑");
  assert.equal(formatKey("", false), null);
});
