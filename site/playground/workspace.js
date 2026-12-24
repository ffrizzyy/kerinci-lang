(function (root, factory) {
  "use strict";
  if (typeof module === "object" && module.exports) {
    module.exports = factory(require("./vendor/lz-string.js"), require("./vendor/fflate.js"));
  } else {
    root.KRCWorkspace = factory(root.KRC_LZString, root.KRC_FFlate);
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function (LZ, FFLATE) {
  "use strict";

  var SCHEMA_VERSION = 1;
  var PROJECT_FORMAT = "kerincilang-playground";
  var MAX_FILES = 100;
  var MAX_FILE_BYTES = 1024 * 1024;
  var MAX_TOTAL_BYTES = 5 * 1024 * 1024;
  var MAX_NAME_LENGTH = 64;
  var MAX_WORKSPACE_NAME = 80;
  var MAX_STDIN_BYTES = 256 * 1024;
  var DIALECTS = ["auto", "siulak", "koto-payang", "rawang", "semurup",
    "sungai-liuk", "sungai-penuh"];
  var PANELS = ["output", "input", "problems", "debugger"];
  var PANES = ["files", "editor", "input", "output", "problems", "debugger"];
  var SIDE_MIN = 190;
  var SIDE_MAX = 460;
  var RIGHT_MIN = 250;
  var RIGHT_MAX = 720;
  var SHARE_VERSION = 1;
  var SHARE_WARN_CHARS = 6000;
  var SHARE_MAX_CHARS = 30000;
  var MAX_ZIP_BYTES = 12 * 1024 * 1024;
  var MAX_ZIP_ENTRIES = 128;
  var MAX_MANIFEST_BYTES = 256 * 1024;
  var ZIP_MTIME = new Date(Date.UTC(2026, 0, 1, 0, 0, 0));

  function byteLength(text) {
    var value = typeof text === "string" ? text : String(text == null ? "" : text);
    if (typeof TextEncoder !== "undefined") {
      return new TextEncoder().encode(value).length;
    }
    if (typeof Buffer !== "undefined") {
      return Buffer.byteLength(value, "utf8");
    }
    return unescape(encodeURIComponent(value)).length;
  }

  function clamp(value, min, max) {
    if (typeof value !== "number" || !isFinite(value)) return min;
    return Math.min(max, Math.max(min, value));
  }

  function normalizeFileName(raw) {
    var name = typeof raw === "string" ? raw.trim() : "";
    if (!name) return { ok: false, error: "empty", name: "" };
    if (/[\/\\\u0000-\u001f\u007f]/.test(name)) {
      return { ok: false, error: "bad_chars", name: name };
    }
    if (/\.krc$/i.test(name)) {
      name = name.slice(0, -4) + ".krc";
    } else {
      name += ".krc";
    }
    if (name.length > MAX_NAME_LENGTH) {
      return { ok: false, error: "too_long", name: name };
    }
    var base = name.slice(0, -4).trim();
    if (!base || base === "." || base === "..") {
      return { ok: false, error: "bad_chars", name: name };
    }
    return { ok: true, name: name, error: null };
  }

  function hasName(existing, name) {
    var needle = String(name).toLowerCase();
    for (var i = 0; i < existing.length; i++) {
      if (String(existing[i]).toLowerCase() === needle) return true;
    }
    return false;
  }

  function validateFileName(raw, existing) {
    var result = normalizeFileName(raw);
    if (!result.ok) return result;
    if (existing && hasName(existing, result.name)) {
      return { ok: false, error: "duplicate", name: result.name };
    }
    return result;
  }

  function fileNameError(code, index, name) {
    return { code: code, index: index == null ? null : index, name: name || "" };
  }

  function fileErrorCodes(errors) {
    var out = [];
    (errors || []).forEach(function (err) {
      var code = err && err.code ? err.code : "generic";
      var mapped = (code === "files.empty" || code === "files.type" || code === "files.limit" ||
          code === "file.size" || code === "total.size" || code === "file.code" ||
          code === "file.type" || code === "file.name.duplicate" || code === "files.list")
        ? code : "file.name";
      if (out.indexOf(mapped) === -1) out.push(mapped);
    });
    return out;
  }

  function dedupe(list) {
    var out = [];
    (list || []).forEach(function (item) {
      if (out.indexOf(item) === -1) out.push(item);
    });
    return out;
  }

  function activeMatch(files, rawActive) {
    var active = typeof rawActive === "string" ? rawActive : "";
    if (!active) return "";
    var needle = active.toLowerCase();
    for (var i = 0; i < files.length; i++) {
      if (files[i].name.toLowerCase() === needle) return files[i].name;
    }
    return "";
  }

  function validateFiles(files) {
    var errors = [];
    if (!Array.isArray(files)) {
      return { ok: false, files: [], errors: [fileNameError("files.type")] };
    }
    if (!files.length) {
      errors.push(fileNameError("files.empty"));
    }
    if (files.length > MAX_FILES) {
      errors.push(fileNameError("files.limit"));
    }
    var normalized = [];
    var names = [];
    var total = 0;
    for (var i = 0; i < files.length; i++) {
      var item = files[i];
      if (!item || typeof item !== "object" || Array.isArray(item)) {
        errors.push(fileNameError("file.type", i));
        continue;
      }
      if (typeof item.code !== "string") {
        errors.push(fileNameError("file.code", i, typeof item.name === "string" ? item.name : ""));
        continue;
      }
      var checked = normalizeFileName(item.name);
      if (!checked.ok) {
        errors.push(fileNameError("file.name." + checked.error, i, typeof item.name === "string" ? item.name : ""));
        continue;
      }
      if (hasName(names, checked.name)) {
        errors.push(fileNameError("file.name.duplicate", i, checked.name));
        continue;
      }
      var bytes = byteLength(item.code);
      if (bytes > MAX_FILE_BYTES) {
        errors.push(fileNameError("file.size", i, checked.name));
      }
      total += bytes;
      names.push(checked.name);
      normalized.push({ name: checked.name, code: item.code });
    }
    if (total > MAX_TOTAL_BYTES) {
      errors.push(fileNameError("total.size"));
    }
    if (normalized.length !== files.length) {
      errors.push(fileNameError("files.list"));
    }
    if (errors.length) {
      return { ok: false, files: [], errors: errors };
    }
    return { ok: true, files: normalized, errors: [] };
  }

  function cloneFiles(files) {
    return files.map(function (file) {
      return { name: file.name, code: file.code };
    });
  }

  function findExample(data, id) {
    var examples = (data && data.examples) || [];
    for (var i = 0; i < examples.length; i++) {
      if (examples[i].id === id) return examples[i];
    }
    return examples[0] || null;
  }

  function exampleCode(data, id, dialect) {
    var example = findExample(data, id);
    if (!example) return "";
    var variants = example.dialects || {};
    var variant = variants[dialect] || variants.siulak || variants[Object.keys(variants)[0]];
    return variant && typeof variant.code === "string" ? variant.code : "";
  }

  function starterSnippet(data) {
    var code = exampleCode(data, "contoh", "siulak");
    var lines = code.replace(/\r\n?/g, "\n").split("\n");
    for (var i = 0; i < lines.length; i++) {
      var line = lines[i];
      if (!line.trim() || /^\s*#/.test(line)) continue;
      return "# dialek: siulak\n" + line + "\n";
    }
    return "# dialek: siulak\n";
  }

  function isNarrowScreen() {
    try {
      return typeof window !== "undefined" && window.matchMedia &&
        window.matchMedia("(max-width: 47.99rem)").matches;
    } catch (err) {
      return false;
    }
  }

  function defaultLayout() {
    return {
      sideWidth: 250,
      rightWidth: 420,
      sideCollapsed: false,
      rightCollapsed: false,
      activePanel: "output",
      mobilePane: "editor"
    };
  }

  function defaultSettings() {
    return { wrap: false, minimap: !isNarrowScreen() };
  }

  function defaultWorkspace(data) {
    var example = findExample(data, "contoh");
    var name = (example && example.file) || "contoh.krc";
    var code = exampleCode(data, "contoh", "siulak");
    var checked = normalizeFileName(name);
    name = checked.ok ? checked.name : "contoh.krc";
    return {
      schema: SCHEMA_VERSION,
      name: "Playground",
      files: [{ name: name, code: code }],
      open: [name],
      active: name,
      dialect: "auto",
      stdin: "",
      layout: defaultLayout(),
      settings: defaultSettings()
    };
  }

  function normalizeSidebarState(raw) {
    var layout = (raw && raw.layout) || {};
    var settings = (raw && raw.settings) || {};
    return {
      sideWidth: Math.round(clamp(Number(layout.sideWidth), SIDE_MIN, SIDE_MAX)),
      rightWidth: Math.round(clamp(Number(layout.rightWidth), RIGHT_MIN, RIGHT_MAX)),
      sideCollapsed: layout.sideCollapsed === true,
      rightCollapsed: layout.rightCollapsed === true,
      activePanel: PANELS.indexOf(layout.activePanel) !== -1 ? layout.activePanel : "output",
      mobilePane: PANES.indexOf(layout.mobilePane) !== -1 ? layout.mobilePane : "editor",
      wrap: settings.wrap === true,
      minimap: settings.minimap !== false
    };
  }

  function normalizeState(raw, data) {
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
    if (Number(raw.schema) !== SCHEMA_VERSION && Number(raw.version) !== SCHEMA_VERSION) return null;
    var checked = validateFiles(raw.files);
    if (!checked.ok) return null;
    var files = checked.files;
    var names = files.map(function (file) { return file.name; });
    var open = [];
    if (Array.isArray(raw.open)) {
      raw.open.forEach(function (name) {
        if (typeof name !== "string") return;
        var match = null;
        for (var i = 0; i < names.length; i++) {
          if (names[i].toLowerCase() === name.toLowerCase()) { match = names[i]; break; }
        }
        if (match && open.indexOf(match) === -1) open.push(match);
      });
    }
    if (!open.length) {
      if (raw.active && typeof raw.active === "string") {
        for (var a = 0; a < names.length; a++) {
          if (names[a].toLowerCase() === raw.active.toLowerCase()) { open.push(names[a]); break; }
        }
      }
      if (!open.length) open.push(names[0]);
    }
    var active = open[0];
    if (typeof raw.active === "string") {
      for (var b = 0; b < names.length; b++) {
        if (names[b].toLowerCase() === raw.active.toLowerCase()) {
          active = names[b];
          if (open.indexOf(active) === -1) open.push(active);
          break;
        }
      }
    }
    var name = typeof raw.name === "string" ? raw.name.trim().slice(0, MAX_WORKSPACE_NAME) : "";
    var stdin = typeof raw.stdin === "string" ? raw.stdin : "";
    if (byteLength(stdin) > MAX_STDIN_BYTES) return null;
    var layout = normalizeSidebarState(raw);
    return {
      schema: SCHEMA_VERSION,
      name: name || "Playground",
      files: files,
      open: open,
      active: active,
      dialect: DIALECTS.indexOf(raw.dialect) !== -1 ? raw.dialect : "auto",
      stdin: stdin,
      layout: {
        sideWidth: layout.sideWidth,
        rightWidth: layout.rightWidth,
        sideCollapsed: layout.sideCollapsed,
        rightCollapsed: layout.rightCollapsed,
        activePanel: layout.activePanel,
        mobilePane: layout.mobilePane
      },
      settings: { wrap: layout.wrap, minimap: layout.minimap }
    };
  }

  function storedPayload(state) {
    var layout = state.layout || {};
    var settings = state.settings || {};
    return {
      schema: SCHEMA_VERSION,
      name: String(state.name || "Playground"),
      files: cloneFiles(state.files || []),
      open: (state.open || []).slice(),
      active: state.active,
      dialect: DIALECTS.indexOf(state.dialect) !== -1 ? state.dialect : "auto",
      stdin: String(state.stdin == null ? "" : state.stdin),
      layout: {
        sideWidth: clamp(Number(layout.sideWidth), SIDE_MIN, SIDE_MAX),
        rightWidth: clamp(Number(layout.rightWidth), RIGHT_MIN, RIGHT_MAX),
        sideCollapsed: layout.sideCollapsed === true,
        rightCollapsed: layout.rightCollapsed === true,
        activePanel: PANELS.indexOf(layout.activePanel) !== -1 ? layout.activePanel : "output",
        mobilePane: PANES.indexOf(layout.mobilePane) !== -1 ? layout.mobilePane : "editor"
      },
      settings: {
        wrap: settings.wrap === true,
        minimap: settings.minimap !== false
      }
    };
  }

  function uniqueFromBase(base, existing, maxLength) {
    var limit = maxLength || MAX_NAME_LENGTH;
    if (!hasName(existing, base)) return normalizeFileName(base).name || base;
    var stem = base.replace(/\.krc$/i, "");
    for (var n = 2; n < 10000; n++) {
      var suffix = "-" + n;
      var room = limit - 4 - suffix.length;
      var candidate = stem.slice(0, Math.max(1, room)) + suffix + ".krc";
      if (!hasName(existing, candidate)) return candidate;
    }
    return base;
  }

  function uniqueFileName(desired, existing) {
    var checked = normalizeFileName(desired);
    var base = checked.ok ? checked.name : "file.krc";
    return uniqueFromBase(base, existing || []);
  }

  function copyName(name, existing) {
    var stem = String(name).replace(/\.krc$/i, "");
    return uniqueFromBase(stem + "-copy.krc", existing || []);
  }

  function newFileName(existing) {
    return uniqueFromBase("baru.krc", existing || []);
  }

  function examplesFileName(example, dialect, existing) {
    var base = (example && example.file) || (example && example.id ? example.id + ".krc" : "contoh.krc");
    var checked = normalizeFileName(base);
    base = checked.ok ? checked.name : "contoh.krc";
    if (!hasName(existing || [], base)) return base;
    var stem = base.replace(/\.krc$/i, "");
    var withDialect = uniqueFromBase(stem + "-" + dialect + ".krc", existing || []);
    if (!hasName(existing || [], withDialect)) return withDialect;
    return uniqueFromBase(base, existing || []);
  }

  function projectFromState(state) {
    return {
      format: PROJECT_FORMAT,
      version: SCHEMA_VERSION,
      workspace: { name: String(state.name || "Playground").slice(0, MAX_WORKSPACE_NAME) },
      files: cloneFiles(state.files || []),
      active: state.active,
      dialect: DIALECTS.indexOf(state.dialect) !== -1 ? state.dialect : "auto",
      stdin: String(state.stdin == null ? "" : state.stdin)
    };
  }

  function serializeProject(state) {
    return JSON.stringify(projectFromState(state), null, 2) + "\n";
  }

  function parseProject(text) {
    var raw;
    try {
      raw = JSON.parse(String(text));
    } catch (err) {
      return { ok: false, project: null, errors: ["json"] };
    }
    return validateProject(raw);
  }

  function validateProject(raw) {
    var errors = [];
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
      return { ok: false, project: null, errors: ["format"] };
    }
    if (raw.format !== PROJECT_FORMAT) errors.push("format");
    if (Number(raw.version) !== SCHEMA_VERSION) errors.push("version");
    var name = "";
    if (!raw.workspace || typeof raw.workspace !== "object" || Array.isArray(raw.workspace) ||
        typeof raw.workspace.name !== "string") {
      errors.push("workspace_name");
    } else {
      name = raw.workspace.name.trim().slice(0, MAX_WORKSPACE_NAME) || "Playground";
    }
    var checked = validateFiles(raw.files);
    if (!checked.ok) {
      fileErrorCodes(checked.errors).forEach(function (code) {
        errors.push(code);
      });
    }
    if (typeof raw.stdin !== "string") {
      errors.push("stdin");
    } else if (byteLength(raw.stdin) > MAX_STDIN_BYTES) {
      errors.push("stdin_size");
    }
    if (DIALECTS.indexOf(raw.dialect) === -1) errors.push("dialect");
    var files = checked.ok ? checked.files : [];
    var matched = activeMatch(files, raw.active);
    if (!matched) errors.push("active");
    if (errors.length) {
      return { ok: false, project: null, errors: errors };
    }
    return {
      ok: true,
      project: {
        format: PROJECT_FORMAT,
        version: SCHEMA_VERSION,
        workspace: { name: name },
        files: files,
        active: matched,
        dialect: raw.dialect,
        stdin: raw.stdin
      },
      errors: []
    };
  }

  function applyProject(state, project) {
    var files = cloneFiles(project.files);
    var names = files.map(function (file) { return file.name; });
    var open = state && Array.isArray(state.open)
      ? state.open.filter(function (name) { return names.indexOf(name) !== -1; })
      : [];
    if (open.indexOf(project.active) === -1) open.push(project.active);
    if (!open.length) open.push(project.active);
    return {
      schema: SCHEMA_VERSION,
      name: project.workspace && project.workspace.name ? project.workspace.name : "Playground",
      files: files,
      open: open,
      active: project.active,
      dialect: project.dialect,
      stdin: project.stdin,
      layout: state && state.layout ? state.layout : defaultLayout(),
      settings: state && state.settings ? state.settings : defaultSettings()
    };
  }

  function encodeShare(state) {
    if (!LZ || typeof LZ.compressToEncodedURIComponent !== "function") {
      return { ok: false, errors: ["codec"] };
    }
    var checked = validateFiles(state && state.files);
    if (!checked.ok) return { ok: false, errors: fileErrorCodes(checked.errors) };
    var stdin = typeof state.stdin === "string" ? state.stdin : "";
    if (byteLength(stdin) > MAX_STDIN_BYTES) {
      return { ok: false, errors: ["stdin_size"] };
    }
    var active = activeMatch(checked.files, state.active);
    if (!active) return { ok: false, errors: ["active"] };
    var name = typeof state.name === "string"
      ? state.name.trim().slice(0, MAX_WORKSPACE_NAME) : "";
    var payload = {
      v: SHARE_VERSION,
      n: name || "Playground",
      a: active,
      d: DIALECTS.indexOf(state.dialect) !== -1 ? state.dialect : "auto",
      i: stdin,
      f: checked.files.map(function (file) { return [file.name, file.code]; })
    };
    var token;
    try {
      token = LZ.compressToEncodedURIComponent(JSON.stringify(payload));
    } catch (err) {
      return { ok: false, errors: ["codec"] };
    }
    if (typeof token !== "string" || !token) return { ok: false, errors: ["codec"] };
    if (token.length > SHARE_MAX_CHARS) {
      return { ok: false, errors: ["too_large"], chars: token.length };
    }
    return {
      ok: true,
      token: token,
      chars: token.length,
      warn: token.length > SHARE_WARN_CHARS,
      errors: []
    };
  }

  function decodeShare(token) {
    if (!LZ || typeof LZ.decompressFromEncodedURIComponent !== "function") {
      return { ok: false, project: null, errors: ["codec"] };
    }
    if (typeof token !== "string") return { ok: false, project: null, errors: ["token"] };
    token = token.trim();
    if (!token || token.length > SHARE_MAX_CHARS) {
      return { ok: false, project: null, errors: ["token"] };
    }
    var json = "";
    try {
      json = LZ.decompressFromEncodedURIComponent(token);
    } catch (err) {
      json = "";
    }
    if (typeof json !== "string" || !json) {
      return { ok: false, project: null, errors: ["token"] };
    }
    var raw;
    try {
      raw = JSON.parse(json);
    } catch (err) {
      return { ok: false, project: null, errors: ["json"] };
    }
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
      return { ok: false, project: null, errors: ["format"] };
    }
    var errors = [];
    if (Number(raw.v) !== SHARE_VERSION) errors.push("version");
    var name = "";
    if (typeof raw.n !== "string") errors.push("workspace_name");
    else name = raw.n.trim().slice(0, MAX_WORKSPACE_NAME) || "Playground";
    if (DIALECTS.indexOf(raw.d) === -1) errors.push("dialect");
    var stdin = "";
    if (typeof raw.i !== "string") {
      errors.push("stdin");
    } else {
      stdin = raw.i;
      if (byteLength(stdin) > MAX_STDIN_BYTES) errors.push("stdin_size");
    }
    var files = [];
    if (!Array.isArray(raw.f)) {
      errors.push("files.type");
    } else if (!raw.f.length) {
      errors.push("files.empty");
    } else if (raw.f.length > MAX_FILES) {
      errors.push("files.limit");
    } else {
      var mapped = [];
      var malformed = false;
      raw.f.forEach(function (item) {
        if (!Array.isArray(item) || item.length !== 2 ||
            typeof item[0] !== "string" || typeof item[1] !== "string") {
          malformed = true;
          return;
        }
        mapped.push({ name: item[0], code: item[1] });
      });
      if (malformed) errors.push("file.type");
      var checked = validateFiles(mapped);
      if (!checked.ok) {
        fileErrorCodes(checked.errors).forEach(function (code) { errors.push(code); });
      } else if (!malformed) {
        files = checked.files;
      }
    }
    var matched = activeMatch(files, raw.a);
    if (!matched) errors.push("active");
    errors = dedupe(errors);
    if (errors.length) return { ok: false, project: null, errors: errors };
    return {
      ok: true,
      errors: [],
      project: {
        format: PROJECT_FORMAT,
        version: SCHEMA_VERSION,
        workspace: { name: name },
        files: files,
        active: matched,
        dialect: raw.d,
        stdin: stdin
      }
    };
  }

  function extractShareToken(hash) {
    var text = String(hash == null ? "" : hash);
    if (text.charAt(0) === "#") text = text.slice(1);
    if (!text) return "";
    var parts = text.split("&");
    for (var i = 0; i < parts.length; i++) {
      if (parts[i].indexOf("w=") === 0) return parts[i].slice(2);
    }
    return "";
  }

  function zipManifest(state, files, active) {
    var name = typeof state.name === "string"
      ? state.name.trim().slice(0, MAX_WORKSPACE_NAME) : "";
    return {
      format: PROJECT_FORMAT,
      version: SCHEMA_VERSION,
      workspace: { name: name || "Playground" },
      files: files.map(function (file) { return file.name; }),
      active: active,
      dialect: DIALECTS.indexOf(state.dialect) !== -1 ? state.dialect : "auto",
      stdin: typeof state.stdin === "string" ? state.stdin : ""
    };
  }

  function buildZip(state) {
    if (!FFLATE || typeof FFLATE.zipSync !== "function" || typeof FFLATE.strToU8 !== "function") {
      return { ok: false, bytes: null, errors: ["codec"] };
    }
    var checked = validateFiles(state && state.files);
    if (!checked.ok) return { ok: false, bytes: null, errors: fileErrorCodes(checked.errors) };
    var stdin = typeof state.stdin === "string" ? state.stdin : "";
    if (byteLength(stdin) > MAX_STDIN_BYTES) {
      return { ok: false, bytes: null, errors: ["stdin_size"] };
    }
    var active = activeMatch(checked.files, state.active);
    if (!active) return { ok: false, bytes: null, errors: ["active"] };
    var manifest = zipManifest(state, checked.files, active);
    var entries = {};
    entries["project.json"] = FFLATE.strToU8(JSON.stringify(manifest, null, 2) + "\n");
    checked.files.forEach(function (file) {
      entries[file.name] = FFLATE.strToU8(file.code);
    });
    var bytes;
    try {
      bytes = FFLATE.zipSync(entries, { level: 6, mtime: new Date(ZIP_MTIME.getTime()) });
    } catch (err) {
      return { ok: false, bytes: null, errors: ["corrupt"] };
    }
    return { ok: true, bytes: bytes, errors: [], files: checked.files.length };
  }

  function parseZip(input) {
    if (!FFLATE || typeof FFLATE.unzipSync !== "function" || typeof FFLATE.strFromU8 !== "function") {
      return { ok: false, project: null, errors: ["codec"] };
    }
    var bytes;
    if (typeof Uint8Array !== "undefined" && input instanceof Uint8Array) {
      bytes = input;
    } else if (typeof ArrayBuffer !== "undefined" && input instanceof ArrayBuffer) {
      bytes = new Uint8Array(input);
    } else {
      return { ok: false, project: null, errors: ["corrupt"] };
    }
    if (!bytes.length) return { ok: false, project: null, errors: ["corrupt"] };
    if (bytes.length > MAX_ZIP_BYTES) return { ok: false, project: null, errors: ["size"] };

    var errors = [];
    var seen = {};
    var count = 0;
    var total = 0;
    var extracted;
    try {
      extracted = FFLATE.unzipSync(bytes, {
        filter: function (file) {
          var name = file && typeof file.name === "string" ? file.name : "";
          count += 1;
          if (count > MAX_ZIP_ENTRIES) { errors.push("entries"); return false; }
          if (!name || /[\\/\u0000-\u001f\u007f:]/.test(name) || name === "." || name === "..") {
            errors.push("path");
            return false;
          }
          var lower = name.toLowerCase();
          if (lower !== "project.json" && lower.slice(-4) !== ".krc") {
            errors.push("entry");
            return false;
          }
          if (seen[lower]) { errors.push("duplicate"); return false; }
          seen[lower] = true;
          if (file.compression !== 0 && file.compression !== 8) {
            errors.push("compression");
            return false;
          }
          var declared = Number(file.originalSize);
          if (!isFinite(declared) || declared < 0) { errors.push("corrupt"); return false; }
          var limit = lower === "project.json" ? MAX_MANIFEST_BYTES : MAX_FILE_BYTES;
          if (declared > limit) {
            errors.push(lower === "project.json" ? "manifest" : "file.size");
            return false;
          }
          total += declared;
          if (total > MAX_TOTAL_BYTES + MAX_MANIFEST_BYTES) { errors.push("total"); return false; }
          return true;
        }
      });
    } catch (err) {
      errors.push("corrupt");
      return { ok: false, project: null, errors: dedupe(errors) };
    }
    if (errors.length) return { ok: false, project: null, errors: dedupe(errors) };

    var names = Object.keys(extracted || {});
    var manifestKey = null;
    var codeEntries = [];
    names.forEach(function (name) {
      if (name.toLowerCase() === "project.json") manifestKey = name;
      else codeEntries.push({ name: name, bytes: extracted[name] });
    });
    if (!manifestKey) return { ok: false, project: null, errors: ["missing"] };

    var manifestText;
    try {
      manifestText = FFLATE.strFromU8(extracted[manifestKey]);
    } catch (err) {
      return { ok: false, project: null, errors: ["manifest"] };
    }
    if (byteLength(manifestText) > MAX_MANIFEST_BYTES) {
      return { ok: false, project: null, errors: ["manifest"] };
    }
    var raw;
    try {
      raw = JSON.parse(manifestText);
    } catch (err) {
      return { ok: false, project: null, errors: ["json"] };
    }
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
      return { ok: false, project: null, errors: ["manifest"] };
    }
    if (raw.format !== PROJECT_FORMAT) errors.push("format");
    if (Number(raw.version) !== SCHEMA_VERSION) errors.push("version");
    var wsName = "Playground";
    if (!raw.workspace || typeof raw.workspace !== "object" || Array.isArray(raw.workspace) ||
        typeof raw.workspace.name !== "string") {
      errors.push("workspace_name");
    } else {
      wsName = raw.workspace.name.trim().slice(0, MAX_WORKSPACE_NAME) || "Playground";
    }
    if (DIALECTS.indexOf(raw.dialect) === -1) errors.push("dialect");
    var stdin = "";
    if (typeof raw.stdin !== "string") {
      errors.push("stdin");
    } else {
      stdin = raw.stdin;
      if (byteLength(stdin) > MAX_STDIN_BYTES) errors.push("stdin_size");
    }

    var listed = [];
    if (!Array.isArray(raw.files)) {
      errors.push("manifest");
    } else if (!raw.files.length) {
      errors.push("files.empty");
    } else if (raw.files.length > MAX_FILES) {
      errors.push("files.limit");
    } else {
      raw.files.forEach(function (item) {
        if (typeof item !== "string") { errors.push("manifest"); return; }
        var checked = normalizeFileName(item);
        if (!checked.ok) { errors.push("file.name"); return; }
        if (hasName(listed, checked.name)) { errors.push("file.name.duplicate"); return; }
        listed.push(checked.name);
      });
    }

    var byLower = {};
    codeEntries.forEach(function (entry) {
      var lower = entry.name.toLowerCase();
      var checked = normalizeFileName(entry.name);
      if (!checked.ok) { errors.push("file.name"); return; }
      byLower[lower] = { name: checked.name, bytes: entry.bytes };
    });
    var files = [];
    listed.forEach(function (name) {
      var entry = byLower[name.toLowerCase()];
      if (!entry) { errors.push("missing"); return; }
      var code;
      try {
        code = FFLATE.strFromU8(entry.bytes);
      } catch (err) {
        errors.push("corrupt");
        return;
      }
      if (byteLength(code) > MAX_FILE_BYTES) { errors.push("file.size"); return; }
      files.push({ name: entry.name, code: code });
    });
    if (Object.keys(byLower).length !== listed.length) errors.push("extra");
    var matched = activeMatch(files, raw.active);
    if (!matched) errors.push("active");
    if (files.length) {
      var checkedFiles = validateFiles(files);
      if (!checkedFiles.ok) {
        fileErrorCodes(checkedFiles.errors).forEach(function (code) { errors.push(code); });
      }
    }
    errors = dedupe(errors);
    if (errors.length) return { ok: false, project: null, errors: errors };
    return {
      ok: true,
      errors: [],
      project: {
        format: PROJECT_FORMAT,
        version: SCHEMA_VERSION,
        workspace: { name: wsName },
        files: files,
        active: matched,
        dialect: raw.dialect,
        stdin: stdin
      }
    };
  }

  function fileNameFromWorkspaceName(name) {
    var safe = String(name || "playground").trim().replace(/[\\/:*?"<>|\u0000-\u001f]+/g, "-")
      .replace(/\s+/g, "-").replace(/^-+|-+$/g, "");
    return (safe || "playground").slice(0, 48);
  }

  return {
    SCHEMA_VERSION: SCHEMA_VERSION,
    PROJECT_FORMAT: PROJECT_FORMAT,
    LIMITS: {
      MAX_FILES: MAX_FILES,
      MAX_FILE_BYTES: MAX_FILE_BYTES,
      MAX_TOTAL_BYTES: MAX_TOTAL_BYTES,
      MAX_NAME_LENGTH: MAX_NAME_LENGTH,
      MAX_WORKSPACE_NAME: MAX_WORKSPACE_NAME,
      MAX_STDIN_BYTES: MAX_STDIN_BYTES,
      SIDE_MIN: SIDE_MIN,
      SIDE_MAX: SIDE_MAX,
      RIGHT_MIN: RIGHT_MIN,
      RIGHT_MAX: RIGHT_MAX,
      MAX_ZIP_BYTES: MAX_ZIP_BYTES,
      MAX_ZIP_ENTRIES: MAX_ZIP_ENTRIES,
      MAX_MANIFEST_BYTES: MAX_MANIFEST_BYTES,
      SHARE_WARN_CHARS: SHARE_WARN_CHARS,
      SHARE_MAX_CHARS: SHARE_MAX_CHARS
    },
    SHARE_VERSION: SHARE_VERSION,
    DIALECTS: DIALECTS,
    byteLength: byteLength,
    normalizeFileName: normalizeFileName,
    validateFileName: validateFileName,
    validateFiles: validateFiles,
    normalizeState: normalizeState,
    storedPayload: storedPayload,
    defaultWorkspace: defaultWorkspace,
    starterSnippet: starterSnippet,
    exampleCode: exampleCode,
    uniqueFileName: uniqueFileName,
    copyName: copyName,
    newFileName: newFileName,
    examplesFileName: examplesFileName,
    projectFromState: projectFromState,
    serializeProject: serializeProject,
    parseProject: parseProject,
    validateProject: validateProject,
    applyProject: applyProject,
    encodeShare: encodeShare,
    decodeShare: decodeShare,
    extractShareToken: extractShareToken,
    buildZip: buildZip,
    parseZip: parseZip,
    fileNameFromWorkspaceName: fileNameFromWorkspaceName,
    hasName: hasName
  };
});
