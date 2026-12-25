"""Window and text menu for KerinciLang, for people who do not use a terminal.

Double-click Mulai.bat (Windows), Mulai.command (macOS), mulai.sh (Linux), or
run the standalone app. The window has an editor, a Run (F5) button, an output
pane, open/save, the examples, a dialect picker, and a Tutorial button. When
the window cannot open (no tkinter, no display, or piped input), the text menu
takes over. It works from a source checkout, next to krc.pyz, and inside the
PyInstaller build; the interpreter runs in this process, so starting a program
does not pay a second Python startup.

Non-interactive forms used by the tests:

    python3 launcher.py --versi
    python3 launcher.py --perintah 'nyetak 2 + 3'
    python3 launcher.py --jalankan halo.krc
    python3 launcher.py --terminal          # force the text menu
    python3 launcher.py --gui               # force the window
"""
import builtins
import io
import math
import os
import subprocess
import sys
import tempfile
import threading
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

  python3 launcher.py                 buka jendela (atau menu teks di terminal)
  python3 launcher.py --terminal      buka menu teks
  python3 launcher.py --gui           buka jendela
  python3 launcher.py --versi         tampilkan versi
  python3 launcher.py --jalankan FILE jalankan satu program
  python3 launcher.py --perintah KODE jalankan satu perintah
