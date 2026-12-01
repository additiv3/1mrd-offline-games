/* 1 Milliarden Offline Games – Service Worker: offline spielbar, online immer die neueste Version.
   Vorlage: das Plugin "mrd-pwa" in vite.config.ts setzt Cache-Name und Vorab-Liste ein und schreibt dist/sw.js. */
const CACHE = 'mrd-offline-games-6c16b25';
const PRECACHE = ["./","./index.html","./manifest.webmanifest","./icons/icon-180.png","./icons/icon-192.png","./icons/icon-512-maskable.png","./icons/icon-512.png","./assets/index-CS30MTBE.js","./assets/BackupSheet-BoGjadP_.js","./assets/BonusSheet-Cf4d96am.js","./assets/ChallengesSheet-DFd2e-ja.js","./assets/PlayingCard-DM-ffpHc.js","./assets/ShopSheet-YJYtwbJl.js","./assets/StatsSheet-k6oYnQU2.js","./assets/backend-Dd4n0QBt.js","./assets/ballLooks-DEw97Tl-.js","./assets/canvasGame-BXOl5J8L.js","./assets/canvasMenu-FN3EhjM2.js","./assets/cosmetics-B59z6Phw.js","./assets/firebaseBackend-CalcOR_8.js","./assets/fitWorld-kOZbmpb_.js","./assets/game-3Hqe6v8F.js","./assets/game-5O-MZj8H.js","./assets/game-5QBIHZkF.js","./assets/game-5nt8GX3R.js","./assets/game-6fy7Jih8.js","./assets/game-84lRvNWG.js","./assets/game-9vdDEE_Q.js","./assets/game-ADJlfrqD.js","./assets/game-AsfMARaN.js","./assets/game-B0FIHxh4.js","./assets/game-B0Ru8mRV.js","./assets/game-B1vkKj7w.js","./assets/game-B1wgajoE.js","./assets/game-B3-tJBf1.js","./assets/game-B4Un_kke.js","./assets/game-B8JUMRK_.js","./assets/game-B9bTnsxw.js","./assets/game-BF3JT26I.js","./assets/game-BHWfwLnF.js","./assets/game-BIioS-KO.js","./assets/game-BKNrsfKW.js","./assets/game-BN6u6nIv.js","./assets/game-BT50bL9H.js","./assets/game-BUDtkCMT.js","./assets/game-BZrI7v2k.js","./assets/game-BeGuab_h.js","./assets/game-BeuAOMVT.js","./assets/game-BjSmU1cB.js","./assets/game-Bjmevlrm.js","./assets/game-BkWqgdSy.js","./assets/game-BkwNTl7f.js","./assets/game-Bl5V3jGd.js","./assets/game-BoK6hcxH.js","./assets/game-BogNm1VQ.js","./assets/game-Boq5JMr3.js","./assets/game-BpqAdITN.js","./assets/game-BtCYSpKa.js","./assets/game-BvoP__em.js","./assets/game-Bz4DApjG.js","./assets/game-C2XHG4ZF.js","./assets/game-C2lgbXuT.js","./assets/game-C3S7QzT8.js","./assets/game-C4C_ZqGG.js","./assets/game-C4kTNkLX.js","./assets/game-C5w1okNZ.js","./assets/game-C6Df-KB-.js","./assets/game-C7XLu83R.js","./assets/game-C9U3yNCV.js","./assets/game-CA_KRv86.js","./assets/game-CDbvXPlZ.js","./assets/game-CDctVD04.js","./assets/game-CDn83x13.js","./assets/game-CFLCfc8Z.js","./assets/game-CFYUkx2w.js","./assets/game-CIoEJKE3.js","./assets/game-CKmJcrmR.js","./assets/game-CKmwUFrs.js","./assets/game-CKqxNl2N.js","./assets/game-CM7wkG2l.js","./assets/game-COWbOyRJ.js","./assets/game-COwBKC5n.js","./assets/game-CQu6WTHE.js","./assets/game-CSYtGX3j.js","./assets/game-CSx1ajOG.js","./assets/game-CW0KMbsQ.js","./assets/game-CYGAt0_R.js","./assets/game-CaVyJOUc.js","./assets/game-CiyVAetq.js","./assets/game-CjDxAU03.js","./assets/game-Cjtu2u6F.js","./assets/game-ClCiHtJE.js","./assets/game-CpKuvke2.js","./assets/game-CpxAROlQ.js","./assets/game-Cq4s7uzK.js","./assets/game-Crp4nFVt.js","./assets/game-CtwkWZ-M.js","./assets/game-CwHzLiMC.js","./assets/game-CxaQ-g33.js","./assets/game-Cz2mzFJe.js","./assets/game-Cz672Zq4.js","./assets/game-Czpnw8Eh.js","./assets/game-D-Pxtq-a.js","./assets/game-D-_Q1JrB.js","./assets/game-D06-Eh_G.js","./assets/game-D08c6VZC.js","./assets/game-D0wTA5sm.js","./assets/game-D1cFU_Et.js","./assets/game-D2BUAkL4.js","./assets/game-D3RQ45bs.js","./assets/game-D3eRrXAg.js","./assets/game-D4MCAxSv.js","./assets/game-D8e3iVQq.js","./assets/game-D9vCU117.js","./assets/game-DAgM8yCS.js","./assets/game-DFAnqpMR.js","./assets/game-DFWu2LFe.js","./assets/game-DIx-_7iu.js","./assets/game-DMl0I7uV.js","./assets/game-DNqIxpz8.js","./assets/game-DPUDPP60.js","./assets/game-DRbfS5KC.js","./assets/game-DWpsBwoY.js","./assets/game-DWvZ6b8v.js","./assets/game-DYPn4vr1.js","./assets/game-DZTy3HE8.js","./assets/game-DZWGNaAq.js","./assets/game-Da3n5bv0.js","./assets/game-Dadswwwg.js","./assets/game-Dda9lVi9.js","./assets/game-DjUaj-RW.js","./assets/game-Dk2N9Vrv.js","./assets/game-Dna_Iy2B.js","./assets/game-DoI_uWDs.js","./assets/game-DoJ0WyVg.js","./assets/game-DttvV4vr.js","./assets/game-Du-vVRPb.js","./assets/game-DuBZ0yQ7.js","./assets/game-E5vOF1Ta.js","./assets/game-KQ5RsrGj.js","./assets/game-KQjAzpzj.js","./assets/game-LSqcfI--.js","./assets/game-LYQbMN7D.js","./assets/game-M74LclML.js","./assets/game-NZdZpmlj.js","./assets/game-Q5e05PhF.js","./assets/game-RlLkjATO.js","./assets/game-SHKHUXAn.js","./assets/game-SJ9twuJ7.js","./assets/game-TqyxvfsV.js","./assets/game-Xb4Y524H.js","./assets/game-XtwVhtV8.js","./assets/game-bhdHxpw-.js","./assets/game-btOcmnU2.js","./assets/game-fjR78NQe.js","./assets/game-fyLNqJK-.js","./assets/game-hcfoQTex.js","./assets/game-hgnzPilp.js","./assets/game-hk7wsG2p.js","./assets/game-iTmpwcxd.js","./assets/game-kbPhL2E3.js","./assets/game-ogVGJsoy.js","./assets/game-oxKzXs6H.js","./assets/game-pGtbCk4d.js","./assets/game-ry4UaP_G.js","./assets/game-s0yGN0ne.js","./assets/game-w7kpG96T.js","./assets/gameSkins-fV2j5iU0.js","./assets/guards-BRQZjza9.js","./assets/guides-41FSUKJK.js","./assets/hud-DEzVG6Zm.js","./assets/jsx-runtime-DLNB9Qsn.js","./assets/moveFeed-NjmXtnkp.js","./assets/reactGame-DONM4Kmi.js","./assets/rng-CF0hxTOu.js","./assets/search-PBNH6H8g.js","./assets/soundSets-BbBkuu-T.js","./assets/spin-Cnqpf_xI.js","./assets/storage-FhXF3ulx.js","./assets/swapDuel-B9_GYR4y.js","./assets/turns-DjKxxsu9.js","./assets/ui-CsLMe9JX.js","./assets/useCoopGame-Bsht7W2f.js","./assets/useCountdown-48T6VYL6.js","./assets/useElementSize-0Ho7WBKh.js","./assets/useHints-C6cZiAct.js","./assets/useOnlineMatch-Dw_vD7fG.js","./assets/game-DPoCpSei.css","./assets/game-PqoHXDw_.css","./assets/index-C8sLCWZY.css"];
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
