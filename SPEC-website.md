# Website spec (GitHub Pages)

Status: **draft for review**. No site files have been created and GitHub Pages
is not enabled on `ffrizzyy/kerinci-lang` yet.

Target URL: `https://ffrizzyy.github.io/kerinci-lang/`

Reference: the font-incung site (`https://ffrizzyy.github.io/incung/`) is a
single hand-written static page in the `incung` repo's `docs/` folder with
inline CSS/JS, dark mode, local webfont files, and no external dependencies.

## 1. Goal

Give KerinciLang a public home that does three things:

1. Explain in one screen what the language is: a programming language with
   words from the Kerinci language, written in approved dialects, to help
   preserve and promote it.
2. Let a visitor see real KerinciLang code and its real output (and, if
   approved, run snippets in the browser).
3. Send people to the right next step: download the app or starter pack,
   read the tutorial, browse the source, or read the dialect status.

## 2. Non-goals for the first launch

- No framework, bundler, CMS, analytics, cookies, or third-party fonts.
- No custom domain (the URL is the GitHub Pages project path).
- No server or API; everything is static files.
- No invented Kerinci words or unreviewed dialect content. Every keyword,
  status, reviewer name, and sample output must come from repository files
  and be checked by tests.

## 3. Audience

- Kerinci speakers and learners who want to try a language built from their
  words (mirrors the launcher's Indonesian audience).
- Programmers and language/script enthusiasts arriving from the Incung font or
  the transliterator.
- Visitors of the GitHub repository who want a quick overview and download
  links.

## 4. Publishing and repository layout

### Recommended: `site/` folder + official Pages Actions workflow

```
site/
  index.html
  styles.css
  app.js
  fonts/Incung-Regular.ttf        (or .woff2; copied from assets/incung)
  fonts/OFL.txt
  img/icon.png, favicon.ico, favicon.svg, apple-touch-icon.png,
      og.png, launcher.png
  examples/                       (optional .krc copies for the example tabs)
  runtime/                        (Phase 3 only: engine files for Pyodide)
.github/workflows/pages.yml       (upload-pages-artifact + deploy-pages)
tests/test_website.py
```

Why not reuse `docs/` directly: this repo's `docs/` holds nine Markdown design
documents. Putting the site there would mix website assets with reference
docs and expose raw `.md` files as site pages. The Actions workflow keeps
`docs/` untouched, deploys only `site/`, and can run the website test first.

Workflow outline (`on: push` to `main` touching `site/**`,
`.github/workflows/pages.yml`, `kerincilang.py`, `core/**`, `dialects/**`, and
`workflow_dispatch`):

- permissions: `contents: read`, `pages: write`, `id-token: write`
- environment: `github-pages`
- steps: checkout, set up Python, run `python tests/test_website.py`,
  `actions/configure-pages`, `actions/upload-pages-artifact` with `path: site`,
  `actions/deploy-pages`

One-time setup after review: enable Pages for `ffrizzyy/kerinci-lang` with
source **GitHub Actions** (repo Settings → Pages, or the Pages API), and set
the repository Website field to the live URL.

Alternative (only if you want the exact font-incung layout): put the same
files in `docs/` with `docs/.nojekyll` and set Pages source to `main` /docs.
Downside: `docs/` becomes a mix of site and design docs.

### Version and data drift

`site/` stays plain static HTML/CSS/JS (no templating step). Version strings,
starter-pack filename, dialect statuses, and example outputs are duplicated
on purpose and guarded by `tests/test_website.py` against the source of truth:
`kerincilang.__version__`, `dialects/*.json`, and running the real interpreter.

## 5. Visual language

Reuse the tokens already shared by the launcher and font-incung:

| Token | Light | Dark |
|---|---|---|
| paper | `#F7F1E1` | `#0F1209` |
| card | `#FFFDF4` | `#191D11` |
| ink | `#211E15` | `#F2ECD8` |
| muted | `#6D6553` | `#A69E86` |
| line | `#DED3B8` | `#2C3220` |
| accent (terracotta) | `#A8492A` | `#E28B5D` |
| gold | `#F3B32B` | `#F2C14E` |
| nila | `#2F45E0` | `#91A4FF` |
| coral | `#F0563A` | `#FF8161` |
| moss | `#3D6B4E` | `#8FBE9C` |

- Background: paper with two soft radial washes (gold top-right, nila
  bottom-left) plus very low-opacity floating Incung glyphs from the bundled
  font (subtle parallax/drift, disabled under `prefers-reduced-motion`).
- Type: display serif stack (`Iowan Old Style`, `Palatino Linotype`, Palatino,
  `Book Antiqua`, Georgia, serif) for headings and the wordmark; system UI
  stack for body; monospace stack (`Consolas`, `Menlo`, `DejaVu Sans Mono`,
  `Liberation Mono`, monospace) for code. Loaded locally only.
- Shape: 2px ink borders, 16px card radius, offset shadows (`4px 4px 0` in
  gold or nila, ink for the logo box), pill badges and tags.
- Brand mark: gold rounded square with ink offset shadow and the Incung `nya`
  glyph `U+E02D` (`\ue02d`), same as the launcher; wordmark `KerinciLang` plus
  a `.vtag` version pill (`v0.6.2`).
- Buttons: terracotta primary pill/rounded button, paper/card secondary with
  ink border, link buttons with underline on hover; visible `:focus-visible`
  ring in nila.
- Code blocks: card surface, ink header strip or badge, copy button, monospace
  text with simple keyword/string/comment colouring done with spans (no
  highlighter library requirement).
- Dark mode: `data-theme` on `<html>`, initial value from
  `localStorage` key `kerincilang-theme`, otherwise
  `prefers-color-scheme`; header toggle updates `aria-pressed` and
  `theme-color` meta tags. Default is light (parchment) like the launcher.

## 6. Page structure and content outline

Single page, top-to-bottom:

### 6.1 Sticky header

- Brand (logo + `KerinciLang` + version pill) linking to `#top`.
- Anchor links: **Coba** (`#coba`), **Dialek** (`#dialek`), **Mulai**
  (`#mulai`), **Belajar** (`#belajar`).
- Right-side icon buttons: GitHub repository link and dark/light toggle.
- Uses translucent paper background, ink bottom border, backdrop blur.

### 6.2 Hero

- Eyebrow: `Bahasa pemrograman dari bahasa Kerinci` (or English equivalent;
  see open decisions).
- `h1`: `KerinciLang` in large serif.
- Lead: "A programming language with words from the Kerinci language, written
  in several dialects, built to help preserve and promote it." (from the
  README; Indonesian variant available if bilingual).
