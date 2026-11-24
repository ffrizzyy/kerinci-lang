"""Tests for the Siulak revision 2 dialect.

`dialects/siulak.json` is the speaker-reviewed revision 2, not the frozen v0.5
table. `LegacySiulak` stays the default for a headerless program and for the
committed tutorial; an explicit `# dialek: siulak` or `--dialek siulak`
selects the revised data.

Run with: python3 tests/test_siulak.py
"""
import contextlib
import csv
import io
import json
import os
import pathlib
import re
import subprocess
import sys
import tempfile

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
sys.path.insert(0, ROOT)
sys.path.insert(0, os.path.join(ROOT, "tools"))

import kerincilang  # noqa: E402
import lembar_kerja  # noqa: E402
from kerincilang import main, resolve_dialect, run_source  # noqa: E402
from dialects import loader  # noqa: E402

FAILED = []
IDS = kerincilang.CATALOG["ids"]
DIALECTS = os.path.join(ROOT, "dialects")
SIULAK_FILE = os.path.join(DIALECTS, "siulak.json")
SIULAK_MD = os.path.join(DIALECTS, "siulak.md")
SIULAK_CSV = os.path.join(DIALECTS, "src", "siulak.csv")

EXPECTED_NAME = "Siulak"
EXPECTED_NOTES = ("Revision 2 answers from the 2026-11-21 Siulak worksheet, "
                  "confirmed by speaker Daynafasa Mahasti on 2026-11-24. "
                  "134 rows are reviewed; type.bool, fn.range, and "
                  "reserved.error stay draft placeholders.")
EXPECTED_ORTHOGRAPHY = (
    "2026-11-21 Siulak worksheet spelling. Final -u is kept (kalu, selamo); "
    "multi-word concepts use underscores (lebih_gedang_dari_pado, "
    "kato_kato); lain kalu is two words; keywords and function names are "
    "lowercase and a trailing () is removed.")
EXPECTED_SOURCES = [
    "Translation Worksheet (Siulak).docx, speaker Daynafasa Mahasti, 2026-11-21",
    "docs/02-vocabulary-worksheet.md",
    "kerincilang.py v0.5 LEGACY_WORDS and LEGACY_OPERATORS",
]
ADOPTED_MESSAGES = {
    "msg.call.not_function": "Ngan diimbau idak guno",
    "msg.value.index_type": "Indeks harus bilangan bulat",
    "msg.value.key_type": "Kunci peta harus teks apo bilangan bulat",
    "msg.value.text_immutable": "Teks idak bisa diubah per huruf",
}
CHANGED_WORDS = {
    "fn.close": "tutut",
    "fn.delete": "apus",
    "fn.reverse": "tibalik",
    "fn.sort": "terurut",
    "fn.split": "pecah",
    "fn.text": "kato_kato",
    "fn.write": "tulih",
    "kw.break": "menti",
    "kw.catch": "nangkap",
    "kw.continue": "teruskah",
    "kw.end": "abih",
    "kw.func": "artikah",
    "kw.return": "balikkah",
    "kw.switch": "cocokkah",
    "kw.try": "nyubo",
    "op.gt": "lebih_gedang_dari_pado",
    "op.lt": "lebih_kecik_dari_pado",
}
LEGACY_BODY = """barang x = 6
nyetak x * 7
kalu x lebih_daripado 5 { nyetak "gedang" } lain { nyetak "ketek" }
cubo { nyetak 1 / 0 } tangkap e { nyetak e }
"""
LEGACY_OUTPUT = "42\ngedang\nPembagian dengan nol\n"
NEW_BODY = """artikah dua(x) { balikkah x * 2 }
kalu 3 lebih_gedang_dari_pado 2 { nyetak dua(5) }
"""
NEW_OUTPUT = "10\n"
PLACEHOLDER_RE = re.compile(r"\{([a-z][a-z0-9_]*)\}")


def check(ok, label, detail=""):
    print("PASS" if ok else "FAIL", label, "" if ok else "-> " + str(detail))
    if not ok:
        FAILED.append(label)


