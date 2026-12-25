"""Tests for the non-terminal entry points: launcher.py, the double-click
wrappers, and the starter pack built by tools/buat_paket_mulai.py.

Run with: python3 tests/test_launcher.py

Everything here is offline and works on a clean checkout: the pack test builds
its own temporary krc.pyz, so it does not need `build.py` to have run.
"""
import os
import pathlib
import shutil
import subprocess
import sys
import tempfile
import zipfile
import zipapp

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
LAUNCHER = os.path.join(ROOT, "launcher.py")
PACKER = os.path.join(ROOT, "tools", "buat_paket_mulai.py")
VERSION = "0.7.0"

FAILED = []
TEMP = tempfile.TemporaryDirectory()
BASE = pathlib.Path(TEMP.name)


def check(ok, label, detail=""):
    print("PASS" if ok else "FAIL", label, "" if ok else "-> " + str(detail))
    if not ok:
        FAILED.append(label)


def clean_env(**extra):
    env = dict(os.environ)
    env.pop("PYTHONPATH", None)
    env.update(extra)
    return env


def run(cwd, *args, env=None, timeout=60):
    return subprocess.run([sys.executable] + list(args), cwd=str(cwd),
                          capture_output=True, text=True, encoding="utf-8",
                          errors="replace", env=env or clean_env(),
                          timeout=timeout)


def test_launcher_flags():
    result = run(ROOT, LAUNCHER, "--versi")
    check(result.returncode == 0 and result.stdout.strip() == "KerinciLang " + VERSION,
          "launcher --versi prints the version", (result.returncode, result.stdout, result.stderr))

    result = run(ROOT, LAUNCHER, "--version")
    check(result.returncode == 0 and result.stdout.strip() == "KerinciLang " + VERSION,
          "launcher --version is accepted too", (result.returncode, result.stdout))

    result = run(ROOT, LAUNCHER, "--perintah", "nyetak 2 + 3")
    check(result.returncode == 0 and result.stdout.strip() == "5",
          "launcher --perintah runs one line", (result.returncode, result.stdout, result.stderr))

    result = run(ROOT, LAUNCHER, "--jalankan", "examples/contoh.krc")
    check(result.returncode == 0 and result.stdout.splitlines()[:2] == ["Halo, Budi", "120"],
          "launcher --jalankan runs a bundled example",
          (result.returncode, result.stdout[:120], result.stderr))

    result = run(ROOT, LAUNCHER, "examples/contoh.krc")
    check(result.returncode == 0 and result.stdout.startswith("Halo, Budi"),
          "a single path argument runs that program", (result.returncode, result.stdout[:80]))

    result = run(ROOT, LAUNCHER, "--bantuan")
    check(result.returncode == 0 and "--jalankan" in result.stdout,
          "launcher --bantuan prints usage", (result.returncode, result.stdout))

    result = run(ROOT, LAUNCHER, "--tidak-ada")
    check(result.returncode == 2, "an unknown argument exits 2", result.returncode)

    result = subprocess.run(
        [sys.executable, LAUNCHER, "--perintah",
         "barang n = bilangan(tanyo())\nnyetak n + 1"],
        cwd=ROOT, input="41\n", capture_output=True, text=True,
        encoding="utf-8", errors="replace", env=clean_env(), timeout=60)
    check(result.returncode == 0 and result.stdout.strip() == "42",
          "the in-process engine reads input from stdin",
          (result.returncode, result.stdout, result.stderr))


def test_launcher_module():
    sys.path.insert(0, ROOT)
    import launcher

    check(isinstance(launcher.gui_available(), bool),
          "gui_available() answers with a bool")
    code = launcher._with_dialect('nyetak "x"\n', "koto-payang")
    check(code == '# dialek: koto-payang\nnyetak "x"\n',
          "_with_dialect prepends the chosen header", repr(code))
    code = launcher._with_dialect('# dialek: rawang\nnyitek "x"\n', "siulak")
    check(code.startswith("# dialek: siulak\n") and "rawang" not in code,
          "_with_dialect replaces an existing header", repr(code))
    code = launcher._with_dialect('# dialek: rawang\nnyitek "x"\n', "Ikuti header")
    check(code == '# dialek: rawang\nnyitek "x"\n',
          "_with_dialect leaves the code alone unless a dialect was chosen", repr(code))