- Small fact pills: `MIT code`, `CC BY-SA docs`, `Python 3.9+`,
  `3 approved dialects`.
- Actions: primary **Coba sekarang** → `#coba`, secondary **Unduh** → `#mulai`,
  ghost **GitHub**.
- Right-hand (or below on mobile) visual: an ink-bordered editor card showing
  a short Siulak program with a `# dialek: siulak` header and an output card
  underneath showing its real output (for example `barang sapaan = "Halo,
  dunia"` / `nyetak sapaan` → `Halo, dunia`, plus a slightly richer snippet
  with `kalu` or `selamo`). Every snippet and output is test-verified.

### 6.3 "Reads like Kerinci" (keyword cards)

Short introduction: programs are written with words such as `barang`
(variable), `guno` (function), `kalu` (if), `selamo` (while), `nyetak`
(print), and `cubo` / `tangkap` (try / catch). Grid of small cards, one per
word, labelled **Siulak**; link to the glossary (`tutorial/glossary.md` and
`tutorial/id/glosarium.md`). No words beyond reviewed Siulak vocabulary.

### 6.4 `#coba` — Try it

**Phase 1 (static example viewer) — default launch scope**

- Tabs above a two-column panel: code on the left, output on the right.
- Examples (all `examples/*.krc` with deterministic output, captured from the
  interpreter and checked by `tests/test_website.py`):
  - `examples/contoh.krc` — variables, functions, recursion, loop, decisions,
    logic, `kosong` (the "hello world" tour).
  - `examples/contoh-daftar.krc` — lists, `untuk`, indexing, list methods.
  - `examples/contoh-peta.krc` — dictionaries, type checks, JSON output.
  - `examples/contoh-teks.krc` — strings, split/join/sort/reverse, frequency
    map.
  (`contoh-berkas.krc` and `contoh-kesalahan.krc` depend on files/input and are
  left to the tutorial or live runner.)
