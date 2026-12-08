import { expect, test } from "vitest";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { WizardView } from "./Wizard";
import { SCREENS } from "./firstRun";

const view = (at: number, more: Record<string, unknown> = {}) =>
  renderToString(createElement(WizardView, { at, ping: true, hooks: true, onHooks() {}, onPing() {}, onBack() {}, onMain() {}, onPickFolder() {}, ...more }));

test("2026-12-08: the Connect an AI screen is gone; the wizard is three screens", () => {
  expect(SCREENS.map((s) => s.name)).toEqual(["Welcome", "Your work", "Start your agents"]);
  expect(view(0)).toContain("1 of 3");
  expect(view(1)).toContain("2 of 3");
  expect(view(2)).toContain("3 of 3");
  expect(view(0) + view(1) + view(2)).not.toContain("Connect an AI");
});

test("T-796: Your work with no folder greys Continue, says why and offers Skip for now; other screens say nothing", () => {
  const off = view(1, { hasFolder: false });
  expect(off).toMatch(/<button[^>]*disabled=""[^>]*>Continue/);
  expect(off).toContain('class="onb-gap onb-why"');
  expect(off).toContain("Pick a folder to continue");
  expect(off).toMatch(/<button class="btn onb-secondary"[^>]*>Skip for now<\/button>/);
  expect(view(1, { hasFolder: true })).not.toContain("onb-why");
  expect(view(0)).not.toContain("onb-why");
  expect(view(2)).not.toContain("onb-why");
});
