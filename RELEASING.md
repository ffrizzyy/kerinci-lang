# Releasing KerinciLang

This is the maintainer checklist for a release. It assumes the repository is
`kerinci-lang` and the release is `v0.7.0`. Change the numbers, not the order.

## 1. Start clean

```bash
git switch main
git pull
git status
```

The tree must be clean, and every earlier change must be pushed. Do not tag a
dirty tree.

## 2. Agree on the version

These locations must all say `0.7.0`:

| Location | Field |
|---|---|
| `kerincilang.py` | `__version__` |
| `pyproject.toml` | `version` |
| `vscode-extension/package.json` | `version` |
| `README.md` | `Version **0.7.0**`, starter pack name `kerinci-mulai-0.7.0.zip` |
| `GETTING-STARTED.md` | folder and starter pack names, banner, extension folder, tag, release name |
| `CHANGELOG.md` | top heading `## 0.7.0 (YYYY-MM-DD)` |
| `RELEASING.md` | the tag in step 7 |
| `docs/07-roadmap.md` | the `v0.7.0` milestone |

`core/ids.json` stays `"core": "0.6"`. It is a MAJOR.MINOR compatibility tuple,
not the package version. A release keeps it unchanged unless the core contract
changes.

## 3. Regenerate, then check for a diff

```bash
python3 tools/buat_glosarium.py
python3 make_highlight.py
python3 tools/sinkron_tutorial.py --semua-dialek
python3 tools/sinkron_tutorial.py --bangun siulak
python3 tools/buat_data_situs.py
git diff --exit-code
```

If any generated file changed, review the change, commit it, and start the
release again. Never hand-edit a generated glossary, grammar, or tutorial tree.

## 4. Run the offline gate

```bash
python3 build.py
python3 tools/cek_dialek.py --semua
python3 -m compileall -q .
```

`build.py` runs every offline suite, includes `tests/test_docs_release.py` and
`tests/test_website.py`, skips the network-dependent wheel smoke with one line,
rebuilds `dist/krc.pyz`, and packs `dist/kerinci-mulai-<version>.zip`.
`cek_dialek --semua` must exit 0. Repeat this step after any fix.

## 5. Run the wheel smoke

```bash
python3 tests/test_release.py
```

This copies the repository without `.git`, `build`, `dist`, `*.egg-info`,
`__pycache__`, and `*.pyc`; builds a wheel with `python -m pip wheel . --no-deps`;
checks that the wheel contains `core/ids.json`, `dialects/siulak.json`,
`dialects/siulak.md`, `dialects/koto-payang.json`,
`dialects/koto-payang.md`, `dialects/rawang.json`, `dialects/rawang.md`,
`dialects/semurup.json`, `dialects/semurup.md`, `dialects/sungai-liuk.json`,
`dialects/sungai-liuk.md`, `dialects/sungai-penuh.json`, and
`dialects/sungai-penuh.md`;
checks that it contains no `dialects/src/*.csv`, no `__pycache__`, and no
`.pyc`; installs it into a target directory; and runs all six dialects from a
cwd outside the checkout.

CI runs this suite on Ubuntu with Python 3.12. The other matrix jobs and the
Windows/macOS smoke jobs run the offline suites only.

## 6. Smoke the zipapp and the starter pack

From a temporary directory, with no checkout on the path:

```bash
python3 /path/to/kerinci-lang/dist/krc.pyz --version
python3 /path/to/kerinci-lang/dist/krc.pyz program-siulak.krc
python3 /path/to/kerinci-lang/dist/krc.pyz program-koto-payang.krc
python3 /path/to/kerinci-lang/dist/krc.pyz program-rawang.krc
python3 /path/to/kerinci-lang/dist/krc.pyz program-semurup.krc
python3 /path/to/kerinci-lang/dist/krc.pyz program-sungai-liuk.krc
python3 /path/to/kerinci-lang/dist/krc.pyz program-sungai-penuh.krc
```

Use one program per dialect; the Koto Payang, Rawang, Semurup, Sungai Liuk, and
Sungai Penuh programs need a `# dialek: <code>` header. All must print the
expected output and exit 0. A missing word warning belongs on stderr, never in
stdout.