- Each tab shows the dialect badge (`Siulak`), the file path, a copy button
  with "Tersalin" feedback, and a link to the file on GitHub.
- Note under the panel: "Ingin menjalankan program sendiri? Unduh aplikasinya
  di bagian Mulai." Keyboard accessible tabs (`role="tablist"`, arrow keys,
  Home/End; content also readable without JS by showing all panels stacked).

**Phase 3 (optional) — live in-browser runner**

- A "Jalankan di peramban" button loads the real `kerincilang.py` in a Web
  Worker through Pyodide, only on demand. No Python runtime is fetched on
  initial page load; the page shows a short "Memuat mesin (~10+ MB)…" state
  and a clear error/fallback (use the static examples) if the CDN is blocked
  or the browser is unsupported.
- Runtime files are served from the site's own origin, generated at deploy
  time from the repository (no hand copies): `krc.pyz` or plain copies of
  `kerincilang.py`, `core/ids.json`, `dialects/*.json`, `dialects/*.md`,
  copied by the Pages workflow after `build.py` so the browser engine matches
  the repo version. A spike must confirm Pyodide can load the zipapp (or
  plain files) before this phase is scheduled.
- Editor: plain `<textarea>` with monospace font, line count, `Ctrl+Enter` /
  `Cmd+Enter` to run, **Jalankan** primary button, **Bersihkan** link, sample
  picker.
- Input (`tanyo()`): a small "Masukan" textarea above the output, one line
  per `tanyo()` call, fed as stdin; no blocking dialogs needed.
- Execution limits: worker terminated after 5 seconds with a clear timeout
  message (prevents infinite `selamo` loops); output capped (for example 64 KB)
  with a truncation notice; errors shown in the output card with the existing
  Indonesian/English messages from the interpreter.
- Dialect picker: `Ikuti header` / `Siulak` / `Koto Payang` / `Rawang`
  prepending/replacing the `# dialek:` header, same behaviour as
  `launcher.py`'s `_with_dialect`.
- Privacy: no code leaves the browser; no analytics; no cookies.

### 6.5 `#dialek` — Dialects

Status table, checked against `dialects/*.json` and rendered as static HTML:

| Dialect | Code | Status | Revision | Reviewer |
|---|---|---|---|---|
| Siulak | `siulak` | approved | 3 | Daynafasa Mahasti |
| Koto Payang | `koto-payang` | approved | 2 | Rizka Hanifa Khairany |
| Rawang | `rawang` | approved | 2 | Muhammad Adjie Alfarisi |

- Explanation paragraph: programs pick a dialect with `# dialek: <code>` on
  line 1, or `--dialek <code>` when running; headerless programs keep the
  frozen v0.5 LegacySiulak default. "Approved" means every worksheet row was
  reviewed and a named reviewer signed off.
- Tier counts from the checker (tier 1 32/32, tier 2 104/104, tier 3 1/1 for
  all three) as small badges.
- Links to each Dialect notes file on GitHub
  (`dialects/siulak.md`, `dialects/koto-payang.md`, `dialects/rawang.md`).
- A note that the words belong to the speakers and changes go through the
  worksheet/review process (`docs/02-vocabulary-worksheet.md`,
  `docs/09-adding-a-dialect.md`).

### 6.6 `#mulai` — Mulai / Get started

Three cards, matching the release assets in `RELEASING.md`:

1. **Aplikasi mandiri** (Windows/macOS/Linux): `KerinciLang-windows.exe`,
   `KerinciLang-macos`, `KerinciLang-linux` with Python bundled; link to the
   latest release (`https://github.com/ffrizzyy/kerinci-lang/releases/latest`).
   Mention SmartScreen note on Windows (README wording).
