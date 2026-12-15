# Playground spec (dedicated compiler page)

Status: **complete; Phases 0–5 implemented, tested, and ready to publish**.

Target URL: `https://ffrizzyy.github.io/kerinci-lang/playground/`

Related specs: `SPEC-website.md` (public site), `SPEC-core-ids.md`
(neutral vocabulary IDs), `SPEC-dialect-model.md` (dialects).

## 1. Goal

Give KerinciLang a complete, app-like online compiler at `/playground/`:
a multi-file workspace, dialect-aware editor, browser-only runner with stdin,
real diagnostics and formatting, a step debugger, examples, sharing, project
import/export, command palette, and offline/PWA support — while preserving the
existing homepage quick runner and all project privacy/content rules.

The page must feel like a focused classic IDE wearing the KerinciLang site
identity: parchment/ink/coral/gold/nila chrome, Incung mark and local font on
the shell, dense monospace workspace, and a proper full-dark workspace in dark
theme.

## 2. Decisions recorded

| Topic | Decision |
|---|---|
| Placement | Standalone static page at `site/playground/`, deployed with the existing GitHub Pages workflow under `/kerinci-lang/playground/`. |
| Homepage | Keep the current one-click quick runner. Header nav **Compiler** and a clear **Open playground** link go to `playground/`; the quick runner stays reachable from the hero action and its launch card. |
| Runtime | Browser-only Pyodide in a Web Worker. No server, no accounts, no uploaded code. Engine files are same-origin copies staged at deploy; Pyodide stays pinned to the existing version (0.29.5) unless bumped everywhere. |
| Engine load | `/playground/` auto-loads the runtime after first paint so diagnostics, formatting, and Run are ready quickly. Homepage runner remains click-gated. No user code leaves the browser. |
| Language | Bilingual English/Indonesian shell; share `kerincilang-lang` and `kerincilang-theme` localStorage keys with the main site. Prose is EN/ID; Kerinci appears only as approved dialect vocabulary and engine messages. |
| Visual style | Site chrome with IDE density: site tokens/typography/brand for chrome and controls, CodeMirror monospace workspace, tabs, panels, splitters, status bar, light theme + full dark theme. |
| Desktop layout | Left collapsible file sidebar, center editor, right collapsible panel with tabs (Output, Input, Problems, Debugger); resizable splitters; debug toolbar and status bar. |
| Mobile layout | Phone-friendly single-column panes switched from a compact bottom toolbar (Files, Editor, Input, Output, Problems, Debugger); dialogs become full-screen sheets; no horizontal page overflow. |
| Multi-file run | Files are separate workspace documents; **Run executes the active tab only**. Workspace files are not mounted into Pyodide FS, so `ambik` remains CLI-only and gets a clear diagnostic in the browser. |
| Editor engine | Vendor CodeMirror 6 locally under `site/playground/vendor/` (MIT, committed built bundle, no runtime CDN). A documented one-time Node rebuild script updates the bundle; attribution lives in the playground licenses dialog. |
| Editor intelligence | Syntax highlighting, line numbers, auto-indent, bracket matching/auto-close, code folding, find/replace + go-to-line, dialect-aware autocomplete, hover help, inline diagnostics, multiple cursors, and a lightweight minimap. |
| Editor extras | All requested: autocomplete + hover, code folding, find/replace + go-to-line, minimap + multi-cursor. |
| Workspace files | New/rename/delete/duplicate/open tabs/import/export `.krc`, project JSON export/import, and ZIP project export/import via a locally vendored zip library. |
| Persistence | Autosave workspace to `localStorage`; optional share link encodes the full workspace (all files, active file, dialect, stdin) in the URL fragment; nothing is uploaded. |
| Diagnostics | Tokenizer/parser-backed diagnostics with exact line/column ranges; inline editor markers, Problems panel with click-to-jump, output error line mapping. |
| Formatter | Safe token-based auto-format; idempotent, semantics-preserving, dialect-preserving; runs only when the source parses. |
| Debugger | Full **recorded step debugger**: line breakpoints, continue, step over/into/out, current-line highlight, call stack, local/global variables, output synced to step; capped trace and clear truncation message. |
| Extras | Command palette (`Ctrl/Cmd+Shift+P`), searchable keyboard-shortcuts cheat sheet, and installable offline PWA. |
| PWA/offline | Service worker precaches the local app shell; caches the pinned Pyodide runtime + engine after the first boot/run in a separate runtime cache; offline indicator and update prompt. |
| Deployment | No new domain. `pages.yml` runs data generation, tests, engine staging for both `/engine/` and `/playground/engine/`, then deploys `site/`. Pushing still requires explicit approval. |

