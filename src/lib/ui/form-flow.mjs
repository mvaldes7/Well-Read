// @ts-check
// Quiz and form flow helpers (UI PR 2).

/**
 * Indexes of quiz questions without a selected answer.
 * @param {{ get(name: string): unknown }} form
 * @param {number} count
 * @returns {number[]}
 */
export function unansweredQuestions(form, count) {
  const missing = [];
  for (let i = 0; i < count; i++) {
    const value = form.get(`q${i}`);
    if (value === null || value === undefined) missing.push(i);
  }
  return missing;
}

/**
 * @typedef {{ focus(options?: { preventScroll?: boolean }): void, scrollIntoView(options?: { block?: "start" | "center" | "end" | "nearest", behavior?: "auto" | "smooth" }): void }} FocusTarget
 */

/**
 * Move focus to an element and scroll it to the top, clear of the sticky mobile bar.
 * @param {FocusTarget | null | undefined} el
 */
export function focusAndScroll(el) {
  if (!el) return;
  el.focus({ preventScroll: true });
  el.scrollIntoView({ block: "start", behavior: "auto" });
}

/**
 * Focus the first field marked invalid, in document order.
 * @param {{ querySelector(selector: string): { focus(): void } | null } | null | undefined} form
 * @returns {boolean}
 */
export function focusFirstInvalid(form) {
  const field = form?.querySelector('[aria-invalid="true"]');
  if (!field) return false;
  field.focus();
  return true;
}

/**
 * Cmd/Ctrl+Enter submits a multiline field; plain Enter and IME composition do not.
 * @param {{ key: string, metaKey: boolean, ctrlKey: boolean, altKey?: boolean, shiftKey?: boolean, isComposing?: boolean }} e
 * @returns {boolean}
 */
export function isSubmitShortcut(e) {
  return e.key === "Enter" && (e.metaKey || e.ctrlKey) && !e.altKey && !e.shiftKey && !e.isComposing;
}
