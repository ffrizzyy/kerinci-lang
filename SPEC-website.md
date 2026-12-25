# Website spec (GitHub Pages)

Status: **implemented and published**; the companion full IDE at
`/playground/` is specified in `SPEC-playground.md`. The sticky header now
links **Compiler** to `playground/` and the homepage quick runner remains.

Target URL: `https://ffrizzyy.github.io/kerinci-lang/`

Reference: the font-incung site (`https://ffrizzyy.github.io/incung/`) is a
single hand-written static page in the `incung` repo's `docs/` folder with
inline/local assets, dark mode, local webfont files, and no external requests.

## 1. Goal

Give KerinciLang a public home that:

1. Shows in one screen what the language is: a programming language with
   words from the Kerinci language, across approved dialects, to help preserve
   and promote it.
2. Lets visitors see real KerinciLang code and real output in Siulak, Koto
   Payang, and Rawang, plus run snippets in the browser.
3. Sends people to the right next step: download the app or starter pack, read
   the tutorial, browse the source, or check dialect status.

The site is **visual and icon-led**: short labels, inline SVG icons, compact
cards, minimal prose. No marketing paragraphs, eyebrows, or separate taglines;
at most one concise definition line in the hero.

## 2. Decisions recorded

| Topic | Decision |
|---|---|
| Language | Bilingual English/Indonesian toggle; default from browser language (`navigator.language` starting with `id` → Indonesian, otherwise English); saved in `localStorage` key `kerincilang-lang`; `<html lang>` updated; English is the no-JS fallback. |
| Structure | Single page with anchors: hero, `#coba`, `#dialek`, `#mulai`, `#belajar`, credits, footer, plus a top-nav **Compiler** link and "Open playground" actions to `playground/`. Tutorial/docs stay on GitHub. |
| Site folder / deploy | `site/` + official GitHub Actions Pages workflow; `docs/` design Markdown untouched. |
| URL | `https://ffrizzyy.github.io/kerinci-lang/` (no custom domain for now). |
| Go live | Build, test, and show light/dark + mobile + EN/ID previews first; enable Pages only after explicit approval. |
| Live runner | Phase 3 implemented: Pyodide 0.29.5 in a click-gated Web Worker, with same-origin engine copies, 5-second limit, 64 KB output cap, stdin textarea, dialect picker, and static fallback. |
| Visual style | Playful + editorial mix: shared palette and Incung mark, subtle floating glyphs and card motion, calm readable layout. |
| Default theme | Always start in light parchment (like the launcher); dark only after the visitor toggles; choice saved in `localStorage` key `kerincilang-theme`. |
| Visuals | Hero uses a CSS/HTML code + output card; `#mulai` uses a clean screenshot of the redesigned launcher window (`site/img/launcher.png`). |
| Kerinci prose | Reviewed words only: no Kerinci sentences or untranslated taglines. Site prose is English/Indonesian; Kerinci appears only as approved dialect vocabulary in code and word cards. |
| Dialects | Show Siulak, Koto Payang, and Rawang equally; label each example's dialect; explain the frozen headerless default. |
| Learn content | Link to GitHub-rendered Markdown (tutorial EN/ID, glossary, docs, getting started, contributing). |
| Downloads | Feature standalone apps and starter pack first; command-line `krc.pyz`/pip as the third option. |
| Privacy | No analytics, cookies, or third-party requests; all assets local. |
| Extra links | Only essential credits and the font-incung project site; no dead, duplicate, or generic profile links. |
| Example viewer | Tabs + copy with feedback + source link, animated output reveal (respects reduced motion), and Siulak/Koto Payang/Rawang comparison with verified dialect samples. |
| Social image | Brand card from the KerinciLang logo pack: badge mark + `kerincilang_` wordmark + short factual line (for example `Siulak · Koto Payang · Rawang`) on parchment with ink border and offset shadow, 1200×630. No slogan. |

## 3. Non-goals for the first launch

- No framework, bundler, CMS, analytics, cookies, or third-party fonts/scripts.
- No custom domain (the URL is the GitHub Pages project path).
- No server or API; everything is static files.
- No invented Kerinci words or unreviewed dialect content. Every keyword,
  status, reviewer name, and sample output comes from repository files and is
  checked by tests.
- No separate portfolio/contact page or marketing copy.

