# Well-Read design

Well-Read's current visual system is design **C2** ("gallery"): warm paper backgrounds, charcoal,
muted brass and discipline colors, serif headings, small widely tracked uppercase labels, thin rules,
and a bookshelf shown as lit display cases. The stylesheet is [`src/app/globals.css`](src/app/globals.css),
the only one in the repo. Several selectors are styled more than once there; later sections,
especially "Depth (TSK-010)", override earlier declarations.

Before any UI work, read DESIGN.md and apply the web-interface-guidelines and make-interfaces-feel-better skills; note both in the PR body.

## Design rules

Moved from section 6 of [`instructions.md`](instructions.md).

- **Visual system:** design "C2" in plain CSS (`src/app/globals.css`). Use the existing CSS custom properties
  (charcoal `--char` #232326, brass/gold `--brass` #a8915f, ink, paper) and the dark-mode overrides.
  - No Tailwind, CSS frameworks or web fonts.
  - Discipline colors come from tokens in `src/content/colors.mjs`, mapped only in CSS.
- **Icon:** the flat charcoal-and-gold book-spines mark (option B, polished Nov 11, 2026), with the same art at
  every size. Do not introduce realistic, ornate or bright-color icon styles, or a separate simplified tab
  icon. Sources are in `docs/design/icons/`.
- **Phone first:** 390px is the target width, with a 600px breakpoint. Touch targets are at least 44px.
  Check layouts at 375px.
- **Accessibility:**
  - Semantic elements and labels on every control.
  - Focus always visible (gold rings).
  - Keyboard support for menus and dialogs.
  - Motion off under `prefers-reduced-motion`.
  - Text contrast of at least 4.5:1.
- **Emoji:** use SVG icons in the UI, not emoji glyphs (see the badge icons in `src/achievements/icons.mjs`).
- **Public files:** add them to the public-path allowlist explicitly (`PUBLIC_PATHS` in `src/lib/auth/logic.mjs`
  and the proxy matcher). A file extension does not make a path public.

Additional house rules, recorded for the UI audit in [`ROADMAP.md`](ROADMAP.md): 44px mobile hit areas
(24px floor on desktop), plain CSS in `globals.css`, no new libraries, motion libraries or paid fonts,
no emojis, and the gallery/bookshelf look and sidebar layout stay as they are. Reduced motion means no motion.

## Reference

- **Refero Styles:** [Refero Styles](https://styles.refero.design/) was considered; Mike chose no outside reference.
- **Chosen reference:** **No outside reference. The current charcoal, brass and parchment system, in both light and dark themes, is the reference.** See [Captured current design system](#captured-current-design-system).

  - Mike: "I don't like either for gove patch notes.  I really like that scheme at the moment so maybe we just extract that setup and put it in the design file? I also feel the same way for well-read." (Dec 30, 2026, relayed by Product Lead).
- **Bookshelf interactions:** [freeuni.tech](https://www.freeuni.tech/) is the inspiration for TSK-023 (bookshelf hover interaction) and TSK-024 (flip open a book to show its lessons). Both are **Planned** in [`ROADMAP.md`](ROADMAP.md), where they were added by [PR #77](https://github.com/mvaldes7/Well-Read/pull/77). Neither is built yet. TSK-023 says to first look at a lightweight CSS 3D tilt or pull-out effect before adding three.js.
- **Existing internal references:** comments in [`src/app/globals.css`](src/app/globals.css) say the sidebar and the bookshelf follow Mike's or approved mockups. The Reading List comment refers to `mockups/original/reading-list.png`, which is not in this repository. The book-spines icon and its alternates are in [`docs/design/icons/`](docs/design/icons/README.md).

## Color and themes

All tokens in this section are from [`src/app/globals.css`](src/app/globals.css). There are light and
dark themes. `:root` sets `color-scheme: light dark`, and the dark theme applies automatically through
`@media (prefers-color-scheme: dark)`. There is no in-app theme toggle. Tokens are declared in several
`:root` blocks: base (line 3), depth (line 460), locked states (line 524), and progress fill (line 542).

"Unchanged" means the dark theme does not override that token.

| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| `--wall` | `#eeebe5` | `#1c1b1e` | Page background |
| `--wall-glow` | `#f6f4f0` | `#26252a` | Radial glow at the top of the page |
| `--paper` | `#f7f5f0` | `#26262a` | Cards, quiz frame, dialogs |
| `--option` | `#ffffff` | `#2e2e33` | Inputs, quiz options, secondary tracks |
| `--ink` | `#26262a` | `#e9e5dc` | Primary text and links |
| `--body` | `#3d3a35` | `#d6d1c6` | Long-form text |
| `--sub` | `#6b675f` | `#a9a59c` | Secondary text |
| `--line` | `#cfc9bd` | `#3d3d42` | Dividers and light decorative borders |
| `--field-edge` | `#8f897e` | `#8a867e` | Input boundaries, at least 3:1 |
| `--ghost-edge` | `#7f7a70` | `#8a867e` | Ghost button boundary |
| `--char` | `#232326` | Unchanged | Charcoal surfaces and light-theme primary buttons |
| `--char-line` | `#45423c` | Unchanged | Dividers on charcoal |
| `--on-char` | `#e9e5dc` | Unchanged | Text on charcoal; dark-theme primary button background |
| `--on-char-sub` | `#a9a59c` | Unchanged | Secondary text on charcoal |
| `--brass` | `#a8915f` | Unchanged | Decorative, and text on charcoal only |
| `--brass-ink` | `#7a6536` | `#c2a76c` | Brass-colored text on page surfaces |
| `--brass-hi` | `#e2cb93` | Unchanged | Light stop of brass gradients |
| `--brass-lo` | `#b3985c` | Unchanged | Lower stop of brass gradients; default chart bars |
| `--brass-text` | `#2a2214` | Unchanged | Text on brass |
| `--pass` | `#1d6b35` | `#7fcf95` | Success |
| `--error` | `#9b1c1c` | `#f08a8a` | Error and destructive action |
| `--ring` | `#7a6536` | `#c9ad72` | Focus ring on page surfaces |
| `--ring-on-dark` | `#e2cb93` | Unchanged | Focus ring on charcoal surfaces |
| `--header-bg` | `#232326` | `#38363e` | Sidebar and auth header |
| `--header-border` | `transparent` | `#a8915f` | Sidebar and auth header border |
| `--tagline` | `#a8915f` | `#c2a76c` | Logo tagline |
| `--edge` | `rgba(38, 38, 42, 0.16)` | `rgba(0, 0, 0, 0.55)` | Card and control border |
| `--bevel-hi` | `rgba(255, 255, 255, 0.75)` | `rgba(255, 255, 255, 0.07)` | Top highlight |
| `--lift` | `0 1px 1px rgba(30, 25, 15, 0.06), 0 2px 4px rgba(30, 25, 15, 0.06), 0 14px 28px -16px rgba(30, 25, 15, 0.3)` | `0 1px 1px rgba(0, 0, 0, 0.35), 0 2px 4px rgba(0, 0, 0, 0.3), 0 16px 30px -16px rgba(0, 0, 0, 0.7)` | Layered card shadow |
| `--locked-bg` | `#e4e0d8` | `#201f23` | Locked, unavailable, and skeleton background |
| `--locked-medal` | `#c9c4b9` | `#3a3940` | Locked medal background |
| `--locked-glyph` | `#4a4740` | `#c9c4b9` | Locked medal glyph |
| `--progress-fill` | `linear-gradient(#9a8250, #7a6536)` | `linear-gradient(var(--brass-hi), var(--brass-lo))` | Mastery progress fill |

Browser theme colors in [`src/app/layout.tsx`](src/app/layout.tsx) match `--header-bg`: `#232326` in light
and `#38363e` in dark. The manifest in [`src/app/manifest.ts`](src/app/manifest.ts) uses `#232326` as its
theme color and `#eeebe5` as its background.

### Discipline colors

Disciplines name a token from `DISCIPLINE_COLORS` in [`src/content/colors.mjs`](src/content/colors.mjs).
The `.cover-<token>` classes in [`src/app/globals.css`](src/app/globals.css) map each token to three muted
shades; `.shade-0`, `.shade-1`, and `.shade-2` then set `--spine`. These shades are the same in both themes.
The discipline mapping is in [`src/content/disciplines.json`](src/content/disciplines.json).

| Token | Discipline | `--shade-0` | `--shade-1` | `--shade-2` |
| --- | --- | --- | --- | --- |
| `crimson` | World History | `#6f2b30` | `#7d3a3b` | `#5c2529` |
| `navy` | Philosophy | `#2a3650` | `#3f4f6c` | `#34405e` |
| `forest` | Poetry & Literature | `#2c4636` | `#3e5744` | `#34503d` |
| `amber` | Ancient History | `#6a4b1e` | `#5c4019` | `#654820` |
| `plum` | Art History | `#4e2d4a` | `#603b5a` | `#57334f` |
| `slate` | American Civics | `#383e46` | `#4a5159` | `#41474f` |
| `teal` | Religious Studies | `#1f4a4c` | `#2b5557` | `#275255` |

Subject cards and mastery cards set `--accent` to `--shade-1`. In dark mode, subject cards, mastery cards,
and discipline-colored chart bars lighten that shade with `color-mix(in srgb, var(--shade-1) 45%, #e8dcc0)`.
Spine titles are `#efe3c8`.

### Literal colors

The opening comment of `src/app/globals.css` says "All colors are tokens here," but the stylesheet also
contains literal colors. Examples: logo and light-theme primary button text `#f3efe6`, light primary
button hover `#3a3a3f`, dark primary button hover `#fff`, sidebar streak numbers `#e2cb93` (the same value
as `--brass-hi`), the mobile menu border `#6a665e`, destructive button hover `#7f1616`, and dark destructive
button text `#fff`. The bookshelf display cases, plaques, and medallions use literal gradients and shadows.
Fallbacks repeat colors too, such as `var(--shade-0, #6f2b30)` in `.motif`.

## Typography

Fonts are system stacks in [`src/app/globals.css`](src/app/globals.css). No web fonts are loaded, and no
monospace font is defined.

- `--serif`: `"Didot", "Bodoni 72", "Bodoni Moda", "Big Caslon", "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif`. Used for headings, the logo, index numbers, quiz legends and scores, book spine titles, reading-list titles, and statistics.
- `--sans`: `"Avenir Next", Avenir, "Helvetica Neue", "Segoe UI", system-ui, -apple-system, Roboto, Arial, sans-serif`. Used for the body, labels, navigation, and controls.

Body text is 16px with line height 1.6. `h1`, `h2`, and `h3` use the serif at weight 400, line height 1.1,
and `text-wrap: balance`; `.rl-section h2` is an exception at weight 600. Selected introductory and body
text uses `text-wrap: pretty`. The page sets antialiased font smoothing. There is no separate rule for `h4` or lower headings.

There is no token scale for font sizes. Sizes are written per selector and include fractional values
(9.5px, 10.5px, 12.5px, 14.5px). The main values are:

| Element | Default | Smaller screens |
| --- | --- | --- |
| Home hero `h1` (`.hero h1`) | 64px | 44px at 600px and below |
| Lesson title (`.lesson h1`) | 62px, line height 1.05 | 40px at 600px and below |
| Page title (`.page-head h1`) | 56px | 44px at 600px and below |
| Auth title, 404 code | 44px; 120px | 404 code 84px at 600px and below |
| Bookshelf discipline heading (`.walltext h2`) | 38px | 32px at 600px and below |
| Index and lesson entry `h2` | 30px | 26px at 600px and below |
| Key facts, sources, review item headings | 26px | No change |
| Dashboard, chart, mastery, and achievement card headings | 22px | 19px at 820px and below (dashboard, charts) or 600px and below (mastery, achievements) |
| Quiz legend | 22px | No change |
| Page introduction (`.page-head .dek`) | 20px serif italic | 18px at 600px and below |
| Book spine title | 13-19px, set by `spineStyle()` | Same |
| Index and lesson text (`.entry p`) | 16px, line height 1.8 | Same |
| General secondary text | Often 13px, 14px, 14.5px, or 15px | Varies by component |
| Uppercase labels, navigation, buttons | Mostly 9-13px | Varies by component |

Labels such as `.eyebrow`, `.section-title`, `.meta`, breadcrumbs, navigation links, form labels, and buttons
are uppercase with wide letter spacing, ranging from about 0.04em to 0.42em. For example, `.eyebrow` is
11px with 0.36em, and `.btn` is 12px with 0.32em. Review metadata (`.review-meta`) deliberately uses normal
case, and most review pills use capitalized text. Key facts and sources are numbered with upper-case Roman
numeral CSS counters.

## Layout, spacing, and radius

From [`src/app/globals.css`](src/app/globals.css):

- `--page`: 1160px maximum width for `main`. `--measure`: 840px for narrower content (`.narrow`, `.entries`, `.rl`).
- Dashboard, chart, mastery, and achievement grids go up to 980px. Auth pages are 440px, delete dialogs up to 440px, unavailable reading-list notices 520px, and the 404 page 560px.
- `--topbar-h`: 73px, the mobile top bar height. At 820px and below, `html` has `scroll-padding-top: calc(var(--topbar-h) + 14px)`.
- `main` padding is `64px 40px 100px`, and `40px 18px 70px` at 600px and below.
- The body background is a subtle radial `--wall-glow` over `--wall`. Body, shell, and sidebar use `100vh` followed by `100dvh`.

### Breakpoints

| Width | Behavior |
| --- | --- |
| Above 820px | Two-column shell: sticky 248px sidebar and the main content. |
| 820px and below | Sidebar becomes a sticky top bar with a Menu button. Dashboard stats go from five columns to two; subject and chart grids become one column. Reading-list fields go from four columns to two. Most mobile 44px minimum heights apply. |
| 600px and below | Smaller page padding and headings. Index entries, key facts, quiz options, bookshelf sections, mastery cards, and achievement medals become single columns. The bookshelf case shrinks from 340px to 310px; spines keep the same pixel sizes. |

The target phone width is 390px, and layouts are also checked at 375px.

### Spacing

There are no spacing tokens. Each component declares its own margins, padding, and gaps. Examples of grid
and flex gaps: 3px between book spines, 4px between sidebar links, 8px between reading-list actions,
10px between Dig deeper choices, 12px between quiz options, 14px between stats (12px on smaller screens),
and 16px between dashboard cards, mastery cards, and medals. Dashboard subject cards and mastery cards
are padded `20px 22px 18px`, and 16px on smaller screens. Index entries use vertical padding and a 1px
`--line` divider instead of boxes.

### Radius and depth

There are no radius tokens. The comment that starts the "Depth" section describes 1px crisp borders,
2px radii, and layered shadows with a top highlight.

- **2px:** most buttons, cards, inputs, reading-list items, and dialogs.
- **1px:** small markers, progress bars, brass tags, and swatches.
- **2px 2px 0 0:** book spines and bookshelf cases. Other 1px partial rounds appear on the spine motif and bookends.
- **0:** the quiz frame, whose outer outline is offset 8px (5px at 600px and below).
- **4px:** bottom corners of the small decorative `::before` on a bookshelf case.
- **50%:** mastery dots, tier markers, medallions, and the pending spinner.
- **999px:** review pills (`.pill`), the only fully rounded pill.

Cards typically combine `var(--paper)`, a 1px `--edge` border, and
`inset 0 1px 0 var(--bevel-hi), var(--lift)`. Inputs have a small inset shadow. Primary buttons have a
gradient and bevel. Locked cards use `--locked-bg` and an inset shadow.

## Components and patterns

Unless noted, class styles below are in [`src/app/globals.css`](src/app/globals.css).

- **Page shell and navigation** ([`src/app/layout.tsx`](src/app/layout.tsx), [`src/components/Sidebar.tsx`](src/components/Sidebar.tsx)): a "Skip to content" link comes first. The dark sidebar holds the logo, main navigation with 18px icons, streaks, and the user menu. Signed-out auth pages use a single dark `auth-header` with only the logo. Sidebar hover is a neutral grey tint and edge; the current page (`aria-current="page"`) is brass text at weight 600 on a brass tint with a solid brass left edge.
- **Logo and icons** ([`src/components/LogoMark.tsx`](src/components/LogoMark.tsx), [`src/components/NavIcon.tsx`](src/components/NavIcon.tsx), [`src/achievements/icons.mjs`](src/achievements/icons.mjs)): the logo is an uppercase serif wordmark, 22px (19px in the sidebar and at 600px and below), with the small tagline "A personal collection". The mark is 34px, or 28px at 600px and below. Sources for the chosen book-spines mark are in [`docs/design/icons/README.md`](docs/design/icons/README.md).
- **Page headings and index lists:** centered `.hero` and `.page-head` blocks, with an eyebrow above the title. Page heads use an italic serif introduction. Centered uppercase `.breadcrumbs` use brass-colored `/` separators that trail each crumb. `.entries` and `.entry` list disciplines, topics, and lesson sections; some entries start with a large serif number. A four-bar `.motif` repeats the book-spine shape.
- **Links:** ink-colored text with brass underlines offset by 3px. Underlines thicken to 2px on hover for the general link style.
- **Buttons:**
  - `.btn` and `.submit`: uppercase, letter-spaced primary buttons. Charcoal with light text in light mode; `.btn` inverts in dark mode to `--on-char` background and `--char` text.
  - Disabled `.btn` has opacity 0.7 and a progress cursor; disabled `.rl-btn` has opacity 0.6.
  - `.btn-ghost`: transparent button with `--ghost-edge`, originally styled for the dark sidebar. Variants `.dig-choice` and `.report-open` inherit text color and use a `--sub` border. Review actions override it to `--ink` text with a `--line` border.
  - `.rl-btn`: smaller secondary button on `--option`, also used by the reminder controls. `.rl-delete` uses error-colored text.
  - `.rl-confirm-delete`: destructive button with an `--error` background.
- **Forms:** `.auth-form`, `.rl-field`, and `.report-form` use small uppercase labels above the fields. Invalid auth and reading-list fields use `aria-invalid="true"` and get an `--error` border.
- **Quiz** ([`src/components/Quiz.tsx`](src/components/Quiz.tsx), [`src/components/DigQuiz.tsx`](src/components/DigQuiz.tsx)): `.quiz-frame` is a paper panel with an offset outer outline, reused for auth pages. Questions are fieldsets with serif legends. Options are radio labels in two columns, or one at 600px and below; the selected option gets an ink border and inset line. Results show a large serif score, with `--pass` and `--error` for correct and incorrect answers, plus SVG check and close icons.
- **Lessons:** key facts sit in a charcoal `.placard` with an inner bordered frame. Sources follow in `.sources`. AI-generated lessons always carry an "AI-generated" badge ([`src/app/dig/page.tsx`](src/app/dig/page.tsx)).
- **Bookshelf** ([`src/components/BookshelfView.tsx`](src/components/BookshelfView.tsx)): each topic with a passed lesson is a vertical book spine linking to the topic. Spines stand in a dark, lit `.case` with a `.ledge` and brass `.plaque`, and each has a brass tag showing completed lessons out of total lessons. Short shelves are centered with auto margins; overflowing shelves scroll horizontally. The `.view-toggle` switches between "By discipline" and "Whole library", marks the choice with `aria-pressed`, supports arrow keys, Home, and End, and remembers the choice on the device. `spineStyle()` in [`src/lib/progress/logic.mjs`](src/lib/progress/logic.mjs) derives a stable width (60-74px), height (250-286px), shade, and title size from the discipline and topic.
- **Dashboard, progress, and achievements:** paper cards for `.stats`, `.subject`, `.chart-card`, `.mastery-card`, and `.medal`. Brass gradient badges mark completion and reached tiers (`.completed-marker`, `.tier-badge`). Locked achievements dim the card background and medallion; locked badge icons have opacity 0.6.
- **Reading List** ([`src/components/ReadingListAddForm.tsx`](src/components/ReadingListAddForm.tsx), [`src/components/ReadingListItem.tsx`](src/components/ReadingListItem.tsx)): an add form and lists grouped by status. Deletion opens a native modal `<dialog>` that scrolls on small screens; Cancel is focused initially, and Escape or Cancel closes it.
- **Loading and errors:** skeletons in [`src/components/Skeletons.tsx`](src/components/Skeletons.tsx) are static, reuse the real layout classes, and are hidden and inert; only a visually hidden status message is announced. Pending buttons keep their label and show a CSS spinner when `aria-busy="true"`. Error states in [`src/components/LoadError.tsx`](src/components/LoadError.tsx) offer "Try again" or "Sign in".

## Motion

From [`src/app/globals.css`](src/app/globals.css):

- **Reduced motion means no motion.** Under `@media (prefers-reduced-motion: reduce)`, every element and `::before` and `::after` gets `transition: none !important`, `animation: none !important`, and `scroll-behavior: auto !important`. This includes fades.
- Book spines, sidebar links, buttons, quiz options, reading-list buttons, the bookshelf toggle, and the menu button share one transition: filter, color, background color, and border color over 0.15s, and opacity over 0.1s. No easing or duration tokens are defined, and no rule uses `transition: all`.
- Hover styles are limited to `@media (hover: hover)`. A book spine brightens to `brightness(1.04)`, which overrides the earlier `1.08`. There is no book tilt or flip.
- Primary buttons move down 1px when pressed. Secondary controls (ghost buttons, reading-list buttons, view toggle, menu toggle) drop to opacity 0.8 when pressed. The 1px pressed position is a static transform, not a transition, so the reduced-motion rule does not remove it.
- The only keyframe animation is `pending-spin`, 0.8s linear infinite. With reduced motion the spinner remains as a static ring.
- The skip link appears on focus without a transition. Scripted scrolling in [`src/lib/ui/form-flow.mjs`](src/lib/ui/form-flow.mjs) uses `behavior: "auto"`.

## Accessibility

From [`src/app/globals.css`](src/app/globals.css) unless noted:

- **Targets:** touch targets are required to be at least 44px. Sidebar links, the lesson back link, the reminder switch, the skip link, and recovery links are at least 44px tall at every width. At 820px and below, ghost buttons, the logo, the account link, breadcrumbs, auth links, dashboard card links, entry titles, the view toggle, and reading-list buttons also get a 44px minimum height. Above 820px, some small links have a 24px minimum: breadcrumbs, auth links, and dashboard card links. Reading-list buttons are 36px tall above 820px. The roadmap leaves lesson source links as they are because they are inline citations. See [`tests/unit/hit-targets.test.mjs`](tests/unit/hit-targets.test.mjs).
- **Inputs:** `.auth-form input`, `.rl-field input`, `.rl-field select`, and `.report-form textarea` are 16px. Reading-list inputs and selects are at least 48px tall, and the report textarea is at least 96px tall. There is no global rule for all inputs. Email and URL inputs turn off spellcheck and auto-capitalization.
- **Tabular numbers:** `font-variant-numeric: tabular-nums` applies only to `.stat-value`, `.chart-num`, `.spine .tag`, `.quiz-result .score strong`, `.tier-progress`, and `.rl-count`. It is not global.
- **Focus:** `:focus-visible` is a 2px solid `--ring` with a 3px offset. The sidebar, auth header, bookshelf cases, and placards use `--ring-on-dark`. Book spines use a 3px ring. Several form controls use a 2px offset. Quiz radio buttons hide their own outline and show the ring on the surrounding label.
- **Keyboard and screen readers:** the open mobile menu traps Tab and Shift+Tab, and Escape closes it, returning focus to the menu button if focus was inside the menu. The skip link targets `main#main`. After grading, focus moves to the quiz score; Retry moves focus to the first question ([`src/components/useFormFlow.ts`](src/components/useFormFlow.ts)). Forms focus the first invalid field. `.visually-hidden` provides screen-reader-only text. Menu, external-link, and quiz icons are decorative SVGs with `aria-hidden="true"`.
- **Touch:** controls use `touch-action: manipulation` and a brass tap highlight, `rgba(168, 145, 95, 0.18)`. The viewport does not restrict zoom and does not use full-bleed safe areas.
- **Contrast:** text should be at least 4.5:1. Use `--brass-ink` rather than `--brass` for brass text on light backgrounds; `--brass` on `--paper` in light mode is about 2.8:1. Input borders and ghost button borders on the dark sidebar are tested for at least 3:1 in both themes. Locked medal text uses `--body`. [`tests/unit/accessibility-polish.test.mjs`](tests/unit/accessibility-polish.test.mjs) tests several of these constraints.

## What to avoid

- Tailwind, CSS frameworks, web fonts, paid fonts, and new motion or other libraries.
- Emoji glyphs in the UI. Use SVG icons.
- Realistic, ornate, or bright-color icons, and a separate simplified tab icon.
- Hover effects outside `@media (hover: hover)`, `transition: all`, and motion of any kind under reduced motion.
- Removing visible focus, or letting the sticky mobile top bar cover focused elements.
- Former product names. The product is always **Well-Read**, with the hyphen.

## Known inconsistencies

These are recorded as they exist; this document does not change the code. Ratios below are calculated from
the base colors in [`src/app/globals.css`](src/app/globals.css), ignoring gradient overlays.

- The design rules name 600px as the breakpoint, but the sidebar and most mobile target sizes change at 820px.
- The stylesheet's opening comment says all colors are tokens; see "Literal colors" above.
- Contrast is not consistent everywhere: in light mode, `.stat-soon` keeps its `.stat-label` in `--sub` on `--locked-bg`, which is about 4.28:1. In dark mode, the delete confirmation button uses white text on `--error` (`#f08a8a`), about 2.41:1 until hovered.
- Control borders are not consistent: review-action ghost buttons use `--line` (about 1.51:1 on light `--paper`), reading-list buttons use `--edge` (about 1.27:1 on light `--option`), and the mobile menu toggle uses `#6a665e` (about 2.74:1 on the light-theme header and 2.08:1 on the dark-theme header).
- [`docs/product-brief.md`](docs/product-brief.md) still describes a simplified 16/32px tab icon, which was later replaced so the same artwork is used at every size. [`docs/runbook.md`](docs/runbook.md) lists only six discipline color tokens and omits `teal`.
- The planned TSK-024 entry in [`ROADMAP.md`](ROADMAP.md) proposes a simple fade under reduced motion. The current rule is no motion under reduced motion.

## Captured current design system

This section records the current visual system as the reference for future work. Values were extracted from `src/app/globals.css` and, where noted, component styles. They describe the current implementation and do not introduce a new scale. Update this section when the stylesheet changes.

### Custom properties

| Selector and condition | Property | Value |
|---|---|---|
| `:root` | `color-scheme` | `light dark` |
| `:root` | `--wall` | `#eeebe5` |
| `:root` | `--wall-glow` | `#f6f4f0` |
| `:root` | `--paper` | `#f7f5f0` |
| `:root` | `--option` | `#ffffff` |
| `:root` | `--ink` | `#26262a` |
| `:root` | `--body` | `#3d3a35` |
| `:root` | `--sub` | `#6b675f` |
| `:root` | `--line` | `#cfc9bd` |
| `:root` | `--field-edge` | `#8f897e` |
| `:root` | `--ghost-edge` | `#7f7a70` |
| `:root` | `--char` | `#232326` |
| `:root` | `--char-line` | `#45423c` |
| `:root` | `--on-char` | `#e9e5dc` |
| `:root` | `--on-char-sub` | `#a9a59c` |
| `:root` | `--brass` | `#a8915f` |
| `:root` | `--brass-ink` | `#7a6536` |
| `:root` | `--brass-hi` | `#e2cb93` |
| `:root` | `--brass-lo` | `#b3985c` |
| `:root` | `--brass-text` | `#2a2214` |
| `:root` | `--pass` | `#1d6b35` |
| `:root` | `--error` | `#9b1c1c` |
| `:root` | `--ring` | `#7a6536` |
| `:root` | `--ring-on-dark` | `#e2cb93` |
| `:root` | `--header-bg` | `#232326` |
| `:root` | `--header-border` | `transparent` |
| `:root` | `--tagline` | `#a8915f` |
| `:root` | `--serif` | `"Didot", "Bodoni 72", "Bodoni Moda", "Big Caslon", "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif` |
| `:root` | `--sans` | `"Avenir Next", Avenir, "Helvetica Neue", "Segoe UI", system-ui, -apple-system, Roboto, Arial, sans-serif` |
| `:root` | `--page` | `1160px` |
| `:root` | `--topbar-h` | `73px` |
| `:root` | `--measure` | `840px` |
| `@media (prefers-color-scheme: dark) > :root` | `--wall` | `#1c1b1e` |
| `@media (prefers-color-scheme: dark) > :root` | `--wall-glow` | `#26252a` |
| `@media (prefers-color-scheme: dark) > :root` | `--paper` | `#26262a` |
| `@media (prefers-color-scheme: dark) > :root` | `--option` | `#2e2e33` |
| `@media (prefers-color-scheme: dark) > :root` | `--ink` | `#e9e5dc` |
| `@media (prefers-color-scheme: dark) > :root` | `--body` | `#d6d1c6` |
| `@media (prefers-color-scheme: dark) > :root` | `--sub` | `#a9a59c` |
| `@media (prefers-color-scheme: dark) > :root` | `--line` | `#3d3d42` |
| `@media (prefers-color-scheme: dark) > :root` | `--field-edge` | `#8a867e` |
| `@media (prefers-color-scheme: dark) > :root` | `--ghost-edge` | `#8a867e` |
| `@media (prefers-color-scheme: dark) > :root` | `--brass-ink` | `#c2a76c` |
| `@media (prefers-color-scheme: dark) > :root` | `--pass` | `#7fcf95` |
| `@media (prefers-color-scheme: dark) > :root` | `--error` | `#f08a8a` |
| `@media (prefers-color-scheme: dark) > :root` | `--ring` | `#c9ad72` |
| `@media (prefers-color-scheme: dark) > :root` | `--header-bg` | `#38363e` |
| `@media (prefers-color-scheme: dark) > :root` | `--header-border` | `#a8915f` |
| `@media (prefers-color-scheme: dark) > :root` | `--tagline` | `#c2a76c` |
| `.cover-crimson` | `--shade-0` | `#6f2b30` |
| `.cover-crimson` | `--shade-1` | `#7d3a3b` |
| `.cover-crimson` | `--shade-2` | `#5c2529` |
| `.cover-navy` | `--shade-0` | `#2a3650` |
| `.cover-navy` | `--shade-1` | `#3f4f6c` |
| `.cover-navy` | `--shade-2` | `#34405e` |
| `.cover-forest` | `--shade-0` | `#2c4636` |
| `.cover-forest` | `--shade-1` | `#3e5744` |
| `.cover-forest` | `--shade-2` | `#34503d` |
| `.cover-amber` | `--shade-0` | `#6a4b1e` |
| `.cover-amber` | `--shade-1` | `#5c4019` |
| `.cover-amber` | `--shade-2` | `#654820` |
| `.cover-plum` | `--shade-0` | `#4e2d4a` |
| `.cover-plum` | `--shade-1` | `#603b5a` |
| `.cover-plum` | `--shade-2` | `#57334f` |
| `.cover-slate` | `--shade-0` | `#383e46` |
| `.cover-slate` | `--shade-1` | `#4a5159` |
| `.cover-slate` | `--shade-2` | `#41474f` |
| `.cover-teal` | `--shade-0` | `#1f4a4c` |
| `.cover-teal` | `--shade-1` | `#2b5557` |
| `.cover-teal` | `--shade-2` | `#275255` |
| `.shade-0` | `--spine` | `var(--shade-0)` |
| `.shade-1` | `--spine` | `var(--shade-1)` |
| `.shade-2` | `--spine` | `var(--shade-2)` |
| `.subject` | `--accent` | `var(--shade-1)` |
| `@media (prefers-color-scheme: dark) > .subject` | `--accent` | `color-mix(in srgb, var(--shade-1) 45%, #e8dcc0)` |
| `:root` | `--bevel-hi` | `rgba(255, 255, 255, 0.75)` |
| `:root` | `--edge` | `rgba(38, 38, 42, 0.16)` |
| `:root` | `--lift` | `0 1px 1px rgba(30, 25, 15, 0.06), 0 2px 4px rgba(30, 25, 15, 0.06), 0 14px 28px -16px rgba(30, 25, 15, 0.3)` |
| `@media (prefers-color-scheme: dark) > :root` | `--bevel-hi` | `rgba(255, 255, 255, 0.07)` |
| `@media (prefers-color-scheme: dark) > :root` | `--edge` | `rgba(0, 0, 0, 0.55)` |
| `@media (prefers-color-scheme: dark) > :root` | `--lift` | `0 1px 1px rgba(0, 0, 0, 0.35), 0 2px 4px rgba(0, 0, 0, 0.3), 0 16px 30px -16px rgba(0, 0, 0, 0.7)` |
| `:root` | `--locked-bg` | `#e4e0d8` |
| `:root` | `--locked-medal` | `#c9c4b9` |
| `:root` | `--locked-glyph` | `#4a4740` |
| `@media (prefers-color-scheme: dark) > :root` | `--locked-bg` | `#201f23` |
| `@media (prefers-color-scheme: dark) > :root` | `--locked-medal` | `#3a3940` |
| `@media (prefers-color-scheme: dark) > :root` | `--locked-glyph` | `#c9c4b9` |
| `:root` | `--progress-fill` | `linear-gradient(#9a8250, #7a6536)` |
| `@media (prefers-color-scheme: dark) > :root` | `--progress-fill` | `linear-gradient(var(--brass-hi), var(--brass-lo))` |
| `.mastery-card` | `--accent` | `var(--shade-1)` |
| `@media (prefers-color-scheme: dark) > .mastery-card` | `--accent` | `color-mix(in srgb, var(--shade-1) 45%, #e8dcc0)` |

### Colors written directly in rules

| Value | Selectors and properties |
|---|---|
| `rgba(168, 145, 95, 0.18)` | `a, button, label, summary, select, input[type="radio"], input[type="checkbox"]` `-webkit-tap-highlight-color` |
| `transparent` | `body` `background`, `.sidebar nav a` `border-left`, `.btn-ghost` `background`, `.case-inner` `background`, `.view-toggle button` `background`, `@media (max-width: 820px) > .menu-toggle` `background`, `.spine::after` `background`, `.tier-badge.none` `background`, `.tier-progress progress::-webkit-progress-bar` `background`, `.tier.current .tier-pip` `box-shadow`, `.medal.locked .medallion` `border-color`, `.btn[aria-busy="true"]::before, .dig-choice[aria-busy="true"]::before` `border-right-color`, `.skeleton, .skeleton *` `color`, `.skeleton .subject-bar` `border-color` |
| `rgba(255, 255, 255, 0.07)` | `@media (hover: hover) > .sidebar nav a:hover` `background`, `.btn, .submit` `background-image` |
| `rgba(255, 255, 255, 0.22)` | `@media (hover: hover) > .sidebar nav a:hover` `border-left-color`, `.spine` `box-shadow` |
| `rgba(168, 145, 95, 0.24)` | `.sidebar nav a[aria-current="page"]` `background` |
| `rgba(168, 145, 95, 0.3)` | `@media (hover: hover) > .sidebar nav a[aria-current="page"]:hover` `background` |
| `#e2cb93` | `.streak-list b` `color` |
| `#f3efe6` | `.logo` `color`, `.btn, .submit` `color` |
| `rgba(201, 173, 116, 0.9)` | `.motif i` `box-shadow` |
| `#6f2b30` | `.motif i:nth-child(1)` `background`, `.motif i:nth-child(4)` `background` |
| `#7d3a3b` | `.motif i:nth-child(2)` `background` |
| `#5c2529` | `.motif i:nth-child(3)` `background` |
| `#57544d` | `.placard .in` `border` |
| `#3a3a3f` | `@media (hover: hover) > .btn:hover` `background` |
| `#fff` | `@media (prefers-color-scheme: dark) > @media (hover: hover) > .btn:hover` `background`, `@media (prefers-color-scheme: dark) > .rl-confirm-delete` `color` |
| `#1b1b1e` | `.case` `background` |
| `#2a2a2e` | `.case` `background`, `.view-toggle button[aria-pressed="true"]` `background` |
| `#b49a63` | `.case` `border-top`, `.ledge` `border-top` |
| `rgba(30, 25, 15, 0.55)` | `.case` `box-shadow` |
| `rgba(30, 25, 15, 0.2)` | `.case` `box-shadow` |
| `#d8c08a` | `.case` `box-shadow` |
| `#cdb37a` | `.case::before` `background` |
| `#8d7546` | `.case::before` `background`, `.books .bookend` `background`, `.medallion` `background` |
| `rgba(255, 236, 200, 0.38)` | `.case-inner` `background` |
| `rgba(255, 236, 200, 0.1)` | `.case-inner` `background` |
| `rgba(0, 0, 0, 0.5)` | `.case-inner` `background`, `.books .bookend` `box-shadow`, `.spine .t` `text-shadow`, `.spine .tag` `box-shadow`, `.placard` `box-shadow`, `@media (prefers-color-scheme: dark) > .btn, .submit` `box-shadow`, `.case::before` `box-shadow`, `.case-inner` `box-shadow`, `.plaque` `box-shadow`, `.spine` `background-image`, `.rl-dialog` `box-shadow` |
| `#2c2b2f` | `.case-inner` `background` |
| `#202023` | `.case-inner` `background` |
| `rgba(0, 0, 0, 0.55)` | `.case-inner` `box-shadow`, `.auth-header` `box-shadow`, `.sidebar` `box-shadow`, `.case` `box-shadow`, `.ledge` `box-shadow`, `.books .bookend` `box-shadow`, `.spine` `box-shadow`, `.spine .tag` `box-shadow` |
| `rgba(0, 0, 0, 0.45)` | `.case-inner` `box-shadow`, `.spine` `box-shadow`, `.auth-header` `box-shadow`, `.sidebar` `box-shadow`, `.btn, .submit` `box-shadow`, `.btn:active:not(:disabled), .submit:active:not(:disabled)` `box-shadow` |
| `#d9c189` | `.books .bookend` `background` |
| `#9d8450` | `.books .bookend` `background` |
| `#efe3c8` | `.spine` `color` |
| `#4a4a4a` | `.spine` `background-color`, `.room-whole .swatch i` `background` |
| `rgba(0, 0, 0, 0.35)` | `.spine` `background-image`, `.btn, .submit` `box-shadow`, `.ledge` `box-shadow`, `.books .bookend` `box-shadow`, `.spine` `box-shadow` |
| `rgba(255, 255, 255, 0.1)` | `.spine` `background-image` |
| `rgba(255, 255, 255, 0.03)` | `.spine` `background-image` |
| `rgba(0, 0, 0, 0.08)` | `.spine` `background-image` |
| `rgba(0, 0, 0, 0.4)` | `.spine` `background-image`, `.btn-ghost` `box-shadow` |
| `rgba(255, 255, 255, 0.08)` | `.spine` `box-shadow`, `.ledge` `box-shadow`, `.view-toggle button[aria-pressed="true"]` `box-shadow`, `.btn-ghost` `box-shadow`, `.placard` `box-shadow` |
| `rgba(201, 173, 116, 0.85)` | `.spine .cap` `border-top`, `.spine .cap` `border-bottom` |
| `#3a393e` | `.ledge` `background` |
| `#232326` | `.ledge` `background` |
| `#19191b` | `.ledge` `background` |
| `#e6d09a` | `.plaque` `background` |
| `#c2a76c` | `.plaque` `background` |
| `#a88d55` | `.plaque` `background` |
| `#7c6639` | `.plaque` `border`, `.tier-badge` `border`, `.medallion` `border` |
| `rgba(255, 255, 255, 0.5)` | `.plaque` `box-shadow` |
| `rgba(0, 0, 0, 0.6)` | `.plaque` `box-shadow`, `.case-inner` `box-shadow` |
| `rgba(30, 25, 15, 0.08)` | `.view-toggle` `box-shadow`, `.opts label` `box-shadow`, `.rl-item` `box-shadow` |
| `#3a3a3e` | `.view-toggle button[aria-pressed="true"]` `background` |
| `rgba(255, 255, 255, 0.25)` | `.room-whole .swatch i` `box-shadow` |
| `rgba(0, 0, 0, 0.25)` | `.room-whole .swatch i` `box-shadow`, `.completed-marker, .legend b` `box-shadow`, `.plaque` `box-shadow`, `.spine .tag` `box-shadow`, `.tier-badge` `box-shadow`, `.medallion` `box-shadow`, `.medal.locked .medallion` `box-shadow` |
| `rgba(30, 25, 15, 0.12)` | `.stat-soon` `box-shadow`, `.opts label:has(input:checked)` `box-shadow`, `.auth-form input` `box-shadow`, `.mastery-card.not-started` `box-shadow`, `.medal.locked` `box-shadow`, `.rl-field input, .rl-field select` `box-shadow`, `.rl-unavailable` `box-shadow`, `.report-form textarea` `box-shadow` |
| `#e8dcc0` | `@media (prefers-color-scheme: dark) > .chart-col[class*="cover-"] .chart-bar` `background` |
| `#6a665e` | `@media (max-width: 820px) > .menu-toggle` `border` |
| `rgba(255, 255, 255, 0.04)` | `.auth-header` `box-shadow` |
| `#5f5b53` | `.placard .in` `border-color` |
| `rgba(255, 255, 255, 0.05)` | `.placard .in` `box-shadow` |
| `rgba(0, 0, 0, 0.12)` | `.btn, .submit` `background-image` |
| `rgba(255, 255, 255, 0.16)` | `.btn, .submit` `box-shadow`, `.spine` `background-image` |
| `rgba(0, 0, 0, 0.22)` | `.btn, .submit` `box-shadow`, `@media (prefers-color-scheme: dark) > .btn, .submit` `box-shadow` |
| `rgba(255, 255, 255, 0.35)` | `@media (prefers-color-scheme: dark) > .btn, .submit` `background-image`, `.mastery-dot` `box-shadow` |
| `rgba(0, 0, 0, 0.06)` | `@media (prefers-color-scheme: dark) > .btn, .submit` `background-image` |
| `rgba(255, 255, 255, 0.7)` | `@media (prefers-color-scheme: dark) > .btn, .submit` `box-shadow` |
| `rgba(0, 0, 0, 0.8)` | `@media (prefers-color-scheme: dark) > .btn, .submit` `box-shadow` |
| `rgba(255, 255, 255, 0.55)` | `.completed-marker, .legend b` `box-shadow`, `.books .bookend` `box-shadow`, `.spine .tag` `box-shadow`, `.tier-badge` `box-shadow` |
| `rgba(0, 0, 0, 0.2)` | `.completed-marker, .legend b` `box-shadow`, `.tier-badge` `box-shadow` |
| `rgba(30, 25, 15, 0.22)` | `.case` `box-shadow` |
| `rgba(255, 255, 255, 0.45)` | `.case::before` `box-shadow` |
| `#0d0d0f` | `.case-inner` `outline` |
| `rgba(255, 236, 200, 0.32)` | `.ledge` `box-shadow` |
| `rgba(0, 0, 0, 0.7)` | `.ledge` `box-shadow` |
| `#6f5a30` | `.plaque` `border-color` |
| `rgba(255, 255, 255, 0.6)` | `.plaque` `box-shadow`, `.medallion` `box-shadow` |
| `rgba(255, 255, 255, 0.2)` | `.plaque` `box-shadow` |
| `rgba(255, 255, 255, 0)` | `.spine` `background-image` |
| `rgba(0, 0, 0, 0.16)` | `.spine` `background-image` |
| `rgba(255, 255, 255, 0.09)` | `.spine` `background-image` |
| `rgba(0, 0, 0, 0)` | `.spine` `background-image` |
| `rgba(0, 0, 0, 0.18)` | `.spine` `background-image` |
| `rgba(0, 0, 0, 0.52)` | `.spine` `background-image` |
| `rgba(0, 0, 0, 0.75)` | `.spine::after` `background` |
| `rgba(30, 25, 15, 0.18)` | `.tier-progress progress` `box-shadow` |
| `#f1dfae` | `.medallion` `background` |
| `rgba(30, 25, 15, 0.3)` | `.medallion` `box-shadow` |
| `rgba(20, 18, 15, 0.55)` | `.rl-dialog::backdrop` `background` |
| `#7f1616` | `@media (hover: hover) > .rl-confirm-delete:hover` `background` |
| `currentcolor` | `.ai-label .badge` `border`, `.btn[aria-busy="true"]::before, .dig-choice[aria-busy="true"]::before` `border` |

### Font families and loaded fonts

The stylesheet declares no `@font-face` rules.

### Font family declarations

| Property | Value | Selectors (conditions precede the selector) |
|---|---|---|
| `font-family` | `var(--sans)` | `body`, `.logo small`, `.entry .num small`, `.completed-marker`, `.section-title`, `.placard h2 small`, `.quiz-form legend .qno`, `.plaque small`, `.sources h2 small`, `.report-form textarea` |
| `font-family` | `var(--serif)` | `h1, h2, h3`, `.logo`, `.page-head .dek`, `.entry .num`, `.placard li::before`, `.quiz-form legend`, `.quiz-result .score strong`, `.quiz-result .q`, `.not-found .code`, `.spine .t`, `.plaque`, `.stat-value`, `.mastery-line`, `.medallion`, `.sources li::before`, `.rl-section h2`, `.rl-empty`, `.rl-item-title`, `.rl-dialog h2`, `.rl-unavailable-title` |

### Type sizes and font shorthands

| Property | Value | Selectors (conditions precede the selector) |
|---|---|---|
| `font-size` | `16px` | `body`, `.hero p`, `.entry p`, `.auth-form input`, `.empty-shelf`, `.rl-field input, .rl-field select`, `.report-form textarea` |
| `font-size` | `11px` | `.eyebrow`, `.btn-ghost`, `.breadcrumbs ol`, `.entry .meta`, `.section-title`, `.auth-form label`, `.legend`, `.view-toggle button`, `.toggle-note`, `.room-whole .swatch`, `.stat-label`, `.subject-tier`, `@media (max-width: 820px) > .menu-toggle`, `.tier-badge`, `.tier`, `.medal-status`, `.quiz-result .explain-label`, `.sources .pub`, `.rl-field label`, `.rl-btn`, `.skeleton-label`, `.skeleton-auth-label`, `.skeleton-toggle`, `.report-form label` |
| `font-size` | `19px` | `.sidebar .logo`, `.quiz-result .q`, `@media (max-width: 820px) > .subject h3, .chart-title`, `@media (max-width: 600px) > .logo`, `@media (max-width: 600px) > .mastery-card h3`, `@media (max-width: 600px) > .medal h3`, `@media (max-width: 600px) > .medallion` |
| `font-size` | `12px` | `.sidebar nav a`, `.back-link`, `.btn, .submit`, `.walltext .count`, `.chart-num`, `@media (max-width: 820px) > .sidebar-user .user`, `.board-count`, `.sources-hint`, `.pill` |
| `font-size` | `12.5px` | `.sidebar-streak`, `.user`, `.subject-next` |
| `font-size` | `22px` | `.logo`, `.quiz-form legend`, `.account-section h2`, `.subject h3`, `.chart-title`, `.mastery-card h3`, `.medal h3`, `.medallion`, `.rl-section h2` |
| `font-size` | `9.5px` | `.logo small`, `@media (max-width: 820px) > .chart-label` |
| `font` | `inherit` | `.btn-ghost`, `.btn, .submit`, `.auth-form input`, `.view-toggle button`, `@media (max-width: 820px) > .menu-toggle`, `.rl-field input, .rl-field select`, `.rl-btn`, `.report-form textarea` |
| `font-size` | `64px` | `.hero h1` |
| `font-size` | `56px` | `.page-head h1` |
| `font-size` | `20px` | `.page-head .dek` |
| `font-size` | `10px` | `.ornament`, `.entry .num small`, `.completed-marker`, `.placard h2 small`, `.spine .tag`, `@media (max-width: 600px) > .legend`, `@media (max-width: 600px) > .tier`, `.sources h2 small`, `.rl-kind-tag` |
| `font-size` | `44px` | `.entry .num`, `.auth-page h1`, `@media (max-width: 600px) > .hero h1, .page-head h1` |
| `font-size` | `30px` | `.entry h2`, `.lesson .entry h2`, `.quiz-frame > h2`, `@media (max-width: 600px) > .entry .num`, `.entry-title` |
| `font-size` | `62px` | `.lesson h1` |
| `font-size` | `26px` | `.placard h2`, `@media (max-width: 600px) > .entry h2, .lesson .entry h2`, `@media (max-width: 600px) > .entry-title`, `.sources h2`, `.review-item h2` |
| `font-size` | `14.5px` | `.placard li`, `.walltext p`, `.subject-cta`, `.medal .req` |
| `font-size` | `14px` | `.status`, `.quiz-help`, `.quiz-result .save`, `.account-email`, `.auth-form .save`, `.auth-alt`, `.auth-page .forgot`, `.account-review-link`, `.sources .note`, `.rl-status`, `.rl-item-error`, `.review-gen-title`, `.quiz-form .quiz-question-error`, `.skip-link` |
| `font-size` | `10.5px` | `.quiz-form legend .qno`, `.chart-label` |
| `font-size` | `15px` | `.opts label`, `.plaque`, `.quiz-result .explain`, `.sources li`, `.review-from` |
| `font-size` | `48px` | `.quiz-result .score strong` |
| `font-size` | `13px` | `.auth-form .field-error`, `.auth-form .hint`, `.subject-meta`, `@media (max-width: 820px) > .menu-glyph`, `@media (max-width: 600px) > .plaque`, `.tier-progress`, `.mastery-count`, `.rl-field .field-error`, `.review-meta`, `.review-details`, `.menu-glyph` |
| `font-size` | `120px` | `.not-found .code` |
| `font-size` | `38px` | `.walltext h2` |
| `font-size` | `var(--fs, 19px)` | `.spine .t` |
| `font-size` | `9px` | `.plaque small` |
| `font-size` | `40px` | `.stat-value`, `@media (max-width: 600px) > .lesson h1` |
| `font-size` | `18px` | `.stat-value small`, `@media (max-width: 600px) > .page-head .dek`, `.rl-item-title` |
| `font-size` | `17px` | `.stat-soon .stat-value`, `.mastery-line` |
| `font-size` | `32px` | `@media (max-width: 820px) > .stat-value`, `@media (max-width: 600px) > .walltext h2` |
| `font-size` | `84px` | `@media (max-width: 600px) > .not-found .code` |
| `font-size` | `24px` | `.rl-dialog h2`, `.rl-unavailable-title` |

### Font weights, line heights and text treatment

| Property | Value | Selectors (conditions precede the selector) |
|---|---|---|
| `line-height` | `1.6` | `body`, `.hero p`, `.sources li`, `.pill`, `.report-form textarea` |
| `text-underline-offset` | `3px` | `a`, `.sources a`, `.rl-item-title a` |
| `text-decoration-color` | `var(--brass)` | `a`, `@media (hover: hover) > .user-link:hover .user-name`, `@media (hover: hover) > .breadcrumbs a:hover`, `@media (hover: hover) > .entry h2 a:hover`, `@media (hover: hover) > .entry-title a:hover`, `.sources a`, `.rl-item-title a` |
| `text-decoration-thickness` | `2px` | `@media (hover: hover) > a:hover`, `@media (hover: hover) > .sources a:hover` |
| `font-weight` | `400` | `h1, h2, h3`, `.user strong`, `.quiz-result .score strong`, `.rl-count` |
| `line-height` | `1.1` | `h1, h2, h3`, `.quiz-result .score strong` |
| `text-wrap` | `balance` | `h1, h2, h3` |
| `letter-spacing` | `0.36em` | `.eyebrow` |
| `text-transform` | `uppercase` | `.eyebrow`, `.sidebar nav a`, `.logo`, `.btn-ghost`, `.breadcrumbs ol`, `.entry .num small`, `.entry .meta`, `.completed-marker`, `.section-title`, `.placard h2 small`, `.back-link`, `.quiz-form legend .qno`, `.btn, .submit`, `.auth-form label`, `.walltext .count`, `.plaque`, `.legend`, `.view-toggle button`, `.room-whole .swatch`, `.stat-label`, `.subject-tier`, `@media (max-width: 820px) > .menu-toggle`, `.tier-badge`, `.board-count`, `.tier`, `.medal-status`, `.quiz-result .explain-label`, `.sources h2 small`, `.sources .pub`, `.rl-field label`, `.rl-kind-tag`, `.rl-btn`, `.skeleton-label`, `.skeleton-auth-label`, `.skeleton-toggle`, `.report-form label` |
| `letter-spacing` | `0.16em` | `.sidebar .logo`, `.walltext .count`, `.rl-btn` |
| `letter-spacing` | `0.3em` | `.sidebar .logo-text small`, `.breadcrumbs ol`, `.entry .num small`, `.auth-form label`, `.plaque small`, `.board-count`, `.rl-field label`, `.skeleton-label`, `.skeleton-auth-label`, `.report-form label` |
| `letter-spacing` | `0.2em` | `.sidebar nav a`, `.btn-ghost`, `.completed-marker`, `.view-toggle button`, `.subject-tier`, `@media (max-width: 820px) > .menu-toggle`, `.ai-label .badge`, `.skeleton-toggle` |
| `text-decoration` | `none` | `.sidebar nav a`, `.logo`, `.user-link`, `.breadcrumbs a`, `.entry h2 a`, `.back-link a`, `.spine`, `.subject h3 a`, `.entry-title a` |
| `font-weight` | `600` | `.sidebar nav a[aria-current="page"]`, `.completed-status`, `.spine .tag`, `.subject.not-started .subject-tier`, `.tier-badge`, `.rl-section h2`, `.review-filters [aria-current="page"]`, `.quiz-form .quiz-question-error`, `.recovery-link` |
| `font-weight` | `700` | `.streak-list b`, `.subject-tier`, `.tier.current .tier-name` |
| `letter-spacing` | `0.18em` | `.logo`, `.sources .pub` |
| `line-height` | `1.2` | `.logo` |
| `letter-spacing` | `0.42em` | `.logo small` |
| `text-decoration` | `underline` | `@media (hover: hover) > .user-link:hover .user-name`, `@media (hover: hover) > .breadcrumbs a:hover`, `@media (hover: hover) > .entry h2 a:hover`, `@media (hover: hover) > .subject h3 a:hover`, `@media (hover: hover) > .entry-title a:hover`, `.sources a`, `.review-filters [aria-current="page"]`, `.recovery-link` |
| `text-underline-offset` | `4px` | `@media (hover: hover) > .user-link:hover .user-name` |
| `letter-spacing` | `0.01em` | `.hero h1` |
| `font-style` | `italic` | `.page-head .dek`, `.stat-soon .stat-value`, `.rl-empty`, `.rl-unavailable-title` |
| `line-height` | `1.5` | `.page-head .dek`, `.rl-dialog p` |
| `line-height` | `1` | `.entry .num`, `.not-found .code`, `.stat-value` |
| `line-height` | `1.8` | `.entry p` |
| `letter-spacing` | `0.24em` | `.entry .meta`, `.back-link`, `.legend`, `.tier-badge`, `.quiz-result .explain-label` |
| `letter-spacing` | `0.4em` | `.section-title`, `.placard h2 small`, `.quiz-form legend .qno`, `.sources h2 small` |
| `line-height` | `1.05` | `.lesson h1`, `.walltext h2` |
| `letter-spacing` | `0.06em` | `.placard h2`, `.sources h2` |
| `line-height` | `1.55` | `.placard li` |
| `line-height` | `1.3` | `.quiz-form legend` |
| `letter-spacing` | `0.32em` | `.btn, .submit` |
| `line-height` | `1.7` | `.walltext p` |
| `writing-mode` | `vertical-rl` | `.spine .t` |
| `text-orientation` | `sideways` | `.spine .t` |
| `letter-spacing` | `0.08em` | `.spine .t`, `.toggle-note`, `.tier` |
| `text-shadow` | `0 1px 1px rgba(0, 0, 0, 0.5)` | `.spine .t` |
| `letter-spacing` | `0.12em` | `.spine .tag`, `.medal-progress` |
| `letter-spacing` | `0.14em` | `.plaque`, `.room-whole .swatch` |
| `letter-spacing` | `0.1em` | `.legend b`, `@media (max-width: 600px) > .plaque` |
| `letter-spacing` | `0.22em` | `.stat-label`, `.medal-status`, `.rl-kind-tag` |
| `line-height` | `40px` | `.stat-soon .stat-value` |
| `letter-spacing` | `0.04em` | `.chart-label`, `.tier-text`, `.mastery-count`, `@media (max-width: 600px) > .tier` |
| `letter-spacing` | `0` | `@media (max-width: 820px) > .chart-label`, `@media (max-width: 820px) > .menu-glyph`, `.menu-glyph` |
| `line-height` | `2` | `@media (max-width: 600px) > .legend` |
| `line-height` | `1.65` | `.quiz-result .explain` |
| `line-height` | `1.15` | `.spine .t .ln` |
| `line-height` | `1.4` | `.review-meta` |
| `letter-spacing` | `normal` | `.review-meta`, `.report-form textarea` |
| `text-transform` | `none` | `.review-meta`, `.pill-reported`, `.report-form textarea` |
| `text-transform` | `capitalize` | `.pill` |
| `font-variant-numeric` | `tabular-nums` | `.stat-value, .chart-num, .spine .tag, .quiz-result .score strong, .tier-progress, .rl-count` |
| `text-wrap` | `pretty` | `.page-head .dek, .hero p, .walltext p, .entries .entry p, .subject-next` |

### Spacing

| Property | Value | Selectors (conditions precede the selector) |
|---|---|---|
| `margin` | `0` | `body`, `.eyebrow`, `.sidebar nav ul`, `.streak-list`, `.streak-list dd`, `.streak-line`, `.sidebar-user .user`, `.user form`, `.breadcrumbs ol`, `.entry p`, `.placard ol`, `.quiz-form fieldset`, `.opts input[type="radio"]`, `.walltext .count`, `.books`, `.subject-cta`, `.medal-status`, `.sources ol`, `.rl-empty`, `.rl-items`, `.rl-item-error`, `.rl-unavailable .muted`, `.review-from`, `.review-details dd`, `.reminder-switch input`, `.load-error > p`, `.report-form .error` |
| `margin` | `0 0 1rem` | `p` |
| `margin` | `-1px` | `.visually-hidden` |
| `padding` | `30px 22px 26px` | `.sidebar-top` |
| `padding` | `18px 12px` | `.sidebar nav ul` |
| `gap` | `4px` | `.sidebar nav ul`, `.streak-list`, `.subject-cta a`, `.chart-col` |
| `gap` | `12px` | `.sidebar nav a`, `.sidebar-user .user`, `.logo`, `.opts`, `.subject-meta`, `@media (max-width: 820px) > .stats`, `@media (max-width: 820px) > .sidebar-top`, `.rl-fields`, `.rl-item-main`, `.reminder-switch` |
| `padding` | `11px 14px` | `.sidebar nav a` |
| `margin-top` | `auto` | `.sidebar-streak` |
| `padding` | `16px 22px 0` | `.sidebar-streak` |
| `gap` | `6px` | `.streak-list div`, `.user-link`, `.completed-marker`, `.auth-form`, `.auth-form .field`, `.stat`, `@media (max-width: 600px) > .entry`, `.tier`, `.rl-field`, `.report-form label` |
| `margin-top` | `0` | `.sidebar-user` |
| `padding` | `14px 22px 24px` | `.sidebar-user` |
| `padding` | `18px 40px` | `.auth-header` |
| `margin-top` | `2px` | `.logo small`, `.sources .note` |
| `margin-left` | `auto` | `.user`, `main.narrow, .narrow`, `.books li:first-child`, `.skeleton-status` |
| `gap` | `18px` | `.user`, `@media (max-width: 820px) > .streak-list`, `.medal` |
| `padding` | `4px 0` | `.user-link` |
| `padding` | `8px 14px` | `.btn-ghost` |
| `margin` | `0 auto` | `main`, `.hero p`, `.page-head .dek`, `.entries`, `.auth-page`, `.not-found`, `.stats`, `.charts`, `.rl` |
| `padding` | `64px 40px 100px` | `main` |
| `margin-right` | `auto` | `main.narrow, .narrow`, `.books li:last-child`, `.skeleton-status` |
| `margin-bottom` | `20px` | `.hero` |
| `margin` | `14px 0 10px` | `.hero h1` |
| `margin` | `26px auto 0` | `.hero .rule` |
| `gap` | `6px 0` | `.breadcrumbs` |
| `padding` | `0` | `.breadcrumbs ol`, `.entries`, `.placard ol`, `.quiz-form legend`, `.quiz-result ol`, `.room-whole .palette`, `.stats`, `.subjects`, `.medals`, `.mastery`, `.tier-track`, `.sources ol`, `.rl-items` |
| `margin` | `0 10px` | `.breadcrumbs li:not(:last-child)::after` |
| `gap` | `2px` | `.motif` |
| `margin-right` | `16px` | `.motif` |
| `padding-bottom` | `2px` | `.motif` |
| `margin-bottom` | `40px` | `.page-head` |
| `margin` | `18px 0 12px` | `.page-head h1`, `.lesson h1` |
| `gap` | `14px` | `.ornament`, `.placard li`, `.opts label`, `.stats`, `@media (max-width: 600px) > .medal` |
| `margin` | `28px 0 8px` | `.ornament` |
| `gap` | `32px` | `.entry` |
| `padding` | `32px 0` | `.entry` |
| `margin-top` | `10px` | `.entry .num small`, `.auth-form label`, `.skeleton-auth-label` |
| `margin` | `0 0 8px` | `.entry h2`, `.section-title`, `.subject-meta`, `.entry-title`, `.board-count`, `.medal .req`, `.rl-unavailable-title` |
| `margin-bottom` | `10px` | `.entry .meta`, `.spine .tag` |
| `margin-left` | `10px` | `.completed-marker`, `.case-stack .books li[data-group-start]:not(:first-child)`, `@media (max-width: 600px) > .entry .num small` |
| `padding` | `3px 8px 2px` | `.completed-marker` |
| `margin` | `30px 0 56px` | `.placard` |
| `padding` | `10px` | `.placard` |
| `padding` | `30px 36px 26px` | `.placard .in` |
| `margin` | `0 0 18px` | `.placard h2`, `.status`, `.notice.flash`, `.walltext p`, `.room-whole .palette`, `.sources-hint` |
| `margin-bottom` | `8px` | `.placard h2 small`, `.quiz-form legend .qno`, `.auth-form`, `.sources h2 small` |
| `gap` | `0 36px` | `.placard ol` |
| `padding` | `11px 0` | `.placard li` |
| `margin-top` | `48px` | `.back-link`, `.board` |
| `padding` | `40px 48px 38px` | `.quiz-frame` |
| `margin` | `8px` | `.quiz-frame` |
| `margin` | `12px 0 8px` | `.quiz-frame > h2` |
| `padding` | `26px 0 22px` | `.quiz-form fieldset` |
| `margin` | `0 0 16px` | `.quiz-form legend` |
| `padding` | `14px 18px` | `.opts label`, `@media (max-width: 820px) > .sidebar-top`, `@media (max-width: 820px) > .auth-header`, `.rl-item` |
| `margin-top` | `30px` | `.actions` |
| `padding` | `16px 46px` | `.btn, .submit` |
| `margin` | `0 0 6px` | `.quiz-result .score`, `.mastery-line`, `.sources h2` |
| `margin` | `24px 0 0` | `.quiz-result ol` |
| `padding` | `16px 0` | `.quiz-result li` |
| `margin` | `0 0 4px` | `.quiz-result li p`, `.account-section h2` |
| `padding` | `36px 40px 30px` | `.auth-page .quiz-frame` |
| `margin` | `6px 0 22px` | `.auth-page h1` |
| `padding` | `12px 14px` | `.auth-form input`, `.rl-field input, .rl-field select`, `@media (max-width: 820px) > .rl-item`, `.report-form textarea` |
| `margin-top` | `22px` | `.auth-form .btn` |
| `margin` | `2px 0 0` | `.auth-form .field-error`, `.rl-field .field-error` |
| `margin` | `10px 0 0` | `.auth-form .save`, `.not-found .code`, `.rl-status` |
| `margin-top` | `28px` | `.auth-alt` |
| `margin` | `14px 0 0` | `.auth-page .forgot` |
| `margin` | `4px 0 0` | `.auth-form .hint` |
| `margin` | `18px 0 0` | `.account-review-link` |
| `margin-top` | `26px` | `.account-section` |
| `padding-top` | `18px` | `.account-section` |
| `padding` | `10px 14px` | `.notice.flash` |
| `gap` | `56px` | `.room` |
| `margin-top` | `64px` | `.room` |
| `padding-top` | `44px` | `.room` |
| `margin` | `10px 0 14px` | `.walltext h2` |
| `padding-top` | `12px` | `.walltext .count` |
| `padding` | `12px 12px 0` | `.case` |
| `gap` | `3px` | `.books` |
| `padding` | `0 40px` | `.books` |
| `margin-left` | `8px` | `.books .bookend` |
| `margin-top` | `16px` | `.spine .cap` |
| `margin` | `0 0 10px` | `.spine .cap.b`, `.rl-dialog h2` |
| `padding` | `10px 0` | `.spine .t` |
| `padding` | `3px 0 2px` | `.spine .tag` |
| `margin` | `0 -12px` | `.ledge` |
| `margin-right` | `4px` | `.plaque small` |
| `padding` | `5px 16px 4px` | `.plaque` |
| `margin-top` | `56px` | `.legend`, `.empty-shelf` |
| `padding` | `2px 7px` | `.legend b` |
| `margin` | `0 6px` | `.legend b` |
| `margin` | `22px auto 0` | `.view-toggle` |
| `padding` | `3px` | `.view-toggle` |
| `padding` | `8px 16px` | `.view-toggle button`, `.skeleton-toggle`, `.skip-link` |
| `margin` | `10px auto 0` | `.toggle-note` |
| `gap` | `10px 18px` | `.room-whole .palette` |
| `gap` | `8px` | `.room-whole .swatch`, `.chart`, `@media (max-width: 820px) > .menu-toggle`, `.rl-item-actions`, `.topic-mastery.load-error` |
| `padding` | `22px 14px 18px` | `.stat` |
| `margin` | `18px auto 0` | `.subjects`, `.medals`, `.mastery` |
| `gap` | `16px` | `.subjects`, `.charts`, `.topic-mastery`, `.medals`, `.mastery`, `.review-filters` |
| `padding` | `20px 22px 18px` | `.subject`, `.mastery-card` |
| `gap` | `10px` | `.subject h3`, `@media (max-width: 600px) > .logo`, `.tier-progress`, `.mastery-card h3`, `@media (max-width: 600px) > .topic-mastery`, `.rl-items`, `.rl-dialog-actions`, `.dig-choices`, `.report-form`, `.review-actions` |
| `margin` | `2px 0 12px` | `.subject h3` |
| `margin` | `8px 0 12px` | `.subject-next` |
| `padding` | `20px 22px 16px` | `.chart-card` |
| `margin` | `2px 0 16px` | `.chart-title`, `.mastery-card h3` |
| `padding` | `6px 0 2px` | `.chart-label` |
| `padding` | `16px` | `@media (max-width: 820px) > .subject, .chart-card`, `@media (max-width: 600px) > .mastery-card`, `@media (max-width: 600px) > .medal` |
| `gap` | `5px` | `@media (max-width: 820px) > .chart` |
| `padding` | `9px 12px` | `@media (max-width: 820px) > .menu-toggle`, `.rl-btn` |
| `padding` | `10px 8px` | `@media (max-width: 820px) > .sidebar nav ul` |
| `padding` | `14px 18px 0` | `@media (max-width: 820px) > .sidebar-streak` |
| `padding` | `12px 18px 18px` | `@media (max-width: 820px) > .sidebar-user` |
| `padding` | `6px 12px` | `@media (max-width: 820px) > .btn-ghost` |
| `row-gap` | `0` | `@media (max-width: 820px) > .breadcrumbs ol` |
| `padding` | `40px 18px 70px` | `@media (max-width: 600px) > main` |
| `padding` | `24px 0` | `@media (max-width: 600px) > .entry` |
| `padding` | `22px 18px 16px` | `@media (max-width: 600px) > .placard .in` |
| `padding` | `26px 18px 24px` | `@media (max-width: 600px) > .quiz-frame` |
| `margin` | `5px` | `@media (max-width: 600px) > .quiz-frame` |
| `padding` | `15px 30px` | `@media (max-width: 600px) > .btn` |
| `gap` | `24px` | `@media (max-width: 600px) > .room` |
| `margin-top` | `44px` | `@media (max-width: 600px) > .room` |
| `padding-top` | `30px` | `@media (max-width: 600px) > .room` |
| `padding` | `0 16px` | `@media (max-width: 600px) > .books` |
| `margin-top` | `18px` | `.topic-mastery-slot` |
| `padding` | `6px 12px 5px` | `.tier-badge` |
| `margin` | `0 0 14px` | `.tier-track` |
| `padding` | `20px 22px` | `.medal` |
| `margin` | `2px 0 6px` | `.medal h3` |
| `margin-top` | `1em` | `.entry p + p` |
| `margin` | `8px 0 0` | `.quiz-result .explain` |
| `padding` | `8px 0 8px 14px` | `.quiz-result .explain` |
| `margin` | `56px 0 0` | `.sources` |
| `padding-top` | `28px` | `.sources` |
| `column-gap` | `8px` | `.sources li` |
| `padding` | `12px 0` | `.sources li` |
| `margin` | `8px 0 34px` | `.rl-form` |
| `padding` | `0 30px` | `.rl-add` |
| `margin` | `0 0 30px` | `.rl-section` |
| `margin` | `0 0 12px` | `.rl-section h2`, `.quiz-form .quiz-question-error` |
| `gap` | `10px 16px` | `.rl-item` |
| `padding` | `3px 7px` | `.rl-kind-tag` |
| `padding` | `26px 26px 22px` | `.rl-dialog` |
| `margin` | `0 0 20px` | `.rl-dialog p` |
| `padding` | `12px 24px` | `.rl-confirm-delete` |
| `margin` | `40px auto 0` | `.rl-unavailable` |
| `padding` | `26px 22px` | `.rl-unavailable` |
| `margin-top` | `32px` | `.dig-deeper` |
| `padding-top` | `20px` | `.dig-deeper` |
| `margin` | `12px 0` | `.dig-choices` |
| `padding` | `2px 8px` | `.ai-label .badge` |
| `margin-top` | `24px` | `.report-form`, `.report-open`, `.report-done` |
| `margin` | `8px 0 24px` | `.review-filters` |
| `padding` | `22px 0 18px` | `.review-item` |
| `margin` | `10px 0 2px` | `.review-item h2` |
| `gap` | `6px 10px` | `.review-meta` |
| `padding` | `1px 9px` | `.pill` |
| `margin` | `6px 0 0` | `.review-gen-title`, `.review-details dl` |
| `margin` | `8px 0 4px` | `.review-details` |
| `gap` | `2px 12px` | `.review-details dl` |
| `margin` | `16px 0 8px` | `.review-actions` |
| `margin-right` | `0.6em` | `.btn[aria-busy="true"]::before, .dig-choice[aria-busy="true"]::before` |
| `padding` | `0 8px` | `.recovery-link` |
| `margin-top` | `4px` | `.recovery-link` |

### Radii

| Property | Value | Selectors (conditions precede the selector) |
|---|---|---|
| `border-radius` | `1px 1px 0 0` | `.motif i`, `.chart-bar`, `.books .bookend` |
| `border-radius` | `0` | `.auth-form input`, `.quiz-frame` |
| `border-radius` | `0 0 4px 4px` | `.case::before` |
| `border-radius` | `1px` | `.books .bookend`, `.room-whole .swatch i`, `.subject-bar`, `.completed-marker, .legend b`, `.spine .tag`, `.tier-progress progress` |
| `border-radius` | `2px 2px 0 0` | `.spine`, `.case`, `.skeleton-spine` |
| `border-radius` | `2px` | `.stat`, `.subject`, `.chart-card`, `.btn-ghost`, `.placard`, `.opts label`, `.auth-form input`, `.btn, .submit`, `.plaque`, `.tier-badge`, `.mastery-card`, `.medal`, `.rl-field input, .rl-field select`, `.rl-item`, `.rl-kind-tag`, `.rl-btn`, `.rl-dialog`, `.rl-unavailable`, `.quiz-result .score:focus-visible, .quiz-form legend:focus-visible, .report-done:focus-visible`, `.skeleton-input`, `.skeleton-status`, `.report-form textarea`, `.skip-link` |
| `border-radius` | `50%` | `.mastery-dot`, `.tier-pip`, `.medallion`, `.btn[aria-busy="true"]::before, .dig-choice[aria-busy="true"]::before` |
| `border-radius` | `999px` | `.pill` |

### Borders and outlines

| Property | Value | Selectors (conditions precede the selector) |
|---|---|---|
| `outline` | `2px solid var(--ring)` | `:focus-visible`, `.opts label:has(input:focus-visible)`, `.auth-form input:focus-visible`, `.view-toggle button:focus-visible`, `.rl-field input:focus-visible, .rl-field select:focus-visible`, `.rl-btn:focus-visible`, `.quiz-result .score:focus-visible, .quiz-form legend:focus-visible, .report-done:focus-visible`, `.recovery-link:focus-visible`, `.report-form textarea:focus-visible` |
| `outline-offset` | `3px` | `:focus-visible`, `.opts label:has(input:focus-visible)`, `.spine:focus-visible`, `.quiz-result .score:focus-visible, .quiz-form legend:focus-visible, .report-done:focus-visible`, `.recovery-link:focus-visible`, `.skip-link:focus` |
| `outline-color` | `var(--ring-on-dark)` | `.sidebar :focus-visible, .auth-header :focus-visible, .case :focus-visible, .placard :focus-visible` |
| `border-right` | `1px solid var(--header-border)` | `.sidebar` |
| `border-bottom` | `1px solid var(--char-line)` | `.sidebar-top` |
| `border-left` | `2px solid transparent` | `.sidebar nav a` |
| `border-left-color` | `rgba(255, 255, 255, 0.22)` | `@media (hover: hover) > .sidebar nav a:hover` |
| `border-left-color` | `var(--brass)` | `.sidebar nav a[aria-current="page"]`, `@media (hover: hover) > .sidebar nav a[aria-current="page"]:hover` |
| `border-top` | `1px solid var(--char-line)` | `.sidebar-streak`, `.placard li`, `@media (max-width: 820px) > .sidebar-panel` |
| `border-bottom` | `1px solid var(--header-border)` | `.auth-header`, `@media (max-width: 820px) > .sidebar` |
| `border` | `1px solid var(--ghost-edge)` | `.btn-ghost` |
| `border-color` | `var(--brass)` | `@media (hover: hover) > .btn-ghost:hover`, `@media (max-width: 820px) > @media (hover: hover) > .menu-toggle:hover`, `.pill-flagged, .pill-reported`, `@media (hover: hover) > .review-actions .btn-ghost:hover` |
| `border` | `0` | `.hero .rule`, `.quiz-form fieldset`, `.btn, .submit`, `.view-toggle button` |
| `border-bottom` | `1.5px solid var(--brass)` | `.motif` |
| `outline` | `1px solid var(--brass)` | `.motif i:nth-child(4)` |
| `outline-offset` | `1px` | `.motif i:nth-child(4)` |
| `border-bottom` | `1px solid var(--line)` | `.entry`, `.chart` |
| `border-bottom` | `0` | `.entry:last-child`, `@media (max-width: 820px) > .sidebar-top` |
| `border` | `1px solid #57544d` | `.placard .in` |
| `border` | `1px solid var(--line)` | `.quiz-frame`, `.opts label`, `.auth-form input`, `.view-toggle`, `.tier-pip`, `.rl-kind-tag`, `.pill`, `.skeleton-option` |
| `outline` | `1px solid var(--ink)` | `.quiz-frame` |
| `outline-offset` | `8px` | `.quiz-frame` |
| `border-top` | `1px solid var(--line)` | `.quiz-form fieldset`, `.quiz-result li`, `.account-section`, `.room`, `.walltext .count`, `.tier-track::before`, `.sources`, `.sources li`, `.dig-deeper`, `.review-item` |
| `border-color` | `var(--ink)` | `.opts label:has(input:checked)`, `.auth-form input:focus-visible`, `.rl-field input:focus-visible, .rl-field select:focus-visible`, `.report-form textarea:focus-visible` |
| `outline` | `none` | `.opts input[type="radio"]:focus-visible` |
| `outline-offset` | `2px` | `.auth-form input:focus-visible`, `.view-toggle button:focus-visible`, `.rl-field input:focus-visible, .rl-field select:focus-visible`, `.rl-btn:focus-visible`, `.report-form textarea:focus-visible` |
| `border-color` | `var(--error)` | `.auth-form input[aria-invalid="true"]`, `.rl-field [aria-invalid="true"]`, `.quiz-form fieldset[aria-invalid="true"] .opts label` |
| `border` | `1px solid var(--brass)` | `.notice.flash` |
| `border-top` | `2px solid #b49a63` | `.case`, `.ledge` |
| `outline` | `3px solid var(--ring-on-dark)` | `.spine:focus-visible` |
| `border-top` | `1px solid rgba(201, 173, 116, 0.85)` | `.spine .cap` |
| `border-bottom` | `1px solid rgba(201, 173, 116, 0.85)` | `.spine .cap` |
| `border` | `1px solid #7c6639` | `.plaque`, `.tier-badge`, `.medallion` |
| `border` | `1px solid var(--edge)` | `.stat`, `.subject`, `.subject-bar`, `.chart-card`, `.tier-progress progress`, `.mastery-card`, `.medal`, `.rl-item`, `.rl-btn`, `.rl-dialog`, `.rl-unavailable`, `.skeleton-input` |
| `border-right` | `0` | `@media (max-width: 820px) > .sidebar` |
| `border` | `1px solid #6a665e` | `@media (max-width: 820px) > .menu-toggle` |
| `outline-offset` | `5px` | `@media (max-width: 600px) > .quiz-frame` |
| `border-color` | `var(--edge)` | `.quiz-frame`, `.opts label` |
| `border-color` | `#5f5b53` | `.placard .in` |
| `border-color` | `var(--sub)` | `@media (hover: hover) > .opts label:hover`, `@media (hover: hover) > .rl-btn:hover`, `.dig-choice`, `.report-open` |
| `border-color` | `var(--field-edge)` | `.auth-form input` |
| `outline` | `1px solid #0d0d0f` | `.case-inner` |
| `border-color` | `#6f5a30` | `.plaque` |
| `border-color` | `var(--line)` | `.tier-badge.none`, `.review-actions .btn-ghost` |
| `border-color` | `var(--accent)` | `.tier.reached .tier-pip` |
| `border-color` | `transparent` | `.medal.locked .medallion`, `.skeleton .subject-bar` |
| `border-left` | `2px solid var(--brass)` | `.quiz-result .explain` |
| `border-top` | `0` | `.sources li:first-child` |
| `border` | `1px solid var(--field-edge)` | `.rl-field input, .rl-field select`, `.report-form textarea` |
| `border` | `1px solid currentColor` | `.ai-label .badge` |
| `border` | `2px solid currentColor` | `.btn[aria-busy="true"]::before, .dig-choice[aria-busy="true"]::before` |
| `border-right-color` | `transparent` | `.btn[aria-busy="true"]::before, .dig-choice[aria-busy="true"]::before` |
| `outline` | `2px solid var(--ring-on-dark)` | `.skip-link:focus` |

### Shadows and other effects

| Property | Value | Selectors (conditions precede the selector) |
|---|---|---|
| `box-shadow` | `inset 0 3px 0 -1.5px rgba(201, 173, 116, 0.9)` | `.motif i` |
| `box-shadow` | `inset 0 0 0 1px var(--ink)` | `.opts label:has(input:checked)` |
| `opacity` | `0.7` | `.btn:disabled` |
| `box-shadow` | `0 30px 40px -24px rgba(30, 25, 15, 0.55), 0 2px 6px rgba(30, 25, 15, 0.2), inset 0 1px 0 #d8c08a` | `.case` |
| `box-shadow` | `inset 0 10px 18px rgba(0, 0, 0, 0.55), inset 10px 0 16px rgba(0, 0, 0, 0.45), inset -10px 0 16px rgba(0, 0, 0, 0.45)` | `.case-inner` |
| `box-shadow` | `2px 0 5px rgba(0, 0, 0, 0.5)` | `.books .bookend` |
| `box-shadow` | `2px 0 4px rgba(0, 0, 0, 0.45), 0 -1px 0 rgba(255, 255, 255, 0.08) inset` | `.spine` |
| `filter` | `brightness(1.08)` | `@media (hover: hover) > .spine:hover` |
| `box-shadow` | `0 1px 2px rgba(0, 0, 0, 0.5)` | `.spine .tag` |
| `box-shadow` | `inset 0 1px 0 rgba(255, 255, 255, 0.08)` | `.ledge`, `.view-toggle button[aria-pressed="true"]` |
| `box-shadow` | `inset 0 1px 0 rgba(255, 255, 255, 0.5), 0 1px 3px rgba(0, 0, 0, 0.6)` | `.plaque` |
| `box-shadow` | `inset 0 1px 2px rgba(30, 25, 15, 0.08)` | `.view-toggle` |
| `box-shadow` | `inset 0 1px 0 rgba(255, 255, 255, 0.25), 0 1px 2px rgba(0, 0, 0, 0.25)` | `.room-whole .swatch i` |
| `box-shadow` | `inset 0 1px 0 var(--bevel-hi), var(--lift)` | `.stat`, `.subject`, `.chart-card`, `.quiz-frame`, `.mastery-card`, `.medal` |
| `box-shadow` | `inset 0 1px 2px rgba(30, 25, 15, 0.12)` | `.stat-soon`, `.auth-form input`, `.mastery-card.not-started`, `.medal.locked`, `.rl-field input, .rl-field select`, `.rl-unavailable`, `.report-form textarea` |
| `opacity` | `0.8` | `.btn-ghost:active:not(:disabled), .rl-btn:active:not(:disabled), .view-toggle button:active, .menu-toggle:active` |
| `box-shadow` | `inset 0 -1px 0 rgba(0, 0, 0, 0.45), 0 1px 0 rgba(255, 255, 255, 0.04), 0 6px 16px -10px rgba(0, 0, 0, 0.55)` | `.auth-header` |
| `box-shadow` | `inset -1px 0 0 rgba(0, 0, 0, 0.45), 6px 0 16px -12px rgba(0, 0, 0, 0.55)` | `.sidebar` |
| `box-shadow` | `inset 0 1px 0 rgba(255, 255, 255, 0.08), 0 1px 0 rgba(0, 0, 0, 0.4)` | `.btn-ghost` |
| `box-shadow` | `inset 0 1px 0 rgba(255, 255, 255, 0.08), inset 0 -1px 0 rgba(0, 0, 0, 0.5), var(--lift)` | `.placard` |
| `box-shadow` | `inset 0 1px 0 rgba(255, 255, 255, 0.05)` | `.placard .in` |
| `box-shadow` | `inset 0 1px 0 var(--bevel-hi), 0 1px 2px rgba(30, 25, 15, 0.08)` | `.opts label`, `.rl-item` |
| `box-shadow` | `inset 0 0 0 1px var(--ink), 0 1px 2px rgba(30, 25, 15, 0.12)` | `.opts label:has(input:checked)` |
| `box-shadow` | `inset 0 1px 0 rgba(255, 255, 255, 0.16), inset 0 -2px 0 rgba(0, 0, 0, 0.35), 0 1px 2px rgba(0, 0, 0, 0.22), 0 6px 14px -8px rgba(0, 0, 0, 0.45)` | `.btn, .submit` |
| `box-shadow` | `inset 0 1px 3px rgba(0, 0, 0, 0.45)` | `.btn:active:not(:disabled), .submit:active:not(:disabled)` |
| `box-shadow` | `inset 0 1px 0 rgba(255, 255, 255, 0.7), inset 0 -2px 0 rgba(0, 0, 0, 0.22), 0 1px 2px rgba(0, 0, 0, 0.5), 0 6px 14px -8px rgba(0, 0, 0, 0.8)` | `@media (prefers-color-scheme: dark) > .btn, .submit` |
| `box-shadow` | `inset 0 1px 0 rgba(255, 255, 255, 0.55), inset 0 -1px 0 rgba(0, 0, 0, 0.2), 0 1px 1px rgba(0, 0, 0, 0.25)` | `.completed-marker, .legend b` |
| `box-shadow` | `0 30px 40px -24px rgba(30, 25, 15, 0.55), 0 2px 6px rgba(30, 25, 15, 0.22), 0 0 0 1px rgba(0, 0, 0, 0.55), inset 0 1px 0 #d8c08a` | `.case` |
| `box-shadow` | `0 1px 2px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.45)` | `.case::before` |
| `box-shadow` | `inset 0 14px 22px rgba(0, 0, 0, 0.6), inset 12px 0 18px rgba(0, 0, 0, 0.5), inset -12px 0 18px rgba(0, 0, 0, 0.5), inset 0 -8px 12px -6px rgba(0, 0, 0, 0.5)` | `.case-inner` |
| `box-shadow` | `inset 0 1px 0 rgba(255, 236, 200, 0.32), inset 0 2px 0 rgba(0, 0, 0, 0.35), inset 0 -1px 0 rgba(0, 0, 0, 0.7), 0 3px 6px -2px rgba(0, 0, 0, 0.55)` | `.ledge` |
| `box-shadow` | `inset 0 1px 0 rgba(255, 255, 255, 0.55), inset -1px 0 0 rgba(0, 0, 0, 0.35), 2px 0 5px rgba(0, 0, 0, 0.55)` | `.books .bookend` |
| `box-shadow` | `inset 0 1px 0 rgba(255, 255, 255, 0.6), inset 0 -1px 0 rgba(0, 0, 0, 0.25), inset 1px 0 0 rgba(255, 255, 255, 0.2), 0 1px 0 rgba(0, 0, 0, 0.6), 0 2px 4px rgba(0, 0, 0, 0.5)` | `.plaque` |
| `box-shadow` | `inset 0 0 0 1px rgba(0, 0, 0, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.22), 3px 0 5px -1px rgba(0, 0, 0, 0.55), -1px 0 2px rgba(0, 0, 0, 0.35)` | `.spine` |
| `box-shadow` | `inset 0 1px 0 rgba(255, 255, 255, 0.55), inset 0 -1px 0 rgba(0, 0, 0, 0.25), 0 1px 2px rgba(0, 0, 0, 0.55)` | `.spine .tag` |
| `filter` | `brightness(1.04)` | `@media (hover: hover) > .spine:hover` |
| `box-shadow` | `inset 0 1px 0 rgba(255, 255, 255, 0.55), inset 0 -1px 0 rgba(0, 0, 0, 0.2), 0 1px 2px rgba(0, 0, 0, 0.25)` | `.tier-badge` |
| `box-shadow` | `none` | `.tier-badge.none`, `.skeleton .stat, .skeleton .subject, .skeleton .chart-card, .skeleton .mastery-card, .skeleton .medal, .skeleton .rl-item, .skeleton .skeleton-input, .skeleton .skeleton-option, .skeleton .btn, .skeleton .rl-btn`, `.skeleton .mastery-dot, .skeleton .medallion, .skeleton .tier-pip` |
| `box-shadow` | `inset 0 1px 2px rgba(30, 25, 15, 0.18)` | `.tier-progress progress` |
| `box-shadow` | `inset 0 1px 0 rgba(255, 255, 255, 0.35), 0 0 0 2px var(--paper), 0 0 0 3px var(--accent)` | `.mastery-dot` |
| `box-shadow` | `0 0 0 3px color-mix(in srgb, var(--accent) 28%, transparent)` | `.tier.current .tier-pip` |
| `box-shadow` | `inset 0 1px 0 rgba(255, 255, 255, 0.6), inset 0 -2px 3px rgba(0, 0, 0, 0.25), 0 2px 4px rgba(30, 25, 15, 0.3)` | `.medallion` |
| `opacity` | `0.6` | `.medal.locked .badge-icon`, `.rl-item[aria-busy="true"]`, `.rl-btn:disabled` |
| `box-shadow` | `inset 0 1px 3px rgba(0, 0, 0, 0.25)` | `.medal.locked .medallion` |
| `box-shadow` | `0 20px 50px -12px rgba(0, 0, 0, 0.5)` | `.rl-dialog` |

### Breakpoints and other conditional rules

| Condition or at-rule | Blocks |
|---|---|
| `@media (prefers-color-scheme: dark)` | 9 |
| `@media (hover: hover)` | 18 |
| `@media (prefers-color-scheme: dark) > @media (hover: hover)` | 1 |
| `@media (max-width: 820px)` | 4 |
| `@media (prefers-reduced-motion: reduce)` | 1 |
| `@media (max-width: 820px) > @media (hover: hover)` | 1 |
| `@media (max-width: 600px)` | 3 |
| `@keyframes pending-spin` | 1 |

### Inline component styles

| Source | Inline style |
|---|---|
| `src/app/page.tsx`, line 81 | `{ width: `${pct}%` }` |
| `src/app/progress/page.tsx`, line 93 | `{ height: `${pct[i]}%` }` |
| `src/components/BookshelfView.tsx`, line 218 | `{ "--w": `${s.width}px`, "--h": `${s.height}px`, "--fs": `${s.fontSize}px` }` |

### Book spine dimensions

Book spines set `--w`, `--h` and `--fs` inline in `src/components/BookshelfView.tsx`, using `spineStyle()` in `src/lib/progress/logic.mjs`. Its constants are:

```js
export const SPINE = /** @type {const} */ ({
  // Measured from mockup C2 (TSK-008 v2): spines are 60-74px wide and 250-286px tall in a
  // 340px case (0.735-0.841 of the case height). As in C2, mobile keeps the same px in its 310px case.
  caseHeight: 340,
  minWidth: 60, maxWidth: 74, minHeight: 250, maxHeight: 286,
  maxFont: 19, minFont: 13, shades: 3,
  /** Vertical space outside the title text: caps, tag, margins and the title's own padding (px, measured). */
  chrome: 105,
  /** Advance per character as a fraction of the font size (measured worst case in C2: 0.62). */
  charEm: 0.62,
});
```

### Not defined in the stylesheet

- No shared tokens for type sizes, spacing or radii.
- No monospace font family and no loaded web fonts.
- No theme-toggle styles; dark mode follows `prefers-color-scheme: dark`.
- Discipline shades are the same in both themes, except where a dark-mode rule in the component styles lightens an accent.

### Complete component and state styles

These blocks contain every rule from `src/app/globals.css`, the only stylesheet in this repository, with comments removed. They include backgrounds, layout, navigation, buttons, cards, forms, badges, links, and hover, focus, disabled and selected states. Rules are in cascade order, so later rules can override earlier ones.

#### Base styles

```css
:root { color-scheme: light dark; --wall: #eeebe5; --wall-glow: #f6f4f0; --paper: #f7f5f0; --option: #ffffff; --ink: #26262a; --body: #3d3a35; --sub: #6b675f; --line: #cfc9bd; --field-edge: #8f897e; --ghost-edge: #7f7a70; --char: #232326; --char-line: #45423c; --on-char: #e9e5dc; --on-char-sub: #a9a59c; --brass: #a8915f; --brass-ink: #7a6536; --brass-hi: #e2cb93; --brass-lo: #b3985c; --brass-text: #2a2214; --pass: #1d6b35; --error: #9b1c1c; --ring: #7a6536; --ring-on-dark: #e2cb93; --header-bg: #232326; --header-border: transparent; --tagline: #a8915f; --serif: "Didot", "Bodoni 72", "Bodoni Moda", "Big Caslon", "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif; --sans: "Avenir Next", Avenir, "Helvetica Neue", "Segoe UI", system-ui, -apple-system, Roboto, Arial, sans-serif; --page: 1160px; --topbar-h: 73px; --measure: 840px; }
@media (prefers-color-scheme: dark) {
  :root { --wall: #1c1b1e; --wall-glow: #26252a; --paper: #26262a; --option: #2e2e33; --ink: #e9e5dc; --body: #d6d1c6; --sub: #a9a59c; --line: #3d3d42; --field-edge: #8a867e; --ghost-edge: #8a867e; --brass-ink: #c2a76c; --pass: #7fcf95; --error: #f08a8a; --ring: #c9ad72; --header-bg: #38363e; --header-border: #a8915f; --tagline: #c2a76c; }
}
.cover-crimson { --shade-0: #6f2b30; --shade-1: #7d3a3b; --shade-2: #5c2529; }
.cover-navy { --shade-0: #2a3650; --shade-1: #3f4f6c; --shade-2: #34405e; }
.cover-forest { --shade-0: #2c4636; --shade-1: #3e5744; --shade-2: #34503d; }
.cover-amber { --shade-0: #6a4b1e; --shade-1: #5c4019; --shade-2: #654820; }
.cover-plum { --shade-0: #4e2d4a; --shade-1: #603b5a; --shade-2: #57334f; }
.cover-slate { --shade-0: #383e46; --shade-1: #4a5159; --shade-2: #41474f; }
.cover-teal { --shade-0: #1f4a4c; --shade-1: #2b5557; --shade-2: #275255; }
.shade-0 { --spine: var(--shade-0); }
.shade-1 { --spine: var(--shade-1); }
.shade-2 { --spine: var(--shade-2); }
* { box-sizing: border-box; }
html { -webkit-text-size-adjust: 100%; -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; }
a, button, label, summary, select, input[type="radio"], input[type="checkbox"] { touch-action: manipulation; -webkit-tap-highlight-color: rgba(168, 145, 95, 0.18); }
body { margin: 0; min-height: 100vh; min-height: 100dvh; font-family: var(--sans); font-size: 16px; line-height: 1.6; color: var(--ink); background: radial-gradient(ellipse 80% 50% at 50% 0, var(--wall-glow), transparent), var(--wall); }
a { color: var(--ink); text-underline-offset: 3px; text-decoration-color: var(--brass); }
@media (hover: hover) {
  a:hover { text-decoration-thickness: 2px; }
}
:focus-visible { outline: 2px solid var(--ring); outline-offset: 3px; }
.sidebar :focus-visible, .auth-header :focus-visible, .case :focus-visible, .placard :focus-visible { outline-color: var(--ring-on-dark); }
h1, h2, h3 { font-family: var(--serif); font-weight: 400; line-height: 1.1; text-wrap: balance; }
p { margin: 0 0 1rem; }
.muted { color: var(--sub); }
.error { color: var(--error); }
.eyebrow { font-size: 11px; letter-spacing: 0.36em; text-transform: uppercase; color: var(--sub); margin: 0; }
.eyebrow.brass { color: var(--brass-ink); }
.visually-hidden { position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
```

#### Sidebar (TSK-015; layout after Mike's mockups, C2 colors)

```css
.shell { display: grid; grid-template-columns: 248px minmax(0, 1fr); min-height: 100vh; min-height: 100dvh; }
.shell:has(> .auth-header) { display: block; }
.sidebar { position: sticky; top: 0; height: 100vh; height: 100dvh; overflow-y: auto; display: flex; flex-direction: column; background: var(--header-bg); color: var(--on-char); border-right: 1px solid var(--header-border); }
.sidebar-top { padding: 30px 22px 26px; border-bottom: 1px solid var(--char-line); }
.sidebar .logo { font-size: 19px; letter-spacing: 0.16em; }
.sidebar .logo-text small { letter-spacing: 0.3em; }
.menu-toggle { display: none; }
.sidebar-panel { flex: 1; display: flex; flex-direction: column; }
.sidebar nav ul { list-style: none; margin: 0; padding: 18px 12px; display: grid; gap: 4px; }
.sidebar nav a { display: flex; align-items: center; gap: 12px; min-height: 44px; padding: 11px 14px; border-left: 2px solid transparent; font-size: 12px; letter-spacing: 0.2em; text-transform: uppercase; color: var(--on-char-sub); text-decoration: none; }
@media (hover: hover) {
  .sidebar nav a:hover { color: var(--on-char); background: rgba(255, 255, 255, 0.07); border-left-color: rgba(255, 255, 255, 0.22); }
}
.sidebar nav a[aria-current="page"] { color: var(--brass-hi); font-weight: 600; border-left-color: var(--brass); background: rgba(168, 145, 95, 0.24); }
@media (hover: hover) {
  .sidebar nav a[aria-current="page"]:hover { color: var(--brass-hi); border-left-color: var(--brass); background: rgba(168, 145, 95, 0.3); }
}
.nav-icon { width: 18px; height: 18px; flex: none; }
.sidebar-streak { margin-top: auto; padding: 16px 22px 0; border-top: 1px solid var(--char-line); font-size: 12.5px; color: var(--on-char-sub); }
.streak-list { margin: 0; display: grid; gap: 4px; }
.streak-list div { display: flex; gap: 6px; }
.streak-list dt::after { content: ":"; }
.streak-list dd { margin: 0; color: var(--on-char); }
.streak-list b { color: #e2cb93; font-weight: 700; }
.streak-line { margin: 0; }
.muted-on-dark { color: var(--on-char-sub); }
.streak-placeholder { height: 40px; }
.sidebar-user { margin-top: 0; padding: 14px 22px 24px; }
.sidebar-user .user { margin: 0; flex-direction: column; align-items: flex-start; gap: 12px; }
.sidebar-user .user-link { max-width: 100%; }
.sidebar-user .user-placeholder { min-width: 0; height: 84px; }
.auth-header { background: var(--header-bg); border-bottom: 1px solid var(--header-border); padding: 18px 40px; }
.logo { font-family: var(--serif); font-size: 22px; letter-spacing: 0.18em; text-transform: uppercase; color: #f3efe6; text-decoration: none; line-height: 1.2; }
.logo { display: inline-flex; align-items: center; gap: 12px; }
.logo-mark { width: 34px; height: 34px; flex: none; display: block; }
.logo small { display: block; font-family: var(--sans); font-size: 9.5px; letter-spacing: 0.42em; color: var(--tagline); margin-top: 2px; }
.user { margin-left: auto; display: flex; align-items: center; gap: 18px; min-height: 36px; font-size: 12.5px; color: var(--on-char-sub); }
.user span { min-width: 0; }
.user strong { font-weight: 400; color: var(--on-char); overflow-wrap: anywhere; }
.user form { margin: 0; }
.user-link { display: inline-flex; align-items: baseline; gap: 6px; min-width: 0; max-width: 260px; color: var(--on-char); text-decoration: none; padding: 4px 0; }
@media (hover: hover) {
  .user-link:hover .user-name { text-decoration: underline; text-decoration-color: var(--brass); text-underline-offset: 4px; }
}
.user-link .hi { flex: none; color: var(--on-char-sub); }
.user-link .user-name { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.btn-ghost { font: inherit; font-size: 11px; letter-spacing: 0.2em; text-transform: uppercase; color: var(--on-char); background: transparent; border: 1px solid var(--ghost-edge); padding: 8px 14px; cursor: pointer; }
@media (hover: hover) {
  .btn-ghost:hover { border-color: var(--brass); }
}
.user-placeholder { visibility: hidden; min-width: 340px; }
```

#### Layout

```css
main { max-width: var(--page); margin: 0 auto; padding: 64px 40px 100px; }
.shell > main { width: 100%; min-width: 0; }
main.narrow, .narrow { max-width: var(--measure); margin-left: auto; margin-right: auto; }
.hero { text-align: center; margin-bottom: 20px; }
.hero h1 { font-size: 64px; margin: 14px 0 10px; letter-spacing: 0.01em; }
.hero p { max-width: 540px; margin: 0 auto; color: var(--sub); font-size: 16px; line-height: 1.6; }
.hero .rule { width: 60px; height: 1px; background: var(--ink); margin: 26px auto 0; border: 0; }
```

#### Breadcrumbs + spine motif

```css
.breadcrumbs { display: flex; align-items: center; justify-content: center; flex-wrap: wrap; gap: 6px 0; }
.breadcrumbs ol { list-style: none; display: flex; flex-wrap: wrap; justify-content: center; margin: 0; padding: 0; font-size: 11px; letter-spacing: 0.3em; text-transform: uppercase; color: var(--sub); }
.breadcrumbs a { display: inline-flex; align-items: center; min-height: 24px; color: var(--ink); text-decoration: none; }
@media (hover: hover) {
  .breadcrumbs a:hover { text-decoration: underline; text-decoration-color: var(--brass); }
}
.breadcrumbs li:not(:last-child)::after { content: "/"; margin: 0 10px; color: var(--brass-ink); }
.motif { display: inline-flex; align-items: flex-end; gap: 2px; height: 22px; margin-right: 16px; padding-bottom: 2px; border-bottom: 1.5px solid var(--brass); }
.motif i { display: block; width: 6px; border-radius: 1px 1px 0 0; box-shadow: inset 0 3px 0 -1.5px rgba(201, 173, 116, 0.9); }
.motif i:nth-child(1) { height: 16px; background: var(--shade-0, #6f2b30); }
.motif i:nth-child(2) { height: 13px; background: var(--shade-1, #7d3a3b); }
.motif i:nth-child(3) { height: 14px; background: var(--shade-2, #5c2529); }
.motif i:nth-child(4) { height: 18px; width: 7px; background: var(--shade-0, #6f2b30); outline: 1px solid var(--brass); outline-offset: 1px; }
```

#### Index lists (home, discipline, topic)

```css
.page-head { text-align: center; margin-bottom: 40px; }
.page-head h1 { font-size: 56px; margin: 18px 0 12px; }
.page-head .dek { font-family: var(--serif); font-style: italic; font-size: 20px; color: var(--sub); max-width: 580px; margin: 0 auto; line-height: 1.5; }
.ornament { display: flex; align-items: center; justify-content: center; gap: 14px; margin: 28px 0 8px; color: var(--brass); font-size: 10px; }
.ornament::before, .ornament::after { content: ""; width: 80px; height: 1px; background: var(--line); }
.entries { list-style: none; margin: 0 auto; padding: 0; max-width: var(--measure); }
.entry { display: grid; grid-template-columns: 120px 1fr; gap: 32px; padding: 32px 0; border-bottom: 1px solid var(--line); }
.entry:last-child { border-bottom: 0; }
.entry .num { font-family: var(--serif); font-size: 44px; line-height: 1; color: var(--ink); }
.entry .num small { display: block; font-family: var(--sans); font-size: 10px; letter-spacing: 0.3em; text-transform: uppercase; color: var(--sub); margin-top: 10px; }
.entry h2 { font-size: 30px; margin: 0 0 8px; }
.entry h2 a { text-decoration: none; }
@media (hover: hover) {
  .entry h2 a:hover { text-decoration: underline; text-decoration-color: var(--brass); }
}
.entry p { margin: 0; font-size: 16px; line-height: 1.8; color: var(--body); }
.entry .meta { font-size: 11px; letter-spacing: 0.24em; text-transform: uppercase; color: var(--brass-ink); margin-bottom: 10px; }
.completed-marker { display: inline-flex; align-items: center; gap: 6px; margin-left: 10px; vertical-align: middle; font-family: var(--sans); font-size: 10px; letter-spacing: 0.2em; text-transform: uppercase; color: var(--brass-text); background: linear-gradient(var(--brass-hi), var(--brass-lo)); padding: 3px 8px 2px; }
.section-title { text-align: center; font-size: 11px; letter-spacing: 0.4em; text-transform: uppercase; color: var(--sub); font-family: var(--sans); margin: 0 0 8px; }
```

#### Lesson

```css
.lesson h1 { text-align: center; font-size: 62px; margin: 18px 0 12px; line-height: 1.05; }
.lesson .entry h2 { font-size: 30px; }
.placard { margin: 30px 0 56px; background: var(--char); color: var(--on-char); padding: 10px; }
.placard .in { border: 1px solid #57544d; padding: 30px 36px 26px; }
.placard h2 { margin: 0 0 18px; font-size: 26px; text-align: center; letter-spacing: 0.06em; }
.placard h2 small { display: block; font-family: var(--sans); font-size: 10px; letter-spacing: 0.4em; color: var(--brass); margin-bottom: 8px; text-transform: uppercase; }
.placard ol { margin: 0; padding: 0; list-style: none; counter-reset: fact; display: grid; grid-template-columns: 1fr 1fr; gap: 0 36px; }
.placard li { counter-increment: fact; display: flex; gap: 14px; padding: 11px 0; border-top: 1px solid var(--char-line); font-size: 14.5px; line-height: 1.55; }
.placard li::before { content: counter(fact, upper-roman); font-family: var(--serif); color: var(--brass); min-width: 22px; }
.status { text-align: center; margin: 0 0 18px; font-size: 14px; }
.completed-status { color: var(--pass); font-weight: 600; }
.back-link { text-align: center; margin-top: 48px; font-size: 12px; letter-spacing: 0.24em; text-transform: uppercase; }
.back-link a { display: inline-flex; align-items: center; justify-content: center; min-height: 44px; text-decoration: none; }
```

#### Quiz

```css
.quiz-frame { background: var(--paper); border: 1px solid var(--line); outline: 1px solid var(--ink); outline-offset: 8px; padding: 40px 48px 38px; margin: 8px; }
.quiz-frame > h2 { font-size: 30px; text-align: center; margin: 12px 0 8px; }
.quiz-help { text-align: center; color: var(--sub); font-size: 14px; }
.quiz-form fieldset { border: 0; border-top: 1px solid var(--line); margin: 0; padding: 26px 0 22px; min-width: 0; }
.quiz-form legend { float: left; width: 100%; padding: 0; margin: 0 0 16px; font-family: var(--serif); font-size: 22px; line-height: 1.3; }
.quiz-form legend .qno { display: block; font-family: var(--sans); font-size: 10.5px; letter-spacing: 0.4em; text-transform: uppercase; color: var(--sub); margin-bottom: 8px; }
.opts { clear: both; display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.opts label { display: flex; align-items: center; gap: 14px; border: 1px solid var(--line); background: var(--option); padding: 14px 18px; font-size: 15px; cursor: pointer; }
.opts label:has(input:checked) { border-color: var(--ink); box-shadow: inset 0 0 0 1px var(--ink); }
.opts input[type="radio"]:focus-visible { outline: none; }
.opts label:has(input:focus-visible) { outline: 2px solid var(--ring); outline-offset: 3px; }
.opts input[type="radio"] { accent-color: var(--ink); width: 16px; height: 16px; margin: 0; flex: none; }
.opts input[type="radio"] { scroll-margin-top: 96px; }
.actions { display: flex; justify-content: center; margin-top: 30px; }
.btn, .submit { font: inherit; font-size: 12px; letter-spacing: 0.32em; text-transform: uppercase; color: #f3efe6; background: var(--char); border: 0; padding: 16px 46px; cursor: pointer; }
@media (hover: hover) {
  .btn:hover { background: #3a3a3f; }
}
.btn:disabled { opacity: 0.7; cursor: progress; }
@media (prefers-color-scheme: dark) {
  .btn { color: var(--char); background: var(--on-char); }
  @media (hover: hover) {
    .btn:hover { background: #fff; }
  }
}
.form-error { text-align: center; }
.quiz-result .score { text-align: center; margin: 0 0 6px; }
.quiz-result .score strong { display: block; font-family: var(--serif); font-weight: 400; font-size: 48px; line-height: 1.1; }
.quiz-result .pass { color: var(--pass); }
.quiz-result .fail { color: var(--error); }
.quiz-result .save { text-align: center; font-size: 14px; }
.quiz-result ol { list-style: none; margin: 24px 0 0; padding: 0; }
.quiz-result li { border-top: 1px solid var(--line); padding: 16px 0; }
.quiz-result li p { margin: 0 0 4px; }
.quiz-result .q { font-family: var(--serif); font-size: 19px; }
.quiz-result .right { color: var(--pass); }
.quiz-result .wrong { color: var(--error); }
```

#### Auth + 404

```css
.auth-page { max-width: 440px; margin: 0 auto; }
.auth-page .quiz-frame { padding: 36px 40px 30px; }
.auth-page h1 { text-align: center; font-size: 44px; margin: 6px 0 22px; }
.auth-form { display: flex; flex-direction: column; gap: 6px; margin-bottom: 8px; }
.auth-form label { font-size: 11px; letter-spacing: 0.3em; text-transform: uppercase; color: var(--sub); margin-top: 10px; }
.auth-form input { font: inherit; font-size: 16px; padding: 12px 14px; border: 1px solid var(--line); background: var(--option); color: var(--ink); border-radius: 0; }
.auth-form input:focus-visible { outline: 2px solid var(--ring); outline-offset: 2px; border-color: var(--ink); }
.auth-form .btn { margin-top: 22px; }
.auth-form .field { display: flex; flex-direction: column; gap: 6px; }
.auth-form .field-error { font-size: 13px; margin: 2px 0 0; }
.auth-form input[aria-invalid="true"] { border-color: var(--error); }
.account-email { text-align: center; color: var(--sub); font-size: 14px; overflow-wrap: anywhere; }
.auth-form .save { text-align: center; min-height: 1.6em; margin: 10px 0 0; font-size: 14px; }
.auth-alt { text-align: center; font-size: 14px; color: var(--sub); margin-top: 28px; }
.forgot a, .auth-alt a { display: inline-flex; align-items: center; min-height: 24px; }
.notice { text-align: center; }
.auth-page .forgot { text-align: center; font-size: 14px; margin: 14px 0 0; }
.auth-form .hint { font-size: 13px; margin: 4px 0 0; }
.center { text-align: center; }
.account-review-link { text-align: center; font-size: 14px; margin: 18px 0 0; }
.account-section { border-top: 1px solid var(--line); margin-top: 26px; padding-top: 18px; }
.account-section h2 { font-size: 22px; text-align: center; margin: 0 0 4px; }
.notice.flash { border: 1px solid var(--brass); padding: 10px 14px; margin: 0 0 18px; }
.not-found { text-align: center; max-width: 560px; margin: 0 auto; }
.not-found .code { font-family: var(--serif); font-size: 120px; line-height: 1; margin: 10px 0 0; color: var(--ink); }
```

#### Bookshelf

```css
.room { display: grid; grid-template-columns: 250px minmax(0, 1fr); gap: 56px; margin-top: 64px; padding-top: 44px; border-top: 1px solid var(--line); align-items: center; }
.room-whole { align-items: start; }
.walltext h2 { font-size: 38px; margin: 10px 0 14px; line-height: 1.05; }
.walltext p { font-size: 14.5px; line-height: 1.7; color: var(--sub); margin: 0 0 18px; }
.walltext .count { font-size: 12px; letter-spacing: 0.16em; text-transform: uppercase; border-top: 1px solid var(--line); padding-top: 12px; color: var(--ink); margin: 0; }
.case { position: relative; padding: 12px 12px 0; background: linear-gradient(90deg, #1b1b1e, #2a2a2e 50%, #1b1b1e); border-top: 2px solid #b49a63; box-shadow: 0 30px 40px -24px rgba(30, 25, 15, 0.55), 0 2px 6px rgba(30, 25, 15, 0.2), inset 0 1px 0 #d8c08a; }
.case::before { content: ""; position: absolute; left: 50%; top: -2px; width: 120px; height: 6px; transform: translateX(-50%); background: linear-gradient(#cdb37a, #8d7546); border-radius: 0 0 4px 4px; z-index: 3; }
.case-inner { position: relative; height: 340px; overflow: hidden; background: radial-gradient(ellipse 46% 85% at 50% -8%, rgba(255, 236, 200, 0.38), rgba(255, 236, 200, 0.1) 55%, transparent 75%), radial-gradient(ellipse at 50% 120%, rgba(0, 0, 0, 0.5), transparent 60%), linear-gradient(#2c2b2f, #202023); box-shadow: inset 0 10px 18px rgba(0, 0, 0, 0.55), inset 10px 0 16px rgba(0, 0, 0, 0.45), inset -10px 0 16px rgba(0, 0, 0, 0.45); }
.books { position: absolute; left: 0; right: 0; bottom: 0; display: flex; align-items: flex-end; justify-content: flex-start; gap: 3px; margin: 0; padding: 0 40px; list-style: none; overflow-x: auto; }
.books li { flex: none; display: flex; }
.books li:first-child { margin-left: auto; }
.books li:last-child { margin-right: auto; }
.books .bookend { width: 14px; height: 130px; margin-left: 8px; background: linear-gradient(90deg, #8d7546, #d9c189 45%, #9d8450); border-radius: 1px; box-shadow: 2px 0 5px rgba(0, 0, 0, 0.5); }
.spine { position: relative; display: flex; flex-direction: column; align-items: center; width: var(--w, 64px); height: var(--h, 260px); text-decoration: none; color: #efe3c8; border-radius: 2px 2px 0 0; background-color: var(--spine, #4a4a4a); background-image: linear-gradient(90deg, rgba(0, 0, 0, 0.35), rgba(255, 255, 255, 0.1) 18%, rgba(255, 255, 255, 0.03) 45%, rgba(0, 0, 0, 0.08) 70%, rgba(0, 0, 0, 0.4)); box-shadow: 2px 0 4px rgba(0, 0, 0, 0.45), 0 -1px 0 rgba(255, 255, 255, 0.08) inset; }
@media (hover: hover) {
  .spine:hover { filter: brightness(1.08); }
}
.spine:focus-visible { outline: 3px solid var(--ring-on-dark); outline-offset: 3px; }
.spine .cap { display: block; width: 100%; height: 14px; margin-top: 16px; border-top: 1px solid rgba(201, 173, 116, 0.85); border-bottom: 1px solid rgba(201, 173, 116, 0.85); }
.spine .cap.b { margin: 0 0 10px; }
.spine .t { flex: 1; min-height: 0; display: flex; align-items: center; justify-content: center; writing-mode: vertical-rl; text-orientation: sideways; transform: rotate(180deg); font-family: var(--serif); font-size: var(--fs, 19px); letter-spacing: 0.08em; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; text-shadow: 0 1px 1px rgba(0, 0, 0, 0.5); padding: 10px 0; }
.spine .tag { font-size: 10px; letter-spacing: 0.12em; color: var(--brass-text); background: linear-gradient(var(--brass-hi), var(--brass-lo)); padding: 3px 0 2px; width: calc(100% - 18px); text-align: center; margin-bottom: 10px; box-shadow: 0 1px 2px rgba(0, 0, 0, 0.5); font-weight: 600; }
.ledge { position: relative; height: 46px; margin: 0 -12px; background: linear-gradient(#3a393e, #232326 30%, #19191b); border-top: 2px solid #b49a63; display: flex; align-items: center; justify-content: center; box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.08); }
.plaque small { font-family: var(--sans); font-size: 9px; letter-spacing: 0.3em; margin-right: 4px; }
.plaque { display: inline-block; background: linear-gradient(#e6d09a, #c2a76c 55%, #a88d55); color: var(--brass-text); font-family: var(--serif); font-size: 15px; letter-spacing: 0.14em; text-transform: uppercase; padding: 5px 16px 4px; border: 1px solid #7c6639; box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.5), 0 1px 3px rgba(0, 0, 0, 0.6); }
.legend { text-align: center; margin-top: 56px; font-size: 11px; letter-spacing: 0.24em; text-transform: uppercase; color: var(--sub); }
.legend b { display: inline-block; background: linear-gradient(var(--brass-hi), var(--brass-lo)); color: var(--brass-text); padding: 2px 7px; margin: 0 6px; letter-spacing: 0.1em; }
.empty-shelf { text-align: center; margin-top: 56px; font-size: 16px; }
.view-toggle { display: inline-flex; margin: 22px auto 0; padding: 3px; background: var(--paper); border: 1px solid var(--line); box-shadow: inset 0 1px 2px rgba(30, 25, 15, 0.08); }
.view-toggle button { appearance: none; font: inherit; font-size: 11px; letter-spacing: 0.2em; text-transform: uppercase; color: var(--sub); background: transparent; border: 0; padding: 8px 16px; cursor: pointer; }
@media (hover: hover) {
  .view-toggle button:hover { color: var(--ink); }
}
.view-toggle button[aria-pressed="true"] { color: var(--on-char); background: linear-gradient(#3a3a3e, #2a2a2e); box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.08); }
.view-toggle button:focus-visible { outline: 2px solid var(--ring); outline-offset: 2px; }
.toggle-note { margin: 10px auto 0; font-size: 11px; letter-spacing: 0.08em; color: var(--sub); }
.room-whole .palette { display: flex; flex-wrap: wrap; gap: 10px 18px; margin: 0 0 18px; padding: 0; list-style: none; }
.room-whole .swatch { display: flex; align-items: center; gap: 8px; font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase; color: var(--sub); }
.room-whole .swatch i { display: block; width: 18px; height: 10px; border-radius: 1px; background: var(--shade-1, #4a4a4a); box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.25), 0 1px 2px rgba(0, 0, 0, 0.25); }
.case-stack .books li[data-group-start]:not(:first-child) { margin-left: 10px; }
```

#### Dashboard + progress (TSK-015)

```css
.stats { list-style: none; margin: 0 auto; padding: 0; max-width: 980px; display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 14px; }
.stat { display: flex; flex-direction: column; align-items: center; gap: 6px; padding: 22px 14px 18px; text-align: center; background: var(--paper); border: 1px solid var(--edge); border-radius: 2px; box-shadow: inset 0 1px 0 var(--bevel-hi), var(--lift); }
.stat-value { font-family: var(--serif); font-size: 40px; line-height: 1; color: var(--ink); }
.stat-value small { font-size: 18px; color: var(--sub); }
.stat-label { font-size: 11px; letter-spacing: 0.22em; text-transform: uppercase; color: var(--sub); }
.stat-soon { background: var(--locked-bg); box-shadow: inset 0 1px 2px rgba(30, 25, 15, 0.12); }
.stat-soon .stat-value { font-size: 17px; line-height: 40px; font-style: italic; color: var(--body); }
.subjects { list-style: none; margin: 18px auto 0; padding: 0; max-width: 980px; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
.subject { --accent: var(--shade-1); padding: 20px 22px 18px; background: var(--paper); border: 1px solid var(--edge); border-radius: 2px; box-shadow: inset 0 1px 0 var(--bevel-hi), var(--lift); }
.subject h3 { display: flex; align-items: center; gap: 10px; font-size: 22px; margin: 2px 0 12px; overflow-wrap: anywhere; }
.subject h3 a { text-decoration: none; }
@media (hover: hover) {
  .subject h3 a:hover { text-decoration: underline; }
}
.subject-meta { display: flex; justify-content: space-between; gap: 12px; margin: 0 0 8px; font-size: 13px; color: var(--sub); }
.subject-tier { font-size: 11px; font-weight: 700; letter-spacing: 0.2em; text-transform: uppercase; color: var(--accent); }
.subject.not-started .subject-tier { color: var(--sub); font-weight: 600; }
.subject-bar { height: 6px; background: var(--option); border: 1px solid var(--edge); border-radius: 1px; overflow: hidden; }
.subject-bar span { display: block; height: 100%; background: var(--accent); }
.subject-next { margin: 8px 0 12px; font-size: 12.5px; }
.subject-cta { margin: 0; font-size: 14.5px; }
.subject-cta a { display: inline-flex; align-items: center; gap: 4px; min-height: 24px; }
.charts { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; max-width: 980px; margin: 0 auto; }
.chart-card { padding: 20px 22px 16px; background: var(--paper); border: 1px solid var(--edge); border-radius: 2px; box-shadow: inset 0 1px 0 var(--bevel-hi), var(--lift); min-width: 0; }
.chart-title { font-size: 22px; margin: 2px 0 16px; }
.chart { display: flex; align-items: stretch; gap: 8px; height: 190px; border-bottom: 1px solid var(--line); }
.chart-col { flex: 1; min-width: 0; display: flex; flex-direction: column; align-items: center; gap: 4px; }
.chart-num { font-size: 12px; color: var(--ink); }
.chart-track { flex: 1; width: 100%; max-width: 38px; display: flex; align-items: flex-end; }
.chart-bar { display: block; width: 100%; min-height: 2px; background: var(--brass-lo); border-radius: 1px 1px 0 0; }
.chart-col[class*="cover-"] .chart-bar { background: var(--shade-1); }
.chart-label { width: 100%; padding: 6px 0 2px; font-size: 10.5px; letter-spacing: 0.04em; color: var(--sub); text-align: center; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
@media (prefers-color-scheme: dark) {
  .subject { --accent: color-mix(in srgb, var(--shade-1) 45%, #e8dcc0); }
  .chart-col[class*="cover-"] .chart-bar { background: color-mix(in srgb, var(--shade-1) 45%, #e8dcc0); }
}
@media (max-width: 820px) {
  .stats { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
  .stat-value { font-size: 32px; }
  .subjects, .charts { grid-template-columns: 1fr; }
  .subject, .chart-card { padding: 16px; }
  .subject h3, .chart-title { font-size: 19px; }
  .chart { height: 160px; gap: 5px; }
  .chart-label { font-size: 9.5px; letter-spacing: 0; }
}
```

#### Motion

```css
.spine, .sidebar nav a, .btn, .btn-ghost, .opts label, .rl-btn, .view-toggle button, .menu-toggle { transition: filter 0.15s, color 0.15s, background-color 0.15s, border-color 0.15s, opacity 0.1s; }
.btn-ghost:active:not(:disabled), .rl-btn:active:not(:disabled), .view-toggle button:active, .menu-toggle:active { opacity: 0.8; }
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { transition: none !important; animation: none !important; scroll-behavior: auto !important; }
}
```

#### Mobile (390px target)

```css
@media (max-width: 820px) {
  .user-link { max-width: calc(100% - 120px); }
  .shell { display: block; }
  .sidebar { position: sticky; z-index: 20; height: auto; overflow: visible; border-right: 0; border-bottom: 1px solid var(--header-border); }
  .sidebar-top { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 14px 18px; border-bottom: 0; }
  .menu-toggle { display: inline-flex; align-items: center; gap: 8px; min-height: 44px; font: inherit; font-size: 11px; letter-spacing: 0.2em; text-transform: uppercase; color: var(--on-char); background: transparent; border: 1px solid #6a665e; padding: 9px 12px; cursor: pointer; }
  @media (hover: hover) {
    .menu-toggle:hover { border-color: var(--brass); }
  }
  .menu-glyph { font-size: 13px; letter-spacing: 0; }
  .sidebar-panel { display: none; border-top: 1px solid var(--char-line); }
  .sidebar.open .sidebar-panel { display: flex; }
  .sidebar nav ul { padding: 10px 8px; }
  .sidebar-streak { padding: 14px 18px 0; }
  .streak-list { grid-auto-flow: column; justify-content: start; gap: 18px; }
  .sidebar-user { padding: 12px 18px 18px; }
  .sidebar-user .user { flex-direction: row; justify-content: space-between; align-items: center; width: 100%; font-size: 12px; }
  .sidebar-user .user-placeholder { height: 44px; }
  .auth-header { padding: 14px 18px; }
  .btn-ghost { min-height: 44px; padding: 6px 12px; flex: none; }
  html { scroll-padding-top: calc(var(--topbar-h) + 14px); }
  .logo { min-height: 44px; }
  .user-link { min-height: 44px; align-items: center; }
  .breadcrumbs ol { row-gap: 0; }
  .breadcrumbs a { min-height: 44px; }
  .forgot a, .auth-alt a, .subject-cta a { min-height: 44px; }
  .entry h2 a, .entry-title a { display: inline-flex; align-items: center; min-height: 44px; }
  .view-toggle button { min-height: 44px; }
}
@media (max-width: 600px) {
  .logo { font-size: 19px; gap: 10px; }
  .logo-mark { width: 28px; height: 28px; }
  main { padding: 40px 18px 70px; }
  .hero h1, .page-head h1 { font-size: 44px; }
  .lesson h1 { font-size: 40px; }
  .page-head .dek { font-size: 18px; }
  .entry { grid-template-columns: 1fr; gap: 6px; padding: 24px 0; }
  .entry .num { font-size: 30px; }
  .entry .num small { display: inline; margin-left: 10px; }
  .entry h2, .lesson .entry h2 { font-size: 26px; }
  .placard .in { padding: 22px 18px 16px; }
  .placard ol { grid-template-columns: 1fr; }
  .quiz-frame { padding: 26px 18px 24px; outline-offset: 5px; margin: 5px; }
  .opts { grid-template-columns: 1fr; }
  .btn { padding: 15px 30px; }
  .room { grid-template-columns: 1fr; gap: 24px; margin-top: 44px; padding-top: 30px; }
  .walltext h2 { font-size: 32px; }
  .case-inner { height: 310px; }
  .books { padding: 0 16px; justify-content: flex-start; }
  .plaque { font-size: 13px; letter-spacing: 0.1em; }
  .legend { font-size: 10px; line-height: 2; }
  .not-found .code { font-size: 84px; }
}
.entry-title { font-size: 30px; margin: 0 0 8px; }
.entry-title a { text-decoration: none; }
@media (hover: hover) {
  .entry-title a:hover { text-decoration: underline; text-decoration-color: var(--brass); }
}
@media (max-width: 600px) {
  .entry-title { font-size: 26px; }
}
.center { text-align: center; }
```

#### Depth (TSK-010: crisper edges, layered light)

```css
:root { --bevel-hi: rgba(255, 255, 255, 0.75); --edge: rgba(38, 38, 42, 0.16); --lift: 0 1px 1px rgba(30, 25, 15, 0.06), 0 2px 4px rgba(30, 25, 15, 0.06), 0 14px 28px -16px rgba(30, 25, 15, 0.3); }
@media (prefers-color-scheme: dark) {
  :root { --bevel-hi: rgba(255, 255, 255, 0.07); --edge: rgba(0, 0, 0, 0.55); --lift: 0 1px 1px rgba(0, 0, 0, 0.35), 0 2px 4px rgba(0, 0, 0, 0.3), 0 16px 30px -16px rgba(0, 0, 0, 0.7); }
}
.auth-header { box-shadow: inset 0 -1px 0 rgba(0, 0, 0, 0.45), 0 1px 0 rgba(255, 255, 255, 0.04), 0 6px 16px -10px rgba(0, 0, 0, 0.55); position: relative; }
.sidebar { box-shadow: inset -1px 0 0 rgba(0, 0, 0, 0.45), 6px 0 16px -12px rgba(0, 0, 0, 0.55); }
.btn-ghost { border-radius: 2px; box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.08), 0 1px 0 rgba(0, 0, 0, 0.4); }
.quiz-frame { border-color: var(--edge); border-radius: 0; box-shadow: inset 0 1px 0 var(--bevel-hi), var(--lift); }
.placard { border-radius: 2px; box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.08), inset 0 -1px 0 rgba(0, 0, 0, 0.5), var(--lift); }
.placard .in { border-color: #5f5b53; box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.05); }
.opts label { border-color: var(--edge); border-radius: 2px; box-shadow: inset 0 1px 0 var(--bevel-hi), 0 1px 2px rgba(30, 25, 15, 0.08); }
@media (hover: hover) {
  .opts label:hover { border-color: var(--sub); }
}
.opts label:has(input:checked) { box-shadow: inset 0 0 0 1px var(--ink), 0 1px 2px rgba(30, 25, 15, 0.12); }
.auth-form input { border-color: var(--field-edge); border-radius: 2px; box-shadow: inset 0 1px 2px rgba(30, 25, 15, 0.12); }
.btn, .submit { border-radius: 2px; background-image: linear-gradient(rgba(255, 255, 255, 0.07), rgba(0, 0, 0, 0.12)); box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.16), inset 0 -2px 0 rgba(0, 0, 0, 0.35), 0 1px 2px rgba(0, 0, 0, 0.22), 0 6px 14px -8px rgba(0, 0, 0, 0.45); }
.btn:active:not(:disabled), .submit:active:not(:disabled) { transform: translateY(1px); box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.45); }
@media (prefers-color-scheme: dark) {
  .btn, .submit { background-image: linear-gradient(rgba(255, 255, 255, 0.35), rgba(0, 0, 0, 0.06)); box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.7), inset 0 -2px 0 rgba(0, 0, 0, 0.22), 0 1px 2px rgba(0, 0, 0, 0.5), 0 6px 14px -8px rgba(0, 0, 0, 0.8); }
}
.completed-marker, .legend b { border-radius: 1px; box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.55), inset 0 -1px 0 rgba(0, 0, 0, 0.2), 0 1px 1px rgba(0, 0, 0, 0.25); }
.case { border-radius: 2px 2px 0 0; box-shadow: 0 30px 40px -24px rgba(30, 25, 15, 0.55), 0 2px 6px rgba(30, 25, 15, 0.22), 0 0 0 1px rgba(0, 0, 0, 0.55), inset 0 1px 0 #d8c08a; }
.case::before { pointer-events: none; box-shadow: 0 1px 2px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.45); }
.case-inner { outline: 1px solid #0d0d0f; box-shadow: inset 0 14px 22px rgba(0, 0, 0, 0.6), inset 12px 0 18px rgba(0, 0, 0, 0.5), inset -12px 0 18px rgba(0, 0, 0, 0.5), inset 0 -8px 12px -6px rgba(0, 0, 0, 0.5); }
.ledge { box-shadow: inset 0 1px 0 rgba(255, 236, 200, 0.32), inset 0 2px 0 rgba(0, 0, 0, 0.35), inset 0 -1px 0 rgba(0, 0, 0, 0.7), 0 3px 6px -2px rgba(0, 0, 0, 0.55); }
.books .bookend { pointer-events: none; border-radius: 1px 1px 0 0; box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.55), inset -1px 0 0 rgba(0, 0, 0, 0.35), 2px 0 5px rgba(0, 0, 0, 0.55); }
.plaque { border-radius: 2px; border-color: #6f5a30; box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.6), inset 0 -1px 0 rgba(0, 0, 0, 0.25), inset 1px 0 0 rgba(255, 255, 255, 0.2), 0 1px 0 rgba(0, 0, 0, 0.6), 0 2px 4px rgba(0, 0, 0, 0.5); }
.spine { border-radius: 2px 2px 0 0; background-image: linear-gradient(rgba(255, 255, 255, 0.16), rgba(255, 255, 255, 0) 7px), linear-gradient(90deg, rgba(0, 0, 0, 0.5) 0, rgba(0, 0, 0, 0.16) 7%, rgba(255, 255, 255, 0.09) 22%, rgba(255, 255, 255, 0.03) 40%, rgba(0, 0, 0, 0) 58%, rgba(0, 0, 0, 0.18) 82%, rgba(0, 0, 0, 0.52) 100%); box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.22), 3px 0 5px -1px rgba(0, 0, 0, 0.55), -1px 0 2px rgba(0, 0, 0, 0.35); }
.spine::after { content: ""; position: absolute; left: -5px; right: -9px; bottom: 0; height: 7px; background: radial-gradient(ellipse at 50% 100%, rgba(0, 0, 0, 0.75), transparent 70%); pointer-events: none; z-index: -1; }
.spine .tag { border-radius: 1px; box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.55), inset 0 -1px 0 rgba(0, 0, 0, 0.25), 0 1px 2px rgba(0, 0, 0, 0.55); }
.books li { position: relative; z-index: 0; }
@media (hover: hover) {
  .spine:hover { filter: brightness(1.04); }
}
```

#### Mastery + achievements (TSK-011, TSK-019)

```css
:root { --locked-bg: #e4e0d8; --locked-medal: #c9c4b9; --locked-glyph: #4a4740; }
@media (prefers-color-scheme: dark) {
  :root { --locked-bg: #201f23; --locked-medal: #3a3940; --locked-glyph: #c9c4b9; }
}
.topic-mastery-slot { min-height: 46px; margin-top: 18px; }
.topic-mastery { display: flex; align-items: center; justify-content: center; gap: 16px; flex-wrap: wrap; }
.tier-badge { font-size: 11px; font-weight: 600; letter-spacing: 0.24em; text-transform: uppercase; color: var(--brass-text); background: linear-gradient(var(--brass-hi), var(--brass-lo)); border: 1px solid #7c6639; border-radius: 2px; padding: 6px 12px 5px; box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.55), inset 0 -1px 0 rgba(0, 0, 0, 0.2), 0 1px 2px rgba(0, 0, 0, 0.25); }
.tier-badge.none { color: var(--sub); background: transparent; border-color: var(--line); box-shadow: none; }
.tier-progress { display: flex; align-items: center; gap: 10px; font-size: 13px; color: var(--sub); }
.tier-progress progress { appearance: none; -webkit-appearance: none; width: 120px; height: 8px; border: 1px solid var(--edge); border-radius: 1px; background: var(--option); box-shadow: inset 0 1px 2px rgba(30, 25, 15, 0.18); overflow: hidden; }
.tier-progress progress::-webkit-progress-bar { background: transparent; }
:root { --progress-fill: linear-gradient(#9a8250, #7a6536); }
@media (prefers-color-scheme: dark) {
  :root { --progress-fill: linear-gradient(var(--brass-hi), var(--brass-lo)); }
}
.tier-progress progress::-webkit-progress-value { background: var(--progress-fill); }
.tier-progress progress::-moz-progress-bar { background: var(--progress-fill); }
.tier-text { color: var(--ink); letter-spacing: 0.04em; }
.mastery-count { font-size: 13px; letter-spacing: 0.04em; color: var(--sub); }
.board-count { text-align: center; font-size: 12px; letter-spacing: 0.3em; text-transform: uppercase; color: var(--sub); margin: 0 0 8px; }
.board { margin-top: 48px; }
.medals { list-style: none; margin: 18px auto 0; padding: 0; max-width: 980px; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
.mastery { list-style: none; margin: 18px auto 0; padding: 0; max-width: 980px; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
.mastery-card { --accent: var(--shade-1); padding: 20px 22px 18px; background: var(--paper); border: 1px solid var(--edge); border-radius: 2px; box-shadow: inset 0 1px 0 var(--bevel-hi), var(--lift); }
.mastery-card h3 { display: flex; align-items: center; gap: 10px; font-size: 22px; margin: 2px 0 16px; overflow-wrap: anywhere; }
.mastery-dot { flex: none; width: 12px; height: 12px; border-radius: 50%; background: var(--accent); box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.35), 0 0 0 2px var(--paper), 0 0 0 3px var(--accent); }
.tier-track { list-style: none; margin: 0 0 14px; padding: 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); position: relative; }
.tier-track::before { content: ""; position: absolute; left: 12.5%; right: 12.5%; top: 6px; border-top: 1px solid var(--line); }
.tier { position: relative; display: flex; flex-direction: column; align-items: center; gap: 6px; font-size: 11px; letter-spacing: 0.08em; text-transform: uppercase; color: var(--sub); text-align: center; }
.tier-pip { width: 13px; height: 13px; border-radius: 50%; background: var(--paper); border: 1px solid var(--line); box-sizing: border-box; }
.tier.reached .tier-pip { background: var(--accent); border-color: var(--accent); }
.tier.current .tier-pip { box-shadow: 0 0 0 3px color-mix(in srgb, var(--accent) 28%, transparent); }
.tier.reached .tier-name { color: var(--ink); }
.tier.current .tier-name { font-weight: 700; color: var(--accent); }
.mastery-line { margin: 0 0 6px; text-align: center; font-family: var(--serif); font-size: 17px; color: var(--ink); }
.mastery-card .medal-status { text-align: center; }
.mastery-card.not-started { background: var(--locked-bg); box-shadow: inset 0 1px 2px rgba(30, 25, 15, 0.12); }
.mastery-card.not-started .medal-status, .mastery-card.not-started .medal-progress { color: var(--body); }
@media (prefers-color-scheme: dark) {
  .mastery-card { --accent: color-mix(in srgb, var(--shade-1) 45%, #e8dcc0); }
}
.medal { display: flex; gap: 18px; align-items: flex-start; padding: 20px 22px; background: var(--paper); border: 1px solid var(--edge); border-radius: 2px; box-shadow: inset 0 1px 0 var(--bevel-hi), var(--lift); }
.medal h3 { font-size: 22px; margin: 2px 0 6px; overflow-wrap: anywhere; }
.medal .req { margin: 0 0 8px; font-size: 14.5px; color: var(--body); }
.medal-status { margin: 0; font-size: 11px; letter-spacing: 0.22em; text-transform: uppercase; color: var(--brass-ink); }
.medal-progress { letter-spacing: 0.12em; color: var(--sub); }
.medallion { flex: none; display: flex; align-items: center; justify-content: center; width: 52px; height: 52px; border-radius: 50%; font-family: var(--serif); font-size: 22px; color: var(--brass-text); background: radial-gradient(circle at 35% 30%, #f1dfae, var(--brass-hi) 35%, var(--brass-lo) 75%, #8d7546); border: 1px solid #7c6639; box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.6), inset 0 -2px 3px rgba(0, 0, 0, 0.25), 0 2px 4px rgba(30, 25, 15, 0.3); }
.badge-icon { width: 28px; height: 28px; display: block; }
.medal.locked .badge-icon { opacity: 0.6; }
.medal.locked { background: var(--locked-bg); box-shadow: inset 0 1px 2px rgba(30, 25, 15, 0.12); }
.medal.locked .medallion { color: var(--locked-glyph); background: var(--locked-medal); border-color: transparent; box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.25); }
.medal.locked .medal-status, .medal.locked .medal-progress { color: var(--body); }
@media (max-width: 600px) {
  .medals, .mastery { grid-template-columns: 1fr; }
  .mastery-card { padding: 16px; }
  .mastery-card h3 { font-size: 19px; }
  .tier { font-size: 10px; letter-spacing: 0.04em; }
  .medal { padding: 16px; gap: 14px; }
  .medal h3 { font-size: 19px; }
  .medallion { width: 44px; height: 44px; font-size: 19px; }
  .badge-icon { width: 24px; height: 24px; }
  .topic-mastery { gap: 10px; }
}
```

#### TSK-012: multi-paragraph sections, explanations, sources

```css
.entry p + p { margin-top: 1em; }
.quiz-result .explain { margin: 8px 0 0; padding: 8px 0 8px 14px; border-left: 2px solid var(--brass); font-size: 15px; line-height: 1.65; color: var(--body); }
.quiz-result .explain-label { font-size: 11px; letter-spacing: 0.24em; text-transform: uppercase; color: var(--brass-ink); }
.sources { margin: 56px 0 0; padding-top: 28px; border-top: 1px solid var(--line); }
.sources h2 { margin: 0 0 6px; font-size: 26px; text-align: center; letter-spacing: 0.06em; }
.sources h2 small { display: block; font-family: var(--sans); font-size: 10px; letter-spacing: 0.4em; color: var(--brass-ink); margin-bottom: 8px; text-transform: uppercase; }
.sources-hint { text-align: center; margin: 0 0 18px; font-size: 12px; color: var(--sub); }
.sources ol { margin: 0; padding: 0; list-style: none; counter-reset: src; }
.sources li { counter-increment: src; display: grid; grid-template-columns: 34px 1fr; column-gap: 8px; padding: 12px 0; border-top: 1px solid var(--line); font-size: 15px; line-height: 1.6; color: var(--body); }
.sources li:first-child { border-top: 0; }
.sources li::before { content: counter(src, upper-roman) "."; grid-row: span 2; font-family: var(--serif); color: var(--brass-ink); }
.sources .cite { grid-column: 2; }
.sources .pub { display: inline; font-size: 11px; letter-spacing: 0.18em; text-transform: uppercase; color: var(--sub); }
.sources a { color: var(--ink); text-decoration: underline; text-decoration-color: var(--brass); text-underline-offset: 3px; }
@media (hover: hover) {
  .sources a:hover { text-decoration-thickness: 2px; }
}
.sources .ext { color: var(--brass-ink); }
.sources .note { grid-column: 2; display: block; margin-top: 2px; font-size: 14px; color: var(--sub); }
.spine .t { flex-direction: column; }
.spine .t .ln { display: block; line-height: 1.15; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.rl { max-width: var(--measure); margin: 0 auto; }
.rl-form { margin: 8px 0 34px; }
.rl-fields { display: grid; grid-template-columns: minmax(0, 1fr) 140px minmax(0, 0.8fr) auto; gap: 12px; align-items: end; }
.rl-field { display: flex; flex-direction: column; gap: 6px; min-width: 0; }
.rl-field label { font-size: 11px; letter-spacing: 0.3em; text-transform: uppercase; color: var(--sub); }
.rl-field input, .rl-field select { font: inherit; font-size: 16px; padding: 12px 14px; min-height: 48px; border: 1px solid var(--field-edge); background: var(--option); color: var(--ink); border-radius: 2px; box-shadow: inset 0 1px 2px rgba(30, 25, 15, 0.12); min-width: 0; }
.rl-field input:focus-visible, .rl-field select:focus-visible { outline: 2px solid var(--ring); outline-offset: 2px; border-color: var(--ink); }
.rl-field [aria-invalid="true"] { border-color: var(--error); }
.rl-field .field-error { font-size: 13px; margin: 2px 0 0; }
.rl-add { padding: 0 30px; min-height: 48px; }
.rl-status { min-height: 1.4em; margin: 10px 0 0; font-size: 14px; }
.rl-section { margin: 0 0 30px; }
.rl-section h2 { font-family: var(--serif); font-size: 22px; font-weight: 600; margin: 0 0 12px; color: var(--ink); }
.rl-in_progress h2 { color: var(--brass-ink); }
.rl-completed h2 { color: var(--pass); }
.rl-count { font-weight: 400; }
.rl-empty { margin: 0; font-family: var(--serif); font-style: italic; color: var(--sub); }
.rl-items { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 10px; }
.rl-item { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px 16px; padding: 14px 18px; background: var(--paper); border: 1px solid var(--edge); border-radius: 2px; box-shadow: inset 0 1px 0 var(--bevel-hi), 0 1px 2px rgba(30, 25, 15, 0.08); }
.rl-item[aria-busy="true"] { opacity: 0.6; }
.rl-item-main { display: flex; align-items: baseline; gap: 12px; min-width: 0; flex: 1 1 260px; }
.rl-kind-tag { flex: none; font-size: 10px; letter-spacing: 0.22em; text-transform: uppercase; color: var(--sub); border: 1px solid var(--line); padding: 3px 7px; border-radius: 2px; }
.rl-item-title { font-family: var(--serif); font-size: 18px; color: var(--ink); overflow-wrap: anywhere; }
.rl-item-title a { color: inherit; text-decoration-color: var(--brass); text-underline-offset: 3px; }
.rl-completed .rl-item-title { color: var(--body); }
.rl-item-actions { display: flex; flex-wrap: wrap; gap: 8px; }
.rl-move { display: contents; }
.rl-btn { font: inherit; font-size: 11px; letter-spacing: 0.16em; text-transform: uppercase; color: var(--ink); background: var(--option); border: 1px solid var(--edge); border-radius: 2px; padding: 9px 12px; min-height: 36px; cursor: pointer; }
@media (hover: hover) {
  .rl-btn:hover { border-color: var(--sub); }
}
.rl-btn:focus-visible { outline: 2px solid var(--ring); outline-offset: 2px; }
.rl-btn:disabled { opacity: 0.6; cursor: progress; }
.rl-delete { color: var(--error); }
.rl-item-error { flex-basis: 100%; margin: 0; font-size: 14px; }
.rl-dialog { max-width: min(440px, calc(100vw - 32px)); max-height: calc(100vh - 32px); max-height: calc(100dvh - 32px); overflow-y: auto; overscroll-behavior: contain; padding: 26px 26px 22px; color: var(--ink); background: var(--paper); border: 1px solid var(--edge); border-radius: 2px; box-shadow: 0 20px 50px -12px rgba(0, 0, 0, 0.5); }
.rl-dialog::backdrop { background: rgba(20, 18, 15, 0.55); }
.rl-dialog h2 { font-family: var(--serif); font-size: 24px; margin: 0 0 10px; }
.rl-dialog p { margin: 0 0 20px; color: var(--body); line-height: 1.5; overflow-wrap: anywhere; }
.rl-dialog-actions { display: flex; justify-content: flex-end; gap: 10px; }
.rl-confirm-delete { padding: 12px 24px; background: var(--error); }
@media (hover: hover) {
  .rl-confirm-delete:hover { background: #7f1616; }
}
.rl-unavailable { max-width: 520px; margin: 40px auto 0; padding: 26px 22px; text-align: center; background: var(--locked-bg); border: 1px solid var(--edge); border-radius: 2px; box-shadow: inset 0 1px 2px rgba(30, 25, 15, 0.12); }
.rl-unavailable-title { margin: 0 0 8px; font-family: var(--serif); font-size: 24px; font-style: italic; color: var(--body); }
.rl-unavailable .muted { margin: 0; }
@media (prefers-color-scheme: dark) {
  .rl-confirm-delete { color: #fff; }
}
@media (max-width: 820px) {
  .rl-fields { grid-template-columns: minmax(0, 1fr) 130px; }
  .rl-url { grid-column: 1 / -1; }
  .rl-add { grid-column: 1 / -1; }
  .rl-item { padding: 12px 14px; }
  .rl-btn { min-height: 44px; }
}
.dig-deeper { margin-top: 32px; border-top: 1px solid var(--line); padding-top: 20px; }
.dig-choices { display: flex; flex-wrap: wrap; gap: 10px; margin: 12px 0; }
.dig-choice { color: inherit; border-color: var(--sub); }
.ai-label .badge { display: inline-block; border: 1px solid currentColor; padding: 2px 8px; letter-spacing: 0.2em; }
.report-form { display: grid; gap: 10px; margin-top: 24px; }
.report-form textarea { font: inherit; width: 100%; }
.report-open { color: inherit; border-color: var(--sub); margin-top: 24px; }
.review-filters { display: flex; gap: 16px; flex-wrap: wrap; margin: 8px 0 24px; }
.review-filters [aria-current="page"] { font-weight: 600; text-decoration: underline; }
.review-item { border-top: 1px solid var(--line); padding: 22px 0 18px; min-width: 0; }
.review-item h2 { font-size: 26px; margin: 10px 0 2px; overflow-wrap: anywhere; }
.review-meta { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 10px; font-size: 13px; line-height: 1.4; color: var(--sub); letter-spacing: normal; text-transform: none; }
.pill { display: inline-block; padding: 1px 9px; border-radius: 999px; border: 1px solid var(--line); font-size: 12px; line-height: 1.6; text-transform: capitalize; color: var(--body); }
.pill-flagged, .pill-reported { border-color: var(--brass); color: var(--brass-ink); }
.review-from { margin: 0; color: var(--sub); font-size: 15px; }
.review-gen-title { margin: 6px 0 0; font-size: 14px; color: var(--body); }
.review-details { margin: 8px 0 4px; font-size: 13px; color: var(--sub); }
.review-details summary { cursor: pointer; }
.review-details dl { display: grid; grid-template-columns: auto 1fr; gap: 2px 12px; margin: 6px 0 0; }
.review-details dd { margin: 0; overflow-wrap: anywhere; }
.review-actions { display: flex; gap: 10px; flex-wrap: wrap; margin: 16px 0 8px; }
.review-actions .btn-ghost { color: var(--ink); border-color: var(--line); }
@media (hover: hover) {
  .review-actions .btn-ghost:hover { border-color: var(--brass); }
}
.pill-reported { text-transform: none; }
.reminder-switch { display: flex; align-items: center; gap: 12px; min-height: 44px; cursor: pointer; }
.reminder-switch input { flex: none; width: 20px; height: 20px; margin: 0; accent-color: var(--ink); }
.reminder-switch:has(input:disabled) { cursor: not-allowed; }
```

#### UI PR 2: quiz and form flow

```css
.quiz-result .score:focus-visible, .quiz-form legend:focus-visible, .report-done:focus-visible { outline: 2px solid var(--ring); outline-offset: 3px; border-radius: 2px; }
.quiz-form .quiz-question-error { clear: both; margin: 0 0 12px; font-size: 14px; font-weight: 600; }
.quiz-form fieldset[aria-invalid="true"] .opts label { border-color: var(--error); }
.btn[aria-busy="true"]::before, .dig-choice[aria-busy="true"]::before { content: ""; display: inline-block; width: 1em; height: 1em; margin-right: 0.6em; vertical-align: -0.125em; border: 2px solid currentColor; border-right-color: transparent; border-radius: 50%; animation: pending-spin 0.8s linear infinite; }
@keyframes pending-spin {
  to { transform: rotate(360deg); }
}
.skeleton, .skeleton * { color: transparent !important; user-select: none; pointer-events: none; }
.skeleton .stat, .skeleton .subject, .skeleton .chart-card, .skeleton .mastery-card, .skeleton .medal, .skeleton .rl-item, .skeleton .skeleton-input, .skeleton .skeleton-option, .skeleton .btn, .skeleton .rl-btn { background: var(--locked-bg); box-shadow: none; }
.skeleton .mastery-dot, .skeleton .medallion, .skeleton .tier-pip { background: var(--line); box-shadow: none; }
.skeleton .subject-bar { background: var(--line); border-color: transparent; }
.skeleton-cta { display: inline-flex; align-items: center; min-height: 24px; }
.skeleton-input { display: block; min-height: 48px; width: 100%; border: 1px solid var(--edge); border-radius: 2px; }
.skeleton-label { font-size: 11px; letter-spacing: 0.3em; text-transform: uppercase; }
.skeleton-auth-label { font-size: 11px; letter-spacing: 0.3em; text-transform: uppercase; margin-top: 10px; }
.skeleton .auth-form .btn { display: block; text-align: center; }
.skeleton .rl-add { display: flex; align-items: center; justify-content: center; }
.skeleton-option { display: block; min-height: 54px; border: 1px solid var(--line); }
.skeleton-spine { display: block; width: 64px; height: 260px; background: var(--char-line); border-radius: 2px 2px 0 0; }
.skeleton-toggle { font-size: 11px; letter-spacing: 0.2em; text-transform: uppercase; padding: 8px 16px; }
.skeleton-status { width: 60%; min-height: 1.6em; margin-left: auto; margin-right: auto; background: var(--locked-bg); border-radius: 2px; }
.lesson .status { min-height: 1.6em; }
@media (max-width: 820px) {
  .skeleton-cta { min-height: 44px; }
  .skeleton-toggle { display: inline-flex; align-items: center; min-height: 44px; }
}
.load-error > p { margin: 0; }
.recovery-link { display: inline-flex; align-items: center; justify-content: center; min-height: 44px; min-width: 44px; padding: 0 8px; margin-top: 4px; color: var(--ink); font-weight: 600; text-decoration: underline; }
.recovery-link:focus-visible { outline: 2px solid var(--ring); outline-offset: 3px; }
.topic-mastery.load-error { gap: 8px; }
.report-form label { display: flex; flex-direction: column; gap: 6px; font-size: 11px; letter-spacing: 0.3em; text-transform: uppercase; color: var(--sub); }
.report-form textarea { font-family: var(--sans); font-size: 16px; line-height: 1.6; letter-spacing: normal; text-transform: none; width: 100%; min-height: 96px; padding: 12px 14px; border: 1px solid var(--field-edge); background: var(--option); color: var(--ink); border-radius: 2px; box-shadow: inset 0 1px 2px rgba(30, 25, 15, 0.12); resize: vertical; }
.report-form textarea:focus-visible { outline: 2px solid var(--ring); outline-offset: 2px; border-color: var(--ink); }
.report-form .error { margin: 0; }
.report-form .btn { justify-self: start; max-width: 100%; }
.report-done { margin-top: 24px; }
```

#### UI PR 3: accessibility and polish

```css
.skip-link { position: fixed; top: 12px; left: 12px; z-index: 100; display: inline-flex; align-items: center; min-height: 44px; padding: 8px 16px; background: var(--char); color: var(--on-char); border-radius: 2px; font-size: 14px; transform: translateY(calc(-100% - 24px)); }
.skip-link:focus { transform: none; outline: 2px solid var(--ring-on-dark); outline-offset: 3px; }
.stat-value, .chart-num, .spine .tag, .quiz-result .score strong, .tier-progress, .rl-count { font-variant-numeric: tabular-nums; }
.page-head .dek, .hero p, .walltext p, .entries .entry p, .subject-next { text-wrap: pretty; }
.menu-glyph { display: inline-flex; align-items: center; font-size: 13px; letter-spacing: 0; }
.menu-glyph .nav-icon { width: 16px; height: 16px; }
.sources .ext .nav-icon, .quiz-answer-icon { display: inline-block; width: 1em; height: 1em; vertical-align: -0.125em; }
```