def test_launcher_assets():
    sys.path.insert(0, ROOT)
    import launcher

    check(launcher.BRAND_GLYPH == "\ue02d",
          "the watermark glyph is the Incung nya glyph", repr(launcher.BRAND_GLYPH))
    font = launcher._asset(launcher.FONT_RELATIVE)
    check(font.is_file() and font.stat().st_size > 10000,
          "the bundled Incung font is found", str(font))
    expected = pathlib.Path(ROOT, "assets", "incung", "Incung-Regular.ttf")
    check(font.resolve() == expected.resolve() and font.read_bytes() == expected.read_bytes(),
          "the Incung font is the repository copy")
    licence = launcher._asset("assets/incung/OFL.txt")
    check(licence.is_file() and "SIL Open Font License" in licence.read_text(encoding="utf-8"),
          "the Incung font ships with its OFL licence", str(licence))
    icon = launcher._asset(launcher.ICON_RELATIVE)
    check(icon.is_file() and icon.read_bytes()[:8] == b"\x89PNG\r\n\x1a\n",
          "the launcher icon is a bundled PNG", str(icon))
    expected_icon = pathlib.Path(ROOT, "assets", "kerincilang", "02-web",
                                 "icon-512.png")
    check(icon.resolve() == expected_icon.resolve() and
          icon.read_bytes() == expected_icon.read_bytes(),
          "the launcher icon uses the KerinciLang app icon", str(icon))
    check(launcher.LIGHT["accent"] == "#2F45E0" and
          launcher.DARK["accent"] == "#7686FF",
          "the launcher palette uses the KerinciLang blue accent")
    check(isinstance(launcher._load_incung_font(), bool),
          "_load_incung_font reports a bool")

    fake = BASE / "meipass"
    marker = fake / "assets" / "incung" / "marker.txt"
    marker.parent.mkdir(parents=True, exist_ok=True)
    marker.write_text("ok", encoding="utf-8")
    old = getattr(sys, "_MEIPASS", None)
    sys._MEIPASS = str(fake)
    try:
        found = launcher._asset("assets/incung/marker.txt")
        check(found.resolve() == marker.resolve(),
              "_asset falls back to sys._MEIPASS for frozen builds", str(found))
    finally:
        if old is None:
            del sys._MEIPASS
        else:
            sys._MEIPASS = old


def test_launcher_menu():
    result = subprocess.run([sys.executable, LAUNCHER], cwd=ROOT, input="0\n\n",
                            capture_output=True, text=True, encoding="utf-8",
                            errors="replace", env=clean_env(), timeout=60)
    check(result.returncode == 0 and "Pilih salah satu" in result.stdout
          and "KerinciLang " + VERSION in result.stdout,
          "piped input falls back to the text menu and 0 leaves",
          (result.returncode, result.stdout[-200:], result.stderr))

    result = subprocess.run([sys.executable, LAUNCHER, "--terminal"], cwd=ROOT,
                            input="0\n\n", capture_output=True, text=True,
                            encoding="utf-8", errors="replace",
                            env=clean_env(), timeout=60)
    check(result.returncode == 0 and "Pilih salah satu" in result.stdout,
          "--terminal forces the text menu",
          (result.returncode, result.stdout[-200:], result.stderr))


def build_krc(destination):
    def ignore(folder, names):
        return [name for name in names
                if name == "__pycache__" or name.endswith(".pyc")]

    with tempfile.TemporaryDirectory() as tmp:
        tmp = pathlib.Path(tmp)
        shutil.copy(os.path.join(ROOT, "kerincilang.py"), tmp / "kerincilang.py")
        shutil.copytree(os.path.join(ROOT, "core"), tmp / "core", ignore=ignore)
        shutil.copytree(os.path.join(ROOT, "dialects"), tmp / "dialects", ignore=ignore)
        (tmp / "__main__.py").write_text(
            "import sys\nfrom kerincilang import main\nsys.exit(main())\n",
            encoding="utf-8")
        zipapp.create_archive(tmp, destination, interpreter="/usr/bin/env python3")
    return destination


def build_pack():
    krc = build_krc(BASE / "krc.pyz")
    pack = BASE / "kerinci-mulai.zip"
    result = run(ROOT, PACKER, "--krc", str(krc), "--keluar", str(pack))
    check(result.returncode == 0 and pack.is_file(),
          "the packer builds the starter zip", (result.returncode, result.stdout, result.stderr))
    return pack