## 3. Non-goals (v1)

- No backend execution, accounts, cloud sync, collaboration, or telemetry.
- No analytics, cookies, tracking, ads, or runtime third-party requests beyond
  the pinned Pyodide CDN files.
- No other programming languages, package manager, extensions marketplace, or
  AI assistant.
- No live pause/interactive stepping inside a running Python call stack; the
  debugger records a deterministic trace and steps through recorded states.
- No cross-tab imports or multi-file compile in v1 (`Run` runs the active tab).
- No invented Kerinci words, meanings, translations, or dialect content.
- No custom domain or separate deploy target.

## 4. Audience and principles

- Kerinci speakers, learners, and programmers who want a real editor instead of
  the homepage quick runner.
- Everything important is reachable with the keyboard and screen readers, with
  visible labels/tooltips and 44px touch targets.
- Privacy is structural: code lives in the tab, localStorage, exported files,
  or URL fragments; only static assets/Pyodide are fetched.
- Every displayed example, output, vocabulary word, and hover description comes
  from canonical repository files through a generator, never hand-typed.

## 5. URLs, navigation, and layout

### 5.1 Routes

- `site/playground/index.html` served at `/kerinci-lang/playground/`.
- Back/brand links return to `../` (main site).
- Header nav **Compiler** on the main site links to `playground/`; hero keeps
  the quick-runner action and adds an **Open playground** link; the runner launch
  card includes an **Open full playground** link.
- `manifest.webmanifest` uses relative `start_url: "./"` and scope `./` so the
  project path works unchanged.

### 5.2 Files

```
site/playground/
  index.html
  playground.css
  playground.js          app state, panes, dialogs, shortcuts, command palette
  workspace.js           file model, autosave, project/share/export codecs
  editor.js              CodeMirror 6 setup, language, diagnostics, completions
  worker.js              Pyodide worker: run, diagnose, format, debug trace
  sw.js                  service worker (app shell + pinned Pyodide runtime cache)
  manifest.webmanifest
  data.js                generated examples + dialect vocabulary + core ID metadata
  vendor/                CodeMirror 6 bundle, zip codec, link codec, license files
  icons/                 192/512/maskable PWA icons (derived from site brand)
  engine/                generated at deploy (untracked, same layout as site/engine)
tools/buat_data_situs.py # extended to also write site/playground/data.js
tools/siapkan_engine.py  # already accepts a destination; run for both engine dirs
tests/test_playground.py # new acceptance suite
```

`site/playground/engine/` is added to `.gitignore`. The Pages workflow stages
`site/engine` and `site/playground/engine` from the same engine file list.

### 5.3 Desktop workspace

- **Top bar:** brand/back link, workspace title, dialect picker
  (`Auto`, `Siulak`, `Koto Payang`, `Rawang`), primary **Run**, **Debug**,
  **Stop**, **Format**, **Share**, export/import menu, command palette button,
  language toggle, theme toggle, shortcuts/settings.
- **Left sidebar (collapsible, resizable):** Files (new, rename, delete,
  duplicate, open/import `.krc`), Examples library, project import/export.
