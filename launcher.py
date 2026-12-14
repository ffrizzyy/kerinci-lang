"""Menu awal KerinciLang untuk pengguna yang tidak memakai terminal.

Double-click Mulai.bat (Windows), Mulai.command (macOS), or run the
standalone build. The menu can run a .krc program, open the REPL, open the
tutorial, or print the version. It works from a source checkout, next to
krc.pyz, and inside the PyInstaller build.

Non-interactive forms used by the tests:

    python3 launcher.py --versi
    python3 launcher.py --perintah 'nyetak 2 + 3'
    python3 launcher.py --jalankan halo.krc
"""
import os
import subprocess
import sys
import webbrowser
from pathlib import Path

HERE = Path(__file__).resolve().parent
REPO_URL = "https://github.com/ffrizzyy/kerinci-lang"
TUTORIAL_URL = REPO_URL + "/tree/main/tutorial/id"

BANNER = """\
============================================================
 KerinciLang {version}
 Belajar menulis program dengan kata-kata bahasa Kerinci
============================================================"""

MENU = """
Pilih salah satu:
  1. Jalankan program (.krc)
  2. Tulis perintah langsung (terminal interaktif)
  3. Buka tutorial
  4. Lihat versi
  0. Keluar
"""

USAGE = """\
KerinciLang.

  python3 launcher.py                 buka menu
  python3 launcher.py --versi         tampilkan versi
  python3 launcher.py --jalankan FILE jalankan satu program
  python3 launcher.py --perintah KODE jalankan satu perintah
"""


def _reconfigure():
    for stream in (sys.stdout, sys.stderr):
        try:
            stream.reconfigure(encoding="utf-8", errors="replace")
        except (AttributeError, ValueError):
            pass


def _frozen():
    return bool(getattr(sys, "frozen", False))


def engine_command(here=None):
    """The command that runs the interpreter, or None for the frozen build."""
    if _frozen():
        return None
    folder = Path(here) if here is not None else HERE
    for name in ("kerincilang.py", "krc.pyz"):
        path = folder / name
        if path.is_file():
            return [sys.executable, str(path)]
    return None


def _import_engine():
    try:
        import kerincilang
    except ImportError:
        return None
    return kerincilang


def version():
    command = engine_command()
    if command is None:
        module = _import_engine()
        return getattr(module, "__version__", "?")
    try:
        result = subprocess.run(command + ["--version"], capture_output=True,
                                text=True, timeout=30)
    except OSError:
        return "?"
    if result.returncode != 0:
        return "?"
    return result.stdout.strip().replace("KerinciLang", "", 1).strip() or "?"


def run_args(args):
    command = engine_command()
    if command is None:
        module = _import_engine()
        if module is None:
            print("Kesalahan: mesin KerinciLang tidak ditemukan.")
            return 2
        try:
            return module.main(list(args))
        except SystemExit as exc:
            return exc.code or 0
    try:
        return subprocess.call(command + list(args))
    except OSError as err:
        print("Kesalahan: tidak bisa menjalankan mesin KerinciLang:", err)
        return 2


def _programs():
    found = []
    for folder in (HERE, HERE / "examples"):
        if folder.is_dir():
            found.extend(sorted(folder.glob("*.krc")))
    return found


def _choose_program():
    programs = _programs()
    if not programs:
        answer = input("\nNama berkas .krc (contoh: halo.krc): ").strip()
        return _resolve(answer)
    print("\nProgram yang tersedia:")
    for number, path in enumerate(programs[:15], 1):
        print("  %d. %s" % (number, path.relative_to(HERE).as_posix()))
    print("  0. Kembali")
    answer = input("\nNomor atau nama berkas: ").strip()
    if answer in ("", "0"):
        return None
    if answer.isdigit():
        number = int(answer)
        if 1 <= number <= min(15, len(programs)):
            return programs[number - 1]
        print("Nomor tidak ada.")
        return None
    return _resolve(answer)


def _resolve(name):
    if not name:
        return None
    path = Path(name)
    if not path.is_absolute():
        path = HERE / name
    if not path.suffix:
        path = path.with_suffix(".krc")
    if path.is_file():
        return path
    print("Berkas tidak ditemukan: %s" % name)
    return None


def _open_path(path):
    try:
        if os.name == "nt":
            os.startfile(str(path))          # noqa: PPY007 - Windows only
        elif sys.platform == "darwin":
            subprocess.Popen(["open", str(path)])
        else:
            subprocess.Popen(["xdg-open", str(path)])
    except OSError:
        webbrowser.open(path.as_uri())


def _open_tutorial():
    for relative in ("tutorial/id/README.md", "tutorial/README.md"):
        path = HERE / relative
        if path.is_file():
            print("\nMembuka %s ..." % relative.replace("/", os.sep))
            _open_path(path)
            return
    print("\nMembuka tutorial di browser ...")
    webbrowser.open(TUTORIAL_URL)


def _pause(text="\nTekan Enter untuk kembali ke menu..."):
    try:
        input(text)
    except (EOFError, KeyboardInterrupt):
        raise SystemExit(0)


def menu():
    print(BANNER.format(version=version()))
    while True:
        print(MENU)
        try:
            choice = input("Pilihan: ").strip()
        except (EOFError, KeyboardInterrupt):
            print()
            return 0
        if choice in ("0", "keluar", "q"):
            return 0
        if choice == "1":
            path = _choose_program()
            if path is not None:
                print("\nMenjalankan %s ...\n" % path.relative_to(HERE).as_posix())
                run_args([str(path)])
        elif choice == "2":
            print("\nTulis perintah lalu tekan Enter. "
                  "Tekan Ctrl+D (Windows: Ctrl+Z lalu Enter) untuk kembali.")
            run_args([])
        elif choice == "3":
            _open_tutorial()
        elif choice == "4":
            print("\nKerinciLang %s" % version())
        else:
            print("\nPilihan tidak dikenal.")
        _pause()


def main(argv=None):
    argv = list(sys.argv[1:] if argv is None else argv)
    _reconfigure()
    if argv:
        first = argv[0]
        if first in ("--versi", "--version", "-V"):
            print("KerinciLang %s" % version())
            return 0
        if first in ("--bantuan", "--help", "-h"):
            print(USAGE)
            return 0
        if first in ("--perintah", "-c") and len(argv) >= 2:
            return run_args(["-c", argv[1]])
        if first in ("--jalankan", "--run") and len(argv) >= 2:
            return run_args([argv[1]])
        if len(argv) == 1:
            return run_args([argv[0]])          # drag and drop a .krc file
        print("Kesalahan: argumen tidak dikenal.", file=sys.stderr)
        return 2
    code = menu()
    _pause("\nTekan Enter untuk menutup jendela ini...")
    return code


if __name__ == "__main__":
    sys.exit(main())
