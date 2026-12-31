# Well-Read design

Well-Read's current visual system is design **C2** ("gallery"): warm paper backgrounds, charcoal,
muted brass and discipline colors, serif headings, small widely tracked uppercase labels, thin rules,
and a bookshelf shown as lit display cases. `src/app/globals.css` is the only stylesheet. Several selectors
are styled more than once; later sections, especially "Depth (TSK-010)", override earlier declarations.

Before any UI work, read DESIGN.md and apply the web-interface-guidelines and make-interfaces-feel-better skills; note both in the PR body.

## Design rules

Moved from section 6 of `instructions.md`; additional house rules come from the UI audit in `ROADMAP.md`.

- **Visual system:** "C2" in plain CSS (`src/app/globals.css`), using existing custom properties and dark-mode overrides, including charcoal `--char` #232326 and brass/gold `--brass` #a8915f. Keep the gallery/bookshelf look and sidebar layout. Discipline colors come from `src/content/colors.mjs` and are mapped only in CSS.
- **Libraries and fonts:** no Tailwind, CSS frameworks, web fonts, paid fonts, new libraries or motion libraries.
- **Icon:** flat charcoal-and-gold book-spines mark (option B, polished Nov 11, 2026), identical at every size. No realistic, ornate or bright-color icons, or separate simplified tab icon. Sources: `docs/design/icons/`.
- **Phone first:** target 390px, check 375px; 600px breakpoint. Touch targets at least 44px; desktop hit areas at least 24px.
- **Accessibility:** semantic elements and labels on every control, always-visible gold focus rings, keyboard support for menus and dialogs, no motion under `prefers-reduced-motion`, and text contrast of at least 4.5:1.
- **Emoji:** use SVG icons, not emoji glyphs (see `src/achievements/icons.mjs`).
- **Public files:** explicitly add them to `PUBLIC_PATHS` in `src/lib/auth/logic.mjs` and the proxy matcher; a file extension does not make a path public.

## Reference