- **Center:** tab strip with open files + active state, CodeMirror editor with
  gutter line numbers, fold chevrons, breakpoint dots, inline diagnostics,
  current-line highlight, and a slim minimap on the right edge.
- **Right panel (collapsible, resizable):** tabs for **Output**, **Input**
  (stdin), **Problems** (count badge), and **Debugger** (variables, call stack,
  debug controls). Default active tab: Output.
- **Debug toolbar:** appears under the editor tabs while a debug trace is open —
  Continue, Step Over, Step Into, Step Out, Restart, Stop, step counter.
- **Status bar:** engine state (`Loading`, `Ready`, `Running`, `Debugging`,
  `Offline`, `Error`), dialect detected/selected, cursor line/column, selection
  count, last run duration, output-truncated indicator, offline badge.
- Splitters are keyboard-operable (arrow keys, role separator with value);
  panel sizes persist in localStorage.

### 5.4 Mobile workspace

- Below 60rem, side panels become drawers/sheets; below 48rem, a bottom toolbar
  switches between Files, Editor, Input, Output, Problems, Debugger.
- Editor uses the full width, with wrap toggle; run/debug actions stay in a
  compact sticky action bar with 44px targets.
- Dialogs use full-screen sheets with clear close buttons and focus returns.
- Layout priorities: no horizontal page scroll, comfortable tap targets,
  reachable Run/Stop, readable editor and output.

## 6. Visual language

- Reuse `SPEC-website.md` tokens for chrome, borders (2px ink), radii, offset
  shadows, buttons, focus ring (nila), and light/dark palettes.
- Site identity on the shell: display serif for dialogs/headings, local
  `Incung-Regular.ttf` brand glyph, gold/ink logo; work area uses local
  monospace stack, compact 13–14px code, dense tabs/panels, status bar.
- Light theme: parchment/paper chrome with card surfaces and ink borders.
- Dark theme: full dark IDE surfaces using the site dark tokens; syntax colours
  derive from gold/nila/coral/moss/accent with AA contrast; no light flash on
  reload (theme applied before first paint).
- CodeMirror theme is custom (no default light/dark clash), respects
  `prefers-reduced-motion`, and keeps focus outlines visible.
- No marketing prose on the app page; labels are short and icon-led.

## 7. Workspace and files

### 7.1 File model

- Flat list of `.krc` files with unique names; validation: trimmed, non-empty,
  1–64 characters, no path separators/control characters, `.krc` appended if
  omitted; duplicates rejected with inline message.
- Limits: up to 100 files, 1 MB per file, 5 MB total workspace. Import and share
  decode enforce the same limits.
- New file starts with `# dialek: siulak` and a verified minimal snippet from
  generated example data (never hand-written Kerinci).
- First visit opens the generated `contoh` example as `contoh.krc` with
  dialect `Auto`; Example library lets users open any existing example/dialect
  variant in a new tab.
- Tabs: open/close/switch with mouse and keyboard; active tab is what Run/Debug
  execute; closing the last file creates a blank starter or blocks with prompt.

### 7.2 Autosave and storage

- Debounced autosave (~400ms) to `localStorage['kerincilang-playground']` with
  schema version, workspace name, files, open tabs, active file, dialect, stdin,
  panel layout, and settings (excluding share tokens).
- Quota/storage errors surface a non-blocking warning; app keeps working in
  memory and offers export.
- Theme/language continue using the shared site keys.
- Reset workspace command with confirmation dialog; no automatic destructive
  overwrite of an existing workspace when opening a share link or example.

### 7.3 Import/export

- Open `.krc` into a new file tab (or replace after confirmation on name clash).
- Save/download active file as `.krc`.
- Export/import project JSON (`*.klproj.json`) containing version, workspace
  metadata, files, active file, dialect, and stdin; validate schema before
  applying.