2. **Paket mulai** (`kerinci-mulai-0.6.2.zip`): unzip, double-click
   `Mulai.bat` / `Mulai.command` or `./mulai.sh`; needs Python 3.9+; includes
   `halo.krc`, examples, tutorial; `Mode gelap` and Incung-marked window.
3. **Baris perintah**: `python3 krc.pyz halo.krc`, `python3 krc.pyz` (REPL),
   `pip install .` for the `krc` command; link to `GETTING-STARTED.md`.

Include a clean screenshot of the launcher window (`site/img/launcher.png`)
in light mode with alt text, or a CSS mock if a clean capture is not wanted.
Keep the 3-step line from `BACA-SAYA.txt`: write in the top box, press
**Jalankan** (F5), read **Hasil**.

### 6.7 `#belajar` — Learn

- Two prominent tutorial links: English (`tutorial/README.md`) and Indonesian
  (`tutorial/id/README.md`) — 13 lessons, every code block tested.
- Links: glossary (EN/ID), language reference (`docs/03-syntax-design.md`),
  getting started (`GETTING-STARTED.md`), adding a dialect
  (`docs/09-adding-a-dialect.md`), contributing (`CONTRIBUTING.md`).
- Small mention of VS Code syntax highlighting in `vscode-extension/` (not a
  marketplace install unless it is actually published; keep it as a repo
  link).

### 6.8 Open source and credits

- Code licence MIT (`LICENSE`), documentation/tutorial/vocabulary CC BY-SA
  4.0 (`LICENSE-DOCS.md`).
- Incung font: SIL Open Font License 1.1, from the `font-incung` project by
  Muhammad Farrel Al-Wafi Frizzy; link to
  `https://ffrizzyy.github.io/incung/` and credit in the footer. The bundled
  `assets/incung/OFL.txt` is copied to the site.
- Sibling projects: Incung font site and `incung-transliterator`.
- Author link: `https://github.com/ffrizzyy`.

### 6.9 Footer

- Brand mark + one-line description.
- Columns: sections (Coba, Dialek, Mulai, Belajar), source (GitHub, issues,
  releases, changelog), sibling (Incung font, transliterator).
- Licence line and "Dibuat untuk bahasa Kerinci" (or English). Do not claim
  official affiliation with any institution.

## 7. Accessibility, motion, and responsive behaviour

- WCAG 2.2 AA target: skip link, one `h1`, semantic landmarks (`header`,
  `main`, `section` with labels, `footer`), visible focus rings, 44px touch
  targets for icon buttons, alt text for images, proper `aria-*` on tabs and
  theme toggle, `lang` attribute matches page language.
- No hover-only content; tabs/buttons reachable by keyboard; copy feedback
  announced with `aria-live="polite"`.
- Motion: short (150–300ms) transforms/opacity only; `IntersectionObserver`
  reveal once; no animation under `prefers-reduced-motion: reduce`; floating
  glyphs are `pointer-events: none` and hidden from assistive tech.
- Layout: single column below ~48rem; hero grid and code/output split side by
  side at ≥62rem; code blocks scroll horizontally without page overflow;
  sticky header shrinks to brand + theme/GitHub on very small screens (nav
  links wrap or become a simple row).

## 8. SEO, social preview, favicons

- `<title>`: `KerinciLang — a programming language in Kerinci words` (or
  bilingual variant). Meta description from README sentence (~150 chars).
- Canonical `https://ffrizzyy.github.io/kerinci-lang/`, `og:title`,
  `og:description`, `og:image` / `twitter:card` pointing at absolute URL of
  `site/img/og.png` (1200×630, generated from the brand mark + wordmark +
  tagline).
- Theme-color metas for light/dark; favicon.ico (from `assets/incung/icon.png`),
  favicon.svg, apple-touch-icon.png.
- No sitemap needed for a single page; `robots.txt` optional.

## 9. Performance budget