- **Refero Styles:** [Refero Styles](https://styles.refero.design/) was considered; Mike chose no outside reference.
- **Chosen reference:** **No outside reference. The current charcoal, brass and parchment system, in both light and dark themes, is the reference.** See [Captured current design system](#captured-current-design-system).

  - Mike: "I don't like either for gove patch notes.  I really like that scheme at the moment so maybe we just extract that setup and put it in the design file? I also feel the same way for well-read." (Dec 30, 2026, relayed by Product Lead).
- **Bookshelf interactions:** [freeuni.tech](https://www.freeuni.tech/) inspired the planned bookshelf hover (TSK-023) and opening a book (TSK-024); see `ROADMAP.md`.
- **Existing internal references:** CSS comments refer to Mike's or approved mockups for the sidebar and bookshelf, and to `mockups/original/reading-list.png` (not in this repository).

## Color and themes

Tokens come from several `:root` blocks in `src/app/globals.css` (base, depth, locked states, progress fill).
`color-scheme: light dark`; dark mode applies automatically through `@media (prefers-color-scheme: dark)`, with no in-app toggle.

"Unchanged" means the dark theme does not override that token.

| Token | Light | Dark | Use |
|---|---|---|---|
| `--wall` | `#eeebe5` | `#1c1b1e` | Page background |
| `--wall-glow` | `#f6f4f0` | `#26252a` | Top glow |
| `--paper` | `#f7f5f0` | `#26262a` | Cards, dialogs |
| `--option` | `#ffffff` | `#2e2e33` | Inputs, options, tracks |
| `--ink` | `#26262a` | `#e9e5dc` | Primary text and links |
| `--body` | `#3d3a35` | `#d6d1c6` | Long-form text |
| `--sub` | `#6b675f` | `#a9a59c` | Secondary text |
| `--line` | `#cfc9bd` | `#3d3d42` | Dividers |
| `--field-edge` | `#8f897e` | `#8a867e` | Inputs, at least 3:1 |
| `--ghost-edge` | `#7f7a70` | `#8a867e` | Ghost button boundary |
| `--char` | `#232326` | Unchanged | Charcoal; light primary buttons |
| `--char-line` | `#45423c` | Unchanged | Dividers on charcoal |
| `--on-char` | `#e9e5dc` | Unchanged | Text on charcoal; dark primary buttons |
| `--on-char-sub` | `#a9a59c` | Unchanged | Secondary text on charcoal |
| `--brass` | `#a8915f` | Unchanged | Decoration; text on charcoal |
| `--brass-ink` | `#7a6536` | `#c2a76c` | Brass text on surfaces |
| `--brass-hi` | `#e2cb93` | Unchanged | Brass gradient, light |
| `--brass-lo` | `#b3985c` | Unchanged | Brass gradient, dark; chart bars |
| `--brass-text` | `#2a2214` | Unchanged | Text on brass |
| `--pass` | `#1d6b35` | `#7fcf95` | Success |
| `--error` | `#9b1c1c` | `#f08a8a` | Errors, destructive actions |
| `--ring` | `#7a6536` | `#c9ad72` | Focus ring |
| `--ring-on-dark` | `#e2cb93` | Unchanged | Focus ring on dark surfaces |
| `--header-bg` | `#232326` | `#38363e` | Sidebar, auth header |
| `--header-border` | `transparent` | `#a8915f` | Sidebar, auth header border |
| `--tagline` | `#a8915f` | `#c2a76c` | Logo tagline |
| `--edge` | `rgba(38, 38, 42, 0.16)` | `rgba(0, 0, 0, 0.55)` | Card and control borders |
| `--bevel-hi` | `rgba(255, 255, 255, 0.75)` | `rgba(255, 255, 255, 0.07)` | Top highlight |
| `--lift` | `0 1px 1px rgba(30, 25, 15, 0.06), 0 2px 4px rgba(30, 25, 15, 0.06), 0 14px 28px -16px rgba(30, 25, 15, 0.3)` | `0 1px 1px rgba(0, 0, 0, 0.35), 0 2px 4px rgba(0, 0, 0, 0.3), 0 16px 30px -16px rgba(0, 0, 0, 0.7)` | Layered card shadow |
| `--locked-bg` | `#e4e0d8` | `#201f23` | Locked, unavailable, skeletons |
| `--locked-medal` | `#c9c4b9` | `#3a3940` | Locked medal background |
| `--locked-glyph` | `#4a4740` | `#c9c4b9` | Locked medal glyph |
| `--progress-fill` | `linear-gradient(#9a8250, #7a6536)` | `linear-gradient(var(--brass-hi), var(--brass-lo))` | Mastery progress fill |

Browser theme colors in `src/app/layout.tsx` match `--header-bg` in both themes.
The manifest (`src/app/manifest.ts`) uses `#232326` as theme color and `#eeebe5` as background.

### Discipline colors

| Token | Discipline | `--shade-0` | `--shade-1` | `--shade-2` |
|---|---|---|---|---|
| `crimson` | World History | `#6f2b30` | `#7d3a3b` | `#5c2529` |
| `navy` | Philosophy | `#2a3650` | `#3f4f6c` | `#34405e` |
| `forest` | Poetry & Literature | `#2c4636` | `#3e5744` | `#34503d` |
| `amber` | Ancient History | `#6a4b1e` | `#5c4019` | `#654820` |
| `plum` | Art History | `#4e2d4a` | `#603b5a` | `#57334f` |
| `slate` | American Civics | `#383e46` | `#4a5159` | `#41474f` |
| `teal` | Religious Studies | `#1f4a4c` | `#2b5557` | `#275255` |

`DISCIPLINE_COLORS` in `src/content/colors.mjs` names these tokens; `src/content/disciplines.json` maps disciplines.
Each `.cover-<token>` class in the stylesheet maps a token to three muted shades, the same in both themes.
`.shade-0`, `.shade-1` and `.shade-2` set `--spine` to the corresponding shade. Subject and mastery cards set
`--accent` to `--shade-1`; in dark mode those cards and discipline-colored chart bars lighten it with
`color-mix(in srgb, var(--shade-1) 45%, #e8dcc0)`. Spine titles are `#efe3c8`.

### Literal colors

- Controls: `#f3efe6` logo and light primary button text; `#3a3a3f` light primary button hover; `#fff` dark primary button hover and dark destructive button text; `#7f1616` destructive button hover; `#e2cb93` sidebar streak numbers; `#6a665e` mobile menu border; `#3a3a3e` and `#2a2a2e` pressed view-toggle button.
- Bookshelf: `.case` `#1b1b1e`, `#2a2a2e`; `.case::before` `#cdb37a`, `#8d7546`; `.case-inner` `#2c2b2f`, `#202023`, outline `#0d0d0f`; bookends `#8d7546`, `#d9c189`, `#9d8450`; `.spine` fallback `#4a4a4a`; `.ledge` `#3a393e`, `#19191b`; plaques `#e6d09a`, `#a88d55`, borders `#7c6639` and `#6f5a30`; placard frame `#57544d` and `#5f5b53`; medallions `#f1dfae`, `#8d7546`.
- Gradients and shadows also use translucent literals; `#6f2b30` and similar values repeat as fallbacks, such as `var(--shade-0, #6f2b30)` in `.motif`.

## Typography

System font stacks only; no web fonts or monospace font.

- `--serif`: `"Didot", "Bodoni 72", "Bodoni Moda", "Big Caslon", "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif`. Headings, logo, index numbers, quiz text, book and reading-list titles, statistics.
- `--sans`: `"Avenir Next", Avenir, "Helvetica Neue", "Segoe UI", system-ui, -apple-system, Roboto, Arial, sans-serif`. Body, labels, navigation, controls.

Body: 16px/1.6. `h1`-`h3`: serif, weight 400, line height 1.1, `text-wrap: balance`; `.rl-section h2` is weight 600.
No `h4` rule. Selected text uses `text-wrap: pretty`; font smoothing is antialiased.

Type sizes are per selector. Values after an arrow apply at 600px and below:

- `.hero h1` 64px → 44px; `.lesson h1` 62px/1.05 → 40px; `.page-head h1` 56px → 44px; auth title 44px; 404 code 120px → 84px.
- `.walltext h2` 38px → 32px; index and lesson entry `h2` 30px → 26px; key facts, sources and review item headings 26px; quiz legend 22px.
- Dashboard, chart, mastery and achievement card headings 22px → 19px (the first two already change at 820px).
- `.page-head .dek` 20px → 18px, serif italic; book spine titles 13-19px; `.entry p` 16px/1.8.
- Secondary text often 13-15px; uppercase labels, navigation and buttons mostly 9-13px.

`.eyebrow` (11px), `.section-title`, `.meta`, breadcrumbs, navigation links, form labels and buttons are uppercase with about 0.04-0.42em letter spacing.
`.review-meta` is normal case; most review pills are capitalized. Key facts and sources use upper-case Roman CSS counters.

## Layout, spacing, and radius

- `--page`: 1160px maximum width for `main`. `--measure`: 840px (`.narrow`, `.entries`, `.rl`).
- Dashboard, chart, mastery and achievement grids: up to 980px. Auth pages and delete dialogs: up to 440px. Unavailable reading-list notices: 520px. 404 page: 560px.
- `--topbar-h`: 73px mobile top bar. At 820px and below, `html` uses `scroll-padding-top: calc(var(--topbar-h) + 14px)`.
- `main` padding: `64px 40px 100px`, or `40px 18px 70px` at 600px and below.
- Body background: radial `--wall-glow` over `--wall`. Body, shell and sidebar declare `100vh`, followed by `100dvh`.

### Breakpoints

- **Above 820px:** two-column shell with a sticky 248px sidebar.
- **820px and below:** the sidebar becomes a sticky top bar with a Menu button. Dashboard stats go from five columns to two; subject and chart grids become one column; reading-list fields go from four columns to two. Most mobile 44px minimum heights apply.
- **600px and below:** smaller page padding and headings. Index entries, key facts, quiz options, bookshelf sections, mastery cards and achievement medals become single columns. The bookshelf case shrinks from 340px to 310px; spines keep their pixel sizes.

The target phone width is 390px; layouts are also checked at 375px.

There are no spacing tokens; margins, padding and gaps are indexed under [Captured current design system](#captured-current-design-system).
Index entries use vertical padding and a 1px `--line` divider instead of boxes.

### Radius and depth

There are no radius tokens. The "Depth" CSS comment describes 1px crisp borders, 2px radii and layered shadows with a top highlight.

- **2px:** most buttons, cards, inputs, reading-list items and dialogs.
- **1px:** small markers, progress bars, brass tags and swatches; partial 1px rounds on the spine motif and bookends.
- **2px 2px 0 0:** book spines and bookshelf cases. **4px:** bottom corners of the bookshelf case's decorative `::before`.
- **0:** quiz frame, with an outer outline offset 8px (5px at 600px and below).
- **50%:** mastery dots, tier markers, medallions and pending spinner. **999px:** review pills (`.pill`), the only fully rounded pill.

Cards usually combine `--paper`, a 1px `--edge` border and `inset 0 1px 0 var(--bevel-hi), var(--lift)`.
Inputs have a small inset shadow, primary buttons a gradient and bevel, and locked cards use `--locked-bg` with an inset shadow.

## Components and patterns

- **Shell and navigation** (`src/components/Sidebar.tsx`): skip link first; dark sidebar with logo, 18px navigation icons, streaks and user menu. Signed-out auth pages use dark `auth-header`. Current page (`aria-current="page"`): brass, weight 600, brass tint and left edge; hover is grey.
- **Logo** (`src/components/LogoMark.tsx`): uppercase serif wordmark, 22px (19px in sidebar and at 600px and below), tagline "A personal collection"; mark 34px (28px at 600px and below).
- **Headings and lists:** centered `.hero` and `.page-head` with eyebrows; page heads add italic serif introductions. Uppercase `.breadcrumbs` trail brass `/`. `.entries`/`.entry` list content, sometimes with serif numbers; four-bar `.motif` echoes book spines.
- **Links:** ink text, brass underlines offset 3px; general links thicken to 2px on hover.
- **Buttons:** uppercase letter-spaced `.btn` and `.submit`: charcoal with light text; dark `.btn` uses `--on-char` background and `--char` text. Disabled `.btn`: opacity 0.7, progress cursor. Transparent `.btn-ghost`: `--ghost-edge`; `.dig-choice`/`.report-open`: inherited text, `--sub` border; review actions: `--ink` text, `--line` border. Small `.rl-btn`, also used for reminders: `--option`, disabled opacity 0.6. `.rl-delete` and `.rl-confirm-delete` use error coloring for text and background respectively.
- **Forms:** `.auth-form`, `.rl-field`, `.report-form`: uppercase labels above fields; invalid auth and reading-list fields (`aria-invalid="true"`) have `--error` borders.
- **Quiz** (`src/components/Quiz.tsx`, `src/components/DigQuiz.tsx`): paper `.quiz-frame` with offset outline, reused for auth; fieldsets with serif legends. Radio options: two columns, one at 600px and below; selected ones have an ink border and inset line. Results: large serif score, `--pass`/`--error`, SVG check/close icons.
- **Lessons:** key facts in charcoal `.placard` with inner frame, then `.sources`. AI lessons always show "AI-generated" (`src/app/dig/page.tsx`).
- **Bookshelf** (`src/components/BookshelfView.tsx`): topics with a passed lesson are linked spines with progress tags in a dark lit `.case` (`.ledge`, brass `.plaque`). Short shelves center; long ones scroll. Keyboard-accessible `.view-toggle` (`aria-pressed`, arrows, Home, End) switches "By discipline"/"Whole library" and saves the choice locally. `spineStyle()` (`src/lib/progress/logic.mjs`) sets `--w` (60-74px), `--h` (250-286px), `--fs` and shade.
- **Dashboard and achievements:** paper `.stats`, `.subject`, `.chart-card`, `.mastery-card`, `.medal` cards; brass `.completed-marker` and `.tier-badge`; locked cards dim and their badge icons use opacity 0.6.
- **Reading List** (`src/components/ReadingListAddForm.tsx`, `src/components/ReadingListItem.tsx`): add form and status groups. Delete uses a native modal `<dialog>`, scrollable on small screens, starting on Cancel; Escape or Cancel closes it.
- **Loading and errors:** static, hidden, inert skeletons (`src/components/Skeletons.tsx`) reuse layouts and announce a visually hidden status. `aria-busy="true"` buttons keep labels and show a spinner. `src/components/LoadError.tsx` offers "Try again" or "Sign in".

## Motion

- **Reduced motion means no motion.** `@media (prefers-reduced-motion: reduce)` sets `transition: none !important`, `animation: none !important` and `scroll-behavior: auto !important` on all elements, `::before` and `::after`, including fades.
- Spines, sidebar links, buttons, quiz options, reading-list buttons, bookshelf toggle and menu button transition filter, color, background and border over 0.15s, and opacity over 0.1s. No motion tokens or `transition: all`.
- Hover styles apply only under `@media (hover: hover)`. Spine hover is `brightness(1.04)`, overriding `1.08`; there is no tilt or flip.
- Pressed primary buttons move down 1px (a static transform that remains under reduced motion); pressed ghost buttons, reading-list buttons, view toggle and menu toggle use opacity 0.8.
- Only keyframe animation: `pending-spin`, 0.8s linear infinite; static under reduced motion. The skip link appears without transition; `src/lib/ui/form-flow.mjs` scrolls with `behavior: "auto"`.

## Accessibility

- **Targets:** touch targets must be at least 44px. Sidebar links, lesson back link, reminder switch, skip link and recovery links always are. At 820px and below, the same applies to ghost buttons, logo, account link, breadcrumbs, auth links, dashboard card links, entry titles, view toggle and reading-list buttons. Above 820px, breadcrumbs, auth links and dashboard card links are at least 24px, and reading-list buttons are 36px. Inline lesson source citations are unchanged (`tests/unit/hit-targets.test.mjs`).
- **Inputs:** `.auth-form input`, `.rl-field input`, `.rl-field select` and `.report-form textarea` are 16px; no global input rule exists. Reading-list fields are at least 48px tall, report textarea 96px. Email and URL inputs disable spellcheck and auto-capitalization.
- **Tabular numbers:** `.stat-value`, `.chart-num`, `.spine .tag`, `.quiz-result .score strong`, `.tier-progress` and `.rl-count` only.
- **Focus:** `:focus-visible` is 2px solid `--ring`, offset 3px. Sidebar, auth header, bookshelf cases and placards use `--ring-on-dark`; spines use a 3px ring; several form controls use a 2px offset. Quiz radios show the ring on their label.
- **Keyboard and screen readers:** the mobile menu traps Tab/Shift+Tab; Escape closes it and restores focus to its button if needed. Skip link targets `main#main`. Grading focuses the score and Retry the first question (`src/components/useFormFlow.ts`); forms focus the first invalid field. `.visually-hidden` holds screen-reader text; decorative menu, external-link and quiz icons are `aria-hidden="true"`.
- **Touch:** `touch-action: manipulation`, tap highlight `rgba(168, 145, 95, 0.18)`. Zoom is unrestricted; no full-bleed safe areas.
- **Contrast:** text at least 4.5:1. Use `--brass-ink`, not `--brass`, on light surfaces (`--brass` on light `--paper` is about 2.8:1). Input borders and sidebar ghost-button borders are tested at 3:1 in both themes. Locked medal text uses `--body` (`tests/unit/accessibility-polish.test.mjs`).

## What to avoid

Any violation of the design rules above, hover effects outside `@media (hover: hover)`, `transition: all`,
removing visible focus, letting the sticky mobile top bar cover focused elements, and former product names.
The product is always **Well-Read**, with the hyphen.

## Known inconsistencies

These are recorded as they exist; this document does not change the code. Ratios below are calculated from
the base colors in `src/app/globals.css`, ignoring gradient overlays.

- The design rules name 600px as the breakpoint, but the sidebar and most mobile target sizes change at 820px.
- The stylesheet's opening comment says all colors are tokens; see "Literal colors" above.
- Contrast is not consistent everywhere: in light mode, `.stat-soon` keeps its `.stat-label` in `--sub` on `--locked-bg`, which is about 4.28:1. In dark mode, the delete confirmation button uses white text on `--error` (`#f08a8a`), about 2.41:1 until hovered.
- Control borders are not consistent: review-action ghost buttons use `--line` (about 1.51:1 on light `--paper`), reading-list buttons use `--edge` (about 1.27:1 on light `--option`), and the mobile menu toggle uses `#6a665e` (about 2.74:1 on the light-theme header and 2.08:1 on the dark-theme header).
- `docs/product-brief.md` still describes a simplified 16/32px tab icon, which was later replaced so the same artwork is used at every size. `docs/runbook.md` lists only six discipline color tokens and omits `teal`.
- The planned TSK-024 entry in `ROADMAP.md` proposes a simple fade under reduced motion. The current rule is no motion under reduced motion.

## Captured current design system

`src/app/globals.css` is the source of truth for the complete rules. Custom properties and colors are listed above; this index records other key values with example selectors. This index describes the current implementation and does not introduce a new scale.

| Category | Values and example selectors |
|---|---|
| Font weights | `400` (`h1, h2, h3`); `600` (`.spine .tag`); `700` (`.subject-tier`) |
| Line heights | `1.6` (`body`); `1.1` (`h1, h2, h3`); `1.2` (`.logo`); `1.5` (`.rl-dialog p`); `1.8` (`.entry p`) |
| Letter spacing | `0.36em` (`.eyebrow`); `0.16em` (`.rl-btn`); `0.2em` (`.sidebar nav a`); `0.18em` (`.logo`); `0.01em` (`.hero h1`) |
| Padding | `11px 14px` (`.sidebar nav a`); `8px 14px` (`.btn-ghost`); `64px 40px 100px` (`main`); `14px 18px` (`.opts label`); `12px 14px` (`.auth-form input`) |
| Gaps | `12px` (`.sidebar nav a`); `6px` (`.stat`); `14px` (`.opts label`); `8px` (`.chart`) |
| Margins | `0` (`body`); `0 auto` (`main`); `14px 0 10px` (`.hero h1`); `18px 0 12px` (`.lesson h1`) |
| Borders | `1px solid var(--ghost-edge)` (`.btn-ghost`); `0` (`.btn, .submit`); `1px solid var(--line)` (`.auth-form input`); `1px solid var(--edge)` (`.rl-btn`); `border-top: 2px solid #b49a63` (`.case`); `border-bottom: 1px solid var(--line)` (`.entry`); `border-left: 2px solid var(--brass)` (`.quiz-result .explain`) |
| Shadows | `0 30px 40px -24px rgba(30, 25, 15, 0.55), 0 2px 6px rgba(30, 25, 15, 0.2), inset 0 1px 0 #d8c08a` (`.case`); `2px 0 4px rgba(0, 0, 0, 0.45), 0 -1px 0 rgba(255, 255, 255, 0.08) inset` (`.spine`); `inset 0 1px 0 var(--bevel-hi), var(--lift)` (`.subject`) |
| Breakpoints and media | `@media (prefers-color-scheme: dark)` (`:root`); `@media (hover: hover)` (`a:hover`); `@media (max-width: 820px)` (`.sidebar`); `@media (prefers-reduced-motion: reduce)` (`*, *::before, *::after`); `@media (max-width: 600px)` (`main`) |