- Export/import ZIP (`*.zip`) containing `.krc` files plus `project.json`,
  implemented with a locally vendored zip codec (no runtime CDN). Import
  rejects path traversal, unsupported compression, oversized entries, and
  too many files.
- Use File System Access API save pickers when available; otherwise Blob +
  download/input file fallback.
- `ambik` imports are not resolved inside the browser workspace; running code
  that uses `ambik` returns a clear diagnostic pointing to the CLI app.

## 8. Editor

### 8.1 CodeMirror 6 setup

- Vendor a single locally built CodeMirror 6 bundle (`site/playground/vendor/`)
  with license text; no runtime third-party requests. Build tooling is a
  documented optional Node script outside the runtime path; resulting files
  are committed so Pages/CI need no npm.
- Extensions: history, line numbers, fold gutter, bracket matching,
  close-brackets, auto-indent, rectangular/multiple selections, search/replace
  panel, go-to-line dialog, lint gutter/markers, autocomplete, hover tooltip,
  active line, custom KerinciLang language, custom theme, minimap extension,
  and keyboard shortcuts.
- Keyboard-first: standard editor keys plus app shortcuts; no browser-reserved
  conflicts; shortcuts cheat sheet reflects platform modifier (Ctrl/Cmd).
- Mobile: virtual keyboard-safe layout, selection handles work, no hover-only
  information (tap/long-press or button exposes the same info).

### 8.2 KerinciLang language intelligence

- Generated `data.js` provides dialect word maps from `dialects/*.json`,
  frozen headerless v0.5 defaults, core ID metadata (English description,
  arity, example, `id_gloss`) from `core/ids.json`, and localized glossary
  labels from existing tutorial/glossary data. No invented text/words.
- Syntax highlighting: comments, strings, numbers, operators, keywords and
  builtins according to detected/selected dialect, header comment, identifiers.
- Dialect handling: `# dialek: ...` on line 1 and the dialect picker determine
  highlighting/completions; an explicit picker choice warns when it conflicts
  with a line-1 header rather than silently rewriting code (Run/Debug still
  apply the existing header-wins/force-dialect behavior or show a clear
  conflict warning; no silent edits).
- Autocomplete: dialect keywords, operators, builtins with arity, user-defined
  functions/variables detected from the active file, snippets for common
  grammar blocks; context-aware (identifier/expression positions skip
  keywords where obvious), ranked, keyboard accessible.
- Hover help: canonical word, core meaning (localized UI language), arity,
  example, and dialect spelling; shows no fabricated Kerinci definitions.
- Find/replace, go-to-line, folding for `{ }` / `mulai ... habih`, bracket
  matching, auto-indent, multi-cursor and minimap; minimap is decorative
  (`aria-hidden`) with optional click/drag navigation and can be toggled off.
- Minimap renders a compact canvas/DOM overview of document lines with viewport
  highlight; disabled on small screens by default to save resources.

## 9. Run, input/output, and limits

- Worker protocol with request ids; one active execution at a time; stale
  responses ignored.
- **Run:** active tab only; apply dialect override exactly like the homepage
  runner (if forced, ensure line-1 header matches selected dialect). Empty
  code shows a gentle message instead of running.
- **Input:** stdin textarea stored per workspace and sent with Run/Debug; tab
  in Input inserts text normally; `tanyo()` reads lines from it.
- **Output:** streaming-look chunked display or final output with status; cap
  64 KB (`truncated` notice kept); preserve exact interpreter output; clear
  button; copy output; error styling; auto-switch to Output only on first run
  if the user has not deliberately selected another panel (do not steal focus).
- **Stop:** terminates the worker and restores state; next Run/Debug boots a
  fresh worker (cached files make reload fast). Run/Debug timeout remains
  5 seconds; boot timeout 60 seconds.
- Engine states: loading/ready/running/debugging/error/timeout; `aria-busy`
  and polite live announcements for start/finish/errors, without reading every
  output line.
