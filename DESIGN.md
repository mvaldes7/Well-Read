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

- **Where to pick a visual reference:** [Refero Styles](https://styles.refero.design/), which publishes DESIGN.md specs based on real products.
- **Chosen reference:** Not chosen yet (Mike's decision).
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

## External references

Refero Styles suggestions from Researcher, relayed by Product Lead, Dec 30, 2026. These are candidates waiting for Mike's pick. Use them only as visual references; don't copy tokens, values or other details from them.

No close match was found.

- A-WARE: https://styles.refero.design/style/5681f7b6-c665-44b8-a065-da7180133149 (weak match)
- Medium: https://styles.refero.design/style/9c92c3d1-a2fe-4a27-a324-826b19501774 (runner-up)

The app's own charcoal and brass look stays the reference.
