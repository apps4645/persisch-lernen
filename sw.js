// Service Worker der eigenständigen App: Sie startet damit auch ohne Netz.
// Vorlage; tools/app.mjs setzt VERSION, CORE und PACKS ein und schreibt das Ergebnis nach app/sw.js.
//
// - CORE (Seite, Wortlisten, Schriften, Ton-Verzeichnis) wird beim Installieren vollständig gespeichert.
// - Ton-Pakete sind zusammen rund 170 MB groß. Gespeichert wird ein Paket erst, wenn es das erste Mal gebraucht wird;
//   danach kommt es vom Gerät. Ändert sich ein Paket (neue Aufnahme), wird nur dieses eine neu geladen.
//   Die Einstellungen der App bieten an, den Ton einer Stimme oder aller Stimmen einmal ganz zu laden (src/js/offline.js).
// - Eine neue Fassung der App wird im Hintergrund geladen und gilt ab dem nächsten Start nach dem Schließen,
//   oder sofort, wenn in der App „Aktualisieren“ gedrückt wird (Nachricht 'skipWaiting').
const VERSION = "52170dde2b";
const CORE = ["index.html","app.982b0eb33c.js","manifest.webmanifest","audio/index.json","icons/icon-192.png","data/grammar.json","data/legacy.json","data/north.json","data/verbs.json","data/words.json","fonts/plus-jakarta-sans-latin-wght-normal.woff2","fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2","fonts/vazirmatn-arabic-wght-normal.woff2","fonts/vazirmatn-latin-wght-normal.woff2"];
const PACKS = {"audio/ganji-0.json":"ac54deb729bc","audio/ganji-1.json":"cb53d88bc9c6","audio/ganji-10.json":"599233b627f7","audio/ganji-11.json":"37161e229c8f","audio/ganji-12.json":"f9734c674ed9","audio/ganji-13.json":"f7bf01153723","audio/ganji-14.json":"55ed20bfde8f","audio/ganji-15.json":"c7c315d9efad","audio/ganji-16.json":"8c9bd8d0f97e","audio/ganji-17.json":"15d540c7c811","audio/ganji-18.json":"63b3c8eb5c5b","audio/ganji-19.json":"fc61d381704a","audio/ganji-2.json":"4396a7ba2349","audio/ganji-20.json":"ead740d2e461","audio/ganji-21.json":"031e406117bb","audio/ganji-22.json":"191d5a7341e2","audio/ganji-23.json":"62a8c8a672d3","audio/ganji-24.json":"6dba7d4769d2","audio/ganji-25.json":"68673ac9bdd8","audio/ganji-26.json":"f6f72420cc14","audio/ganji-27.json":"8987986e6f9e","audio/ganji-28.json":"c7ccd22174e0","audio/ganji-29.json":"4bf684f2ce6b","audio/ganji-3.json":"a0878f6410bb","audio/ganji-30.json":"4b6be8d5103a","audio/ganji-31.json":"0d802b695c20","audio/ganji-32.json":"a6b2f652b999","audio/ganji-33.json":"159918acb99d","audio/ganji-34.json":"6fd806d44e55","audio/ganji-35.json":"cc32bedba18a","audio/ganji-36.json":"5688841f900d","audio/ganji-37.json":"a7f60542d4d4","audio/ganji-38.json":"17e8f07f1f85","audio/ganji-39.json":"5a2672ee2cc2","audio/ganji-4.json":"8077d8ef89f1","audio/ganji-40.json":"e9a476e60701","audio/ganji-41.json":"800a05f2d756","audio/ganji-42.json":"68c6fe043422","audio/ganji-43.json":"65719c040f8d","audio/ganji-44.json":"328df2725f09","audio/ganji-45.json":"c0829a0f7b05","audio/ganji-46.json":"fd0f38409338","audio/ganji-47.json":"0db8847e3da0","audio/ganji-48.json":"518135459732","audio/ganji-49.json":"0b4b0c6a1b04","audio/ganji-5.json":"834e5558e0ad","audio/ganji-50.json":"b53396e5e1e2","audio/ganji-51.json":"7d13789b655e","audio/ganji-52.json":"3bfd470a5666","audio/ganji-53.json":"69a58de377e1","audio/ganji-54.json":"03ab32e07f54","audio/ganji-55.json":"945acbca1297","audio/ganji-56.json":"8161613db095","audio/ganji-57.json":"2a60c85d4c53","audio/ganji-58.json":"742728333367","audio/ganji-59.json":"cdf6ceff1f56","audio/ganji-6.json":"5ad51ce0dbff","audio/ganji-60.json":"0a4b9a702cc8","audio/ganji-61.json":"85c74d3390f0","audio/ganji-7.json":"6bdfd9b50f9e","audio/ganji-8.json":"536390b34f4b","audio/ganji-9.json":"02602c5c0c2e","audio/ganji_adabi-0.json":"467b144b0c92","audio/ganji_adabi-1.json":"cc45c1d6fad5","audio/ganji_adabi-10.json":"bdce9dad08fe","audio/ganji_adabi-11.json":"9c58749b6ac2","audio/ganji_adabi-12.json":"14f5bc1f6cfd","audio/ganji_adabi-13.json":"16743d2a97f1","audio/ganji_adabi-14.json":"bfdbb42f46b8","audio/ganji_adabi-15.json":"6a15a8d7c7da","audio/ganji_adabi-16.json":"8e6cf62844e9","audio/ganji_adabi-17.json":"3d31697837e9","audio/ganji_adabi-18.json":"03f48ecc0db4","audio/ganji_adabi-19.json":"75057bca065f","audio/ganji_adabi-2.json":"14ee166b1f24","audio/ganji_adabi-20.json":"7ddd86dd11ce","audio/ganji_adabi-21.json":"8fff594f6562","audio/ganji_adabi-22.json":"fe7e34fa0bfc","audio/ganji_adabi-23.json":"6100df531d67","audio/ganji_adabi-24.json":"f34bb97db2ac","audio/ganji_adabi-25.json":"e80b0175c3a1","audio/ganji_adabi-26.json":"0a05ee2d8978","audio/ganji_adabi-27.json":"b32e54722bc3","audio/ganji_adabi-28.json":"a08e280a09a9","audio/ganji_adabi-29.json":"937f5755f6d4","audio/ganji_adabi-3.json":"12a84ccba06b","audio/ganji_adabi-30.json":"be27c0af6aec","audio/ganji_adabi-31.json":"9b95815909dc","audio/ganji_adabi-32.json":"7cd19383a811","audio/ganji_adabi-33.json":"1be8f78a53d2","audio/ganji_adabi-34.json":"ebb5ca951970","audio/ganji_adabi-35.json":"8ab994d72ad3","audio/ganji_adabi-36.json":"ae1abb6dccfb","audio/ganji_adabi-37.json":"d9806b8930f2","audio/ganji_adabi-38.json":"762e08efaf3a","audio/ganji_adabi-39.json":"2dd1dd8f82e3","audio/ganji_adabi-4.json":"e379dbaf3e3a","audio/ganji_adabi-40.json":"396194e254ee","audio/ganji_adabi-41.json":"2689ead04507","audio/ganji_adabi-42.json":"b012b3b61282","audio/ganji_adabi-43.json":"98387bcda0c7","audio/ganji_adabi-44.json":"0425a306091f","audio/ganji_adabi-45.json":"4f2732c74951","audio/ganji_adabi-46.json":"6a4c8114e6be","audio/ganji_adabi-47.json":"15e34a51e732","audio/ganji_adabi-48.json":"0b4f62825f99","audio/ganji_adabi-49.json":"18d52fa7ff0e","audio/ganji_adabi-5.json":"ba9fbebbd47a","audio/ganji_adabi-50.json":"860fef7a10bf","audio/ganji_adabi-51.json":"8cca22c1c0f7","audio/ganji_adabi-52.json":"53b2b6605ae1","audio/ganji_adabi-53.json":"f48a1db3ccba","audio/ganji_adabi-54.json":"983b99e3d8bf","audio/ganji_adabi-55.json":"13e82e115604","audio/ganji_adabi-56.json":"8c11ebf96c79","audio/ganji_adabi-57.json":"37bd81fb80a4","audio/ganji_adabi-58.json":"4c98f86f6653","audio/ganji_adabi-59.json":"0c8a75b3737f","audio/ganji_adabi-6.json":"b08e6d449a6a","audio/ganji_adabi-60.json":"fecb929fb2c8","audio/ganji_adabi-61.json":"999bd1f38169","audio/ganji_adabi-7.json":"5f9e417a68a5","audio/ganji_adabi-8.json":"7b18a424b30d","audio/ganji_adabi-9.json":"dfd0ff0dfacc"};      // Pfad des Ton-Pakets → Prüfsumme seines Inhalts

