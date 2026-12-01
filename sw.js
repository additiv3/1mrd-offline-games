/* 1 Milliarden Offline Games – Service Worker: offline spielbar, online immer die neueste Version.
   Vorlage: das Plugin "mrd-pwa" in vite.config.ts setzt Cache-Name und Vorab-Liste ein und schreibt dist/sw.js. */
const CACHE = 'mrd-offline-games-1a9788f';
const PRECACHE = ["./","./index.html","./manifest.webmanifest","./icons/icon-180.png","./icons/icon-192.png","./icons/icon-512-maskable.png","./icons/icon-512.png","./assets/index-CCZYtad1.js","./assets/BackupSheet-C9WVvyOs.js","./assets/BonusSheet-DUU1BVyc.js","./assets/ChallengesSheet-gmyvcPYK.js","./assets/PlayingCard-DM-ffpHc.js","./assets/ShopSheet-BodsK5Vb.js","./assets/StatsSheet-57VFCOu9.js","./assets/backend-8excTQeY.js","./assets/ballLooks-DEw97Tl-.js","./assets/canvasGame-BXOl5J8L.js","./assets/canvasMenu-FN3EhjM2.js","./assets/cosmetics-B59z6Phw.js","./assets/firebaseBackend-B7XzVyIn.js","./assets/fitWorld-kOZbmpb_.js","./assets/game--eUBMVg6.js","./assets/game-00Gtk-Tb.js","./assets/game-0_RVJpZL.js","./assets/game-3b1cVn6p.js","./assets/game-5iZgz_9Y.js","./assets/game-7qC6jrHx.js","./assets/game-8bW7i5mL.js","./assets/game-AOKKdWY8.js","./assets/game-B-YKtVv5.js","./assets/game-B0XKhXH8.js","./assets/game-B0fwWdny.js","./assets/game-B3ZqiVXe.js","./assets/game-B3qZ59Z9.js","./assets/game-B5gwbswH.js","./assets/game-B61SVD_T.js","./assets/game-B71D3vcv.js","./assets/game-B8k1OVmN.js","./assets/game-B8ywMYUR.js","./assets/game-B9mTWfGN.js","./assets/game-BCKPM_dl.js","./assets/game-BCW8F7lN.js","./assets/game-BMuaOYEQ.js","./assets/game-BO3FtSB2.js","./assets/game-BQLw57Zx.js","./assets/game-BQPSCW7R.js","./assets/game-BRzbW9lk.js","./assets/game-BU7Do2j8.js","./assets/game-BWBx7KcA.js","./assets/game-BWsv-33G.js","./assets/game-BZdkHreg.js","./assets/game-B_kR9TpX.js","./assets/game-BaH5VP51.js","./assets/game-Bb5wYZ6o.js","./assets/game-BgeFBCnA.js","./assets/game-Bjy_V-x5.js","./assets/game-BmEXy4DD.js","./assets/game-BmodHM_K.js","./assets/game-BnUl-yVG.js","./assets/game-Bnn1Gt1B.js","./assets/game-Bq5Iq70S.js","./assets/game-Br8jB48H.js","./assets/game-BsCYlpS9.js","./assets/game-Bv9KgoIl.js","./assets/game-BwQxYfsk.js","./assets/game-BwUAC4-y.js","./assets/game-BwvrHjpz.js","./assets/game-BzZiAltn.js","./assets/game-C-Xqyt2j.js","./assets/game-C1eyXlTE.js","./assets/game-C2pa5tJK.js","./assets/game-C7fnfii8.js","./assets/game-C81zxtWH.js","./assets/game-C8nm04Y3.js","./assets/game-CBiN1oMh.js","./assets/game-CBw1Uv_-.js","./assets/game-CCVJBcVY.js","./assets/game-CGA8XMzn.js","./assets/game-CLOPh_NL.js","./assets/game-CNNbbQO1.js","./assets/game-CTaPzlvN.js","./assets/game-CVA6g6jp.js","./assets/game-CWjSuXmE.js","./assets/game-C_WoFW1z.js","./assets/game-Cb0XNq-x.js","./assets/game-CeIY_ExK.js","./assets/game-CevNuZxT.js","./assets/game-CfnKiWQm.js","./assets/game-CjRon1JO.js","./assets/game-Ck3DBQ60.js","./assets/game-Ckt8nJuk.js","./assets/game-CleQFtTS.js","./assets/game-CoKa_obK.js","./assets/game-CoQPfvfM.js","./assets/game-CpVbpDQi.js","./assets/game-CroS0Jql.js","./assets/game-CtNzXiDa.js","./assets/game-CvPYxaYx.js","./assets/game-D1DM-0wb.js","./assets/game-D31vlvQb.js","./assets/game-D49TaFDy.js","./assets/game-D4s7x-dn.js","./assets/game-D58YawuR.js","./assets/game-DAIYYPgQ.js","./assets/game-DBcowCw_.js","./assets/game-DEzDwWI3.js","./assets/game-DGrGCjLQ.js","./assets/game-DIsL3_VR.js","./assets/game-DLuP3bcm.js","./assets/game-DNrccDpl.js","./assets/game-DP4KhpKe.js","./assets/game-DPTnyC7j.js","./assets/game-DR4PS4Rn.js","./assets/game-DSIiC24T.js","./assets/game-DSO8ZaKG.js","./assets/game-DSPlUfpT.js","./assets/game-DT-CROum.js","./assets/game-DTVzfYgU.js","./assets/game-DXj-YPJz.js","./assets/game-Db-Na5YR.js","./assets/game-Dc7Iaw9s.js","./assets/game-DcExj9EN.js","./assets/game-DdeaUioE.js","./assets/game-DgEbdx_t.js","./assets/game-DgYA6PsG.js","./assets/game-DgiZiE7F.js","./assets/game-Dj1SB0WK.js","./assets/game-DmM1e8fY.js","./assets/game-Dn7OUNjx.js","./assets/game-Dq9rDtHu.js","./assets/game-DryA2KsN.js","./assets/game-DsN7dgsk.js","./assets/game-Dt_wrwBe.js","./assets/game-Du1rRKIK.js","./assets/game-DwO2DqPX.js","./assets/game-E3b0ny2G.js","./assets/game-Fds90mfw.js","./assets/game-Gh8FjxOg.js","./assets/game-GiHUvKvB.js","./assets/game-Hx0qnyUm.js","./assets/game-JE5K-xZi.js","./assets/game-M7Mt4_Ki.js","./assets/game-N-5ETZD5.js","./assets/game-P1q1enRB.js","./assets/game-PE2pSy8D.js","./assets/game-Uf9gGO69.js","./assets/game-YbMKAlvW.js","./assets/game-Z_xcz0Ja.js","./assets/game-Zuxh1tuL.js","./assets/game-ddmFXyPZ.js","./assets/game-dtOuZxcU.js","./assets/game-fs5vRTt3.js","./assets/game-gS_lV69k.js","./assets/game-mBcs4Via.js","./assets/game-mhrK_6oO.js","./assets/game-r4slTP6x.js","./assets/game-rkEaE4NI.js","./assets/game-s6ibE7s9.js","./assets/game-ujovDylO.js","./assets/game-w5EIcW2B.js","./assets/game-xMb_lGb3.js","./assets/game-xXm_1ZuK.js","./assets/gameSkins-fV2j5iU0.js","./assets/guards-BRQZjza9.js","./assets/guides-C7gwNV54.js","./assets/hud-DEzVG6Zm.js","./assets/jsx-runtime-DLNB9Qsn.js","./assets/moveFeed-CROvkr2u.js","./assets/reactGame-ChCpSHY_.js","./assets/rng-CF0hxTOu.js","./assets/search-PBNH6H8g.js","./assets/soundSets-BbBkuu-T.js","./assets/spin-Cnqpf_xI.js","./assets/storage-FhXF3ulx.js","./assets/swapDuel-B9_GYR4y.js","./assets/turns-oP9HXO6J.js","./assets/ui-CsLMe9JX.js","./assets/useCoopGame-CJNzEbV6.js","./assets/useCountdown-48T6VYL6.js","./assets/useElementSize-0Ho7WBKh.js","./assets/useHints-C6cZiAct.js","./assets/useOnlineMatch-CdYBrtHU.js","./assets/game-DPoCpSei.css","./assets/game-PqoHXDw_.css","./assets/index-6JIOe_wE.css"];
const PREFIX = 'mrd-offline-games-';   // additiv3.github.io teilt sich den Cache mit anderen Apps → nur eigene löschen