## 4. Audience

- Kerinci speakers and learners who want to try a language built from their
  words (Indonesian toggle mirrors the launcher's audience).
- Programmers and language/script enthusiasts arriving from the Incung font or
  the transliterator.
- GitHub visitors who want a quick overview and download links.

## 5. Publishing and repository layout

### `site/` folder + official Pages Actions workflow

```
site/
  index.html
  styles.css
  app.js
  runner.js                       (lazy live runner UI)
  runner-worker.js                (Pyodide worker, loaded only on demand)
  playground/                     (full IDE workspace; see SPEC-playground.md)
  volunteer/                      (dialect volunteer interest form and steps)
    index.html
    volunteer.css
    volunteer.js
  examples.js                     (generated code/output translations)
  fonts/Incung-Regular.ttf        (or .woff2; copied from assets/incung)
  fonts/OFL.txt
  img/icon.png, favicon.ico, favicon.svg, apple-touch-icon.png,
      og.png, launcher.png,
      logo-horizontal-color.svg, logo-horizontal-dark.svg,
      logo-badge-color.svg, logo-badge-dark.svg
  (full logo pack under assets/kerincilang/)
  engine/                         (generated at deploy: engine files for Pyodide)
.github/workflows/pages.yml       (upload-pages-artifact + deploy-pages)
tools/buat_data_situs.py
tools/siapkan_engine.py
tests/test_website.py
```

`site/` stays plain static HTML/CSS/JS (no templating step). Version strings,
starter-pack filename, dialect statuses, and example outputs are duplicated on
purpose and guarded by `tests/test_website.py` against the source of truth:
`kerincilang.__version__`, `dialects/*.json`, and running the real interpreter.

Workflow outline (`.github/workflows/pages.yml`):

- `on: push` to `main` touching `site/**`, `.github/workflows/pages.yml`,
  `kerincilang.py`, `core/**`, `dialects/**`, `examples/**`; plus
  `workflow_dispatch`
- permissions: `contents: read`, `pages: write`, `id-token: write`
- environment: `github-pages`
- steps: checkout, set up Python, regenerate the site data, check the committed
  site is current, `python tests/test_website.py`, stage `site/engine` with
  `python tools/siapkan_engine.py site/engine`, `actions/configure-pages`,
  `actions/upload-pages-artifact` with `path: site`, `actions/deploy-pages`

One-time setup **after preview approval**: enable Pages for
`ffrizzyy/kerinci-lang` with source **GitHub Actions** (repo Settings → Pages,
or the Pages API), and set the repository Website field to the live URL.

Alternative not chosen: `docs/` + `.nojekyll` like font-incung; rejected to
keep the design Markdown docs separate.

## 6. Visual language

Reuse the tokens already shared by the launcher and font-incung:

| Token | Light | Dark |
|---|---|---|
| paper | `#F7F1E1` | `#0F1209` |
| card | `#FFFDF4` | `#191D11` |
| ink | `#211E15` | `#F2ECD8` |
| muted | `#6D6553` | `#A69E86` |
| line | `#DED3B8` | `#2C3220` |
| accent (blue) | `#2F45E0` | `#7686FF` |
| on-accent | `#FFFFFF` | `#10142B` |
| gold | `#F3B32B` | `#F2C14E` |
| nila | `#2F45E0` | `#7686FF` |
| coral | `#F0563A` | `#FF8161` |
| moss | `#3D6B4E` | `#8FBE9C` |

- Background: paper with two soft radial washes (gold top-right, nila
  bottom-left) plus very low-opacity floating Incung glyphs from the bundled
  font (subtle drift, disabled under `prefers-reduced-motion`).
- Type: display serif stack (`Iowan Old Style`, `Palatino Linotype`, Palatino,
  `Book Antiqua`, Georgia, serif) for headings; the logo wordmark is the
  pack's JetBrains Mono paths; system UI stack for body; monospace stack
  (`Consolas`, `Menlo`, `DejaVu Sans Mono`, `Liberation Mono`, monospace)
  for code. Loaded locally only.
- Shape: 2px ink borders, 16px card radius, offset shadows (`4px 4px 0` in
  accent blue or nila, ink for the logo box), pill badges and tags.
- Brand mark: the KerinciLang badge (ink rounded-square outline with offset
  shadow, blue K chevron, inner bracket) from the logo pack, with a dark-theme
  variant; the horizontal lockup (`kerincilang_` + badge) shows on desktop and
  the badge alone on small screens. Wordmark alt text is `KerinciLang`, plus a
  `.vtag` version pill (`v0.7.0`).
- Icons: one inline SVG sprite (`<symbol>` defs) reused across sections —
  play, download, book, globe/dialect, terminal, copy, check, sun/moon,
  language, GitHub, arrow, spark; 2px strokes, rounded caps, matching
  font-incung's icon style. Icons carry `aria-hidden="true"`; controls always
  have visible text or `aria-label`.
- Density: icon chips/cards over paragraphs; section headings short (one to
  three words), optional one-line subtitle max; no decorative marketing copy.
- Buttons: blue accent primary, paper/card secondary with ink border, icon
  buttons for theme/language/GitHub; visible `:focus-visible` ring in nila.
- Code blocks: card surface, small dialect badge/header, copy icon button,
  monospace text with lightweight keyword/string/comment colouring via spans
  (no highlighter library).
- Theme: `data-theme="light"` default in HTML; toggle writes
  `localStorage['kerincilang-theme']` and updates `aria-pressed` and
  `theme-color`; no automatic `prefers-color-scheme` switch at load (per
  decision), but both themes honor reduced motion and contrast.
- Language: header toggle pill `EN / ID` (label localized, `aria-pressed` or
  two-state toggle); copy in markup has English default plus `data-i18n` keys
  (or paired `data-en`/`data-id`) that `app.js` swaps; `document.documentElement.lang`
  becomes `en` or `id`; `document.title` and meta description update too.

## 7. Page structure and content outline

Single page, top-to-bottom. All copy below is a content direction, kept terse
and icon-led; final English/Indonesian strings live in the page/JS and are
checked for parity in tests.

### 7.1 Sticky header

- Brand (theme-aware horizontal logo `kerincilang_` + version pill, badge-only
  on small screens, linking to `#top`).
- Short links with small icons: **Compiler** (`playground/`), **Words**
  (`#kata`), **Dialects** (`#dialek`), **Get app** (`#mulai`), **Learn**
  (`#belajar`), **Volunteer** (`volunteer/`; localized `Volunteer` /
  `Relawan`, marked `aria-current="page"` on the volunteer page).
- Right-side icon controls: language toggle (`EN/ID`), theme toggle, GitHub
  repository link.
- Translucent paper background, ink bottom border, backdrop blur.

### 7.2 Hero

- `h1`: the horizontal KerinciLang logo lockup (badge + `kerincilang_` wordmark) as one inline SVG whose ink and accent follow the light/dark theme; the trailing `_` blinks like a terminal cursor while the hand-drawn underline draws once and stays still.
- One concise definition line (EN/ID, from the README sentence, no separate
  tagline/eyebrow): "A programming language with words from the Kerinci
  language, built to help preserve and promote it."
- Compact icon fact pills: `MIT`, `Python 3.9+`, `3 dialects`.
- Actions with icons: primary **Start compiler** (opens the quick runner),
  secondary **Open playground** → `playground/`, secondary **Get started** →
  `#mulai`, icon link to GitHub.
- Right-hand visual: ink-bordered editor card showing a short Siulak program
  (`# dialek: siulak` header) and an output card underneath with its real
  output. Every snippet/output is test-verified. No extra explanatory text
  inside the visual beyond a small dialect badge.

### 7.3 "Reads like Kerinci" keyword cards

- Section title only (localized); no paragraph intro.
- Grid of small icon/word cards, one per Siulak keyword: `barang` (variable),
  `guno` (function), `kalu` (if), `selamo` (while), `nyetak` (print),
  `cubo` / `tangkap` (try / catch). Card shows the Kerinci word large, the
  meaning label small, and a small **Siulak** tag.
- Glossary link as icon button to `tutorial/glossary.md` (EN) /
  `tutorial/id/glosarium.md` (ID). No words beyond reviewed Siulak vocabulary.

### 7.4 `#coba` — Try it

**Phase 1 (static example viewer) — launch scope**

- Tabs above a two-column panel: code on the left, output on the right.
- Examples (`examples/*.krc`, deterministic outputs captured from the
  interpreter and checked by `tests/test_website.py`):
  - `examples/contoh.krc` — variables, functions, recursion, loop, decisions,
    logic, `kosong`.
  - `examples/contoh-daftar.krc` — lists, `untuk`, indexing, list methods.
  - `examples/contoh-peta.krc` — dictionaries, type checks, JSON output.
  - `examples/contoh-teks.krc` — strings, split/join/sort/reverse, frequency
    map.
  (`contoh-berkas.krc` and `contoh-kesalahan.krc` depend on files/input and are
  left to the tutorial or live runner.)
- Each tab header: dialect badge, file path (compact), copy icon button with
  "Copied/Tersalin" feedback (`aria-live="polite"`), and a source link to the
  file on GitHub.
- **Animated output reveal**: when an example tab becomes active, output lines
  fade/appear line by line (short stagger, ~40–60ms per line). Under
  `prefers-reduced-motion: reduce`, output appears instantly. Output text is
  in the DOM/accessible immediately or via an `aria-live` region so screen
  readers and tests are not delayed by animation.
- **Dialect comparison**: a small icon toggle/select (`Siulak` / `Koto Payang`
  / `Rawang`) switches the shown example to the equivalent sample in that
  dialect, or shows the three side by side on wide screens. All three versions
  must be verified rather than hand-written:
  - Start from the Siulak snippet.
  - Generate Koto Payang and Rawang versions with
    `krc terjemah BERKAS --ke koto-payang` / `--ke rawang` (or reuse tested
    blocks from the generated `tutorial/{en,id}/<dialect>/` trees).
  - `tests/test_website.py` runs all three files with `kerincilang.py`, checks
    exit 0, matches each variant's displayed printed output, and verifies the
    `# dialek:` headers. Outputs can differ where a dialect localizes literals
    such as `betul` or `kosong`, so each dialect stores its own real output.
  - If a snippet cannot be translated cleanly, pick a different simple snippet;
    never edit dialect words by hand.
- Footnote, one line: "Ingin menjalankan program sendiri? Unduh aplikasinya di
  Mulai." (localized). Keyboard-accessible tabs (`role="tablist"`, arrow keys,
  Home/End); without JS, show all example panels stacked.

