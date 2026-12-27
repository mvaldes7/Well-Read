import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (p) => readFileSync(new URL('../../' + p, import.meta.url), 'utf8');
const css = read('src/app/globals.css');
const clean = css.replace(/\/\*[\s\S]*?\*\//g, '');

function rule(sel) {
  const esc = sel.replace(/[^a-zA-Z0-9_\s-]/g, '\\$&');
  const all = [...clean.matchAll(new RegExp('(?:^|\\n)\\s*' + esc + '\\s*\\{([^}]*)\\}', 'g'))];
  assert.ok(all.length, 'missing rule: ' + sel);
  return all.map((m) => m[1]).join(';');
}

function luminance(hex) {
  const v = hex.replace('#', '').match(/../g).map((x) => parseInt(x, 16) / 255)
    .map((x) => (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4));
  return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2];
}
function contrast(a, b) {
  const [x, y] = [luminance(a), luminance(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
}

test('skip link is the first body element and targets a focusable main', () => {
  const layout = read('src/app/layout.tsx');
  assert.match(layout, /<body>\s*<a className="skip-link" href="#main">Skip to content<\/a>/);
  assert.match(layout, /<main id="main" tabIndex=\{-1\}>/);
  assert.match(rule('.skip-link'), /min-height:\s*44px/);
  assert.match(rule('.skip-link:focus'), /transform:\s*none/);
});

test('field and ghost-button borders have at least 3:1 contrast in light and dark mode', () => {
  const light = clean.match(/^:root\s*\{([^}]*)\}/m)[1];
  const dark = clean.match(/@media \(prefers-color-scheme: dark\)\s*\{\s*:root\s*\{([^}]*)\}/)[1];
  for (const [name, block] of [['light', light], ['dark', dark]]) {
    const token = (t) => {
      const m = block.match(new RegExp('--' + t + ':\\s*(#[0-9a-f]{6})', 'i'));
      assert.ok(m, name + ' ' + t);
      return m[1];
    };
    for (const bg of ['option', 'paper']) {
      assert.ok(contrast(token('field-edge'), token(bg)) >= 3, name + ' field on ' + bg);
    }
    assert.ok(contrast(token('ghost-edge'), token('header-bg')) >= 3, name + ' ghost on header');
  }
  assert.match(rule('.auth-form input'), /border-color:\s*var\(--field-edge\)/);
  assert.match(rule('.rl-field input, .rl-field select'), /var\(--field-edge\)/);
  assert.match(rule('.report-form textarea'), /var\(--field-edge\)/);
  assert.match(rule('.btn-ghost'), /var\(--ghost-edge\)/);
  assert.match(rule('.auth-form input[aria-invalid="true"]'), /var\(--error\)/);
  assert.match(rule('.rl-field [aria-invalid="true"]'), /var\(--error\)/);
});

test('theme color matches the header in each color scheme; full-bleed safe areas remain off', () => {
  const layout = read('src/app/layout.tsx');
  assert.match(layout, /media: "\(prefers-color-scheme: light\)", color: "#232326"/);
  assert.match(layout, /media: "\(prefers-color-scheme: dark\)", color: "#38363e"/);
  assert.match(css, /--header-bg: #232326/);
  assert.match(css, /--header-bg: #38363e/);
  assert.doesNotMatch(layout, /viewportFit|maximumScale|userScalable/);
});

test('every hover rule applies only to devices that can hover', () => {
  // Walk the stylesheet and record the enclosing at-rules for each selector block.
  const stack = [];
  let start = 0;
  let count = 0;
  for (let i = 0; i < clean.length; i++) {
    if (clean[i] === '{') {
      const prelude = clean.slice(start, i).trim();
      if (prelude.includes(':hover')) {
        count++;
        assert.ok(stack.some((s) => s === '@media (hover: hover)'), 'unscoped hover: ' + prelude);
      }
      stack.push(prelude);
      start = i + 1;
    } else if (clean[i] === '}') {
      stack.pop();
      start = i + 1;
    } else if (clean[i] === ';') {
      start = i + 1;
    }
  }
  assert.equal(stack.length, 0);
  assert.ok(count >= 15);
});

test('menu, external-link and quiz icons are decorative SVGs', () => {
  const icons = read('src/components/NavIcon.tsx');
  for (const name of ['menu', 'close', 'external', 'check']) assert.match(icons, new RegExp('\\n  ' + name + ': "'));
  assert.match(icons, /aria-hidden="true"/);
  assert.match(read('src/components/Sidebar.tsx'), /<NavIcon name=\{open \? "close" : "menu"\} \/>/);
  assert.match(read('src/app/d/[discipline]/[topic]/[lesson]/page.tsx'), /<NavIcon name="external" \/>/);
  assert.match(read('src/components/Quiz.tsx'), /<NavIcon name=\{r\.correct \? "check" : "close"\}/);
});

test('every CSS custom property used in globals.css is defined', () => {
  const defined = new Set([...clean.matchAll(/(--[\w-]+)\s*:/g)].map((m) => m[1]));
  // Set inline by BookshelfView.
  for (const t of ['--w', '--h', '--fs']) defined.add(t);
  const missing = [...clean.matchAll(/var\((--[\w-]+)/g)].map((m) => m[1]).filter((t) => !defined.has(t));
  assert.deepEqual([...new Set(missing)], []);
  assert.match(rule('.dig-deeper'), /var\(--line\)/);
});

test('typography, shelves, dialog and viewport heights use the polish rules', () => {
  assert.match(rule('.stat-value, .chart-num, .spine .tag, .quiz-result .score strong, .tier-progress, .rl-count'), /font-variant-numeric:\s*tabular-nums/);
  assert.match(rule('h1, h2, h3'), /text-wrap:\s*balance/);
  assert.match(rule('html'), /-webkit-font-smoothing:\s*antialiased/);
  assert.match(rule('html'), /-moz-osx-font-smoothing:\s*grayscale/);
  assert.match(rule('.books'), /justify-content:\s*flex-start/);
  assert.match(clean, /^\.books li:first-child \{ margin-left: auto; \}/m);
  assert.match(clean, /^\.books li:last-child \{ margin-right: auto; \}/m);
  const dialog = rule('.rl-dialog');
  assert.match(dialog, /max-height:\s*calc\(100dvh - 32px\)/);
  assert.match(dialog, /overflow-y:\s*auto/);
  assert.match(dialog, /overscroll-behavior:\s*contain/);
  assert.match(rule('body'), /min-height:\s*100vh;\s*min-height:\s*100dvh/);
  assert.match(rule('.shell'), /min-height:\s*100vh;\s*min-height:\s*100dvh/);
  assert.match(rule('.sidebar'), /height:\s*100vh;\s*height:\s*100dvh/);
});

test('streak stat exposes readable text to screen readers', () => {
  const page = read('src/app/page.tsx');
  assert.doesNotMatch(page, /className="stat-value" aria-label=/);
  assert.match(page, /<span className="visually-hidden">\{daysLabel\(value\)\}<\/span>/);
});