- Output duration shown in status bar; output truncation visible; dialect
  runtime error messages stay in the source dialect as produced by the engine.

## 10. Examples, sharing, and project codecs

- **Examples:** generated library from the existing four verified examples ×
  three dialect variants, localized titles, preview code/output, open in new
  tab, source link to GitHub; all outputs are test-verified from canonical data.
- **Share link:** URL fragment `#w=<token>` (never sent to server). Payload v1:
  schema version, workspace name, active file, dialect mode, stdin, files
  (name + code). Encoded with a small locally vendored compressor/codec
  (e.g. MIT-licensed lz-string) into a URL-safe token. Enforce 100 files/5 MB
  and a practical share-size warning; if too large, direct user to ZIP export.
  On load: validate strictly, open shared workspace in a guarded flow so local
  autosaved work is not silently destroyed, then strip `#w=` from the address
  bar after import. Copy-link dialog with confirmation and clipboard fallback.
- **Project JSON:** versioned schema with validation errors localized and shown
  near the dialog; never execute imported content automatically.
- **ZIP:** flat workspace archive plus manifest; reject zip bombs/traversal;
  generated timestamps deterministic where possible for tests.

## 11. Engine changes (`kerincilang.py` and generators)

All new engine functionality lives in `kerincilang.py` (and data-only additions
to `core/ids.json` only if essential) so `build.py`, `krc.pyz`, pip packaging,
and `tools/siapkan_engine.py` keep working without new Python modules.

### 11.1 Locations

- Tokenizer records line and column for every token, keeping existing token
  semantics/messages.
- Parser nodes keep their existing tuple shape for runtime/tools but carry
  source location metadata (e.g., tuple subclass or side metadata) so
  statements/expressions know line/column ranges without rewriting the
  interpreter AST layout.
- Existing runtime output and CLI behavior must remain byte-for-byte unchanged.

### 11.2 Diagnostics API

- `diagnose(src, vocab=None)` / worker `diagnose` action returns:
  `{severity, code, message, line, col, end_line, end_col}` where `message`
  uses the dialect vocabulary message rendering (same as runtime errors).
- Covers lexer errors, header/dialect resolution problems, parser errors,
  reserved words, break/continue/return placement, and other existing parser
  constraints; syntax recovery collects additional safe diagnostics where
  practical, otherwise reports the first blocking syntax error precisely.
- Runtime errors during Run include best-effort line/column when available,
  surfaced in Output and Problems panel.
- Bilingual UI labels wrap engine messages without translating or altering
  approved dialect error text.

### 11.3 Formatter API

- `format_source(src)` / worker `format` action:
  - Token-driven rewrite preserving strings, comments, dialect spelling, and
    line-1 header; never translates words.
  - Normalize line endings, strip trailing whitespace, collapse excess blank
    lines, indent blocks with 4 spaces based on braces/`mulai...habih`,
    normalize spacing around commas/operators/keywords and before `{`,
    preserve comment placement and blank-line intent between top-level blocks.
  - Refuses to format when tokenization/parsing fails; returns diagnostics
    instead of partial risky edits.
  - Idempotent (`format(format(x)) == format(x)`) and semantics-preserving:
    every formatter test runs before/after programs and compares stdout/exit
    status/errors across dialects and examples.
- Editor applies formatting as one undoable transaction and preserves cursor
  reasonably (or resets to start of changed line).

### 11.4 Recorded debug API

- `debug_source(src, input, dialect)` records a capped trace without changing
  normal `run_source` behavior when disabled:
  - Events at executed statements (and function enter/return/raise/try-catch
    boundaries where useful) with step index, event kind, line/col, frame id,
    function name, call stack `[{name, line, col}]`, locals/globals summaries,
    and output length at that step.
  - Variable values serialize safely with depth/length caps (lists/maps,
    strings truncated, functions/files labelled), no cycles/leaks.
  - Captures stdout under the same 64 KB cap; stdin comes from the supplied
    textarea; runtime errors produce an error event with location/message.
  - Caps: 20,000 events and bounded snapshot memory; on exceed, return partial
    trace with `truncated: true` and a localized message instead of hanging.
  - Worker stores trace in memory and serves `debug-state {session, index}`
    slices to the frontend; frontend implements continue, step over/into/out
    from call-stack depth, breakpoints by line match, current-line highlight,
    variables/call stack panes, and output slicing.
