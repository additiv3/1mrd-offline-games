/* 1 Milliarden Offline Games – Service Worker: offline spielbar, online immer die neueste Version.
   Vorlage: das Plugin "mrd-pwa" in vite.config.ts setzt Cache-Name und Vorab-Liste ein und schreibt dist/sw.js. */
const CACHE = 'mrd-offline-games-6d172ab';
const PRECACHE = ["./","./index.html","./manifest.webmanifest","./icons/icon-180.png","./icons/icon-192.png","./icons/icon-512-maskable.png","./icons/icon-512.png","./assets/index-BPWjTxL-.js","./assets/BackupSheet-C5eQhEqj.js","./assets/BonusSheet-Bxp3wru3.js","./assets/ChallengesSheet-BbIN1NQ_.js","./assets/PlayingCard-DM-ffpHc.js","./assets/ShopSheet-yfBHgO6c.js","./assets/StatsSheet-BLlvXOe7.js","./assets/backend-AB-dEtCf.js","./assets/ballLooks-DEw97Tl-.js","./assets/canvasGame-BXOl5J8L.js","./assets/canvasMenu-FN3EhjM2.js","./assets/cosmetics-B59z6Phw.js","./assets/firebaseBackend-B_WJSRfv.js","./assets/fitWorld-kOZbmpb_.js","./assets/game-0dDclzO1.js","./assets/game-1IHKac8p.js","./assets/game-1oLxVZTg.js","./assets/game-2ocGxDny.js","./assets/game-4dYmsqzJ.js","./assets/game-8-4MeI3Q.js","./assets/game-8b5Bn96H.js","./assets/game-9pnHGgPH.js","./assets/game-B-KKEYs_.js","./assets/game-B0Rdx0h6.js","./assets/game-B1j6y56X.js","./assets/game-B2-ci-jL.js","./assets/game-B20XGzbO.js","./assets/game-B3U3p2JQ.js","./assets/game-B6Vgfk00.js","./assets/game-B6taXoxH.js","./assets/game-B8iZfkeV.js","./assets/game-B993f133.js","./assets/game-B9veiu0S.js","./assets/game-BBQoYUjj.js","./assets/game-BFKKO4uQ.js","./assets/game-BFheC09G.js","./assets/game-BHGnthoc.js","./assets/game-BHluKURt.js","./assets/game-BIuOG99e.js","./assets/game-BLbHn76V.js","./assets/game-BMsooCq9.js","./assets/game-BQGpX4k6.js","./assets/game-BSA8V-Pp.js","./assets/game-BSL8gs3h.js","./assets/game-BV-GT6Ax.js","./assets/game-BWwvNmTA.js","./assets/game-Bbc4trfH.js","./assets/game-Bc857wju.js","./assets/game-BciNIpm0.js","./assets/game-BcwJm0to.js","./assets/game-Bf_R5SKl.js","./assets/game-BgX3iMhM.js","./assets/game-BjgHotbK.js","./assets/game-BlLBBvCz.js","./assets/game-BlwRy4fi.js","./assets/game-BmlZAAUI.js","./assets/game-BnUnVuaf.js","./assets/game-BoIjVH2a.js","./assets/game-BrZxTf6L.js","./assets/game-BvWCU2t-.js","./assets/game-BvmGFU6Z.js","./assets/game-Bw2sikrL.js","./assets/game-By8UTQBY.js","./assets/game-ByNQSBUy.js","./assets/game-C-7F-URJ.js","./assets/game-C097nvMv.js","./assets/game-C0R5JBij.js","./assets/game-C2hSL4iY.js","./assets/game-C9B98CP3.js","./assets/game-CAGduy3G.js","./assets/game-CAOLYOC5.js","./assets/game-CAQooVsn.js","./assets/game-CBLzXdrE.js","./assets/game-CBlmesAU.js","./assets/game-CIzL4M8A.js","./assets/game-CK2-sC9a.js","./assets/game-COUAALB7.js","./assets/game-COjODLAQ.js","./assets/game-CR7eZs5l.js","./assets/game-CRSrAm9X.js","./assets/game-CSV7wpCm.js","./assets/game-CUEapupf.js","./assets/game-CX4dJabN.js","./assets/game-C_ndqfwr.js","./assets/game-Cbf6mDS-.js","./assets/game-CcMpyvFn.js","./assets/game-Ccqhxh55.js","./assets/game-CdaYJdIa.js","./assets/game-Cf4_B_eT.js","./assets/game-Cgp2kbXM.js","./assets/game-ChNSgrfJ.js","./assets/game-Ci463w4Q.js","./assets/game-CidZ3zws.js","./assets/game-Cjy8sxhQ.js","./assets/game-ClKhKPgF.js","./assets/game-CmGJz05Y.js","./assets/game-CmRWcIZC.js","./assets/game-Co0ex3q2.js","./assets/game-Cq_8b17a.js","./assets/game-CrguEgPM.js","./assets/game-CxUcbjLr.js","./assets/game-CxxkpJiL.js","./assets/game-Cy9DmYK9.js","./assets/game-D-wghOH8.js","./assets/game-D1G2FOw7.js","./assets/game-D2JPrwxz.js","./assets/game-D4UrZK4e.js","./assets/game-D5pddZyb.js","./assets/game-D7-uzgX0.js","./assets/game-D8J2ZiHr.js","./assets/game-D9XnV9f3.js","./assets/game-DAKQHHun.js","./assets/game-DC51-EiL.js","./assets/game-DCCL6LNh.js","./assets/game-DCwTiLrM.js","./assets/game-DIgj1ArI.js","./assets/game-DJfgBiWm.js","./assets/game-DLOmi79_.js","./assets/game-DLb81zgW.js","./assets/game-DOi7x963.js","./assets/game-DUxrm8ys.js","./assets/game-DXyaEq77.js","./assets/game-DYWTRZzm.js","./assets/game-DcMnY36f.js","./assets/game-Dii0_LfL.js","./assets/game-DjIAapmt.js","./assets/game-DjwmKz4j.js","./assets/game-Dlq4ovTV.js","./assets/game-DnybwbeP.js","./assets/game-DoHc_E4p.js","./assets/game-DtXAhrUs.js","./assets/game-Dtzeyg9F.js","./assets/game-Duod5fhO.js","./assets/game-DvDDTtVz.js","./assets/game-DwneSnHr.js","./assets/game-DxyerMN-.js","./assets/game-E79G-oGg.js","./assets/game-HlDc3uZM.js","./assets/game-KrjRhd0D.js","./assets/game-Last45Jw.js","./assets/game-MEJiHltr.js","./assets/game-Mjn-ud-g.js","./assets/game-P9Di8B6n.js","./assets/game-PSvL1QhN.js","./assets/game-Q2Oum0Dl.js","./assets/game-R7voel6w.js","./assets/game-RKcBEArf.js","./assets/game-Tm2WYvO_.js","./assets/game-UAQKV6T2.js","./assets/game-XYiPWJ0A.js","./assets/game-aEPiJzIe.js","./assets/game-fWZL3NQZ.js","./assets/game-gbZIXSNk.js","./assets/game-jRo94WCl.js","./assets/game-k72BEqZd.js","./assets/game-kd8NhJuv.js","./assets/game-l4p1CVf9.js","./assets/game-mNqdVMPQ.js","./assets/game-puo9tr97.js","./assets/game-t4M-2sZt.js","./assets/game-tl9oTMPW.js","./assets/game-wb-3PMly.js","./assets/game-wvvXEAg-.js","./assets/game-y1XzIEUM.js","./assets/game-yTU0dXa5.js","./assets/game-zF2xulJ-.js","./assets/gameSkins-fV2j5iU0.js","./assets/guards-BRQZjza9.js","./assets/guides-Dpq5OTq-.js","./assets/hud-DEzVG6Zm.js","./assets/jsx-runtime-DLNB9Qsn.js","./assets/moveFeed-CAKUIZZB.js","./assets/reactGame-DDOAln0Z.js","./assets/rng-CF0hxTOu.js","./assets/search-PBNH6H8g.js","./assets/soundSets-BbBkuu-T.js","./assets/spin-Cnqpf_xI.js","./assets/storage-FhXF3ulx.js","./assets/swapDuel-B9_GYR4y.js","./assets/turns-DbPq9S6m.js","./assets/ui-CsLMe9JX.js","./assets/useCoopGame-OkGn9cG5.js","./assets/useCountdown-48T6VYL6.js","./assets/useElementSize-0Ho7WBKh.js","./assets/useHints-C6cZiAct.js","./assets/useOnlineMatch-DKhtdRnF.js","./assets/game-DPoCpSei.css","./assets/game-PqoHXDw_.css","./assets/index-BTu9LXMe.css"];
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
