/* 1 Milliarden Offline Games – Service Worker: offline spielbar, online immer die neueste Version.
   Vorlage: das Plugin "mrd-pwa" in vite.config.ts setzt Cache-Name und Vorab-Liste ein und schreibt dist/sw.js. */
const CACHE = 'mrd-offline-games-11aee32';
const PRECACHE = ["./","./index.html","./manifest.webmanifest","./icons/icon-180.png","./icons/icon-192.png","./icons/icon-512-maskable.png","./icons/icon-512.png","./assets/index-CFsU3Klr.js","./assets/BackupSheet-D384lmwS.js","./assets/BonusSheet-BJ_fS4UO.js","./assets/ChallengesSheet-3i28aVWm.js","./assets/PlayingCard-BEu_mimH.js","./assets/ShopSheet-DPqwfaX1.js","./assets/StatsSheet-BQ8gYf6U.js","./assets/backend-BHOZSTK8.js","./assets/ballLooks-DEw97Tl-.js","./assets/canvasGame-BXOl5J8L.js","./assets/canvasMenu-FN3EhjM2.js","./assets/cosmetics-B59z6Phw.js","./assets/firebaseBackend-BievXCvC.js","./assets/fitWorld-kOZbmpb_.js","./assets/game-13msnLXI.js","./assets/game-1xu6IEiX.js","./assets/game-2m2R0-Fb.js","./assets/game-4xeAuuko.js","./assets/game-B0t0fYBs.js","./assets/game-B1Jr-wpS.js","./assets/game-B2Xn7iNP.js","./assets/game-B3w7cP3n.js","./assets/game-B4MVrL4J.js","./assets/game-B4jAf7Mq.js","./assets/game-B58aU-Ed.js","./assets/game-B5_zv51_.js","./assets/game-BB-AW8rq.js","./assets/game-BBQCFH3B.js","./assets/game-BBoW0j90.js","./assets/game-BCKXVilu.js","./assets/game-BHKpenHF.js","./assets/game-BIMm9nf9.js","./assets/game-BJUv_wQV.js","./assets/game-BKJUyCs6.js","./assets/game-BL6wqVUb.js","./assets/game-BROwBLvk.js","./assets/game-BSk_L_nZ.js","./assets/game-BW2Vzx6g.js","./assets/game-BXJVkjdp.js","./assets/game-BYm16Vkl.js","./assets/game-BZm7dm_m.js","./assets/game-B_O6K9lh.js","./assets/game-BbpAeTbs.js","./assets/game-Bc77k61l.js","./assets/game-BcAdFQID.js","./assets/game-BcEbyklc.js","./assets/game-BeGsSI5k.js","./assets/game-Bfhv1eVL.js","./assets/game-BgslUkzz.js","./assets/game-BlWhjbDE.js","./assets/game-BlsEfQpQ.js","./assets/game-BmIEIChc.js","./assets/game-BotO-DZs.js","./assets/game-BrWjfHnJ.js","./assets/game-BtV_WCGS.js","./assets/game-Bwtu3yHy.js","./assets/game-Byqs1Ha9.js","./assets/game-Bzl_-KBe.js","./assets/game-C-1R1o2v.js","./assets/game-C-5SjYLm.js","./assets/game-C2XLIouj.js","./assets/game-C6Ctwsgr.js","./assets/game-C9Ak_TVL.js","./assets/game-C9RedgeO.js","./assets/game-C9SMnAir.js","./assets/game-CE7Q824D.js","./assets/game-CGCrl5Hw.js","./assets/game-CJicLDct.js","./assets/game-CJrMr7Ps.js","./assets/game-CMOGZYMY.js","./assets/game-CQfhrVBF.js","./assets/game-CSTeE5N0.js","./assets/game-CSlUk2Ov.js","./assets/game-CSwIff7j.js","./assets/game-CTUhgsPe.js","./assets/game-CUw7y9S-.js","./assets/game-CWdj3Ypp.js","./assets/game-CXtI3A0R.js","./assets/game-C_s80qjb.js","./assets/game-Ca5MAGWw.js","./assets/game-CcFq4etH.js","./assets/game-CcRHAT8b.js","./assets/game-CcW52dJJ.js","./assets/game-Cd8wTMlZ.js","./assets/game-Cfia0c29.js","./assets/game-CgqO1raf.js","./assets/game-Cig6vA8n.js","./assets/game-Cj7Zs-ZP.js","./assets/game-CpKxgTNO.js","./assets/game-Cu5GS9wu.js","./assets/game-CvZkXol1.js","./assets/game-Cxj1aJ5q.js","./assets/game-CyZ1WoSH.js","./assets/game-CykNXnyQ.js","./assets/game-CzsX1iEY.js","./assets/game-D-b5OsR0.js","./assets/game-D-sa5kNs.js","./assets/game-D1kOMSP-.js","./assets/game-D1qjrUK2.js","./assets/game-D281aUk4.js","./assets/game-D2NmRK4w.js","./assets/game-D48j0qlS.js","./assets/game-D55S3Hru.js","./assets/game-D58XOlHw.js","./assets/game-D5Bjqi0Z.js","./assets/game-D5clkNdu.js","./assets/game-D6UoTNxu.js","./assets/game-D6nio_Kz.js","./assets/game-D8_812qt.js","./assets/game-D9lyd6lZ.js","./assets/game-DB9AETTK.js","./assets/game-DDKg_Z0Y.js","./assets/game-DGEyy3o7.js","./assets/game-DHnwWCsp.js","./assets/game-DJ-I_teX.js","./assets/game-DJ1dlH0R.js","./assets/game-DM81nsZU.js","./assets/game-DRTfQMbJ.js","./assets/game-DRfse7zY.js","./assets/game-DRonf_gY.js","./assets/game-DTG3EcoN.js","./assets/game-DTTeCKPf.js","./assets/game-DUOvjNsO.js","./assets/game-DVUs5Oca.js","./assets/game-DVV1L1OT.js","./assets/game-DZUUFgS_.js","./assets/game-D_oAIi6f.js","./assets/game-DaZt8Ueh.js","./assets/game-Db7TBSDN.js","./assets/game-De5PqngT.js","./assets/game-DebZBGBx.js","./assets/game-Df3uRLtJ.js","./assets/game-DfNqvwyX.js","./assets/game-DfUeAO0M.js","./assets/game-DfVMKlZF.js","./assets/game-Dh4ImcKl.js","./assets/game-Dhj2uLla.js","./assets/game-Dnu1osOb.js","./assets/game-DpZp5UsM.js","./assets/game-DqFtVei_.js","./assets/game-Dv0cZf23.js","./assets/game-DwPaHhLO.js","./assets/game-G8A7hrCG.js","./assets/game-G8mOdO-O.js","./assets/game-JBY-7_or.js","./assets/game-K3GrUkC4.js","./assets/game-M0SdPdkH.js","./assets/game-MmvNowDc.js","./assets/game-NKI5PlHd.js","./assets/game-NfHuLYLX.js","./assets/game-PZKlyv_y.js","./assets/game-Po9rnZti.js","./assets/game-Zi5EKqAY.js","./assets/game-ZyI3F-a7.js","./assets/game-d4DFeU5A.js","./assets/game-eGz5hr7D.js","./assets/game-gHJrxiCp.js","./assets/game-hgoBW19h.js","./assets/game-iPv5f3pl.js","./assets/game-iYJL9Oc4.js","./assets/game-mE9TGZVn.js","./assets/game-n03Yf6Tx.js","./assets/game-oON2u-EQ.js","./assets/game-s_CZcXcc.js","./assets/game-tN-sPj4K.js","./assets/game-trnF-Rph.js","./assets/game-vAxtPlDY.js","./assets/game-wUb6Upcu.js","./assets/game-wgiYYXYe.js","./assets/game-x3Naavxj.js","./assets/game-xMVcazzH.js","./assets/game-xoNbiSZJ.js","./assets/game-zEWiCaYl.js","./assets/gameSkins-CeFSfHlD.js","./assets/guards-BRQZjza9.js","./assets/guides-CTigoLvI.js","./assets/hud-DrG7saaF.js","./assets/jsx-runtime-DLNB9Qsn.js","./assets/moveFeed-DVcFPB-y.js","./assets/reactGame-5kTjhKgV.js","./assets/rng-CF0hxTOu.js","./assets/search-PBNH6H8g.js","./assets/soundSets-BbBkuu-T.js","./assets/spin-Cnqpf_xI.js","./assets/storage-FhXF3ulx.js","./assets/swapDuel-B9_GYR4y.js","./assets/turns-Z2kFT9gq.js","./assets/ui-CsLMe9JX.js","./assets/useCoopGame-Bkbz7Zby.js","./assets/useCountdown-48T6VYL6.js","./assets/useElementSize-0Ho7WBKh.js","./assets/useHints-C6cZiAct.js","./assets/useOnlineMatch-ChqDPofa.js","./assets/game-DPoCpSei.css","./assets/game-PqoHXDw_.css","./assets/index-Cj9o_L1a.css"];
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
