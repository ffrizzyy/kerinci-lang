(function () {
  "use strict";

  var DATA = window.KRC_EXAMPLES || null;
  var html = document.documentElement;
  var STORAGE_THEME = "kerincilang-theme";
  var STORAGE_LANG = "kerincilang-lang";

  var META = {
    en: {
      title: "KerinciLang — write and run Kerinci code in your browser",
      desc: "A programming language in Kerinci words with six approved dialects. Write and run code in your browser, or download the app.",
      copied: "Copied",
      copy: "Copy",
      copyStatus: "Code copied to clipboard",
      copyFailed: "Could not copy. Select the code and copy it manually.",
      themeToDark: "Switch to dark theme",
      themeToLight: "Switch to light theme"
    },
    id: {
      title: "KerinciLang — tulis dan jalankan kode Kerinci di peramban",
      desc: "Bahasa pemrograman dengan kata-kata Kerinci dan enam dialek resmi. Tulis dan jalankan kode di peramban, atau unduh aplikasinya.",
      copied: "Tersalin",
      copy: "Salin",
      copyStatus: "Kode disalin ke papan klip",
      copyFailed: "Tidak bisa menyalin. Pilih kode lalu salin secara manual.",
      themeToDark: "Ganti ke tema gelap",
      themeToLight: "Ganti ke tema terang"
    }
  };

  function readStore(key) {
    try { return window.localStorage.getItem(key); } catch (err) { return null; }
  }
  function writeStore(key, value) {
    try { window.localStorage.setItem(key, value); } catch (err) { /* private mode */ }
  }

  var storedLang = readStore(STORAGE_LANG);
  var browserLang = (navigator.language || "").toLowerCase();
  var lang = (storedLang === "en" || storedLang === "id") ? storedLang
    : (browserLang.indexOf("id") === 0 ? "id" : "en");

  var storedTheme = readStore(STORAGE_THEME);
  var theme = storedTheme === "dark" ? "dark" : "light";

  var themeBtn = document.getElementById("theme-btn");
  var themeMeta = document.getElementById("theme-meta");
  var langBtns = Array.prototype.slice.call(document.querySelectorAll(".langseg button"));
  var copyBtn = document.getElementById("copy-btn");
  var copyLabel = document.getElementById("copy-label");
  var copyStatus = document.getElementById("copy-status");
  var fileChip = document.getElementById("file-chip");
  var sourceLink = document.getElementById("source-link");
  var tabs = Array.prototype.slice.call(document.querySelectorAll(".tab"));
  var panels = Array.prototype.slice.call(document.querySelectorAll(".example-panel"));
  var dialectBtns = Array.prototype.slice.call(document.querySelectorAll(".dialect-seg button"));
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".nav a[href^='#']"));
  var navSections = navLinks.map(function (link) {
    return document.getElementById(link.getAttribute("href").slice(1));
  }).filter(Boolean);

  var currentExample = "contoh";
  var currentDialect = "siulak";
  var copiedTimer = null;
  var isCopied = false;
  var highlighters = {};

  function findExample(id) {
    if (!DATA || !DATA.examples) return null;
    for (var i = 0; i < DATA.examples.length; i++) {
      if (DATA.examples[i].id === id) return DATA.examples[i];
    }
    return null;
  }

  function updateThemeButton() {
    if (!themeBtn) return;
    var dark = theme === "dark";
    var label = dark ? META[lang].themeToLight : META[lang].themeToDark;
    themeBtn.setAttribute("aria-label", label);
    themeBtn.setAttribute("title", label);
    themeBtn.setAttribute("aria-pressed", dark ? "true" : "false");
  }

  function updateCopyLabel() {
    if (!copyLabel) return;
    if (isCopied) {
      copyLabel.textContent = META[lang].copied;
    } else {
      var value = copyLabel.getAttribute("data-" + lang);
      copyLabel.textContent = value || META[lang].copy;
    }
  }

  function markExternalLinks() {
    Array.prototype.forEach.call(
      document.querySelectorAll('a[target="_blank"]'),
      function (link) {
        if (link.querySelector(".ext-note")) return;
        var note = document.createElement("span");
        note.className = "sr-only ext-note";
        note.setAttribute("data-en", " (opens in a new tab)");
        note.setAttribute("data-id", " (membuka tab baru)");
        link.appendChild(note);
      });
  }

  function labelScrollables() {
    Array.prototype.forEach.call(document.querySelectorAll(".pane"), function (pane) {
      var pre = pane.querySelector("pre.code, pre.output");
      var label = pane.querySelector(".pane-head span[data-en]");
      if (!pre || !label) return;
      pre.setAttribute("role", "group");
      pre.setAttribute("aria-label", label.textContent.trim());
    });
  }

  var navFrame = null;
  function updateCurrentSection() {
    if (!navSections.length) return;
    var marker = window.scrollY + Math.min(window.innerHeight * 0.22, 180);
    var current = navSections[0];
    var atBottom = window.scrollY + window.innerHeight >=
      document.documentElement.scrollHeight - 2;
    if (atBottom) {
      current = navSections[navSections.length - 1];
    } else {
      navSections.forEach(function (section) {
        if (section.getBoundingClientRect().top + window.scrollY <= marker) {
          current = section;
        }
      });
    }
    navLinks.forEach(function (link) {
      if (link.getAttribute("href") === "#" + current.id) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  function scheduleNavUpdate() {
    if (navFrame !== null) return;
    navFrame = window.requestAnimationFrame(function () {
      navFrame = null;
      updateCurrentSection();
    });
  }

  var themeSwitchFrame = null;

  function setThemeNow(value) {
    var root = document.documentElement;
    root.classList.add("theme-switching");
    root.setAttribute("data-theme", value);
    if (themeSwitchFrame !== null) window.cancelAnimationFrame(themeSwitchFrame);
    themeSwitchFrame = window.requestAnimationFrame(function () {
      themeSwitchFrame = window.requestAnimationFrame(function () {
        themeSwitchFrame = null;
        root.classList.remove("theme-switching");
      });
    });
  }

  function applyTheme(next, persist) {
    theme = next === "dark" ? "dark" : "light";
    setThemeNow(theme);
    if (themeMeta) themeMeta.setAttribute("content", theme === "dark" ? "#0F1209" : "#F7F1E1");
    updateThemeButton();
    if (persist) writeStore(STORAGE_THEME, theme);
  }

  function pageMeta(kind, fallback) {
    var value = document.body && document.body.getAttribute("data-page-" + kind + "-" + lang);
    return value || fallback;
  }

  function applyLanguage(next, persist) {
    lang = next === "id" ? "id" : "en";
    html.setAttribute("lang", lang);
    document.title = pageMeta("title", META[lang].title);
    var desc = document.getElementById("meta-desc");
    if (desc) desc.setAttribute("content", pageMeta("desc", META[lang].desc));

    Array.prototype.forEach.call(document.querySelectorAll("[data-en][data-id]"), function (el) {
      var value = el.getAttribute("data-" + lang);
      if (value !== null) el.textContent = value;
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-en-aria][data-id-aria]"), function (el) {
      var value = el.getAttribute("data-" + lang + "-aria");
      if (value !== null) el.setAttribute("aria-label", value);
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-en-title][data-id-title]"), function (el) {
      var value = el.getAttribute("data-" + lang + "-title");
      if (value !== null) el.setAttribute("title", value);
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-en-alt][data-id-alt]"), function (el) {
      var value = el.getAttribute("data-" + lang + "-alt");
      if (value !== null) el.setAttribute("alt", value);
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-en-href][data-id-href]"), function (el) {
      var value = el.getAttribute("data-" + lang + "-href");
      if (value !== null) el.setAttribute("href", value);
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-en-placeholder][data-id-placeholder]"), function (el) {
      var value = el.getAttribute("data-" + lang + "-placeholder");
      if (value !== null) el.setAttribute("placeholder", value);
    });
    langBtns.forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-lang") === lang ? "true" : "false");
    });
    updateThemeButton();
    updateCopyLabel();
    labelScrollables();
    if (persist) writeStore(STORAGE_LANG, lang);
    try {
      html.dispatchEvent(new CustomEvent("kerincilang:language", {
        detail: { lang: lang }, bubbles: true
      }));
    } catch (err) { /* very old browsers */ }
  }

  function escapeHtml(text) {
    return String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function regexAlt(words) {
    return words.map(function (word) {
      return word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    }).join("|");
  }

  function buildHighlighter(info) {
    var keywords = (info.keywords || []).slice().sort(function (a, b) { return b.length - a.length; });
    var builtins = (info.builtins || []).slice().sort(function (a, b) { return b.length - a.length; });
    var kwRe = keywords.length ? new RegExp("^(?:" + regexAlt(keywords) + ")$") : null;
    var fnRe = builtins.length ? new RegExp("^(?:" + regexAlt(builtins) + ")$") : null;
    return function (code) {
      var re = /("(?:\\.|[^"\\])*")|(#[^\n]*)|(\b\d+(?:\.\d+)?\b)|([A-Za-z_][A-Za-z0-9_]*)|([\s\S])/g;
      var out = "";
      var match;
      while ((match = re.exec(code)) !== null) {
        if (match[1] !== undefined) {
          out += '<span class="tok-str">' + escapeHtml(match[1]) + "</span>";
        } else if (match[2] !== undefined) {
          out += '<span class="tok-com">' + escapeHtml(match[2]) + "</span>";
        } else if (match[3] !== undefined) {
          out += '<span class="tok-num">' + escapeHtml(match[3]) + "</span>";
        } else if (match[4] !== undefined) {
          var word = match[4];
          if (kwRe && kwRe.test(word)) {
            out += '<span class="tok-kw">' + escapeHtml(word) + "</span>";
          } else if (fnRe && fnRe.test(word)) {
            out += '<span class="tok-fn">' + escapeHtml(word) + "</span>";
          } else {
            out += escapeHtml(word);
          }
        } else {
          out += escapeHtml(match[5]);
        }
      }
      return out;
    };
  }

  function highlight(code, dialect) {
    var info = DATA && DATA.dialects ? DATA.dialects[dialect] : null;
    if (!info) return escapeHtml(code);
    if (!highlighters[dialect]) highlighters[dialect] = buildHighlighter(info);
    return highlighters[dialect](code);
  }

  function outputHtml(text) {
    var lines = String(text).replace(/\n$/, "").split("\n");
    return lines.map(function (line, index) {
      var safe = escapeHtml(line);
      if (safe === "") safe = " ";
      return '<span class="out-line" style="--n:' + index + '">' + safe + "</span>";
    }).join("\n");
  }

  function renderExample(exampleId, dialect) {
    var example = findExample(exampleId);
    if (!example) return;
    var variant = example.dialects[dialect] || example.dialects.siulak;
    if (!variant) return;
    var codeEl = document.getElementById("code-" + exampleId);
    var outEl = document.getElementById("out-" + exampleId);
    if (codeEl) codeEl.innerHTML = highlight(String(variant.code).replace(/\n$/, ""), dialect);
    if (outEl) outEl.innerHTML = outputHtml(variant.output || "");
  }

  function updateViewer() {
    var example = findExample(currentExample);
    if (fileChip && example) fileChip.textContent = example.file;
    if (sourceLink && example) {
      sourceLink.setAttribute("href", "https://github.com/ffrizzyy/kerinci-lang/blob/main/" + example.source);
    }
    dialectBtns.forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-dialect") === currentDialect ? "true" : "false");
    });
  }

  function resetCopyState() {
    if (copiedTimer) {
      window.clearTimeout(copiedTimer);
      copiedTimer = null;
    }
    isCopied = false;
    if (copyBtn) copyBtn.classList.remove("copied");
    updateCopyLabel();
  }

  function activateTab(exampleId, focusTab) {
    if (!findExample(exampleId)) return;
    currentExample = exampleId;
    tabs.forEach(function (tab) {
      var on = tab.getAttribute("data-example") === exampleId;
      tab.setAttribute("aria-selected", on ? "true" : "false");
      tab.tabIndex = on ? 0 : -1;
      if (on && focusTab) tab.focus();
    });
    panels.forEach(function (panel) {
      panel.classList.toggle("is-active", panel.getAttribute("data-example") === exampleId);
    });
    resetCopyState();
    updateViewer();
    renderExample(currentExample, currentDialect);
  }

  function fallbackCopy(text) {
    return new Promise(function (resolve, reject) {
      var area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.left = "-9999px";
      area.style.top = "0";
      document.body.appendChild(area);
      area.select();
      var ok = false;
      try { ok = document.execCommand("copy"); } catch (err) { ok = false; }
      document.body.removeChild(area);
      if (ok) resolve(); else reject(new Error("copy failed"));
    });
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).catch(function () {
        return fallbackCopy(text);
      });
    }
    return fallbackCopy(text);
  }

  langBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyLanguage(btn.getAttribute("data-lang"), true);
    });
  });

  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      applyTheme(theme === "dark" ? "light" : "dark", true);
    });
  }

  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      activateTab(tab.getAttribute("data-example"), false);
    });
  });

  var tablist = document.querySelector('[role="tablist"]');
  if (tablist) {
    tablist.addEventListener("keydown", function (event) {
      var key = event.key;
      if (key !== "ArrowRight" && key !== "ArrowLeft" && key !== "ArrowDown" &&
          key !== "ArrowUp" && key !== "Home" && key !== "End") return;
      var currentIndex = tabs.indexOf(document.activeElement);
      if (currentIndex === -1) currentIndex = tabs.indexOf(document.getElementById("tab-" + currentExample));
      if (currentIndex === -1) return;
      event.preventDefault();
      var nextIndex = currentIndex;
      if (key === "ArrowRight" || key === "ArrowDown") nextIndex = (currentIndex + 1) % tabs.length;
      if (key === "ArrowLeft" || key === "ArrowUp") nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
      if (key === "Home") nextIndex = 0;
      if (key === "End") nextIndex = tabs.length - 1;
      activateTab(tabs[nextIndex].getAttribute("data-example"), true);
    });
  }

  dialectBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var dialect = btn.getAttribute("data-dialect");
      if (!DATA || !DATA.dialects || !DATA.dialects[dialect]) return;
      if (dialect === currentDialect) return;
      currentDialect = dialect;
      resetCopyState();
      updateViewer();
      renderExample(currentExample, currentDialect);
    });
  });

  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      var example = findExample(currentExample);
      if (!example) return;
      var variant = example.dialects[currentDialect] || example.dialects.siulak;
      if (!variant) return;
      copyText(variant.code).then(function () {
        isCopied = true;
        copyBtn.classList.add("copied");
        updateCopyLabel();
        if (copyStatus) copyStatus.textContent = META[lang].copyStatus;
        if (copiedTimer) window.clearTimeout(copiedTimer);
        copiedTimer = window.setTimeout(function () {
          isCopied = false;
          copyBtn.classList.remove("copied");
          updateCopyLabel();
          copiedTimer = null;
        }, 1800);
      }).catch(function () {
        if (copyStatus) copyStatus.textContent = META[lang].copyFailed;
      });
    });
  }

  function initReveal() {
    var els = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
    if (!els.length) return;
    if (!("IntersectionObserver" in window) ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      els.forEach(function (el) { el.classList.add("in"); });
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -40px 0px" });
    els.forEach(function (el) { observer.observe(el); });
  }

  window.addEventListener("scroll", scheduleNavUpdate, { passive: true });
  window.addEventListener("resize", scheduleNavUpdate);
  window.addEventListener("hashchange", scheduleNavUpdate);

  markExternalLinks();
  applyTheme(theme, false);
  applyLanguage(lang, false);
  if (DATA) {
    var initial = findExample(currentExample) ? currentExample : (DATA.examples[0] && DATA.examples[0].id);
    if (initial) activateTab(initial, false);
  }
  initReveal();
  updateCurrentSection();
})();
