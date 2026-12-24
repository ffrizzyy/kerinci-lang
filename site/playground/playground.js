(function () {
  "use strict";

  var DATA = window.KRC_PLAYGROUND || {};
  var WS = window.KRCWorkspace;
  var Editor = window.KRCEditor;
  var CM = window.KRC_CM;
  var STORAGE_KEY = "kerincilang-playground";
  var STORAGE_THEME = "kerincilang-theme";
  var STORAGE_LANG = "kerincilang-lang";
  var RUN_TIMEOUT = 5000;
  var BOOT_TIMEOUT = 60000;
  var PANELS = ["output", "input", "problems", "debugger"];
  var PANES = ["files", "editor", "input", "output", "problems", "debugger"];

  var STR = {
    en: {
      title: "KerinciLang Playground — browser compiler and editor",
      desc: "KerinciLang Playground — write, edit, and run KerinciLang in your browser with dialect-aware highlighting, autocomplete, input, and examples.",
      editorLabel: "Code editor",
      themeToDark: "Switch to dark theme",
      themeToLight: "Switch to light theme",
      runTitle: "Run active file ({mod}+Enter)",
      engineLoading: "Engine loading…",
      engineReady: "Engine ready",
      engineRunning: "Engine running…",
      engineDebugging: "Debugging…",
      engineError: "Engine error",
      engineTimeout: "Engine timed out",
      bootFailedNotice: "The engine could not load. Check your connection, then press Run to try again.",
      bootFailedAnnounce: "Engine failed to load. Check your connection and try Run again.",
      bootTimeoutNotice: "The engine took more than 60 seconds to load. Check your connection, then press Run to try again.",
      bootTimeoutAnnounce: "Engine load timed out. Press Run to try again.",
      bootTimeoutMeta: "Engine load timed out",
      engineFailedMeta: "Engine failed to load",
      workerUnsupportedNotice: "This browser does not support Web Workers, so code cannot run here.",
      engineCrashNotice: "The engine stopped unexpectedly. Press Run to try again.",
      engineCrashAnnounce: "Engine stopped unexpectedly.",
      outputCrashNotice: "The engine stopped unexpectedly. Press Run to try again.",
      emptyCodeNotice: "Nothing to run — the active file is empty.",
      waitingEngineMeta: "Waiting for the engine to load…",
      waitingEngineAnnounce: "Engine is loading. Your code will run when it is ready.",
      runMeta: "Running {file}…",
      runDoneMeta: "Finished in {ms}",
      runFailedMeta: "Finished with errors in {ms}",
      runDoneAnnounce: "Finished in {ms}.",
      runFailedAnnounce: "Finished with errors in {ms}.",
      runStoppedAnnounce: "Run stopped.",
      runStoppedMeta: "Stopped",
      runTimeoutNotice: "Timed out after 5 seconds. The engine was stopped.",
      runTimeoutMeta: "Timed out after 5 s",
      runTimeoutAnnounce: "Run timed out after 5 seconds.",
      outputNoOutputNotice: "Program finished without printing anything.",
      outputFailedNotice: "Program finished with errors and no output.",
      outputStoppedNotice: "Run stopped.",
      outputTimeoutNotice: "Timed out after 5 seconds. The engine was stopped.",
      outputBootFailedNotice: "The engine could not load. Check your connection, then press Run to try again.",
      outputBootTimeoutNotice: "The engine took more than 60 seconds to load. Check your connection, then press Run to try again.",
      outputInitialPrompt: "Press Run to see program output here.",
      outputClearedAnnounce: "Output cleared.",
      copyOk: "Output copied.",
      copyEmpty: "Nothing to copy yet.",
      copyFailed: "Could not copy output. Select it and copy manually.",
      dialectLegacy: "v0.5 defaults",
      dialectDetected: "{name} (header)",
      dialectSelected: "{name} (picker)",
      dialectConflict: "{header} header → {picker} run",
      dialectUnknown: "Header “{name}” not recognised — using {fallback}",
      conflictText: "Line 1 header says {header}, but the dialect picker says {picker}. Run uses {picker} for this run without changing your code; highlighting follows the header.",
      cursorPos: "Ln {line}, Col {col}",
      cursorSelection: "Sel {n}",
      cursorSelectionMany: "Sel {n} · {c} cursors",
      problemError: "Error",
      problemWarning: "Warning",
      problemInfo: "Info",
      problemHint: "Hint",
      runtimeErrorFallback: "Runtime error",
      importUnsupported: "Import (ambik) is not available in the browser workspace. Run this file with the KerinciLang CLI app instead.",
      problemLocation: "{severity} · Ln {line}, Col {col}",
      renameFile: "Rename {name}",
      duplicateFile: "Duplicate {name}",
      deleteFile: "Delete {name}",
      closeTab: "Close {name}",
      newFileTitle: "New file",
      renameTitle: "Rename file",
      fileNameLabel: "File name",
      fileNameHint: "Names end in .krc and can be up to 64 characters. Letters, digits, spaces, - and _ are safe.",
      createBtn: "Create",
      renameBtn: "Rename",
      cancelBtn: "Cancel",
      deleteBtn: "Delete",
      replaceBtn: "Replace",
      importBtn: "Import",
      resetBtn: "Reset workspace",
      closeBtn: "Close",
      errEmpty: "Enter a file name.",
      errBadChars: "Use a name without slashes or control characters.",
      errTooLong: "File names can be at most 64 characters.",
      errDuplicate: "A file with that name already exists.",
      filesLimitTitle: "File limit reached",
      filesLimitMessage: "A workspace can hold up to 100 files.",
      cannotDeleteTitle: "Cannot delete file",
      cannotDeleteMessage: "A workspace needs at least one file.",
      keepTabAnnounce: "Keep at least one tab open.",
      deleteTitle: "Delete file?",
      deleteMessage: "Delete “{name}”? This cannot be undone.",
      deletedAnnounce: "Deleted {name}.",
      renamedAnnounce: "Renamed {old} to {new}.",
      createdAnnounce: "Created {name}.",
      duplicatedAnnounce: "Duplicated as {name}.",
      openedAnnounce: "Opened {name}.",
      replacedAnnounce: "Replaced {name}.",
      openKrcErrorTitle: "Could not open file",
      openKrcTooLarge: "The file is larger than the 1 MB limit for one file.",
      openKrcReadError: "The file could not be read.",
      replaceTitle: "Replace file?",
      replaceMessage: "A file named “{name}” already exists. Replace its contents with the opened file?",
      saveErrorTitle: "Could not save file",
      saveErrorMessage: "The file could not be saved: {detail}",
      savedAnnounce: "Saved {name}.",
      jsonExportedAnnounce: "Project exported as {name}.",
      importErrorTitle: "Could not import project",
      importErrorIntro: "This project file is not valid:",
      importTooLarge: "The project file is larger than the allowed workspace size.",
      importReadError: "The project file could not be read.",
      importConfirmTitle: "Import project?",
      importConfirmMessage: "Import “{name}” ({files})? This replaces the current workspace files.",
      projectImportedAnnounce: "Project imported.",
      resetTitle: "Reset workspace?",
      resetMessage: "Replace the current workspace with the starter example? Your files, input text, and layout will be reset.",
      resetAnnounce: "Workspace reset.",
      stdinTooLarge: "Input is limited to 256 KB.",
      exOpen: "Open in new tab",
      exSource: "Source",
      exOutput: "Output",
      exVariantsAria: "Dialect variant",
      exOpenAnnounce: "Opened example {title} ({dialect}) as {file}.",
      shortcutsEmpty: "No shortcuts match.",
      scGeneral: "General",
      scEditor: "Editor",
      scRun: "Run active file",
      scStop: "Stop running code",
      scSave: "Save active file as .krc",
      scOpen: "Open a .krc file",
      scShortcuts: "Keyboard shortcuts",
      scFind: "Find and replace",
      scGoto: "Go to line",
      scComment: "Toggle comment",
      scUndo: "Undo",
      scRedo: "Redo",
      scIndent: "Indent",
      scOutdent: "Outdent",
      scFold: "Fold block",
      scUnfold: "Unfold block",
      resultClean: "No problems found.",
      formatNotReadyTitle: "Engine is not ready",
      formatReadyNotice: "The engine is still loading. Try Format again when it is ready.",
      formatDoneAnnounce: "Formatted {name}.",
      formatUnchangedAnnounce: "{name} is already formatted.",
      formatFailedAnnounce: "Could not format {name} — fix the problems first.",
      formatFailedTitle: "Could not format {name}",
      formatFailedMessage: "Fix these problems, then try Format again:",
      debugWaitingMeta: "Waiting for the engine to record the trace…",
      debugRecordingMeta: "Debugging {file}…",
      debugPausedMeta: "Paused at line {line} · step {step} / {total}",
      debugPausedAnnounce: "Paused at line {line}.",
      debugFinishedAnnounce: "Debugging finished in {ms}.",
      debugFailedAnnounce: "Debugging stopped on an error in {ms}.",
      debugStoppedAnnounce: "Debugging stopped.",
      debugLostNotice: "Debugging stopped because the engine stopped responding. Press Debug to try again.",
      debugLostAnnounce: "Debugging stopped because the engine stopped responding.",
      debugBpSetAnnounce: "Breakpoint added at line {line}.",
      debugBpRemovedAnnounce: "Breakpoint removed at line {line}.",
      debugStatusLoading: "Preparing debug trace…",
      debugStatusPaused: "Paused at line {line}, col {col} · in {function}",
      debugStatusError: "Stopped at runtime error on line {line}, col {col}",
      debugStatusFinished: "Trace finished · {total} steps",
      debugStatusNoSteps: "Trace finished with no recorded steps",
      debugStatusLimit: "Trace stopped at the 20,000 step limit",
      debugCounter: "Step {step} / {total}",
      debugNoteTraceTruncated: "The trace reached the 20,000 step limit; later steps are not recorded.",
      debugNoteOutputTruncated: "Program output was shortened to 64 KB.",
      debugNoLocals: "No local variables at this step.",
      debugNoGlobals: "No global variables at this step.",
      debugNoStack: "No stack frames recorded.",
      debugFrameLoc: "Ln {line}, Col {col}",
      cmdGroupDebug: "Debugger",
      cmdDebug: "Debug active file",
      cmdContinue: "Continue debugging",
      cmdStepOver: "Step over",
      cmdStepInto: "Step into",
      cmdStepOut: "Step out",
      cmdRestartDebug: "Restart debugging",
      cmdToggleBreakpoint: "Toggle breakpoint at cursor line",
      scDebugger: "Debugger",
      scDebug: "Start debugging / Continue",
      scStepOver: "Step over",
      scStepInto: "Step into",
      scStepOut: "Step out",
      scBreakpoint: "Toggle breakpoint on cursor line",
      updateAvailableText: "A new version of Playground is ready. Reload to update.",
      updateAvailableAnnounce: "A new version of Playground is ready.",
      offlineUnsupportedNote: "Offline caching is not available in this browser; Playground still works while online.",
      offlineAnnounce: "You are offline.",
      onlineAnnounce: "Back online.",
      installApp: "Install Playground app",
      installedAnnounce: "Playground app installed.",
      installUnavailableAnnounce: "Install is not available in this browser.",
      cmdInstall: "Install Playground app",
      zipExportedAnnounce: "Project exported as {name}.",
      zipExportErrorTitle: "Could not export ZIP",
      zipExportErrorMessage: "The project could not be packed into a ZIP file:",
      zipImportErrorTitle: "Could not import ZIP",
      zipImportErrorIntro: "This ZIP archive is not valid:",
      zipImportTooLarge: "The ZIP file is larger than the allowed import size.",
      zipImportReadError: "The ZIP file could not be read.",
      zipImportConfirmTitle: "Import ZIP project?",
      zipImportedAnnounce: "ZIP project imported.",
      zipErrors: {
        codec: "The ZIP codec is unavailable in this browser.",
        corrupt: "The archive is damaged or not a valid ZIP file.",
        size: "The ZIP file is too large.",
        entries: "The archive contains too many entries.",
        path: "The archive contains an unsafe file path.",
        entry: "The archive contains an unsupported file.",
        compression: "The archive uses an unsupported compression method.",
        missing: "A file listed in the archive project is missing.",
        extra: "The archive contains a .krc file that the manifest does not list.",
        duplicate: "The archive contains duplicate file names.",
        manifest: "The project.json manifest is not valid.",
        total: "The archive contents exceed the workspace size limit."
      },
      shareMeta: "{files} · {chars} characters in the link",
      shareWarn: "This link is long ({chars} characters) and may not open in every app or browser. If it fails, export a ZIP project instead.",
      shareCopiedAnnounce: "Share link copied.",
      shareCopyFailed: "Could not copy the link. Select it and copy manually.",
      shareTooLargeTitle: "Link is too large",
      shareTooLargeMessage: "This workspace is too large to fit in a share link. Export it as a ZIP project instead.",
      shareCodecError: "Share links are unavailable in this browser.",
      shareLoadTitle: "Open shared workspace?",
      shareLoadMessage: "This link contains the workspace “{name}” ({files}). Opening it replaces your current files, input text, and layout.",
      shareLoadBtn: "Open shared workspace",
      shareLoadedAnnounce: "Shared workspace opened.",
      shareKeptAnnounce: "Kept your current workspace.",
      shareInvalidTitle: "Could not open share link",
      shareInvalidIntro: "This share link is not valid:",
      shareBuildFailed: "The share link could not be created:",
      cmdGroupRun: "Run",
      cmdGroupFile: "Files and projects",
      cmdGroupEditor: "Editor",
      cmdGroupView: "View",
      cmdGroupSettings: "Settings",
      cmdGroupWorkspace: "Workspace",
      cmdRun: "Run active file",
      cmdStop: "Stop running code",
      cmdFormat: "Format active file",
      cmdShare: "Share workspace link…",
      cmdCopyLink: "Copy share link",
      cmdNewFile: "New file…",
      cmdRenameFile: "Rename active file…",
      cmdDeleteFile: "Delete active file…",
      cmdOpenKrc: "Open .krc file…",
      cmdSaveKrc: "Save active file as .krc",
      cmdExportJson: "Export project JSON",
      cmdImportJson: "Import project JSON",
      cmdExportZip: "Export ZIP project",
      cmdImportZip: "Import ZIP project",
      cmdFind: "Find",
      cmdReplace: "Find and replace",
      cmdGoto: "Go to line",
      cmdFold: "Toggle fold at cursor",
      cmdWrap: "Toggle line wrap",
      cmdMinimap: "Toggle minimap",
      cmdSidebar: "Toggle file sidebar",
      cmdPanel: "Toggle output panel",
      cmdExamples: "Open examples",
      cmdDialectNext: "Switch dialect → {name}",
      cmdDialectAuto: "Dialect: Auto (header)",
      cmdDialectSiulak: "Dialect: Siulak",
      cmdDialectKotoPayang: "Dialect: Koto Payang",
      cmdDialectRawang: "Dialect: Rawang",
      cmdDialectSemurup: "Dialect: Semurup",
      cmdDialectSungaiLiuk: "Dialect: Sungai Liuk",
      cmdDialectSungaiPenuh: "Dialect: Sungai Penuh",
      cmdTheme: "Switch theme (light/dark)",
      cmdLanguage: "Switch language (English/Indonesia)",
      cmdShortcuts: "Keyboard shortcuts",
      cmdLicenses: "Licenses",
      cmdReset: "Reset workspace…",
      paletteEmpty: "No commands match.",
      scPalette: "Command palette",
      projectErrors: {
        json: "The file is not valid JSON.",
        format: "The project format marker is missing or wrong.",
        version: "The project version is not supported.",
        workspace_name: "The workspace name is missing.",
        "files.empty": "The project has no files.",
        "files.type": "Files must be a list.",
        "files.limit": "The project has more than 100 files.",
        "file.size": "A file is larger than 1 MB.",
        "total.size": "The files exceed the 5 MB workspace limit.",
        "file.code": "A file is missing its code text.",
        "file.type": "A file entry is not valid.",
        "file.name.duplicate": "Two files have the same name.",
        "files.list": "The file list is inconsistent.",
        "file.name": "A file name is invalid.",
        stdin: "The input text is missing.",
        stdin_size: "The input text is larger than 256 KB.",
        dialect: "The dialect setting is not supported.",
        active: "The active file is not in the file list.",
        token: "The share link is incomplete or damaged.",
        too_large: "The workspace is too large to fit in a share link.",
        generic: "The project file is not valid."
      }
    },
    id: {
      title: "KerinciLang Playground — kompiler dan editor peramban",
      desc: "KerinciLang Playground — tulis, edit, dan jalankan KerinciLang di peramban dengan pewarnaan dialek, pelengkapan otomatis, masukan, dan contoh.",
      editorLabel: "Editor kode",
      themeToDark: "Ganti ke tema gelap",
      themeToLight: "Ganti ke tema terang",
      runTitle: "Jalankan berkas aktif ({mod}+Enter)",
      engineLoading: "Mesin memuat…",
      engineReady: "Mesin siap",
      engineRunning: "Mesin menjalankan…",
      engineDebugging: "Men-debug…",
      engineError: "Kesalahan mesin",
      engineTimeout: "Mesin kehabisan waktu",
      bootFailedNotice: "Mesin tidak dapat dimuat. Periksa koneksi Anda, lalu tekan Jalankan untuk mencoba lagi.",
      bootFailedAnnounce: "Mesin gagal dimuat. Periksa koneksi Anda dan coba Jalankan lagi.",
      bootTimeoutNotice: "Mesin memerlukan lebih dari 60 detik untuk dimuat. Periksa koneksi Anda, lalu tekan Jalankan untuk mencoba lagi.",
      bootTimeoutAnnounce: "Pemuatan mesin kehabisan waktu. Tekan Jalankan untuk mencoba lagi.",
      bootTimeoutMeta: "Pemuatan mesin kehabisan waktu",
      engineFailedMeta: "Mesin gagal dimuat",
      workerUnsupportedNotice: "Peramban ini tidak mendukung Web Worker, jadi kode tidak dapat dijalankan di sini.",
      engineCrashNotice: "Mesin berhenti secara tak terduga. Tekan Jalankan untuk mencoba lagi.",
      engineCrashAnnounce: "Mesin berhenti secara tak terduga.",
      outputCrashNotice: "Mesin berhenti secara tak terduga. Tekan Jalankan untuk mencoba lagi.",
      emptyCodeNotice: "Tidak ada yang dijalankan — berkas aktif kosong.",
      waitingEngineMeta: "Menunggu mesin dimuat…",
      waitingEngineAnnounce: "Mesin sedang dimuat. Kode Anda akan berjalan setelah siap.",
      runMeta: "Menjalankan {file}…",
      runDoneMeta: "Selesai dalam {ms}",
      runFailedMeta: "Selesai dengan kesalahan dalam {ms}",
      runDoneAnnounce: "Selesai dalam {ms}.",
      runFailedAnnounce: "Selesai dengan kesalahan dalam {ms}.",
      runStoppedAnnounce: "Proses dihentikan.",
      runStoppedMeta: "Dihentikan",
      runTimeoutNotice: "Kehabisan waktu setelah 5 detik. Mesin dihentikan.",
      runTimeoutMeta: "Kehabisan waktu setelah 5 dtk",
      runTimeoutAnnounce: "Proses kehabisan waktu setelah 5 detik.",
      outputNoOutputNotice: "Program selesai tanpa mencetak apa pun.",
      outputFailedNotice: "Program selesai dengan kesalahan tanpa keluaran.",
      outputStoppedNotice: "Proses dihentikan.",
      outputTimeoutNotice: "Kehabisan waktu setelah 5 detik. Mesin dihentikan.",
      outputBootFailedNotice: "Mesin tidak dapat dimuat. Periksa koneksi Anda, lalu tekan Jalankan untuk mencoba lagi.",
      outputBootTimeoutNotice: "Mesin memerlukan lebih dari 60 detik untuk dimuat. Periksa koneksi Anda, lalu tekan Jalankan untuk mencoba lagi.",
      outputInitialPrompt: "Tekan Jalankan untuk melihat keluaran program di sini.",
      outputClearedAnnounce: "Keluaran dibersihkan.",
      copyOk: "Keluaran disalin.",
      copyEmpty: "Belum ada yang bisa disalin.",
      copyFailed: "Tidak dapat menyalin keluaran. Pilih dan salin secara manual.",
      dialectLegacy: "default v0.5",
      dialectDetected: "{name} (header)",
      dialectSelected: "{name} (pemilih)",
      dialectConflict: "header {header} → jalankan {picker}",
      dialectUnknown: "Header “{name}” tidak dikenali — memakai {fallback}",
      conflictText: "Header baris 1 menyebut {header}, tetapi pemilih dialek menyebut {picker}. Jalankan memakai {picker} untuk proses ini tanpa mengubah kode Anda; pewarnaan mengikuti header.",
      cursorPos: "Baris {line}, Kol {col}",
      cursorSelection: "Pilih {n}",
      cursorSelectionMany: "Pilih {n} · {c} kursor",
      problemError: "Kesalahan",
      problemWarning: "Peringatan",
      problemInfo: "Info",
      problemHint: "Petunjuk",
      runtimeErrorFallback: "Kesalahan runtime",
      importUnsupported: "Impor (ambik) tidak tersedia di ruang kerja peramban. Jalankan berkas ini dengan aplikasi CLI KerinciLang.",
      problemLocation: "{severity} · Baris {line}, Kol {col}",
      renameFile: "Ganti nama {name}",
      duplicateFile: "Duplikat {name}",
      deleteFile: "Hapus {name}",
      closeTab: "Tutup {name}",
      newFileTitle: "Berkas baru",
      renameTitle: "Ganti nama berkas",
      fileNameLabel: "Nama berkas",
      fileNameHint: "Nama berakhiran .krc dan maksimal 64 karakter. Huruf, angka, spasi, - dan _ aman.",
      createBtn: "Buat",
      renameBtn: "Ganti nama",
      cancelBtn: "Batal",
      deleteBtn: "Hapus",
      replaceBtn: "Ganti",
      importBtn: "Impor",
      resetBtn: "Atur ulang ruang kerja",
      closeBtn: "Tutup",
      errEmpty: "Masukkan nama berkas.",
      errBadChars: "Gunakan nama tanpa garis miring atau karakter kontrol.",
      errTooLong: "Nama berkas maksimal 64 karakter.",
      errDuplicate: "Berkas dengan nama itu sudah ada.",
      filesLimitTitle: "Batas berkas tercapai",
      filesLimitMessage: "Ruang kerja dapat menampung hingga 100 berkas.",
      cannotDeleteTitle: "Tidak dapat menghapus berkas",
      cannotDeleteMessage: "Ruang kerja membutuhkan setidaknya satu berkas.",
      keepTabAnnounce: "Biarkan setidaknya satu tab tetap terbuka.",
      deleteTitle: "Hapus berkas?",
      deleteMessage: "Hapus “{name}”? Tindakan ini tidak dapat dibatalkan.",
      deletedAnnounce: "Menghapus {name}.",
      renamedAnnounce: "Mengganti nama {old} menjadi {new}.",
      createdAnnounce: "Membuat {name}.",
      duplicatedAnnounce: "Diduplikasi sebagai {name}.",
      openedAnnounce: "Membuka {name}.",
      replacedAnnounce: "Mengganti {name}.",
      openKrcErrorTitle: "Tidak dapat membuka berkas",
      openKrcTooLarge: "Berkas lebih besar dari batas 1 MB per berkas.",
      openKrcReadError: "Berkas tidak dapat dibaca.",
      replaceTitle: "Ganti berkas?",
      replaceMessage: "Berkas bernama “{name}” sudah ada. Ganti isinya dengan berkas yang dibuka?",
      saveErrorTitle: "Tidak dapat menyimpan berkas",
      saveErrorMessage: "Berkas tidak dapat disimpan: {detail}",
      savedAnnounce: "Menyimpan {name}.",
      jsonExportedAnnounce: "Proyek diekspor sebagai {name}.",
      importErrorTitle: "Tidak dapat mengimpor proyek",
      importErrorIntro: "Berkas proyek ini tidak valid:",
      importTooLarge: "Berkas proyek lebih besar dari ukuran ruang kerja yang diizinkan.",
      importReadError: "Berkas proyek tidak dapat dibaca.",
      importConfirmTitle: "Impor proyek?",
      importConfirmMessage: "Impor “{name}” ({files})? Ini menggantikan berkas ruang kerja saat ini.",
      projectImportedAnnounce: "Proyek diimpor.",
      resetTitle: "Atur ulang ruang kerja?",
      resetMessage: "Ganti ruang kerja saat ini dengan contoh awal? Berkas, teks masukan, dan tata letak Anda akan diatur ulang.",
      resetAnnounce: "Ruang kerja diatur ulang.",
      stdinTooLarge: "Masukan dibatasi 256 KB.",
      exOpen: "Buka di tab baru",
      exSource: "Sumber",
      exOutput: "Keluaran",
      exVariantsAria: "Varian dialek",
      exOpenAnnounce: "Membuka contoh {title} ({dialect}) sebagai {file}.",
      shortcutsEmpty: "Tidak ada pintasan yang cocok.",
      scGeneral: "Umum",
      scEditor: "Editor",
      scRun: "Jalankan berkas aktif",
      scStop: "Hentikan kode yang berjalan",
      scSave: "Simpan berkas aktif sebagai .krc",
      scOpen: "Buka berkas .krc",
      scShortcuts: "Pintasan papan ketik",
      scFind: "Cari dan ganti",
      scGoto: "Ke baris",
      scComment: "Alihkan komentar",
      scUndo: "Urungkan",
      scRedo: "Ulangi",
      scIndent: "Inden",
      scOutdent: "Kurangi inden",
      scFold: "Lipat blok",
      scUnfold: "Buka lipatan blok",
      resultClean: "Tidak ada masalah.",
      formatNotReadyTitle: "Mesin belum siap",
      formatReadyNotice: "Mesin masih dimuat. Coba Rapikan lagi setelah siap.",
      formatDoneAnnounce: "Merapikan {name}.",
      formatUnchangedAnnounce: "{name} sudah rapi.",
      formatFailedAnnounce: "Tidak dapat merapikan {name} — perbaiki masalahnya dulu.",
      formatFailedTitle: "Tidak dapat merapikan {name}",
      formatFailedMessage: "Perbaiki masalah berikut, lalu coba Rapikan lagi:",
      debugWaitingMeta: "Menunggu mesin merekam jejak…",
      debugRecordingMeta: "Men-debug {file}…",
      debugPausedMeta: "Berhenti di baris {line} · langkah {step} / {total}",
      debugPausedAnnounce: "Berhenti di baris {line}.",
      debugFinishedAnnounce: "Debug selesai dalam {ms}.",
      debugFailedAnnounce: "Debug berhenti karena kesalahan dalam {ms}.",
      debugStoppedAnnounce: "Debug dihentikan.",
      debugLostNotice: "Debug dihentikan karena mesin berhenti merespons. Tekan Debug untuk mencoba lagi.",
      debugLostAnnounce: "Debug dihentikan karena mesin berhenti merespons.",
      debugBpSetAnnounce: "Titik henti ditambahkan di baris {line}.",
      debugBpRemovedAnnounce: "Titik henti dihapus di baris {line}.",
      debugStatusLoading: "Menyiapkan jejak debug…",
      debugStatusPaused: "Berhenti di baris {line}, kol {col} · di {function}",
      debugStatusError: "Berhenti pada kesalahan runtime di baris {line}, kol {col}",
      debugStatusFinished: "Jejak selesai · {total} langkah",
      debugStatusNoSteps: "Jejak selesai tanpa langkah tercatat",
      debugStatusLimit: "Jejak berhenti di batas 20.000 langkah",
      debugCounter: "Langkah {step} / {total}",
      debugNoteTraceTruncated: "Jejak mencapai batas 20.000 langkah; langkah berikutnya tidak direkam.",
      debugNoteOutputTruncated: "Keluaran program dipendekkan ke 64 KB.",
      debugNoLocals: "Tidak ada variabel lokal pada langkah ini.",
      debugNoGlobals: "Tidak ada variabel global pada langkah ini.",
      debugNoStack: "Tidak ada bingkai tumpukan tercatat.",
      debugFrameLoc: "Baris {line}, Kol {col}",
      cmdGroupDebug: "Debugger",
      cmdDebug: "Debug berkas aktif",
      cmdContinue: "Lanjutkan debug",
      cmdStepOver: "Lewati langkah",
      cmdStepInto: "Masuk langkah",
      cmdStepOut: "Keluar langkah",
      cmdRestartDebug: "Mulai ulang debug",
      cmdToggleBreakpoint: "Alihkan titik henti di baris kursor",
      scDebugger: "Debugger",
      scDebug: "Mulai debug / Lanjutkan",
      scStepOver: "Lewati langkah",
      scStepInto: "Masuk langkah",
      scStepOut: "Keluar langkah",
      scBreakpoint: "Alihkan titik henti di baris kursor",
      updateAvailableText: "Versi baru Playground tersedia. Muat ulang untuk memperbarui.",
      updateAvailableAnnounce: "Versi baru Playground tersedia.",
      offlineUnsupportedNote: "Cache luring tidak tersedia di peramban ini; Playground tetap berjalan saat daring.",
      offlineAnnounce: "Anda sedang luring.",
      onlineAnnounce: "Kembali daring.",
      installApp: "Pasang aplikasi Playground",
      installedAnnounce: "Aplikasi Playground terpasang.",
      installUnavailableAnnounce: "Pemasangan tidak tersedia di peramban ini.",
      cmdInstall: "Pasang aplikasi Playground",
      zipExportedAnnounce: "Proyek diekspor sebagai {name}.",
      zipExportErrorTitle: "Tidak dapat mengekspor ZIP",
      zipExportErrorMessage: "Proyek tidak dapat dikemas menjadi berkas ZIP:",
      zipImportErrorTitle: "Tidak dapat mengimpor ZIP",
      zipImportErrorIntro: "Arsip ZIP ini tidak valid:",
      zipImportTooLarge: "Berkas ZIP lebih besar dari ukuran impor yang diizinkan.",
      zipImportReadError: "Berkas ZIP tidak dapat dibaca.",
      zipImportConfirmTitle: "Impor proyek ZIP?",
      zipImportedAnnounce: "Proyek ZIP diimpor.",
      zipErrors: {
        codec: "Kodek ZIP tidak tersedia di peramban ini.",
        corrupt: "Arsip rusak atau bukan berkas ZIP yang valid.",
        size: "Berkas ZIP terlalu besar.",
        entries: "Arsip berisi terlalu banyak entri.",
        path: "Arsip berisi jalur berkas yang tidak aman.",
        entry: "Arsip berisi berkas yang tidak didukung.",
        compression: "Arsip memakai metode kompresi yang tidak didukung.",
        missing: "Berkas yang tercantum dalam proyek arsip tidak ada.",
        extra: "Arsip berisi berkas .krc yang tidak tercantum dalam manifes.",
        duplicate: "Arsip berisi nama berkas ganda.",
        manifest: "Manifes project.json tidak valid.",
        total: "Isi arsip melebihi batas ukuran ruang kerja."
      },
      shareMeta: "{files} · {chars} karakter di tautan",
      shareWarn: "Tautan ini panjang ({chars} karakter) dan mungkin tidak terbuka di setiap aplikasi atau peramban. Jika gagal, ekspor proyek ZIP saja.",
      shareCopiedAnnounce: "Tautan berbagi disalin.",
      shareCopyFailed: "Tidak dapat menyalin tautan. Pilih dan salin secara manual.",
      shareTooLargeTitle: "Tautan terlalu besar",
      shareTooLargeMessage: "Ruang kerja ini terlalu besar untuk dimasukkan ke tautan berbagi. Ekspor sebagai proyek ZIP saja.",
      shareCodecError: "Tautan berbagi tidak tersedia di peramban ini.",
      shareLoadTitle: "Buka ruang kerja bersama?",
      shareLoadMessage: "Tautan ini berisi ruang kerja “{name}” ({files}). Membukanya menggantikan berkas, teks masukan, dan tata letak Anda saat ini.",
      shareLoadBtn: "Buka ruang kerja bersama",
      shareLoadedAnnounce: "Ruang kerja bersama dibuka.",
      shareKeptAnnounce: "Tetap memakai ruang kerja Anda saat ini.",
      shareInvalidTitle: "Tidak dapat membuka tautan berbagi",
      shareInvalidIntro: "Tautan berbagi ini tidak valid:",
      shareBuildFailed: "Tautan berbagi tidak dapat dibuat:",
      cmdGroupRun: "Jalankan",
      cmdGroupFile: "Berkas dan proyek",
      cmdGroupEditor: "Editor",
      cmdGroupView: "Tampilan",
      cmdGroupSettings: "Pengaturan",
      cmdGroupWorkspace: "Ruang kerja",
      cmdRun: "Jalankan berkas aktif",
      cmdStop: "Hentikan kode yang berjalan",
      cmdFormat: "Rapikan berkas aktif",
      cmdShare: "Bagikan tautan ruang kerja…",
      cmdCopyLink: "Salin tautan berbagi",
      cmdNewFile: "Berkas baru…",
      cmdRenameFile: "Ganti nama berkas aktif…",
      cmdDeleteFile: "Hapus berkas aktif…",
      cmdOpenKrc: "Buka berkas .krc…",
      cmdSaveKrc: "Simpan berkas aktif sebagai .krc",
      cmdExportJson: "Ekspor JSON proyek",
      cmdImportJson: "Impor JSON proyek",
      cmdExportZip: "Ekspor proyek ZIP",
      cmdImportZip: "Impor proyek ZIP",
      cmdFind: "Cari",
      cmdReplace: "Cari dan ganti",
      cmdGoto: "Ke baris",
      cmdFold: "Alihkan lipatan di kursor",
      cmdWrap: "Tampilkan atau sembunyikan bungkus baris",
      cmdMinimap: "Tampilkan atau sembunyikan minimap",
      cmdSidebar: "Tampilkan atau sembunyikan bilah berkas",
      cmdPanel: "Tampilkan atau sembunyikan panel keluaran",
      cmdExamples: "Buka contoh",
      cmdDialectNext: "Ganti dialek → {name}",
      cmdDialectAuto: "Dialek: Otomatis (header)",
      cmdDialectSiulak: "Dialek: Siulak",
      cmdDialectKotoPayang: "Dialek: Koto Payang",
      cmdDialectRawang: "Dialek: Rawang",
      cmdDialectSemurup: "Dialek: Semurup",
      cmdDialectSungaiLiuk: "Dialek: Sungai Liuk",
      cmdDialectSungaiPenuh: "Dialek: Sungai Penuh",
      cmdTheme: "Ganti tema (terang/gelap)",
      cmdLanguage: "Ganti bahasa (English/Indonesia)",
      cmdShortcuts: "Pintasan papan ketik",
      cmdLicenses: "Lisensi",
      cmdReset: "Atur ulang ruang kerja…",
      paletteEmpty: "Tidak ada perintah yang cocok.",
      scPalette: "Palet perintah",
      projectErrors: {
        json: "Berkas bukan JSON yang valid.",
        format: "Penanda format proyek hilang atau salah.",
        version: "Versi proyek tidak didukung.",
        workspace_name: "Nama ruang kerja tidak ada.",
        "files.empty": "Proyek tidak memiliki berkas.",
        "files.type": "Berkas harus berupa daftar.",
        "files.limit": "Proyek memiliki lebih dari 100 berkas.",
        "file.size": "Ada berkas yang lebih besar dari 1 MB.",
        "total.size": "Berkas melebihi batas ruang kerja 5 MB.",
        "file.code": "Ada berkas tanpa teks kode.",
        "file.type": "Entri berkas tidak valid.",
        "file.name.duplicate": "Dua berkas memiliki nama yang sama.",
        "files.list": "Daftar berkas tidak konsisten.",
        "file.name": "Ada nama berkas yang tidak valid.",
        stdin: "Teks masukan tidak ada.",
        stdin_size: "Teks masukan lebih besar dari 256 KB.",
        dialect: "Pengaturan dialek tidak didukung.",
        active: "Berkas aktif tidak ada dalam daftar berkas.",
        token: "Tautan berbagi tidak lengkap atau rusak.",
        too_large: "Ruang kerja terlalu besar untuk dimuat dalam tautan berbagi.",
        generic: "Berkas proyek tidak valid."
      }
    }
  };

  var D = {};
  var state = null;
  var editor = null;
  var lang = "en";
  var theme = "light";
  var problems = [];
  var lastCursor = { line: 1, col: 1, selected: 0, cursors: 1 };
  var lastRunSummary = { state: "idle" };
  var outputNotice = null;
  var sideTab = "files";
  var exampleState = {};
  var panelTouched = false;
  var firstRun = true;
  var menuOpen = false;
  var drawerSideOpen = false;
  var drawerRightOpen = false;
  var storageFailed = false;
  var saveTimer = null;
  var saveDirty = false;
  var announceTimer = null;
  var activePrompt = null;
  var activeConfirm = null;
  var queuedRun = null;
  var currentRun = null;
  var runToken = 0;
  var diagTimer = null;
  var diagSeq = 0;
  var formatBusy = false;
  var formattingDoc = false;
  var breakpoints = Object.create(null);
  var debug = null;
  var DEBUG_CHUNK = 250;
  var SW_WAIT_TIMEOUT = 3000;
  var pwa = {
    readyPromise: null,
    registration: null,
    bootReady: false,
    unsupported: false,
    offlineNote: false,
    updateWaiting: false,
    deferredInstall: null,
    reloading: false,
    reloaded: false,
    lastOnline: null
  };
  var shareCurrent = null;
  var shareLoadBusy = false;
  var paletteItems = [];
  var paletteIndex = 0;

  var engine = {
    worker: null,
    booted: false,
    booting: false,
    state: "loading",
    bootTimer: null,
    pending: Object.create(null),
    idSeq: 0
  };

  function byId(id) { return document.getElementById(id); }

  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function icon(name) {
    var ns = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(ns, "svg");
    svg.setAttribute("class", "i");
    svg.setAttribute("aria-hidden", "true");
    var use = document.createElementNS(ns, "use");
    use.setAttribute("href", "#i-" + name);
    svg.appendChild(use);
    return svg;
  }

  function format(template, vars) {
    return String(template == null ? "" : template).replace(/\{(\w+)\}/g, function (match, key) {
      return vars && Object.prototype.hasOwnProperty.call(vars, key) ? String(vars[key]) : match;
    });
  }

  function tr() { return STR[lang] || STR.en; }

  function announce(text) {
    if (!D.liveRegion) return;
    if (announceTimer) window.clearTimeout(announceTimer);
    D.liveRegion.textContent = "";
    announceTimer = window.setTimeout(function () {
      announceTimer = null;
      D.liveRegion.textContent = String(text || "");
    }, 30);
  }

  function isMac() {
    var platform = (navigator.platform || "") + " " + (navigator.userAgent || "");
    return /Mac|iPhone|iPad|iPod/i.test(platform);
  }

  function modLabel() { return isMac() ? "⌘" : "Ctrl"; }

  function isMobile() {
    return !!(window.matchMedia && window.matchMedia("(max-width: 47.99rem)").matches);
  }

  function isTablet() {
    return !!(window.matchMedia && window.matchMedia("(min-width: 48rem) and (max-width: 59.99rem)").matches);
  }

  function layoutMode() {
    if (isMobile()) return "mobile";
    if (isTablet()) return "tablet";
    return "desktop";
  }

  function writeStore(key, value) {
    try {
      window.localStorage.setItem(key, value);
      return true;
    } catch (err) {
      return false;
    }
  }

  function namesOfFiles() {
    return state.files.map(function (file) { return file.name; });
  }

  function findFile(name) {
    for (var i = 0; i < state.files.length; i++) {
      if (state.files[i].name === name) return state.files[i];
    }
    return null;
  }

  function activeFile() {
    var file = findFile(state.active);
    if (file) return file;
    if (!state.files.length) return null;
    state.active = state.files[0].name;
    if (state.open.indexOf(state.active) === -1) state.open.push(state.active);
    return state.files[0];
  }

  function dialectName(key) {
    if (key === "legacy") return tr().dialectLegacy;
    var info = DATA.dialects && DATA.dialects[key];
    return (info && info.name) || key;
  }

  function dialectStatusText(resolved) {
    if (resolved.conflict) {
      return format(tr().dialectConflict, {
        header: dialectName(resolved.key),
        picker: dialectName(resolved.picker)
      });
    }
    if (resolved.picker !== "auto") {
      return format(tr().dialectSelected, { name: dialectName(resolved.picker) });
    }
    if (resolved.headerValid) {
      return format(tr().dialectDetected, { name: dialectName(resolved.key) });
    }
    if (resolved.header && !resolved.headerValid) {
      return format(tr().dialectUnknown, {
        name: resolved.header,
        fallback: dialectName("legacy")
      });
    }
    return dialectName("legacy");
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

  function escapeRegExp(text) {
    return String(text).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function readTextFile(file, maxBytes) {
    return new Promise(function (resolve, reject) {
      if (!file) { reject(new Error("read")); return; }
      if (typeof file.size === "number" && file.size > maxBytes) {
        reject(new Error("size"));
        return;
      }
      if (typeof file.text === "function") {
        file.text().then(resolve, reject);
        return;
      }
      var reader = new FileReader();
      reader.onload = function () { resolve(String(reader.result == null ? "" : reader.result)); };
      reader.onerror = function () { reject(reader.error || new Error("read")); };
      reader.readAsText(file);
    });
  }

  function readBinaryFile(file, maxBytes) {
    return new Promise(function (resolve, reject) {
      if (!file) { reject(new Error("read")); return; }
      if (typeof file.size === "number" && file.size > maxBytes) {
        reject(new Error("size"));
        return;
      }
      if (typeof file.arrayBuffer === "function") {
        file.arrayBuffer().then(function (buffer) {
          resolve(new Uint8Array(buffer));
        }, reject);
        return;
      }
      var reader = new FileReader();
      reader.onload = function () { resolve(new Uint8Array(reader.result)); };
      reader.onerror = function () { reject(reader.error || new Error("read")); };
      reader.readAsArrayBuffer(file);
    });
  }

  function downloadData(name, data, mime) {
    try {
      var blob = new Blob([data], { type: mime });
      var url = URL.createObjectURL(blob);
      var link = document.createElement("a");
      link.href = url;
      link.download = name;
      link.style.display = "none";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
      return { saved: true, method: "download" };
    } catch (err) {
      return { saved: false, error: err };
    }
  }

  function saveDataFile(name, data, mime, accept) {
    function fallback() {
      return Promise.resolve(downloadData(name, data, mime));
    }
    if (typeof window.showSaveFilePicker !== "function") return fallback();
    var picker;
    try {
      picker = window.showSaveFilePicker({
        suggestedName: name,
        types: [{ description: "KerinciLang", accept: accept }]
      });
    } catch (err) {
      if (err && err.name === "AbortError") return Promise.resolve({ saved: false, cancelled: true });
      return fallback();
    }
    return Promise.resolve(picker).then(function (handle) {
      return handle.createWritable().then(function (writable) {
        return writable.write(data).then(function () { return writable.close(); });
      }).then(function () {
        return { saved: true, method: "picker" };
      });
    }).catch(function (err) {
      if (err && err.name === "AbortError") return { saved: false, cancelled: true };
      return downloadData(name, data, mime);
    });
  }

  function saveTextFile(name, text, mime, accept) {
    return saveDataFile(name, text, mime, accept);
  }

  function copyText(text) {
    function fallbackCopy() {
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
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).catch(fallbackCopy);
    }
    return fallbackCopy();
  }

  function lineColToOffset(code, line, col) {
    code = String(code || "");
    line = Math.max(1, parseInt(line, 10) || 1);
    col = Math.max(1, parseInt(col, 10) || 1);
    var lines = code.split("\n");
    if (line > lines.length) return code.length;
    var offset = 0;
    for (var i = 0; i < line - 1; i++) offset += lines[i].length + 1;
    return Math.min(code.length, offset + Math.min(lines[line - 1].length, col - 1));
  }

  function formatDuration(ms) {
    var value = Number(ms);
    if (!isFinite(value)) value = 0;
    return String(Math.round(value * 10) / 10) + " ms";
  }

  /* ------------------------------------------------------------------ */
  /* Storage and workspace                                              */
  /* ------------------------------------------------------------------ */

  function loadInitialState() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        var normalized = WS.normalizeState(parsed, DATA);
        if (normalized) return normalized;
      }
    } catch (err) {
      storageFailed = true;
    }
    return WS.defaultWorkspace(DATA);
  }

  function scheduleSave() {
    saveDirty = true;
    if (saveTimer) window.clearTimeout(saveTimer);
    saveTimer = window.setTimeout(function () {
      saveTimer = null;
      saveNow();
    }, 400);
  }

  function saveNow() {
    saveDirty = false;
    try {
      var payload = WS.storedPayload(state);
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
      if (storageFailed) {
        storageFailed = false;
        if (D.storageWarning) D.storageWarning.hidden = true;
      }
    } catch (err) {
      storageFailed = true;
      if (D.storageWarning) D.storageWarning.hidden = false;
    }
  }

  function flushSave() {
    if (saveTimer) {
      window.clearTimeout(saveTimer);
      saveTimer = null;
    }
    if (saveDirty) saveNow();
  }

  /* ------------------------------------------------------------------ */
  /* Theme, language, cursors                                           */
  /* ------------------------------------------------------------------ */

  function updateThemeButton() {
    if (!D.btnTheme) return;
    var dark = theme === "dark";
    var label = dark ? tr().themeToLight : tr().themeToDark;
    D.btnTheme.setAttribute("aria-label", label);
    D.btnTheme.setAttribute("title", label);
    D.btnTheme.setAttribute("aria-pressed", dark ? "true" : "false");
  }

  function applyTheme(next, persist) {
    theme = next === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", theme);
    if (D.themeMeta) D.themeMeta.setAttribute("content", theme === "dark" ? "#0F1209" : "#F7F1E1");
    if (editor && editor.setTheme) editor.setTheme(theme === "dark");
    updateThemeButton();
    if (persist) writeStore(STORAGE_THEME, theme);
  }

  function applyLanguage(next, persist) {
    lang = next === "id" ? "id" : "en";
    document.documentElement.setAttribute("lang", lang);
    document.title = tr().title;
    if (D.metaDesc) D.metaDesc.setAttribute("content", tr().desc);

    Array.prototype.forEach.call(document.querySelectorAll("[data-en][data-id]"), function (node) {
      var value = node.getAttribute("data-" + lang);
      if (value !== null) node.textContent = value;
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-en-aria][data-id-aria]"), function (node) {
      var value = node.getAttribute("data-" + lang + "-aria");
      if (value !== null) node.setAttribute("aria-label", value);
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-en-title][data-id-title]"), function (node) {
      var value = node.getAttribute("data-" + lang + "-title");
      if (value !== null) node.setAttribute("title", value);
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-en-alt][data-id-alt]"), function (node) {
      var value = node.getAttribute("data-" + lang + "-alt");
      if (value !== null) node.setAttribute("alt", value);
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-en-href][data-id-href]"), function (node) {
      var value = node.getAttribute("data-" + lang + "-href");
      if (value !== null) node.setAttribute("href", value);
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-en-placeholder][data-id-placeholder]"), function (node) {
      var value = node.getAttribute("data-" + lang + "-placeholder");
      if (value !== null) node.setAttribute("placeholder", value);
    });

    Array.prototype.forEach.call(D.langBtns, function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-lang") === lang ? "true" : "false");
    });

    if (D.btnRun) D.btnRun.setAttribute("title", format(tr().runTitle, { mod: modLabel() }));
    updateThemeButton();
    if (persist) writeStore(STORAGE_LANG, lang);

    if (editor && editor.setLang) editor.setLang();
    if (editor && editor.setLabel) editor.setLabel(tr().editorLabel);
    renderExamples();
    renderTabs();
    renderFileList();
    renderPanels();
    renderProblems();
    renderCursor(lastCursor);
    updateConflict();
    renderEngineState();
    renderOutputMeta();
    renderOutputEmpty();
    renderDebugger();
    updateDebugControls();
    renderUpdateBanner();
    renderOfflineNote();
    renderInstallEntry();
    if (D.dialogShortcuts && D.dialogShortcuts.open) renderShortcuts(D.shortcutsFilter.value);
    if (D.dialogWord && D.dialogWord.open) renderWordHost(editor ? editor.wordInfoAtCursor() : null);
    if (D.dialogShare && D.dialogShare.open) renderShareMeta();
    if (D.dialogPalette && D.dialogPalette.open) renderPalette(D.paletteInput ? D.paletteInput.value : "");
  }

  function renderCursor(info) {
    if (!D.statusCursor) return;
    if (info) lastCursor = info;
    var cur = lastCursor || { line: 1, col: 1, selected: 0, cursors: 1 };
    D.statusCursor.textContent = format(tr().cursorPos, { line: cur.line || 1, col: cur.col || 1 });
    if (cur.selected > 0) {
      D.statusSelection.hidden = false;
      D.statusSelection.textContent = (cur.cursors > 1)
        ? format(tr().cursorSelectionMany, { n: cur.selected, c: cur.cursors })
        : format(tr().cursorSelection, { n: cur.selected });
    } else {
      D.statusSelection.hidden = true;
      D.statusSelection.textContent = "";
    }
  }

  function onCursorChange(info) {
    lastCursor = info;
    renderCursor(info);
  }

  /* ------------------------------------------------------------------ */
  /* Layout                                                             */
  /* ------------------------------------------------------------------ */

  function scheduleEditorMeasure() {
    if (!editor) return;
    if (editor._view && editor._view.requestMeasure) {
      try { editor._view.requestMeasure(); } catch (err) { /* ignore */ }
    }
    if (editor.refreshMinimap) editor.refreshMinimap();
  }

  function applyLayout() {
    if (!state || !D.workspace) return;
    var mode = layoutMode();
    var desktop = mode === "desktop";
    D.workspace.style.setProperty("--side-w", Math.round(state.layout.sideWidth) + "px");
    D.workspace.style.setProperty("--right-w", Math.round(state.layout.rightWidth) + "px");
    D.workspace.classList.toggle("side-collapsed", desktop && state.layout.sideCollapsed);
    D.workspace.classList.toggle("right-collapsed", desktop && state.layout.rightCollapsed);
    D.workspace.classList.toggle("drawer-side-open", mode === "tablet" && drawerSideOpen);
    D.workspace.classList.toggle("drawer-right-open", mode === "tablet" && drawerRightOpen);
    D.workspace.setAttribute("data-mobile-pane", state.layout.mobilePane);
    if (D.drawerBackdrop) D.drawerBackdrop.hidden = !(mode === "tablet" && (drawerSideOpen || drawerRightOpen));
    if (D.splitLeft) D.splitLeft.setAttribute("aria-valuenow", String(Math.round(state.layout.sideWidth)));
    if (D.splitRight) D.splitRight.setAttribute("aria-valuenow", String(Math.round(state.layout.rightWidth)));

    var sideExpanded = desktop ? !state.layout.sideCollapsed
      : (mode === "tablet" ? drawerSideOpen : state.layout.mobilePane === "files");
    var rightExpanded = desktop ? !state.layout.rightCollapsed
      : (mode === "tablet" ? drawerRightOpen : PANELS.indexOf(state.layout.mobilePane) !== -1);
    if (D.btnToggleSide) D.btnToggleSide.setAttribute("aria-expanded", sideExpanded ? "true" : "false");
    if (D.btnTogglePanel) D.btnTogglePanel.setAttribute("aria-expanded", rightExpanded ? "true" : "false");
    renderMobileBar();
    scheduleEditorMeasure();
  }

  function renderMobileBar() {
    if (!D.mobBtns || !state) return;
    Array.prototype.forEach.call(D.mobBtns, function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-pane") === state.layout.mobilePane ? "true" : "false");
    });
  }

  function closeDrawers() {
    drawerSideOpen = false;
    drawerRightOpen = false;
    applyLayout();
  }

  function toggleSidebar() {
    var mode = layoutMode();
    if (mode === "desktop") {
      state.layout.sideCollapsed = !state.layout.sideCollapsed;
      applyLayout();
      scheduleSave();
    } else if (mode === "tablet") {
      drawerSideOpen = !drawerSideOpen;
      if (drawerSideOpen) drawerRightOpen = false;
      applyLayout();
    } else {
      setMobilePane(state.layout.mobilePane === "files" ? "editor" : "files");
    }
  }

  function togglePanel() {
    var mode = layoutMode();
    if (mode === "desktop") {
      state.layout.rightCollapsed = !state.layout.rightCollapsed;
      applyLayout();
      scheduleSave();
    } else if (mode === "tablet") {
      drawerRightOpen = !drawerRightOpen;
      if (drawerRightOpen) drawerSideOpen = false;
      applyLayout();
    } else {
      if (PANELS.indexOf(state.layout.mobilePane) !== -1) setMobilePane("editor");
      else setMobilePane(state.layout.activePanel);
    }
  }

  function setMobilePane(pane, opts) {
    if (PANES.indexOf(pane) === -1) return;
    opts = opts || {};
    state.layout.mobilePane = pane;
    if (PANELS.indexOf(pane) !== -1) state.layout.activePanel = pane;
    renderPanels();
    applyLayout();
    scheduleSave();
    if (opts.focus && pane === "editor" && editor) editor.focus();
  }

  function setActivePanel(panel, opts) {
    if (PANELS.indexOf(panel) === -1) return;
    opts = opts || {};
    state.layout.activePanel = panel;
    if (isMobile()) state.layout.mobilePane = panel;
    renderPanels();
    if (isMobile()) applyLayout();
    if (opts.focusTab) {
      var tab = byId("ptab-" + panel);
      if (tab) tab.focus();
    }
    scheduleSave();
  }

  function renderPanels() {
    if (!state) return;
    PANELS.forEach(function (panel) {
      var tab = byId("ptab-" + panel);
      var body = byId("panel-" + panel);
      var on = state.layout.activePanel === panel;
      if (tab) {
        tab.setAttribute("aria-selected", on ? "true" : "false");
        tab.tabIndex = on ? 0 : -1;
      }
      if (body) body.hidden = !on;
    });
  }

  function revealEditorAfterPick(focus) {
    var mode = layoutMode();
    if (mode === "tablet") {
      drawerSideOpen = false;
      drawerRightOpen = false;
      applyLayout();
    } else if (mode === "mobile") {
      setMobilePane("editor", { focus: !!focus });
      return;
    }
    if (focus && editor) editor.focus();
  }

  function focusEditorAfterAction() {
    if (layoutMode() === "desktop") {
      if (editor) editor.focus();
    } else {
      revealEditorAfterPick(true);
    }
  }

  function setupSplitter(node, which) {
    if (!node) return;
    var min = which === "left" ? WS.LIMITS.SIDE_MIN : WS.LIMITS.RIGHT_MIN;
    var max = which === "left" ? WS.LIMITS.SIDE_MAX : WS.LIMITS.RIGHT_MAX;
    function current() { return which === "left" ? state.layout.sideWidth : state.layout.rightWidth; }
    function apply(value) {
      value = Math.round(Math.min(max, Math.max(min, value)));
      if (which === "left") state.layout.sideWidth = value;
      else state.layout.rightWidth = value;
      applyLayout();
    }
    node.addEventListener("pointerdown", function (evt) {
      if (evt.button !== undefined && evt.button !== 0) return;
      if (layoutMode() !== "desktop") return;
      evt.preventDefault();
      var startX = evt.clientX;
      var startWidth = current();
      try { node.setPointerCapture(evt.pointerId); } catch (err) { /* ignore */ }
      function move(e) {
        var dx = e.clientX - startX;
        apply(startWidth + (which === "left" ? dx : -dx));
      }
      function up(e) {
        node.removeEventListener("pointermove", move);
        node.removeEventListener("pointerup", up);
        node.removeEventListener("pointercancel", up);
        try { node.releasePointerCapture(evt.pointerId); } catch (err) { /* ignore */ }
        scheduleSave();
      }
      node.addEventListener("pointermove", move);
      node.addEventListener("pointerup", up);
      node.addEventListener("pointercancel", up);
    });
    node.addEventListener("keydown", function (evt) {
      var key = evt.key;
      if (key === "Home") { evt.preventDefault(); apply(min); scheduleSave(); return; }
      if (key === "End") { evt.preventDefault(); apply(max); scheduleSave(); return; }
      if (key !== "ArrowLeft" && key !== "ArrowRight") return;
      evt.preventDefault();
      var delta = key === "ArrowRight" ? 16 : -16;
      apply(current() + (which === "left" ? delta : -delta));
      scheduleSave();
    });
  }

  /* ------------------------------------------------------------------ */
  /* Output, problems, status                                           */
  /* ------------------------------------------------------------------ */

  function isBusy() {
    return engine.state === "running" || engine.state === "debugging" || !!queuedRun;
  }

  function isRunActive() {
    if (queuedRun || engine.state === "running" || engine.state === "debugging") return true;
    return !!(lastRunSummary && (lastRunSummary.state === "waiting" || lastRunSummary.state === "running"));
  }

  function updateOutputBusy(busy) {
    if (D.outputWrap) D.outputWrap.setAttribute("aria-busy", busy ? "true" : "false");
  }

  function setOutputEmptyHidden(hidden) {
    if (D.outputEmpty) D.outputEmpty.hidden = !!hidden;
  }

  function renderOutputMeta() {
    if (!D.outputMeta) return;
    var summary = lastRunSummary || { state: "idle" };
    var text = "";
    if (summary.state === "waiting") {
      text = tr().waitingEngineMeta;
    } else if (summary.state === "running") {
      text = format(tr().runMeta, { file: summary.file || "" });
    } else if (summary.state === "debugWaiting") {
      text = tr().debugWaitingMeta;
    } else if (summary.state === "debugging") {
      text = format(tr().debugRecordingMeta, { file: summary.file || "" });
    } else if (summary.state === "debugPaused") {
      text = format(tr().debugPausedMeta, {
        line: summary.line || 1,
        step: summary.step || 1,
        total: summary.total || 0
      });
    } else if (summary.state === "done") {
      text = format(summary.failed ? tr().runFailedMeta : tr().runDoneMeta, { ms: formatDuration(summary.ms) });
    } else if (summary.state === "stopped") {
      text = tr().runStoppedMeta;
    } else if (summary.state === "timeout") {
      text = tr().runTimeoutMeta;
    } else if (summary.state === "bootFailed") {
      text = tr().engineFailedMeta;
    } else if (summary.state === "bootTimeout") {
      text = tr().bootTimeoutMeta;
    } else if (summary.state === "emptyCode") {
      text = tr().emptyCodeNotice;
    }
    D.outputMeta.textContent = text;
  }

  function renderOutputEmpty() {
    if (!D.outputEmpty) return;
    if (D.output && D.output.textContent.length > 0) {
      D.outputEmpty.hidden = true;
      return;
    }
    if (isRunActive()) {
      D.outputEmpty.hidden = true;
      return;
    }
    D.outputEmpty.hidden = false;
    var key = outputNotice || "outputInitialPrompt";
    D.outputEmpty.textContent = tr()[key] || tr().outputInitialPrompt;
  }

  function hideRunIndicators() {
    if (D.outputTruncated) D.outputTruncated.hidden = true;
    if (D.statusTruncated) D.statusTruncated.hidden = true;
    if (D.statusDuration) {
      D.statusDuration.hidden = true;
      D.statusDuration.textContent = "";
    }
  }

  function resetRunIndicators() {
    hideRunIndicators();
    if (D.btnOutputCopy) D.btnOutputCopy.disabled = true;
  }

  function resetRunState() {
    lastRunSummary = { state: "idle" };
    outputNotice = null;
    if (D.output) D.output.textContent = "";
    if (D.outputWrap) D.outputWrap.classList.remove("has-error");
    updateOutputBusy(false);
    hideRunIndicators();
    setOutputEmptyHidden(false);
    if (D.btnOutputCopy) D.btnOutputCopy.disabled = true;
    setProblems([]);
    renderOutputMeta();
    renderOutputEmpty();
  }

  function clearDiagnoseTimer() {
    if (diagTimer) {
      window.clearTimeout(diagTimer);
      diagTimer = null;
    }
  }

  function cancelDiagnostics() {
    clearDiagnoseTimer();
    diagSeq += 1;
  }

  function scheduleDiagnose(delay) {
    clearDiagnoseTimer();
    diagSeq += 1;
    var token = diagSeq;
    var wait = typeof delay === "number" ? delay : 350;
    diagTimer = window.setTimeout(function () {
      diagTimer = null;
      runDiagnose(token);
    }, wait);
  }

  function runDiagnose(token) {
    if (token !== diagSeq) return;
    if (!state || !editor) return;
    var file = activeFile();
    if (!file) return;
    var original = editor.getCode ? editor.getCode() : file.code;
    if (!String(original).trim()) {
      setProblems([]);
      return;
    }
    if (formatBusy) {
      scheduleDiagnose(200);
      return;
    }
    if (engine.state === "debugging") return;
    if (!engine.worker || !engine.booted) return;
    if (isBusy()) {
      scheduleDiagnose(200);
      return;
    }
    var sendCode = original;
    if (state.dialect !== "auto") sendCode = forceDialect(original, state.dialect);
    var lineOffset = sendCode.split("\n").length - original.split("\n").length;
    var fileName = file.name;
    workerRequest("diagnose", { code: sendCode, dialect: state.dialect }, 5000, function (msg) {
      if (token !== diagSeq) return;
      if (!state || state.active !== fileName) return;
      if (!msg || msg.cancelled || msg.timedOut || msg.postFailed) return;
      if (msg.type !== "diagnose" || !Array.isArray(msg.diagnostics)) return;
      var current = editor && editor.getCode ? editor.getCode() : original;
      if (current !== original) return;
      setProblems(mapDiagnostics(msg.diagnostics, lineOffset));
    });
  }

  function mapDiagnostics(list, lineOffset) {
    var offset = lineOffset || 0;
    var out = [];
    (list || []).forEach(function (diag) {
      if (!diag || typeof diag !== "object") return;
      var rawLine = parseInt(diag.line, 10) || 1;
      var line = Math.max(1, rawLine - offset);
      var endRaw = parseInt(diag.end_line, 10) || rawLine;
      var endLine = Math.max(line, endRaw - offset);
      var col = Math.max(1, parseInt(diag.col, 10) || 1);
      var endCol = Math.max(col + 1, parseInt(diag.end_col, 10) || (col + 1));
      var message = diag.code === "browser.import_unsupported"
        ? tr().importUnsupported
        : (diag.message ? String(diag.message) : tr().runtimeErrorFallback);
      out.push({
        severity: diag.severity || "error",
        message: message,
        line: line,
        col: col,
        endLine: endLine,
        endCol: endCol,
        code: diag.code || ""
      });
    });
    return out;
  }

  function setProblems(list) {
    problems = Array.isArray(list) ? list.slice() : [];
    renderProblems();
    if (!editor) return;
    var code = editor.getCode ? editor.getCode() : "";
    var diags = problems.map(function (problem) {
      var from = lineColToOffset(code, problem.line, problem.col);
      var to = lineColToOffset(code, problem.endLine || problem.line, problem.endCol || (problem.col || 1) + 1);
      if (to <= from) to = Math.min(code.length, from + 1);
      return {
        from: from,
        to: to,
        severity: problem.severity || "error",
        message: problem.message || ""
      };
    });
    if (editor.setDiagnostics) editor.setDiagnostics(diags);
  }

  function severityLabel(severity) {
    if (severity === "warning") return tr().problemWarning;
    if (severity === "info") return tr().problemInfo;
    if (severity === "hint") return tr().problemHint;
    return tr().problemError;
  }

  function severityIcon(severity) {
    if (severity === "warning") return "⚠";
    if (severity === "info" || severity === "hint") return "ℹ";
    return "✕";
  }

  function renderProblems() {
    if (!D.problemsList) return;
    D.problemsList.textContent = "";
    var count = problems.length;
    if (D.problemsCount) {
      D.problemsCount.hidden = count === 0;
      D.problemsCount.textContent = String(count);
    }
    if (D.problemsEmpty) D.problemsEmpty.hidden = count !== 0;
    problems.forEach(function (problem) {
      var listItem = el("li");
      var severity = problem.severity || "error";
      var button = el("button", "problem-item sev-" + severity);
      button.type = "button";
      button.appendChild(el("span", "problem-icon", severityIcon(severity)));
      var body = el("span", "problem-body");
      body.appendChild(el("span", "problem-msg", problem.message || tr().runtimeErrorFallback));
      body.appendChild(el("span", "problem-loc", format(tr().problemLocation, {
        severity: severityLabel(severity),
        line: problem.line || 1,
        col: problem.col || 1
      })));
      button.appendChild(body);
      button.addEventListener("click", function () {
        jumpToLocation(problem.line || 1, problem.col || 1);
      });
      listItem.appendChild(button);
      D.problemsList.appendChild(listItem);
    });
  }

  function jumpToLocation(line, col) {
    if (!editor) return;
    var code = editor.getCode ? editor.getCode() : "";
    var pos = lineColToOffset(code, line, col);
    if (editor._view) {
      var selection = null;
      try {
        selection = CM && CM.state && CM.state.EditorSelection
          ? CM.state.EditorSelection.cursor(pos)
          : { anchor: pos };
      } catch (err) {
        selection = { anchor: pos };
      }
      editor._view.dispatch({ selection: selection, scrollIntoView: true });
    }
    if (isMobile()) setMobilePane("editor");
    editor.focus();
  }

  function renderEngineState() {
    if (!D.statusEngineWrap || !D.statusEngine) return;
    engine.state = engine.state || "loading";
    D.statusEngineWrap.setAttribute("data-state", engine.state);
    var keys = {
      loading: "engineLoading",
      ready: "engineReady",
      running: "engineRunning",
      debugging: "engineDebugging",
      error: "engineError",
      timeout: "engineTimeout"
    };
    D.statusEngine.textContent = tr()[keys[engine.state] || "engineLoading"];
    var busy = engine.state === "loading" || engine.state === "running" || engine.state === "debugging";
    D.statusEngineWrap.setAttribute("aria-busy", busy ? "true" : "false");
    updateRunControls();
  }

  function setEngineState(next) {
    engine.state = next;
    renderEngineState();
  }

  function updateRunControls() {
    if (!D.btnRun) return;
    var busy = isBusy();
    D.btnRun.disabled = busy || formatBusy;
    if (D.btnDebug) D.btnDebug.disabled = busy || formatBusy;
    if (D.btnStop) D.btnStop.disabled = !busy;
    if (D.btnFormat) D.btnFormat.disabled = busy || formatBusy;
    if (D.dialectSelect) D.dialectSelect.disabled = busy;
    updateDebugControls();
  }

  function updateConflict(code) {
    if (!state) return;
    var text = code !== undefined ? code : (editor ? editor.getCode() : (activeFile() ? activeFile().code : ""));
    var resolved = Editor.resolveMode(DATA, text, state.dialect);
    if (resolved.conflict) {
      D.conflictText.textContent = format(tr().conflictText, {
        header: dialectName(resolved.key),
        picker: dialectName(resolved.picker)
      });
      D.conflictBanner.hidden = false;
    } else {
      D.conflictBanner.hidden = true;
      D.conflictText.textContent = "";
    }
    D.statusDialect.textContent = dialectStatusText(resolved);
  }

  /* ------------------------------------------------------------------ */
  /* Files, tabs, examples                                              */
  /* ------------------------------------------------------------------ */

  function renderTabs() {
    if (!D.tabstrip) return;
    D.tabstrip.textContent = "";
    if (!state.open.length) state.open.push(state.active);
    state.open.forEach(function (name, index) {
      var file = findFile(name);
      if (!file) return;
      var isActive = name === state.active;
      var wrap = el("div", "tab-wrap");
      wrap.setAttribute("data-active", isActive ? "true" : "false");
      var tab = el("button", "tab");
      tab.type = "button";
      tab.id = "filetab-" + index;
      tab.setAttribute("role", "tab");
      tab.setAttribute("aria-selected", isActive ? "true" : "false");
      tab.setAttribute("aria-controls", "editor");
      tab.setAttribute("title", name);
      tab.tabIndex = isActive ? 0 : -1;
      tab.appendChild(el("span", null, name));
      tab.addEventListener("click", function () {
        activateFile(name, { reveal: false });
      });
      var close = el("button", "tab-close");
      close.type = "button";
      var closeLabel = format(tr().closeTab, { name: name });
      close.setAttribute("aria-label", closeLabel);
      close.setAttribute("title", closeLabel);
      close.appendChild(icon("x"));
      close.addEventListener("click", function (evt) {
        evt.stopPropagation();
        closeTab(name);
      });
      wrap.appendChild(tab);
      wrap.appendChild(close);
      D.tabstrip.appendChild(wrap);
    });
  }

  function focusTabAt(index) {
    if (!D.tabstrip) return;
    var tabs = D.tabstrip.querySelectorAll(".tab");
    if (!tabs.length) return;
    if (index < 0 || index >= tabs.length) index = 0;
    tabs[index].focus();
  }

  function fileRowButton(name, selector) {
    if (!D.fileList) return null;
    var rows = D.fileList.querySelectorAll(".file-row");
    for (var i = 0; i < rows.length; i++) {
      if (rows[i].getAttribute("data-file") === name) {
        return rows[i].querySelector(selector);
      }
    }
    return null;
  }

  function focusFileRowButton(name, selector) {
    var button = fileRowButton(name, selector || ".file-open");
    if (button) button.focus();
  }

  function renderFileList() {
    if (!D.fileList) return;
    D.fileList.textContent = "";
    state.files.forEach(function (file) {
      var isActive = file.name === state.active;
      var row = el("li", "file-row" + (isActive ? " is-active" : ""));
      row.setAttribute("data-file", file.name);
      var open = el("button", "file-open");
      open.type = "button";
      if (isActive) open.setAttribute("aria-current", "true");
      open.appendChild(icon("files"));
      open.appendChild(el("span", "file-name", file.name));
      open.addEventListener("click", function () {
        activateFile(file.name, {
          reveal: true,
          focusEditor: layoutMode() !== "desktop"
        });
      });
      var tools = el("div", "file-tools");
      var rename = el("button");
      rename.type = "button";
      var renameLabel = format(tr().renameFile, { name: file.name });
      rename.setAttribute("aria-label", renameLabel);
      rename.setAttribute("title", renameLabel);
      rename.appendChild(icon("pencil"));
      rename.addEventListener("click", function () { renameFile(file.name); });
      var copy = el("button");
      copy.type = "button";
      var copyLabel = format(tr().duplicateFile, { name: file.name });
      copy.setAttribute("aria-label", copyLabel);
      copy.setAttribute("title", copyLabel);
      copy.appendChild(icon("copy"));
      copy.addEventListener("click", function () { duplicateFile(file.name); });
      var remove = el("button", "del");
      remove.type = "button";
      var deleteLabel = format(tr().deleteFile, { name: file.name });
      remove.setAttribute("aria-label", deleteLabel);
      remove.setAttribute("title", deleteLabel);
      remove.appendChild(icon("trash"));
      remove.addEventListener("click", function () { deleteFile(file.name); });
      tools.appendChild(rename);
      tools.appendChild(copy);
      tools.appendChild(remove);
      row.appendChild(open);
      row.appendChild(tools);
      D.fileList.appendChild(row);
    });
  }

  function showFileInEditor(file) {
    debugAbortForChange();
    renderTabs();
    renderFileList();
    if (editor) {
      editor.setCode(file.code);
      editor.setPicker(state.dialect);
      editor.setMode(file.code, state.dialect);
      if (editor.setBreakpoints) editor.setBreakpoints(breakpoints[file.name] || []);
    }
    setProblems([]);
    updateConflict();
    if (editor) renderCursor(editor.cursor());
    cancelDiagnostics();
    scheduleDiagnose(150);
    scheduleSave();
  }

  function activateFile(name, opts) {
    opts = opts || {};
    var file = findFile(name);
    if (!file) return;
    var changed = state.active !== name;
    if (state.open.indexOf(name) === -1) state.open.push(name);
    state.active = name;
    renderTabs();
    renderFileList();
    if (changed) {
      debugAbortForChange();
      if (editor) {
        editor.setCode(file.code);
        editor.setPicker(state.dialect);
        editor.setMode(file.code, state.dialect);
        if (editor.setBreakpoints) editor.setBreakpoints(breakpoints[file.name] || []);
      }
      setProblems([]);
      updateConflict();
      if (editor) renderCursor(editor.cursor());
      cancelDiagnostics();
      scheduleDiagnose(150);
    }
    scheduleSave();
    if (opts.focusTab) focusTabAt(state.open.indexOf(name));
    if (opts.reveal) revealEditorAfterPick(!!opts.focusEditor);
  }

  function activateOpenTab(index, focus) {
    if (index < 0 || index >= state.open.length) return;
    var name = state.open[index];
    activateFile(name, { reveal: false, focusTab: focus });
  }

  function closeTab(name) {
    if (state.open.length <= 1) {
      announce(tr().keepTabAnnounce);
      return;
    }
    var index = state.open.indexOf(name);
    if (index === -1) return;
    state.open.splice(index, 1);
    if (state.active === name) {
      var nextName = state.open[Math.min(index, state.open.length - 1)] || state.files[0].name;
      if (state.open.indexOf(nextName) === -1) state.open.push(nextName);
      state.active = nextName;
      var nextFile = findFile(nextName);
      if (nextFile) {
        debugAbortForChange();
        if (editor) {
          editor.setCode(nextFile.code);
          editor.setPicker(state.dialect);
          editor.setMode(nextFile.code, state.dialect);
          if (editor.setBreakpoints) editor.setBreakpoints(breakpoints[nextFile.name] || []);
        }
        setProblems([]);
        updateConflict();
        if (editor) renderCursor(editor.cursor());
        cancelDiagnostics();
        scheduleDiagnose(150);
      }
    }
    renderTabs();
    renderFileList();
    scheduleSave();
    focusTabAt(state.open.indexOf(state.active));
  }

  function titleOfExample(example) {
    var titles = example.title || {};
    return titles[lang] || titles.en || example.id;
  }

  function updateExampleCard(card, example) {
    var chosen = exampleState[example.id] || "siulak";
    var variants = example.dialects || {};
    var variant = variants[chosen] || variants.siulak || {};
    Array.prototype.forEach.call(card.querySelectorAll(".ex-variant"), function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-dialect") === chosen ? "true" : "false");
    });
    var preview = card.querySelector(".ex-preview");
    if (preview) preview.textContent = variant.code || "";
    var out = card.querySelector(".ex-out");
    if (out) out.textContent = variant.output || "";
  }

  function renderExamples() {
    if (!D.exampleList) return;
    D.exampleList.textContent = "";
    var examples = DATA.examples || [];
    examples.forEach(function (example) {
      var chosen = exampleState[example.id] || "siulak";
      var variantsMap = example.dialects || {};
      var variant = variantsMap[chosen] || variantsMap.siulak || {};
      var card = el("article", "ex-card");
      card.setAttribute("data-example", example.id);
      var title = el("h3", "ex-title", titleOfExample(example));
      var variants = el("div", "ex-variants");
      variants.setAttribute("role", "group");
      variants.setAttribute("aria-label", tr().exVariantsAria + " — " + titleOfExample(example));
      Object.keys(variantsMap).forEach(function (code) {
        if (!variantsMap[code]) return;
        var btn = el("button", "ex-variant", dialectName(code));
        btn.type = "button";
        btn.setAttribute("data-dialect", code);
        btn.setAttribute("aria-pressed", code === chosen ? "true" : "false");
        btn.addEventListener("click", function () {
          exampleState[example.id] = code;
          updateExampleCard(card, example);
        });
        variants.appendChild(btn);
      });
      var preview = el("pre", "ex-preview");
      preview.tabIndex = 0;
      preview.textContent = variant.code || "";
      var outLabel = el("p", "ex-out-label", tr().exOutput);
      var out = el("pre", "ex-out");
      out.tabIndex = 0;
      out.textContent = variant.output || "";
      var actions = el("div", "ex-actions");
      var open = el("button", "ex-open");
      open.type = "button";
      open.appendChild(icon("plus"));
      open.appendChild(el("span", null, tr().exOpen));
      open.addEventListener("click", function () {
        openExample(example, exampleState[example.id] || "siulak");
      });
      var source = el("a", "ex-source");
      source.href = "https://github.com/ffrizzyy/kerinci-lang/blob/main/" + example.source;
      source.target = "_blank";
      source.rel = "noopener";
      source.appendChild(icon("external"));
      source.appendChild(el("span", null, tr().exSource));
      actions.appendChild(open);
      actions.appendChild(source);
      card.appendChild(title);
      card.appendChild(variants);
      card.appendChild(preview);
      card.appendChild(outLabel);
      card.appendChild(out);
      card.appendChild(actions);
      D.exampleList.appendChild(card);
    });
  }

  function openExample(example, dialect) {
    if (state.files.length >= WS.LIMITS.MAX_FILES) {
      showNotice({ title: tr().filesLimitTitle, message: tr().filesLimitMessage });
      return;
    }
    var name = WS.examplesFileName(example, dialect, namesOfFiles());
    var code = WS.exampleCode(DATA, example.id, dialect);
    var file = { name: name, code: code };
    state.files.push(file);
    state.open.push(file.name);
    state.active = file.name;
    showFileInEditor(file);
    focusEditorAfterAction();
    announce(format(tr().exOpenAnnounce, {
      title: titleOfExample(example),
      dialect: dialectName(dialect),
      file: name
    }));
  }

  /* ------------------------------------------------------------------ */
  /* Editor callbacks                                                   */
  /* ------------------------------------------------------------------ */

  function onEditorChange(code) {
    var file = activeFile();
    if (!file) return;
    if (file.code !== code) file.code = code;
    if (!formattingDoc && editor && editor.getBreakpoints) {
      var linesNow = editor.getBreakpoints();
      if (linesNow.length) breakpoints[file.name] = linesNow;
      else delete breakpoints[file.name];
    }
    debugAbortForChange();
    if (lastRunSummary && lastRunSummary.state === "emptyCode") {
      lastRunSummary = { state: "idle" };
      renderOutputMeta();
    }
    if (problems.length) setProblems([]);
    if (editor && editor.setMode) editor.setMode(code, state.dialect);
    updateConflict(code);
    scheduleDiagnose();
    scheduleSave();
  }

  function handleDialectChange() {
    var value = D.dialectSelect.value;
    if (WS.DIALECTS.indexOf(value) === -1) value = "auto";
    debugAbortForChange();
    state.dialect = value;
    if (editor) {
      editor.setPicker(value);
      editor.setMode(editor.getCode(), value);
    }
    updateConflict();
    cancelDiagnostics();
    scheduleDiagnose(150);
    scheduleSave();
  }

  /* ------------------------------------------------------------------ */
  /* Worker and run flow                                                */
  /* ------------------------------------------------------------------ */

  function terminateWorker() {
    if (engine.bootTimer) {
      window.clearTimeout(engine.bootTimer);
      engine.bootTimer = null;
    }
    var worker = engine.worker;
    engine.worker = null;
    engine.booted = false;
    var pending = engine.pending;
    engine.pending = Object.create(null);
    Object.keys(pending).forEach(function (id) {
      var entry = pending[id];
      if (entry.timer) window.clearTimeout(entry.timer);
      try {
        entry.callback({ type: entry.type, id: Number(id), cancelled: true }, Number(id));
      } catch (err) { /* ignore */ }
    });
    if (worker) {
      worker.onmessage = null;
      worker.onerror = null;
      worker.onmessageerror = null;
      try { worker.terminate(); } catch (err) { /* ignore */ }
    }
  }

  function workerRequest(type, payload, timeoutMs, callback) {
    if (!engine.worker) {
      window.setTimeout(function () {
        callback({ type: type, postFailed: true, message: "No worker" }, 0);
      }, 0);
      return 0;
    }
    engine.idSeq += 1;
    var id = engine.idSeq;
    var timer = window.setTimeout(function () {
      var entry = engine.pending[id];
      if (!entry) return;
      delete engine.pending[id];
      entry.callback({ type: entry.type, id: id, timedOut: true }, id);
    }, timeoutMs);
    engine.pending[id] = { type: type, callback: callback, timer: timer };
    var message = {};
    var key;
    for (key in payload) {
      if (Object.prototype.hasOwnProperty.call(payload, key)) message[key] = payload[key];
    }
    message.protocol = 1;
    message.id = id;
    message.type = type;
    try {
      engine.worker.postMessage(message);
    } catch (err) {
      var entry = engine.pending[id];
      if (entry) {
        window.clearTimeout(entry.timer);
        delete engine.pending[id];
      }
      window.setTimeout(function () {
        callback({ type: type, id: id, postFailed: true, message: String((err && err.message) || err) }, id);
      }, 0);
    }
    return id;
  }

  function bootWorker() {
    if (engine.worker || engine.booting) return;
    if (!pwa.bootReady) {
      pwa.bootReady = true;
      engine.booting = true;
      (pwa.readyPromise || Promise.resolve(false)).then(function () {
        engine.booting = false;
        bootWorker();
      });
      return;
    }
    engine.booted = false;
    setEngineState("loading");
    if (typeof window.Worker !== "function") {
      failBoot("unsupported");
      return;
    }
    var worker;
    try {
      worker = new Worker("worker.js?v=" + encodeURIComponent(DATA.engine || ""));
    } catch (err) {
      failBoot("error", String((err && err.message) || err));
      return;
    }
    engine.worker = worker;
    engine.bootTimer = window.setTimeout(function () {
      if (engine.worker !== worker || engine.booted) return;
      failBoot("timeout");
    }, BOOT_TIMEOUT);
    worker.onmessage = function (event) {
      if (engine.worker !== worker) return;
      handleWorkerMessage(event.data || {});
    };
    worker.onerror = function (event) {
      if (engine.worker !== worker) return;
      var detail = event && event.message ? String(event.message) : "";
      if (!engine.booted) failBoot("error", detail);
      else handleWorkerCrash(detail);
    };
    worker.onmessageerror = function () {
      if (engine.worker !== worker) return;
      if (!engine.booted) failBoot("error", "message");
      else handleWorkerCrash("message");
    };
  }

  function failBoot(reason, detail) {
    if (engine.bootTimer) {
      window.clearTimeout(engine.bootTimer);
      engine.bootTimer = null;
    }
    runToken += 1;
    queuedRun = null;
    currentRun = null;
    terminateWorker();
    lastRunSummary = { state: reason === "timeout" ? "bootTimeout" : "bootFailed" };
    if (D.output) D.output.textContent = "";
    if (D.outputWrap) D.outputWrap.classList.remove("has-error");
    outputNotice = reason === "unsupported" ? "workerUnsupportedNotice"
      : (reason === "timeout" ? "outputBootTimeoutNotice" : "outputBootFailedNotice");
    if (reason === "unsupported") lastRunSummary = { state: "bootFailed" };
    updateOutputBusy(false);
    hideRunIndicators();
    if (D.btnOutputCopy) D.btnOutputCopy.disabled = true;
    setProblems([]);
    cancelDiagnostics();
    formatBusy = false;
    dropDebugView();
    renderOutputMeta();
    renderOutputEmpty();
    setEngineState("error");
    if (reason === "unsupported") announce(tr().workerUnsupportedNotice);
    else if (reason === "timeout") announce(tr().bootTimeoutAnnounce);
    else if (detail && reason !== "error") announce(tr().bootFailedAnnounce);
    else announce(tr().bootFailedAnnounce);
  }

  function handleWorkerCrash(detail) {
    var wasActive = !!(queuedRun || currentRun || engine.state === "running" || engine.state === "debugging");
    runToken += 1;
    queuedRun = null;
    currentRun = null;
    terminateWorker();
    dropDebugView();
    if (wasActive || !D.output || D.output.textContent.length > 0) {
      lastRunSummary = { state: "bootFailed" };
      if (D.output) D.output.textContent = "";
      if (D.outputWrap) D.outputWrap.classList.remove("has-error");
      outputNotice = "outputCrashNotice";
      updateOutputBusy(false);
      hideRunIndicators();
      if (D.btnOutputCopy) D.btnOutputCopy.disabled = true;
      setProblems([]);
      cancelDiagnostics();
      formatBusy = false;
      renderOutputMeta();
      renderOutputEmpty();
    }
    setEngineState("error");
    announce(tr().engineCrashAnnounce);
  }

  function handleWorkerMessage(data) {
    if (data.type === "ready") {
      if (engine.bootTimer) {
        window.clearTimeout(engine.bootTimer);
        engine.bootTimer = null;
      }
      engine.booted = true;
      setEngineState("ready");
      scheduleDiagnose(150);
      if (queuedRun) {
        var job = queuedRun;
        queuedRun = null;
        if (job.kind === "debug") startWorkerDebug(job);
        else startWorkerRun(job);
      }
      updateRunControls();
      return;
    }
    if (data.type === "boot-error") {
      failBoot("error", data.message || "");
      return;
    }
    var id = data.id;
    if (id === undefined || id === null) return;
    var entry = engine.pending[id];
    if (!entry) return;
    if (entry.timer) window.clearTimeout(entry.timer);
    delete engine.pending[id];
    entry.callback(data, id);
  }

  function maybeAutoSwitchOnRun() {
    if (!firstRun) return;
    firstRun = false;
    if (panelTouched) return;
    if (state.layout.activePanel !== "output") setActivePanel("output");
    if (isMobile() && state.layout.mobilePane !== "output") setMobilePane("output");
  }

  function runActive() {
    if (isBusy() || formatBusy) return;
    var file = activeFile();
    if (!file) return;
    var code = (editor && editor.getCode) ? editor.getCode() : file.code;
    file.code = code;
    if (!String(code).trim()) {
      lastRunSummary = { state: "emptyCode", file: file.name };
      renderOutputMeta();
      announce(tr().emptyCodeNotice);
      return;
    }
    if (debug) dropDebugView();
    maybeAutoSwitchOnRun();
    cancelDiagnostics();
    setProblems([]);
    resetRunIndicators();
    if (D.output) D.output.textContent = "";
    if (D.outputWrap) D.outputWrap.classList.remove("has-error");
    outputNotice = null;
    setOutputEmptyHidden(true);
    updateOutputBusy(true);
    lastRunSummary = { state: "waiting", file: file.name };
    renderOutputMeta();
    renderOutputEmpty();
    if (D.btnOutputCopy) D.btnOutputCopy.disabled = true;

    var job = { code: code, file: file.name };
    if (engine.worker && engine.booted) {
      startWorkerRun(job);
      return;
    }
    queuedRun = job;
    if (!engine.worker) {
      bootWorker();
      if (!queuedRun) return;
    } else {
      setEngineState("loading");
    }
    updateRunControls();
    announce(tr().waitingEngineAnnounce);
  }

  function startWorkerRun(job) {
    if (!engine.worker || !engine.booted) {
      queuedRun = job;
      if (!engine.worker) bootWorker();
      return;
    }
    runToken += 1;
    var token = runToken;
    currentRun = { token: token, file: job.file };
    var original = String(job.code || "");
    var sendCode = original;
    if (state.dialect !== "auto") sendCode = forceDialect(original, state.dialect);
    job.lineOffset = sendCode.split("\n").length - original.split("\n").length;
    lastRunSummary = { state: "running", file: job.file };
    outputNotice = null;
    setOutputEmptyHidden(true);
    renderOutputMeta();
    setEngineState("running");
    updateOutputBusy(true);
    workerRequest("run", {
      code: sendCode,
      dialect: state.dialect,
      input: state.stdin
    }, RUN_TIMEOUT, function (msg, id) {
      if (token !== runToken) return;
      handleRunResponse(msg, job, token);
    });
  }

  function handleRunResponse(msg, job, token) {
    if (token !== runToken) return;
    if (msg.timedOut) {
      runToken += 1;
      queuedRun = null;
      currentRun = null;
      terminateWorker();
      lastRunSummary = { state: "timeout" };
      if (D.output) D.output.textContent = "";
      if (D.outputWrap) D.outputWrap.classList.remove("has-error");
      outputNotice = "outputTimeoutNotice";
      updateOutputBusy(false);
      hideRunIndicators();
      if (D.btnOutputCopy) D.btnOutputCopy.disabled = true;
      setProblems([]);
      renderOutputMeta();
      renderOutputEmpty();
      setEngineState("timeout");
      announce(tr().runTimeoutAnnounce);
      return;
    }
    if (msg.cancelled) {
      return;
    }
    if (msg.postFailed) {
      handleWorkerCrash(msg.message || "");
      return;
    }
    currentRun = null;
    var failed = msg.status !== 0 || !!msg.error;
    var duration = (typeof msg.duration === "number" && isFinite(msg.duration)) ? msg.duration : 0;
    var text = typeof msg.output === "string" ? msg.output : "";
    var truncated = !!msg.truncated;
    if (D.output) D.output.textContent = text;
    if (D.outputWrap) D.outputWrap.classList.toggle("has-error", failed && text.length > 0);
    lastRunSummary = { state: "done", file: job.file, ms: duration, failed: failed };
    outputNotice = text.length ? null : (failed ? "outputFailedNotice" : "outputNoOutputNotice");
    if (D.outputTruncated) D.outputTruncated.hidden = !truncated;
    if (D.statusTruncated) D.statusTruncated.hidden = !truncated;
    if (D.statusDuration) {
      D.statusDuration.hidden = false;
      D.statusDuration.textContent = formatDuration(duration);
    }
    if (D.btnOutputCopy) D.btnOutputCopy.disabled = text.length === 0;
    updateOutputBusy(false);
    renderOutputMeta();
    renderOutputEmpty();
    setEngineState("ready");

    if (msg.error) {
      setProblems(mapDiagnostics([msg.error], job.lineOffset || 0));
    }

    if (failed) {
      announce(format(tr().runFailedAnnounce, { ms: formatDuration(duration) }));
    } else if (text.length) {
      announce(format(tr().runDoneAnnounce, { ms: formatDuration(duration) }));
    } else {
      announce(format(tr().runDoneAnnounce, { ms: formatDuration(duration) }) + " " + tr().outputNoOutputNotice);
    }
  }

  function stopExecution() {
    if (!isBusy()) return;
    var wasDebug = engine.state === "debugging" ||
      !!(currentRun && currentRun.kind === "debug") ||
      !!(queuedRun && queuedRun.kind === "debug");
    runToken += 1;
    queuedRun = null;
    currentRun = null;
    terminateWorker();
    cancelDiagnostics();
    formatBusy = false;
    lastRunSummary = { state: "stopped" };
    if (D.output) D.output.textContent = "";
    if (D.outputWrap) D.outputWrap.classList.remove("has-error");
    outputNotice = "outputStoppedNotice";
    updateOutputBusy(false);
    hideRunIndicators();
    if (D.btnOutputCopy) D.btnOutputCopy.disabled = true;
    setProblems([]);
    dropDebugView();
    renderOutputMeta();
    renderOutputEmpty();
    setEngineState("ready");
    updateRunControls();
    announce(wasDebug ? tr().debugStoppedAnnounce : tr().runStoppedAnnounce);
  }

  /* ------------------------------------------------------------------ */
  /* Debugger                                                           */
  /* ------------------------------------------------------------------ */

  function activeBreakpoints() {
    var file = activeFile();
    if (!file) return [];
    return breakpoints[file.name] || [];
  }

  function handleBreakpointToggle(lines, line, added) {
    var file = activeFile();
    if (file) {
      if (Array.isArray(lines) && lines.length) breakpoints[file.name] = lines.slice();
      else delete breakpoints[file.name];
    }
    if (typeof line === "number") {
      announce(format(added ? tr().debugBpSetAnnounce : tr().debugBpRemovedAnnounce, { line: line }));
    }
  }

  function toggleBreakpointAtCursor() {
    if (!editor || !editor.toggleBreakpoint) return;
    var cur = editor.cursor ? editor.cursor() : null;
    if (!cur || !cur.line) return;
    editor.toggleBreakpoint(cur.line);
  }

  function dropDebugView() {
    debug = null;
    if (D.debugbar) D.debugbar.hidden = true;
    if (editor && editor.setDebugLine) editor.setDebugLine(0);
    renderDebugger();
    updateDebugControls();
  }

  function debugAbortForChange() {
    var active = engine.state === "debugging" ||
      !!(currentRun && currentRun.kind === "debug") ||
      !!(queuedRun && queuedRun.kind === "debug");
    if (!debug && !active) return;
    if (!active) {
      dropDebugView();
      return;
    }
    runToken += 1;
    queuedRun = null;
    currentRun = null;
    if (engine.state === "debugging") {
      var keepWorker = !!(debug && debug.phase === "paused" && !debug.loading);
      cancelDiagnostics();
      if (!keepWorker) terminateWorker();
      setEngineState("ready");
    }
    dropDebugView();
    resetRunState();
    updateRunControls();
  }

  function clearDebugList(node) {
    if (node) node.textContent = "";
  }

  function renderVarList(node, entries, emptyText) {
    if (!node) return;
    node.textContent = "";
    if (!entries || !entries.length) {
      node.appendChild(el("li", "dbg-none", emptyText));
      return;
    }
    entries.forEach(function (item) {
      var li = el("li");
      var row = el("div", "dbg-var");
      row.appendChild(el("span", "dbg-var-name", item.name || "?"));
      if (item.type) row.appendChild(el("span", "dbg-var-type", item.type));
      row.appendChild(el("span", "dbg-var-preview", item.preview == null ? "" : String(item.preview)));
      li.appendChild(row);
      node.appendChild(li);
    });
  }

  function renderStackList(node, stack) {
    if (!node) return;
    node.textContent = "";
    if (!stack || !stack.length) {
      node.appendChild(el("li", "dbg-none", tr().debugNoStack));
      return;
    }
    for (var i = stack.length - 1; i >= 0; i--) {
      var frame = stack[i];
      var li = el("li", i === stack.length - 1 ? "is-current" : "");
      var row = el("div", "dbg-frame");
      row.appendChild(el("span", "dbg-frame-name", frame.name || "<program>"));
      row.appendChild(el("span", "dbg-frame-loc", format(tr().debugFrameLoc, {
        line: frame.line || 1,
        col: frame.col || 1
      })));
      li.appendChild(row);
      node.appendChild(li);
    }
  }

  function renderDebugger() {
    if (!D.debuggerEmpty || !D.debuggerContent) return;
    if (!debug) {
      D.debuggerEmpty.hidden = false;
      D.debuggerContent.hidden = true;
      if (D.debuggerStatus) D.debuggerStatus.textContent = "";
      if (D.debuggerNote) {
        D.debuggerNote.hidden = true;
        D.debuggerNote.textContent = "";
      }
      if (D.dbgCounter) D.dbgCounter.textContent = "";
      clearDebugList(D.dbgLocals);
      clearDebugList(D.dbgGlobals);
      clearDebugList(D.dbgStack);
      return;
    }
    D.debuggerEmpty.hidden = true;
    D.debuggerContent.hidden = false;
    var cur = debug.current;
    var statusText = "";
    if (debug.phase === "loading") {
      statusText = debug.total > 0 ? tr().debugStatusLoading : tr().debugStatusLoading;
    } else if (debug.phase === "paused") {
      if (!cur) {
        statusText = tr().debugStatusLoading;
      } else if (cur.kind === "error") {
        statusText = format(tr().debugStatusError, { line: cur.line, col: cur.col });
      } else {
        statusText = format(tr().debugStatusPaused, {
          line: cur.line,
          col: cur.col,
          function: cur.function || "<program>"
        });
      }
    } else if (cur && cur.kind === "error") {
      statusText = format(tr().debugStatusError, { line: cur.line, col: cur.col });
    } else if (debug.traceTruncated) {
      statusText = tr().debugStatusLimit;
    } else if (debug.total > 0) {
      statusText = format(tr().debugStatusFinished, { total: debug.total });
    } else {
      statusText = tr().debugStatusNoSteps;
    }
    if (D.debuggerStatus) D.debuggerStatus.textContent = statusText;
    var notes = [];
    if (debug.traceTruncated) notes.push(tr().debugNoteTraceTruncated);
    if (debug.outputTruncated) notes.push(tr().debugNoteOutputTruncated);
    if (cur && cur.kind === "error" && cur.message) notes.push(String(cur.message));
    if (D.debuggerNote) {
      D.debuggerNote.hidden = notes.length === 0;
      D.debuggerNote.textContent = notes.join(" ");
    }
    if (D.dbgCounter) {
      if (debug.phase === "paused" && cur) {
        D.dbgCounter.textContent = format(tr().debugCounter, {
          step: cur.index + 1,
          total: debug.total
        });
      } else {
        D.dbgCounter.textContent = "";
      }
    }
    renderVarList(D.dbgLocals, cur ? cur.locals : [], tr().debugNoLocals);
    renderVarList(D.dbgGlobals, cur ? cur.globals : [], tr().debugNoGlobals);
    renderStackList(D.dbgStack, cur ? cur.stack : []);
  }

  function updateDebugControls() {
    var paused = !!(debug && debug.phase === "paused" && debug.current);
    var loading = !!(debug && debug.loading);
    var canStep = paused && !loading && debug.current.kind !== "error";
    if (D.dbgContinue) D.dbgContinue.disabled = !canStep;
    if (D.dbgOver) D.dbgOver.disabled = !canStep;
    if (D.dbgInto) D.dbgInto.disabled = !canStep;
    if (D.dbgOut) D.dbgOut.disabled = !canStep;
    var sessionOpen = engine.state === "debugging" ||
      !!(currentRun && currentRun.kind === "debug") ||
      !!(queuedRun && queuedRun.kind === "debug");
    if (D.dbgRestart) D.dbgRestart.disabled = !(sessionOpen && !formatBusy);
    if (D.dbgStop) D.dbgStop.disabled = !isBusy();
    if (D.btnDebug) D.btnDebug.disabled = isBusy() || formatBusy;
    updateRunControlsNoDebug();
  }

  function updateRunControlsNoDebug() {
    if (!D.btnRun) return;
    var busy = isBusy();
    D.btnRun.disabled = busy || formatBusy;
    if (D.btnStop) D.btnStop.disabled = !busy;
    if (D.btnFormat) D.btnFormat.disabled = busy || formatBusy;
    if (D.dialectSelect) D.dialectSelect.disabled = busy;
  }

  function mapDebugEvent(raw, lineOffset) {
    var offset = lineOffset || 0;
    var rawLine = parseInt(raw && raw.line, 10) || 1;
    var line = Math.max(1, rawLine - offset);
    var endRaw = parseInt(raw && raw.end_line, 10) || rawLine;
    var endLine = Math.max(line, endRaw - offset);
    var col = Math.max(1, parseInt(raw && raw.col, 10) || 1);
    var endCol = Math.max(col + 1, parseInt(raw && raw.end_col, 10) || (col + 1));
    var stack = [];
    if (raw && Array.isArray(raw.stack)) {
      raw.stack.forEach(function (frame) {
        if (!frame) return;
        stack.push({
          id: frame.id,
          name: frame.name || "<program>",
          line: Math.max(1, (parseInt(frame.line, 10) || 1) - offset),
          col: Math.max(1, parseInt(frame.col, 10) || 1)
        });
      });
    }
    var locals = Array.isArray(raw && raw.locals) ? raw.locals.map(function (item) {
      return { name: item && item.name, type: item && item.type, preview: item && item.preview };
    }) : [];
    var globals = Array.isArray(raw && raw.globals) ? raw.globals.map(function (item) {
      return { name: item && item.name, type: item && item.type, preview: item && item.preview };
    }) : [];
    var mapped = {
      index: parseInt(raw && raw.index, 10) || 0,
      kind: raw && raw.kind === "error" ? "error" : "step",
      line: line,
      col: col,
      endLine: endLine,
      endCol: endCol,
      depth: (raw && typeof raw.depth === "number") ? raw.depth : Math.max(0, stack.length - 1),
      frameId: raw ? raw.frame_id : null,
      function: raw && raw.function ? String(raw.function) : "<program>",
      stack: stack,
      locals: locals,
      globals: globals,
      outputLength: Math.max(0, parseInt(raw && raw.output_length, 10) || 0),
      message: raw && raw.message ? String(raw.message) : "",
      code: raw && raw.code ? String(raw.code) : ""
    };
    return mapped;
  }

  function debugLost() {
    runToken += 1;
    queuedRun = null;
    currentRun = null;
    if (engine.state === "debugging") terminateWorker();
    cancelDiagnostics();
    formatBusy = false;
    debug = null;
    if (D.debugbar) D.debugbar.hidden = true;
    if (editor && editor.setDebugLine) editor.setDebugLine(0);
    lastRunSummary = { state: "stopped" };
    outputNotice = "debugLostNotice";
    if (D.output) D.output.textContent = "";
    if (D.outputWrap) D.outputWrap.classList.remove("has-error");
    updateOutputBusy(false);
    hideRunIndicators();
    if (D.btnOutputCopy) D.btnOutputCopy.disabled = true;
    setProblems([]);
    renderDebugger();
    updateDebugControls();
    renderOutputMeta();
    renderOutputEmpty();
    setEngineState("ready");
    updateRunControls();
    announce(tr().debugLostAnnounce);
  }

  function debugFetchSingle(index, cb) {
    if (!debug) { cb(null); return; }
    var token = debug.token;
    if (debug.cache[index]) { cb(debug.cache[index]); return; }
    workerRequest("debug-state", {
      session: debug.session,
      index: index,
      count: 1
    }, RUN_TIMEOUT, function (msg) {
      if (!debug || debug.token !== token || token !== runToken) return;
      if (msg.timedOut) { debugLost(); return; }
      if (msg.cancelled) return;
      if (msg.postFailed) { handleWorkerCrash(msg.message || ""); return; }
      if (msg.error === "session" || !Array.isArray(msg.events)) { debugLost(); return; }
      var mapped = null;
      msg.events.forEach(function (raw) {
        var item = mapDebugEvent(raw, debug.lineOffset);
        if (typeof item.index === "number" && !mapped) mapped = item;
      });
      if (!mapped) { debugLost(); return; }
      debug.cache[mapped.index] = mapped;
      cb(mapped);
    });
  }

  function debugLoadChunk(chunkStart, cb) {
    if (!debug) { cb(false); return; }
    var token = debug.token;
    if (debug.chunks[chunkStart]) { cb(true); return; }
    if (debug.inflight[chunkStart]) {
      debug.inflight[chunkStart].push(cb);
      return;
    }
    debug.inflight[chunkStart] = [cb];
    workerRequest("debug-state", {
      session: debug.session,
      index: chunkStart,
      count: DEBUG_CHUNK
    }, RUN_TIMEOUT, function (msg) {
      if (!debug || debug.token !== token || token !== runToken) return;
      var waiters = debug.inflight[chunkStart] || [];
      delete debug.inflight[chunkStart];
      if (msg.timedOut) { debugLost(); return; }
      if (msg.cancelled) return;
      if (msg.postFailed) { handleWorkerCrash(msg.message || ""); return; }
      if (msg.error === "session" || !Array.isArray(msg.events)) { debugLost(); return; }
      debug.chunks[chunkStart] = true;
      var offset = debug.lineOffset;
      msg.events.forEach(function (raw) {
        var item = mapDebugEvent(raw, offset);
        debug.cache[item.index] = item;
      });
      waiters.forEach(function (fn) {
        try { fn(true); } catch (err) { /* ignore */ }
      });
    });
  }

  function debugEnsureEvent(index, cb) {
    if (!debug) { cb(null); return; }
    var token = debug.token;
    if (debug.cache[index]) { cb(debug.cache[index]); return; }
    var chunkStart = Math.floor(index / DEBUG_CHUNK) * DEBUG_CHUNK;
    debugLoadChunk(chunkStart, function (ok) {
      if (!debug || debug.token !== token) { cb(null); return; }
      cb(ok ? (debug.cache[index] || null) : null);
    });
  }

  function debugScan(fromIndex, match, done) {
    if (!debug) return;
    var token = debug.token;
    function visit(index) {
      if (!debug || debug.token !== token) return;
      if (index >= debug.total) {
        done({ hit: null, end: true });
        return;
      }
      debugEnsureEvent(index, function (ev) {
        if (!debug || debug.token !== token) return;
        if (!ev) return;
        if (match(ev)) {
          done({ hit: ev, end: false });
          return;
        }
        visit(index + 1);
      });
    }
    visit(fromIndex);
  }

  function finalizeDebug(ev) {
    if (!debug) return;
    debug.loading = false;
    debug.opSeq += 1;
    debug.phase = "finished";
    if (ev) {
      debug.current = ev;
      debug.index = ev.index;
    }
    var cur = debug.current;
    var errEvent = cur && cur.kind === "error" ? cur : null;
    var traceLimit = !!(debug.traceTruncated && debug.error && debug.error.code === "trace_limit");
    var otherError = debug.error && debug.error.code !== "trace_limit" ? debug.error : null;
    var failed = !!errEvent || !!otherError || (!!debug.status && debug.status !== 0 && !traceLimit);
    var out = debug.output || "";
    if (D.output) D.output.textContent = out;
    if (D.outputWrap) D.outputWrap.classList.toggle("has-error", failed && out.length > 0);
    outputNotice = out.length ? null : (failed ? "outputFailedNotice" : "outputNoOutputNotice");
    lastRunSummary = { state: "done", file: debug.file, ms: debug.duration, failed: failed };
    if (D.outputTruncated) D.outputTruncated.hidden = !debug.outputTruncated;
    if (D.statusTruncated) D.statusTruncated.hidden = !debug.outputTruncated;
    if (D.statusDuration) {
      D.statusDuration.hidden = false;
      D.statusDuration.textContent = formatDuration(debug.duration);
    }
    if (D.btnOutputCopy) D.btnOutputCopy.disabled = out.length === 0;
    updateOutputBusy(false);
    if (editor && editor.setDebugLine) {
      if (errEvent) editor.setDebugLine(errEvent.line, "error");
      else if (otherError && otherError.line) editor.setDebugLine(otherError.line - (debug.lineOffset || 0), "error");
      else editor.setDebugLine(0);
    }
    if (D.debugbar) D.debugbar.hidden = true;
    if (errEvent) {
      setProblems(mapDiagnostics([{
        severity: "error",
        code: errEvent.code,
        message: errEvent.message,
        line: errEvent.line,
        col: errEvent.col,
        end_line: errEvent.endLine,
        end_col: errEvent.endCol
      }], 0));
    } else if (otherError) {
      setProblems(mapDiagnostics([otherError], debug.lineOffset));
    } else if (problems.length) {
      setProblems([]);
    }
    renderDebugger();
    updateDebugControls();
    renderOutputMeta();
    renderOutputEmpty();
    setEngineState("ready");
    if (!failed) scheduleDiagnose(150);
    announce(format(failed ? tr().debugFailedAnnounce : tr().debugFinishedAnnounce, {
      ms: formatDuration(debug.duration)
    }));
  }

  function applyDebugEvent(ev, opts) {
    if (!debug) return;
    opts = opts || {};
    debug.loading = false;
    debug.phase = "paused";
    debug.current = ev;
    debug.index = ev.index;
    if (editor && editor.setDebugLine) editor.setDebugLine(ev.line, ev.kind);
    var out = debug.output.slice(0, Math.max(0, ev.outputLength || 0));
    if (D.output) D.output.textContent = out;
    if (D.outputWrap) D.outputWrap.classList.toggle("has-error", ev.kind === "error" && out.length > 0);
    outputNotice = null;
    var outTrunc = !!(debug.outputTruncated && ev.outputLength >= debug.output.length);
    if (D.outputTruncated) D.outputTruncated.hidden = !outTrunc;
    if (D.statusTruncated) D.statusTruncated.hidden = !outTrunc;
    if (D.statusDuration) {
      D.statusDuration.hidden = true;
      D.statusDuration.textContent = "";
    }
    if (D.btnOutputCopy) D.btnOutputCopy.disabled = out.length === 0;
    updateOutputBusy(false);
    lastRunSummary = {
      state: "debugPaused",
      file: debug.file,
      line: ev.line,
      step: ev.index + 1,
      total: debug.total
    };
    if (ev.kind === "error") {
      setProblems(mapDiagnostics([{
        severity: "error",
        code: ev.code,
        message: ev.message,
        line: ev.line,
        col: ev.col,
        end_line: ev.endLine,
        end_col: ev.endCol
      }], 0));
    } else if (problems.length) {
      setProblems([]);
    }
    renderDebugger();
    updateDebugControls();
    renderOutputMeta();
    renderOutputEmpty();
    if (opts.announce) {
      if (ev.kind === "error") announce(format(tr().debugStatusError, { line: ev.line, col: ev.col }));
      else announce(format(tr().debugPausedAnnounce, { line: ev.line }));
    }
  }

  function debugGoTo(index, opts) {
    opts = opts || {};
    if (!debug) return;
    if (debug.total <= 0) {
      finalizeDebug(null);
      return;
    }
    index = Math.max(0, Math.min(debug.total - 1, index));
    var token = debug.token;
    var seq = ++debug.opSeq;
    debug.loading = true;
    updateOutputBusy(true);
    updateDebugControls();
    debugEnsureEvent(index, function (ev) {
      if (!debug || debug.token !== token || seq !== debug.opSeq) return;
      if (!ev) {
        debug.loading = false;
        debugLost();
        return;
      }
      debug.loading = false;
      debug.index = index;
      debug.current = ev;
      if (opts.finalize || ev.kind === "error") {
        finalizeDebug(ev);
        return;
      }
      applyDebugEvent(ev, { announce: !!opts.announce });
    });
  }

  function debugFinishAtEnd() {
    if (!debug) return;
    var last = debug.total - 1;
    if (last < 0) {
      finalizeDebug(null);
      return;
    }
    if (debug.current && debug.current.index === last) {
      finalizeDebug(debug.current);
      return;
    }
    var token = debug.token;
    var seq = ++debug.opSeq;
    debug.loading = true;
    updateDebugControls();
    debugFetchSingle(last, function (ev) {
      if (!debug || debug.token !== token || seq !== debug.opSeq) return;
      if (!ev) return;
      debug.loading = false;
      debug.index = last;
      debug.current = ev;
      finalizeDebug(ev);
    });
  }

  function debugPausedReady() {
    return !!(debug && debug.phase === "paused" && debug.current && !debug.loading && debug.current.kind !== "error");
  }

  function debugStepInto() {
    if (!debugPausedReady()) return;
    if (debug.current.index + 1 >= debug.total) {
      finalizeDebug(debug.current);
      return;
    }
    debugGoTo(debug.current.index + 1, { announce: true });
  }

  function debugStepOver() {
    if (!debugPausedReady()) return;
    var cur = debug.current;
    var start = cur.index + 1;
    if (start >= debug.total) {
      finalizeDebug(cur);
      return;
    }
    var token = debug.token;
    debug.loading = true;
    updateDebugControls();
    debugScan(start, function (ev) {
      return ev.kind === "error" || ev.depth <= cur.depth;
    }, function (res) {
      if (!debug || debug.token !== token || !res) return;
      debug.loading = false;
      if (res.hit) debugGoTo(res.hit.index, { announce: true });
      else debugFinishAtEnd();
    });
  }

  function debugStepOut() {
    if (!debugPausedReady()) return;
    var cur = debug.current;
    if (cur.depth <= 0) {
      debugFinishAtEnd();
      return;
    }
    var start = cur.index + 1;
    if (start >= debug.total) {
      finalizeDebug(cur);
      return;
    }
    var token = debug.token;
    debug.loading = true;
    updateDebugControls();
    debugScan(start, function (ev) {
      return ev.kind === "error" || ev.depth < cur.depth;
    }, function (res) {
      if (!debug || debug.token !== token || !res) return;
      debug.loading = false;
      if (res.hit) debugGoTo(res.hit.index, { announce: true });
      else debugFinishAtEnd();
    });
  }

  function debugContinue() {
    if (!debugPausedReady()) return;
    var cur = debug.current;
    var start = cur.index + 1;
    if (start >= debug.total) {
      finalizeDebug(cur);
      return;
    }
    var lines = {};
    (breakpoints[debug.file] || []).forEach(function (n) { lines[n] = true; });
    if (!Object.keys(lines).length) {
      debugFinishAtEnd();
      return;
    }
    var token = debug.token;
    debug.loading = true;
    updateDebugControls();
    debugScan(start, function (ev) {
      return ev.kind === "error" || !!lines[ev.line];
    }, function (res) {
      if (!debug || debug.token !== token || !res) return;
      debug.loading = false;
      if (res.hit) debugGoTo(res.hit.index, { announce: true });
      else debugFinishAtEnd();
    });
  }

  function beginDebugRun() {
    var file = activeFile();
    if (!file) return;
    var code = (editor && editor.getCode) ? editor.getCode() : file.code;
    file.code = code;
    if (debug) dropDebugView();
    panelTouched = true;
    setActivePanel("debugger");
    cancelDiagnostics();
    setProblems([]);
    resetRunIndicators();
    if (D.output) D.output.textContent = "";
    if (D.outputWrap) D.outputWrap.classList.remove("has-error");
    outputNotice = null;
    setOutputEmptyHidden(true);
    updateOutputBusy(true);
    lastRunSummary = { state: "debugWaiting", file: file.name };
    renderOutputMeta();
    renderOutputEmpty();
    if (D.btnOutputCopy) D.btnOutputCopy.disabled = true;
    var job = { kind: "debug", code: code, file: file.name };
    if (engine.worker && engine.booted) {
      startWorkerDebug(job);
      return;
    }
    queuedRun = job;
    if (!engine.worker) {
      bootWorker();
      if (!queuedRun) return;
    } else {
      setEngineState("loading");
    }
    updateRunControls();
    announce(tr().waitingEngineAnnounce);
  }

  function startDebug() {
    if (isBusy() || formatBusy) return;
    var file = activeFile();
    if (!file) return;
    var code = (editor && editor.getCode) ? editor.getCode() : file.code;
    file.code = code;
    if (!String(code).trim()) {
      lastRunSummary = { state: "emptyCode", file: file.name };
      renderOutputMeta();
      announce(tr().emptyCodeNotice);
      return;
    }
    beginDebugRun();
  }

  function startWorkerDebug(job) {
    if (!engine.worker || !engine.booted) {
      queuedRun = job;
      if (!engine.worker) bootWorker();
      return;
    }
    runToken += 1;
    var token = runToken;
    currentRun = { token: token, file: job.file, kind: "debug" };
    var original = String(job.code || "");
    var sendCode = original;
    if (state.dialect !== "auto") sendCode = forceDialect(original, state.dialect);
    var lineOffset = sendCode.split("\n").length - original.split("\n").length;
    debug = {
      token: token,
      file: job.file,
      code: original,
      lineOffset: lineOffset,
      session: 0,
      total: 0,
      index: -1,
      current: null,
      cache: Object.create(null),
      chunks: Object.create(null),
      inflight: Object.create(null),
      output: "",
      traceTruncated: false,
      outputTruncated: false,
      truncated: false,
      duration: 0,
      status: 0,
      error: null,
      phase: "loading",
      opSeq: 0,
      loading: true
    };
    lastRunSummary = { state: "debugging", file: job.file };
    outputNotice = null;
    setOutputEmptyHidden(true);
    updateOutputBusy(true);
    if (D.debugbar) D.debugbar.hidden = true;
    renderOutputMeta();
    renderDebugger();
    setEngineState("debugging");
    updateRunControls();
    workerRequest("debug-start", {
      code: sendCode,
      dialect: state.dialect,
      input: state.stdin
    }, RUN_TIMEOUT, function (msg) {
      if (token !== runToken) return;
      handleDebugStartResponse(msg, job, token);
    });
  }

  function handleDebugStartResponse(msg, job, token) {
    if (token !== runToken || !debug || debug.token !== token) return;
    if (msg.timedOut) {
      runToken += 1;
      queuedRun = null;
      currentRun = null;
      terminateWorker();
      debug = null;
      if (D.debugbar) D.debugbar.hidden = true;
      if (editor && editor.setDebugLine) editor.setDebugLine(0);
      lastRunSummary = { state: "timeout" };
      if (D.output) D.output.textContent = "";
      if (D.outputWrap) D.outputWrap.classList.remove("has-error");
      outputNotice = "outputTimeoutNotice";
      updateOutputBusy(false);
      hideRunIndicators();
      if (D.btnOutputCopy) D.btnOutputCopy.disabled = true;
      setProblems([]);
      renderDebugger();
      updateDebugControls();
      renderOutputMeta();
      renderOutputEmpty();
      setEngineState("timeout");
      announce(tr().runTimeoutAnnounce);
      return;
    }
    if (msg.cancelled) return;
    if (msg.postFailed) {
      handleWorkerCrash(msg.message || "");
      return;
    }
    currentRun = null;
    var duration = (typeof msg.duration === "number" && isFinite(msg.duration)) ? msg.duration : 0;
    var text = typeof msg.output === "string" ? msg.output : "";
    if (msg.error && !msg.total) {
      var mapped = mapDiagnostics([msg.error], job.lineOffset || 0);
      debug = null;
      if (D.debugbar) D.debugbar.hidden = true;
      if (editor && editor.setDebugLine) editor.setDebugLine(0);
      if (D.output) D.output.textContent = text;
      if (D.outputWrap) D.outputWrap.classList.toggle("has-error", text.length > 0);
      lastRunSummary = { state: "done", file: job.file, ms: duration, failed: true };
      outputNotice = text.length ? null : "outputFailedNotice";
      if (D.outputTruncated) D.outputTruncated.hidden = true;
      if (D.statusTruncated) D.statusTruncated.hidden = true;
      if (D.statusDuration) {
        D.statusDuration.hidden = false;
        D.statusDuration.textContent = formatDuration(duration);
      }
      if (D.btnOutputCopy) D.btnOutputCopy.disabled = text.length === 0;
      updateOutputBusy(false);
      setProblems(mapped);
      panelTouched = true;
      setActivePanel("problems");
      renderDebugger();
      updateDebugControls();
      renderOutputMeta();
      renderOutputEmpty();
      setEngineState("ready");
      announce(format(tr().runFailedAnnounce, { ms: formatDuration(duration) }));
      return;
    }
    debug.session = msg.session;
    debug.total = typeof msg.total === "number" ? msg.total : 0;
    debug.output = text;
    debug.traceTruncated = !!msg.trace_truncated;
    debug.outputTruncated = !!msg.output_truncated;
    debug.truncated = !!msg.truncated;
    debug.duration = duration;
    debug.status = typeof msg.status === "number" ? msg.status : 0;
    debug.error = msg.error || null;
    debug.index = -1;
    debug.current = null;
    debug.cache = Object.create(null);
    debug.chunks = Object.create(null);
    debug.inflight = Object.create(null);
    debug.loading = false;
    if (D.debugbar) D.debugbar.hidden = false;
    if (debug.total <= 0) {
      finalizeDebug(null);
      return;
    }
    renderDebugger();
    debugGoTo(0, { announce: true });
  }

  function debugRestart() {
    if (formatBusy) return;
    var inDebug = engine.state === "debugging" ||
      !!(currentRun && currentRun.kind === "debug") ||
      !!(queuedRun && queuedRun.kind === "debug");
    if (inDebug) {
      runToken += 1;
      queuedRun = null;
      currentRun = null;
      if (engine.state === "debugging") {
        cancelDiagnostics();
        setEngineState("ready");
      }
      debug = null;
      if (D.debugbar) D.debugbar.hidden = true;
      if (editor && editor.setDebugLine) editor.setDebugLine(0);
      renderDebugger();
      updateDebugControls();
      updateRunControls();
    } else if (isBusy()) {
      return;
    }
    startDebug();
  }

  function renderUpdateBanner() {
    if (!D.updateBanner) return;
    D.updateBanner.hidden = !pwa.updateWaiting;
    if (D.updateBannerText) D.updateBannerText.textContent = tr().updateAvailableText;
  }

  function showUpdateBanner() {
    if (pwa.updateWaiting) return;
    pwa.updateWaiting = true;
    renderUpdateBanner();
    announce(tr().updateAvailableAnnounce);
  }

  function clearUpdateBanner() {
    if (!pwa.updateWaiting) return;
    pwa.updateWaiting = false;
    renderUpdateBanner();
  }

  function renderOfflineNote() {
    if (!D.offlineNote) return;
    D.offlineNote.hidden = !pwa.offlineNote;
    if (D.offlineNoteText) D.offlineNoteText.textContent = tr().offlineUnsupportedNote;
  }

  function showOfflineNote() {
    if (pwa.offlineNote) return;
    pwa.offlineNote = true;
    renderOfflineNote();
  }

  function renderInstallEntry() {
    if (D.menuInstall) D.menuInstall.hidden = !pwa.deferredInstall;
  }

  function promptInstall() {
    var prompt = pwa.deferredInstall;
    if (!prompt) {
      announce(tr().installUnavailableAnnounce);
      return;
    }
    pwa.deferredInstall = null;
    renderInstallEntry();
    try {
      prompt.prompt();
      if (prompt.userChoice && typeof prompt.userChoice.then === "function") {
        prompt.userChoice.then(function () { renderInstallEntry(); }, function () {});
      }
    } catch (err) {
      announce(tr().installUnavailableAnnounce);
    }
  }

  function reloadOnce() {
    if (pwa.reloaded) return;
    pwa.reloaded = true;
    window.location.reload();
  }

  function reloadForUpdate() {
    if (pwa.reloading) return;
    pwa.reloading = true;
    var waiting = pwa.registration && pwa.registration.waiting;
    if (waiting) {
      try { waiting.postMessage({ type: "SKIP_WAITING" }); } catch (err) {}
    }
    window.setTimeout(reloadOnce, waiting ? 500 : 0);
  }

  function trackInstalling(worker) {
    worker.addEventListener("statechange", function () {
      if (worker.state === "installed" && navigator.serviceWorker.controller) {
        showUpdateBanner();
      } else if (worker.state === "activated" || worker.state === "redundant") {
        var reg = pwa.registration;
        if (!reg || !reg.waiting) clearUpdateBanner();
      }
    });
  }

  function watchRegistration(reg) {
    if (!reg) return;
    if (reg.waiting && navigator.serviceWorker.controller) {
      showUpdateBanner();
      trackInstalling(reg.waiting);
    } else if (!reg.installing) {
      clearUpdateBanner();
    }
    if (reg.installing) trackInstalling(reg.installing);
    reg.addEventListener("updatefound", function () {
      if (reg.installing) trackInstalling(reg.installing);
    });
  }

  function setupServiceWorker() {
    if (!("serviceWorker" in navigator) || !navigator.serviceWorker || !/^https?:$/.test(window.location.protocol)) {
      pwa.unsupported = true;
      pwa.readyPromise = Promise.resolve(false);
      showOfflineNote();
      return;
    }
    var hadController = !!navigator.serviceWorker.controller;
    pwa.readyPromise = new Promise(function (resolve) {
      var settled = false;
      var timer = window.setTimeout(function () { settle(!!navigator.serviceWorker.controller); }, SW_WAIT_TIMEOUT);
      function settle(ok) {
        if (settled) return;
        settled = true;
        window.clearTimeout(timer);
        navigator.serviceWorker.removeEventListener("controllerchange", onController);
        resolve(ok);
      }
      function onController() { settle(true); }
      if (hadController) settle(true);
      else navigator.serviceWorker.addEventListener("controllerchange", onController);
      navigator.serviceWorker.addEventListener("controllerchange", function () {
        clearUpdateBanner();
        if (pwa.reloading) reloadOnce();
      });
      try {
        navigator.serviceWorker.register("sw.js", { scope: "./", updateViaCache: "none" }).then(function (reg) {
          pwa.registration = reg;
          watchRegistration(reg);
          return navigator.serviceWorker.ready;
        }).then(function () {
          if (navigator.serviceWorker.controller) settle(true);
        }).catch(function () {
          if (!hadController) {
            pwa.unsupported = true;
            showOfflineNote();
          }
          settle(!!navigator.serviceWorker.controller);
        });
      } catch (err) {
        if (!hadController) {
          pwa.unsupported = true;
          showOfflineNote();
        }
        settle(hadController);
      }
    });
  }

  function updateOffline() {
    var online = navigator.onLine !== false;
    if (D.statusOffline) D.statusOffline.hidden = online;
    if (pwa.lastOnline !== null && pwa.lastOnline !== online) {
      announce(online ? tr().onlineAnnounce : tr().offlineAnnounce);
    }
    pwa.lastOnline = online;
  }

  /* ------------------------------------------------------------------ */
  /* File operations                                                    */
  /* ------------------------------------------------------------------ */

  function fileNameError(raw, existing) {
    var result = WS.validateFileName(raw, existing);
    if (result.ok) return null;
    if (result.error === "empty") return tr().errEmpty;
    if (result.error === "too_long") return tr().errTooLong;
    if (result.error === "duplicate") return tr().errDuplicate;
    if (result.error === "bad_chars") return tr().errBadChars;
    return tr().errEmpty;
  }

  function showFileLimitNotice() {
    showNotice({ title: tr().filesLimitTitle, message: tr().filesLimitMessage });
  }

  function afterFileMutationFocus(name) {
    if (layoutMode() === "desktop") {
      if (name) focusFileRowButton(name, ".file-open");
      else if (editor) editor.focus();
    } else {
      revealEditorAfterPick(true);
    }
  }

  async function newFile() {
    if (state.files.length >= WS.LIMITS.MAX_FILES) {
      showFileLimitNotice();
      return;
    }
    var existing = namesOfFiles();
    var suggestion = WS.newFileName(existing);
    var answer = await askPrompt({
      title: tr().newFileTitle,
      label: tr().fileNameLabel,
      hint: tr().fileNameHint,
      value: suggestion,
      submit: tr().createBtn,
      validate: function (value) { return fileNameError(value, existing); }
    });
    if (answer === null) return;
    var checked = WS.validateFileName(answer, existing);
    if (!checked.ok) return;
    if (state.files.length >= WS.LIMITS.MAX_FILES) {
      showFileLimitNotice();
      return;
    }
    var file = { name: checked.name, code: WS.starterSnippet(DATA) };
    state.files.push(file);
    state.open.push(file.name);
    state.active = file.name;
    showFileInEditor(file);
    focusEditorAfterAction();
    announce(format(tr().createdAnnounce, { name: file.name }));
  }

  async function renameFile(oldName) {
    var file = findFile(oldName);
    if (!file) return;
    var existingOther = namesOfFiles().filter(function (name) { return name !== oldName; });
    var answer = await askPrompt({
      title: tr().renameTitle,
      label: tr().fileNameLabel,
      hint: tr().fileNameHint,
      value: oldName,
      submit: tr().renameBtn,
      validate: function (value) { return fileNameError(value, existingOther); }
    });
    if (answer === null) return;
    var checked = WS.validateFileName(answer, existingOther);
    if (!checked.ok) return;
    if (checked.name === oldName) {
      afterFileMutationFocus(oldName);
      return;
    }
    file.name = checked.name;
    state.open = state.open.map(function (name) { return name === oldName ? checked.name : name; });
    if (state.active === oldName) state.active = checked.name;
    if (breakpoints[oldName]) {
      breakpoints[checked.name] = breakpoints[oldName];
      delete breakpoints[oldName];
    }
    if (debug && debug.file === oldName) debugAbortForChange();
    renderTabs();
    renderFileList();
    updateConflict();
    scheduleSave();
    announce(format(tr().renamedAnnounce, { old: oldName, new: checked.name }));
    afterFileMutationFocus(checked.name);
  }

  function duplicateFile(name) {
    var file = findFile(name);
    if (!file) return;
    if (state.files.length >= WS.LIMITS.MAX_FILES) {
      showFileLimitNotice();
      return;
    }
    var existing = namesOfFiles();
    var copyName = WS.copyName(file.name, existing);
    var copy = { name: copyName, code: file.code };
    var index = state.files.indexOf(file);
    state.files.splice(index + 1, 0, copy);
    state.open.push(copy.name);
    if (breakpoints[file.name] && breakpoints[file.name].length) {
      breakpoints[copy.name] = breakpoints[file.name].slice();
    }
    state.active = copy.name;
    showFileInEditor(copy);
    focusEditorAfterAction();
    announce(format(tr().duplicatedAnnounce, { name: copy.name }));
  }

  async function deleteFile(name) {
    var file = findFile(name);
    if (!file) return;
    if (state.files.length <= 1) {
      showNotice({ title: tr().cannotDeleteTitle, message: tr().cannotDeleteMessage });
      return;
    }
    var ok = await askConfirm({
      title: tr().deleteTitle,
      message: format(tr().deleteMessage, { name: name }),
      ok: tr().deleteBtn,
      cancel: tr().cancelBtn
    });
    if (!ok) return;
    file = findFile(name);
    if (!file) return;
    if (debug && debug.file === name) debugAbortForChange();
    delete breakpoints[name];
    var index = state.files.indexOf(file);
    state.files.splice(index, 1);
    state.open = state.open.filter(function (item) { return item !== name; });
    if (state.active === name) {
      var neighbor = state.files[Math.min(index, state.files.length - 1)] || state.files[0];
      if (state.open.indexOf(neighbor.name) === -1) state.open.push(neighbor.name);
      state.active = neighbor.name;
      showFileInEditor(neighbor);
    } else {
      renderTabs();
      renderFileList();
      scheduleSave();
    }
    announce(format(tr().deletedAnnounce, { name: name }));
    afterFileMutationFocus(state.active);
  }

  async function handleOpenKrcFile(file) {
    var text;
    try {
      text = await readTextFile(file, WS.LIMITS.MAX_FILE_BYTES);
    } catch (err) {
      var message = (err && err.message === "size") ? tr().openKrcTooLarge : tr().openKrcReadError;
      showNotice({ title: tr().openKrcErrorTitle, message: message });
      return;
    }
    if (WS.byteLength(text) > WS.LIMITS.MAX_FILE_BYTES) {
      showNotice({ title: tr().openKrcErrorTitle, message: tr().openKrcTooLarge });
      return;
    }
    var existing = namesOfFiles();
    var normalized = WS.normalizeFileName(file && file.name ? file.name : "berkas.krc");
    var targetName = null;
    if (!normalized.ok) {
      if (state.files.length >= WS.LIMITS.MAX_FILES) {
        showFileLimitNotice();
        return;
      }
      targetName = WS.uniqueFileName("berkas.krc", existing);
    } else if (WS.hasName(existing, normalized.name)) {
      var replace = await askConfirm({
        title: tr().replaceTitle,
        message: format(tr().replaceMessage, { name: normalized.name }),
        ok: tr().replaceBtn,
        cancel: tr().cancelBtn
      });
      if (replace) {
        var current = null;
        for (var i = 0; i < state.files.length; i++) {
          if (state.files[i].name.toLowerCase() === normalized.name.toLowerCase()) { current = state.files[i]; break; }
        }
        if (!current) return;
        current.code = text;
        if (state.open.indexOf(current.name) === -1) state.open.push(current.name);
        state.active = current.name;
        showFileInEditor(current);
        focusEditorAfterAction();
        announce(format(tr().replacedAnnounce, { name: current.name }));
        return;
      }
      if (state.files.length >= WS.LIMITS.MAX_FILES) {
        showFileLimitNotice();
        return;
      }
      targetName = WS.uniqueFileName(normalized.name, existing);
    } else {
      if (state.files.length >= WS.LIMITS.MAX_FILES) {
        showFileLimitNotice();
        return;
      }
      targetName = normalized.name;
    }
    var added = { name: targetName, code: text };
    state.files.push(added);
    state.open.push(added.name);
    state.active = added.name;
    showFileInEditor(added);
    focusEditorAfterAction();
    announce(format(tr().openedAnnounce, { name: added.name }));
  }

  function saveActiveKrc() {
    var file = activeFile();
    if (!file) return;
    if (editor && editor.getCode) file.code = editor.getCode();
    saveTextFile(file.name, file.code, "text/plain;charset=utf-8", { "text/plain": [".krc"] }).then(function (result) {
      if (result && result.saved) {
        announce(format(tr().savedAnnounce, { name: file.name }));
      } else if (result && result.error) {
        showNotice({
          title: tr().saveErrorTitle,
          message: format(tr().saveErrorMessage, { detail: String((result.error && result.error.message) || result.error) })
        });
      }
    });
  }

  function exportProjectJson() {
    var cleanName = String(state.name || "").trim().slice(0, WS.LIMITS.MAX_WORKSPACE_NAME) || "Playground";
    var clean = {};
    for (var key in state) {
      if (Object.prototype.hasOwnProperty.call(state, key)) clean[key] = state[key];
    }
    clean.name = cleanName;
    var text = WS.serializeProject(clean);
    var fileName = WS.fileNameFromWorkspaceName(cleanName) + ".klproj.json";
    saveTextFile(fileName, text, "application/json;charset=utf-8", { "application/json": [".json"] }).then(function (result) {
      if (result && result.saved) {
        announce(format(tr().jsonExportedAnnounce, { name: fileName }));
      } else if (result && result.error) {
        showNotice({
          title: tr().saveErrorTitle,
          message: format(tr().saveErrorMessage, { detail: String((result.error && result.error.message) || result.error) })
        });
      }
    });
  }

  function fileCountLabel(count) {
    if (lang === "id") return count + " berkas";
    return count === 1 ? "1 file" : count + " files";
  }

  async function handleImportJsonFile(file) {
    var text;
    try {
      text = await readTextFile(file, 12 * 1024 * 1024);
    } catch (err) {
      var message = (err && err.message === "size") ? tr().importTooLarge : tr().importReadError;
      showNotice({ title: tr().importErrorTitle, message: message });
      return;
    }
    var parsed = WS.parseProject(text);
    if (!parsed.ok) {
      var labels = [];
      parsed.errors.forEach(function (code) {
        var label = tr().projectErrors[code] || tr().projectErrors.generic;
        if (labels.indexOf(label) === -1) labels.push(label);
      });
      showNotice({
        title: tr().importErrorTitle,
        message: tr().importErrorIntro,
        list: labels
      });
      return;
    }
    var project = parsed.project;
    var wsName = (project.workspace && project.workspace.name) || "Playground";
    var ok = await askConfirm({
      title: tr().importConfirmTitle,
      message: format(tr().importConfirmMessage, {
        name: wsName,
        files: fileCountLabel(project.files.length)
      }),
      ok: tr().importBtn,
      cancel: tr().cancelBtn
    });
    if (!ok) return;
    replaceWorkspace(WS.applyProject(state, project));
    announce(tr().projectImportedAnnounce);
    focusEditorAfterAction();
  }

  function zipErrorLabels(errors) {
    var labels = [];
    (errors || []).forEach(function (code) {
      var label = tr().zipErrors[code] || tr().projectErrors[code] || tr().projectErrors.generic;
      if (labels.indexOf(label) === -1) labels.push(label);
    });
    return labels;
  }

  function exportProjectZip() {
    if (!state) return;
    if (editor && editor.getCode) {
      var active = activeFile();
      if (active) active.code = editor.getCode();
    }
    var built = WS.buildZip(state);
    if (!built.ok) {
      showNotice({
        title: tr().zipExportErrorTitle,
        message: tr().zipExportErrorMessage,
        list: zipErrorLabels(built.errors)
      });
      return;
    }
    var cleanName = String(state.name || "").trim().slice(0, WS.LIMITS.MAX_WORKSPACE_NAME) || "Playground";
    var fileName = WS.fileNameFromWorkspaceName(cleanName) + ".zip";
    saveDataFile(fileName, built.bytes, "application/zip", { "application/zip": [".zip"] }).then(function (result) {
      if (result && result.saved) {
        announce(format(tr().zipExportedAnnounce, { name: fileName }));
      } else if (result && result.error) {
        showNotice({
          title: tr().saveErrorTitle,
          message: format(tr().saveErrorMessage, { detail: String((result.error && result.error.message) || result.error) })
        });
      }
    });
  }

  async function handleImportZipFile(file) {
    if (!file) return;
    var bytes;
    try {
      bytes = await readBinaryFile(file, WS.LIMITS.MAX_ZIP_BYTES);
    } catch (err) {
      var message = err && err.message === "size" ? tr().zipImportTooLarge : tr().zipImportReadError;
      showNotice({ title: tr().zipImportErrorTitle, message: message });
      return;
    }
    var parsed = WS.parseZip(bytes);
    if (!parsed.ok) {
      showNotice({
        title: tr().zipImportErrorTitle,
        message: tr().zipImportErrorIntro,
        list: zipErrorLabels(parsed.errors)
      });
      return;
    }
    var project = parsed.project;
    var wsName = (project.workspace && project.workspace.name) || "Playground";
    var ok = await askConfirm({
      title: tr().zipImportConfirmTitle,
      message: format(tr().importConfirmMessage, {
        name: wsName,
        files: fileCountLabel(project.files.length)
      }),
      ok: tr().importBtn,
      cancel: tr().cancelBtn
    });
    if (!ok) return;
    replaceWorkspace(WS.applyProject(state, project));
    announce(tr().zipImportedAnnounce);
    focusEditorAfterAction();
  }

  function replaceWorkspace(nextState) {
    if (queuedRun || currentRun || engine.state === "running" || engine.state === "debugging") {
      runToken += 1;
      queuedRun = null;
      currentRun = null;
      terminateWorker();
      setEngineState("ready");
    }
    breakpoints = Object.create(null);
    formattingDoc = false;
    dropDebugView();
    var normalized = WS.normalizeState(nextState, DATA);
    state = normalized || WS.defaultWorkspace(DATA);
    panelTouched = state.layout.activePanel !== "output";
    firstRun = true;
    drawerSideOpen = false;
    drawerRightOpen = false;
    cancelDiagnostics();
    formatBusy = false;
    resetRunState();
    syncFromState();
    scheduleSave();
    scheduleDiagnose(150);
  }

  async function confirmReset() {
    var ok = await askConfirm({
      title: tr().resetTitle,
      message: tr().resetMessage,
      ok: tr().resetBtn,
      cancel: tr().cancelBtn
    });
    if (!ok) return;
    replaceWorkspace(WS.defaultWorkspace(DATA));
    announce(tr().resetAnnounce);
    focusEditorAfterAction();
  }

  /* ------------------------------------------------------------------ */
  /* Formatter                                                          */
  /* ------------------------------------------------------------------ */

  function formatActive() {
    if (!state || !editor || formatBusy || isBusy()) return;
    var file = activeFile();
    if (!file) return;
    var original = editor.getCode();
    file.code = original;
    if (!String(original).trim()) {
      announce(tr().emptyCodeNotice);
      return;
    }
    if (!engine.worker || !engine.booted) {
      if (!engine.worker) bootWorker();
      showNotice({ title: tr().formatNotReadyTitle, message: tr().formatReadyNotice });
      return;
    }
    cancelDiagnostics();
    setProblems([]);
    formatBusy = true;
    updateRunControls();
    var fileName = file.name;
    var dialect = state.dialect;
    workerRequest("format", { code: original, dialect: dialect }, RUN_TIMEOUT, function (msg) {
      formatBusy = false;
      updateRunControls();
      if (!msg || msg.cancelled || msg.timedOut || msg.postFailed) return;
      if (!state || !editor || state.active !== fileName) return;
      if (editor.getCode() !== original) return;
      var diagnostics = msg.diagnostics && msg.diagnostics.length ? msg.diagnostics : (msg.error ? [msg.error] : []);
      if (diagnostics.length) {
        var mapped = mapDiagnostics(diagnostics, 0);
        setProblems(mapped);
        panelTouched = true;
        setActivePanel("problems");
        var labels = mapped.map(function (item) {
          return (item.line ? "Ln " + item.line + ": " : "") + item.message;
        });
        showNotice({
          title: format(tr().formatFailedTitle, { name: fileName }),
          message: tr().formatFailedMessage,
          list: labels
        });
        announce(format(tr().formatFailedAnnounce, { name: fileName }));
        return;
      }
      if (typeof msg.code !== "string") return;
      if (!msg.changed || msg.code === original) {
        announce(format(tr().formatUnchangedAnnounce, { name: fileName }));
        scheduleDiagnose(150);
        return;
      }
      var cursor = editor.cursor ? editor.cursor() : null;
      var keptBreakpoints = (breakpoints[fileName] || []).slice();
      formattingDoc = true;
      try {
        editor.replaceAllDocument(msg.code, cursor);
      } finally {
        formattingDoc = false;
      }
      editor.setBreakpoints(keptBreakpoints);
      if (editor.getBreakpoints) {
        var afterFormat = editor.getBreakpoints();
        if (afterFormat.length) breakpoints[fileName] = afterFormat;
        else delete breakpoints[fileName];
      }
      file.code = msg.code;
      setProblems([]);
      announce(format(tr().formatDoneAnnounce, { name: fileName }));
      scheduleSave();
      scheduleDiagnose(150);
    });
  }

  /* ------------------------------------------------------------------ */
  /* Share links                                                        */
  /* ------------------------------------------------------------------ */

  function shareErrorsText(errors) {
    var labels = [];
    (errors || []).forEach(function (code) {
      var label;
      if (code === "too_large") label = tr().shareTooLargeMessage;
      else if (code === "codec") label = tr().shareCodecError;
      else label = tr().projectErrors[code] || tr().projectErrors.generic;
      if (labels.indexOf(label) === -1) labels.push(label);
    });
    return labels;
  }

  function buildShareLink() {
    if (editor && editor.getCode) {
      var file = activeFile();
      if (file) file.code = editor.getCode();
    }
    var encoded = WS.encodeShare(state);
    if (!encoded.ok) return { ok: false, errors: encoded.errors || [] };
    var base = "";
    try {
      base = String(window.location.href || "").split("#")[0];
    } catch (err) {
      return { ok: false, errors: ["codec"] };
    }
    return {
      ok: true,
      url: base + "#w=" + encoded.token,
      token: encoded.token,
      chars: encoded.chars,
      warn: !!encoded.warn
    };
  }

  function renderShareMeta() {
    if (!D.shareMeta || !shareCurrent) return;
    var count = state && state.files ? state.files.length : 0;
    D.shareMeta.textContent = format(tr().shareMeta, { files: fileCountLabel(count), chars: shareCurrent.chars });
    if (D.shareWarn) {
      D.shareWarn.hidden = !shareCurrent.warn;
      D.shareWarn.textContent = shareCurrent.warn ? format(tr().shareWarn, { chars: shareCurrent.chars }) : "";
    }
  }

  function shareFailureNotice(errors) {
    var tooLarge = (errors || []).indexOf("too_large") !== -1;
    showNotice({
      title: tooLarge ? tr().shareTooLargeTitle : tr().shareBuildFailed,
      message: tooLarge ? tr().shareTooLargeMessage : "",
      list: tooLarge ? [] : shareErrorsText(errors)
    });
  }

  function openShareDialog() {
    if (!state) return;
    var built = buildShareLink();
    if (!built.ok) {
      shareFailureNotice(built.errors);
      return;
    }
    shareCurrent = built;
    if (D.shareLink) D.shareLink.value = built.url;
    renderShareMeta();
    openDialog(D.dialogShare);
    if (D.shareLink) {
      D.shareLink.focus();
      try { D.shareLink.select(); } catch (err) { /* ignore */ }
    }
  }

  function copyCurrentShareLink() {
    if (!shareCurrent) return;
    var url = (D.shareLink && D.shareLink.value) ? D.shareLink.value : shareCurrent.url;
    copyText(url).then(function () {
      announce(tr().shareCopiedAnnounce);
    }, function () {
      if (D.shareLink) {
        D.shareLink.focus();
        try { D.shareLink.select(); } catch (err) { /* ignore */ }
      }
      if (D.shareWarn) {
        D.shareWarn.hidden = false;
        D.shareWarn.textContent = tr().shareCopyFailed;
      }
      announce(tr().shareCopyFailed);
    });
  }

  function copyShareLinkDirect() {
    var built = buildShareLink();
    if (!built.ok) {
      shareFailureNotice(built.errors);
      return;
    }
    shareCurrent = built;
    copyText(built.url).then(function () {
      announce(tr().shareCopiedAnnounce);
    }, function () {
      openShareDialog();
      announce(tr().shareCopyFailed);
    });
  }

  function stripShareHash() {
    try {
      if (window.history && typeof window.history.replaceState === "function") {
        window.history.replaceState(null, "", window.location.pathname + window.location.search);
      }
    } catch (err) { /* ignore */ }
  }

  async function handleInitialShare() {
    if (shareLoadBusy) return;
    var token = WS.extractShareToken(window.location.hash || "");
    if (!token) return;
    shareLoadBusy = true;
    try {
      await processShareToken(token);
    } finally {
      shareLoadBusy = false;
    }
  }

  async function processShareToken(token) {
    var decoded = WS.decodeShare(token);
    if (!decoded.ok) {
      showNotice({
        title: tr().shareInvalidTitle,
        message: tr().shareInvalidIntro,
        list: shareErrorsText(decoded.errors)
      });
      stripShareHash();
      return;
    }
    var project = decoded.project;
    var wsName = (project.workspace && project.workspace.name) || "Playground";
    var ok = await askConfirm({
      title: tr().shareLoadTitle,
      message: format(tr().shareLoadMessage, {
        name: wsName,
        files: fileCountLabel(project.files.length)
      }),
      ok: tr().shareLoadBtn,
      cancel: tr().cancelBtn
    });
    stripShareHash();
    if (!ok) {
      announce(tr().shareKeptAnnounce);
      return;
    }
    replaceWorkspace(WS.applyProject(state, project));
    announce(tr().shareLoadedAnnounce);
    focusEditorAfterAction();
  }

  /* ------------------------------------------------------------------ */
  /* Command palette                                                    */
  /* ------------------------------------------------------------------ */

  function setDialect(value) {
    if (WS.DIALECTS.indexOf(value) === -1) value = "auto";
    if (D.dialectSelect) D.dialectSelect.value = value;
    handleDialectChange();
  }

  function toggleWrapSetting() {
    state.settings.wrap = !state.settings.wrap;
    if (D.btnWrap) D.btnWrap.setAttribute("aria-pressed", state.settings.wrap ? "true" : "false");
    if (editor && editor.setWrap) editor.setWrap(state.settings.wrap);
    scheduleSave();
  }

  function toggleMinimapSetting() {
    state.settings.minimap = state.settings.minimap === false;
    if (D.btnMinimap) D.btnMinimap.setAttribute("aria-pressed", state.settings.minimap ? "true" : "false");
    if (editor && editor.setMinimap) editor.setMinimap(state.settings.minimap);
    scheduleSave();
  }

  function openExamplesView() {
    setSideTab("examples", false);
    var mode = layoutMode();
    if (mode === "desktop") {
      if (state.layout.sideCollapsed) {
        state.layout.sideCollapsed = false;
        applyLayout();
        scheduleSave();
      }
    } else if (mode === "tablet") {
      drawerSideOpen = true;
      drawerRightOpen = false;
      applyLayout();
    } else {
      setMobilePane("files");
    }
  }

  function paletteCommandsList() {
    var t = tr();
    var mod = modLabel();
    var list = [];
    function add(id, group, label, run, keys, enabled) {
      list.push({ id: id, group: group, label: label, run: run, keys: keys || null, enabled: enabled || null });
    }
    add("run", t.cmdGroupRun, t.cmdRun, runActive, [[mod, "Enter"]], function () { return !isBusy() && !formatBusy; });
    add("stop", t.cmdGroupRun, t.cmdStop, stopExecution, [["Esc"]], function () { return isBusy(); });
    add("format", t.cmdGroupRun, t.cmdFormat, formatActive, null, function () { return !isBusy() && !formatBusy; });

    add("debug", t.cmdGroupDebug, t.cmdDebug, startDebug, [["F5"]], function () { return !isBusy() && !formatBusy; });
    add("debug-continue", t.cmdGroupDebug, t.cmdContinue, debugContinue, [["F5"]], function () { return debugPausedReady(); });
    add("debug-over", t.cmdGroupDebug, t.cmdStepOver, debugStepOver, [["F10"]], function () { return debugPausedReady(); });
    add("debug-into", t.cmdGroupDebug, t.cmdStepInto, debugStepInto, [["F11"]], function () { return debugPausedReady(); });
    add("debug-out", t.cmdGroupDebug, t.cmdStepOut, debugStepOut, [["Shift", "F11"]], function () { return debugPausedReady(); });
    add("debug-restart", t.cmdGroupDebug, t.cmdRestartDebug, debugRestart, null, function () {
      return engine.state === "debugging" ||
        !!(currentRun && currentRun.kind === "debug") ||
        !!(queuedRun && queuedRun.kind === "debug");
    });
    add("debug-bp", t.cmdGroupDebug, t.cmdToggleBreakpoint, toggleBreakpointAtCursor, [["F9"]]);

    add("new-file", t.cmdGroupFile, t.cmdNewFile, newFile, null, function () { return state.files.length < WS.LIMITS.MAX_FILES; });
    add("open-krc", t.cmdGroupFile, t.cmdOpenKrc, function () { D.inputOpenKrc.click(); });
    add("save-krc", t.cmdGroupFile, t.cmdSaveKrc, saveActiveKrc, [[mod, "S"]]);
    add("rename-file", t.cmdGroupFile, t.cmdRenameFile, function () { if (state.active) renameFile(state.active); });
    add("delete-file", t.cmdGroupFile, t.cmdDeleteFile, function () { if (state.active) deleteFile(state.active); }, null, function () { return state.files.length > 1; });
    add("export-json", t.cmdGroupFile, t.cmdExportJson, exportProjectJson);
    add("import-json", t.cmdGroupFile, t.cmdImportJson, function () { D.inputOpenJson.click(); });
    add("export-zip", t.cmdGroupFile, t.cmdExportZip, exportProjectZip);
    add("import-zip", t.cmdGroupFile, t.cmdImportZip, function () { D.inputOpenZip.click(); });
    add("share", t.cmdGroupFile, t.cmdShare, openShareDialog);
    add("copy-link", t.cmdGroupFile, t.cmdCopyLink, copyShareLinkDirect);

    add("find", t.cmdGroupEditor, t.cmdFind, function () { if (editor) editor.openSearch(); }, [[mod, "F"]]);
    add("replace", t.cmdGroupEditor, t.cmdReplace, function () { if (editor) editor.openReplace(); });
    add("goto", t.cmdGroupEditor, t.cmdGoto, function () { if (editor) editor.goToLine(); }, [[mod, "Alt", "G"]]);
    add("fold", t.cmdGroupEditor, t.cmdFold, function () { if (editor) { editor.toggleFoldAtCursor(); editor.focus(); } });
    add("wrap", t.cmdGroupEditor, t.cmdWrap, toggleWrapSetting);
    add("minimap", t.cmdGroupEditor, t.cmdMinimap, toggleMinimapSetting);

    add("sidebar", t.cmdGroupView, t.cmdSidebar, toggleSidebar);
    add("panel", t.cmdGroupView, t.cmdPanel, togglePanel);
    add("examples", t.cmdGroupView, t.cmdExamples, openExamplesView);

    var names = {
      auto: t.cmdDialectAuto,
      siulak: t.cmdDialectSiulak,
      "koto-payang": t.cmdDialectKotoPayang,
      rawang: t.cmdDialectRawang,
      semurup: t.cmdDialectSemurup,
      "sungai-liuk": t.cmdDialectSungaiLiuk,
      "sungai-penuh": t.cmdDialectSungaiPenuh
    };
    var nextDialect = WS.DIALECTS[(WS.DIALECTS.indexOf(state.dialect) + 1) % WS.DIALECTS.length] || "auto";
    add("dialect-next", t.cmdGroupSettings, format(t.cmdDialectNext, { name: dialectName(nextDialect) }), function () { setDialect(nextDialect); });
    WS.DIALECTS.forEach(function (code) {
      var label = names[code] || ("Dialect: " + dialectName(code));
      add("dialect-" + code, t.cmdGroupSettings, label, function () { setDialect(code); }, null, function () { return state.dialect !== code; });
    });
    add("theme", t.cmdGroupSettings, t.cmdTheme, function () { applyTheme(theme === "dark" ? "light" : "dark", true); });
    add("language", t.cmdGroupSettings, t.cmdLanguage, function () { applyLanguage(lang === "id" ? "en" : "id", true); });

    add("shortcuts", t.cmdGroupWorkspace, t.cmdShortcuts, openShortcuts, [["?"]]);
    add("install", t.cmdGroupWorkspace, t.cmdInstall, promptInstall, null, function () { return !!pwa.deferredInstall; });
    add("licenses", t.cmdGroupWorkspace, t.cmdLicenses, function () { openDialog(D.dialogLicenses); });
    add("reset", t.cmdGroupWorkspace, t.cmdReset, confirmReset);
    return list;
  }

  function fuzzyScore(text, query) {
    var haystack = String(text || "").toLowerCase();
    var needle = String(query || "").trim().toLowerCase();
    if (!needle) return 0;
    var score = 0;
    var from = 0;
    var last = -1;
    for (var i = 0; i < needle.length; i++) {
      var ch = needle.charAt(i);
      if (ch === " ") continue;
      var found = haystack.indexOf(ch, from);
      if (found === -1) return -1;
      if (found === last + 1) score += 6;
      if (found === 0 || /[\s\-:,./()]/.test(haystack.charAt(found - 1))) score += 4;
      score -= Math.min(4, found - from);
      last = found;
      from = found + 1;
    }
    if (haystack.indexOf(needle) !== -1) score += 12;
    return score;
  }

  function setPaletteActive(index) {
    if (index < 0 || index >= paletteItems.length) return;
    paletteIndex = index;
    var options = D.paletteList ? D.paletteList.querySelectorAll(".palette-option") : [];
    Array.prototype.forEach.call(options, function (option, i) {
      option.setAttribute("aria-selected", i === index ? "true" : "false");
    });
    if (D.paletteInput) D.paletteInput.setAttribute("aria-activedescendant", "palette-opt-" + index);
    var active = byId("palette-opt-" + index);
    if (active && active.scrollIntoView) active.scrollIntoView({ block: "nearest" });
  }

  function renderPalette(query) {
    if (!D.paletteList) return;
    var all = paletteCommandsList();
    var q = String(query == null ? "" : query);
    var scored = [];
    all.forEach(function (item, order) {
      if (item.enabled && !item.enabled()) return;
      var score = fuzzyScore(item.label + " " + item.group, q);
      if (score < 0) return;
      scored.push({ item: item, score: score, order: order });
    });
    scored.sort(function (a, b) { return b.score - a.score || a.order - b.order; });
    paletteItems = scored.map(function (entry) { return entry.item; });
    if (!paletteItems.length) paletteIndex = -1;
    else if (paletteIndex < 0 || paletteIndex >= paletteItems.length) paletteIndex = 0;
    D.paletteList.textContent = "";
    var any = paletteItems.length > 0;
    if (D.paletteEmpty) D.paletteEmpty.hidden = any;
    D.paletteList.hidden = !any;
    paletteItems.forEach(function (item, index) {
      var row = el("li");
      row.setAttribute("role", "presentation");
      var button = el("button", "palette-option");
      button.type = "button";
      button.id = "palette-opt-" + index;
      button.setAttribute("role", "option");
      button.setAttribute("aria-selected", index === paletteIndex ? "true" : "false");
      button.tabIndex = -1;
      button.appendChild(el("span", "palette-option-label", item.label));
      var meta = el("span", "palette-option-meta");
      if (item.keys && item.keys.length) {
        item.keys[0].forEach(function (key) { meta.appendChild(el("kbd", null, key)); });
      } else {
        meta.appendChild(el("span", null, item.group));
      }
      button.appendChild(meta);
      button.addEventListener("click", function () { runPaletteCommand(item); });
      button.addEventListener("mousemove", function () { setPaletteActive(index); });
      row.appendChild(button);
      D.paletteList.appendChild(row);
    });
    if (any) {
      D.paletteInput.setAttribute("aria-activedescendant", "palette-opt-" + paletteIndex);
      var active = byId("palette-opt-" + paletteIndex);
      if (active && active.scrollIntoView) active.scrollIntoView({ block: "nearest" });
    } else {
      D.paletteInput.removeAttribute("aria-activedescendant");
    }
  }

  function runPaletteCommand(item) {
    if (!item) return;
    if (item.enabled && !item.enabled()) return;
    if (D.dialogPalette && D.dialogPalette.open) D.dialogPalette.close("run");
    try {
      item.run();
    } catch (err) { /* ignore */ }
  }

  function openPalette() {
    if (!D.dialogPalette) return;
    if (document.querySelector("dialog[open]")) return;
    paletteIndex = 0;
    if (D.paletteInput) D.paletteInput.value = "";
    renderPalette("");
    openDialog(D.dialogPalette);
    if (D.paletteInput) D.paletteInput.focus();
  }

  function handlePaletteKeydown(evt) {
    var key = evt.key;
    if (key === "ArrowDown" || key === "ArrowUp" || key === "Home" || key === "End") {
      if (!paletteItems.length) return;
      evt.preventDefault();
      var next = paletteIndex;
      if (key === "ArrowDown") next = (paletteIndex + 1) % paletteItems.length;
      else if (key === "ArrowUp") next = (paletteIndex - 1 + paletteItems.length) % paletteItems.length;
      else if (key === "Home") next = 0;
      else next = paletteItems.length - 1;
      setPaletteActive(next);
      return;
    }
    if (key === "Enter") {
      evt.preventDefault();
      if (paletteItems[paletteIndex]) runPaletteCommand(paletteItems[paletteIndex]);
    }
  }

  /* ------------------------------------------------------------------ */
  /* Dialogs                                                            */
  /* ------------------------------------------------------------------ */

  function openDialog(dialog) {
    if (!dialog || dialog.open) return;
    if (typeof dialog.showModal === "function") {
      try {
        dialog.showModal();
        return;
      } catch (err) { /* fall through */ }
    }
    dialog.setAttribute("open", "");
  }

  function askPrompt(opts) {
    return new Promise(function (resolve) {
      activePrompt = { resolve: resolve, validate: opts.validate || null };
      D.promptTitle.textContent = opts.title || "";
      D.promptLabel.textContent = opts.label || "";
      D.promptHint.textContent = opts.hint || "";
      D.promptHint.hidden = !opts.hint;
      D.promptInput.value = opts.value || "";
      D.promptError.textContent = "";
      D.promptError.hidden = true;
      D.promptSubmit.textContent = opts.submit || tr().createBtn;
      D.promptCancel.textContent = opts.cancel || tr().cancelBtn;
      openDialog(D.dialogPrompt);
      D.promptInput.focus();
      try { D.promptInput.select(); } catch (err) { /* ignore */ }
    });
  }

  function resolvePrompt(value) {
    var pending = activePrompt;
    activePrompt = null;
    if (pending) pending.resolve(value);
  }

  function askConfirm(opts) {
    return new Promise(function (resolve) {
      activeConfirm = { resolve: resolve };
      D.confirmTitle.textContent = opts.title || "";
      D.confirmMessage.textContent = opts.message || "";
      D.confirmOk.textContent = opts.ok || tr().deleteBtn;
      D.confirmCancel.textContent = opts.cancel || tr().cancelBtn;
      openDialog(D.dialogConfirm);
      D.confirmCancel.focus();
    });
  }

  function resolveConfirm(value) {
    var pending = activeConfirm;
    activeConfirm = null;
    if (pending) pending.resolve(value);
  }

  function showNotice(opts) {
    D.noticeTitle.textContent = opts.title || "";
    D.noticeMessage.textContent = opts.message || "";
    D.noticeList.textContent = "";
    var list = Array.isArray(opts.list) ? opts.list : [];
    D.noticeList.hidden = list.length === 0;
    list.forEach(function (item) {
      D.noticeList.appendChild(el("li", null, item));
    });
    D.noticeClose.textContent = opts.close || tr().closeBtn;
    openDialog(D.dialogNotice);
    D.noticeClose.focus();
  }

  function renderWordHost(desc) {
    D.wordHost.textContent = "";
    if (!desc) {
      D.wordEmpty.hidden = false;
      return;
    }
    D.wordEmpty.hidden = true;
    D.wordHost.appendChild(Editor.buildWordCard(desc, lang));
  }

  function openWordInfo() {
    if (!editor || !editor.wordInfoAtCursor) {
      renderWordHost(null);
    } else {
      renderWordHost(editor.wordInfoAtCursor());
    }
    openDialog(D.dialogWord);
  }

  function shortcutGroups() {
    var mod = modLabel();
    var foldOpen = isMac() ? ["⌘", "Alt", "["] : ["Ctrl", "Shift", "["];
    var foldClose = isMac() ? ["⌘", "Alt", "]"] : ["Ctrl", "Shift", "]"];
    return [
      {
        title: tr().scGeneral,
        items: [
          { label: tr().scRun, keys: [[mod, "Enter"]] },
          { label: tr().scStop, keys: [["Esc"]] },
          { label: tr().scPalette, keys: [[mod, "Shift", "P"], ["F1"]] },
          { label: tr().scSave, keys: [[mod, "S"]] },
          { label: tr().scOpen, keys: [[mod, "O"]] },
          { label: tr().scShortcuts, keys: [["?"], [mod, "/"]] }
        ]
      },
      {
        title: tr().scDebugger,
        items: [
          { label: tr().scDebug, keys: [["F5"]] },
          { label: tr().scStepOver, keys: [["F10"]] },
          { label: tr().scStepInto, keys: [["F11"]] },
          { label: tr().scStepOut, keys: [["Shift", "F11"]] },
          { label: tr().scBreakpoint, keys: [["F9"]] }
        ]
      },
      {
        title: tr().scEditor,
        items: [
          { label: tr().scFind, keys: [[mod, "F"]] },
          { label: tr().scGoto, keys: [[mod, "Alt", "G"]] },
          { label: tr().scComment, keys: [[mod, "/"]] },
          { label: tr().scUndo, keys: [[mod, "Z"]] },
          { label: tr().scRedo, keys: [[mod, "Shift", "Z"]] },
          { label: tr().scIndent, keys: [["Tab"]] },
          { label: tr().scOutdent, keys: [["Shift", "Tab"]] },
          { label: tr().scFold, keys: [foldOpen] },
          { label: tr().scUnfold, keys: [foldClose] }
        ]
      }
    ];
  }

  function renderShortcuts(query) {
    if (!D.shortcutsList) return;
    D.shortcutsList.textContent = "";
    var q = String(query || "").trim().toLowerCase();
    var groups = shortcutGroups();
    var any = false;
    groups.forEach(function (group) {
      var matches = group.items.filter(function (item) {
        if (!q) return true;
        var haystack = (item.label + " " + item.keys.map(function (combo) { return combo.join(" "); }).join(" ")).toLowerCase();
        return haystack.indexOf(q) !== -1;
      });
      if (!matches.length) return;
      any = true;
      D.shortcutsList.appendChild(el("h3", "shortcut-group", group.title));
      matches.forEach(function (item) {
        var row = el("div", "shortcut-row");
        row.appendChild(el("span", null, item.label));
        var keys = el("span", "shortcut-keys");
        item.keys.forEach(function (combo, comboIndex) {
          if (comboIndex > 0) keys.appendChild(el("span", null, "/"));
          combo.forEach(function (key) { keys.appendChild(el("kbd", null, key)); });
        });
        row.appendChild(keys);
        D.shortcutsList.appendChild(row);
      });
    });
    if (!any) D.shortcutsList.appendChild(el("p", "empty-state", tr().shortcutsEmpty));
  }

  function openShortcuts() {
    D.shortcutsFilter.value = "";
    renderShortcuts("");
    openDialog(D.dialogShortcuts);
    D.shortcutsFilter.focus();
  }

  /* ------------------------------------------------------------------ */
  /* Menu and actions                                                   */
  /* ------------------------------------------------------------------ */

  function enabledMenuItems() {
    return Array.prototype.slice.call(D.menuPop.querySelectorAll(".menu-item:not(:disabled)"));
  }

  function openMenu() {
    if (menuOpen) return;
    menuOpen = true;
    D.menuPop.hidden = false;
    D.btnMenu.setAttribute("aria-expanded", "true");
    var items = enabledMenuItems();
    if (items.length) items[0].focus();
  }

  function closeMenu(returnFocus) {
    if (!menuOpen) return;
    menuOpen = false;
    D.menuPop.hidden = true;
    D.btnMenu.setAttribute("aria-expanded", "false");
    if (returnFocus) D.btnMenu.focus();
  }

  function handleMenuKeydown(evt) {
    var items = enabledMenuItems();
    if (!items.length) return;
    var key = evt.key;
    if (key === "Escape") {
      evt.preventDefault();
      evt.stopPropagation();
      closeMenu(true);
      return;
    }
    if (key === "Tab") {
      closeMenu(true);
      return;
    }
    if (key === "ArrowDown" || key === "ArrowUp" || key === "Home" || key === "End") {
      evt.preventDefault();
      var index = items.indexOf(document.activeElement);
      var next = 0;
      if (key === "ArrowDown") next = index === -1 ? 0 : (index + 1) % items.length;
      else if (key === "ArrowUp") next = index === -1 ? items.length - 1 : (index - 1 + items.length) % items.length;
      else if (key === "End") next = items.length - 1;
      items[next].focus();
    }
  }

  function handleAction(action) {
    if (menuOpen) closeMenu(true);
    switch (action) {
      case "new-file": newFile(); break;
      case "open-krc": D.inputOpenKrc.click(); break;
      case "save-krc": saveActiveKrc(); break;
      case "export-json": exportProjectJson(); break;
      case "import-json": D.inputOpenJson.click(); break;
      case "export-zip": exportProjectZip(); break;
      case "import-zip": D.inputOpenZip.click(); break;
      case "format-file": formatActive(); break;
      case "share-workspace": openShareDialog(); break;
      case "shortcuts": openShortcuts(); break;
      case "licenses": openDialog(D.dialogLicenses); break;
      case "install-app": promptInstall(); break;
      case "reset-workspace": confirmReset(); break;
      default: break;
    }
  }

  function setSideTab(tab, focus) {
    if (tab !== "files" && tab !== "examples") return;
    sideTab = tab;
    if (D.sideTabFiles) {
      D.sideTabFiles.setAttribute("aria-selected", tab === "files" ? "true" : "false");
      D.sideTabFiles.tabIndex = tab === "files" ? 0 : -1;
    }
    if (D.sideTabExamples) {
      D.sideTabExamples.setAttribute("aria-selected", tab === "examples" ? "true" : "false");
      D.sideTabExamples.tabIndex = tab === "examples" ? 0 : -1;
    }
    if (D.sideFiles) D.sideFiles.hidden = tab !== "files";
    if (D.sideExamples) D.sideExamples.hidden = tab !== "examples";
    if (focus) {
      var node = tab === "files" ? D.sideTabFiles : D.sideTabExamples;
      if (node) node.focus();
    }
  }

  function bindRovingTablist(container, selector, onActivate) {
    if (!container) return;
    container.addEventListener("keydown", function (evt) {
      var key = evt.key;
      if (key !== "ArrowLeft" && key !== "ArrowRight" && key !== "Home" && key !== "End") return;
      var tabs = Array.prototype.slice.call(container.querySelectorAll(selector));
      var index = tabs.indexOf(document.activeElement);
      if (index === -1) return;
      evt.preventDefault();
      var next;
      if (key === "Home") next = 0;
      else if (key === "End") next = tabs.length - 1;
      else next = (index + (key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
      onActivate(tabs[next], next);
    });
  }

  function isEditableTarget(target) {
    if (!target || !target.closest) return false;
    return !!target.closest("input, textarea, select, [contenteditable='true']");
  }

  function insideEditorTarget(target) {
    if (!target || !D.editor) return false;
    return D.editor.contains(target);
  }

  function handleDocumentKeydown(evt) {
    if (evt.defaultPrevented) return;
    if (document.querySelector("dialog[open]")) return;
    var target = evt.target;
    var key = evt.key;
    var mod = evt.ctrlKey || evt.metaKey;

    if ((key === "F1" && !mod && !evt.altKey && !evt.shiftKey) ||
        (mod && evt.shiftKey && !evt.altKey && (key === "p" || key === "P"))) {
      evt.preventDefault();
      openPalette();
      return;
    }

    if (key === "F5" && !mod && !evt.altKey && !evt.shiftKey) {
      evt.preventDefault();
      if (engine.state === "debugging" && debug && debug.phase === "paused") debugContinue();
      else if (!isBusy() && !formatBusy) startDebug();
      return;
    }
    if (key === "F9" && !mod && !evt.altKey && !evt.shiftKey) {
      evt.preventDefault();
      toggleBreakpointAtCursor();
      return;
    }
    if (key === "F10" && !mod && !evt.altKey && !evt.shiftKey) {
      if (debug && debug.phase === "paused") {
        evt.preventDefault();
        debugStepOver();
      }
      return;
    }
    if (key === "F11" && !mod && !evt.altKey) {
      if (debug && debug.phase === "paused") {
        evt.preventDefault();
        if (evt.shiftKey) debugStepOut();
        else debugStepInto();
      }
      return;
    }

    if (key === "Escape") {
      if (menuOpen) {
        evt.preventDefault();
        closeMenu(true);
        return;
      }
      if (layoutMode() === "tablet" && (drawerSideOpen || drawerRightOpen)) {
        evt.preventDefault();
        closeDrawers();
        return;
      }
      if (isBusy()) {
        evt.preventDefault();
        stopExecution();
      }
      return;
    }

    if (mod && !evt.altKey && !evt.shiftKey && (key === "Enter" || evt.keyCode === 13)) {
      evt.preventDefault();
      runActive();
      return;
    }
    if (mod && !evt.altKey && !evt.shiftKey && (key === "s" || key === "S")) {
      evt.preventDefault();
      saveActiveKrc();
      return;
    }
    if (mod && !evt.altKey && !evt.shiftKey && (key === "o" || key === "O")) {
      evt.preventDefault();
      D.inputOpenKrc.click();
      return;
    }
    if (key === "?" && !mod && !evt.altKey && !isEditableTarget(target) && !insideEditorTarget(target)) {
      evt.preventDefault();
      openShortcuts();
      return;
    }
    if (mod && !evt.altKey && !evt.shiftKey && key === "/" && !insideEditorTarget(target) && !isEditableTarget(target)) {
      evt.preventDefault();
      openShortcuts();
      return;
    }
    if (mod && !evt.altKey && !evt.shiftKey && key === "f" && !insideEditorTarget(target) && !isEditableTarget(target)) {
      evt.preventDefault();
      if (editor) editor.openSearch();
      return;
    }
  }

  /* ------------------------------------------------------------------ */
  /* Sync and init                                                      */
  /* ------------------------------------------------------------------ */

  function syncFromState() {
    if (!state) state = WS.defaultWorkspace(DATA);
    D.workspaceName.value = state.name;
    D.dialectSelect.value = state.dialect;
    D.stdin.value = state.stdin;
    if (editor) {
      var file = activeFile();
      editor.setPicker(state.dialect);
      editor.setCode(file ? file.code : "");
      editor.setMode(file ? file.code : "", state.dialect);
      editor.setWrap(!!state.settings.wrap);
      editor.setMinimap(state.settings.minimap !== false);
      if (editor.setBreakpoints) editor.setBreakpoints((file && breakpoints[file.name]) || []);
      D.btnWrap.setAttribute("aria-pressed", state.settings.wrap ? "true" : "false");
      D.btnMinimap.setAttribute("aria-pressed", state.settings.minimap !== false ? "true" : "false");
    }
    renderTabs();
    renderFileList();
    renderPanels();
    renderExamples();
    applyLayout();
    updateConflict();
    lastCursor = editor && editor.cursor ? editor.cursor() : { line: 1, col: 1, selected: 0, cursors: 1 };
    renderCursor(lastCursor);
    renderProblems();
    renderEngineState();
    renderOutputMeta();
    renderOutputEmpty();
    renderDebugger();
    updateDebugControls();
  }

  function cacheDom() {
    D.workspaceName = byId("workspace-name");
    D.dialectSelect = byId("dialect-select");
    D.btnRun = byId("btn-run");
    D.btnDebug = byId("btn-debug");
    D.btnStop = byId("btn-stop");
    D.btnFormat = byId("btn-format");
    D.btnShare = byId("btn-share");
    D.btnToggleSide = byId("btn-toggle-side");
    D.btnTogglePanel = byId("btn-toggle-panel");
    D.btnMenu = byId("btn-menu");
    D.menuWrap = D.btnMenu ? D.btnMenu.parentNode : null;
    D.menuPop = byId("menu-pop");
    D.btnPalette = byId("btn-palette");
    D.langBtns = document.querySelectorAll(".langseg button[data-lang]");
    D.btnTheme = byId("btn-theme");
    D.btnShortcuts = byId("btn-shortcuts");
    D.metaDesc = byId("meta-desc");
    D.themeMeta = byId("theme-meta");

    D.storageWarning = byId("storage-warning");
    D.offlineNote = byId("offline-note");
    D.offlineNoteText = byId("offline-note-text");
    D.menuInstall = byId("menu-install-app");
    D.updateBanner = byId("update-banner");
    D.updateBannerText = byId("update-banner-text");
    D.btnReloadApp = byId("btn-reload-app");

    D.workspace = byId("workspace");
    D.side = byId("side");
    D.sideTabFiles = byId("sidetab-files");
    D.sideTabExamples = byId("sidetab-examples");
    D.sideFiles = byId("side-files");
    D.sideExamples = byId("side-examples");
    D.btnSideClose = byId("btn-side-close");
    D.btnRightClose = byId("btn-right-close");
    D.btnNewFile = byId("btn-new-file");
    D.btnOpenKrc = byId("btn-open-krc");
    D.fileList = byId("file-list");
    D.btnSaveKrc = byId("btn-save-krc");
    D.btnExportJson = byId("btn-export-json");
    D.btnImportJson = byId("btn-import-json");
    D.btnExportZip = byId("btn-export-zip");
    D.btnImportZip = byId("btn-import-zip");
    D.exampleList = byId("example-list");
    D.splitLeft = byId("split-left");
    D.splitRight = byId("split-right");
    D.tabstrip = byId("tabstrip");
    D.btnWrap = byId("btn-wrap");
    D.btnMinimap = byId("btn-minimap");
    D.btnFind = byId("btn-find");
    D.btnWordInfo = byId("btn-word-info");
    D.conflictBanner = byId("conflict-banner");
    D.conflictText = byId("conflict-text");
    D.btnUseHeader = byId("btn-use-header");
    D.debugbar = byId("debugbar");
    D.dbgContinue = byId("dbg-continue");
    D.dbgOver = byId("dbg-over");
    D.dbgInto = byId("dbg-into");
    D.dbgOut = byId("dbg-out");
    D.dbgRestart = byId("dbg-restart");
    D.dbgStop = byId("dbg-stop");
    D.dbgCounter = byId("dbg-counter");
    D.editor = byId("editor");
    D.minimap = byId("minimap");
    D.editorWrap = byId("editor-wrap");
    D.right = byId("right");
    D.panelTabs = document.querySelector(".panel-tabs");
    D.btnOutputCopy = byId("btn-output-copy");
    D.btnOutputClear = byId("btn-output-clear");
    D.outputMeta = byId("output-meta");
    D.outputWrap = byId("output-wrap");
    D.outputEmpty = byId("output-empty");
    D.output = byId("output");
    D.outputTruncated = byId("output-truncated");
    D.stdin = byId("stdin");
    D.stdinHint = byId("stdin-hint");
    D.problemsEmpty = byId("problems-empty");
    D.problemsList = byId("problems-list");
    D.problemsCount = byId("problems-count");
    D.debuggerEmpty = byId("debugger-empty");
    D.debuggerContent = byId("debugger-content");
    D.debuggerStatus = byId("debugger-status");
    D.debuggerNote = byId("debugger-note");
    D.dbgLocals = byId("dbg-locals");
    D.dbgGlobals = byId("dbg-globals");
    D.dbgStack = byId("dbg-stack");
    D.drawerBackdrop = byId("drawer-backdrop");

    D.statusEngineWrap = byId("status-engine-wrap");
    D.statusEngine = byId("status-engine");
    D.statusDialect = byId("status-dialect");
    D.statusCursor = byId("status-cursor");
    D.statusSelection = byId("status-selection");
    D.statusDuration = byId("status-duration");
    D.statusTruncated = byId("status-truncated");
    D.statusOffline = byId("status-offline");
    D.mobileBar = byId("mobile-bar");
    D.mobBtns = document.querySelectorAll(".mob-btn[data-pane]");

    D.inputOpenKrc = byId("input-open-krc");
    D.inputOpenJson = byId("input-open-json");
    D.inputOpenZip = byId("input-open-zip");

    D.dialogPrompt = byId("dialog-prompt");
    D.promptForm = byId("prompt-form");
    D.promptTitle = byId("prompt-title");
    D.promptLabel = byId("prompt-label");
    D.promptInput = byId("prompt-input");
    D.promptHint = byId("prompt-hint");
    D.promptError = byId("prompt-error");
    D.promptCancel = byId("prompt-cancel");
    D.promptSubmit = byId("prompt-submit");
    D.dialogConfirm = byId("dialog-confirm");
    D.confirmTitle = byId("confirm-title");
    D.confirmMessage = byId("confirm-message");
    D.confirmCancel = byId("confirm-cancel");
    D.confirmOk = byId("confirm-ok");
    D.dialogNotice = byId("dialog-notice");
    D.noticeTitle = byId("notice-title");
    D.noticeMessage = byId("notice-message");
    D.noticeList = byId("notice-list");
    D.noticeClose = byId("notice-close");
    D.dialogWord = byId("dialog-word");
    D.wordHost = byId("word-host");
    D.wordEmpty = byId("word-empty");
    D.wordClose = byId("word-close");
    D.dialogShortcuts = byId("dialog-shortcuts");
    D.shortcutsFilter = byId("shortcuts-filter");
    D.shortcutsList = byId("shortcuts-list");
    D.dialogLicenses = byId("dialog-licenses");
    D.dialogShare = byId("dialog-share");
    D.shareLink = byId("share-link");
    D.shareMeta = byId("share-meta");
    D.shareWarn = byId("share-warn");
    D.shareCopy = byId("share-copy");
    D.dialogPalette = byId("dialog-palette");
    D.paletteInput = byId("palette-input");
    D.paletteList = byId("palette-list");
    D.paletteEmpty = byId("palette-empty");
    D.pgDialogs = document.querySelectorAll("dialog.pg-dialog");
    D.closeDialogBtns = document.querySelectorAll("[data-close-dialog]");
    D.skipLinks = document.querySelectorAll("a.skip");
    D.liveRegion = byId("live-region");
  }

  function bindEvents() {
    Array.prototype.forEach.call(D.langBtns, function (btn) {
      btn.addEventListener("click", function () {
        applyLanguage(btn.getAttribute("data-lang"), true);
      });
    });
    D.btnTheme.addEventListener("click", function () {
      applyTheme(theme === "dark" ? "light" : "dark", true);
    });

    D.workspaceName.addEventListener("input", function () {
      state.name = D.workspaceName.value;
      scheduleSave();
    });
    D.workspaceName.addEventListener("blur", function () {
      var clean = String(D.workspaceName.value || "").trim().slice(0, WS.LIMITS.MAX_WORKSPACE_NAME) || "Playground";
      state.name = clean;
      D.workspaceName.value = clean;
      scheduleSave();
    });
    D.dialectSelect.addEventListener("change", handleDialectChange);
    D.btnRun.addEventListener("click", runActive);
    if (D.btnDebug) D.btnDebug.addEventListener("click", startDebug);
    D.btnStop.addEventListener("click", stopExecution);
    D.btnFormat.addEventListener("click", formatActive);
    if (D.dbgContinue) D.dbgContinue.addEventListener("click", debugContinue);
    if (D.dbgOver) D.dbgOver.addEventListener("click", debugStepOver);
    if (D.dbgInto) D.dbgInto.addEventListener("click", debugStepInto);
    if (D.dbgOut) D.dbgOut.addEventListener("click", debugStepOut);
    if (D.dbgRestart) D.dbgRestart.addEventListener("click", debugRestart);
    if (D.dbgStop) D.dbgStop.addEventListener("click", stopExecution);
    D.btnShare.addEventListener("click", openShareDialog);
    D.btnPalette.addEventListener("click", openPalette);
    D.btnToggleSide.addEventListener("click", toggleSidebar);
    D.btnTogglePanel.addEventListener("click", togglePanel);

    D.btnUseHeader.addEventListener("click", function () {
      var resolved = Editor.resolveMode(DATA, editor.getCode(), state.dialect);
      var header = resolved.header;
      if (header && DATA.dialects && DATA.dialects[header]) {
        D.dialectSelect.value = header;
        handleDialectChange();
      }
      D.dialectSelect.focus();
    });

    if (D.btnSideClose) D.btnSideClose.addEventListener("click", closeDrawers);
    if (D.btnRightClose) D.btnRightClose.addEventListener("click", closeDrawers);
    if (D.drawerBackdrop) D.drawerBackdrop.addEventListener("click", closeDrawers);

    Array.prototype.forEach.call(document.querySelectorAll("[data-side-tab]"), function (btn) {
      btn.addEventListener("click", function () {
        setSideTab(btn.getAttribute("data-side-tab"), false);
      });
    });
    bindRovingTablist(document.querySelector(".side-tabs"), ".side-tab", function (tab) {
      setSideTab(tab.getAttribute("data-side-tab"), true);
    });

    Array.prototype.forEach.call(document.querySelectorAll(".ptab[data-panel]"), function (tab) {
      tab.addEventListener("click", function () {
        panelTouched = true;
        setActivePanel(tab.getAttribute("data-panel"));
      });
    });
    bindRovingTablist(D.panelTabs, ".ptab[data-panel]", function (tab) {
      panelTouched = true;
      setActivePanel(tab.getAttribute("data-panel"), { focusTab: true });
    });

    bindRovingTablist(D.tabstrip, ".tab", function (tab, nextIndex) {
      activateOpenTab(nextIndex, true);
    });

    Array.prototype.forEach.call(D.mobBtns, function (btn) {
      btn.addEventListener("click", function () {
        var pane = btn.getAttribute("data-pane");
        if (PANELS.indexOf(pane) !== -1) panelTouched = true;
        setMobilePane(pane);
      });
    });

    D.btnWrap.addEventListener("click", toggleWrapSetting);
    D.btnMinimap.addEventListener("click", toggleMinimapSetting);
    D.btnFind.addEventListener("click", function () {
      if (editor) editor.openSearch();
    });
    D.btnWordInfo.addEventListener("click", openWordInfo);
    D.btnShortcuts.addEventListener("click", openShortcuts);

    D.btnMenu.addEventListener("click", function (evt) {
      evt.stopPropagation();
      if (menuOpen) closeMenu(true);
      else openMenu();
    });
    D.menuPop.addEventListener("keydown", handleMenuKeydown);
    document.addEventListener("click", function (evt) {
      if (menuOpen && D.menuWrap && !D.menuWrap.contains(evt.target)) closeMenu(false);
    });
    document.addEventListener("click", function (evt) {
      if (!evt.target || !evt.target.closest) return;
      var trigger = evt.target.closest("[data-action]");
      if (!trigger) return;
      if (trigger.disabled || trigger.getAttribute("disabled") !== null) return;
      evt.preventDefault();
      handleAction(trigger.getAttribute("data-action"));
    });

    D.btnNewFile.addEventListener("click", newFile);
    D.btnOpenKrc.addEventListener("click", function () { D.inputOpenKrc.click(); });
    D.btnSaveKrc.addEventListener("click", saveActiveKrc);
    D.btnExportJson.addEventListener("click", exportProjectJson);
    D.btnImportJson.addEventListener("click", function () { D.inputOpenJson.click(); });
    D.btnExportZip.addEventListener("click", exportProjectZip);
    D.btnImportZip.addEventListener("click", function () { D.inputOpenZip.click(); });

    D.inputOpenKrc.addEventListener("change", function () {
      var file = D.inputOpenKrc.files && D.inputOpenKrc.files[0];
      D.inputOpenKrc.value = "";
      if (file) handleOpenKrcFile(file);
    });
    D.inputOpenJson.addEventListener("change", function () {
      var file = D.inputOpenJson.files && D.inputOpenJson.files[0];
      D.inputOpenJson.value = "";
      if (file) handleImportJsonFile(file);
    });
    D.inputOpenZip.addEventListener("change", function () {
      var file = D.inputOpenZip.files && D.inputOpenZip.files[0];
      D.inputOpenZip.value = "";
      if (file) handleImportZipFile(file);
    });

    setupSplitter(D.splitLeft, "left");
    setupSplitter(D.splitRight, "right");

    Array.prototype.forEach.call(D.closeDialogBtns, function (btn) {
      btn.addEventListener("click", function () {
        var dialog = byId(btn.getAttribute("data-close-dialog"));
        if (dialog) dialog.close();
      });
    });
    Array.prototype.forEach.call(D.pgDialogs, function (dialog) {
      dialog.addEventListener("click", function (evt) {
        if (evt.target === dialog) dialog.close("cancel");
      });
    });
    D.dialogPrompt.addEventListener("close", function () {
      if (activePrompt) resolvePrompt(null);
    });
    D.dialogConfirm.addEventListener("close", function () {
      if (activeConfirm) resolveConfirm(false);
    });
    if (D.wordClose) D.wordClose.addEventListener("click", function () { D.dialogWord.close(); });
    if (D.shareCopy) D.shareCopy.addEventListener("click", copyCurrentShareLink);
    if (D.paletteInput) {
      D.paletteInput.addEventListener("input", function () {
        paletteIndex = 0;
        renderPalette(D.paletteInput.value);
      });
      D.paletteInput.addEventListener("keydown", handlePaletteKeydown);
    }

    D.promptForm.addEventListener("submit", function (evt) {
      evt.preventDefault();
      var pending = activePrompt;
      if (!pending) return;
      var value = D.promptInput.value;
      if (pending.validate) {
        var error = pending.validate(value);
        if (error) {
          D.promptError.textContent = error;
          D.promptError.hidden = false;
          D.promptInput.focus();
          return;
        }
      }
      D.promptError.hidden = true;
      activePrompt = null;
      D.dialogPrompt.close("ok");
      pending.resolve(value);
    });
    D.promptCancel.addEventListener("click", function () {
      var pending = activePrompt;
      activePrompt = null;
      D.dialogPrompt.close("cancel");
      if (pending) pending.resolve(null);
    });
    D.confirmCancel.addEventListener("click", function () {
      var pending = activeConfirm;
      activeConfirm = null;
      D.dialogConfirm.close("cancel");
      if (pending) pending.resolve(false);
    });
    D.confirmOk.addEventListener("click", function () {
      var pending = activeConfirm;
      activeConfirm = null;
      D.dialogConfirm.close("ok");
      if (pending) pending.resolve(true);
    });
    D.noticeClose.addEventListener("click", function () {
      D.dialogNotice.close();
    });

    D.shortcutsFilter.addEventListener("input", function () {
      renderShortcuts(D.shortcutsFilter.value);
    });

    D.stdin.addEventListener("input", function () {
      var value = D.stdin.value;
      if (WS.byteLength(value) > WS.LIMITS.MAX_STDIN_BYTES) {
        D.stdin.value = state.stdin;
        announce(tr().stdinTooLarge);
        return;
      }
      state.stdin = value;
      debugAbortForChange();
      scheduleSave();
    });
    D.stdin.addEventListener("keydown", function (evt) {
      if (evt.key !== "Tab" || evt.shiftKey || evt.ctrlKey || evt.metaKey || evt.altKey) return;
      evt.preventDefault();
      var area = D.stdin;
      var start = area.selectionStart || 0;
      var end = area.selectionEnd || 0;
      var next = area.value.slice(0, start) + "\t" + area.value.slice(end);
      if (WS.byteLength(next) > WS.LIMITS.MAX_STDIN_BYTES) {
        announce(tr().stdinTooLarge);
        return;
      }
      area.value = next;
      area.selectionStart = area.selectionEnd = start + 1;
      state.stdin = next;
      debugAbortForChange();
      scheduleSave();
    });

    D.btnOutputCopy.addEventListener("click", function () {
      var text = D.output ? D.output.textContent : "";
      if (!text) {
        announce(tr().copyEmpty);
        return;
      }
      copyText(text).then(function () {
        announce(tr().copyOk);
      }, function () {
        announce(tr().copyFailed);
      });
    });
    D.btnOutputClear.addEventListener("click", function () {
      if (engine.state === "debugging" ||
          !!(currentRun && currentRun.kind === "debug") ||
          !!(queuedRun && queuedRun.kind === "debug")) {
        stopExecution();
        return;
      }
      resetRunState();
      if (debug) dropDebugView();
      announce(tr().outputClearedAnnounce);
    });

    window.addEventListener("resize", function () {
      if (layoutMode() !== "tablet") {
        if (drawerSideOpen || drawerRightOpen) {
          drawerSideOpen = false;
          drawerRightOpen = false;
        }
      }
      applyLayout();
    });
    window.addEventListener("online", updateOffline);
    window.addEventListener("offline", updateOffline);
    window.addEventListener("hashchange", handleInitialShare);
    window.addEventListener("pagehide", flushSave);
    document.addEventListener("visibilitychange", function () {
      if (document.visibilityState === "hidden") flushSave();
    });
    document.addEventListener("keydown", handleDocumentKeydown, true);
    if (D.btnReloadApp) {
      D.btnReloadApp.addEventListener("click", reloadForUpdate);
    }
    window.addEventListener("beforeinstallprompt", function (evt) {
      evt.preventDefault();
      pwa.deferredInstall = evt;
      renderInstallEntry();
    });
    window.addEventListener("appinstalled", function () {
      pwa.deferredInstall = null;
      renderInstallEntry();
      announce(tr().installedAnnounce);
    });
    Array.prototype.forEach.call(D.skipLinks, function (link) {
      link.addEventListener("click", function (evt) {
        var href = link.getAttribute("href") || "";
        if (href === "#editor" || href === "#ptab-output") {
          evt.preventDefault();
          if (href === "#ptab-output") {
            panelTouched = true;
            setActivePanel("output");
            if (D.output && D.output.textContent.length > 0) {
              D.output.focus();
            } else {
              var tab = byId("ptab-output");
              if (tab) tab.focus();
            }
          } else if (editor) {
            editor.focus();
          }
        }
      });
    });
  }

  function scheduleAutoBoot() {
    window.requestAnimationFrame(function () {
      window.requestAnimationFrame(function () {
        if (!engine.worker && !engine.booted && engine.state === "loading") bootWorker();
      });
    });
  }

  function init() {
    document.documentElement.classList.add("js");
    var html = document.documentElement;
    theme = html.getAttribute("data-theme") === "dark" ? "dark" : "light";
    lang = html.getAttribute("lang") === "id" ? "id" : "en";

    cacheDom();
    state = loadInitialState();
    panelTouched = state.layout.activePanel !== "output";
    firstRun = true;

    bindEvents();
    renderExamples();

    var initialFile = activeFile();
    if (Editor && typeof Editor.create === "function") {
      editor = Editor.create({
        host: D.editor,
        minimapHost: D.minimap,
        data: DATA,
        code: initialFile ? initialFile.code : "",
        picker: state.dialect,
        theme: theme,
        lang: lang,
        wrap: !!state.settings.wrap,
        minimap: state.settings.minimap !== false,
        editorLabel: tr().editorLabel,
        getLang: function () { return lang; },
        onChange: onEditorChange,
        onCursor: onCursorChange,
        onBreakpointsChange: handleBreakpointToggle
      });
      if (editor && editor.setPicker) editor.setPicker(state.dialect);
    }

    applyTheme(theme, false);
    syncFromState();
    applyLanguage(lang, false);
    resetRunState();
    handleInitialShare();
    updateOffline();
    if (storageFailed && D.storageWarning) D.storageWarning.hidden = false;
    if (D.btnRun) D.btnRun.setAttribute("title", format(tr().runTitle, { mod: modLabel() }));
    renderShortcuts("");
    setupServiceWorker();
    scheduleAutoBoot();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
