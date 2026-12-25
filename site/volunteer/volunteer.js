(function () {
  "use strict";

  var REPO = "https://github.com/ffrizzyy/kerinci-lang";
  var PAGE_URL = "https://ffrizzyy.github.io/kerinci-lang/volunteer/";
  var html = document.documentElement;
  var form = document.getElementById("vol-form");
  if (!form) return;

  var DIALECTS = {
    "siulak": "Siulak",
    "koto-payang": "Koto Payang",
    "rawang": "Rawang",
    "semurup": "Semurup",
    "sungai-liuk": "Sungai Liuk",
    "sungai-penuh": "Sungai Penuh"
  };
  var REGENCIES = {
    "kerinci": "Kabupaten Kerinci",
    "sungai-penuh": "Kota Sungai Penuh"
  };
  var COPY = {
    en: {
      copyLabel: "Copy summary",
      copiedLabel: "Copied",
      issueHeading: "Dialect volunteer request",
      contribution: "Contribution",
      contributionNew: "New dialect",
      contributionExisting: "Edit an existing dialect",
      dialect: "Dialect",
      existingDialect: "Existing dialect",
      village: "Village / town",
      regency: "Regency / city",
      consent: "Consent",
      consentValue: "Public issue and project licences (MIT / CC BY-SA 4.0) accepted",
      about: "About you",
      name: "Name",
      instagram: "Instagram",
      email: "Email",
      connection: "Connection to the dialect",
      notes: "Notes",
      noNotes: "_No notes._",
      footer: "Submitted from the KerinciLang volunteer page: " + PAGE_URL,
      roles: {
        speak: "I speak this dialect",
        teach: "I teach it",
        learn: "I am learning it",
        descendant: "I am a descendant or community member"
      },
      errors: {
        name: "Enter your name.",
        instagram: "Enter your Instagram handle.",
        email: "Enter your email address.",
        emailInvalid: "Enter a valid email address.",
        contribution: "Choose whether you are adding a new dialect or editing an existing one.",
        dialect: "Enter the dialect name.",
        existing: "Choose the existing dialect.",
        village: "Enter your village or town.",
        regency: "Choose a regency or city.",
        regencyOther: "Enter the regency or city name.",
        roles: "Tick at least one connection to the dialect.",
        consent: "Agree to the public issue and licence terms to continue.",
        fixFields: "Check the highlighted fields."
      },
      messages: {
        opening: "Opening GitHub in a new tab. Review the issue there before pressing Create issue.",
        copied: "Summary copied to the clipboard.",
        copyFailed: "Could not copy. Use the prefilled issue text and copy it manually."
      }
    },
    id: {
      copyLabel: "Salin ringkasan",
      copiedLabel: "Tersalin",
      issueHeading: "Permintaan relawan dialek",
      contribution: "Jenis kontribusi",
      contributionNew: "Dialek baru",
      contributionExisting: "Perbaikan dialek yang sudah ada",
      dialect: "Dialek",
      existingDialect: "Dialek yang sudah ada",
      village: "Desa / kelurahan",
      regency: "Kabupaten / kota",
      consent: "Persetujuan",
      consentValue: "Issue publik dan lisensi proyek (MIT / CC BY-SA 4.0) disetujui",
      about: "Tentang Anda",
      name: "Nama",
      instagram: "Instagram",
      email: "Email",
      connection: "Keterkaitan dengan dialek",
      notes: "Catatan",
      noNotes: "_Tidak ada catatan._",
      footer: "Dikirim dari halaman relawan KerinciLang: " + PAGE_URL,
      roles: {
        speak: "Saya menuturkan dialek ini",
        teach: "Saya mengajarkannya",
        learn: "Saya sedang mempelajarinya",
        descendant: "Saya keturunan atau bagian dari komunitasnya"
      },
      errors: {
        name: "Masukkan nama Anda.",
        instagram: "Masukkan akun Instagram Anda.",
        email: "Masukkan alamat email Anda.",
        emailInvalid: "Masukkan alamat email yang valid.",
        contribution: "Pilih apakah Anda menambahkan dialek baru atau memperbaiki dialek yang sudah ada.",
        dialect: "Masukkan nama dialek.",
        existing: "Pilih dialek yang sudah ada.",
        village: "Masukkan desa atau kelurahan Anda.",
        regency: "Pilih kabupaten atau kota.",
        regencyOther: "Masukkan nama kabupaten atau kota.",
        roles: "Centang setidaknya satu keterkaitan dengan dialek.",
        consent: "Setujui ketentuan issue publik dan lisensi untuk melanjutkan.",
        fixFields: "Periksa kolom yang ditandai."
      },
      messages: {
        opening: "Membuka GitHub di tab baru. Periksa issue di sana sebelum menekan Create issue.",
        copied: "Ringkasan disalin ke papan klip.",
        copyFailed: "Tidak bisa menyalin. Salin teks dari issue terisi secara manual."
      }
    }
  };

  var els = {
    name: document.getElementById("vol-name"),
    instagram: document.getElementById("vol-instagram"),
    email: document.getElementById("vol-email"),
    dialect: document.getElementById("vol-dialect"),
    existing: document.getElementById("vol-existing"),
    village: document.getElementById("vol-village"),
    regency: document.getElementById("vol-regency"),
    regencyOther: document.getElementById("vol-regency-other"),
    notes: document.getElementById("vol-notes"),
    consent: document.getElementById("vol-consent"),
    wrapDialect: document.getElementById("wrap-dialect"),
    wrapExisting: document.getElementById("wrap-existing"),
    wrapOther: document.getElementById("wrap-other"),
    status: document.getElementById("vol-status"),
    copyBtn: document.getElementById("vol-copy"),
    copyLabel: document.getElementById("vol-copy-label")
  };
  var contributionRadios = Array.prototype.slice.call(
    form.querySelectorAll('input[name="contribution"]'));
  var roleInputs = Array.prototype.slice.call(
    form.querySelectorAll('input[name="role"]'));

  var FIELD_ELEMENTS = {
    name: els.name,
    instagram: els.instagram,
    email: els.email,
    dialect: els.dialect,
    existing: els.existing,
    village: els.village,
    regency: els.regency,
    regencyOther: els.regencyOther
  };
  var ERROR_IDS = {
    name: "err-name",
    instagram: "err-instagram",
    email: "err-email",
    contribution: "err-contribution",
    dialect: "err-dialect",
    existing: "err-existing",
    village: "err-village",
    regency: "err-regency",
    regencyOther: "err-regency-other",
    roles: "err-roles",
    consent: "err-consent"
  };
  var FIELD_ORDER = [
    "name", "instagram", "email", "contribution", "dialect", "existing",
    "village", "regency", "regencyOther", "roles", "consent"
  ];
  var activeErrors = {};
  var statusKey = null;
  var isCopied = false;
  var copiedTimer = null;

  function currentLang() {
    return html.getAttribute("lang") === "id" ? "id" : "en";
  }

  function trimValue(value) {
    return String(value || "").replace(/^\s+|\s+$/g, "");
  }

  function getContribution() {
    for (var i = 0; i < contributionRadios.length; i += 1) {
      if (contributionRadios[i].checked) return contributionRadios[i].value;
    }
    return "";
  }

  function isNewDialect() {
    return getContribution() === "new";
  }

  function isExistingDialect() {
    return getContribution() === "existing";
  }

  function fieldTargets(key) {
    if (key === "contribution") return contributionRadios;
    if (key === "roles") return roleInputs;
    if (key === "consent") return [els.consent];
    return FIELD_ELEMENTS[key] ? [FIELD_ELEMENTS[key]] : [];
  }

  function focusTarget(key) {
    var targets = fieldTargets(key);
    return targets.length ? targets[0] : null;
  }

  function setInvalid(key, invalid) {
    fieldTargets(key).forEach(function (el) {
      if (invalid) el.setAttribute("aria-invalid", "true");
      else el.removeAttribute("aria-invalid");
    });
  }

  function setError(key, msgKey) {
    var err = document.getElementById(ERROR_IDS[key]);
    if (!err) return;
    if (msgKey) {
      err.textContent = COPY[currentLang()].errors[msgKey] || "";
      err.hidden = false;
      activeErrors[key] = msgKey;
    } else {
      err.textContent = "";
      err.hidden = true;
      delete activeErrors[key];
    }
    setInvalid(key, !!msgKey);
  }

  function validateField(key) {
    var lang = currentLang();
    var copy = COPY[lang];
    if (key === "name") {
      if (!trimValue(els.name.value)) { setError("name", "name"); return false; }
    } else if (key === "instagram") {
      if (!trimValue(els.instagram.value).replace(/^@+/, "")) {
        setError("instagram", "instagram"); return false;
      }
    } else if (key === "email") {
      var email = trimValue(els.email.value);
      if (!email) { setError("email", "email"); return false; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setError("email", "emailInvalid"); return false;
      }
    } else if (key === "contribution") {
      if (!getContribution()) { setError("contribution", "contribution"); return false; }
    } else if (key === "dialect") {
      if (!isNewDialect()) { setError("dialect", null); return true; }
      if (!trimValue(els.dialect.value)) { setError("dialect", "dialect"); return false; }
    } else if (key === "existing") {
      if (!isExistingDialect()) { setError("existing", null); return true; }
      if (!els.existing.value) { setError("existing", "existing"); return false; }
    } else if (key === "village") {
      if (!trimValue(els.village.value)) { setError("village", "village"); return false; }
    } else if (key === "regency") {
      if (!els.regency.value) { setError("regency", "regency"); return false; }
    } else if (key === "regencyOther") {
      if (els.regency.value !== "other") { setError("regencyOther", null); return true; }
      if (!trimValue(els.regencyOther.value)) {
        setError("regencyOther", "regencyOther"); return false;
      }
    } else if (key === "roles") {
      var any = roleInputs.some(function (input) { return input.checked; });
      if (!any) { setError("roles", "roles"); return false; }
    } else if (key === "consent") {
      if (!els.consent.checked) { setError("consent", "consent"); return false; }
    }
    setError(key, null);
    return true;
  }

  function validateAll() {
    var ok = true;
    var first = null;
    FIELD_ORDER.forEach(function (key) {
      if (!validateField(key)) {
        ok = false;
        if (!first) first = focusTarget(key);
      }
    });
    if (!ok && first && first.focus) first.focus();
    return ok;
  }

  function updateConditionals() {
    var newDialect = isNewDialect();
    var existing = isExistingDialect();
    els.wrapDialect.hidden = !newDialect;
    els.dialect.required = newDialect;
    els.wrapExisting.hidden = !existing;
    els.existing.required = existing;
    if (!newDialect) setError("dialect", null);
    if (!existing) setError("existing", null);

    var other = els.regency.value === "other";
    els.wrapOther.hidden = !other;
    els.regencyOther.required = other;
    if (!other) setError("regencyOther", null);
  }

  function keyForTarget(target) {
    if (!target) return null;
    if (target.name === "contribution") return "contribution";
    if (target.name === "role") return "roles";
    if (target === els.consent) return "consent";
    var ids = {
      "vol-name": "name",
      "vol-instagram": "instagram",
      "vol-email": "email",
      "vol-dialect": "dialect",
      "vol-existing": "existing",
      "vol-village": "village",
      "vol-regency": "regency",
      "vol-regency-other": "regencyOther"
    };
    return ids[target.id] || null;
  }

  function handleFormChange(event) {
    var target = event.target;
    if (target === els.regency || target.name === "contribution") {
      updateConditionals();
    }
    var key = keyForTarget(target);
    if (key && activeErrors[key]) validateField(key);
    if (statusKey === "fixFields" && Object.keys(activeErrors).length === 0) {
      setStatus(null);
    }
  }

  function statusText(key) {
    var copy = COPY[currentLang()];
    return copy.messages[key] || copy.errors[key] || "";
  }

  function setStatus(key, isError) {
    statusKey = key || null;
    if (!key) {
      els.status.textContent = "";
      els.status.classList.remove("is-error");
      return;
    }
    els.status.textContent = statusText(key);
    els.status.classList.toggle("is-error", !!isError);
  }

  function selectedRoles() {
    return roleInputs.filter(function (input) { return input.checked; })
      .map(function (input) { return input.value; });
  }

  function regencyLabel() {
    var value = els.regency.value;
    if (value === "other") return trimValue(els.regencyOther.value);
    return REGENCIES[value] || value;
  }

  function currentDialectLabel() {
    if (isExistingDialect()) {
      var code = els.existing.value;
      return DIALECTS[code] || code;
    }
    return trimValue(els.dialect.value);
  }

  function buildIssue() {
    var lang = currentLang();
    var copy = COPY[lang];
    var lines = [];
    lines.push("### " + copy.issueHeading);
    lines.push("");
    lines.push("- **" + copy.contribution + ":** " +
      (isExistingDialect() ? copy.contributionExisting : copy.contributionNew));
    if (isExistingDialect()) {
      var code = els.existing.value;
      lines.push("- **" + copy.existingDialect + ":** " + currentDialectLabel() +
        " (`" + code + "`)");
    } else {
      lines.push("- **" + copy.dialect + ":** " + currentDialectLabel());
    }
    lines.push("- **" + copy.village + ":** " + trimValue(els.village.value));
    lines.push("- **" + copy.regency + ":** " + regencyLabel());
    lines.push("- **" + copy.consent + ":** " + copy.consentValue);
    lines.push("");
    lines.push("### " + copy.about);
    lines.push("- **" + copy.name + ":** " + trimValue(els.name.value));
    lines.push("- **" + copy.instagram + ":** " + trimValue(els.instagram.value));
    lines.push("- **" + copy.email + ":** " + trimValue(els.email.value));
    lines.push("");
    lines.push("### " + copy.connection);
    selectedRoles().forEach(function (role) {
      lines.push("- " + copy.roles[role]);
    });
    lines.push("");
    lines.push("### " + copy.notes);
    var notes = trimValue(els.notes.value);
    lines.push(notes || copy.noNotes);
    lines.push("");
    lines.push("---");
    lines.push(copy.footer);
    return {
      title: "[Dialect volunteer] " + currentDialectLabel(),
      body: lines.join("\n")
    };
  }

  function issueUrl(issue) {
    var params = new URLSearchParams();
    params.set("title", issue.title);
    params.set("body", issue.body);
    params.set("labels", "volunteer");
    return REPO + "/issues/new?" + params.toString();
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

  function resetCopyState() {
    if (copiedTimer) {
      window.clearTimeout(copiedTimer);
      copiedTimer = null;
    }
    isCopied = false;
    els.copyBtn.classList.remove("copied");
    els.copyLabel.textContent = COPY[currentLang()].copyLabel;
  }

  form.addEventListener("input", handleFormChange);
  form.addEventListener("change", handleFormChange);

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!validateAll()) {
      setStatus("fixFields", true);
      return;
    }
    var issue = buildIssue();
    setStatus("opening", false);
    window.open(issueUrl(issue), "_blank", "noopener");
  });

  els.copyBtn.addEventListener("click", function () {
    if (!validateAll()) {
      setStatus("fixFields", true);
      return;
    }
    var issue = buildIssue();
    copyText(issue.title + "\n\n" + issue.body).then(function () {
      isCopied = true;
      els.copyBtn.classList.add("copied");
      els.copyLabel.textContent = COPY[currentLang()].copiedLabel;
      setStatus("copied", false);
      if (copiedTimer) window.clearTimeout(copiedTimer);
      copiedTimer = window.setTimeout(resetCopyState, 2200);
    }).catch(function () {
      setStatus("copyFailed", true);
    });
  });

  html.addEventListener("kerincilang:language", function () {
    Object.keys(activeErrors).forEach(function (key) {
      var err = document.getElementById(ERROR_IDS[key]);
      if (err) err.textContent = COPY[currentLang()].errors[activeErrors[key]] || "";
    });
    if (statusKey) els.status.textContent = statusText(statusKey);
    if (isCopied) els.copyLabel.textContent = COPY[currentLang()].copiedLabel;
  });

  updateConditionals();
})();