def capture(fn, *args, **kwargs):
    out, err = io.StringIO(), io.StringIO()
    with contextlib.redirect_stdout(out), contextlib.redirect_stderr(err):
        result = fn(*args, **kwargs)
    return result, out.getvalue(), err.getvalue()


def read_data():
    with open(SIULAK_FILE, encoding="utf-8") as handle:
        return json.load(handle)


def message_ids():
    return sorted(id for id in IDS if id.startswith("msg."))


def csv_words():
    with open(SIULAK_CSV, encoding="utf-8", newline="") as handle:
        rows = list(csv.DictReader(handle))
    return {row["id"]: lembar_kerja.normalize_word(row["answer"])
            for row in rows if row["namespace"] != "msg"}


# ---- 1. file and load -----------------------------------------------------
def test_file_and_load():
    check(os.path.isfile(SIULAK_FILE), "dialects/siulak.json exists", SIULAK_FILE)
    check(os.path.isfile(SIULAK_MD), "dialects/siulak.md exists", SIULAK_MD)
    check(os.path.isfile(SIULAK_CSV), "dialects/src/siulak.csv exists", SIULAK_CSV)

    raw = pathlib.Path(SIULAK_FILE).read_bytes()
    check(not raw.startswith(b"\xef\xbb\xbf"), "the file has no UTF-8 BOM", raw[:3])
    check(raw.endswith(b"\n"), "the file ends with a newline", raw[-1:])
    try:
        text = raw.decode("utf-8")
        data = json.loads(text)
    except (UnicodeDecodeError, json.JSONDecodeError) as err:
        check(False, "the file is UTF-8 JSON", err)
        return
    check(json.dumps(data, ensure_ascii=False, indent=2, sort_keys=True) + "\n"
          == text, "the file is 2-space indented and sorted")

    dialect = loader.load_dialect("siulak", root=DIALECTS)
    check(dialect.report.problems == [], "load_dialect reports no problems",
          dialect.report.problems)
    check(dialect.code == "siulak", "the loaded code is siulak", dialect.code)
    check(dialect.name == EXPECTED_NAME, "the display name is exact", dialect.name)
    check(dialect.status == "review", "the status is review", dialect.status)
    check(dialect.core == "0.6", "core is 0.6", dialect.core)
    check(dialect.revision == 2, "revision is 2", dialect.revision)

    check(data.get("parent") is None, "parent is null", data.get("parent"))
    check(data.get("reviewer") == "Daynafasa Mahasti",
          "the reviewer is the worksheet speaker", data.get("reviewer"))
    check(data.get("license") == "CC BY-SA 4.0", "the license is CC BY-SA 4.0",
          data.get("license"))
    check(data.get("maintainer") == "KerinciLang core",
          "the maintainer is KerinciLang core", data.get("maintainer"))
    check(data.get("sources") == EXPECTED_SOURCES, "the sources are exact",
          data.get("sources"))
    check(data.get("orthography") == EXPECTED_ORTHOGRAPHY,
          "the orthography note is exact", data.get("orthography"))
    check(data.get("notes") == EXPECTED_NOTES, "the notes are exact",
          data.get("notes"))


# ---- 2. completeness ------------------------------------------------------
def test_completeness():
    data = read_data()
    words, messages = data.get("words", {}), data.get("messages", {})
    check(len(words) == 69, "there are 69 word IDs", len(words))
    check(len(messages) == 68, "there are 68 message IDs", len(messages))
    check(set(words) & set(messages) == set(), "words and messages are disjoint",
          sorted(set(words) & set(messages)))
    check(set(words) | set(messages) == set(IDS),
          "together they cover exactly the catalogue",
          sorted((set(words) | set(messages)) ^ set(IDS)))
    check(set(words) == {id for id in IDS if not id.startswith("msg.")},
          "the word IDs are exactly the non-message IDs",
          sorted(set(words) ^ {id for id in IDS if not id.startswith("msg.")}))
    check(set(messages) == set(message_ids()),
          "the message IDs are exactly the msg.* IDs",
          sorted(set(messages) ^ set(message_ids())))

    dialect = loader.load_dialect("siulak", root=DIALECTS)
    check(dialect.report.tiers() == {1: (32, 32), 2: (104, 104), 3: (1, 1)},
          "every tier is complete", dialect.report.tiers())
    check(dialect.report.fallbacks == [], "nothing falls back",
          dialect.report.fallbacks)
    check(dialect.report.missing() == [], "nothing is missing",
          dialect.report.missing())


