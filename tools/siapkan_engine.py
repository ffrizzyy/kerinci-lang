"""Copy the engine files the in-browser runner loads into site/engine/.

    python tools/siapkan_engine.py [DEST]

The Pages workflow runs this after checkout, so the browser runtime always
matches the repository. site/engine/ is generated, not committed.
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
)


def main(argv=None):
    argv = list(sys.argv[1:] if argv is None else argv)
    dest = pathlib.Path(argv[0]) if argv else ROOT / "site" / "engine"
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


if __name__ == "__main__":
    main()