- Debug is only active tab; editing/running/switching workspace invalidates the
  trace; Stop cancels/terminates cleanly. Debug timeout shares the 5s limit.

### 11.5 Worker protocol

`site/playground/worker.js` handles a versioned message protocol:

- `ready` / `boot-error` (runtime loaded, version info)
- `run {id, code, dialect, input}` → status/output/truncated/duration/error/location
- `diagnose {id, code, dialect}` → diagnostics[]
- `format {id, code, dialect}` → code/diagnostics[]
- `debug-start {id, code, dialect, input}` → session/total/truncated/status
- `debug-state {id, session, index}` → event state slice

Requests are queued/serialized; `diagnose` requests from typing are debounced
(~350ms) and stale ids dropped. Worker stages engine files from
`./engine/` (parametrized cache-busting `?v=<engine digest>`), keeps output and
timeout guards, and never fetches anything except the pinned Pyodide CDN and
same-origin engine files.

## 12. PWA and offline

- `manifest.webmanifest`: name `KerinciLang Playground`, localized short name,
  `display: standalone`, relative start/scope, site colours, 192/512/maskable
  local icons, no remote assets.
- `sw.js`:
  - Versioned precache for app shell (HTML, CSS, JS, data, vendor, icons,
    fonts) and engine files; `clients.claim()` on activate; old caches removed.
  - Runtime cache for only the pinned Pyodide CDN prefix/version; successful
    GET responses cached after engine boot/first run; never cache errors or
    unrelated third-party traffic. Serve cached runtime when offline.
  - Navigation: network-first falling back to cached shell; static same-origin:
    cache-first with background refresh. Export/share/file operations work
    offline. Diagnostics/format/run/debug work offline once runtime cached.
  - Update flow: new service worker installs quietly and shows an accessible
    “Update available — reload” banner; no automatic reload while editing.
  - If service workers are unsupported or registration fails, the app still
    works online with a non-blocking offline note.
- Offline indicator in the status bar; engine boot after first paint waits
  briefly for SW readiness so the first boot's runtime files land in the cache
  (with timeout fallback if SW is unavailable).
- First load of the HTML page must still contain only local script/style tags;
  the Pyodide CDN is reached from the worker at boot, never as a remote
  `<script>`/`<link>` on the page.

## 13. Command palette, shortcuts, and dialogs

- Command palette (`Ctrl/Cmd+Shift+P` or `F1`) with fuzzy filter and keyboard
  navigation: Run, Debug, Stop, Format, Share, Copy link, Open/Save/Export
  project, Import ZIP, New File, Rename, Delete, Go to Line, Find, Replace,
  Toggle fold, Toggle wrap, Toggle minimap, Toggle sidebar/panel, Switch
  dialect, Toggle theme, Switch language, Open examples, Open shortcuts,
  Reset workspace.
- Shortcuts cheat sheet searchable dialog (`Ctrl/Cmd+/` or `?` from palette);
  platform-aware labels; no conflicts with editor undo/redo/find/multi-cursor.
- All dialogs (share, import/export, shortcuts, reset, licenses, unsaved
  conflicts) are `<dialog>`-like with accessible names, focus trap, Escape
  close, focus restore, and scroll containment on mobile.
- Licenses dialog lists vendored CodeMirror 6 and other local libraries with
  license names and local license files, plus Pyodide (loaded from CDN) and
  links to site credits; no dead or redundant links.

## 14. Accessibility and inclusivity

