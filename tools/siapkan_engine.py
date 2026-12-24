"""Copy the engine files the in-browser runners load into DEST directories.

    python tools/siapkan_engine.py [DEST ...]

With no DEST, site/engine is staged. The Pages workflow runs this with both
site/engine and site/playground/engine, so the browser runtimes always match
the repository. Staged engine directories are generated, not committed.
"""
import pathlib
import shutil
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
FILES = (
    "kerincilang.py",
    "core/__init__.py",
    "core/ids.json",
    "dialects/__init__.py",
    "dialects/loader.py",
    "dialects/siulak.json",
    "dialects/siulak.md",
    "dialects/koto-payang.json",
    "dialects/koto-payang.md",
    "dialects/rawang.json",
    "dialects/rawang.md",
    "dialects/semurup.json",
    "dialects/semurup.md",
    "dialects/sungai-liuk.json",
    "dialects/sungai-liuk.md",
    "dialects/sungai-penuh.json",
    "dialects/sungai-penuh.md",
)


def stage(dest):
    dest = pathlib.Path(dest)
    if not dest.is_absolute():
        dest = pathlib.Path.cwd() / dest
    if dest.exists():
        shutil.rmtree(dest)
    for rel in FILES:
        source = ROOT / rel
        if not source.is_file():
            raise SystemExit("missing engine file: " + rel)
        target = dest / rel
        target.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(source, target)
    print("Staged %d engine files in %s" % (len(FILES), dest))


def main(argv=None):
    argv = list(sys.argv[1:] if argv is None else argv)
    destinations = argv or [ROOT / "site" / "engine"]
    for dest in destinations:
        stage(dest)


if __name__ == "__main__":
    main()