/* Vorab laden in kleinen Päckchen (über 250 Dateien auf einmal überfordern schwaches Netz); was scheitert, wird einmal
   wiederholt. Fehlt danach noch etwas, holt cacheFirst() es beim ersten Öffnen des Spiels nach. */
function precache(cache, urls) {
  const failed = [];
  const one = (u) => cache.add(new Request(u, { cache: 'reload' })).catch(() => { failed.push(u); });
  let chain = Promise.resolve();
  for (let i = 0; i < urls.length; i += 12) {
    const part = urls.slice(i, i + 12);
    chain = chain.then(() => Promise.all(part.map(one)));
  }
  return chain.then(() => failed);
}

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE)
    .then((c) => precache(c, PRECACHE).then((failed) => (failed.length ? precache(c, failed) : failed)))
    .then(() => self.skipWaiting()));
});

/* Alte Vorräte NICHT sofort löschen: Eine noch offene Seite der alten Version lädt ihre Spiele (Dateien mit altem Hash)
   sonst ins Leere – „Spiel konnte nicht geladen werden“. Aufgeräumt wird beim nächsten Seitenaufruf (siehe fetch). */
self.addEventListener('activate', (e) => {
  e.waitUntil(self.clients.claim());
});

function dropOldCaches() {
  // Wird gerade eine neuere Version eingerichtet, gehört ein „fremder“ Vorrat ihr – dann nichts anfassen.
  if (self.registration.installing || self.registration.waiting) return Promise.resolve();
  return caches.keys()
    .then((ks) => Promise.all(ks.filter((k) => k.startsWith(PREFIX) && k !== CACHE).map((k) => caches.delete(k))))
    .catch(() => {});
}