const SHELL = 'persisch-app-' + VERSION;
const AUDIO = 'persisch-ton';
const BASE = new URL(self.registration.scope).pathname;
const isPack = path => Object.prototype.hasOwnProperty.call(PACKS, path);

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(SHELL);
    await cache.addAll(CORE.map(url => new Request(url, {cache: 'reload'})));
    // Kurz nach einer Veröffentlichung kann der Server noch die Seite der alten Fassung ausliefern. Mit ihr bliebe die App
    // beim Laden stehen, weil sie ein Programm verlangt, das es nicht mehr gibt. Dann lieber bei der laufenden Fassung
    // bleiben; der Browser versucht es beim nächsten Mal erneut.
    const script = CORE.find(url => /^app\.[0-9a-z]+\.js$/.test(url)), page = await cache.match('index.html');
    if (script && !(page && (await page.text()).includes(script))) {
      await caches.delete(SHELL);
      throw new Error('Seite und Programm gehören nicht zur selben Fassung');
    }
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const name of await caches.keys()) if (name.startsWith('persisch-app-') && name !== SHELL) await caches.delete(name);
    const audio = await caches.open(AUDIO);
    for (const request of await audio.keys()) {
      const url = new URL(request.url);
      const path = url.pathname.slice(BASE.length);
      if (!isPack(path) || PACKS[path] !== url.searchParams.get('v')) await audio.delete(request);      // veraltete Aufnahme
    }
    await self.clients.claim();
  })());
});

/** Ton-Paket: vom Gerät, sonst aus dem Netz und für das nächste Mal merken. */
async function pack(path, request) {
  const audio = await caches.open(AUDIO), key = path + '?v=' + PACKS[path];
  const saved = await audio.match(key);
  if (saved) return saved;
  const response = await fetch(request);
  if (response.ok) await audio.put(key, response.clone()).catch(() => {});      // voller Speicher darf das Abspielen nicht verhindern
  return response;
}

/** Alles andere: aus dem gespeicherten Kern, sonst aus dem Netz. Seitenaufrufe bekommen immer die App. */
async function core(request) {
  const shell = await caches.open(SHELL);
  const saved = request.mode === 'navigate' ? await shell.match('index.html') : await shell.match(request, {ignoreSearch: true});
  return saved || fetch(request);
}

self.addEventListener('message', event => { if (event.data === 'skipWaiting') self.skipWaiting(); });

self.addEventListener('fetch', event => {
  const request = event.request, url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin || !url.pathname.startsWith(BASE)) return;
  const path = url.pathname.slice(BASE.length);
  event.respondWith(isPack(path) ? pack(path, request) : core(request));
});