# ---- 2b. review state -----------------------------------------------------
def test_review_state():
    with open(SIULAK_CSV, encoding="utf-8", newline="") as handle:
        rows = list(csv.DictReader(handle))
    statuses = {row["id"]: row["status"] for row in rows}
    reviewed = sorted(id for id, status in statuses.items()
                      if status == "reviewed")
    draft = sorted(id for id, status in statuses.items() if status == "draft")
    check(len(statuses) == 137, "the CSV has 137 rows", len(statuses))
    check(len(reviewed) == 134, "134 rows are reviewed", len(reviewed))
    check(draft == ["fn.range", "reserved.error", "type.bool"],
          "the three placeholder rows stay draft", draft)
    check(set(statuses.values()) <= {"reviewed", "draft"},
          "the CSV has no other status", sorted(set(statuses.values())))
    for row in rows:
        if row["id"] in draft:
            check("placeholder" in row["notes"]
                  and "not speaker-confirmed" in row["notes"],
                  "%s has a placeholder note" % row["id"], row["notes"])

    dialect = loader.load_dialect("siulak", root=DIALECTS)
    check(dialect.status == "review", "the JSON status is review",
          dialect.status)


# ---- 3. word mapping ------------------------------------------------------
def test_word_mapping():
    data = read_data()
    words = data.get("words", {})
    check(words == csv_words(),
          "every word matches the canonical CSV answer",
          sorted(set(words.items()) ^ set(csv_words().items())))

    groups = {"kw": 26, "op": 6, "fn": 24, "type": 9, "mode": 3, "reserved": 1}
    for namespace, count in groups.items():
        found = [id for id in words if id.split(".", 1)[0] == namespace]
        check(len(found) == count, "the %s group has %d IDs" % (namespace, count),
              len(found))

    for id, word in CHANGED_WORDS.items():
        check(words.get(id) == word, "%s is %s" % (id, word), words.get(id))

    check(words.get("type.bool") == "boolean",
          "type.bool keeps the v0.5 placeholder boolean", words.get("type.bool"))
    check(words.get("reserved.error") == "kelihu",
          "the reserved word is kelihu", words.get("reserved.error"))
    check(words.get("kw.in") == "alem",
          "kw.in chose alem from Alem/lalem", words.get("kw.in"))


# ---- 4. message mapping ---------------------------------------------------
def test_message_mapping():
    data = read_data()
    messages = data.get("messages", {})
    check(len(messages) == 68, "there are 68 message templates", len(messages))

    mismatched, placeholder_gaps = [], []
    for id in message_ids():
        expected = ADOPTED_MESSAGES.get(id, IDS[id]["id_gloss"])
        if messages.get(id) != expected:
            mismatched.append(id)
        used = set(PLACEHOLDER_RE.findall(messages.get(id, "")))
        if used != set(IDS[id]["placeholders"]):
            placeholder_gaps.append((id, sorted(used),
                                     sorted(IDS[id]["placeholders"])))
    check(mismatched == [],
          "every message is either the adopted answer or the v0.5 wording",
          mismatched)
    check(placeholder_gaps == [], "every placeholder set matches the catalogue",
          placeholder_gaps)