**Phase 3 (implemented) — live in-browser runner**

Implemented in `site/runner.js` + `site/runner-worker.js`. The spike ran the
real engine under Pyodide 0.29.5 in a headless Chrome Web Worker; a cold load
took about 10–19 seconds on the CDN, so the control is click-gated and the
static examples remain the default.

- A "Jalankan di peramban" button loads the real `kerincilang.py` in a Web
  Worker through Pyodide only on demand. No Python runtime on initial page
  load; show a short loading state and fall back to static examples if the CDN
  is blocked or the browser is unsupported.
- Runtime files served from the site's own origin, generated at deploy time
  from the repository (no hand copies): `tools/siapkan_engine.py` copies
  `kerincilang.py`, `core/__init__.py`, `core/ids.json`,
  `dialects/__init__.py`, `dialects/loader.py`, and `dialects/*.json|md` to
  `site/engine/` (gitignored) before `upload-pages-artifact`, so the browser
  engine matches the repo version.
- Editor: plain `<textarea>` monospace, `Ctrl+Enter`/`Cmd+Enter` to run,
  **Jalankan** primary button, **Bersihkan** link, sample picker.
- Input (`tanyo()`): small "Masukan" textarea, one line per call, fed as
  stdin; no blocking dialogs.
- Limits: terminate worker after 5 seconds (infinite loops), cap output
  at 64 KB with a truncation notice, show interpreter errors as-is. The worker
  restarts automatically after a timeout.