"""

SAMPLE = """\
# Tulis program di sini, lalu tekan F5 atau tombol "Jalankan".
nyetak "Halo, dunia"
"""

DIALECTS = ("siulak", "koto-payang", "rawang", "semurup", "sungai-liuk",
            "sungai-penuh")


def _with_dialect(code, dialect):
    """Prepend the chosen dialect header, replacing an existing header line."""
    if dialect not in DIALECTS:
        return code
    lines = code.splitlines()
    if lines and lines[0].strip().lower().startswith("# dialek:"):
        lines = lines[1:]
    return "# dialek: %s\n%s\n" % (dialect, "\n".join(lines))

_ENGINE = []


def _reconfigure():
    for stream in (sys.stdout, sys.stderr):
        if stream is None:
            continue
        try:
            stream.reconfigure(encoding="utf-8", errors="replace")
        except (AttributeError, ValueError):
            pass


def _frozen():
    return bool(getattr(sys, "frozen", False))


def _engine():
    """The imported interpreter, or None. Uses the same process."""
    if not _ENGINE:
        module = None
        try:
            import kerincilang
            module = kerincilang
        except ImportError:
            archive = HERE / "krc.pyz"
            if archive.is_file():
                sys.path.insert(0, str(archive))
                try:
                    import kerincilang
                    module = kerincilang
                except ImportError:
                    sys.path.remove(str(archive))
        _ENGINE.append(module)
    return _ENGINE[0]


def engine_command(here=None):
    """A command that runs the interpreter in a child process, if any."""
    if _frozen():
        return None
    folder = Path(here) if here is not None else HERE
    for name in ("kerincilang.py", "krc.pyz"):
        path = folder / name
        if path.is_file():
            return [sys.executable, str(path)]
    return None


def version():
    module = _engine()
    if module is not None:
        return getattr(module, "__version__", "?")
    command = engine_command()
    if command is None:
        return "?"
    try:
        result = subprocess.run(command + ["--version"], capture_output=True,
                                text=True, timeout=30)
    except OSError:
        return "?"
    if result.returncode != 0:
        return "?"
    return result.stdout.strip().replace("KerinciLang", "", 1).strip() or "?"


def run_args(args):
    module = _engine()
    if module is not None:
        try:
            code = module.main(list(args))
        except SystemExit as exc:
            code = exc.code if isinstance(exc.code, int) else (0 if exc.code is None else 1)
        except KeyboardInterrupt:
            print("\nDihentikan.", file=sys.stderr)
            return 130
        return code or 0
    command = engine_command()
    if command is None:
        print("Kesalahan: mesin KerinciLang tidak ditemukan.")
        return 2
    try:
        return subprocess.call(command + list(args))
    except OSError as err:
        print("Kesalahan: tidak bisa menjalankan mesin KerinciLang:", err)
        return 2


def _programs():
    found = []
    for folder in (HERE, HERE / "examples"):
        if folder.is_dir():
            for path in sorted(folder.glob("*.krc")):
                if path not in found:
                    found.append(path)
    return found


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


def gui_available():
    try:
        import tkinter  # noqa: F401
    except Exception:
        return False
    return True


def _hide_console():
    """Hide the console window when the app was started by double-click."""
    if os.name != "nt":
        return
    try:
        import ctypes
        kernel32 = ctypes.windll.kernel32
        handle = kernel32.GetConsoleWindow()
        if not handle:
            return
        if kernel32.GetConsoleProcessList((ctypes.c_uint * 4)(), 4) <= 1:
            ctypes.windll.user32.ShowWindow(handle, 0)
    except Exception:
        pass


def _mono_font():
    if os.name == "nt":
        return ("Consolas", 12)
    if sys.platform == "darwin":
        return ("Menlo", 12)
    return ("DejaVu Sans Mono", 12)


BRAND_GLYPH = "\ue02d"          # Incung syllable "nya", used as a watermark motif
FONT_RELATIVE = "assets/incung/Incung-Regular.ttf"
ICON_RELATIVE = "assets/kerincilang/02-web/icon-512.png"

LIGHT = {
    "name": "light",
    "paper": "#F7F1E1",
    "card": "#FFFDF4",
    "field": "#FBF7EC",
    "ink": "#211E15",
    "muted": "#6D6553",
    "line": "#DED3B8",
    "accent": "#2F45E0",
    "accent_fg": "#FFFFFF",
    "accent_hover": "#2336C4",
    "gold": "#F3B32B",
    "coral": "#F0563A",
    "nila": "#2F45E0",
    "moss": "#3D6B4E",
    "err": "#B3261E",
    "shadow_editor": "#2F45E0",
    "shadow_output": "#C9CFF3",
    "watermark": "#E7DDC4",
    "sel_bg": "#2F45E0",
    "sel_fg": "#FFFFFF",
    "btn_hover": "#F3EAD5",
    "btn_press": "#E9DEC4",
    "pill_bg": "#EFE6D0",
    "menu_bg": "#FFFDF4",
    "menu_active": "#2F45E0",
    "status_ok_bg": "#E3EFE2",
    "status_ok_fg": "#2E5A3C",
    "status_run_bg": "#FBEDCB",
    "status_run_fg": "#7A5A10",
    "status_err_bg": "#F9DDD5",
    "status_err_fg": "#9B2F1B",
    "status_neutral_bg": "#EFE6D0",
    "status_neutral_fg": "#6D6553",
}

DARK = {
    "name": "dark",
    "paper": "#0F1209",
    "card": "#191D11",
    "field": "#13160D",
    "ink": "#F2ECD8",
    "muted": "#A69E86",
    "line": "#2C3220",
    "accent": "#7686FF",
    "accent_fg": "#10142B",
    "accent_hover": "#91A0FF",
    "gold": "#F2C14E",
    "coral": "#FF8161",
    "nila": "#7686FF",
    "moss": "#8FBE9C",
    "err": "#FF8F76",
    "shadow_editor": "#2A327A",
    "shadow_output": "#333C74",
    "watermark": "#2F3522",
    "sel_bg": "#7686FF",
    "sel_fg": "#10142B",
    "btn_hover": "#232819",
    "btn_press": "#2C3220",
    "pill_bg": "#232819",
    "menu_bg": "#191D11",
    "menu_active": "#7686FF",
    "status_ok_bg": "#1F3324",
    "status_ok_fg": "#9CC9A8",
    "status_run_bg": "#3A3013",
    "status_run_fg": "#F2C14E",
    "status_err_bg": "#3D1F17",
    "status_err_fg": "#FF9B84",
    "status_neutral_bg": "#232819",
    "status_neutral_fg": "#A69E86",
}


def _asset(relative):
    bases = [HERE]
    meipass = getattr(sys, "_MEIPASS", None)
    if meipass:
        bases.append(Path(meipass))
    for base in bases:
        candidate = Path(base) / relative
        if candidate.is_file():
            return candidate
    return HERE / relative


_INCUNG = []


def _load_incung_font():
    """Register the bundled OFL Incung font for this process, best effort."""
    if _INCUNG:
        return _INCUNG[0]
    ok = False
    path = _asset(FONT_RELATIVE)
    if path.is_file():
        try:
            if os.name == "nt":
                import ctypes
                ok = bool(ctypes.windll.gdi32.AddFontResourceExW(str(path), 0x10, 0))
            elif sys.platform == "darwin":
                import ctypes
                cf = ctypes.cdll.LoadLibrary(
                    "/System/Library/Frameworks/CoreFoundation.framework/CoreFoundation")
                ct = ctypes.cdll.LoadLibrary(
                    "/System/Library/Frameworks/CoreText.framework/CoreText")
                cf.CFURLCreateFromFileSystemRepresentation.restype = ctypes.c_void_p
                cf.CFURLCreateFromFileSystemRepresentation.argtypes = [
                    ctypes.c_void_p, ctypes.c_char_p, ctypes.c_long, ctypes.c_bool]
                cf.CFRelease.argtypes = [ctypes.c_void_p]
                data = str(path).encode("utf-8")
                url = cf.CFURLCreateFromFileSystemRepresentation(None, data, len(data), False)
                if url:
                    ct.CTFontManagerRegisterFontsForURL.restype = ctypes.c_bool
                    ct.CTFontManagerRegisterFontsForURL.argtypes = [
                        ctypes.c_void_p, ctypes.c_uint, ctypes.c_void_p]
                    ok = bool(ct.CTFontManagerRegisterFontsForURL(
                        ctypes.c_void_p(url), 1, None))
                    cf.CFRelease(ctypes.c_void_p(url))
            else:
                import ctypes
                fc = None
                for library in ("libfontconfig.so.1", "libfontconfig.so"):
                    try:
                        fc = ctypes.cdll.LoadLibrary(library)
                        break
                    except OSError:
                        continue
                if fc is not None:
                    fc.FcConfigGetCurrent.restype = ctypes.c_void_p
                    fc.FcConfigAppFontAddFile.restype = ctypes.c_int
                    fc.FcConfigAppFontAddFile.argtypes = [ctypes.c_void_p, ctypes.c_char_p]
                    ok = bool(fc.FcConfigAppFontAddFile(
                        fc.FcConfigGetCurrent(), str(path).encode("utf-8")))
        except Exception:
            ok = False
    _INCUNG.append(ok)
    return ok


def _mix(color_a, color_b, amount):
    a = [int(color_a[i:i + 2], 16) for i in (1, 3, 5)]
    b = [int(color_b[i:i + 2], 16) for i in (1, 3, 5)]
    return "#%02X%02X%02X" % tuple(
        int(round(x + (y - x) * amount)) for x, y in zip(a, b))


def _rounded_points(x1, y1, x2, y2, radius, steps=5):
    radius = max(0.0, min(radius, (x2 - x1) / 2.0, (y2 - y1) / 2.0))
    points = []
    for cx, cy, start in ((x2 - radius, y1 + radius, -90),
                          (x2 - radius, y2 - radius, 0),
                          (x1 + radius, y2 - radius, 90),
                          (x1 + radius, y1 + radius, 180)):
        for step in range(steps + 1):
            angle = math.radians(start + 90.0 * step / steps)
            points.extend((cx + radius * math.cos(angle),
                           cy + radius * math.sin(angle)))
    return points


class _Button:
    """Rounded ink-bordered button drawn on a Canvas."""

    def __init__(self, parent, app, text, command=None, kind="secondary",
                 surface="paper", padx=15, height=38, font=None, bold=None,
                 register=True):
        import tkinter as tk
        from tkinter import font as tkfont
        self.app = app
        self.command = command
        self.kind = kind
        self.surface = surface
        self.text = text
        self.enabled = True
        self._hover = False
        self._pressed = False
        self._focused = False
        if bold is None:
            bold = kind == "primary"
        self._font = tkfont.Font(font=font or app.font_ui,
                                 weight="bold" if bold else "normal")
        pad = app.px(padx)
        self._pad = pad
        self._width = self._font.measure(text) + 2 * pad
        self._height = max(app.px(height),
                           self._font.metrics("linespace") + app.px(14))
        self.canvas = tk.Canvas(parent, width=self._width, height=self._height,
                                highlightthickness=0, bd=0, bg=app.p[surface],
                                takefocus=1, cursor="hand2")
        self.canvas.bind("<Enter>", lambda e: self._state(hover=True))
        self.canvas.bind("<Leave>", lambda e: self._state(hover=False, pressed=False))
        self.canvas.bind("<ButtonPress-1>", self._press)
        self.canvas.bind("<ButtonRelease-1>", self._release)
        self.canvas.bind("<FocusIn>", lambda e: self._state(focused=True))
        self.canvas.bind("<FocusOut>", lambda e: self._state(focused=False))
        self.canvas.bind("<Return>", self._activate)
        self.canvas.bind("<space>", self._activate)
        if register:
            app._themed_widgets.append(self)
        self._draw()

    def __getattr__(self, name):
        return getattr(self.canvas, name)

    def _palette(self):
        p = self.app.p
        if self.kind == "primary":
            if not self.enabled:
                return (_mix(p["accent"], p["card"], 0.58),
                        _mix(p["ink"], p["card"], 0.15),
                        _mix(p["ink"], p["card"], 0.5), 2)
            fill = p["accent_hover"] if (self._hover or self._pressed) else p["accent"]
            return fill, p["accent_fg"], p["ink"], 2
        if self.kind == "link":
            if not self.enabled:
                return "", _mix(p["muted"], p["card"], 0.5), "", 0
            fg = p["accent"] if (self._hover or self._pressed or self._focused) else p["muted"]
            return "", fg, "", 0
        if not self.enabled:
            return p["card"], _mix(p["muted"], p["card"], 0.25), p["line"], 2
        fill = p["btn_press"] if self._pressed else (p["btn_hover"] if self._hover else p["card"])
        outline = p["accent"] if self._focused else (p["ink"] if self._hover else p["line"])
        return fill, p["ink"], outline, 2

    def _draw(self):
        c = self.canvas
        c.delete("all")
        fill, fg, outline, width = self._palette()
        w, h = self._width, self._height
        if self.kind == "link":
            c.create_text(w / 2.0, h / 2.0, text=self.text, fill=fg,
                          font=self._font, anchor="center")
            return
        c.create_polygon(_rounded_points(1, 1, w - 1, h - 1, self.app.px(10)),
                         fill=fill, outline=outline, width=width)
        c.create_text(w / 2.0, h / 2.0, text=self.text, fill=fg,
                      font=self._font, anchor="center")

    def _state(self, **changes):
        for key, value in changes.items():
            setattr(self, "_" + key, value)
        self._draw()

    def _press(self, _event=None):
        if not self.enabled:
            return "break"
        self._pressed = True
        self.canvas.focus_set()
        self._draw()
        return "break"

    def _release(self, event=None):
        if not self.enabled or not self._pressed:
            return "break"
        self._pressed = False
        inside = True
        if event is not None:
            inside = 0 <= event.x <= self._width and 0 <= event.y <= self._height
        self._draw()
        if inside and self.command is not None:
            self.command()
        return "break"

    def _activate(self, _event=None):
        if self.enabled and self.command is not None:
            self.command()
        return "break"

    def set_enabled(self, flag):
        self.enabled = bool(flag)
        self.canvas.configure(cursor="hand2" if self.enabled else "")
        self._draw()

    def set_text(self, text):
        if text == self.text:
            return
        self.text = text
        self._width = self._font.measure(text) + 2 * self._pad
        self.canvas.configure(width=self._width)
        self._draw()

    def apply(self):
        self.canvas.configure(bg=self.app.p[self.surface])
        self._draw()


class _Pill:
    """Small rounded status/filename label drawn on a Canvas."""

    def __init__(self, parent, app, text="", surface="card", tone="neutral",
                 register=True):
        import tkinter as tk
        self.app = app
        self.surface = surface
        self.tone = tone
        self.text = text
        self._font = app.font_small_bold
        self._padx = app.px(9)
        self._height = max(app.px(24), self._font.metrics("linespace") + app.px(6))
        self._width = self._font.measure(text) + 2 * self._padx
        self.canvas = tk.Canvas(parent, width=self._width, height=self._height,
                                highlightthickness=0, bd=0, bg=app.p[surface])
        if register:
            app._themed_widgets.append(self)
        self._draw()

    def __getattr__(self, name):
        return getattr(self.canvas, name)

    def set(self, text, tone=None):
        if tone is not None:
            self.tone = tone
        self.text = text
        self._width = self._font.measure(text) + 2 * self._padx
        self.canvas.configure(width=self._width)
        self._draw()

    def _draw(self):
        p = self.app.p
        c = self.canvas
        c.delete("all")
        bg = p["status_%s_bg" % self.tone]
        fg = p["status_%s_fg" % self.tone]
        radius = (self._height - 2) / 2.0
        c.create_polygon(_rounded_points(1, 1, self._width - 1, self._height - 1, radius),
                         fill=bg, outline=bg, width=1)
        c.create_text(self._width / 2.0, self._height / 2.0, text=self.text,
                      fill=fg, font=self._font, anchor="center")

    def apply(self):
        self.canvas.configure(bg=self.app.p[self.surface])
        self._draw()


class _Select:
    """Pill-shaped dialect picker with a styled dropdown menu."""

    VALUES = ("Ikuti header",) + DIALECTS
    LABELS = {"Ikuti header": "Ikuti header", "siulak": "Siulak",
              "koto-payang": "Koto Payang", "rawang": "Rawang",
              "semurup": "Semurup", "sungai-liuk": "Sungai Liuk",
              "sungai-penuh": "Sungai Penuh"}

    def __init__(self, parent, app, value="Ikuti header", surface="paper",
                 register=True):
        import tkinter as tk
        self.app = app
        self.surface = surface
        self.value = value
        self._hover = False
        self._focused = False
        self._padx = app.px(14)
        self._height = max(app.px(38), app.font_ui.metrics("linespace") + app.px(16))
        self._menu = None
        self.canvas = tk.Canvas(parent, width=self._size(), height=self._height,
                                highlightthickness=0, bd=0, bg=app.p[surface],
                                takefocus=1, cursor="hand2")
        self.canvas.bind("<Button-1>", self._popup)
        self.canvas.bind("<Enter>", lambda e: self._hovering(True))
        self.canvas.bind("<Leave>", lambda e: self._hovering(False))
        self.canvas.bind("<FocusIn>", lambda e: self._hovering(True))
        self.canvas.bind("<FocusOut>", lambda e: self._hovering(False))
        self.canvas.bind("<Return>", self._popup)
        self.canvas.bind("<space>", self._popup)
        if register:
            app._themed_widgets.append(self)
        self._draw()

    def __getattr__(self, name):
        return getattr(self.canvas, name)

    def get(self):
        return self.value

    def set(self, value):
        self.value = value
        self._draw()

    def _text(self):
        return "Dialek: %s" % self.LABELS.get(self.value, self.value)

    def _size(self):
        return self.app.font_ui.measure(self._text()) + 2 * self._padx + self.app.px(12)

    def _draw(self):
        p = self.app.p
        c = self.canvas
        width = self._size()
        c.configure(width=width)
        c.delete("all")
        fill = p["btn_hover"] if self._hover else p["card"]
        if self._focused and not self._hover:
            outline = p["accent"]
        else:
            outline = p["ink"] if self._hover else p["line"]
        c.create_polygon(_rounded_points(1, 1, width - 1, self._height - 1,
                                         (self._height - 2) / 2.0),
                         fill=fill, outline=outline, width=2)
        c.create_text(self._padx, self._height / 2.0, text=self._text(), anchor="w",
                      font=self.app.font_ui, fill=p["ink"])
        tx = width - self._padx + self.app.px(2)
        ty = self._height / 2.0 - self.app.px(1)
        d = self.app.px(4)
        c.create_polygon(tx - d, ty - self.app.px(2), tx + d, ty - self.app.px(2),
                         tx, ty + self.app.px(3), fill=p["muted"], outline="")

    def _hovering(self, flag):
        self._hover = flag
        self._draw()

    def _popup(self, _event=None):
        items = [(self.LABELS[value], lambda picked=value: self.set(picked))
                 for value in self.VALUES]
        items.insert(1, None)
        self._menu = _PopupMenu(self.app, self.canvas, items,
                                font=self.app.font_ui, min_width=self._size(),
                                selected=self.LABELS.get(self.value, self.value))
        return "break"

    def apply(self):
        self.canvas.configure(bg=self.app.p[self.surface])
        self._draw()


class _InputDialog:
    """In-window prompt used by the tanyo()/input builtin."""

    def __init__(self, app, parent, prompt):
        import tkinter as tk
        p = app.p
        self.app = app
        self.result = None
        self.top = tk.Toplevel(parent)
        self.top.title("KerinciLang")
        self.top.configure(bg=p["paper"])
        self.top.resizable(False, False)
        self.top.transient(parent)
        wrap = app.px(20)
        shadow = tk.Frame(self.top, bg=p["accent"])
        shadow.pack(padx=wrap, pady=wrap)
        card = tk.Frame(shadow, bg=p["card"], highlightbackground=p["ink"],
                        highlightthickness=2)
        card.pack(padx=(0, app.px(5)), pady=(0, app.px(5)))
        text = str(prompt) if prompt else "Ketik jawaban lalu tekan Enter:"
        tk.Label(card, text=text, font=app.font_ui, bg=p["card"], fg=p["ink"],
                 anchor="w", justify="left", wraplength=app.px(360)).pack(
                     fill="x", padx=app.px(16), pady=(app.px(14), app.px(8)))
        self.entry = tk.Entry(card, font=app.font_mono, bg=p["field"], fg=p["ink"],
                              insertbackground=p["accent"], relief="flat",
                              highlightthickness=2, highlightbackground=p["line"],
                              highlightcolor=p["accent"], width=36)
        self.entry.pack(fill="x", padx=app.px(16), pady=(0, app.px(12)),
                        ipady=app.px(5))
        row = tk.Frame(card, bg=p["card"])
        row.pack(fill="x", padx=app.px(16), pady=(0, app.px(14)))
        _Button(row, app, "Kirim", self.ok, kind="primary", surface="card",
                register=False).pack(side="right")
        _Button(row, app, "Batal", self.cancel, kind="secondary", surface="card",
                register=False).pack(side="right", padx=(0, app.px(8)))
        self.top.bind("<Return>", lambda e: self.ok())
        self.top.bind("<Escape>", lambda e: self.cancel())
        self.top.protocol("WM_DELETE_WINDOW", self.cancel)
        self.top.update_idletasks()
        x = parent.winfo_rootx() + max(
            0, (parent.winfo_width() - self.top.winfo_reqwidth()) // 2)
        y = parent.winfo_rooty() + max(
            0, (parent.winfo_height() - self.top.winfo_reqheight()) // 2)
        self.top.geometry("+%d+%d" % (x, y))
        try:
            self.top.grab_set()
        except Exception:
            pass
        self.entry.focus_set()

    def ok(self):
        self.result = self.entry.get()
        self.top.destroy()

    def cancel(self):
        self.result = None
        self.top.destroy()


class _PopupMenu:
    """Dropdown panel drawn with the window palette (native menus ignore it)."""

    def __init__(self, app, anchor, items, font=None, min_width=0, selected=None):
        import tkinter as tk
        self.app = app
        self.closed = False
        p = app.p
        px = app.px
        row_font = font or app.font_ui
        self.top = tk.Toplevel(anchor.winfo_toplevel())
        self.top.overrideredirect(True)
        self.top.configure(bg=p["ink"])
        self.top.withdraw()
        inner = tk.Frame(self.top, bg=p["menu_bg"])
        inner.pack(padx=px(2), pady=px(2), fill="both", expand=True)
        self._rows = []
        labels = [entry[0] for entry in items if entry is not None]
        widest = max([row_font.measure(label) for label in labels] + [0])
        width = max(min_width, widest + px(42))
        for entry in items:
            if entry is None:
                sep = tk.Frame(inner, bg=p["line"], height=1)
                sep.pack(fill="x", padx=px(8), pady=px(4))
                continue
            label, command = entry
            current = selected is not None and label == selected
            row = tk.Label(inner, text=label, font=row_font, bg=p["menu_bg"],
                           fg=p["accent"] if current else p["ink"],
                           anchor="w", padx=px(12), pady=px(6), cursor="hand2")
            row.pack(fill="x")
            row.bind("<Enter>", lambda e, r=row: r.configure(
                bg=app.p["menu_active"], fg=app.p["accent_fg"]))
            row.bind("<Leave>", lambda e, r=row, c=current: r.configure(
                bg=app.p["menu_bg"], fg=app.p["accent"] if c else app.p["ink"]))
            row.bind("<ButtonRelease-1>", lambda e, cmd=command: self._choose(cmd))
            self._rows.append(row)
        self.top.bind("<Escape>", lambda e: self.close())
        self.top.bind("<ButtonPress-1>", self._outside_click)
        self.top.update_idletasks()
        w = max(width, self.top.winfo_reqwidth())
        h = self.top.winfo_reqheight()
        x = anchor.winfo_rootx()
        y = anchor.winfo_rooty() + anchor.winfo_height() + px(4)
        screen_w = self.top.winfo_screenwidth()
        screen_h = self.top.winfo_screenheight()
        x = max(px(4), min(x, screen_w - w - px(4)))
        if y + h > screen_h - px(32):
            y = max(px(4), anchor.winfo_rooty() - h - px(4))
        self.top.geometry("%dx%d+%d+%d" % (w, h, x, y))
        self.top.deiconify()
        self.top.lift()
        try:
            self.top.grab_set()
        except Exception:
            pass
        self.top.focus_force()

    def _outside_click(self, event):
        if not (0 <= event.x <= self.top.winfo_width() and
                0 <= event.y <= self.top.winfo_height()):
            self.close()
        return "break"

    def _choose(self, command):
        self.close()
        if command is not None:
            command()

    def close(self):
        if self.closed:
            return
        self.closed = True
        try:
            self.top.grab_release()
        except Exception:
            pass
        try:
            self.top.destroy()
        except Exception:
            pass


class _QueueWriter(io.TextIOBase):
    encoding = "utf-8"

    def __init__(self, queue, kind):
        self.queue = queue
        self.kind = kind

    def write(self, text):
        if text:
            self.queue.append((self.kind, text))
        return len(text)

    def flush(self):
        pass

    def isatty(self):
        return False


class _Window:
    def __init__(self, root):
        import tkinter as tk
        from tkinter import font as tkfont, ttk

        _load_incung_font()
        self.root = root
        self.tk = tk
        self.ttk = ttk
        self.running = False
        self.path = None
        self.queue = []
        self.p = dict(LIGHT)
        self.scale = max(1.0, min(2.0, float(root.winfo_fpixels("1i")) / 96.0))
        self._plain = []
        self._texts = []
        self._themed_widgets = []
        self._empty_placed = False
        self._had_output = False
        self._examples_menu = None

        families = set(tkfont.families(root))

        def pick(candidates, fallback):
            lowered = {name.lower(): name for name in families}
            for name in candidates:
                if name.lower() in lowered:
                    return lowered[name.lower()]
            return fallback

        self.family_display = pick(
            ("Iowan Old Style", "Palatino Linotype", "Palatino", "Book Antiqua",
             "Georgia", "DejaVu Serif", "Liberation Serif", "Noto Serif"), "Georgia")
        self.family_ui = pick(
            ("Segoe UI", "SF Pro Text", "Helvetica Neue", "Cantarell", "Ubuntu",
             "DejaVu Sans", "Noto Sans", "Arial"), "Helvetica")
        self.family_mono = pick(
            ("Consolas", "Cascadia Mono", "Menlo", "SF Mono", "DejaVu Sans Mono",
             "Liberation Mono", "Noto Sans Mono", "Courier New"), "Courier")
        self.incung_family = "Incung" if "Incung" in families else None

        self.font_title = tkfont.Font(root=root, family=self.family_display,
                                      size=17, weight="bold")
        self.font_sub = tkfont.Font(root=root, family=self.family_ui, size=9)
        self.font_heading = tkfont.Font(root=root, family=self.family_display,
                                        size=12, weight="bold")
        self.font_ui = tkfont.Font(root=root, family=self.family_ui, size=10)
        self.font_small = tkfont.Font(root=root, family=self.family_ui, size=9)
        self.font_small_bold = tkfont.Font(root=root, family=self.family_ui,
                                           size=9, weight="bold")
        self.font_mono = tkfont.Font(root=root, family=self.family_mono, size=11)
        if self.incung_family:
            self.font_glyph = tkfont.Font(root=root, family=self.incung_family, size=22)
            self.font_watermark = tkfont.Font(root=root, family=self.incung_family, size=44)
        else:
            self.font_glyph = tkfont.Font(root=root, family=self.family_display,
                                          size=18, weight="bold")
            self.font_watermark = tkfont.Font(root=root, family=self.family_display,
                                              size=30, weight="bold")

        self.style = ttk.Style(root)
        try:
            self.style.theme_use("clam")
        except tk.TclError:
            pass

        root.title("KerinciLang %s" % version())
        screen_w = root.winfo_screenwidth()
        screen_h = root.winfo_screenheight()
        win_w = min(1000, max(720, screen_w - 80))
        win_h = min(720, max(540, screen_h - 140))
        pos_x = max(0, (screen_w - win_w) // 2)
        pos_y = max(0, (screen_h - win_h) // 2 - 16)
        root.geometry("%dx%d+%d+%d" % (win_w, win_h, pos_x, pos_y))
        root.minsize(700, 520)
        root.configure(bg=self.p["paper"])

        icon_path = _asset(ICON_RELATIVE)
        if icon_path.is_file():
            try:
                self._icon = tk.PhotoImage(file=str(icon_path))
                root.iconphoto(True, self._icon)
            except Exception:
                self._icon = None

        self._build()
        self._apply_theme()
        self._bind_keys()
        self._init_sash()
        self._show_empty(True)
        self.load_initial()

    def px(self, n):
        return max(1, int(round(n * self.scale)))

    def _reg(self, widget, key):
        self._plain.append((widget, key))
        widget.configure(bg=self.p[key])
        return widget

    def _label(self, parent, text, font, bg_key="paper", fg_key="ink", **kw):
        label = self.tk.Label(parent, text=text, font=font, bg=self.p[bg_key],
                              fg=self.p[fg_key], **kw)
        self._texts.append((label, bg_key, fg_key))
        return label

    def _build(self):
        tk = self.tk
        px = self.px
        paper = self.p["paper"]

        self.header = self._reg(tk.Frame(self.root), "paper")
        self.header.pack(fill="x")
        self.head_in = self._reg(tk.Frame(self.header), "paper")
        self.head_in.pack(fill="x", padx=px(18), pady=(px(12), px(10)))

        self.brand = tk.Canvas(self.head_in, width=px(46), height=px(46),
                               bg=paper, highlightthickness=0, bd=0)
        self.brand.pack(side="left")

        self.title_box = self._reg(tk.Frame(self.head_in), "paper")
        self.title_box.pack(side="left", padx=(px(12), 0))
        self.title_row = self._reg(tk.Frame(self.title_box), "paper")
        self.title_row.pack(anchor="w")
        self.title_label = self._label(self.title_row, "KerinciLang", self.font_title,
                                       anchor="w")
        self.title_label.pack(side="left")
        self.version_pill = _Pill(self.title_row, self, "v%s" % version(),
                                  surface="paper", tone="neutral")
        self.version_pill.pack(side="left", padx=(px(8), 0), pady=(px(3), 0))
        self.subtitle_label = self._label(
            self.title_box,
            "Belajar menulis program dengan kata-kata bahasa Kerinci",
            self.font_sub, fg_key="muted", anchor="w")
        self.subtitle_label.pack(anchor="w", pady=(px(1), 0))

        head_right = self._reg(tk.Frame(self.head_in), "paper")
        head_right.pack(side="right")
        self.tutorial_button = _Button(head_right, self, "Tutorial", _open_tutorial,
                                       kind="secondary", surface="paper", padx=14)
        self.tutorial_button.pack(side="right")
        self.theme_button = _Button(head_right, self, "Mode gelap", self.toggle_theme,
                                    kind="secondary", surface="paper", padx=14)
        self.theme_button.pack(side="right", padx=(0, px(8)))

        self.divider = tk.Frame(self.root, bg=self.p["ink"], height=2)
        self.divider.pack(fill="x")

        self.toolbar = self._reg(tk.Frame(self.root), "paper")
        self.toolbar.pack(fill="x", padx=px(18), pady=(px(12), px(8)))
        self.run_button = _Button(self.toolbar, self, "Jalankan (F5)", self.run,
                                  kind="primary", surface="paper", padx=20)
        self.run_button.pack(side="left")
        self.open_button = _Button(self.toolbar, self, "Buka...", self.open_file,
                                   kind="secondary", surface="paper")
        self.open_button.pack(side="left", padx=(px(8), 0))
        self.save_button = _Button(self.toolbar, self, "Simpan", self.save_file,
                                   kind="secondary", surface="paper")
        self.save_button.pack(side="left", padx=(px(8), 0))
        self.examples_button = _Button(self.toolbar, self, "Contoh", self.show_examples_menu,
                                       kind="secondary", surface="paper")
        self.examples_button.pack(side="left", padx=(px(8), 0))
        self.dialect = _Select(self.toolbar, self, "Ikuti header", surface="paper")
        self.dialect.pack(side="right")

        self.footer = self._reg(tk.Frame(self.root), "paper")
        self.footer.pack(side="bottom", fill="x", padx=px(18), pady=(0, px(10)))
        self.status = tk.StringVar(value="Siap. Tekan F5 untuk menjalankan.")
        self.status_label = tk.Label(self.footer, textvariable=self.status,
                                     font=self.font_small, bg=self.p["paper"],
                                     fg=self.p["muted"], anchor="w")
        self._texts.append((self.status_label, "paper", "muted"))
        self.status_label.pack(side="left")
        self._label(self.footer, "KerinciLang %s" % version(), self.font_small,
                    fg_key="muted", anchor="e").pack(side="right")

        self.panes = tk.PanedWindow(self.root, orient="vertical", bg=paper, bd=0,
                                    sashwidth=px(14), sashrelief="flat", opaqueresize=True)
        self.panes.pack(fill="both", expand=True, padx=px(18), pady=(px(2), px(4)))

        self.editor_outer = tk.Frame(self.panes, bg=self.p["shadow_editor"])
        self.editor_card = tk.Frame(self.editor_outer, bg=self.p["card"],
                                    highlightbackground=self.p["ink"], highlightthickness=2)
        self.editor_card.pack(fill="both", expand=True, padx=(0, px(5)), pady=(0, px(5)))
        self.panes.add(self.editor_outer, minsize=px(190), stretch="always")

        ehead = self._reg(tk.Frame(self.editor_card), "card")
        ehead.pack(fill="x", padx=px(14), pady=(px(10), px(8)))
        self._label(ehead, "Program", self.font_heading, bg_key="card",
                    anchor="w").pack(side="left")
        self.file_pill = _Pill(ehead, self, "halo.krc", surface="card", tone="neutral")
        self.file_pill.pack(side="left", padx=(px(10), 0))
        self.cursor_label = self._label(ehead, "Baris 1, kolom 1", self.font_small,
                                        bg_key="card", fg_key="muted", anchor="e")
        self.cursor_label.pack(side="right")

        ebody = self._reg(tk.Frame(self.editor_card), "card")
        self.editor = tk.Text(ebody, wrap="none", undo=True, font=self.font_mono,
                              relief="flat", bd=0, highlightthickness=2,
                              padx=px(12), pady=px(10), insertwidth=2,
                              spacing1=px(2), spacing3=px(2))
        editor_scroll = self.ttk.Scrollbar(
            ebody, orient="vertical", command=self.editor.yview,
            style="KL.Vertical.TScrollbar")
        editor_scroll.pack(side="right", fill="y", padx=(px(6), 0))
        self.editor.configure(yscrollcommand=editor_scroll.set)
        self.editor.pack(side="left", fill="both", expand=True)

        self.editor_hint = self._label(
            self.editor_card,
            "Tekan F5 untuk menjalankan. Baris pertama '# dialek: ...' memilih dialek.",
            self.font_small, bg_key="card", fg_key="muted", anchor="w")
        self.editor_hint.pack(side="bottom", fill="x", padx=px(16), pady=(px(6), px(10)))
        ebody.pack(fill="both", expand=True, padx=px(14))

        self.output_outer = tk.Frame(self.panes, bg=self.p["shadow_output"])
        self.output_card = tk.Frame(self.output_outer, bg=self.p["card"],
                                    highlightbackground=self.p["ink"], highlightthickness=2)
        self.output_card.pack(fill="both", expand=True, padx=(0, px(5)), pady=(0, px(5)))
        self.panes.add(self.output_outer, minsize=px(150), stretch="always")

        ohead = self._reg(tk.Frame(self.output_card), "card")
        ohead.pack(fill="x", padx=px(14), pady=(px(10), px(8)))
        self._label(ohead, "Hasil", self.font_heading, bg_key="card",
                    anchor="w").pack(side="left")
        self.status_pill = _Pill(ohead, self, "Siap", surface="card", tone="neutral")
        self.status_pill.pack(side="left", padx=(px(10), 0))
        self.clear_button = _Button(ohead, self, "Bersihkan", self.clear_output,
                                    kind="link", surface="card", padx=6, height=24,
                                    font=self.font_small, bold=False)
        self.clear_button.pack(side="right")

        obody = self._reg(tk.Frame(self.output_card), "card")
        obody.pack(fill="both", expand=True, padx=px(14), pady=(0, px(12)))
        self.output = tk.Text(obody, wrap="word", height=8, state="disabled",
                              font=self.font_mono, relief="flat", bd=0,
                              highlightthickness=2, padx=px(12), pady=px(10),
                              spacing1=px(1), spacing3=px(1))
        out_scroll = self.ttk.Scrollbar(
            obody, orient="vertical", command=self.output.yview,
            style="KL.Vertical.TScrollbar")
        out_scroll.pack(side="right", fill="y", padx=(px(6), 0))
        self.output.configure(yscrollcommand=out_scroll.set)
        self.output.pack(side="left", fill="both", expand=True)
        self.output_body = obody

        self.empty_state = self._reg(tk.Frame(obody), "field")
        if self.incung_family:
            self._label(self.empty_state, BRAND_GLYPH, self.font_watermark,
                        bg_key="field", fg_key="watermark").pack()
        self._label(self.empty_state, "Hasil program muncul di sini", self.font_ui,
                    bg_key="field", fg_key="muted").pack(
                        pady=((px(2), 0) if self.incung_family else 0))

    def _bind_keys(self):
        root = self.root
        root.bind("<F5>", self._run_event)
        root.bind("<Control-Return>", self._run_event)
        self.editor.bind("<F5>", self._run_event)
        self.editor.bind("<Control-Return>", self._run_event)
        self.editor.bind("<Control-o>", self._open_event)
        self.editor.bind("<Control-s>", self._save_event)
        self.editor.bind("<Tab>", self._tab_event)
        self.editor.bind("<KeyRelease>", self._update_cursor)
        self.editor.bind("<ButtonRelease-1>", self._update_cursor)
        root.protocol("WM_DELETE_WINDOW", root.destroy)

    def _init_sash(self):
        def place():
            try:
                height = self.panes.winfo_height()
                if height > self.px(240):
                    self.panes.sash_place(0, 0, int(height * 0.58))
            except Exception:
                pass
        self.root.after(80, place)

    def _style_scrollbars(self):
        p = self.p
        try:
            self.style.configure(
                "KL.Vertical.TScrollbar",
                background=p["line"], darkcolor=p["field"], lightcolor=p["field"],
                troughcolor=p["field"], bordercolor=p["field"],
                arrowcolor=p["muted"], relief="flat", arrowsize=self.px(11))
            self.style.map(
                "KL.Vertical.TScrollbar",
                background=[("active", p["muted"]), ("!active", p["line"])],
                arrowcolor=[("active", p["ink"]), ("!active", p["muted"])])
        except self.tk.TclError:
            pass

    def _draw_brand(self):
        p = self.p
        c = self.brand
        c.configure(bg=p["paper"])
        c.delete("all")
        size = float(self.px(46))
        shadow = size * 0.08
        box = size - shadow
        radius = box * 0.29
        stroke = max(1.0, box * 0.053)
        c.create_polygon(_rounded_points(shadow, shadow, size, size, radius),
                         fill=p["ink"], outline=p["ink"], width=1)
        c.create_polygon(_rounded_points(stroke / 2.0, stroke / 2.0,
                                         box - stroke / 2.0, box - stroke / 2.0,
                                         radius - stroke / 2.0),
                         fill=p["paper"], outline=p["ink"], width=stroke)

        scale = box / 100.0

        def point(x, y):
            return ((17.0 + x * 0.68) * scale, (16.0 + y * 0.68) * scale)

        def inner(points):
            return [coord for x, y in points for coord in point(x, y)]

        c.create_rectangle(*point(22, 16), *point(86, 84),
                           fill=_mix(p["paper"], p["accent"], 0.25), outline="")
        c.create_polygon(inner([(31, 50), (67, 16), (86, 16),
                                (50, 50), (86, 84), (67, 84)]),
                         fill=p["accent"], outline=p["accent"])
        c.create_polygon(inner([(11, 8), (19, 8), (22, 12), (25, 8), (33, 8),
                                (33, 16), (27, 16), (27, 84), (33, 84), (33, 92),
                                (25, 92), (22, 88), (19, 92), (11, 92), (11, 84),
                                (17, 84), (17, 16), (11, 16)]),
                         fill=p["ink"], outline=p["ink"], width=1)

    def _apply_theme(self):
        p = self.p
        self.root.configure(bg=p["paper"])
        for widget, key in self._plain:
            widget.configure(bg=p[key])
        for label, bg_key, fg_key in self._texts:
            label.configure(bg=p[bg_key], fg=p[fg_key])
        self.divider.configure(bg=p["ink"])
        self.editor_outer.configure(bg=p["shadow_editor"])
        self.output_outer.configure(bg=p["shadow_output"])
        for card in (self.editor_card, self.output_card):
            card.configure(bg=p["card"], highlightbackground=p["ink"])
        for widget in (self.editor, self.output):
            widget.configure(bg=p["field"], fg=p["ink"],
                             selectbackground=p["sel_bg"], selectforeground=p["sel_fg"])
        self.editor.configure(insertbackground=p["accent"],
                              highlightbackground=p["line"], highlightcolor=p["accent"])
        self.output.configure(highlightbackground=p["line"], highlightcolor=p["line"])
        self.output.tag_configure("err", foreground=p["err"])
        self.output.tag_configure("info", foreground=p["muted"])
        self.panes.configure(bg=p["paper"])
        self._style_scrollbars()
        self._draw_brand()
        for widget in self._themed_widgets:
            widget.apply()
        self.theme_button.set_text("Mode terang" if p["name"] == "dark" else "Mode gelap")

    def toggle_theme(self):
        self.p = dict(DARK if self.p["name"] == "light" else LIGHT)
        self._apply_theme()

    def show_examples_menu(self):
        examples = _programs()
        if examples:
            items = [(path.relative_to(HERE).as_posix(),
                      lambda selected=path: self.load_path(selected))
                     for path in examples]
        else:
            items = [("(belum ada contoh)", None)]
        self._examples_menu = _PopupMenu(
            self, self.examples_button, items, font=self.font_ui,
            min_width=self.examples_button.winfo_width())

    def _run_event(self, _event=None):
        self.run()
        return "break"

    def _open_event(self, _event=None):
        self.open_file()
        return "break"

    def _save_event(self, _event=None):
        self.save_file()
        return "break"

    def _tab_event(self, _event=None):
        self.editor.insert("insert", "    ")
        return "break"

    def _update_cursor(self, _event=None):
        line, col = self.editor.index("insert").split(".")
        self.cursor_label.configure(text="Baris %s, kolom %d" % (line, int(col) + 1))

    def _show_empty(self, visible):
        if visible and not self._empty_placed:
            self.empty_state.place(relx=0.5, rely=0.5, anchor="center")
            self._empty_placed = True
        elif not visible and self._empty_placed:
            self.empty_state.place_forget()
            self._empty_placed = False

    def _set_status_pill(self, text, tone):
        self.status_pill.set(text, tone)

    def load_initial(self):
        hello = HERE / "halo.krc"
        if hello.is_file():
            self.load_path(hello)
        else:
            self.editor.insert("1.0", SAMPLE)
            self.editor.edit_reset()
            self.file_pill.set("program.krc")
            self._update_cursor()
            self.editor.focus_set()

    def load_path(self, path):
        try:
            text = path.read_text(encoding="utf-8")
        except (OSError, UnicodeDecodeError) as err:
            self._set_output("Berkas tidak bisa dibaca: %s\n" % err, "err")
            self._set_status_pill("Gagal", "err")
            return
        self.editor.delete("1.0", "end")
        self.editor.insert("1.0", text)
        self.editor.edit_reset()
        self.editor.mark_set("insert", "1.0")
        self.editor.see("insert")
        self.path = path
        self.dialect.set("Ikuti header")
        self.file_pill.set(path.name)
        self._update_cursor()
        self.root.title("KerinciLang %s - %s" % (version(), path.name))
        self.status.set("Membuka %s" % path.name)

    def open_file(self):
        from tkinter import filedialog
        name = filedialog.askopenfilename(
            title="Buka program KerinciLang", initialdir=str(HERE),
            filetypes=[("Program KerinciLang", "*.krc"), ("Semua berkas", "*.*")])
        if name:
            self.load_path(Path(name))

    def save_file(self):
        from tkinter import filedialog, messagebox
        target = self.path
        if target is None:
            name = filedialog.asksaveasfilename(
                title="Simpan program", initialdir=str(HERE),
                defaultextension=".krc", initialfile="program.krc",
                filetypes=[("Program KerinciLang", "*.krc"), ("Semua berkas", "*.*")])
            if not name:
                return
            target = Path(name)
        text = self.editor.get("1.0", "end-1c")
        try:
            target.write_text(text if text.endswith("\n") else text + "\n", encoding="utf-8")
        except OSError as err:
            messagebox.showerror("KerinciLang", "Tidak bisa menyimpan: %s" % err)
            return
        self.path = target
        self.file_pill.set(target.name)
        self.root.title("KerinciLang %s - %s" % (version(), target.name))
        self.status.set("Tersimpan: %s" % target.name)

    def _set_output(self, text, tag=None):
        self.output.configure(state="normal")
        self.output.delete("1.0", "end")
        self.output.insert("1.0", text, (tag,) if tag in ("err", "info") else ())
        self.output.configure(state="disabled")
        self._show_empty(not text)

    def _append_output(self, text, tag):
        self.output.configure(state="normal")
        self.output.insert("end", text, (tag,) if tag in ("err", "info") else ())
        self.output.see("end")
        self.output.configure(state="disabled")
        if text:
            self._show_empty(False)

    def clear_output(self):
        if self.running:
            return
        self._set_output("")
        self._set_status_pill("Siap", "neutral")
        self.status.set("Siap. Tekan F5 untuk menjalankan.")

    def run(self):
        if self.running:
            return
        code = _with_dialect(self.editor.get("1.0", "end-1c"), self.dialect.get())
        self.queue = []
        self._had_output = False
        self._set_output("")
        self._show_empty(False)
        self.running = True
        self.run_button.set_enabled(False)
        self._set_status_pill("Berjalan", "run")
        self.status.set("Sedang menjalankan...")
        threading.Thread(target=self._worker, args=(code,), daemon=True).start()
        self.root.after(30, self._poll)

    def _ask_input(self, prompt=""):
        if prompt:
            self.queue.append(("out", str(prompt)))
        holder = {}
        done = threading.Event()
        self.queue.append(("ask", (str(prompt) if prompt else "", holder, done)))
        done.wait()
        value = holder.get("value")
        if value is None:
            raise EOFError
        return value

    def _open_input_dialog(self, prompt, holder, done):
        try:
            self.root.lift()
            dialog = _InputDialog(self, self.root, prompt)
            self.root.wait_window(dialog.top)
            holder["value"] = dialog.result
        except Exception as exc:
            holder["value"] = None
            self._append_output("Kesalahan dialog masukan: %s\n" % exc, "err")
        finally:
            done.set()

    def _worker(self, code):
        module = _engine()
        if module is None:
            self.queue.append(("err", "Kesalahan: mesin KerinciLang tidak ditemukan.\n"))
            self.queue.append(("done", 2))
            return
        path = None
        try:
            handle = tempfile.NamedTemporaryFile("w", suffix=".krc", delete=False,
                                                 encoding="utf-8", newline="\n")
            with handle:
                handle.write(code)
            path = handle.name
            out = _QueueWriter(self.queue, "out")
            err = _QueueWriter(self.queue, "err")
            old_out, old_err, old_input = sys.stdout, sys.stderr, builtins.input
            sys.stdout, sys.stderr = out, err
            builtins.input = self._ask_input
            try:
                code_value = module.main([path])
            except SystemExit as exc:
                code_value = exc.code if isinstance(exc.code, int) else 1
            except BaseException:
                import traceback
                traceback.print_exc(file=err)
                code_value = 1
            finally:
                sys.stdout, sys.stderr, builtins.input = old_out, old_err, old_input
        finally:
            if path:
                try:
                    os.unlink(path)
                except OSError:
                    pass
        self.queue.append(("done", code_value or 0))

    def _poll(self):
        while self.queue:
            kind, payload = self.queue.pop(0)
            if kind == "done":
                self.running = False
                if not self._had_output:
                    self._append_output("(Program selesai tanpa keluaran.)\n", "info")
                self.run_button.set_enabled(True)
                if payload == 0:
                    self._set_status_pill("Selesai", "ok")
                    self.status.set("Selesai.")
                else:
                    self._set_status_pill("Kode %s" % payload, "err")
                    self.status.set("Program berhenti dengan kode %s." % payload)
                continue
            if kind == "ask":
                self._open_input_dialog(*payload)
                continue
            if payload:
                self._had_output = True
            self._append_output(payload, kind)
        if self.running:
            self.root.after(30, self._poll)


def gui_main():
    """Open the window. Returns 0, or None when tkinter has no display."""
    if _engine() is None:
        return None
    _load_incung_font()
    try:
        import tkinter as tk
        root = tk.Tk()
    except Exception:
        return None
    try:
        _Window(root)
    except Exception:
        try:
            root.destroy()
        except Exception:
            pass
        return None
    _hide_console()
    root.mainloop()
    return 0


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


def console_main():
    if sys.stdin is None:
        print("Kesalahan: jendela tidak bisa dibuka dan tidak ada terminal.",
              file=sys.stderr)
        return 2
    code = menu()
    _pause("\nTekan Enter untuk menutup jendela ini...")
    return code


def _interactive():
    try:
        return bool(sys.stdin is not None and sys.stdin.isatty())
    except Exception:
        return False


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
        if first in ("--terminal", "--teks"):
            return console_main()
        if first in ("--gui", "--jendela"):
            code = gui_main()
            if code is None:
                print("Kesalahan: jendela tidak bisa dibuka (tkinter tidak tersedia).",
                      file=sys.stderr)
                return 2
            return code
        if len(argv) == 1:
            return run_args([argv[0]])          # drag and drop a .krc file
        print("Kesalahan: argumen tidak dikenal.", file=sys.stderr)
        return 2
    if sys.stdin is not None and not _interactive():
        return console_main()                   # piped or redirected input
    code = gui_main()
    if code is None:
        return console_main()
    return code


if __name__ == "__main__":
    sys.exit(main())
