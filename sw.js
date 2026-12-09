/* 1 Milliarden Offline Games – Service Worker: offline spielbar, online immer die neueste Version.
   Vorlage: das Plugin "mrd-pwa" in vite.config.ts setzt Cache-Name und Vorab-Liste ein und schreibt dist/sw.js. */
const CACHE = 'mrd-offline-games-96bb20c';
const PRECACHE = ["./","./index.html","./manifest.webmanifest","./icons/icon-180.png","./icons/icon-192.png","./icons/icon-512-maskable.png","./icons/icon-512.png","./assets/index-BJogTnyX.js","./assets/BackupSheet-l-mgTw9q.js","./assets/BonusSheet-DYhqCDyi.js","./assets/ChallengesSheet-D5DmFOSI.js","./assets/PlayingCard-DM-ffpHc.js","./assets/ShopSheet-Bwcc3Xn7.js","./assets/StatsSheet-BmzqvMaA.js","./assets/backend-BqsEQEm8.js","./assets/ballLooks-DEw97Tl-.js","./assets/canvasGame-BXOl5J8L.js","./assets/canvasMenu-FN3EhjM2.js","./assets/cosmetics-B59z6Phw.js","./assets/firebaseBackend-BYpxttPq.js","./assets/fitWorld-kOZbmpb_.js","./assets/game-2AaSWkMs.js","./assets/game-4oyk0pXT.js","./assets/game-4pesRJam.js","./assets/game-8N9jvAzj.js","./assets/game-8ifNYKvF.js","./assets/game-9QRpFceq.js","./assets/game-A4DlHKSa.js","./assets/game-B3dA6fav.js","./assets/game-B4KrQV4s.js","./assets/game-B5HagG5D.js","./assets/game-B5z9935r.js","./assets/game-B6qjNrbE.js","./assets/game-B90RXZG9.js","./assets/game-BBCeB8fg.js","./assets/game-BBE78dYj.js","./assets/game-BBZkORzC.js","./assets/game-BC9paRwj.js","./assets/game-BCjCCuiu.js","./assets/game-BCjhVPNP.js","./assets/game-BCz4FYFN.js","./assets/game-BEG3OY7-.js","./assets/game-BEU4xaic.js","./assets/game-BF81_Up1.js","./assets/game-BFN3PfBS.js","./assets/game-BFylwEhi.js","./assets/game-BGMyRO4n.js","./assets/game-BGTkkqGy.js","./assets/game-BHaI5WW8.js","./assets/game-BHiEAetp.js","./assets/game-BI4HoRxK.js","./assets/game-BIjplc0o.js","./assets/game-BK6KP2qN.js","./assets/game-BNefxQ0j.js","./assets/game-BOQ0OG1_.js","./assets/game-BOTegqOm.js","./assets/game-BSwHG0nO.js","./assets/game-BVcmBXyt.js","./assets/game-BXbguojy.js","./assets/game-BYuM0AEV.js","./assets/game-BZKeEg5h.js","./assets/game-BZuH46u2.js","./assets/game-BdjKdpmT.js","./assets/game-BfxK0sf1.js","./assets/game-BgSjWPUe.js","./assets/game-Bhineyan.js","./assets/game-BiEu4mxF.js","./assets/game-Bl4DdS5y.js","./assets/game-BohZOX4A.js","./assets/game-BpKEbXdp.js","./assets/game-Bqrr2VPh.js","./assets/game-BrG9ZvLr.js","./assets/game-BrwNTqpi.js","./assets/game-BtlnIgKY.js","./assets/game-BuOtTTeV.js","./assets/game-BvChU8w4.js","./assets/game-BwJ9Ps3I.js","./assets/game-BzjUkp7f.js","./assets/game-C4BHKadf.js","./assets/game-C4ScfPyd.js","./assets/game-C7dNn8by.js","./assets/game-C9GENtFC.js","./assets/game-CAPvW2gO.js","./assets/game-CDPWTYJj.js","./assets/game-CJ7J5CKw.js","./assets/game-CJvvIhDo.js","./assets/game-CLLoK3uL.js","./assets/game-CLpSoA36.js","./assets/game-CMryBXcJ.js","./assets/game-CMuqN_Lt.js","./assets/game-CUDOt3TM.js","./assets/game-CZsAs-zC.js","./assets/game-C_V__6bL.js","./assets/game-Ca5I2L35.js","./assets/game-CaerjfEv.js","./assets/game-CbYuzfTX.js","./assets/game-Cbo95X7_.js","./assets/game-Ccd7CMaj.js","./assets/game-CcgMNDnE.js","./assets/game-CetzC8Ti.js","./assets/game-Cf2jCgno.js","./assets/game-CgWePcJ7.js","./assets/game-Cl-33glx.js","./assets/game-CmBZb5Ff.js","./assets/game-CmFnlS5Y.js","./assets/game-CsYK6H8-.js","./assets/game-CtPHAToO.js","./assets/game-CuNnpJNr.js","./assets/game-Cv0CoQXd.js","./assets/game-Cv759ud9.js","./assets/game-Cwh0Lcda.js","./assets/game-CwjtyZx4.js","./assets/game-CxELl03_.js","./assets/game-Cy9M3AWh.js","./assets/game-Cz6cO4A_.js","./assets/game-D-kPOjUE.js","./assets/game-D4GiMmRn.js","./assets/game-D9Yp8elS.js","./assets/game-DAVga3cq.js","./assets/game-DDFf4PJs.js","./assets/game-DDGnuLDN.js","./assets/game-DEAuxdqr.js","./assets/game-DGjlvf04.js","./assets/game-DIwk6QzW.js","./assets/game-DLOqv4Ob.js","./assets/game-DMJ1STg9.js","./assets/game-DOdZh_s3.js","./assets/game-DOwnzxfE.js","./assets/game-DPCdOyml.js","./assets/game-DPSJVSrG.js","./assets/game-DRDZIHVR.js","./assets/game-DTIlwzje.js","./assets/game-DUtyKjAh.js","./assets/game-DW5R0HPQ.js","./assets/game-DXx6Lw1A.js","./assets/game-DYYYH2Td.js","./assets/game-DYmPdjHJ.js","./assets/game-DZ2wt-Wy.js","./assets/game-DazhoBtB.js","./assets/game-Df9NyZxk.js","./assets/game-DgDCksEY.js","./assets/game-DgOqMMYL.js","./assets/game-DhutjzCZ.js","./assets/game-Di-wxFjE.js","./assets/game-Di4M7NZN.js","./assets/game-DjONKMuo.js","./assets/game-DmOLhI5c.js","./assets/game-DmWSfPoY.js","./assets/game-Dmx7IV-V.js","./assets/game-DnlwTGkh.js","./assets/game-DtBwrBD3.js","./assets/game-DtTAn8uP.js","./assets/game-DuYI6rMu.js","./assets/game-Dw4ziEzE.js","./assets/game-G7SSzkr9.js","./assets/game-L1Eb4UJm.js","./assets/game-NseM10p_.js","./assets/game-WAojPN4s.js","./assets/game-Xh6JXiIr.js","./assets/game-YOMeabzV.js","./assets/game-YptwXqOA.js","./assets/game-Yq9z38ZP.js","./assets/game-_j0LXV-d.js","./assets/game-a6gpenDr.js","./assets/game-cB42dz5t.js","./assets/game-cZLpz4zk.js","./assets/game-f9-0sXYv.js","./assets/game-gj2jNq7f.js","./assets/game-gnHJ7g5h.js","./assets/game-kQiz5VkG.js","./assets/game-km8Di4si.js","./assets/game-l6up_OG1.js","./assets/game-o_s1viaU.js","./assets/game-pUR6gM0X.js","./assets/game-rNesrMDf.js","./assets/game-vp6Btwny.js","./assets/gameSkins-CuBE_1ML.js","./assets/guards-BRQZjza9.js","./assets/guides-CYzvaDg8.js","./assets/hud-DrG7saaF.js","./assets/jsx-runtime-DLNB9Qsn.js","./assets/moveFeed-BGYTrrZ0.js","./assets/reactGame-gCmtJuo6.js","./assets/rng-CF0hxTOu.js","./assets/search-PBNH6H8g.js","./assets/soundSets-BbBkuu-T.js","./assets/spin-Cnqpf_xI.js","./assets/storage-FhXF3ulx.js","./assets/swapDuel-B9_GYR4y.js","./assets/turns-5yKEIpCH.js","./assets/ui-CsLMe9JX.js","./assets/useCoopGame-CLrQZBOX.js","./assets/useCountdown-48T6VYL6.js","./assets/useElementSize-0Ho7WBKh.js","./assets/useHints-C6cZiAct.js","./assets/useOnlineMatch-B9PqDxeT.js","./assets/game-DPoCpSei.css","./assets/game-PqoHXDw_.css","./assets/index-DrDg2B-I.css"];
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
