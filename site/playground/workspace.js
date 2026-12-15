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
  var DIALECTS = ["auto", "siulak", "koto-payang", "rawang"];
  var PANELS = ["output", "input", "problems", "debugger"];
  var PANES = ["files", "editor", "input", "output", "problems", "debugger"];
  var SIDE_MIN = 190;
  var SIDE_MAX = 460;
  var RIGHT_MIN = 250;
  var RIGHT_MAX = 720;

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
      checked.errors.forEach(function (err) {
        var code = err.code;
        if (code === "files.empty" || code === "files.type" || code === "files.limit" ||
            code === "file.size" || code === "total.size" || code === "file.code" ||
            code === "file.type" || code === "file.name.duplicate" || code === "files.list") {
          errors.push(code);
        } else {
          errors.push("file.name");
        }
      });
    }
    if (typeof raw.stdin !== "string") {
      errors.push("stdin");
    } else if (byteLength(raw.stdin) > MAX_STDIN_BYTES) {
      errors.push("stdin_size");
    }
    if (DIALECTS.indexOf(raw.dialect) === -1) errors.push("dialect");
    var files = checked.ok ? checked.files : [];
    var active = typeof raw.active === "string" ? raw.active : "";
    var matched = "";
    for (var i = 0; i < files.length; i++) {
      if (files[i].name.toLowerCase() === active.toLowerCase()) { matched = files[i].name; break; }
    }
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
      RIGHT_MAX: RIGHT_MAX
    },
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
    fileNameFromWorkspaceName: fileNameFromWorkspaceName,
    hasName: hasName
  };
});
