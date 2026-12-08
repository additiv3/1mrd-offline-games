/* 1 Milliarden Offline Games – Service Worker: offline spielbar, online immer die neueste Version.
   Vorlage: das Plugin "mrd-pwa" in vite.config.ts setzt Cache-Name und Vorab-Liste ein und schreibt dist/sw.js. */
const CACHE = 'mrd-offline-games-211d55a';
const PRECACHE = ["./","./index.html","./manifest.webmanifest","./icons/icon-180.png","./icons/icon-192.png","./icons/icon-512-maskable.png","./icons/icon-512.png","./assets/index-D3F5ANuz.js","./assets/BackupSheet-jULwlMAj.js","./assets/BonusSheet-fXHdg4Px.js","./assets/ChallengesSheet-DGiC7Eko.js","./assets/PlayingCard-DM-ffpHc.js","./assets/ShopSheet-BOGcPWjW.js","./assets/StatsSheet-LIdhTj55.js","./assets/backend-C7MlN-I6.js","./assets/ballLooks-DEw97Tl-.js","./assets/canvasGame-BXOl5J8L.js","./assets/canvasMenu-FN3EhjM2.js","./assets/cosmetics-B59z6Phw.js","./assets/firebaseBackend-VWrUihEm.js","./assets/fitWorld-kOZbmpb_.js","./assets/game-1i55adPR.js","./assets/game-3W_mzIuR.js","./assets/game-3n32_3Eg.js","./assets/game-5Bm7JjHO.js","./assets/game-6DVGHRcD.js","./assets/game-6HvZMXIz.js","./assets/game-B-2FxgO-.js","./assets/game-B-TzFjEI.js","./assets/game-B-sULQDw.js","./assets/game-B0fEN2Mp.js","./assets/game-B1q_u4G1.js","./assets/game-B5XNYw_R.js","./assets/game-B6Gnfp8a.js","./assets/game-B6d-L07q.js","./assets/game-B7K2PgqR.js","./assets/game-BBSdckZE.js","./assets/game-BDTxwzbA.js","./assets/game-BEsTPwCl.js","./assets/game-BF_--5sR.js","./assets/game-BGLRJZpy.js","./assets/game-BIxL39FG.js","./assets/game-BMdreG0U.js","./assets/game-BP-0-QQW.js","./assets/game-BPUZh_QT.js","./assets/game-BREA4v0s.js","./assets/game-BSX2jqjG.js","./assets/game-BUzpCLsR.js","./assets/game-BVYJj0aa.js","./assets/game-BWIHmpvu.js","./assets/game-BWcgJYlj.js","./assets/game-BWsgGASj.js","./assets/game-BX8lXxPe.js","./assets/game-BXeVu7j6.js","./assets/game-BXxkH5vf.js","./assets/game-BZFWvE_U.js","./assets/game-BbDz2NDo.js","./assets/game-Bes5qDSp.js","./assets/game-Bhl8brBa.js","./assets/game-BiexAJe6.js","./assets/game-BlcRiX_Y.js","./assets/game-Bn9g_IaM.js","./assets/game-BoPyHYIg.js","./assets/game-BpQdnUvV.js","./assets/game-BpUPs32Q.js","./assets/game-BqXCdqSs.js","./assets/game-BsZHMP6D.js","./assets/game-BtefRmK3.js","./assets/game-BuQEgpb8.js","./assets/game-Bw_4TY_j.js","./assets/game-Bz8VVlmx.js","./assets/game-C-XXBRm9.js","./assets/game-C-ith4wM.js","./assets/game-C1IjjCtA.js","./assets/game-C4BWsocP.js","./assets/game-C5NvUOeC.js","./assets/game-C80Iz114.js","./assets/game-C8Zm_iVX.js","./assets/game-CBTca_N7.js","./assets/game-CBdG1Q-j.js","./assets/game-CEaegVed.js","./assets/game-CLKrX_YA.js","./assets/game-CQCo_PU9.js","./assets/game-CTY1DR1h.js","./assets/game-CUFc_WVH.js","./assets/game-CW9Nj0Ce.js","./assets/game-CWjS_NzX.js","./assets/game-CYJoZGN0.js","./assets/game-CYP_L4Xz.js","./assets/game-CdKlJLgr.js","./assets/game-CeDNNEX4.js","./assets/game-Cfp49GyB.js","./assets/game-CgqBv_XV.js","./assets/game-CgzJvmrM.js","./assets/game-CjCXndIp.js","./assets/game-CoEckSUR.js","./assets/game-Crmp5SV_.js","./assets/game-CsrkKHB2.js","./assets/game-CtMgkaAj.js","./assets/game-CxQr64cv.js","./assets/game-D-kopnEL.js","./assets/game-D0OIynX5.js","./assets/game-D0j__OLT.js","./assets/game-D2YPkz-r.js","./assets/game-D4BC80Yh.js","./assets/game-D6SwuX30.js","./assets/game-D744XWPg.js","./assets/game-D7mYUJ0Q.js","./assets/game-D9ZdQo84.js","./assets/game-DAkgqgBO.js","./assets/game-DDIiETrV.js","./assets/game-DDfta0R_.js","./assets/game-DE5cIRpW.js","./assets/game-DEGr9GFS.js","./assets/game-DHQMEjJP.js","./assets/game-DHwPWigu.js","./assets/game-DJ4Vx9tg.js","./assets/game-DMt20kpb.js","./assets/game-DMyZ3pra.js","./assets/game-DOxTJk6X.js","./assets/game-DQfxRFwz.js","./assets/game-DRqh4k1d.js","./assets/game-DUJQvgqI.js","./assets/game-DYqTZISn.js","./assets/game-D_mNqreR.js","./assets/game-DapfqRc9.js","./assets/game-DbJhj_g8.js","./assets/game-DerEYMqN.js","./assets/game-DfUx2aWm.js","./assets/game-DfrKUGnc.js","./assets/game-DhDKMk8U.js","./assets/game-DjD18Gwc.js","./assets/game-DjM6_iHr.js","./assets/game-DjgrI63x.js","./assets/game-Dk1iDBlQ.js","./assets/game-DmIwY9H_.js","./assets/game-DmkIvahO.js","./assets/game-DnzCWJUy.js","./assets/game-DpKkDZUQ.js","./assets/game-Dq8uqtgN.js","./assets/game-DqNXJwBB.js","./assets/game-DuGCxJiy.js","./assets/game-Dv18uLBH.js","./assets/game-DxABAp92.js","./assets/game-Dxe4KamH.js","./assets/game-GTh9FjZy.js","./assets/game-JOA0V47S.js","./assets/game-Jp4wpzME.js","./assets/game-KuWAkJVq.js","./assets/game-LLxC2hkh.js","./assets/game-OEQ8BMz7.js","./assets/game-QDw14yB4.js","./assets/game-Ri8pdxFt.js","./assets/game-SEbXer7u.js","./assets/game-SNfHuB6D.js","./assets/game-W20hfePY.js","./assets/game-YvRUXXAr.js","./assets/game-_5ENf5f-.js","./assets/game-_BpUAJ4Y.js","./assets/game-aEYhJRVq.js","./assets/game-bY6oukOx.js","./assets/game-bwr-jBpd.js","./assets/game-dE5Zw429.js","./assets/game-fik8TY9-.js","./assets/game-hmdaannM.js","./assets/game-l6Otryfn.js","./assets/game-lcyQHm_0.js","./assets/game-o8u2SMjW.js","./assets/game-qI1OlGTh.js","./assets/game-s8zR1hpp.js","./assets/game-sqOBibYR.js","./assets/game-tsRjmeO1.js","./assets/game-yujMm_nn.js","./assets/gameSkins-fV2j5iU0.js","./assets/guards-BRQZjza9.js","./assets/guides-CadHj2bM.js","./assets/hud-DEzVG6Zm.js","./assets/jsx-runtime-DLNB9Qsn.js","./assets/moveFeed-CqjhirHA.js","./assets/reactGame-nQYpAoQI.js","./assets/rng-CF0hxTOu.js","./assets/search-PBNH6H8g.js","./assets/soundSets-BbBkuu-T.js","./assets/spin-Cnqpf_xI.js","./assets/storage-FhXF3ulx.js","./assets/swapDuel-B9_GYR4y.js","./assets/turns-CFq-a1EM.js","./assets/ui-CsLMe9JX.js","./assets/useCoopGame-iriMEsME.js","./assets/useCountdown-48T6VYL6.js","./assets/useElementSize-0Ho7WBKh.js","./assets/useHints-C6cZiAct.js","./assets/useOnlineMatch-DQnYmWNw.js","./assets/game-DPoCpSei.css","./assets/game-PqoHXDw_.css","./assets/index-BTu9LXMe.css"];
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