Unzip `dist/kerinci-mulai-<version>.zip` into an empty directory and, from
there, run:

```bash
python3 launcher.py --versi
python3 launcher.py --jalankan halo.krc
```

`launcher.py --versi` must print `KerinciLang 0.7.0` and `halo.krc` must print
`Halo, dunia`. On Windows, `Mulai.bat --versi` must print the same line.
`tests/test_launcher.py` covers these checks offline.

## 7. Build the standalone apps

Pushing the tag starts `.github/workflows/standalone.yml`. It runs
`python -m PyInstaller --clean --noconfirm KerinciLang.spec` on Windows, macOS,
and Linux with Python 3.12, checks that each app answers `--versi`, uploads the
three apps and the starter pack as artifacts, and attaches them to the release
named by the tag (creating it as a draft if it does not exist). Wait for that
workflow to finish before publishing the release. To build the Windows app
locally:

```bash
python3 -m pip install pyinstaller
python3 -m PyInstaller --clean --noconfirm KerinciLang.spec
dist/KerinciLang.exe --versi
```

## 8. Commit, tag, push, publish

```bash
git add -A
git commit -m "release: v0.7.0"
git tag -a v0.7.0 -m "KerinciLang 0.7.0"
git push
git push origin v0.7.0
```

The tag push triggers the `standalone` workflow, which attaches
`KerinciLang-windows.exe`, `KerinciLang-macos`, `KerinciLang-linux`, and
`kerinci-mulai-<version>.zip` to the release. On the GitHub Releases page,
attach `dist/krc.pyz` to the same release, paste the dialect status table from
`CHANGELOG.md` into the release notes, and publish. Do not attach a dialect
file separately; it is inside the zipapp.

The release should end up with five assets: `krc.pyz`,
`kerinci-mulai-<version>.zip`, `KerinciLang-windows.exe`, `KerinciLang-macos`,
and `KerinciLang-linux`.

## 9. After the release

Install the wheel in a clean environment and run:

```bash
krc --version
krc program-siulak.krc
krc program-koto-payang.krc
```

Then confirm the release page shows the asset and the notes. If a check fails,
do not move the tag: publish a patch release.

The `pages` workflow publishes `site/` to
[ffrizzyy.github.io/kerinci-lang](https://ffrizzyy.github.io/kerinci-lang/) on
every push to `main` that changes the site, its examples, or its dialect data.
It stages the live-runner engine with `tools/siapkan_engine.py site/engine`
before upload, so `site/engine/` stays generated and untracked. After a release
push, confirm that the run is green and that the rendered version pill and
starter-pack filename show the new version.

## Changing the release scope

A dialect may appear in a release only after its file exists and its speaker
record is written. To add one:

1. Add and review `dialects/<code>.json`, `dialects/<code>.md`, and its
   worksheet.
2. Generate its tutorial tree and add it to `tests/test_tutorial_dialects.py`.
3. Regenerate the grammar and the tutorial indexes.
4. Add the dialect row to `CHANGELOG.md` and to the release notes.
5. Update the version if the scope changes the compatibility tuple.

Never attach a dialect name to a release before its file exists, and never
promote `review` to `approved` without the review gate: every Tier 1 and Tier 2
row reviewed and a named reviewer. The 0.6.0 scope was Siulak (frozen `draft`)
and Koto Payang (`review`); Semurup, Sungai Liuk, and Rawang were not included.
0.6.1 promotes Koto Payang to `approved` with all 137 rows reviewed and Rizka
Hanifa Khairany as the named reviewer. It also adds the per-dialect VS Code
grammars and picker. 0.6.2 adds Siulak revision 2 as a `draft`; the v0.5
vocabulary stays the headerless default and the compatibility oracle. 0.7.0
ships six `approved` dialects (Siulak revision 3, Koto Payang, Rawang, Semurup,
Sungai Liuk, Sungai Penuh), full English/Indonesian glossaries for every
approved dialect, the browser Playground/Compiler, the launcher/starter pack/
standalone apps, and the safe `krc terjemah` literal policy; `core` stays `0.6`.