- Initial page: HTML + CSS + JS + font + images under ~250 KB transferred
  (excluding the optional Pyodide runtime). Font: use the 29 KB TTF or convert
  to WOFF2 (~7 KB) and ship `OFL.txt`; preload the font only if used above the
  fold.
- No external requests on initial load (fonts, scripts, styles all local;
  links only).
- Lazy-load below-the-fold images; explicit width/height to avoid layout
  shift; `defer` JS.
- Target Lighthouse (mobile, static page): Performance ≥95, Accessibility
  ≥95, Best Practices ≥95, SEO ≥95. Phase 3 runner is gated behind a click so
  it does not affect initial metrics.

## 10. Testing and acceptance

### Offline test: `tests/test_website.py` (added to `build.py`'s suite list)

- `site/index.html`, `styles.css`, `app.js` exist; required meta tags, `lang`,
  viewport, title, skip link, single `h1`, and alt attributes on images.
- Every relative `href`/`src` in the HTML resolves to a committed file or an
  allowed external URL (GitHub, Pages sibling, release latest).
- Version pill, starter-pack filename, and release asset names match
  `kerincilang.__version__` and `RELEASING.md`.
- Dialect table rows and counts match `dialects/*.json` and the `cek_dialek`
  status (status, revision, reviewer, tier totals).
- Every code sample shown in the page or example data runs through
  `kerincilang.main` (in a temp file) and its printed output equals the output
  displayed next to it; snippets use valid dialects; no unreviewed words.
- Brand glyph `\ue02d`, copied font bytes, `OFL.txt`, and icon match
  `assets/incung/`; CSS contains the shared palette tokens for light and dark.
- JS syntax check when Node is available (or a simple guard that `defer` is
  used); no inline event handlers (`onclick=`) or external CDN scripts in
  Phase 1.
- If Phase 3 exists: `site/runtime/` files match the repository copies/version
  and are not referenced until the user clicks the load button.

### Manual browser pass (before publishing)

- Serve locally (`python -m http.server -d site`), open in Chrome via the
  browser/devtools tooling.
- Check light/dark toggle, localStorage persistence, mobile width (~375px) and
  desktop, tab keyboard navigation, copy feedback, reduced-motion emulation,
  no console errors, all links, `og.png` renders.
- Capture screenshots for review (light/dark/mobile) before enabling Pages.

### CI/deploy

- `pages.yml` runs `tests/test_website.py` before upload; a failing test blocks
  deployment.
- `RELEASING.md` gains a short website check (version/pack filename, link
  check) for future version bumps; README gets a Website link/badge.

## 11. Phases

1. **Phase 1 — Static showcase**: build `site/` (header, hero, keyword cards,
   static example tabs, dialect table, get started, learn, credits, footer),
   copy font/icon/OG assets, add `tests/test_website.py`, wire into `build.py`.
   Review locally via screenshots.
2. **Phase 2 — Publish**: add `.github/workflows/pages.yml`, update README and
   RELEASING/CHANGELOG, enable Pages (requires your confirmation), verify
   `https://ffrizzyy.github.io/kerinci-lang/`, set repo Website field.
3. **Phase 3 — Optional live runner**: Pyodide spike in a Web Worker; if load
   size/time and engine compatibility are acceptable, add the lazy "Jalankan di
   peramban" runner with timeout/output caps/input textarea and static
   fallback. If the spike fails, keep the static example tabs.

## 12. Open decisions for review

1. **Language**: English-first single page matching font-incung and README
   (recommended for v1), or English + Indonesian toggle from the start
   (defaulting from browser language, stored in localStorage). Bilingual
   doubles the copy and test surface but matches the Indonesian launcher and
   `tutorial/id/`.
2. **Live runner timing**: static examples first and decide on Pyodide after
   the spike (recommended), or require the live runner before publishing.
3. **Site folder**: `site/` + Pages Actions workflow (recommended), or
   `docs/` + `.nojekyll` exactly like font-incung.
4. **Hero visual**: real launcher screenshot in `#mulai` plus CSS code card in
   the hero (recommended), or screenshots only / CSS mock only.
