"use strict";

const VERSION = "v2";
const SHELL_CACHE = "krc-shell-" + VERSION;
const RUNTIME_CACHE = "krc-runtime-pyodide-0.29.5";
const PYODIDE_VERSION = "0.29.5";
const PYODIDE_PREFIX = "https://cdn.jsdelivr.net/pyodide/v" + PYODIDE_VERSION + "/full/";
const SCOPE = self.registration.scope;
const SHELL_URL = new URL("./", SCOPE).href;
const INDEX_URL = new URL("./index.html", SCOPE).href;

const PRECACHE = [
  "./",
  "./index.html",
  "./playground.css",
  "./data.js",
  "./workspace.js",
  "./editor.js",
  "./playground.js",
  "./worker.js",
  "./manifest.webmanifest",
  "./vendor/codemirror.bundle.js",
  "./vendor/lz-string.js",
  "./vendor/fflate.js",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "../styles.css",
  "../fonts/Incung-Regular.ttf",
  "../img/favicon.ico",
  "../img/favicon.svg",
  "../img/apple-touch-icon.png",
  "../img/logo-horizontal-color.svg",
  "../img/logo-horizontal-dark.svg",
  "../img/logo-badge-color.svg",
  "../img/logo-badge-dark.svg"
];

const ENGINE_FILES = [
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

function precacheEngine(cache) {
  return fetch(new URL("./data.js", SCOPE).href, { cache: "reload" }).then(function (res) {
    if (!res || !res.ok) return null;
    return res.text();
  }).then(function (text) {
    if (!text) return null;
    const match = /"engine"\s*:\s*"([a-z0-9]+)"/.exec(text);
    if (!match) return null;
    const digest = match[1];
    const jobs = ENGINE_FILES.map(function (name) {
      const url = new URL("./engine/" + name + "?v=" + encodeURIComponent(digest), SCOPE).href;
      return fetch(new Request(url, { cache: "reload" })).then(function (response) {
        if (response && response.ok) return cache.put(url, response);
        return null;
      }).catch(function () { return null; });
    });
    return Promise.all(jobs);
  }).catch(function () { return null; });
}

self.addEventListener("install", function (event) {
  event.waitUntil((async function () {
    const cache = await caches.open(SHELL_CACHE);
    await cache.addAll(PRECACHE.map(function (url) {
      return new Request(url, { cache: "reload" });
    }));
    await precacheEngine(cache);
  })());
});

self.addEventListener("activate", function (event) {
  event.waitUntil((async function () {
    await self.clients.claim();
    const keys = await caches.keys();
    await Promise.all(keys.map(function (key) {
      if (key === SHELL_CACHE || key === RUNTIME_CACHE) return null;
      if (key.indexOf("krc-shell-") === 0 || key.indexOf("krc-runtime-") === 0) {
        return caches.delete(key);
      }
      return null;
    }));
  })());
});

self.addEventListener("message", function (event) {
  if (event.data && event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});

async function shellCache() {
  try {
    if (!(await caches.has(SHELL_CACHE))) return null;
    return await caches.open(SHELL_CACHE);
  } catch (err) {
    return null;
  }
}

async function putInShell(request, response) {
  try {
    if (!(await caches.has(SHELL_CACHE))) return;
    const cache = await caches.open(SHELL_CACHE);
    await cache.put(request, response);
  } catch (err) {}
}

async function networkFirstShell(request) {
  const cache = await shellCache();
  try {
    const response = await fetch(request);
    if (response && response.ok) putInShell(request, response.clone());
    return response;
  } catch (err) {
    const cached = cache && (await cache.match(request) ||
      await cache.match(SHELL_URL) ||
      await cache.match(INDEX_URL));
    if (cached) return cached;
    return new Response("Offline", {
      status: 503,
      headers: { "Content-Type": "text/plain; charset=utf-8" }
    });
  }
}

async function cacheFirstStatic(request, event) {
  const cache = await shellCache();
  const cached = cache ? await cache.match(request) : null;
  const refresh = fetch(request).then(function (response) {
    if (response && response.ok) putInShell(request, response.clone());
    return response;
  }).catch(function () { return null; });
  if (event && typeof event.waitUntil === "function") {
    event.waitUntil(refresh);
  }
  if (cached) return cached;
  const fresh = await refresh;
  if (fresh) return fresh;
  return new Response("", { status: 504 });
}

async function runtimeCacheFirst(request) {
  const cache = await caches.open(RUNTIME_CACHE);
  const cached = await cache.match(request);
  if (cached) return cached;
  try {
    const response = await fetch(request);
    if (response && response.ok && response.status === 200) {
      cache.put(request, response.clone()).catch(function () {});
    }
    return response;
  } catch (err) {
    const fallback = await cache.match(request);
    if (fallback) return fallback;
    return new Response("", { status: 504 });
  }
}

self.addEventListener("fetch", function (event) {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.href.indexOf(PYODIDE_PREFIX) === 0) {
    event.respondWith(runtimeCacheFirst(request));
    return;
  }
  if (url.origin !== self.location.origin) return;
  if (request.mode === "navigate") {
    event.respondWith(networkFirstShell(request));
    return;
  }
  event.respondWith(cacheFirstStatic(request, event));
});