- Dialect picker (`Ikuti header` / `Siulak` / `Koto Payang` / `Rawang`)
  prepending/replacing the `# dialek:` header, same as `launcher.py`.
- Privacy: no code leaves the browser; Pyodide and the engine files are the
  only network requests, and only after the visitor starts the runner. No
  analytics; no cookies.

### 7.5 `#dialek` — Dialects

Equal presentation of the three approved dialects, checked against
`dialects/*.json`:

| Dialect | Code | Status | Revision | Reviewer |
|---|---|---|---|---|
| Siulak | `siulak` | approved | 3 | Daynafasa Mahasti |
| Koto Payang | `koto-payang` | approved | 2 | Rizka Hanifa Khairany |
| Rawang | `rawang` | approved | 2 | Muhammad Adjie Alfarisi |

- Compact cards or table rows with dialect icon/badge, status pill, reviewer
  name, and tier badges (tier 1 32/32, tier 2 104/104, tier 3 1/1).
- One short line: choose with `# dialek: <code>` on line 1 (or `--dialek`);
  headerless programs keep the frozen v0.5 LegacySiulak default. "Approved"
  means every row was reviewed with a named reviewer.
- Links to `dialects/siulak.md`, `dialects/koto-payang.md`,
  `dialects/rawang.md` on GitHub, and tiny links to the worksheet/process docs
  (`docs/02-vocabulary-worksheet.md`, `docs/09-adding-a-dialect.md`).