- WCAG 2.2 AA target: landmarks (`header`, `nav` for files, `main`, editor
  region, complementary panel, status), skip link to editor/output, sensible
  heading order, no duplicate IDs, unique accessible names.
- Keyboard: every action/dialog/panel resize/minimap toggle/drag alternative
  operable; visible `:focus-visible`; logical focus after run/stop/debug/dialog
  close; Escape behavior predictable.
- Screen readers: editor labelled; output region `role="status"`/`aria-live`
  polite with concise announcements; problems list semantically structured
  with severity text; variables/call stack lists labelled; minimap hidden.
- Diagnostics use icon + text + squiggle (not colour alone); contrast checked in
  both themes; text zoom 200% and 320px width reflow work; 44px touch targets.
- Motion: no required animation; reveals/transitions disabled under
  `prefers-reduced-motion`; no flashing or forced scroll.
- Content: UI strings complete in EN and ID with parity checks; engine messages
  stay in dialect; examples/vocab generated from canonical approved files.

## 15. Privacy, security, and limits

- No analytics, cookies, fingerprinting, ads, remote fonts/icons, or code
  upload. Only network requests: same-origin static files, same-origin engine
  files, and pinned Pyodide CDN from jsDelivr at boot/runtime.
- Share tokens stay in URL fragments, validated with size/type guards; no
  `eval` of imported JSON; project/ZIP import has strict limits and sanitized
  file names.
- Output/stdin/paths rendered as text only; no HTML injection into editor,
  dialogs, or output.
- Runtime caps preserved: 5s run/debug timeout, 64KB output, 60s boot timeout,
  debug trace caps, workspace import caps, service-worker cache allowlist.
- No secrets or credentials involved; localStorage only holds workspace data,
  UI prefs, and language/theme.

## 16. Implementation plan

### Phase 0 — Engine foundations and data

- Extend tokenizer/AST with line/column metadata; preserve existing runtime
  behavior and tuple compatibility.
- Add `diagnose`, `format_source`, and recorded debug APIs in `kerincilang.py`;
  add engine tests for locations, diagnostics, formatter idempotence/semantics,
  debug trace frames/variables/output/caps across all three dialects.
- Extend `tools/buat_data_situs.py` to emit `site/playground/data.js`
  (examples, dialect words, core ID metadata, glossary labels, version/engine
  digest); update generator freshness checks.
- Update `tools/siapkan_engine.py` usage/tests and Pages workflow to stage both
  engine directories; update `.gitignore`.
- Acceptance: all existing suites plus new engine tests pass via `build.py`;
  CLI output/exit codes unchanged.

### Phase 1 — Playground shell, workspace, editor, runner

- Vendor CodeMirror 6 bundle + licenses (documented rebuild script), add page
  HTML/CSS with desktop/mobile layout, top bar, sidebar, tabs, right panel,
  status bar, dialogs.
- Implement workspace model, autosave, starter/examples, file CRUD, `.krc`
  open/save, project JSON import/export.
- Wire Pyodide worker (run, boot auto-load, timeout, output/input, dialect,
  stop) and CodeMirror custom language (highlighting, folding, brackets,
  find/replace, go-to-line, multi-cursor, minimap, completions, hover).
- Update homepage nav/hero/runner launch links to `playground/`; update
  `tests/test_website.py`; add `tests/test_playground.py` static/accessibility/
  bilingual/no-remote-first-load checks.
- Acceptance: run/edit/switch files/dialects/examples on desktop and mobile;
  homepage quick runner unchanged; no console errors; tests pass.

### Phase 2 — Diagnostics, formatter, ZIP, sharing

- Wire worker `diagnose` debounced requests, inline markers, Problems panel,
  runtime error location mapping; format document command with undoable
  transaction and error guard.
- Add ZIP import/export (vendored codec), share-link encode/decode + guarded
  load flow, clipboard fallback, size limits.
