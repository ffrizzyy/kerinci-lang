(function (root) {
  "use strict";

  var CM = root.KRC_CM || null;
  var mapsCache = null;
  var mapsData = null;

  var CARD_TEXT = {
    en: {
      canonical: "Canonical",
      arity: "Arity",
      example: "Example",
      spelling: "Dialect spelling",
      operator: "Symbol",
      keyword: "keyword",
      builtin: "built-in",
      operatorKind: "operator",
      typeKind: "type",
      modeKind: "mode",
      reservedKind: "reserved",
      legacy: "v0.5"
    },
    id: {
      canonical: "Kanonik",
      arity: "Jumlah argumen",
      example: "Contoh",
      spelling: "Ejaan dialek",
      operator: "Simbol",
      keyword: "kata kunci",
      builtin: "bawaan",
      operatorKind: "operator",
      typeKind: "tipe",
      modeKind: "mode",
      reservedKind: "cadangan",
      legacy: "v0.5"
    }
  };

  var PHRASES = {
    en: {},
    id: {
      "Control character": "Karakter kontrol",
      "Selection": "Pilihan",
      "Find": "Cari",
      "Replace": "Ganti",
      "next": "berikutnya",
      "previous": "sebelumnya",
      "all": "semua",
      "match case": "bedakan huruf",
      "by word": "kata utuh",
      "regexp": "regex",
      "replace": "ganti",
      "replace all": "ganti semua",
      "close": "tutup",
      "current match": "kecocokan saat ini",
      "replaced $ matches": "mengganti $ kecocokan",
      "replaced match on line $": "mengganti kecocokan di baris $",
      "Go to line": "Pergi ke baris",
      "go": "pergi",
      "Fold line": "Lipat baris",
      "Unfold line": "Buka lipatan baris",
      "folded code": "kode terlipat",
      "unfold": "buka",
      "Unfold": "Buka lipatan",
      "Fold": "Lipat",
      "to": "sampai",
      "Folded lines": "Baris terlipat",
      "Unfolded lines": "Baris terbuka"
    }
  };

  var SYMBOL_IDS = {
    "==": "op.eq",
    "!=": "op.ne",
    ">=": "op.ge",
    "<=": "op.le",
    ">": "op.gt",
    "<": "op.lt"
  };

  function escapeRegExp(text) {
    return String(text).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function headerDialect(code) {
    var first = String(code || "").split(/\r?\n/, 1)[0];
    var match = /^\s*#\s*dialek\s*:\s*([A-Za-z0-9_-]+)\s*$/.exec(first);
    return match ? match[1] : null;
  }

  function buildMaps(data) {
    if (mapsCache && mapsData === data) return mapsCache;
    var maps = {};
    var catalog = data.catalog || {};
    var glossary = data.glossary || {};

    function fromSource(key, name, words, operators, builtinList) {
      words = words || {};
      operators = operators || {};
      var info = {
        key: key,
        name: name,
        glossary: glossary,
        catalog: catalog,
        words: words,
        operators: operators,
        keywords: {},
        builtins: {},
        ops: {},
        idByWord: {},
        idToEntry: {},
        symbolEntries: {},
        symbolPattern: null
      };
      var id;
      for (id in words) {
        if (!Object.prototype.hasOwnProperty.call(words, id)) continue;
        var word = words[id];
        if (!word) continue;
        var ns = id.split(".")[0];
        var entry = {
          word: word,
          id: id,
          ns: ns,
          meta: catalog[id] || null,
          symbol: null
        };
        info.idByWord[word] = entry;
        info.idToEntry[id] = entry;
        if (ns === "kw" || ns === "reserved") {
          info.keywords[word] = entry;
        } else if (ns === "op") {
          info.ops[word] = entry;
        } else if (ns === "fn" || ns === "type" || ns === "mode") {
          info.builtins[word] = entry;
        }
      }
      Object.keys(operators).forEach(function (word) {
        var symbol = operators[word];
        var entry = info.idByWord[word];
        if (!entry) {
          for (var candidate in words) {
            if (Object.prototype.hasOwnProperty.call(words, candidate) && words[candidate] === word) {
              entry = info.idByWord[word];
              break;
            }
          }
        }
        if (entry) {
          entry.symbol = symbol;
          info.ops[word] = entry;
          delete info.builtins[word];
          delete info.keywords[word];
          info.symbolEntries[symbol] = { word: word, id: entry.id, ns: "op", meta: entry.meta, symbol: symbol, wordEntry: entry };
        }
      });
      Object.keys(SYMBOL_IDS).forEach(function (symbol) {
        if (info.symbolEntries[symbol]) return;
        var entry = info.idToEntry[SYMBOL_IDS[symbol]];
        if (entry) {
          info.symbolEntries[symbol] = { word: symbol, id: entry.id, ns: "op", meta: entry.meta, symbol: symbol, wordEntry: entry };
        }
      });
      (builtinList || []).forEach(function (word) {
        if (!word) return;
        var entry = info.idByWord[word];
        if (entry && entry.ns !== "kw" && entry.ns !== "reserved" && entry.ns !== "op") {
          info.builtins[word] = entry;
        }
      });
      info.beginWord = (words["kw.begin"] || "").trim();
      info.endWord = (words["kw.end"] || "").trim();
      info.ifWord = (words["kw.if"] || "").trim();
      info.elseWord = (words["kw.else"] || "").trim();

      var symbols = ["==", "!=", ">=", "<=", "&&", "||", "+", "-", "*", "/", "%", "=", ">", "<", "!", ":"];
      Object.keys(operators).forEach(function (word) {
        var sym = operators[word];
        if (sym && symbols.indexOf(sym) < 0) symbols.push(sym);
      });
      symbols.sort(function (a, b) { return b.length - a.length; });
      info.symbols = symbols;
      info.symbolPattern = new RegExp(symbols.map(escapeRegExp).join("|"));
      return info;
    }

    var legacy = data.legacy || {};
    maps.legacy = fromSource(
      "legacy",
      legacy.version ? "v" + legacy.version : "v0.5",
      legacy.words,
      legacy.operators,
      legacy.builtins
    );
    var dialects = data.dialects || {};
    Object.keys(dialects).forEach(function (code) {
      var dialect = dialects[code] || {};
      maps[code] = fromSource(code, dialect.name || code, dialect.words, dialect.operators, dialect.builtins);
    });
    maps._dialectOrder = Object.keys(dialects);
    mapsCache = maps;
    mapsData = data;
    return maps;
  }

  function resolveMode(data, code, picker) {
    var maps = buildMaps(data);
    var header = headerDialect(code);
    var key = "legacy";
    var headerValid = false;
    if (header && maps[header]) {
      key = header;
      headerValid = true;
    } else if (picker && picker !== "auto" && maps[picker]) {
      key = picker;
    }
    var conflict = !!(picker && picker !== "auto" && headerValid && header !== picker);
    return {
      key: key,
      info: maps[key],
      header: header,
      headerValid: headerValid,
      picker: picker || "auto",
      conflict: conflict
    };
  }

  function modeInfoFor(data, key) {
    var maps = buildMaps(data);
    return maps[key] || maps.legacy;
  }

  function describeWord(data, info, entry, lang, hoveredSymbol) {
    if (!entry) return null;
    var meta = entry.meta || null;
    var id = entry.id;
    var glossEntry = (data.glossary || {})[id] || null;
    var label = "";
    if (meta) {
      label = lang === "id" ? (meta.id_gloss || meta.en || "") : (meta.en || "");
    }
    var gloss = "";
    if (lang === "en") {
      gloss = glossEntry ? glossEntry.en : (meta ? (meta.en || "") : "");
    } else {
      gloss = glossEntry ? glossEntry.id : (meta ? (meta.id_gloss || "") : "");
    }
    if (!gloss) gloss = label;
    var special = hoveredSymbol || null;
    if (!special && entry.wordEntry && entry.wordEntry.symbol) special = entry.wordEntry.symbol;
    if (!special && entry.symbol) special = entry.symbol;

    var spellings = [];
    var maps = buildMaps(data);
    (maps._dialectOrder || []).forEach(function (key) {
      var m = maps[key];
      if (!m) return;
      var word = (m.words || {})[id];
      if (word) spellings.push({ key: key, name: m.name, word: word });
    });
    if (maps.legacy && (maps.legacy.words || {})[id]) {
      spellings.push({ key: "legacy", name: maps.legacy.name, word: maps.legacy.words[id] });
    }

    return {
      word: entry.word || entry.id,
      symbolWord: entry.wordEntry ? entry.wordEntry.word : null,
      id: id,
      namespace: entry.ns || "kw",
      label: label,
      gloss: gloss,
      description: lang === "en" && meta && meta.description && meta.description !== gloss ? meta.description : "",
      arity: meta ? meta.arity : null,
      example: meta ? meta.example || "" : "",
      symbol: special || entry.symbol || "",
      spellings: spellings,
      currentKey: info.key
    };
  }

  function kindLabel(ns, lang) {
    var text = CARD_TEXT[lang] || CARD_TEXT.en;
    if (ns === "fn" || ns === "builtin") return text.builtin;
    if (ns === "op") return text.operatorKind;
    if (ns === "type") return text.typeKind;
    if (ns === "mode") return text.modeKind;
    if (ns === "reserved") return text.reservedKind;
    return text.keyword;
  }

  function buildWordCard(desc, lang) {
    var text = CARD_TEXT[lang] || CARD_TEXT.en;
    var root = document.createElement("div");
    root.className = "krc-hover-card";

    var head = document.createElement("div");
    head.className = "krc-hover-head";
    var wordEl = document.createElement("strong");
    wordEl.className = "krc-hover-word";
    wordEl.textContent = desc.word;
    head.appendChild(wordEl);
    var kind = document.createElement("span");
    kind.className = "krc-hover-kind";
    kind.textContent = kindLabel(desc.namespace, lang);
    head.appendChild(kind);
    root.appendChild(head);

    var canon = document.createElement("div");
    canon.className = "krc-hover-canon";
    var labelSpan = document.createElement("span");
    labelSpan.textContent = text.canonical + ": ";
    canon.appendChild(labelSpan);
    var canonStrong = document.createElement("strong");
    canonStrong.textContent = desc.symbol && desc.namespace === "op" ? (desc.label || desc.id) : (desc.label || desc.id);
    canon.appendChild(canonStrong);
    var code = document.createElement("code");
    code.textContent = desc.id;
    canon.appendChild(code);
    root.appendChild(canon);

    if (desc.gloss && desc.gloss !== desc.label) {
      var gloss = document.createElement("p");
      gloss.className = "krc-hover-gloss";
      gloss.textContent = desc.gloss;
      root.appendChild(gloss);
    } else if (desc.gloss) {
      var glossSame = document.createElement("p");
      glossSame.className = "krc-hover-gloss";
      glossSame.textContent = desc.gloss;
      root.appendChild(glossSame);
    }
    if (desc.description && desc.description !== desc.gloss) {
      var description = document.createElement("p");
      description.className = "krc-hover-desc";
      description.textContent = desc.description;
      root.appendChild(description);
    }

    var facts = document.createElement("div");
    facts.className = "krc-hover-facts";
    if (desc.symbol && desc.namespace === "op") {
      facts.appendChild(factRow(text.operator, desc.symbol, true));
    }
    if (desc.arity !== null && desc.arity !== undefined) {
      facts.appendChild(factRow(text.arity, String(desc.arity), false));
    }
    if (desc.example) {
      facts.appendChild(factRow(text.example, desc.example, true));
    }
    if (facts.childNodes.length) root.appendChild(facts);

    if (desc.spellings && desc.spellings.length) {
      var spellTitle = document.createElement("div");
      spellTitle.className = "krc-hover-subtitle";
      spellTitle.textContent = text.spelling;
      root.appendChild(spellTitle);
      var spellList = document.createElement("ul");
      spellList.className = "krc-hover-spellings";
      desc.spellings.forEach(function (item) {
        var li = document.createElement("li");
        var name = document.createElement("span");
        name.textContent = item.name;
        li.appendChild(name);
        var word = document.createElement("code");
        word.textContent = item.word;
        li.appendChild(word);
        spellList.appendChild(li);
      });
      root.appendChild(spellList);
    }
    return root;
  }

  function factRow(label, value, mono) {
    var row = document.createElement("div");
    row.className = "krc-hover-fact";
    var key = document.createElement("span");
    key.textContent = label;
    row.appendChild(key);
    var val = document.createElement(mono ? "code" : "span");
    val.textContent = value;
    row.appendChild(val);
    return row;
  }

  function plainWordInfo(controller, lang) {
    if (!controller || !controller._view) return null;
    var v = controller._view;
    var pos = v.state.selection.main.head;
    var match = findEntryAtPos(v.state, pos, 0);
    if (!match && pos > 0) match = findEntryAtPos(v.state, pos - 1, -1);
    if (!match) return null;
    return describeWord(controller._data, match.info, match.entry, lang, match.symbol);
  }

  function tokenTable() {
    var tags = CM.tags;
    return {
      keyword: tags.keyword,
      builtin: tags.function(tags.variableName),
      operator: tags.operator,
      string: tags.string,
      number: tags.number,
      comment: tags.comment,
      variable: tags.variableName,
      punctuation: tags.punctuation
    };
  }

  function makeLanguage(info) {
    var language = CM.language;
    var symbols = info.symbolPattern;
    return language.StreamLanguage.define({
      name: "kerincilang-" + info.key,
      startState: function () { return {}; },
      tokenTable: tokenTable(),
      languageData: {
        commentTokens: { line: "#" },
        closeBrackets: { brackets: ["(", "[", "{", "\""] }
      },
      token: function (stream) {
        if (stream.eatSpace()) return null;
        var ch = stream.peek();
        if (ch === "#") {
          stream.skipToEnd();
          return "comment";
        }
        if (ch === "\"") {
          stream.next();
          var escaped = false;
          while (!stream.eol()) {
            var c = stream.next();
            if (escaped) { escaped = false; }
            else if (c === "\\") { escaped = true; }
            else if (c === "\"") { break; }
          }
          return "string";
        }
        if (ch >= "0" && ch <= "9") {
          stream.next();
          while (!stream.eol() && /[0-9._]/.test(stream.peek())) stream.next();
          return "number";
        }
        if (/[A-Za-z_]/.test(ch)) {
          stream.next();
          stream.eatWhile(/[A-Za-z0-9_]/);
          var word = stream.current();
          if (info.keywords[word]) return "keyword";
          if (info.ops[word]) return "operator";
          if (info.builtins[word]) return "builtin";
          return "variable";
        }
        if (symbols && stream.match(symbols)) return "operator";
        stream.next();
        if ("(){}[],;.:".indexOf(ch) >= 0) return "punctuation";
        return null;
      }
    });
  }

  function makeHighlightStyle() {
    var language = CM.language;
    var tags = CM.tags;
    return language.HighlightStyle.define([
      { tag: tags.keyword, color: "var(--tok-kw)", fontWeight: "700" },
      { tag: tags.function(tags.variableName), color: "var(--tok-fn)" },
      { tag: tags.operator, color: "var(--tok-op)" },
      { tag: tags.string, color: "var(--tok-str)" },
      { tag: tags.number, color: "var(--tok-num)" },
      { tag: tags.comment, color: "var(--tok-com)", fontStyle: "italic" },
      { tag: tags.variableName, color: "var(--tok-var)" },
      { tag: tags.punctuation, color: "var(--tok-punct)" },
      { tag: tags.invalid, color: "var(--coral)", textDecoration: "underline wavy" }
    ]);
  }

  function makeTheme(dark) {
    var theme = {
      "&": {
        height: "100%",
        backgroundColor: "var(--code-bg)",
        color: "var(--code-ink)",
        fontSize: "13.5px"
      },
      "&.cm-focused": { outline: "none" },
      ".cm-scroller": {
        fontFamily: "var(--mono)",
        lineHeight: "1.65",
        overflow: "auto"
      },
      ".cm-content": {
        caretColor: "var(--accent)",
        padding: "10px 0"
      },
      ".cm-line": { padding: "0 12px" },
      ".cm-gutters": {
        backgroundColor: "var(--code-gutter)",
        color: "var(--muted)",
        border: "none",
        borderRight: "1px solid var(--line)"
      },
      ".cm-lineNumbers .cm-gutterElement": { padding: "0 8px 0 10px", minWidth: "28px" },
      ".cm-foldGutter .cm-gutterElement": { padding: "0 4px", cursor: "pointer" },
      ".cm-breakpoint-gutter": { width: "18px", cursor: "pointer" },
      ".cm-breakpoint-gutter .cm-gutterElement": {
        padding: "0",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer"
      },
      ".cm-breakpoint-marker": { display: "flex", alignItems: "center", justifyContent: "center" },
      ".cm-breakpoint-dot": {
        display: "block",
        width: "9px",
        height: "9px",
        borderRadius: "50%",
        backgroundColor: "var(--coral)",
        boxShadow: "0 0 0 1px var(--code-bg)"
      },
      ".cm-debug-line": {
        backgroundColor: "var(--debug-line)",
        boxShadow: "inset 3px 0 0 var(--status-debug)"
      },
      ".cm-debug-line-error": {
        backgroundColor: "var(--debug-line-error)",
        boxShadow: "inset 3px 0 0 var(--coral)"
      },
      ".cm-activeLine": { backgroundColor: "var(--code-active-line)" },
      ".cm-activeLineGutter": { backgroundColor: "var(--code-active-line)", color: "var(--ink)" },
      ".cm-selectionBackground, &.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-content ::selection": {
        backgroundColor: "var(--code-selection)"
      },
      ".cm-cursor, .cm-dropCursor": {
        borderLeftColor: "var(--accent)",
        borderLeftWidth: "2px"
      },
      ".cm-matchingBracket": {
        backgroundColor: "var(--code-match)",
        outline: "1px solid var(--accent)"
      },
      ".cm-nonmatchingBracket": { outline: "1px solid var(--coral)" },
      ".cm-foldPlaceholder": {
        backgroundColor: "var(--wash-gold)",
        border: "1px solid var(--line)",
        color: "var(--ink)",
        padding: "0 4px",
        borderRadius: "4px"
      },
      ".cm-tooltip": {
        backgroundColor: "var(--card)",
        color: "var(--ink)",
        border: "2px solid var(--ink)",
        borderRadius: "10px",
        boxShadow: "3px 3px 0 var(--line)",
        overflow: "hidden",
        zIndex: "40"
      },
      ".cm-tooltip.cm-tooltip-autocomplete > ul": {
        fontFamily: "var(--ui)",
        fontSize: "12.5px",
        maxHeight: "16em"
      },
      ".cm-tooltip.cm-tooltip-autocomplete > ul > li": {
        padding: "4px 8px"
      },
      ".cm-tooltip.cm-tooltip-autocomplete > ul > li[aria-selected]": {
        backgroundColor: "var(--nila)",
        color: "#FFFFFF"
      },
      ".cm-completionLabel": { fontWeight: "600" },
      ".cm-completionDetail": { color: "var(--muted)", fontStyle: "normal", marginLeft: "8px" },
      ".cm-tooltip.cm-tooltip-autocomplete > ul > li[aria-selected] .cm-completionDetail": {
        color: "rgba(255,255,255,0.82)"
      },
      ".cm-completionMatchedText": { textDecoration: "none", fontWeight: "800" },
      ".cm-panels": {
        backgroundColor: "var(--card)",
        color: "var(--ink)",
        borderBottom: "1px solid var(--line)"
      },
      ".cm-panel.cm-search": {
        fontFamily: "var(--ui)",
        fontSize: "12px",
        padding: "6px 8px",
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        gap: "4px"
      },
      ".cm-panel.cm-search input, .cm-panel.cm-search button, .cm-panel.cm-search label": {
        fontFamily: "var(--ui)",
        fontSize: "12px",
        color: "var(--ink)"
      },
      ".cm-panel.cm-search input[type=text], .cm-panel.cm-search input[name=search], .cm-panel.cm-search input[name=replace]": {
        backgroundColor: "var(--field-bg)",
        border: "1px solid var(--line)",
        borderRadius: "6px",
        padding: "3px 6px",
        color: "var(--ink)"
      },
      ".cm-panel.cm-search button": {
        backgroundColor: "var(--card)",
        border: "1px solid var(--line)",
        borderRadius: "6px",
        padding: "3px 7px",
        cursor: "pointer"
      },
      ".cm-panel.cm-search button:hover": { backgroundColor: "var(--hover)" },
      ".cm-panel.cm-search button[name=close]": {
        border: "none",
        fontSize: "16px",
        lineHeight: "1",
        padding: "2px 6px"
      },
      ".cm-searchMatch": {
        backgroundColor: "var(--wash-gold)",
        outline: "1px solid var(--gold)"
      },
      ".cm-searchMatch.cm-searchMatch-selected": {
        backgroundColor: "var(--gold)",
        color: "var(--ink)"
      },
      ".cm-selectionMatch": { backgroundColor: "var(--code-match)" },
      ".cm-panel.cm-gotoLine": {
        fontFamily: "var(--ui)",
        fontSize: "12px",
        padding: "6px 8px"
      },
      ".cm-gotoLine input": {
        backgroundColor: "var(--field-bg)",
        border: "1px solid var(--line)",
        borderRadius: "6px",
        color: "var(--ink)",
        padding: "3px 6px"
      },
      ".cm-tooltip-lint": {
        backgroundColor: "var(--card)",
        color: "var(--ink)",
        border: "2px solid var(--ink)",
        borderRadius: "10px",
        fontFamily: "var(--ui)",
        fontSize: "12px",
        padding: "6px 8px",
        maxWidth: "min(28rem, 80vw)"
      },
      ".cm-diagnostic": { padding: "3px 2px", borderLeftWidth: "3px" },
      ".cm-diagnostic-error": { borderLeftColor: "var(--coral)" },
      ".cm-diagnostic-warning": { borderLeftColor: "var(--gold)" },
      ".cm-diagnostic-info, .cm-diagnostic-hint": { borderLeftColor: "var(--nila)" },
      ".cm-lintRange-error": { backgroundImage: "none", borderBottom: "2px wavy var(--coral)" },
      ".cm-lintRange-warning": { backgroundImage: "none", borderBottom: "2px wavy var(--gold)" },
      ".cm-lint-marker-error": { color: "var(--coral)" },
      ".cm-lint-marker-warning": { color: "var(--gold)" }
    };
    return CM.view.EditorView.theme(theme, { dark: !!dark });
  }

  function foldRangeFor(state, lineStart, info) {
    var doc = state.doc;
    var line = doc.lineAt(lineStart);
    var text = line.text;
    var brace = text.indexOf("{");
    if (brace >= 0) {
      var openPos = line.from + brace;
      var depth = 0;
      var inString = false;
      var escaped = false;
      var inComment = false;
      var pos = openPos;
      var len = doc.length;
      while (pos < len) {
        var ch = doc.sliceString(pos, pos + 1);
        if (inComment) {
          if (ch === "\n") { inComment = false; }
          pos++;
          continue;
        }
        if (inString) {
          if (escaped) { escaped = false; }
          else if (ch === "\\") { escaped = true; }
          else if (ch === "\"") { inString = false; }
          pos++;
          continue;
        }
        if (ch === "#") { inComment = true; pos++; continue; }
        if (ch === "\"") { inString = true; pos++; continue; }
        if (ch === "{") depth++;
        else if (ch === "}") {
          depth--;
          if (depth === 0) {
            if (pos > openPos + 1 && doc.lineAt(pos).number > line.number) {
              return { from: openPos + 1, to: pos };
            }
            return null;
          }
        }
        pos++;
      }
      return null;
    }
    if (info.beginWord) {
      var beginRe = new RegExp("(^|[^A-Za-z0-9_])" + escapeRegExp(info.beginWord) + "([^A-Za-z0-9_]|$)");
      if (beginRe.test(text)) {
        var rest = doc.sliceString(line.to);
        var tokenRe = /[A-Za-z_][A-Za-z0-9_]*/g;
        var opens = 1;
        var match;
        while ((match = tokenRe.exec(rest)) !== null) {
          var token = match[0];
          var atStart = match.index === 0 || !/[A-Za-z0-9_]/.test(rest.charAt(match.index - 1));
          if (!atStart) continue;
          if (token === info.beginWord) opens++;
          else if (token === info.endWord) {
            opens--;
            if (opens === 0) {
              var endPos = line.to + match.index + token.length;
              if (endPos > line.to) return { from: line.to, to: endPos };
              return null;
            }
          }
        }
      }
    }
    return null;
  }

  function makeFoldService(info) {
    if (!CM.language.foldService) return [];
    return CM.language.foldService.of(function (state, lineStart) {
      return foldRangeFor(state, lineStart, info);
    });
  }

  function userSymbols(text, info) {
    var functions = {};
    var variables = {};
    var params = {};
    if (!info.words) return { functions: functions, variables: variables, params: params };
    var funcWord = info.words["kw.func"];
    var varWord = info.words["kw.var"];
    var constWord = info.words["kw.const"];
    var declWords = [funcWord, varWord, constWord].filter(Boolean).map(escapeRegExp).join("|");
    if (!declWords) return { functions: functions, variables: variables, params: params };
    var re = new RegExp("(?:^|[^A-Za-z0-9_])(" + declWords + ")\\s+([A-Za-z_][A-Za-z0-9_]*)(\\s*\\(([^)]*)\\))?", "g");
    var match;
    while ((match = re.exec(text)) !== null) {
      var keyword = match[1];
      var name = match[2];
      if (keyword === funcWord) {
        functions[name] = true;
        if (match[4]) {
          match[4].split(",").forEach(function (part) {
            var p = part.trim().split(/\s+/).pop();
            if (p && /^[A-Za-z_][A-Za-z0-9_]*$/.test(p)) params[p] = true;
          });
        }
      } else {
        variables[name] = true;
      }
    }
    return { functions: functions, variables: variables, params: params };
  }

  function inCommentOrString(before) {
    var inString = false;
    var escaped = false;
    for (var i = 0; i < before.length; i++) {
      var ch = before.charAt(i);
      if (inString) {
        if (escaped) escaped = false;
        else if (ch === "\\") escaped = true;
        else if (ch === "\"") inString = false;
      } else if (ch === "\"") {
        inString = true;
      } else if (ch === "#") {
        return true;
      }
    }
    return inString;
  }

  function completionDetail(meta, lang, symbol) {
    if (!meta) return symbol || "";
    var short = lang === "id" ? (meta.id_gloss || meta.en || "") : (meta.en || "");
    var parts = [];
    if (symbol) parts.push(symbol);
    if (short) parts.push(short);
    if (meta.arity !== null && meta.arity !== undefined) parts.push(lang === "id" ? "(" + meta.arity + " argumen)" : "(" + meta.arity + " args)");
    return parts.join(" · ");
  }

  function makeSnippetOptions(info, lang) {
    var w = function (id, fallback) { return (info.words && info.words[id]) || fallback || ""; };
    var ifWord = w("kw.if", "kalu");
    var elseWord = w("kw.else", "lain");
    var whileWord = w("kw.while", "selamo");
    var forWord = w("kw.for", "untuk");
    var inWord = w("kw.in", "alem");
    var funcWord = w("kw.func", "artikah");
    var tryWord = w("kw.try", "nyubo");
    var catchWord = w("kw.catch", "nangkap");
    var switchWord = w("kw.switch", "cocokkah");
    var snippet = CM.autocomplete.snippet;
    var blockLabel = lang === "id" ? "blok" : "block";
    var items = [
      {
        label: ifWord,
        displayLabel: ifWord + " … " + elseWord,
        detail: blockLabel + " " + ifWord + "/" + elseWord,
        type: "snippet",
        boost: 2,
        apply: snippet("${" + ifWord + "} ${kondisi} {\n\t${}\n} " + elseWord + " {\n\t${}\n}")
      },
      {
        label: whileWord,
        displayLabel: whileWord + " …",
        detail: blockLabel + " " + whileWord,
        type: "snippet",
        boost: 2,
        apply: snippet("${" + whileWord + "} ${kondisi} {\n\t${}\n}")
      },
      {
        label: forWord,
        displayLabel: forWord + " … " + inWord,
        detail: blockLabel + " " + forWord,
        type: "snippet",
        boost: 2,
        apply: snippet("${" + forWord + "} ${item} " + inWord + " ${koleksi} {\n\t${}\n}")
      },
      {
        label: funcWord,
        displayLabel: funcWord + " nama(...)",
        detail: blockLabel + " " + funcWord,
        type: "snippet",
        boost: 2,
        apply: snippet("${" + funcWord + "} ${nama}(${argumen}) {\n\t${}\n}")
      },
      {
        label: tryWord,
        displayLabel: tryWord + " … " + catchWord,
        detail: blockLabel + " " + tryWord + "/" + catchWord,
        type: "snippet",
        boost: 2,
        apply: snippet("${" + tryWord + "} {\n\t${}\n} " + catchWord + " ${e} {\n\t${}\n}")
      }
    ];
    if (switchWord) {
      items.push({
        label: switchWord,
        displayLabel: switchWord + " …",
        detail: blockLabel + " " + switchWord,
        type: "snippet",
        boost: 2,
        apply: snippet("${" + switchWord + "} ${nilai} {\n\t" + ifWord + " ${1} {\n\t\t${}\n\t}\n\t" + elseWord + " {\n\t\t${}\n\t}\n}")
      });
    }
    return items;
  }

  function completionType(ns) {
    if (ns === "fn") return "function";
    if (ns === "kw" || ns === "reserved") return "keyword";
    if (ns === "type") return "type";
    if (ns === "mode") return "property";
    if (ns === "op") return "operator";
    return "variable";
  }

  function makeCompletionSource(getLang) {
    return function (context) {
      var info = context.state.field(modeField);
      if (!info) return null;
      var word = context.matchBefore(/[A-Za-z_][A-Za-z0-9_]*/);
      if (!word && !context.explicit) return null;
      var from = word ? word.from : context.pos;
      var to = word ? word.to : context.pos;
      var line = context.state.doc.lineAt(context.pos);
      var before = line.text.slice(0, context.pos - line.from);
      if (inCommentOrString(before)) return null;
      var trimmed = before.replace(/\s+$/, "");
      var isExpr = /[=+\-*/%<>!,(.\[\]]\s*$/.test(trimmed) ||
        /(?:^|\s)(?:ngan|nga|dan|apo|atau|or|and|balikkah|baluikka|bageuh_baluik|balik)\s*$/i.test(before);
      var options = [];
      var lang = getLang();
      var statementIds = {
        "kw.if": true, "kw.else": true, "kw.while": true, "kw.for": true, "kw.func": true,
        "kw.return": true, "kw.var": true, "kw.const": true, "kw.try": true, "kw.catch": true,
        "kw.raise": true, "kw.import": true, "kw.switch": true, "kw.break": true, "kw.continue": true
      };
      var seen = {};
      function addWord(entry, rankBoost) {
        if (!entry || !entry.word || seen[entry.word]) return;
        seen[entry.word] = true;
        if (isExpr && statementIds[entry.id]) return;
        var option = {
          label: entry.word,
          type: completionType(entry.ns),
          detail: completionDetail(entry.meta, lang, entry.symbol || "")
        };
        if (rankBoost) option.boost = rankBoost;
        options.push(option);
      }
      Object.keys(info.keywords).forEach(function (word) { addWord(info.keywords[word], 1); });
      Object.keys(info.builtins).forEach(function (word) { addWord(info.builtins[word], 0); });
      Object.keys(info.ops).forEach(function (word) { addWord(info.ops[word], 0); });

      var text = context.state.doc.toString();
      var symbols = userSymbols(text, info);
      Object.keys(symbols.functions).forEach(function (name) {
        if (seen[name]) return;
        seen[name] = true;
        options.push({
          label: name,
          type: "function",
          detail: lang === "id" ? "fungsi Anda" : "your function",
          boost: 1
        });
      });
      Object.keys(symbols.variables).forEach(function (name) {
        if (seen[name]) return;
        seen[name] = true;
        options.push({
          label: name,
          type: "variable",
          detail: lang === "id" ? "variabel Anda" : "your variable",
          boost: 1
        });
      });
      Object.keys(symbols.params).forEach(function (name) {
        if (seen[name]) return;
        seen[name] = true;
        options.push({
          label: name,
          type: "variable",
          detail: lang === "id" ? "parameter" : "parameter"
        });
      });

      var prefix = word ? word.text : "";
      makeSnippetOptions(info, lang).forEach(function (item) {
        if (item.label && item.label.indexOf(prefix) === 0) options.push(item);
      });

      if (!options.length) return null;
      return { from: from, to: to, options: options, validFor: /^[A-Za-z_][A-Za-z0-9_]*$/ };
    };
  }

  function findEntryAtPos(state, pos, side) {
    var info = state.field(modeField);
    if (!info) return null;
    var doc = state.doc;
    if (side && side < 0 && pos > 0) pos--;
    if (pos >= doc.length) pos = doc.length - 1;
    if (pos < 0) return null;
    var ch = doc.sliceString(pos, pos + 1);
    if (/[A-Za-z0-9_]/.test(ch)) {
      var start = pos;
      while (start > 0 && /[A-Za-z0-9_]/.test(doc.sliceString(start - 1, start))) start--;
      var end = pos;
      while (end < doc.length && /[A-Za-z0-9_]/.test(doc.sliceString(end, end + 1))) end++;
      var word = doc.sliceString(start, end);
      var entry = info.idByWord[word];
      if (!entry) return null;
      return { word: word, entry: entry, info: info, from: start, to: end, symbol: null };
    }
    var two = doc.sliceString(pos, Math.min(doc.length, pos + 2));
    if (info.symbolEntries[two]) {
      return { word: two, entry: info.symbolEntries[two], info: info, from: pos, to: pos + 2, symbol: two };
    }
    var one = ch;
    if (info.symbolEntries[one]) {
      return { word: one, entry: info.symbolEntries[one], info: info, from: pos, to: pos + 1, symbol: one };
    }
    return null;
  }

  var modeField = null;
  var setModeEffect = null;

  function ensureFields() {
    if (modeField || !CM) return;
    setModeEffect = CM.state.StateEffect.define();
    modeField = CM.state.StateField.define({
      create: function () { return null; },
      update: function (value, tr) {
        var next = value;
        for (var i = 0; i < tr.effects.length; i++) {
          if (tr.effects[i].is(setModeEffect)) next = tr.effects[i].value;
        }
        return next;
      }
    });
  }

  function insertNewlineIndent(view) {
    if (CM.autocomplete.completionStatus(view.state) === "active") return false;
    var state = view.state;
    var info = state.field(modeField);
    var doc = state.doc;
    var unit = "    ";
    var tr = state.changeByRange(function (range) {
      var line = doc.lineAt(range.from);
      var before = line.text.slice(0, range.from - line.from);
      var indentMatch = /^[ \t]*/.exec(line.text);
      var indent = indentMatch ? indentMatch[0] : "";
      var trimmed = before.replace(/\s+$/, "");
      var nextChar = doc.sliceString(range.to, Math.min(doc.length, range.to + 1));
      var extra = "";
      if (/\{\s*$/.test(trimmed) || /\(\s*$/.test(trimmed) || /\[\s*$/.test(trimmed)) {
        extra = unit;
      } else if (info && info.beginWord) {
        var lastWord = /([A-Za-z_][A-Za-z0-9_]*)\s*$/.exec(trimmed);
        if (lastWord && lastWord[1] === info.beginWord) extra = unit;
      }
      var innerIndent = indent + extra;
      if (nextChar === "}" || nextChar === ")" || nextChar === "]") {
        var dedented = innerIndent.length >= unit.length ? innerIndent.slice(0, innerIndent.length - unit.length) : indent;
        var insert = "\n" + innerIndent + "\n" + dedented;
        return {
          changes: { from: range.from, to: range.to, insert: insert },
          range: CM.state.EditorSelection.cursor(range.from + 1 + innerIndent.length)
        };
      }
      return {
        changes: { from: range.from, to: range.to, insert: "\n" + innerIndent },
        range: CM.state.EditorSelection.cursor(range.from + 1 + innerIndent.length)
      };
    });
    view.dispatch(tr, { scrollIntoView: true, userEvent: "input" });
    return true;
  }

  function createFallback(opts) {
    var host = opts.host;
    host.innerHTML = "";
    var area = document.createElement("textarea");
    area.className = "editor-fallback";
    area.setAttribute("spellcheck", "false");
    area.setAttribute("aria-label", opts.editorLabel || "Code editor");
    area.value = String(opts.code || "");
    host.appendChild(area);
    var wrap = opts.wrap;
    var picker = opts.picker || "auto";
    var breakpoints = [];
    function updateWrap() { area.classList.toggle("wrap-on", !!wrap); }
    updateWrap();
    function cursor() {
      var pos = area.selectionStart || 0;
      var lines = area.value.slice(0, pos).split("\n");
      return {
        line: lines.length,
        col: lines[lines.length - 1].length + 1,
        lines: area.value.split("\n").length,
        selected: Math.abs((area.selectionEnd || 0) - pos),
        cursors: 1
      };
    }
    function reportCursor() {
      if (opts.onCursor) opts.onCursor(cursor());
    }
    area.addEventListener("input", function () {
      if (opts.onChange) opts.onChange(area.value);
    });
    area.addEventListener("keyup", reportCursor);
    area.addEventListener("click", reportCursor);
    area.addEventListener("select", reportCursor);
    return {
      isFallback: true,
      _view: null,
      getCode: function () { return area.value; },
      setCode: function (code) {
        area.value = String(code || "");
        area.selectionStart = area.selectionEnd = 0;
      },
      setMode: function () {},
      setLang: function () {},
      setLabel: function (label) { area.setAttribute("aria-label", label || "Code editor"); },
      setTheme: function () {},
      setWrap: function (on) { wrap = !!on; updateWrap(); },
      setMinimap: function () {},
      focus: function () { area.focus(); },
      goToLine: function () {},
      openSearch: function () {},
      openReplace: function () {},
      toggleFoldAtCursor: function () {},
      replaceAllDocument: function (code) {
        var next = String(code == null ? "" : code);
        if (next === area.value) return false;
        area.value = next;
        if (opts.onChange) opts.onChange(next);
        return true;
      },
      setDiagnostics: function () {},
      getMode: function () { return resolveMode(opts.data, area.value, picker); },
      setPicker: function (next) { picker = next || "auto"; },
      cursor: cursor,
      wordInfoAtCursor: function () { return null; },
      refreshMinimap: function () {},
      setBreakpoints: function (lines) {
        breakpoints = [];
        (lines || []).forEach(function (n) {
          n = Math.floor(Number(n));
          if (isFinite(n) && n >= 1 && breakpoints.indexOf(n) === -1) breakpoints.push(n);
        });
        breakpoints.sort(function (a, b) { return a - b; });
      },
      getBreakpoints: function () {
        var lineCount = area.value.split("\n").length;
        return breakpoints.filter(function (n) { return n >= 1 && n <= lineCount; });
      },
      toggleBreakpoint: function (line) {
        line = Math.floor(Number(line));
        if (!isFinite(line) || line < 1) return false;
        var idx = breakpoints.indexOf(line);
        var added = idx === -1;
        if (added) breakpoints.push(line);
        else breakpoints.splice(idx, 1);
        breakpoints.sort(function (a, b) { return a - b; });
        if (opts.onBreakpointsChange) opts.onBreakpointsChange(breakpoints.slice(), line, added);
        return added;
      },
      setDebugLine: function () {},
      destroy: function () { area.remove(); }
    };
  }

  function create(opts) {
    if (!CM) return createFallback(opts);
    ensureFields();
    var data = opts.data;
    var getLang = opts.getLang || function () { return "en"; };
    var maps = buildMaps(data);
    var initial = resolveMode(data, opts.code || "", opts.picker || "auto");
    var initialInfo = initial.info;
    var host = opts.host;
    var themeCompartment = new CM.state.Compartment();
    var langCompartment = new CM.state.Compartment();
    var wrapCompartment = new CM.state.Compartment();
    var phrasesCompartment = new CM.state.Compartment();
    var labelCompartment = new CM.state.Compartment();
    var changeSilent = false;
    var wrapOn = !!opts.wrap;
    var minimapOn = opts.minimap !== false;
    var themeDark = opts.theme === "dark";
    var disposed = false;
    var minimap = null;
    var controller = null;

    var breakpointMarker = new CM.view.GutterMarker();
    breakpointMarker.elementClass = "cm-breakpoint-marker";
    breakpointMarker.toDOM = function () {
      var dot = document.createElement("span");
      dot.className = "cm-breakpoint-dot";
      dot.setAttribute("aria-hidden", "true");
      return dot;
    };
    breakpointMarker.eq = function (other) { return other === breakpointMarker; };

    var setBreakpointsEffect = CM.state.StateEffect.define();
    var debugLineEffect = CM.state.StateEffect.define();

    function buildBreakpointSet(doc, lines) {
      var seen = {};
      var ranges = [];
      (lines || []).forEach(function (n) {
        n = Math.floor(Number(n));
        if (!isFinite(n) || n < 1 || n > doc.lines || seen[n]) return;
        seen[n] = true;
        ranges.push(breakpointMarker.range(doc.line(n).from));
      });
      ranges.sort(function (a, b) { return a.from - b.from; });
      return ranges.length ? CM.state.RangeSet.of(ranges, true) : CM.state.RangeSet.empty;
    }

    var breakpointField = CM.state.StateField.define({
      create: function () { return CM.state.RangeSet.empty; },
      update: function (set, tr) {
        set = set.map(tr.changes);
        for (var i = 0; i < tr.effects.length; i++) {
          if (tr.effects[i].is(setBreakpointsEffect)) {
            set = buildBreakpointSet(tr.state.doc, tr.effects[i].value);
          }
        }
        return set;
      }
    });

    var debugLineField = CM.state.StateField.define({
      create: function () { return CM.view.Decoration.none; },
      update: function (deco, tr) {
        if (tr.docChanged) deco = CM.view.Decoration.none;
        else deco = deco.map(tr.changes);
        for (var i = 0; i < tr.effects.length; i++) {
          var effect = tr.effects[i];
          if (!effect.is(debugLineEffect)) continue;
          var value = effect.value;
          if (!value || !value.line) {
            deco = CM.view.Decoration.none;
          } else {
            var lineNo = Math.max(1, Math.min(tr.state.doc.lines, value.line));
            var cls = value.kind === "error" ? "cm-debug-line cm-debug-line-error" : "cm-debug-line";
            deco = CM.view.Decoration.set([
              CM.view.Decoration.line({ class: cls }).range(tr.state.doc.line(lineNo).from)
            ]);
          }
        }
        return deco;
      },
      provide: function (field) { return CM.view.EditorView.decorations.from(field); }
    });

    function breakpointLinesOf(st) {
      var lines = [];
      var set = st.field(breakpointField);
      var iter = set.iter();
      var last = 0;
      while (iter.value) {
        var n = st.doc.lineAt(iter.from).number;
        if (n !== last) { lines.push(n); last = n; }
        iter.next();
      }
      return lines;
    }

    var state = CM.state.EditorState.create({
      doc: String(opts.code || ""),
      extensions: [
        modeField.init(function () { return initialInfo; }),
        CM.state.EditorState.tabSize.of(4),
        CM.state.EditorState.allowMultipleSelections.of(true),
        CM.language.indentUnit.of("    "),
        CM.view.lineNumbers(),
        CM.view.highlightActiveLineGutter(),
        CM.view.gutter({
          class: "cm-breakpoint-gutter",
          markers: function (view) { return view.state.field(breakpointField); },
          initialSpacer: function () { return breakpointMarker; },
          domEventHandlers: {
            mousedown: function (view, line, event) {
              if (event && typeof event.button === "number" && event.button !== 0) return false;
              var number = view.state.doc.lineAt(line.from).number;
              if (controller && controller.toggleBreakpoint) controller.toggleBreakpoint(number);
              return true;
            }
          }
        }),
        breakpointField,
        debugLineField,
        CM.view.highlightSpecialChars(),
        CM.commands.history(),
        CM.view.drawSelection(),
        CM.view.dropCursor(),
        CM.view.rectangularSelection(),
        CM.view.crosshairCursor(),
        CM.view.highlightActiveLine(),
        CM.language.bracketMatching(),
        CM.autocomplete.closeBrackets(),
        CM.language.indentOnInput(),
        CM.language.codeFolding(),
        CM.language.foldGutter({ openText: "▾", closedText: "▸", gutterClass: "cm-foldGutter" }),
        CM.search.search({ top: true }),
        CM.search.highlightSelectionMatches(),
        CM.lint.linter(function () { return []; }),
        CM.lint.lintGutter(),
        CM.language.syntaxHighlighting(makeHighlightStyle()),
        CM.autocomplete.autocompletion({
          override: [makeCompletionSource(getLang)],
          activateOnTyping: true,
          closeOnBlur: true,
          icons: true,
          maxRenderedOptions: 80
        }),
        CM.view.hoverTooltip(function (view, pos, side) {
          var match = findEntryAtPos(view.state, pos, side);
          if (!match) return null;
          var info = view.state.field(modeField);
          var lang = getLang();
          return {
            pos: match.from,
            end: match.to,
            above: true,
            create: function () {
              var dom = document.createElement("div");
              dom.className = "krc-hover-tooltip";
              var desc = describeWord(data, info, match.entry, lang, match.symbol);
              if (desc) dom.appendChild(buildWordCard(desc, lang));
              return { dom: dom };
            }
          };
        }, { hoverTime: 350 }),
        themeCompartment.of(makeTheme(themeDark)),
        phrasesCompartment.of(CM.state.EditorState.phrases.of(PHRASES[getLang()] || {})),
        labelCompartment.of(CM.view.EditorView.contentAttributes.of({
          "aria-label": String(opts.editorLabel || "Code editor")
        })),
        wrapCompartment.of(wrapOn ? CM.view.EditorView.lineWrapping : []),
        langCompartment.of([
          makeLanguage(initialInfo),
          makeFoldService(initialInfo)
        ]),
        CM.state.Prec.high(CM.view.keymap.of([
          { key: "Enter", run: insertNewlineIndent },
          { key: "Mod-/", run: CM.commands.toggleComment },
          { key: "Mod-Alt-g", run: CM.search.gotoLine },
          CM.commands.indentWithTab
        ])),
        CM.view.keymap.of([].concat(
          CM.autocomplete.closeBracketsKeymap || [],
          CM.commands.defaultKeymap,
          CM.search.searchKeymap,
          CM.commands.historyKeymap,
          CM.language.foldKeymap || [],
          CM.autocomplete.completionKeymap || [],
          CM.lint.lintKeymap || []
        )),
        CM.view.EditorView.updateListener.of(function (update) {
          if (update.docChanged && !changeSilent && opts.onChange) {
            opts.onChange(update.state.doc.toString());
          }
          if (update.docChanged || update.selectionSet || update.focusChanged) {
            if (opts.onCursor) opts.onCursor(cursorInfo(update.state));
          }
          if (update.docChanged || update.viewportChanged || update.geometryChanged) {
            if (minimap) minimap.schedule();
          }
        })
      ]
    });

    var view = new CM.view.EditorView({
      state: state,
      parent: host,
      dispatchTransactions: function (trs, instance) {
        instance.update(trs);
      }
    });

    function cursorInfo(st) {
      var main = st.selection.main;
      var line = st.doc.lineAt(main.head);
      var selected = 0;
      var ranges = st.selection.ranges;
      for (var i = 0; i < ranges.length; i++) selected += ranges[i].to - ranges[i].from;
      return {
        line: line.number,
        col: main.head - line.from + 1,
        lines: st.doc.lines,
        selected: selected,
        cursors: ranges.length
      };
    }

    function setupMinimap() {
      if (!opts.minimapHost) return null;
      var el = opts.minimapHost;
      el.innerHTML = "";
      var canvas = document.createElement("canvas");
      canvas.setAttribute("aria-hidden", "true");
      el.appendChild(canvas);
      var ctx = canvas.getContext("2d");
      var frame = null;
      var dragging = false;
      var width = 1;
      var height = 1;
      var dpr = 1;
      var colors = null;

      function readColors() {
        var cs = window.getComputedStyle(document.documentElement);
        function v(name, fallback) {
          var value = (cs.getPropertyValue(name) || "").trim();
          return value || fallback;
        }
        colors = {
          kw: v("--tok-kw", "#2F45E0"),
          fn: v("--tok-fn", "#6E4A8E"),
          str: v("--tok-str", "#2E6443"),
          num: v("--tok-num", "#8A5600"),
          com: v("--tok-com", "#6D6553"),
          ink: v("--ink", "#211E15"),
          muted: v("--muted", "#6D6553"),
          accent: v("--accent", "#2F45E0")
        };
      }

      function draw() {
        frame = null;
        if (disposed || !minimapOn) return;
        if (!colors) readColors();
        var w = canvas.width;
        var h = canvas.height;
        if (w < 2 || h < 2) return;
        ctx.clearRect(0, 0, w, h);
        var st = view.state;
        var doc = st.doc;
        var scroller = view.scrollDOM;
        var lines = doc.lines;
        if (!lines) return;
        var info = st.field(modeField) || initialInfo;
        var pad = 4 * dpr;
        var usable = Math.max(1, h - pad * 2);
        var rowH = Math.max(1.2 * dpr, Math.min(2.8 * dpr, usable / Math.max(lines, 1)));
        var step = Math.max(1, Math.ceil(lines / Math.max(1, Math.floor(usable / rowH))));
        if (step > 1) rowH = usable / Math.max(1, Math.floor(lines / step));
        var barH = Math.max(1, rowH - 0.75 * dpr);
        var chW = 0.95 * dpr;
        var maxX = w - 4 * dpr;
        ctx.save();
        var y = pad;
        for (var n = 1; n <= lines; n += step) {
          var line = doc.line(n);
          var textLine = line.text;
          if (textLine.trim()) {
            var x = 4 * dpr;
            var i = 0;
            var len = textLine.length;
            while (i < len && x < maxX) {
              var ch = textLine.charAt(i);
              if (/\s/.test(ch)) { i++; x += 0.65 * dpr; continue; }
              if (ch === "#") {
                var comW = Math.min((len - i) * 0.85 * dpr, maxX - x);
                ctx.globalAlpha = 0.4;
                ctx.fillStyle = colors.muted;
                ctx.fillRect(x, y, Math.max(1, comW), barH);
                break;
              }
              if (ch === "\"") {
                var j = i + 1;
                var esc = false;
                while (j < len) {
                  var cj = textLine.charAt(j);
                  if (esc) esc = false;
                  else if (cj === "\\") esc = true;
                  else if (cj === "\"") { j++; break; }
                  j++;
                }
                var sw = (j - i) * chW;
                ctx.globalAlpha = 0.7;
                ctx.fillStyle = colors.str;
                ctx.fillRect(x, y, Math.max(1, Math.min(sw, maxX - x)), barH);
                x += sw + 0.55 * dpr;
                i = j;
                continue;
              }
              if (/[A-Za-z0-9_]/.test(ch)) {
                var k = i;
                while (k < len && /[A-Za-z0-9_]/.test(textLine.charAt(k))) k++;
                var token = textLine.slice(i, k);
                var color = colors.ink;
                var alpha = 0.42;
                if (info.keywords[token]) { color = colors.kw; alpha = 0.95; }
                else if (info.builtins[token] || info.ops[token]) { color = colors.fn; alpha = 0.68; }
                else if (/^[0-9]/.test(token)) { color = colors.num; alpha = 0.78; }
                var tw = token.length * chW;
                ctx.fillStyle = color;
                ctx.globalAlpha = alpha;
                ctx.fillRect(x, y, Math.max(1, Math.min(tw, maxX - x)), barH);
                x += tw + 0.55 * dpr;
                i = k;
                continue;
              }
              if (/[0-9]/.test(ch)) {
                var m = i;
                while (m < len && /[0-9._]/.test(textLine.charAt(m))) m++;
                var nw = (m - i) * chW;
                ctx.fillStyle = colors.num;
                ctx.globalAlpha = 0.78;
                ctx.fillRect(x, y, Math.max(1, Math.min(nw, maxX - x)), barH);
                x += nw + 0.55 * dpr;
                i = m;
                continue;
              }
              x += 1.2 * dpr;
              i++;
            }
            ctx.globalAlpha = 1;
          }
          y += rowH;
        }
        if (scroller && scroller.scrollHeight > scroller.clientHeight + 1) {
          var total = Math.max(1, scroller.scrollHeight);
          var viewTop = (scroller.scrollTop / total) * h;
          var viewH = Math.max(8 * dpr, (scroller.clientHeight / total) * h);
          var vh = Math.min(viewH, h - viewTop);
          ctx.globalAlpha = 0.09;
          ctx.fillStyle = colors.accent;
          ctx.fillRect(0, viewTop, w, vh);
          ctx.globalAlpha = 0.55;
          ctx.strokeStyle = colors.accent;
          ctx.lineWidth = dpr;
          ctx.strokeRect(0.5 * dpr, viewTop + 0.5 * dpr, w - dpr, Math.max(1, vh - dpr));
          ctx.globalAlpha = 1;
        }
        ctx.restore();
      }

      function schedule() {
        if (frame !== null || disposed || !minimapOn) return;
        frame = window.requestAnimationFrame(draw);
      }

      function resize() {
        var rect = el.getBoundingClientRect();
        dpr = Math.min(2, window.devicePixelRatio || 1);
        width = Math.max(1, Math.round(rect.width));
        height = Math.max(1, Math.round(rect.height));
        if (width < 2 || height < 2) return;
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        canvas.style.width = width + "px";
        canvas.style.height = height + "px";
        draw();
      }

      function jumpTo(evt) {
        var scroller = view.scrollDOM;
        if (!scroller) return;
        var rect = el.getBoundingClientRect();
        var ratio = (evt.clientY - rect.top) / Math.max(1, rect.height);
        ratio = Math.max(0, Math.min(1, ratio));
        var maxScroll = Math.max(0, scroller.scrollHeight - scroller.clientHeight);
        scroller.scrollTop = ratio * maxScroll;
        schedule();
      }

      el.addEventListener("pointerdown", function (evt) {
        if (!minimapOn) return;
        evt.preventDefault();
        dragging = true;
        try { el.setPointerCapture(evt.pointerId); } catch (err) { /* ignore */ }
        jumpTo(evt);
      });
      el.addEventListener("pointermove", function (evt) {
        if (!dragging) return;
        jumpTo(evt);
      });
      function stopDrag(evt) {
        dragging = false;
        try { el.releasePointerCapture(evt.pointerId); } catch (err) { /* ignore */ }
      }
      el.addEventListener("pointerup", stopDrag);
      el.addEventListener("pointercancel", stopDrag);

      var ro = null;
      if (window.ResizeObserver) {
        ro = new ResizeObserver(function () { resize(); });
        ro.observe(el);
      }
      var onResize = function () { resize(); };
      window.addEventListener("resize", onResize);
      var onScroll = function () { schedule(); };
      if (view.scrollDOM) view.scrollDOM.addEventListener("scroll", onScroll, { passive: true });
      window.requestAnimationFrame(resize);

      return {
        schedule: schedule,
        resize: resize,
        redraw: function () {
          colors = null;
          if (frame !== null) {
            window.cancelAnimationFrame(frame);
            frame = null;
          }
          draw();
        },
        destroy: function () {
          if (ro) ro.disconnect();
          window.removeEventListener("resize", onResize);
          if (view.scrollDOM) view.scrollDOM.removeEventListener("scroll", onScroll);
        }
      };
    }

    minimap = setupMinimap();
    if (opts.minimapHost) {
      opts.minimapHost.classList.toggle("is-off", !minimapOn);
    }

    controller = {
      isFallback: false,
      _view: view,
      _data: data,
      getCode: function () { return view.state.doc.toString(); },
      setCode: function (code) {
        code = String(code || "");
        if (code === view.state.doc.toString()) return;
        changeSilent = true;
        try {
          view.dispatch({
            changes: { from: 0, to: view.state.doc.length, insert: code },
            selection: CM.state.EditorSelection.cursor(0),
            scrollIntoView: false
          });
        } finally {
          changeSilent = false;
        }
        if (minimap) minimap.schedule();
      },
      setMode: function (code, picker) {
        var resolved = resolveMode(data, code, picker);
        var current = view.state.field(modeField);
        if (current && current.key === resolved.key) return;
        view.dispatch({
          effects: [
            setModeEffect.of(resolved.info),
            langCompartment.reconfigure([
              makeLanguage(resolved.info),
              makeFoldService(resolved.info)
            ])
          ]
        });
        if (minimap) minimap.schedule();
      },
      setLang: function () {
        view.dispatch({
          effects: phrasesCompartment.reconfigure(CM.state.EditorState.phrases.of(PHRASES[getLang()] || {}))
        });
      },
      setLabel: function (label) {
        view.dispatch({
          effects: labelCompartment.reconfigure(CM.view.EditorView.contentAttributes.of({
            "aria-label": String(label || "Code editor")
          }))
        });
      },
      setTheme: function (dark) {
        themeDark = !!dark;
        view.dispatch({
          effects: themeCompartment.reconfigure(makeTheme(themeDark))
        });
        if (minimap) minimap.redraw();
      },
      setWrap: function (on) {
        wrapOn = !!on;
        view.dispatch({
          effects: wrapCompartment.reconfigure(wrapOn ? CM.view.EditorView.lineWrapping : [])
        });
      },
      setMinimap: function (on) {
        minimapOn = !!on;
        if (opts.minimapHost) opts.minimapHost.classList.toggle("is-off", !minimapOn);
        if (minimapOn && minimap) {
          minimap.resize();
          minimap.redraw();
        }
      },
      focus: function () { view.focus(); },
      replaceAllDocument: function (code, cursor) {
        var next = String(code == null ? "" : code);
        if (next === view.state.doc.toString()) return false;
        var pos = 0;
        if (cursor && typeof cursor.line === "number") {
          var lines = next.split("\n");
          var line = Math.max(1, Math.min(lines.length, cursor.line));
          var col = Math.max(1, Math.min(lines[line - 1].length + 1, cursor.col || 1));
          for (var i = 0; i < line - 1; i++) pos += lines[i].length + 1;
          pos += col - 1;
        }
        var annotations = [];
        try {
          if (CM.commands.isolateHistory && CM.commands.isolateHistory.of) {
            annotations.push(CM.commands.isolateHistory.of("full"));
          }
        } catch (err) { annotations = []; }
        view.dispatch({
          changes: { from: 0, to: view.state.doc.length, insert: next },
          selection: CM.state.EditorSelection.cursor(pos),
          scrollIntoView: true,
          annotations: annotations
        });
        if (minimap) minimap.schedule();
        return true;
      },
      goToLine: function () { return CM.search.gotoLine(view); },
      openSearch: function () { return CM.search.openSearchPanel(view); },
      openReplace: function () {
        var result = CM.search.openSearchPanel(view);
        var input = view.dom.querySelector(".cm-panel.cm-search input[name=replace]");
        if (input) input.focus();
        return result;
      },
      toggleFoldAtCursor: function () { return CM.language.toggleFold(view); },
      setDiagnostics: function (diagnostics) {
        var mapped = (diagnostics || []).map(function (d) {
          var from = Math.max(0, Math.min(view.state.doc.length, d.from || 0));
          var to = Math.max(from, Math.min(view.state.doc.length, d.to === undefined ? from + 1 : d.to));
          return {
            from: from,
            to: to,
            severity: d.severity || "error",
            message: String(d.message || "")
          };
        });
        view.dispatch(CM.lint.setDiagnostics(view.state, mapped));
      },
      getMode: function () {
        var info = view.state.field(modeField);
        var code = view.state.doc.toString();
        var picker = controller._picker || "auto";
        var resolved = resolveMode(data, code, picker);
        return resolved;
      },
      setPicker: function (picker) { controller._picker = picker || "auto"; },
      cursor: function () { return cursorInfo(view.state); },
      wordInfoAtCursor: function () { return plainWordInfo(controller, getLang()); },
      refreshMinimap: function () { if (minimap) minimap.schedule(); },
      setBreakpoints: function (lines) {
        view.dispatch({ effects: setBreakpointsEffect.of(lines || []) });
      },
      getBreakpoints: function () {
        var lines = breakpointLinesOf(view.state);
        var limit = view.state.doc.lines;
        return lines.filter(function (n) { return n >= 1 && n <= limit; });
      },
      toggleBreakpoint: function (line) {
        line = Math.floor(Number(line));
        var docLines = view.state.doc.lines;
        if (!isFinite(line) || line < 1 || line > docLines) return false;
        var current = breakpointLinesOf(view.state);
        var idx = current.indexOf(line);
        var added = idx === -1;
        if (added) current.push(line);
        else current.splice(idx, 1);
        current.sort(function (a, b) { return a - b; });
        view.dispatch({ effects: setBreakpointsEffect.of(current) });
        if (opts.onBreakpointsChange) opts.onBreakpointsChange(current.slice(), line, added);
        return added;
      },
      setDebugLine: function (line, kind) {
        line = Math.floor(Number(line));
        var effects = [];
        if (isFinite(line) && line >= 1) {
          var docLines = view.state.doc.lines;
          var clamped = Math.max(1, Math.min(docLines, line));
          var lineStart = view.state.doc.line(clamped).from;
          effects.push(debugLineEffect.of({ line: clamped, kind: kind || "step" }));
          effects.push(CM.view.EditorView.scrollIntoView(lineStart, { y: "center" }));
        } else {
          effects.push(debugLineEffect.of(null));
        }
        view.dispatch({ effects: effects });
      },
      destroy: function () {
        disposed = true;
        if (minimap) minimap.destroy();
        view.destroy();
      }
    };
    controller._picker = opts.picker || "auto";
    return controller;
  }

  root.KRCEditor = {
    create: create,
    buildMaps: buildMaps,
    resolveMode: resolveMode,
    modeInfoFor: modeInfoFor,
    describeWord: describeWord,
    buildWordCard: buildWordCard,
    headerDialect: headerDialect,
    isAvailable: function () { return !!CM; }
  };
})(typeof window !== "undefined" ? window : globalThis);
