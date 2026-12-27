import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { unansweredQuestions, focusAndScroll, focusFirstInvalid, isSubmitShortcut } from '../../src/lib/ui/form-flow.mjs';

const read = (p) => readFileSync(new URL('../../' + p, import.meta.url), 'utf8');
const css = read('src/app/globals.css');

test('quiz validation: option zero is an answer; every unanswered question is reported', () => {
  const form = new FormData();
  assert.deepEqual(unansweredQuestions(form, 3), [0, 1, 2]);
  form.set('q0', '0');
  form.set('q2', '3');
  assert.deepEqual(unansweredQuestions(form, 3), [1]);
  form.set('q1', '2');
  assert.deepEqual(unansweredQuestions(form, 3), []);
  assert.deepEqual(unansweredQuestions(new FormData(), 0), []);
});

test('focus helpers: focus before scrolling, choose the first invalid field, tolerate missing elements', () => {
  const calls = [];
  focusAndScroll({
    focus: (o) => calls.push(['focus', o]),
    scrollIntoView: (o) => calls.push(['scroll', o]),
  });
  assert.deepEqual(calls, [
    ['focus', { preventScroll: true }],
    ['scroll', { block: 'start', behavior: 'auto' }],
  ]);
  assert.doesNotThrow(() => focusAndScroll(null));

  let focused = false;
  assert.equal(focusFirstInvalid({
    querySelector(selector) {
      assert.equal(selector, '[aria-invalid="true"]');
      return { focus() { focused = true; } };
    },
  }), true);
  assert.equal(focused, true);
  assert.equal(focusFirstInvalid({ querySelector: () => null }), false);
  assert.equal(focusFirstInvalid(null), false);
});

test('report shortcut: only Cmd/Ctrl+Enter submits, never plain Enter or IME composition', () => {
  const key = { key: 'Enter', metaKey: false, ctrlKey: false };
  assert.equal(isSubmitShortcut({ ...key, metaKey: true }), true);
  assert.equal(isSubmitShortcut({ ...key, ctrlKey: true }), true);
  assert.equal(isSubmitShortcut(key), false);
  assert.equal(isSubmitShortcut({ ...key, key: 'a', ctrlKey: true }), false);
  assert.equal(isSubmitShortcut({ ...key, ctrlKey: true, isComposing: true }), false);
  assert.equal(isSubmitShortcut({ ...key, metaKey: true, shiftKey: true }), false);
  assert.equal(isSubmitShortcut({ ...key, metaKey: true, altKey: true }), false);
});

test('both quizzes use custom inline validation and focus only on grading or explicit retry', () => {
  for (const name of ['Quiz', 'DigQuiz']) {
    const src = read('src/components/' + name + '.tsx');
    assert.ok(src.includes('<form ref={formRef} onSubmit={onSubmit} noValidate className="quiz-form"'), name);
    assert.ok(src.includes('unansweredQuestions(form, questions.length)'), name);
    assert.ok(src.includes('aria-invalid={unanswered.includes(i) ? true : undefined}'), name);
    assert.ok(src.includes('Not answered'), name);
    assert.ok(src.includes('<legend tabIndex={i === 0 ? -1 : undefined}>'), name);
    assert.ok(src.includes('<p ref={scoreRef} tabIndex={-1} role="status"'), name);
    assert.ok(src.includes('setAttempt((a) => ({ n: a.n + 1, retry: false }))'), name);
  }
  const hooks = read('src/components/useFormFlow.ts');
  assert.ok(hooks.includes('if (previous.current === status) return;'));
  assert.ok(hooks.includes('if (status === "graded") focusAndScroll(scoreRef.current)'));
});

test('pending buttons preserve labels and show a CSS spinner', () => {
  for (const name of ['Quiz', 'DigQuiz', 'AuthForm', 'ForgotForm', 'PasswordForm', 'AccountForm', 'ReadingListAddForm', 'ReportLesson', 'DigDeeper']) {
    const src = read('src/components/' + name + '.tsx');
    assert.match(src, /aria-busy=/, name);
    assert.doesNotMatch(src, /"(Checking…|Please wait…|Saving…|Adding…|Sending…|Writing…)"/, name);
  }
  assert.ok(css.includes('.btn[aria-busy="true"]::before, .dig-choice[aria-busy="true"]::before'));
  assert.match(css, /@keyframes pending-spin/);
  assert.match(read('src/components/DigDeeper.tsx'), /Writing and fact-checking your lesson/);
});

test('forms with field errors focus the first invalid field', () => {
  for (const name of ['AuthForm', 'AccountForm', 'PasswordForm', 'ReadingListAddForm']) {
    const src = read('src/components/' + name + '.tsx');
    assert.ok(src.includes('const formRef = useFirstErrorFocus(state)'), name);
    assert.ok(src.includes('<form ref={formRef}'), name);
  }
});

test('report form and email and URL inputs have the expected focus, styling and input attributes', () => {
  const report = read('src/components/ReportLesson.tsx');
  assert.match(report, /autoFocus/);
  assert.ok(report.includes('if (!pending) e.currentTarget.form?.requestSubmit()'));
  assert.match(css, /\.report-form textarea \{[^}]*font-size: 16px;[^}]*min-height: 96px;/);
  for (const name of ['AuthForm', 'ForgotForm', 'ReadingListAddForm']) {
    const src = read('src/components/' + name + '.tsx');
    assert.match(src, /spellCheck=\{false\}/, name);
    assert.match(src, /autoCapitalize="none"/, name);
  }
});

test('loading pages render skeletons and page load errors offer recovery', () => {
  const pages = {
    'src/app/page.tsx': 'DashboardSkeleton',
    'src/app/progress/page.tsx': 'ProgressSkeleton',
    'src/app/achievements/page.tsx': 'AchievementsSkeleton',
    'src/app/bookshelf/page.tsx': 'BookshelfSkeleton',
    'src/app/reading-list/page.tsx': 'ReadingListSkeleton',
    'src/app/account/page.tsx': 'AccountSkeleton',
    'src/app/dig/page.tsx': 'DigLessonSkeleton',
    'src/app/review/page.tsx': 'ReviewSkeleton',
  };
  for (const [page, skeleton] of Object.entries(pages)) {
    const src = read(page);
    assert.ok(src.includes('<' + skeleton + ' />'), page);
    assert.match(src, /<LoadError/, page);
  }
  assert.ok(read('src/app/account/page.tsx').includes('<LoadError href="/account" signIn'));
  const error = read('src/components/LoadError.tsx');
  assert.ok(error.includes('<a className="recovery-link" href={href}>Try again</a>'));
  assert.ok(error.includes('Sign in</Link>'));
  assert.match(css, /\.recovery-link \{[^}]*min-height: 44px; min-width: 44px;/);
  assert.ok(read('src/components/Skeletons.tsx').includes('role="status" className="visually-hidden"'));
});
