"""Writes site/examples.js and refreshes the static example blocks in
site/index.html from the real repository examples and dialect files.

    python3 tools/buat_data_situs.py

Every shown output is produced by running the interpreter in a temporary
directory. The Koto Payang and Rawang versions come from `kerincilang.py
terjemah`; nothing is typed by hand. `tests/test_website.py` checks the result.
"""
import html
import hashlib
import json
import os
import pathlib
import re
import subprocess
import sys
import tempfile

from siapkan_engine import FILES as ENGINE_FILES

ROOT = pathlib.Path(__file__).resolve().parent.parent
SITE = ROOT / "site"
DIALECTS = ("siulak", "koto-payang", "rawang")
EXAMPLES = (
    ("contoh", "contoh.krc", "Basics", "Dasar"),
    ("contoh-daftar", "contoh-daftar.krc", "Lists", "Daftar"),
    ("contoh-peta", "contoh-peta.krc", "Maps", "Peta"),
    ("contoh-teks", "contoh-teks.krc", "Text", "Teks"),
)
TONES = {"siulak": "gold", "koto-payang": "nila", "rawang": "moss"}
HERO_CODE = """\
# dialek: siulak
barang buah = ["pisang", "apel", "jeruk"]
untuk b alem buah {
    nyetak "Halo, " + b
}
"""


def _env():
    env = dict(os.environ)
    env["PYTHONUTF8"] = "1"
    env["PYTHONIOENCODING"] = "utf-8"
    return env


def _run_python(*args, cwd=None):
    return subprocess.run(
        [sys.executable] + [str(a) for a in args], cwd=str(cwd or ROOT),
        capture_output=True, text=True, encoding="utf-8", errors="replace",
        env=_env(), timeout=60)


def _version():
    text = (ROOT / "kerincilang.py").read_text(encoding="utf-8")
    match = re.search(r'^__version__\s*=\s*"([^"]+)"', text, re.M)
    if not match:
        raise SystemExit("__version__ not found in kerincilang.py")
    return match.group(1)


def _engine_digest():
    digest = hashlib.sha256()
    for rel in ENGINE_FILES:
        digest.update(rel.encode("utf-8") + b"\0")
        digest.update((ROOT / rel).read_bytes().replace(b"\r\n", b"\n"))
    return digest.hexdigest()[:16]


def _translate(source_path, target):
    result = _run_python(ROOT / "kerincilang.py", "terjemah", source_path,
                         "--ke", target)
    if result.returncode != 0:
        raise SystemExit("terjemah %s -> %s failed:\n%s" % (
            source_path.name, target, result.stderr.strip()))
    code = result.stdout
    header = "# dialek: %s" % target
    if code.splitlines()[0].strip() != header:
        raise SystemExit("terjemah did not write %s for %s" % (header, source_path.name))
    return code


def _execute(code, name):
    with tempfile.TemporaryDirectory() as tmp:
        tmp = pathlib.Path(tmp)
        path = tmp / name
        path.write_text(code, encoding="utf-8")
        result = _run_python(ROOT / "kerincilang.py", path, cwd=tmp)
        if result.returncode != 0 or result.stderr.strip():
            raise SystemExit("running %s failed (%s):\n%s\n%s" % (
                name, result.returncode, result.stdout, result.stderr))
        return result.stdout


def _example_variants(example_id, filename):
    source_path = ROOT / "examples" / filename
    siulak_code = source_path.read_text(encoding="utf-8")
    if siulak_code.splitlines()[0].strip() != "# dialek: siulak":
        raise SystemExit("%s must start with '# dialek: siulak'" % filename)
    variants = {}
    for target in DIALECTS:
        code = siulak_code if target == "siulak" else _translate(source_path, target)
        variants[target] = {
            "code": code,
            "output": _execute(code, "%s-%s.krc" % (example_id, target)),
        }
    return variants


def _dialect_data():
    result = {}
    for code in DIALECTS:
        raw = json.loads((ROOT / "dialects" / ("%s.json" % code)).read_text(encoding="utf-8"))
        words = raw["words"]
        keywords = sorted({word for wid, word in words.items()
                           if wid.split(".", 1)[0] in ("kw", "op", "mode")})
        builtins = sorted({word for wid, word in words.items()
                           if wid.split(".", 1)[0] in ("fn", "type")})
        result[code] = {
            "name": raw["name"],
            "status": raw["status"],
            "revision": raw["revision"],
            "reviewer": raw["reviewer"],
            "license": raw.get("license", ""),
            "notes": "dialects/%s.md" % code,
            "tone": TONES[code],
            "keywords": keywords,
            "builtins": builtins,
        }
    return result


def _write(path, text):
    # Path.write_text(newline=...) only exists on Python 3.10+.
    with open(path, "w", encoding="utf-8", newline="\n") as handle:
        handle.write(text)


def _update_html(data, snippets):
    path = SITE / "index.html"
    if not path.is_file():
        return
    text = path.read_text(encoding="utf-8")
    for key, value in snippets.items():
        start = "<!-- data:%s:start -->" % key
        end = "<!-- data:%s:end -->" % key
        pattern = re.compile(re.escape(start) + r".*?" + re.escape(end), re.S)
        if not pattern.search(text):
            raise SystemExit("missing marker for %s in site/index.html" % key)
        replacement = start + html.escape(value.rstrip("\n"), quote=False) + end
        text = pattern.sub(lambda _m: replacement, text, count=1)
    _write(path, text)


def main():
    version = _version()
    examples = []
    snippets = {}
    for example_id, filename, title_en, title_id in EXAMPLES:
        variants = _example_variants(example_id, filename)
        examples.append({
            "id": example_id,
            "file": filename,
            "source": "examples/" + filename,
            "title": {"en": title_en, "id": title_id},
            "dialects": variants,
        })
        snippets["%s:code" % example_id] = variants["siulak"]["code"]
        snippets["%s:output" % example_id] = variants["siulak"]["output"]

    hero_output = _execute(HERO_CODE, "hero.krc")
    snippets["hero:code"] = HERO_CODE
    snippets["hero:output"] = hero_output

    data = {
        "version": version,
        "engine": _engine_digest(),
        "hero": {"dialect": "siulak", "code": HERO_CODE, "output": hero_output},
        "dialects": _dialect_data(),
        "examples": examples,
    }
    js = ("// Generated by tools/buat_data_situs.py; do not edit by hand.\n"
          "window.KRC_EXAMPLES = "
          + json.dumps(data, ensure_ascii=False, indent=2)
          + ";\n")
    _write(SITE / "examples.js", js)
    _update_html(data, snippets)
    print("Wrote site/examples.js (%d bytes) and refreshed site/index.html"
          % len(js.encode("utf-8")))


if __name__ == "__main__":
    main()