def test_pack_contents(pack):
    with zipfile.ZipFile(pack) as archive:
        names = archive.namelist()
        required = ("krc.pyz", "launcher.py", "Mulai.bat", "Mulai.command",
                    "mulai.sh", "BACA-SAYA.txt", "halo.krc",
                    "assets/incung/Incung-Regular.ttf", "assets/incung/OFL.txt",
                    "assets/incung/icon.png",
                    "assets/kerincilang/02-web/icon-512.png",
                    "examples/contoh.krc", "examples/perkakas.krc",
                    "tutorial/README.md", "tutorial/01-hello-world.md",
                    "tutorial/id/README.md", "tutorial/id/01-halo-dunia.md")
        for name in required:
            check(name in names, "pack contains %s" % name)
        check(not any(name.startswith("tutorial/en/") for name in names),
              "pack leaves out the generated English dialect trees")
        check(not any(name.startswith("tutorial/id/siulak/") or
                      name.startswith("tutorial/id/rawang/") or
                      name.startswith("tutorial/id/koto-payang/") for name in names),
              "pack leaves out the generated Indonesian dialect trees")
        check(not any(name.endswith(".csv") for name in names),
              "pack contains no worksheet CSVs")
        check(not any("__pycache__" in name or name.endswith(".pyc") for name in names),
              "pack contains no bytecode")
        halo = archive.read("halo.krc").decode("utf-8")
        check('nyetak "Halo, dunia"' in halo, "pack halo.krc prints the greeting", halo)
        launch = archive.read("launcher.py")
        check(launch == pathlib.Path(LAUNCHER).read_bytes(),
              "pack launcher.py matches the repository copy")
        for name in ("Mulai.command", "mulai.sh"):
            mode = archive.getinfo(name).external_attr >> 16
            check(mode & 0o111, "%s is marked executable in the zip" % name, oct(mode))


def test_pack_runs(pack):
    folder = BASE / "extracted"
    folder.mkdir()
    with zipfile.ZipFile(pack) as archive:
        archive.extractall(folder)
    for name in ("Mulai.command", "mulai.sh"):
        try:
            os.chmod(folder / name, 0o755)
        except OSError:
            pass

    result = run(folder, "launcher.py", "--versi")
    check(result.returncode == 0 and result.stdout.strip() == "KerinciLang " + VERSION,
          "the extracted pack runs launcher --versi without a checkout",
          (result.returncode, result.stdout, result.stderr))

    result = run(folder, "launcher.py", "--jalankan", "halo.krc")
    check(result.returncode == 0 and result.stdout.strip() == "Halo, dunia",
          "the extracted pack runs halo.krc", (result.returncode, result.stdout, result.stderr))

    result = run(folder, "krc.pyz", "--version")
    check(result.returncode == 0 and VERSION in result.stdout,
          "the packed krc.pyz answers --version", (result.returncode, result.stdout))

    result = run(folder, "launcher.py", "--perintah", "nyetak 6 * 7")
    check(result.returncode == 0 and result.stdout.strip() == "42",
          "the packed launcher runs a one-line program",
          (result.returncode, result.stdout, result.stderr))

    if os.name == "nt":
        result = subprocess.run(["cmd", "/c", "Mulai.bat", "--versi"],
                                cwd=str(folder), capture_output=True, text=True,
                                encoding="utf-8", errors="replace",
                                env=clean_env(), timeout=60)
        check(result.returncode == 0 and result.stdout.strip() == "KerinciLang " + VERSION,
              "Mulai.bat forwards arguments to launcher.py",
              (result.returncode, result.stdout, result.stderr))
    else:
        result = subprocess.run(["sh", "mulai.sh", "--versi"], cwd=str(folder),
                                capture_output=True, text=True, encoding="utf-8",
                                errors="replace", env=clean_env(), timeout=60)
        check(result.returncode == 0 and result.stdout.strip() == "KerinciLang " + VERSION,
              "mulai.sh forwards arguments to launcher.py",
              (result.returncode, result.stdout, result.stderr))


def test_wrapper_sources():
    bat = pathlib.Path(ROOT, "Mulai.bat").read_text(encoding="utf-8")
    for needle in ("chcp 65001", "launcher.py", "python.org", "pause", "%~dp0",
                   "pythonw", "pyw", "tkinter"):
        check(needle in bat, "Mulai.bat contains %s" % needle)
    for name in ("Mulai.command", "mulai.sh"):
        text = pathlib.Path(ROOT, name).read_text(encoding="utf-8")
        check(text.startswith("#!/bin/sh"), "%s has a sh shebang" % name)
        check("launcher.py" in text, "%s runs launcher.py" % name)
        check("version_info" in text, "%s checks the Python version" % name)


def main():
    test_launcher_flags()
    test_launcher_module()
    test_launcher_assets()
    test_launcher_menu()
    test_wrapper_sources()
    pack = build_pack()
    if pack.is_file():
        test_pack_contents(pack)
        test_pack_runs(pack)

    print()
    if FAILED:
        print("%d FAILED: %s" % (len(FAILED), ", ".join(FAILED)))
        return 1
    print("all launcher tests passed")
    return 0


if __name__ == "__main__":
    try:
        sys.exit(main())
    finally:
        try:
            TEMP.cleanup()
        except OSError:
            # Windows may still hold a handle in the temporary folder.
            shutil.rmtree(TEMP.name, ignore_errors=True)
