# -*- mode: python ; coding: utf-8 -*-
"""PyInstaller one-file build of the KerinciLang launcher.

    python -m PyInstaller --clean --noconfirm KerinciLang.spec

The result is `dist/KerinciLang.exe` on Windows and `dist/KerinciLang`
elsewhere: the same menu as Mulai.bat with Python bundled, so the machine does
not need Python installed. `.github/workflows/standalone.yml` runs this on
Windows, macOS and Linux and attaches the files to the release named by the tag.
"""
from pathlib import Path

DATA = [
    ("core/__init__.py", "core"),
    ("core/ids.json", "core"),
    ("dialects/__init__.py", "dialects"),
    ("dialects/loader.py", "dialects"),
]
DATA += [(str(path), "dialects") for path in sorted(Path("dialects").glob("*.json"))]
DATA += [(str(path), "dialects") for path in sorted(Path("dialects").glob("*.md"))]
DATA += [(str(path), "assets/incung") for path in sorted(Path("assets/incung").glob("*"))
         if path.is_file()]
DATA += [(str(path), "assets/kerincilang/02-web") for path in
         sorted(Path("assets/kerincilang/02-web").glob("icon-512.png"))]

a = Analysis(
    ["launcher.py"],
    pathex=[],
    binaries=[],
    datas=DATA,
    hiddenimports=["core", "dialects.loader"],
    hookspath=[],
    hooksconfig={},
    runtime_hooks=[],
    excludes=[],
    noarchive=False,
)
pyz = PYZ(a.pure)

exe = EXE(
    pyz,
    a.scripts,
    a.binaries,
    a.datas,
    [],
    name="KerinciLang",
    debug=False,
    bootloader_ignore_signals=False,
    strip=False,
    upx=False,
    upx_exclude=[],
    runtime_tmpdir=None,
    console=True,
    disable_windowed_traceback=False,
    argv_emulation=False,
    target_arch=None,
    codesign_identity=None,
    entitlements_file=None,
)