- Add command palette, shortcuts cheat sheet, licenses dialog.
- Acceptance: diagnostics/format round-trip on all examples/dialects; share
  links round-trip full workspace and reject malformed/oversized payloads; ZIP
  round-trip and malicious archive guards tested; keyboard-only operation
  verified.

### Phase 3 — Debugger UI

- Wire breakpoints gutter, debug start/trace, debug toolbar, stepping logic,
  current-line highlight, variables/call stack panes, output syncing, caps and
  truncation messaging; invalidate safely on edits/stop.
- Acceptance: breakpoints/step over/into/out produce expected lines/frames/
  variables and output on recursive/loop/try examples; timeout/stop recovers;
  trace caps never freeze UI.

### Phase 4 — PWA and offline polish

- Add manifest, icons, service worker caching/update flow, offline indicator,
  install/update UX; verify SW caching of pinned Pyodide runtime across
  browsers and first-boot timing fallback.
- Acceptance: after one online boot/run, reloading offline opens shell and
  runs/diagnoses/formats/debugs cached examples; cache version bump updates
  cleanly; no unrelated requests cached.

### Phase 5 — Verification and launch

- Add all acceptance tests to `tests/test_playground.py`; run `python build.py`,
  `python tools/cek_dialek.py --semua`, and generator freshness checks.
- Browser QA at 1440×1000, 900×900, 375×812, 320×700: light/dark, EN/ID,
  keyboard, screen-reader names/roles, offline, share/import/export, debug,
  no console errors, no horizontal overflow.
- Confirm no dead/redundant credits links; update `SPEC-website.md` navigation
  references and README/CHANGELOG/tutorial mentions if needed.
- Deploy to GitHub Pages only after explicit confirmation (push triggers the
  Pages workflow); verify live `/playground/` and homepage links.

## 17. Testing summary

- Engine unit/regression: tokenizer locations, diagnostics ranges, formatter
  idempotence + semantic round-trip, debug traces/caps, existing CLI parity.
- Data freshness/generator: `site/playground/data.js` matches canonical
  examples/dialects/IDs; no hand-coded outputs or vocabulary.
- Static site: structure, accessible names, bilingual EN/ID parity, local first
  load (no remote script/link tags), relative links exist, vendor license files,
  manifest/service-worker tokens, no analytics/network calls outside allowlist.
- Logic tests under Node where DOM-free (share codec, schema validation, zip
  safety, format/step helpers can live in testable modules) and Python engine
  tests for everything stateful.
- Browser QA via local server + headless Chrome CDP (not required in CI) covering
  layout, focus, tap targets, keyboard shortcuts, offline mode, and real
  end-to-end Run/Debug/Format/Share flows.

## 18. Risks and mitigations

| Risk | Mitigation |
|---|---|
| CodeMirror 6 bundle adds a build step | Commit built vendor files + licenses; keep rebuild script optional and documented; Pages/CI need only static files. |
| Debug trace memory/time on loops | 20,000-event cap, bounded variable snapshots, 5s timeout, partial trace + clear message; worker restart on Stop/timeout. |
| Pyodide offline caching across browsers | Cache only allowlisted Pyodide URLs, wait for SW claim before boot with timeout fallback, test offline after first run in target browsers; app remains fully usable online if SW fails. |
| Formatter changes meaning or dialect words | Token-driven conservative formatter, refuses unparseable input, semantics/round-trip tests across all examples/dialects; no word translation. |
| URL share links too long | Compression codec + strict limits + clear ZIP export fallback; strip token from address bar after import. |
| Scope creep beyond “online compiler” | v1 explicitly runs active tab only, no backend/accounts, no cross-tab imports; extras deferred unless they fit stated phases. |
| Accessibility regression in dense IDE | Inherit site focus/target rules, keyboard checks per phase, 44px controls, aria-live/dialog discipline, contrast and reflow QA. |
