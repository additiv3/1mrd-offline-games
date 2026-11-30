/* 1 Milliarden Offline Games – Service Worker: offline spielbar, online immer die neueste Version.
   Vorlage: das Plugin "mrd-pwa" in vite.config.ts setzt Cache-Name und Vorab-Liste ein und schreibt dist/sw.js. */
const CACHE = 'mrd-offline-games-c42faea';
const PRECACHE = ["./","./index.html","./manifest.webmanifest","./icons/icon-180.png","./icons/icon-192.png","./icons/icon-512-maskable.png","./icons/icon-512.png","./assets/index-BIbYubOU.js","./assets/BackupSheet-Cc2G_cYI.js","./assets/BonusSheet-DzCNFPOw.js","./assets/ChallengesSheet-dAG7WXFR.js","./assets/PlayingCard-DM-ffpHc.js","./assets/ShopSheet-Dfk0JdQr.js","./assets/StatsSheet-3oHdLs-r.js","./assets/backend-BGMUQD9S.js","./assets/ballLooks-DEw97Tl-.js","./assets/canvasGame-BXOl5J8L.js","./assets/canvasMenu-FN3EhjM2.js","./assets/cosmetics-B59z6Phw.js","./assets/firebaseBackend-CB3YRec7.js","./assets/fitWorld-kOZbmpb_.js","./assets/game--sEcRNzG.js","./assets/game-0uQGzNyl.js","./assets/game-1CF-OeMJ.js","./assets/game-2xy6V_WM.js","./assets/game-3zLN8MlI.js","./assets/game-53U4KLol.js","./assets/game-B2vZhWZo.js","./assets/game-B3faZXqz.js","./assets/game-B6fcSrPS.js","./assets/game-B9NByRdh.js","./assets/game-BAt6iY45.js","./assets/game-BBLPXnO6.js","./assets/game-BBz8Zqp0.js","./assets/game-BDQqiyTs.js","./assets/game-BE_zLaoW.js","./assets/game-BF4xc1lQ.js","./assets/game-BF8wlZwP.js","./assets/game-BFRAE5a8.js","./assets/game-BFX89_SF.js","./assets/game-BFt9TGdl.js","./assets/game-BHjxxBnd.js","./assets/game-BMkDOgx4.js","./assets/game-BNEGu-If.js","./assets/game-BPAV4As9.js","./assets/game-BQairwyV.js","./assets/game-BRjx1_mT.js","./assets/game-BWc4Vl-2.js","./assets/game-BYi1A0ly.js","./assets/game-BZfZtc0F.js","./assets/game-BcvhF_s-.js","./assets/game-BfLJmQSF.js","./assets/game-BhrMvpVi.js","./assets/game-BjCiZfpj.js","./assets/game-Bla1xj0m.js","./assets/game-Blo_tqOj.js","./assets/game-BonuLNlF.js","./assets/game-BqHr3NC3.js","./assets/game-BqqP0uFX.js","./assets/game-BskUPsId.js","./assets/game-BuBgZ0R3.js","./assets/game-BuKSX0k2.js","./assets/game-BuRiuG_n.js","./assets/game-BxK9TZw3.js","./assets/game-BxW0rM0x.js","./assets/game-ByxUhzna.js","./assets/game-Bzshvc52.js","./assets/game-C-7gDY-0.js","./assets/game-C1baVa1t.js","./assets/game-C278qjDw.js","./assets/game-C2VayJln.js","./assets/game-C5VqLg7M.js","./assets/game-CFOmXfIw.js","./assets/game-CH_Wc-7B.js","./assets/game-CLS915Uf.js","./assets/game-CP9cYcaQ.js","./assets/game-CQIN8sXn.js","./assets/game-CRDs3_uF.js","./assets/game-CRc0Ilzi.js","./assets/game-CSalwpx1.js","./assets/game-CUvMwHmo.js","./assets/game-CcTgxxXK.js","./assets/game-Cf1S2tQ8.js","./assets/game-CgFr-F9v.js","./assets/game-CginsZ1N.js","./assets/game-Ch3GK_pC.js","./assets/game-ChVT3uZN.js","./assets/game-Cl_egOTw.js","./assets/game-CmQw_zTL.js","./assets/game-CmwuDLNs.js","./assets/game-CnuunNmk.js","./assets/game-CoRjGCPL.js","./assets/game-Cs18iI5q.js","./assets/game-Csvk9XPn.js","./assets/game-CswdH8dQ.js","./assets/game-Ct2-IQWT.js","./assets/game-Ct4RdLYX.js","./assets/game-CxbhtMjA.js","./assets/game-CywlpPUQ.js","./assets/game-CzjSxdyk.js","./assets/game-D2GnR9cH.js","./assets/game-D5h8TmKq.js","./assets/game-D7SFx_-h.js","./assets/game-D7sysjSI.js","./assets/game-D83oXCOv.js","./assets/game-D8S9a5Qd.js","./assets/game-DAyCa1yl.js","./assets/game-DD53hJkc.js","./assets/game-DFjcsHhh.js","./assets/game-DKqvFAMd.js","./assets/game-DMEYxFyU.js","./assets/game-DOOKGgdH.js","./assets/game-DQI9GAXS.js","./assets/game-DS-7DoKK.js","./assets/game-DSIuUOzZ.js","./assets/game-DSt_5qnq.js","./assets/game-DUIHGiyW.js","./assets/game-DXDQmWYu.js","./assets/game-DYvHahuN.js","./assets/game-DZkLe8IB.js","./assets/game-DcJ4kV6e.js","./assets/game-Dd4j77qT.js","./assets/game-DdQUR7G5.js","./assets/game-Ddcmde32.js","./assets/game-DffX2r-D.js","./assets/game-Dgk4_RBr.js","./assets/game-DhSbQmuM.js","./assets/game-DiYTxZ93.js","./assets/game-Dm3mlnbo.js","./assets/game-Dmulvi_b.js","./assets/game-Do5tKm90.js","./assets/game-DoK_elUM.js","./assets/game-DpHFdWHz.js","./assets/game-Dsz5M8_y.js","./assets/game-DthgeHtc.js","./assets/game-Du1A6CTO.js","./assets/game-DuEJtNdK.js","./assets/game-DuX0dx--.js","./assets/game-DvxbHk5r.js","./assets/game-Dy-sYsRQ.js","./assets/game-EPHF2-68.js","./assets/game-Emr4sP9C.js","./assets/game-ErTec_fd.js","./assets/game-FWed_RT8.js","./assets/game-H6ClkbbL.js","./assets/game-JtRI2AJJ.js","./assets/game-MR-dbW97.js","./assets/game-PfPH4_mz.js","./assets/game-UssK9lIh.js","./assets/game-YhDFGDVF.js","./assets/game-ZQEVCs8q.js","./assets/game-ebedKdVK.js","./assets/game-fXa9ZLz-.js","./assets/game-iJe3tqAS.js","./assets/game-iupe3ekh.js","./assets/game-tZ8sF-Jp.js","./assets/game-xYaZDJug.js","./assets/gameSkins-fV2j5iU0.js","./assets/guards-BRQZjza9.js","./assets/guides-Bii9bUjy.js","./assets/hud-DEzVG6Zm.js","./assets/jsx-runtime-DLNB9Qsn.js","./assets/moveFeed-CjaNgHPP.js","./assets/reactGame-C-Wuwm5m.js","./assets/rng-CF0hxTOu.js","./assets/search-PBNH6H8g.js","./assets/soundSets-BbBkuu-T.js","./assets/spin-Cnqpf_xI.js","./assets/storage-FhXF3ulx.js","./assets/swapDuel-B9_GYR4y.js","./assets/turns-C6zOyuzy.js","./assets/ui-CsLMe9JX.js","./assets/useCoopGame-BPB-RlVv.js","./assets/useCountdown-48T6VYL6.js","./assets/useElementSize-0Ho7WBKh.js","./assets/useHints-C6cZiAct.js","./assets/useOnlineMatch-CHrDf-q-.js","./assets/game-DPoCpSei.css","./assets/game-PqoHXDw_.css","./assets/index-C78rLF1J.css"];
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
