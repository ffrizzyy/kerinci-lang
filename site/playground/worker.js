"use strict";

(function () {
  var PROTOCOL = 1;
  var PYODIDE_VERSION = "0.29.5";
  var PYODIDE_URL = "https://cdn.jsdelivr.net/pyodide/v" + PYODIDE_VERSION + "/full/";
  var OUTPUT_LIMIT = 64 * 1024;
  var MAX_EVENTS = 20000;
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
  var bootDone = false;
  var bootFailed = false;
  var busy = false;
  var queue = [];
  var sessions = {};
  var sessionSeq = 0;
  var sessionOrder = [];

  function enginePath(name) {
    var url = new URL("engine/" + name, self.location.href);
    if (VERSION) url.searchParams.set("v", VERSION);
    return url.href;
  }

  function clampLimit(value, fallback, min, max) {
    var number = Number(value);
    if (!isFinite(number)) return fallback;
    return Math.min(max, Math.max(min, Math.floor(number)));
  }

  var IMPORT_HELPER = [
    "def _find_import(node):",
    "    if isinstance(node, tuple):",
    "        if node and node[0] == 'import':",
    "            return node",
    "        for item in node:",
    "            found = _find_import(item)",
    "            if found is not None:",
    "                return found",
    "    elif isinstance(node, list):",
    "        for item in node:",
    "            found = _find_import(item)",
    "            if found is not None:",
    "                return found",
    "    return None",
    "",
    "def _import_error(source, vocab):",
    "    try:",
    "        resolved, error = kerincilang._resolve_tool_vocab(source, vocab, None)",
    "        if error is not None:",
    "            return None",
    "        program = kerincilang.Parser(kerincilang.tokenize(source, resolved), resolved).program()",
    "        imported = _find_import(program)",
    "    except Exception:",
    "        return None",
    "    if imported is None:",
    "        return None",
    "    line = getattr(imported, 'line', 1) or 1",
    "    col = getattr(imported, 'col', 1) or 1",
    "    end_line = getattr(imported, 'end_line', line) or line",
    "    end_col = getattr(imported, 'end_col', col + 1) or col + 1",
    "    return {'severity': 'error', 'code': 'browser.import_unsupported',",
    "            'message': '', 'line': line, 'col': col,",
    "            'end_line': end_line, 'end_col': end_col}"
  ].join("\n");

  var RUN_SCRIPT = [
    "import io, json, sys, time",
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
    "    def getvalue(self):",
    "        return ''.join(self.parts)",
    "",
    IMPORT_HELPER,
    "",
    "source = str(krc_source)",
    "vocab = krc_vocab or None",
    "sink = _Sink(" + String(OUTPUT_LIMIT) + ")",
    "started = time.perf_counter()",
    "status = 0",
    "error = None",
    "import_problem = _import_error(source, vocab)",
    "if import_problem is not None:",
    "    status = 1",
    "    error = import_problem",
    "else:",
    "    ctx = kerincilang._tool_context(vocab, None)",
    "    old_stdin, old_stdout, old_stderr = sys.stdin, sys.stdout, sys.stderr",
    "    sys.stdin = io.StringIO(str(krc_input))",
    "    sys.stdout = sys.stderr = sink",
    "    try:",
    "        with kerincilang.use_context(ctx):",
    "            kerincilang.run_source(source)",
    "    except kerincilang.LangError as exc:",
    "        status = 1",
    "        exc = kerincilang._ensure_error_location(exc, source)",
    "        error = kerincilang._diag_from_error(exc, source)",
    "        sink.write('Kesalahan: ' + str(exc) + '\\n')",
    "    except BaseException as exc:",
    "        status = 1",
    "        sink.write('Kesalahan: ' + str(exc) + '\\n')",
    "    finally:",
    "        sys.stdin, sys.stdout, sys.stderr = old_stdin, old_stdout, old_stderr",
    "        try:",
    "            kerincilang.close_all_files()",
    "        except Exception:",
    "            pass",
    "duration = round((time.perf_counter() - started) * 1000, 1)",
    "json.dumps({",
    "    'status': status,",
    "    'output': sink.getvalue(),",
    "    'truncated': sink.truncated,",
    "    'duration': duration,",
    "    'error': error",
    "}, ensure_ascii=False)"
  ].join("\n");

  var DIAGNOSE_SCRIPT = [
    "import json",
    "result = kerincilang.diagnose(str(krc_source), vocab=(krc_vocab or None), dialect_root=None)",
    "json.dumps({'diagnostics': result}, ensure_ascii=False)"
  ].join("\n");

  var FORMAT_SCRIPT = [
    "import json",
    "result = kerincilang.format_source(str(krc_source), vocab=(krc_vocab or None), dialect_root=None)",
    "json.dumps(result, ensure_ascii=False)"
  ].join("\n");

  var DEBUG_SCRIPT = [
    "import json",
    IMPORT_HELPER,
    "",
    "source = str(krc_source)",
    "vocab = krc_vocab or None",
    "import_problem = _import_error(source, vocab)",
    "if import_problem is not None:",
    "    result = {'status': 1, 'output': '', 'output_truncated': False,",
    "              'truncated': False, 'events': [], 'trace_truncated': False,",
    "              'error': import_problem}",
    "else:",
    "    result = kerincilang.debug_source(",
    "        source, input=str(krc_input), vocab=vocab, dialect_root=None,",
    "        max_events=" + String(MAX_EVENTS) + ", output_limit=" + String(OUTPUT_LIMIT) + ")",
    "json.dumps(result, ensure_ascii=False)"
  ].join("\n");

  async function boot() {
    try {
      pyodide = await loadPyodide({ indexURL: PYODIDE_URL });
      for (var i = 0; i < FILES.length; i++) {
        var name = FILES[i];
        var response = await fetch(enginePath(name));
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
      bootDone = true;
      self.postMessage({
        type: "ready",
        protocol: PROTOCOL,
        version: pyodide.version,
        pyodide: PYODIDE_VERSION,
        engine: VERSION
      });
      pump();
    } catch (err) {
      bootFailed = true;
      self.postMessage({
        type: "boot-error",
        protocol: PROTOCOL,
        message: String((err && err.message) || err)
      });
      queue = [];
    }
  }

  function vocabOf(data) {
    var dialect = data && typeof data.dialect === "string" ? data.dialect : "auto";
    return dialect === "auto" || dialect === "" ? "" : dialect;
  }

  function runPythonJson(script, data) {
    pyodide.globals.set("krc_source", String((data && data.code) || ""));
    pyodide.globals.set("krc_input", String((data && data.input) || ""));
    pyodide.globals.set("krc_vocab", vocabOf(data));
    var raw = pyodide.runPython(script);
    return JSON.parse(raw);
  }

  function handleRun(data) {
    var result = runPythonJson(RUN_SCRIPT, data);
    return {
      type: "run",
      protocol: PROTOCOL,
      id: data.id,
      status: result.status,
      output: result.output,
      truncated: !!result.truncated,
      duration: typeof result.duration === "number" ? result.duration : 0,
      error: result.error || null
    };
  }

  function handleDiagnose(data) {
    var result = runPythonJson(DIAGNOSE_SCRIPT, data);
    return {
      type: "diagnose",
      protocol: PROTOCOL,
      id: data.id,
      diagnostics: result.diagnostics || []
    };
  }

  function handleFormat(data) {
    var result = runPythonJson(FORMAT_SCRIPT, data);
    return {
      type: "format",
      protocol: PROTOCOL,
      id: data.id,
      code: typeof result.code === "string" ? result.code : String((data && data.code) || ""),
      changed: !!result.changed,
      diagnostics: result.diagnostics || []
    };
  }

  function handleDebugStart(data) {
    var started = Date.now();
    var result = runPythonJson(DEBUG_SCRIPT, data);
    var events = Array.isArray(result.events) ? result.events : [];
    sessionSeq += 1;
    var session = sessionSeq;
    sessions[session] = { events: events };
    sessionOrder.push(session);
    while (sessionOrder.length > 2) {
      var old = sessionOrder.shift();
      delete sessions[old];
    }
    return {
      type: "debug-start",
      protocol: PROTOCOL,
      id: data.id,
      session: session,
      total: events.length,
      trace_truncated: !!result.trace_truncated,
      output_truncated: !!result.output_truncated,
      truncated: !!result.truncated,
      status: result.status,
      output: result.output || "",
      duration: Math.round((Date.now() - started) * 10) / 10,
      error: result.error || null
    };
  }

  function handleDebugState(data) {
    var session = sessions[data.session];
    if (!session) {
      return {
        type: "debug-state",
        protocol: PROTOCOL,
        id: data.id,
        session: data.session,
        index: 0,
        next_index: 0,
        total: 0,
        done: true,
        events: [],
        error: "session"
      };
    }
    var total = session.events.length;
    var index = clampLimit(data.index, 0, 0, total);
    var count = clampLimit(data.count, 1, 1, 500);
    var events = session.events.slice(index, index + count);
    var next = Math.min(total, index + events.length);
    return {
      type: "debug-state",
      protocol: PROTOCOL,
      id: data.id,
      session: data.session,
      index: index,
      next_index: next,
      total: total,
      done: next >= total,
      events: events
    };
  }

  function respondError(type, id, message) {
    return {
      type: type,
      protocol: PROTOCOL,
      id: id,
      status: 1,
      output: "",
      truncated: false,
      duration: 0,
      diagnostics: [],
      error: {
        severity: "error",
        code: "worker.error",
        message: String(message || ""),
        line: 1,
        col: 1,
        end_line: 1,
        end_col: 1
      }
    };
  }

  function dispatch(data) {
    var type = data && data.type;
    try {
      if (type === "run") return handleRun(data);
      if (type === "diagnose") return handleDiagnose(data);
      if (type === "format") return handleFormat(data);
      if (type === "debug-start") return handleDebugStart(data);
      if (type === "debug-state") return handleDebugState(data);
      return null;
    } catch (err) {
      return respondError(type || "error", data && data.id, (err && err.message) || err);
    }
  }

  function pump() {
    if (busy || !bootDone || !queue.length) return;
    busy = true;
    var data = queue.shift();
    var response;
    try {
      response = dispatch(data);
    } finally {
      busy = false;
    }
    if (response) self.postMessage(response);
    if (queue.length) {
      setTimeout(pump, 0);
    }
  }

  self.onmessage = function (event) {
    var data = event.data || {};
    if (data.protocol !== undefined && Number(data.protocol) !== PROTOCOL) {
      self.postMessage(respondError(data.type || "error", data.id,
        "Protocol mismatch: expected " + PROTOCOL));
      return;
    }
    if (bootFailed) {
      self.postMessage(respondError(data.type || "error", data.id, "Runtime failed to load"));
      return;
    }
    queue.push(data);
    pump();
  };

  boot();
})();
