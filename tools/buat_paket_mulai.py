"""Builds the starter pack for people who do not use a terminal.

    dist/kerinci-mulai-<version>.zip

The pack holds the interpreter, the launcher, the double-click wrappers, a
first program, the examples, and the baseline tutorial in English and
Indonesian. `build.py` runs this as its last step; on its own it needs
dist/krc.pyz already built.

    python3 build.py
    python3 tools/buat_paket_mulai.py
    python3 tools/buat_paket_mulai.py --krc PATH --keluar PATH
"""
import argparse
import pathlib
import sys
import zipfile

ROOT = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))
import kerincilang  # noqa: E402

FIRST_PROGRAM = """\
# Program pertama: halo.krc
nyetak "Halo, dunia"
"""

SIMPLE_ITEMS = (
    "launcher.py",
    "Mulai.bat",
    "Mulai.command",
    "mulai.sh",
    "BACA-SAYA.txt",
)

ASSET_ITEMS = (
    "assets/incung/Incung-Regular.ttf",
    "assets/incung/OFL.txt",
    "assets/incung/icon.png",
    "assets/kerincilang/02-web/icon-512.png",
)

EXECUTABLE_ITEMS = ("Mulai.command", "mulai.sh")


def collect(root):
    """(pack name, source path) pairs, in archive order."""
    items = []
    for name in SIMPLE_ITEMS:
        items.append((name, root / name))
    for name in ASSET_ITEMS:
        items.append((name, root / name))
    items.append(("halo.krc", None))
    for example in sorted((root / "examples").glob("*.krc")):
        items.append((f"examples/{example.name}", example))
    for lesson in sorted((root / "tutorial").glob("*.md")):
        items.append((f"tutorial/{lesson.name}", lesson))
    for lesson in sorted((root / "tutorial" / "id").glob("*.md")):
        items.append((f"tutorial/id/{lesson.name}", lesson))
    return items


def write_member(archive, name, data, executable=False):
    info = zipfile.ZipInfo(name, date_time=(1980, 1, 1, 0, 0, 0))
    info.compress_type = zipfile.ZIP_DEFLATED
    info.external_attr = (0o755 if executable else 0o644) << 16
    archive.writestr(info, data)


def build(krc, output):
    if not krc.is_file():
        sys.exit(f"Missing {krc}. Run python3 build.py first.")
    missing = [name for name, source in collect(ROOT)
               if source is not None and not source.is_file()]
    if missing:
        sys.exit("Missing files for the pack: " + ", ".join(missing))

    output.parent.mkdir(parents=True, exist_ok=True)
    temporary = output.with_suffix(".tmp")
    with zipfile.ZipFile(temporary, "w", zipfile.ZIP_DEFLATED) as archive:
        write_member(archive, "krc.pyz", krc.read_bytes(), executable=True)
        for name, source in collect(ROOT):
            data = FIRST_PROGRAM.encode("utf-8") if source is None else source.read_bytes()
            write_member(archive, name, data, executable=name in EXECUTABLE_ITEMS)
    temporary.replace(output)

    with zipfile.ZipFile(output) as archive:
        count = len(archive.namelist())
    print(f"Pack: {output} ({count} files, {output.stat().st_size} bytes)")


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--krc", default=str(ROOT / "dist" / "krc.pyz"))
    parser.add_argument("--keluar",
                        default=str(ROOT / "dist" / f"kerinci-mulai-{kerincilang.__version__}.zip"))
    args = parser.parse_args(argv)
    build(pathlib.Path(args.krc), pathlib.Path(args.keluar))
    return 0


if __name__ == "__main__":
    sys.exit(main())