# ---- 5. the legacy default is untouched ----------------------------------
def test_legacy_default():
    legacy = kerincilang.LegacySiulak()
    for id, word in CHANGED_WORDS.items():
        check(legacy.word(id) == kerincilang.LEGACY_WORDS.get(id)
              or legacy.word(id) == kerincilang.LEGACY_OPERATORS[id][0],
              "LegacySiulak keeps %s" % id, legacy.word(id))
    check(legacy.word("kw.func") == "guno" and legacy.word("kw.return") == "balik",
          "the legacy keyword table is still guno/balik",
          (legacy.word("kw.func"), legacy.word("kw.return")))

    env, out, err = capture(run_source, LEGACY_BODY)
    check(out == LEGACY_OUTPUT and err == "",
          "a headerless program still runs the v0.5 vocabulary", (out, err))
    check(env.vocab is kerincilang.LEGACY,
          "the headerless run uses LegacySiulak", type(env.vocab).__name__)


# ---- 6. selection ---------------------------------------------------------
def test_selection():
    env, out, err = capture(run_source, "# dialek: siulak\n" + NEW_BODY,
                            dialect_root=DIALECTS)
    check(out == NEW_OUTPUT and err == "",
          "a header runs the revision 2 vocabulary", (out, err))
    check(type(env.vocab) is loader.DialectVocabulary,
          "the header uses the file, not LegacySiulak", type(env.vocab).__name__)
    check(env.vocab.code == "siulak", "the header run is Siulak", env.vocab.code)

    with tempfile.TemporaryDirectory() as tmp:
        program = pathlib.Path(tmp) / "prog.krc"
        program.write_text(NEW_BODY, encoding="utf-8")
        code, out, err = capture(main, ["--dialek", "siulak", str(program)],
                                 dialect_root=DIALECTS)
        check(code == 0 and out == NEW_OUTPUT,
              "--dialek siulak runs the revision 2 program", (code, out, err))
        check(err == "", "--dialek siulak prints no fallback warning", repr(err))

        legacy_program = pathlib.Path(tmp) / "legacy.krc"
        legacy_program.write_text("guno f(x) { balik x }\nnyetak f(1)\n",
                                  encoding="utf-8")
        code, out, err = capture(main, ["--dialek", "siulak", str(legacy_program)],
                                 dialect_root=DIALECTS)
        check(code == 1,
              "the v0.5 word guno is not a revision 2 keyword", (code, out, err))


def test_missing_file_falls_back():
    with tempfile.TemporaryDirectory() as tmp:
        context = kerincilang.RunContext(dialect_root=tmp)
        vocab = resolve_dialect("siulak", context)
        check(vocab is kerincilang.LEGACY,
              "a missing siulak.json still resolves to LEGACY", vocab)


# ---- 7. gate --------------------------------------------------------------
def run_checker(*args):
    result = subprocess.run(
        [sys.executable, os.path.join(ROOT, "tools", "cek_dialek.py")] + list(args),
        cwd=ROOT, capture_output=True, text=True, encoding="utf-8")
    return result.returncode, result.stdout, result.stderr


def test_gate():
    summary = "siulak: tier 1 32/32, tier 2 104/104, tier 3 1/1"
    code, out, err = run_checker("--kode", "siulak")
    check(code == 0, "cek_dialek --kode siulak exits 0", (code, out, err))
    check(summary in out, "the summary reports complete tiers", repr(out))

    code, out, err = run_checker("--kode", "siulak", "--ketat")
    check(code == 0, "cek_dialek --kode siulak --ketat exits 0",
          (code, out, err))
    check(summary in out, "strict still reports complete tiers", repr(out))

    code, out, err = run_checker("--semua")
    check(code == 0, "cek_dialek --semua exits 0", (code, out, err))
    check("siulak:" in out, "--semua includes siulak", repr(out))


def main_test():
    test_file_and_load()
    test_completeness()
    test_review_state()
    test_word_mapping()
    test_message_mapping()
    test_legacy_default()
    test_selection()
    test_missing_file_falls_back()
    test_gate()
    print("\nFAILED:" if FAILED else "\nALL PASSED", len(FAILED) or "")
    return 1 if FAILED else 0


if __name__ == "__main__":
    sys.exit(main_test())
