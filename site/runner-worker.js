"use strict";

var PYODIDE_VERSION = "0.29.5";
var PYODIDE_URL = "https://cdn.jsdelivr.net/pyodide/v" + PYODIDE_VERSION + "/full/";
var OUTPUT_LIMIT = 64 * 1024;
var FILES = [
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
  "dialects/sungai-penuh.md"
];
var VERSION = new URL(self.location.href).searchParams.get("v") || "";

importScripts(PYODIDE_URL + "pyodide.js");

var pyodide = null;
var running = false;

function engineUrl(name) {
  var url = new URL("engine/" + name, self.location.href);
  if (VERSION) url.searchParams.set("v", VERSION);
  return url.href;
}

async function boot() {
  try {
    pyodide = await loadPyodide({ indexURL: PYODIDE_URL });
    for (var i = 0; i < FILES.length; i++) {
      var name = FILES[i];
      var response = await fetch(engineUrl(name));
      if (!response.ok) {
        throw new Error(name + ": HTTP " + response.status);
      }
      var path = "/engine/" + name;
      pyodide.FS.mkdirTree(path.slice(0, path.lastIndexOf("/")));
      pyodide.FS.writeFile(path, new Uint8Array(await response.arrayBuffer()));
    }
    pyodide.FS.mkdirTree("/work");
    pyodide.runPython([
      "import sys, os",
      "sys.path.insert(0, '/engine')",
      "os.chdir('/work')",
      "import kerincilang"
    ].join("\n"));
    self.postMessage({ type: "ready", version: pyodide.version });
  } catch (err) {
    self.postMessage({
      type: "boot-error",
      message: String((err && err.message) || err)
    });
  }
}

var RUN_SCRIPT = [
  "import io, json, sys",
  "",
  "class _Sink:",
  "    def __init__(self, limit):",
  "        self.parts = []",
  "        self.size = 0",
  "        self.limit = limit",
  "        self.truncated = False",
  "",
  "    def write(self, text):",
  "        if not isinstance(text, str):",
  "            text = str(text)",
  "        room = self.limit - self.size",
  "        if room > 0:",
  "            keep = text[:room]",
  "            self.parts.append(keep)",
  "            self.size += len(keep)",
  "            if len(keep) < len(text):",
  "                self.truncated = True",
  "        elif text:",
  "            self.truncated = True",
  "        return len(text)",
  "",
  "    def flush(self):",
  "        pass",
  "",
  "    def isatty(self):",
  "        return False",
  "",
  "sink = _Sink(" + String(OUTPUT_LIMIT) + ")",
  "with open('/work/program.krc', 'w', encoding='utf-8', newline='\\n') as handle:",
  "    handle.write(krc_source)",
  "old_stdin, old_stdout, old_stderr = sys.stdin, sys.stdout, sys.stderr",
  "sys.stdin = io.StringIO(krc_input)",
  "sys.stdout = sys.stderr = sink",
  "status = 0",
  "try:",
  "    status = kerincilang.main(['program.krc'])",
  "except SystemExit as exc:",
  "    status = exc.code if isinstance(exc.code, int) else 1",
  "except BaseException as exc:",
  "    sink.write('Kesalahan: ' + str(exc) + '\\n')",
  "    status = 1",
  "finally:",
  "    sys.stdin, sys.stdout, sys.stderr = old_stdin, old_stdout, old_stderr",
  "json.dumps({",
  "    'status': status,",
  "    'output': ''.join(sink.parts),",
  "    'truncated': sink.truncated",
  "}, ensure_ascii=False)"
].join("\n");

self.onmessage = function (event) {
  var data = event.data || {};
  if (data.type !== "run") return;
  if (!pyodide || running) {
    self.postMessage({
      type: "run",
      id: data.id,
      status: 1,
      output: "Kesalahan: mesin belum siap\n",
      truncated: false
    });
    return;
  }
  running = true;
  try {
    pyodide.globals.set("krc_source", String(data.code || ""));
    pyodide.globals.set("krc_input", String(data.input || ""));
    var raw = pyodide.runPython(RUN_SCRIPT);
    var result = JSON.parse(raw);
    self.postMessage({
      type: "run",
      id: data.id,
      status: result.status,
      output: result.output,
      truncated: result.truncated
    });
  } catch (err) {
    self.postMessage({
      type: "run",
      id: data.id,
      status: 1,
      output: "Kesalahan: " + String((err && err.message) || err) + "\n",
      truncated: false
    });
  } finally {
    running = false;
  }
};

boot();
