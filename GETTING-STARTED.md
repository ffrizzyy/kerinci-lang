# Getting started

A step-by-step guide for Windows, macOS, and Linux. Each step says what to do and what you should see. If something does not match, see **Troubleshooting** at the end.

## 1. Get KerinciLang

You have two choices. Both use the same interpreter.

**Fastest — one file.** On the [Releases page](https://github.com/ffrizzyy/kerinci-lang/releases) download `krc.pyz`. Create a new folder (for example `kerincilang`), put `krc.pyz` inside it, and work there. This is all you need to run programs.

**Full course — the source folder.** On the same Releases page, download **Source code (zip)** (`kerinci-lang-0.6.2.zip`) and unzip it. You get one folder, `kerinci-lang-0.6.2`, with the examples, the 13-lesson tutorial, and the tests. In that folder the interpreter is the file `kerincilang.py`, and you can build `dist/krc.pyz` with `python3 build.py` (step 11).

The commands below use `krc.pyz`. If you downloaded the source folder, type `python3 kerincilang.py` wherever this guide says `python3 krc.pyz`; it is the same program.

## 2. Check that Python is installed

KerinciLang needs **Python 3.9 or newer** (3.11 or newer is recommended). Open a terminal and type:

```bash
python3 --version
```

You should see something like `Python 3.12.3`.

- **Windows:** the command is usually `python --version` or `py --version`. Use `python` or `py` wherever this guide says `python3`.
- **No Python?** Install it from https://www.python.org/downloads/ (on Windows, tick "Add python.exe to PATH" in the installer), then open a new terminal.

## 3. Open a terminal inside the folder

- **Windows:** open the folder that holds `krc.pyz` (or `kerinci-lang-0.6.2`) in File Explorer, click the address bar, type `cmd`, and press Enter.
- **macOS:** right-click the folder and choose "New Terminal at Folder" (or in Terminal, type `cd ` and drag the folder into the window).
- **Linux:** right-click inside the folder and choose "Open in Terminal", or `cd` to it.

Check that you are in the right place:

```bash
python3 krc.pyz --version
```

You should see `KerinciLang 0.6.2`. (In the source folder, use `python3 kerincilang.py --version`.)

## 4. Run a bundled example (source folder only)

If you downloaded the source folder, this is the quickest check that everything works:

```bash
python3 kerincilang.py examples/contoh.krc
```

You should see these nine lines:

```text
Halo, Budi
120
1
2
4
5
Cukup
betul
kosong
```

That program uses `barang` (variables), `guno` (functions), `kalu` / `lain` (decisions), and `selamo` (a loop). Running `python3 build.py` once creates `dist/krc.pyz`, the same interpreter in a single file that you can copy anywhere.

## 5. Try the interactive prompt (REPL)

```bash
python3 krc.pyz
```

Type lines and press Enter after each:

```text
>>> nyetak 2 + 3
5
>>> barang nama = "Budi"
>>> nyetak "Halo, " + nama
Halo, Budi
```

Press `Ctrl+D` (on Windows: `Ctrl+Z`, then Enter) to leave.

## 6. Write your own program

1. Open any text editor and type this line:

   ```
   nyetak "Halo, dunia"
   ```

2. Save it as `halo.krc` next to `krc.pyz` (or inside the `kerinci-lang-0.6.2` folder). Use the UTF-8 encoding (most editors do this by default; in Notepad choose it under "Save as").
3. Run it:

   ```bash
   python3 krc.pyz halo.krc
   ```

   You should see `Halo, dunia`.

## 7. Choose a dialect

A file without a dialect header uses Siulak. To write in another dialect, put
its code on line 1:

```krc
# dialek: koto-payang
nytak "Halo"
```

`nytak` is the Koto Payang spelling of `print`. You can also set a default for
files that have no header:

```bash
python3 krc.pyz --dialek koto-payang halo.krc
```

The header wins over `--dialek`. A dialect that does not own a word uses the
neutral English base and prints one warning per missing ID on stderr, so the
program still runs. The dialects included in this release are `siulak`
(revision 3, approved; a headerless file still uses the frozen v0.5 words),
`koto-payang` (approved), and `rawang` (approved, revision 2).

## 8. Learn the language

With the source folder, open **[tutorial/README.md](tutorial/README.md)** and work through the 13 lessons in order; the same tutorial is online at <https://github.com/ffrizzyy/kerinci-lang/tree/main/tutorial>. Every example in the lessons can be copied and run exactly as shown, and its output is printed underneath. When you meet a word you do not know, look it up in the **[glossary](tutorial/glossary.md)**.

More programs to read and run are in the `examples/` folder of the source download:

| File | What it shows |
|---|---|
| `contoh.krc` | functions, loops, decisions |
| `contoh-daftar.krc` | lists and the `untuk` loop |
| `contoh-peta.krc` | maps, `pilih`, converting kinds |
| `contoh-teks.krc` | splitting and joining text |
| `contoh-berkas.krc` | reading and writing files |
| `contoh-kesalahan.krc` | handling errors (`cubo` / `tangkap` / `ngangkat`); type an age when it asks |
| `contoh-impor.krc` | loading another file with `ambik` |

## 9. Optional: install the `krc` command (source folder only)

From inside `kerinci-lang-0.6.2`, instead of typing `python3 kerincilang.py`, you can install a short command:

```bash
pip install .
krc --version
krc examples/contoh.krc
```

If `krc` is "not found" afterwards, your Python scripts folder is not on your PATH; just keep using `python3 krc.pyz` (or `python3 kerincilang.py`), which always works.

## 10. Optional: colours in VS Code (source folder only)

The folder `vscode-extension/` adds syntax highlighting for `.krc` files. Copy that whole folder into VS Code's extensions folder under the name `kerincilang.kerincilang-0.6.2`:

- Windows: `%USERPROFILE%\.vscode\extensions\`
- macOS and Linux: `~/.vscode/extensions/`

Then restart VS Code and open a `.krc` file. (This was prepared for you but could not be tested here, so if the colours do not appear, the tutorial and everything else still work without them.)

## 11. Optional: check that everything works (source folder only)

```bash
python3 build.py
python3 tests/test_release.py
```

`build.py` runs every offline suite, then rebuilds `dist/krc.pyz`. It prints
`ALL PASSED` for each suite; the first language suite has 271 checks and the
baseline tutorial suite has 550 code blocks. The wheel smoke,
`tests/test_release.py`, builds and installs a wheel and needs `pip` and the
network; it runs in CI and before a release, not on every edit.

## 12. What is in the folder

```text
README.md              what KerinciLang is
GETTING-STARTED.md     this guide
kerincilang.py         the whole interpreter (one file, no dependencies)
dist/krc.pyz           the same interpreter after you run python3 build.py; the release publishes it as krc.pyz
examples/              example programs
tutorial/              the 13-lesson tutorial (English; Indonesian copy in tutorial/id/)
docs/                  design documents; docs/02 is the Siulak vocabulary and docs/09 adds a dialect
dialects/              the dialect data; siulak, koto-payang and rawang are included
tests/                 automated tests
tools/                 helpers that keep the tutorial, glossary and worksheets correct
vscode-extension/      syntax highlighting for VS Code
CONTRIBUTING.md        how speakers, teachers and programmers can help
RELEASING.md           the maintainer checklist for a release
CHANGELOG.md           what changed in each version
LICENSE, LICENSE-DOCS.md   the licences
.github/               automated testing and issue templates for GitHub
```

## 13. Before you publish the project

Everything works, but a few things need your input first:

1. **Credit the dictionary.** Fill in the dictionary title, authors and year in `LICENSE-DOCS.md` (and check the dictionary's own licence). Add the names of speakers who agreed to be credited.
2. **Fix the licence files.** In `LICENSE`, replace "KerinciLang contributors" with the real name or organisation. In `LICENSE-DOCS.md`, paste the full legal text of CC BY-SA 4.0 from https://creativecommons.org/licenses/by-sa/4.0/legalcode.
3. **Create the repository** (for example on GitHub), then from inside the folder:

   ```bash
   git init
   git add .
   git commit -m "KerinciLang v0.6.2"
   git branch -M main
   git remote add origin <the address of your new repository>
   git push -u origin main
   ```

   The automated tests in `.github/workflows/tests.yml` then run on Python 3.9 to 3.13 (and on Windows and macOS).
4. **Publish a release.** On the repository's Releases page, create `v0.6.2` and attach `dist/krc.pyz` so people can download the single file.

## Troubleshooting

| Problem | What to do |
|---|---|
| `python3: command not found` | On Windows use `python` or `py`; otherwise install Python (step 2). |
| `Kesalahan: Berkas tidak ditemukan: ...` | The file name or folder is wrong. Check you are inside the folder that holds `krc.pyz` (or `kerinci-lang-0.6.2`) and spelled the name correctly. |
| `Kesalahan: Baris 1: karakter tidak dikenal ...` | Usually a missing closing quotation mark. |
| Any other `Kesalahan: ...` message | The messages are in Indonesian; [tutorial/glossary.md](tutorial/glossary.md#error-messages) explains the common ones. |
| Strange characters in output on Windows | Run `chcp 65001` first, or use Windows Terminal; save your programs as UTF-8. |
| A tutorial example behaves differently | Run `python3 tests/test_tutorial.py`; if it reports a problem, please open an issue. |