/* Netz zuerst (höchstens 4 s warten, dann Speicher): eine neue Version ist sofort da,
   im Funkloch startet die App trotzdem aus dem Speicher.
   Aus dem Speicher zählt zuerst der Vorrat DIESER Version (sonst käme eine alte Startseite, deren Dateien gleich gelöscht
   werden); nur wenn dort nichts liegt, irgendein älterer – dann bleibt der alte Vorrat aber stehen (`keep`). */
function networkFirst(req, isPage) {
  return new Promise((resolve) => {
    let done = false;
    const finish = (res, keep) => {
      if (done) return;
      done = true;
      if (isPage && !keep) dropOldCaches();
      resolve(res);
    };
    const fromCache = () => caches.open(CACHE)
      .then((c) => c.match(req, { ignoreSearch: true }).then((hit) => hit || c.match('./index.html')))
      .then((own) => (own ? { res: own, keep: false } : caches.match(req, { ignoreSearch: true })
        .then((hit) => hit || caches.match('./index.html'))
        .then((old) => ({ res: old, keep: true }))));
    const timer = setTimeout(() => {
      fromCache().then((hit) => { if (hit.res) finish(hit.res, hit.keep); });
    }, 4000);
    // Neue Anfrage nur aus der URL: Seitenaufrufe (mode 'navigate') lassen sich in älterem Safari nicht mit Optionen kopieren
    fetch(new Request(req.url, { cache: 'no-cache', credentials: 'same-origin' })).then((res) => {
      clearTimeout(timer);
      if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {}); }
      finish(res, !(res && res.ok));
    }).catch(() => {
      clearTimeout(timer);
      fromCache().then((hit) => finish(hit.res || Response.error(), hit.keep));
    });
  });
}

/* Dateien unter assets/ tragen einen Hash im Namen und ändern sich nie → erst im Speicher nachsehen (sofort da,
   spart Datenvolumen und Wartezeit), nur bei Fehlen aus dem Netz holen und merken. */
function cacheFirst(req) {
  return caches.match(req).then((hit) => hit || fetch(req).then((res) => {
    if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {}); }
    return res;
  }));
}

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;            // Firebase & Co.: nie aus dem Cache
  if (url.pathname.endsWith('/version.json')) return;         // Update-Prüfung: immer frisch aus dem Netz
  if (url.pathname.includes('/assets/')) { e.respondWith(cacheFirst(req)); return; }
  // Seitenaufruf = die App startet frisch mit der neuen Version → danach dürfen alte Vorräte weg (siehe networkFirst).
  e.respondWith(networkFirst(req, req.mode === 'navigate'));
});