### 7.6 `#mulai` — Get started

Three cards, apps and starter pack emphasized first, CLI third:

1. **Standalone app** (icon row for Windows/macOS/Linux):
   `KerinciLang-windows.exe`, `KerinciLang-macos`, `KerinciLang-linux` with
   Python bundled; link to
   `https://github.com/ffrizzyy/kerinci-lang/releases/latest`. Small Windows
   SmartScreen note (README wording).
2. **Starter pack** (`kerinci-mulai-0.7.0.zip`): unzip, double-click
   `Mulai.bat` / `Mulai.command` or `./mulai.sh`; needs Python 3.9+; includes
   `halo.krc`, examples, tutorial; icon strip for the three OS paths. Mention
   the redesigned window with `Mode gelap`.
3. **Command line** (compact, below or third card): `python3 krc.pyz halo.krc`,
   `python3 krc.pyz` (REPL), `pip install .` for `krc`; link to
   `GETTING-STARTED.md`.
- Clean screenshot `site/img/launcher.png` (light theme, launcher window,
  readable but compact) with alt text; optional icon 3-step strip
  `Tulis → F5 → Hasil` using icons and minimal labels.

### 7.7 `#belajar` — Learn

Icon link grid, one short label per item, no long descriptions:

- Tutorial EN (`tutorial/README.md`) and ID (`tutorial/id/README.md`) — 13
  lessons, every code block tested.
- Glossary EN/ID (`tutorial/glossary.md`, `tutorial/id/glosarium.md`).
- Language reference (`docs/03-syntax-design.md`).
- Getting started (`GETTING-STARTED.md`).
- Adding a dialect (`docs/09-adding-a-dialect.md`), contributing
  (`CONTRIBUTING.md`).
- VS Code syntax highlighting in `vscode-extension/` (repo link only unless it
  is actually published to a marketplace).

### 7.8 Open source and credits

- Compact credit rows: code MIT (`LICENSE`), docs/tutorial/vocabulary
  CC BY-SA 4.0 (`LICENSE-DOCS.md`), each link descriptive and 44px tall.
- Incung font credit (required): SIL Open Font License 1.1 local copy
  (`site/fonts/OFL.txt`, from `assets/incung/OFL.txt`) by Muhammad Farrel
  Al-Wafi Frizzy, plus one link to `https://ffrizzyy.github.io/incung/`.
- No sibling transliterator or author profile links; only links that resolve
  and add necessary credit. No portfolio/contact links.
- No institutional affiliation claims.

### 7.9 Footer

- Brand mark + minimal one-line description (localized) and version.
- Icon links: Coba, Dialek, Mulai, Belajar, Volunteer (`volunteer/`),
  GitHub, releases, issues, changelog, siblings.
- Licence line; language/theme controls remain reachable; no back-to-top
  bloat beyond a small icon if needed.

### 7.10 Volunteer page (`site/volunteer/`)

A standalone page for Kerinci-region speakers who want to propose a new dialect
or correct one of the six approved dialects. It shares `styles.css`, `app.js`,
the header/footer, and the same theme/language storage keys; page-specific
layout and behaviour live in `volunteer.css` and `volunteer.js`.

- Interest form only: the contributor does not fill the worksheet here. The
  page explains the next steps — submit the GitHub issue, the maintainer replies
  or contacts them, the maintainer sends the blank vocabulary worksheet, and the
  maintainer checks and imports it. No worksheet download, contributor guide,
  or dialect reference list is linked from the page.
