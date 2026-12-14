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

DIALECTS = ("siulak", "koto-payang", "rawang")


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
        from tkinter import ttk

        self.root = root
        self.tk = tk
        self.running = False
        self.path = None
        self.queue = []

        root.title("KerinciLang %s" % version())
        root.geometry("920x700")
        root.minsize(640, 480)

        bar = ttk.Frame(root, padding=(8, 6))
        bar.pack(side="top", fill="x")

        self.run_button = ttk.Button(bar, text="Jalankan (F5)", command=self.run)
        self.run_button.pack(side="left")
        ttk.Button(bar, text="Buka...", command=self.open_file).pack(side="left", padx=(6, 0))
        ttk.Button(bar, text="Simpan", command=self.save_file).pack(side="left", padx=(6, 0))

        examples = _programs()
        self.examples = tk.Menubutton(bar, text="Contoh")
        menu = tk.Menu(self.examples, tearoff=False)
        if examples:
            for path in examples:
                menu.add_command(label=path.relative_to(HERE).as_posix(),
                                 command=lambda selected=path: self.load_path(selected))
        else:
            menu.add_command(label="(belum ada contoh)", state="disabled")
        self.examples["menu"] = menu
        self.examples.pack(side="left", padx=(6, 0))

        ttk.Button(bar, text="Tutorial", command=_open_tutorial).pack(side="right")

        ttk.Label(bar, text="Dialek:").pack(side="left", padx=(12, 4))
        self.dialect = ttk.Combobox(bar, values=("Ikuti header",) + DIALECTS,
                                    state="readonly", width=14)
        self.dialect.set("Ikuti header")
        self.dialect.pack(side="left")

        panes = ttk.PanedWindow(root, orient="vertical")
        panes.pack(fill="both", expand=True, padx=8, pady=(0, 4))

        editor_frame = ttk.Frame(panes)
        scroll = ttk.Scrollbar(editor_frame, orient="vertical")
        self.editor = tk.Text(editor_frame, wrap="none", undo=True,
                              font=_mono_font(), yscrollcommand=scroll.set,
                              padx=8, pady=6)
        scroll.config(command=self.editor.yview)
        scroll.pack(side="right", fill="y")
        self.editor.pack(fill="both", expand=True)
        panes.add(editor_frame, weight=3)

        output_frame = ttk.LabelFrame(panes, text="Hasil")
        out_scroll = ttk.Scrollbar(output_frame, orient="vertical")
        self.output = tk.Text(output_frame, wrap="word", height=10, state="disabled",
                              font=_mono_font(), yscrollcommand=out_scroll.set,
                              padx=8, pady=6)
        out_scroll.config(command=self.output.yview)
        out_scroll.pack(side="right", fill="y")
        self.output.pack(fill="both", expand=True)
        self.output.tag_configure("err", foreground="#b00020")
        self.output.tag_configure("info", foreground="#555555")
        panes.add(output_frame, weight=1)

        self.status = tk.StringVar(value="Siap. Tekan F5 untuk menjalankan.")
        ttk.Label(root, textvariable=self.status, padding=(10, 2)).pack(side="bottom", fill="x")

        root.bind("<F5>", self._run_event)
        root.bind("<Control-Return>", self._run_event)
        root.protocol("WM_DELETE_WINDOW", root.destroy)
        self.load_initial()

    def _run_event(self, _event=None):
        self.run()
        return "break"

    def load_initial(self):
        hello = HERE / "halo.krc"
        if hello.is_file():
            self.load_path(hello)
        else:
            self.editor.insert("1.0", SAMPLE)
            self.editor.focus_set()

    def load_path(self, path):
        try:
            text = path.read_text(encoding="utf-8")
        except (OSError, UnicodeDecodeError) as err:
            self._set_output("Berkas tidak bisa dibaca: %s\n" % err, "err")
            return
        self.editor.delete("1.0", "end")
        self.editor.insert("1.0", text)
        self.path = path
        self.dialect.set("Ikuti header")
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
        self.root.title("KerinciLang %s - %s" % (version(), target.name))
        self.status.set("Tersimpan: %s" % target.name)

    def _set_output(self, text, tag=None):
        self.output.configure(state="normal")
        self.output.delete("1.0", "end")
        self.output.insert("1.0", text, tag or ())
        self.output.configure(state="disabled")

    def _append_output(self, text, tag):
        self.output.configure(state="normal")
        self.output.insert("end", text, (tag,) if tag == "err" else ())
        self.output.see("end")
        self.output.configure(state="disabled")

    def run(self):
        if self.running:
            return
        code = _with_dialect(self.editor.get("1.0", "end-1c"), self.dialect.get())
        self.queue = []
        self._set_output("")
        self.running = True
        self.run_button.state(["disabled"])
        self.status.set("Sedang menjalankan...")
        threading.Thread(target=self._worker, args=(code,), daemon=True).start()
        self.root.after(30, self._poll)

    def _ask_input(self, prompt=""):
        if prompt:
            self.queue.append(("out", str(prompt)))
        holder = {}
        done = threading.Event()

        def ask():
            from tkinter import simpledialog
            self.root.lift()
            holder["value"] = simpledialog.askstring(
                "KerinciLang", "Ketik jawaban lalu tekan Enter:", parent=self.root)
            done.set()

        self.root.after(0, ask)
        done.wait()
        value = holder.get("value")
        if value is None:
            raise EOFError
        return value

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
                self.run_button.state(["!disabled"])
                if payload == 0:
                    self.status.set("Selesai.")
                else:
                    self.status.set("Program berhenti dengan kode %s." % payload)
                continue
            self._append_output(payload, kind)
        if self.running:
            self.root.after(30, self._poll)


def gui_main():
    """Open the window. Returns 0, or None when tkinter has no display."""
    if _engine() is None:
        return None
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
