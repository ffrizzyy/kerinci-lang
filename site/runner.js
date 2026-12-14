(function () {
  "use strict";

  var launch = document.getElementById("runner-launch");
  var app = document.getElementById("runner-app");
  var startBtn = document.getElementById("runner-start");
  var runBtn = document.getElementById("runner-run");
  var clearBtn = document.getElementById("runner-clear");
  var codeArea = document.getElementById("runner-code");
  var inputArea = document.getElementById("runner-stdin");
  var output = document.getElementById("runner-out");
  var stateLabel = document.getElementById("runner-state");
  var statePill = stateLabel && stateLabel.parentNode;
  var dialectSelect = document.getElementById("runner-dialect");
  var sampleSelect = document.getElementById("runner-sample");
  if (!launch || !app || !startBtn || !runBtn || !codeArea || !output) return;

  var DATA = window.KRC_EXAMPLES;
  var RUN_TIMEOUT = 5000;
  var BOOT_TIMEOUT = 60000;
  var VERSION = DATA ? (DATA.engine || DATA.version || "0") : "0";
  var STRINGS = {
    en: {
      loading: "Loading Python…",
      ready: "Ready",
      running: "Running…",
      error: "Error",
      timeout: "Stopped",
      loadingDetail: "Python and the dialect files load once.",
      runHint: "Ctrl+Enter runs the code.",
      empty: "(no output)",
      truncated: "… output truncated at 64 KB.",
      timeoutDetail: "Stopped after 5 seconds. Python is restarting.",
      bootFailed: "Python could not load. Static examples still work.",
      unsupported: "This browser cannot run Python here. Static examples still work.",
      runError: "The runner stopped unexpectedly.",
      nothing: "Write some code first."
    },
    id: {
      loading: "Memuat Python…",
      ready: "Siap",
      running: "Menjalankan…",
      error: "Gagal",
      timeout: "Dihentikan",
      loadingDetail: "Python dan berkas dialek dimuat sekali.",
      runHint: "Ctrl+Enter menjalankan kode.",
      empty: "(tidak ada keluaran)",
      truncated: "… hasil dipotong pada 64 KB.",
      timeoutDetail: "Dihentikan setelah 5 detik. Python dimuat ulang.",
      bootFailed: "Python gagal dimuat. Contoh statis tetap bisa dipakai.",
      unsupported: "Peramban ini tidak bisa menjalankan Python di sini. Contoh statis tetap bisa dipakai.",
      runError: "Mesin berhenti tak terduga.",
      nothing: "Tulis kode dulu."
    }
  };

  var worker = null;
  var ready = false;
  var booting = false;
  var running = false;
  var pendingId = 0;
  var runTimer = null;
  var bootTimer = null;
  var stateName = "loading";
  var messageKey = null;
  var messageExtra = "";
  var messageError = false;
  var supported = typeof Worker !== "undefined" && typeof WebAssembly !== "undefined";

  function lang() {
    return document.documentElement.lang === "id" ? "id" : "en";
  }

  function t(key) {
    return STRINGS[lang()][key] || STRINGS.en[key] || key;
  }

  function updateStateLabel() {
    if (!stateLabel) return;
    stateLabel.textContent = t(stateName);
    if (statePill) statePill.className = "runner-pill is-" + stateName;
  }

  function setState(next) {
    stateName = next;
    updateStateLabel();
  }

  function showMessage(key, extra, isError) {
    messageKey = key;
    messageExtra = extra || "";
    messageError = !!isError;
    output.textContent = t(key) + (messageExtra ? "\n" + messageExtra : "");
    output.className = "runner-out " + (isError ? "is-error" : "is-muted");
  }

  function clearMessage() {
    messageKey = null;
    messageExtra = "";
    messageError = false;
  }

  function findExample(id) {
    if (!DATA || !DATA.examples) return null;
    for (var i = 0; i < DATA.examples.length; i++) {
      if (DATA.examples[i].id === id) return DATA.examples[i];
    }
    return null;
  }

  function loadSample(id) {
    if (!id) {
      codeArea.value = "";
      dialectSelect.value = "auto";
      return;
    }
    var example = findExample(id);
    if (!example || !example.dialects || !example.dialects.siulak) return;
    codeArea.value = example.dialects.siulak.code;
    dialectSelect.value = "auto";
  }

  function forceDialect(code, dialect) {
    var lines = code.replace(/\r\n?/g, "\n").split("\n");
    if (/^\s*#\s*dialek\s*:/.test(lines[0] || "")) {
      lines[0] = "# dialek: " + dialect;
    } else {
      lines.unshift("# dialek: " + dialect);
    }
    return lines.join("\n");
  }

  function setRunning(next) {
    running = next;
    runBtn.disabled = !ready || running;
    dialectSelect.disabled = running;
    sampleSelect.disabled = running;
  }

  function failBoot(detail) {
    booting = false;
    ready = false;
    clearTimeout(bootTimer);
    clearTimeout(runTimer);
    setRunning(false);
    output.setAttribute("aria-busy", "false");
    setState("error");
    showMessage("bootFailed", detail ? String(detail) : "", true);
    if (worker) {
      worker.terminate();
      worker = null;
    }
  }

  function finishRun(data) {
    clearTimeout(runTimer);
    setRunning(false);
    setState("ready");
    output.setAttribute("aria-busy", "false");
    clearMessage();
    var failed = data.status !== 0 || !!data.error;
    var text = data.output || "";
    if (failed && !text) text = data.error || STRINGS[lang()].runError;
    if (data.truncated) text += (text ? "\n" : "") + STRINGS[lang()].truncated;
    output.textContent = text || STRINGS[lang()].empty;
    output.className = "runner-out" + (failed ? " is-error" : (text ? "" : " is-muted"));
  }

  function handleMessage(event) {
    var data = event.data || {};
    if (data.type === "ready") {
      booting = false;
      ready = true;
      clearTimeout(bootTimer);
      setRunning(false);
      setState("ready");
      showMessage("runHint");
      return;
    }
    if (data.type === "boot-error") {
      failBoot(data.message);
      return;
    }
    if (data.type === "run" && data.id === pendingId) {
      finishRun(data);
    }
  }

  function handleWorkerError(event) {
    var detail = (event && event.message) || "";
    if (running) {
      clearTimeout(runTimer);
      setRunning(false);
      output.setAttribute("aria-busy", "false");
      showMessage("runError", detail, true);
    }
    failBoot(detail);
  }

  function boot() {
    if (booting || !supported) return;
    booting = true;
    ready = false;
    runBtn.disabled = true;
    setState("loading");
    if (worker) {
      worker.terminate();
      worker = null;
    }
    try {
      worker = new Worker("runner-worker.js?v=" + encodeURIComponent(VERSION));
    } catch (err) {
      failBoot(err && err.message ? err.message : err);
      return;
    }
    worker.onmessage = handleMessage;
    worker.onerror = handleWorkerError;
    clearTimeout(bootTimer);
    bootTimer = setTimeout(function () {
      failBoot("The runtime took more than 60 seconds to load.");
    }, BOOT_TIMEOUT);
  }

  function run() {
    if (!ready || running) return;
    if (!worker) {
      boot();
      return;
    }
    var code = codeArea.value;
    if (!code.trim()) {
      showMessage("nothing");
      return;
    }
    var dialect = dialectSelect.value;
    if (dialect !== "auto") code = forceDialect(code, dialect);
    pendingId += 1;
    var id = pendingId;
    clearMessage();
    output.textContent = "";
    output.className = "runner-out";
    output.setAttribute("aria-busy", "true");
    setRunning(true);
    setState("running");
    try {
      worker.postMessage({ type: "run", id: id, code: code, input: inputArea.value });
    } catch (err) {
      finishRun({ status: 1, output: String(err), error: true });
      return;
    }
    clearTimeout(runTimer);
    runTimer = setTimeout(function () {
      pendingId += 1;
      clearTimeout(runTimer);
      setRunning(false);
      ready = false;
      setState("timeout");
      output.setAttribute("aria-busy", "false");
      showMessage("timeoutDetail", "", true);
      if (worker) {
        worker.terminate();
        worker = null;
      }
      boot();
    }, RUN_TIMEOUT);
  }

  var runner = document.getElementById("runner");
  var startTriggers = Array.prototype.slice.call(
    document.querySelectorAll("[data-runner-start]"));
  var reduceMotion = window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function openEditor(fromTrigger) {
    var wasHidden = app.hidden;
    launch.hidden = true;
    app.hidden = false;
    if (wasHidden) {
      showMessage("loadingDetail");
      if (!supported) {
        setState("error");
        showMessage("unsupported", "", true);
      } else {
        boot();
      }
    }
    if (fromTrigger && runner) {
      runner.scrollIntoView({
        behavior: reduceMotion ? "auto" : "smooth",
        block: "start"
      });
    }
    try {
      codeArea.focus({ preventScroll: true });
    } catch (err) {
      codeArea.focus();
    }
  }

  startBtn.addEventListener("click", function () {
    openEditor(false);
  });

  startTriggers.forEach(function (trigger) {
    trigger.addEventListener("click", function (event) {
      event.preventDefault();
      openEditor(true);
    });
  });

  runBtn.addEventListener("click", run);

  clearBtn.addEventListener("click", function () {
    codeArea.value = "";
    output.textContent = "";
    output.className = "runner-out";
    clearMessage();
    sampleSelect.value = "";
    codeArea.focus();
  });

  sampleSelect.addEventListener("change", function () {
    loadSample(sampleSelect.value);
    output.textContent = "";
    output.className = "runner-out";
    clearMessage();
  });

  codeArea.addEventListener("keydown", function (event) {
    if (event.key === "Enter" && (event.ctrlKey || event.metaKey)) {
      event.preventDefault();
      run();
    }
  });

  document.addEventListener("kerincilang:language", function () {
    updateStateLabel();
    if (messageKey) {
      var key = messageKey;
      var extra = messageExtra;
      var isError = messageError;
      showMessage(key, extra, isError);
    }
  });

  if (!supported) {
    runBtn.disabled = true;
  }
  loadSample(sampleSelect.value);
})();