- About you (all required): name, Instagram handle, public email. A privacy note
  states that GitHub issues are public and these fields are visible publicly.
- Dialect & region: contribution radio (`new` / `existing`); a new dialect asks
  for a dialect name, an existing edit offers a picker of the six approved
  dialects; village/town is always required; regency selector offers
  `Kabupaten Kerinci`, `Kota Sungai Penuh`, and `Other`, where `Other` reveals
  a required regency/city text field.
- Connection: at least one checkbox (`speak`, `teach`, `learn`, `descendant`).
- Optional notes textarea (max 2000 chars) and a required consent checkbox
  covering public GitHub issue visibility, contact, credit, and the project
  licences (MIT for code, CC BY-SA 4.0 for dialect data and docs).
- Validation is custom and accessible (`novalidate`, inline error paragraphs
  hidden when empty, `aria-invalid`, `role="status"` live region, focus moved
  to the first invalid field). Conditional fields are hidden and made
  `required` only when their choice is selected.
- Submit builds a prefilled GitHub issue URL client-side (`title`, `body`,
  `labels=volunteer`) and opens it in a new tab with `noopener`. The title is
  `[Dialect volunteer] <dialect name>`. The issue body Markdown follows the
  active site language (English or Indonesian). Nothing is sent from the static
  site; the maintainer receives it only when the contributor presses Create
  issue on GitHub. A second action copies the issue title and body to the
  clipboard; the noscript path links to a new labelled GitHub issue.
- No network requests from the page; no dialect words are guessed or stored on
  the page.

## 8. Accessibility, motion, and responsive behaviour

- WCAG 2.2 AA target: skip link, one `h1`, semantic landmarks, visible focus
  rings, 44px touch targets for icon buttons, alt text, `aria-*` on tabs,
  theme/language toggles, copy live region, `lang` matches active language.
- No hover-only content; tabs, language toggle, compare selector, copy
  buttons reachable by keyboard; animation never blocks reading.
- Motion: short (150–300ms) transforms/opacity; `IntersectionObserver` reveal
  once; output line-by-line reveal respects `prefers-reduced-motion`; floating
  glyphs `pointer-events: none`, `aria-hidden="true"`.
- Layout: single column below ~48rem; hero grid and code/output split side by
  side at ≥62rem; dialect comparison stacks on mobile; code blocks scroll
  horizontally without page overflow; header wraps/condenses on small screens
  while keeping language, theme, and GitHub controls accessible.

## 9. SEO, social preview, favicons

- Static HTML defaults to English (`<html lang="en">`) with title
  `KerinciLang — a programming language in Kerinci words`; JS updates `lang`,
  `document.title`, and meta description when Indonesian is selected.
- Non-index pages (the volunteer page) carry their own static title, meta
  description, canonical, and OG/Twitter tags. `app.js` swaps per-page titles
  and descriptions through `data-page-title-en` / `data-page-title-id` and
  `data-page-desc-en` / `data-page-desc-id` on `<body>`.
- Meta description from the README sentence (~150 chars), canonical
  `https://ffrizzyy.github.io/kerinci-lang/`, `og:title`, `og:description`,
  `og:image` / `twitter:card` pointing at the absolute URL of
  `site/img/og.png` (1200×630, brand card from the logo pack: badge mark +
  `kerincilang_` wordmark +
  factual dialect line on parchment with ink border and offset shadow; no
  slogan).
- Theme-color metas for light/dark; favicon.ico, favicon.svg,
  apple-touch-icon.png from `assets/kerincilang/02-web/`.
- `robots.txt` optional; no sitemap needed for one page.

## 10. Performance budget

- Initial page: HTML + CSS + JS + font + images under ~250 KB transferred
  (excluding the click-gated Pyodide runtime). Font: 29 KB TTF or converted WOFF2
  (~7 KB) with `OFL.txt`; preload only if it is above the fold.
- No external requests on initial load (fonts, scripts, styles, icons all
  local; links only).
- Lazy-load below-the-fold images; explicit width/height to avoid layout
  shift; `defer` JS.
- Target Lighthouse (mobile, static page): Performance ≥95, Accessibility
  ≥95, Best Practices ≥95, SEO ≥95. Phase 3 runner is click-gated and does
  not affect initial metrics.

## 11. Testing and acceptance

### Offline test: `tests/test_website.py` (added to `build.py`'s suite list)

- `site/index.html`, `styles.css`, `app.js` exist; required meta tags, `lang`,
  viewport, title, skip link, single `h1`, alt attributes on images, no inline
  event handlers (`onclick=`), no external `<script>`/`<link>`/`@import`.
- Every relative `href`/`src` resolves to a committed file or an allowed
  external URL (GitHub, Pages sibling, release latest).
- Version pill, starter-pack filename, and release asset names match
  `kerincilang.__version__` and `RELEASING.md`.
- Dialect cards/table rows and counts match `dialects/*.json` and
  `cek_dialek` totals (status, revision, reviewer, tier totals).
- Every code sample shown in the page/example data runs through
  `kerincilang.main` (temp files) and printed output equals the displayed
  output; every dialect-comparison sample has a valid `# dialek:` header and
  its displayed output matches its own verified run.
- Bilingual parity: every `data-en`/`data-id`, `data-en-aria`/`data-id-aria`,
  `data-en-alt`/`data-id-alt`, `data-en-href`/`data-id-href`,
  `data-en-title`/`data-id-title`, and
  `data-en-placeholder`/`data-id-placeholder` pair has both non-empty English
  and Indonesian values; English is present in static markup for no-JS
  readability. This applies to both the index and volunteer pages.
- Volunteer page: metadata and canonical URL are present, the header/footer
  mark Volunteer current, required and conditional fields, dialect/regency
  options, role checkboxes, consent/licence wording, four-step explanation,
  relative link resolution against `site/volunteer/`, allowed GitHub issue
  links, no worksheet/guide links, `volunteer.js` issue-building tokens,
  `volunteer.css` layout/state tokens, `node --check`, and the index
  Volunteer/Relawan links are all checked.
- Incung font bytes, `OFL.txt`, and `icon.png` match `assets/incung/`; web
  favicons, logo SVGs, Playground icons, and OG image match
  `assets/kerincilang/`; the Incung `\ue02d` watermark glyph is still used;
  CSS defines the shared light/dark palette tokens; reduced
  motion CSS is present; `localStorage` keys are `kerincilang-theme` and
  `kerincilang-lang`.
- JS syntax check when Node is available; runner UI/worker constants, the
  pinned Pyodide version, the same-origin worker file list, the `site/engine/`
  staging tool, and a smoke run of the staged engine are checked offline. The
  network Pyodide pass stays a manual browser check.

### Manual browser pass (before publishing)

- Serve locally (`python -m http.server -d site`), open in Chrome via the
  browser/devtools tooling.
- Check EN/ID toggle (including browser-language default), light/dark toggle
  and persistence, mobile (~375px) and desktop, example tabs + copy + animated
  reveal + dialect comparison, keyboard navigation, reduced-motion emulation,
  no console errors, all links, `og.png` renders. For the live runner, check
  cold load, run, stdin, forced dialect, error color, 5-second timeout and
  restart, and the 64 KB cap.
- Capture screenshots (EN/ID, light/dark, mobile) for approval **before**
  enabling Pages.

### CI/deploy

- `pages.yml` runs `tests/test_website.py` before upload; a failing test blocks
  deployment.
- After approval, update README/CHANGELOG/RELEASING with the site link and
  website release checklist, set repo Website field, verify live URL.

## 12. Phases

1. **Phase 1 — Static showcase (after go-ahead)**: build `site/` (bilingual,
   icon-led single page with hero, keyword cards, example tabs + copy +
   animation + dialect comparison, dialect cards, get started, learn, credits,
   footer), copy font/icon/OG assets, add `tests/test_website.py`, wire into
   `build.py`, show previews. Do not enable Pages yet.
2. **Phase 2 — Publish (after preview approval)**: add
   `.github/workflows/pages.yml`, update README/RELEASING/CHANGELOG, enable
   Pages (only with confirmation), verify
   `https://ffrizzyy.github.io/kerinci-lang/`, set repository Website field.
3. **Phase 3 — Live runner (implemented)**: Pyodide 0.29.5 in a Web Worker;
   the lazy runner uses a 5-second timeout, 64 KB output cap, stdin textarea,
   forced-dialect picker, and static fallback, with the engine staged from the
   repository at deploy time.
