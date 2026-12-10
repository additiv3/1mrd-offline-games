/* 1 Milliarden Offline Games – Service Worker: offline spielbar, online immer die neueste Version.
   Vorlage: das Plugin "mrd-pwa" in vite.config.ts setzt Cache-Name und Vorab-Liste ein und schreibt dist/sw.js. */
const CACHE = 'mrd-offline-games-f8bcbf1';
const PRECACHE = ["./","./index.html","./manifest.webmanifest","./icons/icon-180.png","./icons/icon-192.png","./icons/icon-512-maskable.png","./icons/icon-512.png","./assets/index-Djz8xsxj.js","./assets/BackupSheet-BG7ANmem.js","./assets/BonusSheet-BdH2fIyJ.js","./assets/ChallengesSheet-BR6SGjs0.js","./assets/PlayingCard-Lhyx6tPC.js","./assets/ShopSheet-SscJKXAH.js","./assets/StatsSheet-lx0KJpZp.js","./assets/backend-BiWxu2G7.js","./assets/ballLooks-DEw97Tl-.js","./assets/canvasGame-BXOl5J8L.js","./assets/canvasMenu-FN3EhjM2.js","./assets/cosmetics-B59z6Phw.js","./assets/firebaseBackend-DKsSzwdp.js","./assets/fitWorld-kOZbmpb_.js","./assets/game--J9Nawnn.js","./assets/game-0C_crJDo.js","./assets/game-0GLIx8ZQ.js","./assets/game-3v1JlUC0.js","./assets/game-6E_paT1l.js","./assets/game-8NhKAKal.js","./assets/game-99kw4GrM.js","./assets/game-9U3epxNS.js","./assets/game-B-sEbvV2.js","./assets/game-B188xqHB.js","./assets/game-B1NpVvvS.js","./assets/game-B1fBq8_9.js","./assets/game-B23eLaOY.js","./assets/game-B248fUvo.js","./assets/game-B3Coz0WC.js","./assets/game-B6DFJq6O.js","./assets/game-B6GNuu10.js","./assets/game-B9ER_wN4.js","./assets/game-B9Z47dEL.js","./assets/game-B9lXhNm4.js","./assets/game-BHv6Didz.js","./assets/game-BL5YUNc0.js","./assets/game-BLq1K-N6.js","./assets/game-BMFqEJqg.js","./assets/game-BOkNxayG.js","./assets/game-BOs6mUs8.js","./assets/game-BQGVLwcn.js","./assets/game-BU5WXS0K.js","./assets/game-BW2koOUR.js","./assets/game-BYJXvLUH.js","./assets/game-Ba7Tdkbo.js","./assets/game-BaihdMuy.js","./assets/game-BalXwxeW.js","./assets/game-BbuvzCv_.js","./assets/game-BfFFAan9.js","./assets/game-BgKU-6oy.js","./assets/game-Bh-IXKlA.js","./assets/game-Bh3dvxUH.js","./assets/game-Bh_ZLqOO.js","./assets/game-BjXDQBYe.js","./assets/game-BjaCge25.js","./assets/game-BksjQjEd.js","./assets/game-BmklBXsU.js","./assets/game-BnwIOTve.js","./assets/game-BpCThLjr.js","./assets/game-BqygpxI1.js","./assets/game-BrS-pelA.js","./assets/game-BrUmmNgH.js","./assets/game-BrsvQr77.js","./assets/game-Bsa08GrE.js","./assets/game-Bt4i1X0o.js","./assets/game-Byfjk2zE.js","./assets/game-C29-iOFg.js","./assets/game-C5RJHM_q.js","./assets/game-C8XROZss.js","./assets/game-C9dk0fKd.js","./assets/game-C9xwEcy7.js","./assets/game-CBaTTSKz.js","./assets/game-CC5UNL4b.js","./assets/game-CCDIg2m5.js","./assets/game-CGCqVmQr.js","./assets/game-CGRMpHFM.js","./assets/game-CJS8S5Re.js","./assets/game-CKrtThpZ.js","./assets/game-CLLKHiBg.js","./assets/game-CLSWy6Z-.js","./assets/game-CLkZoO52.js","./assets/game-CLxY2F4P.js","./assets/game-CVNYNd1p.js","./assets/game-CWjEMf4Z.js","./assets/game-CYptIDa6.js","./assets/game-CYyttGF6.js","./assets/game-C_hIm_55.js","./assets/game-Ca3OOo9b.js","./assets/game-CcaAhgbR.js","./assets/game-CcbfDjrt.js","./assets/game-CfU_nDpz.js","./assets/game-CgYDbf7m.js","./assets/game-CgkDorM5.js","./assets/game-CgrKJkyY.js","./assets/game-ChiGAcQZ.js","./assets/game-CiNF4y5D.js","./assets/game-CmQRHgDF.js","./assets/game-CmQa_O8R.js","./assets/game-CokHmxFi.js","./assets/game-Cp8npemp.js","./assets/game-CpH0Vq6Z.js","./assets/game-CpbgVSHY.js","./assets/game-CptQ4Fr8.js","./assets/game-CyMU1cHX.js","./assets/game-Cz7FakIf.js","./assets/game-Czk-kBy1.js","./assets/game-D0HE3k5q.js","./assets/game-D39Q8lhY.js","./assets/game-D5W9FQHS.js","./assets/game-D6ogHT9R.js","./assets/game-DAnVZylW.js","./assets/game-DAqMChIX.js","./assets/game-DDO0HuFj.js","./assets/game-DFKlzK3Y.js","./assets/game-DH3XtKg9.js","./assets/game-DIhi5Nig.js","./assets/game-DJQ3cBdr.js","./assets/game-DKoxcZ_s.js","./assets/game-DLxBBAb9.js","./assets/game-DOikzDuO.js","./assets/game-DR3bi4Ia.js","./assets/game-DTmExgqf.js","./assets/game-DVlXrOYI.js","./assets/game-DWr2jUN9.js","./assets/game-DY56gNPu.js","./assets/game-Da7Sk_Kk.js","./assets/game-Da7ykzgv.js","./assets/game-DaKsHtbD.js","./assets/game-DeyRSxmw.js","./assets/game-Df6FQDYI.js","./assets/game-DfU74Wvv.js","./assets/game-DhEHczmN.js","./assets/game-DiMeS3Sr.js","./assets/game-DjsUdLo9.js","./assets/game-DlW2aiV1.js","./assets/game-Dlm_Z3bZ.js","./assets/game-Do0I4OJ9.js","./assets/game-DpYlY9_9.js","./assets/game-Dr0slYUR.js","./assets/game-DrkGcASb.js","./assets/game-Ds0Cmfsx.js","./assets/game-DtX6DY5P.js","./assets/game-Duvi9Ifv.js","./assets/game-DuwFjlHs.js","./assets/game-DxBV1Jvo.js","./assets/game-DyHgCWBa.js","./assets/game-DyT8qejJ.js","./assets/game-DznjpNTc.js","./assets/game-FdUFwyR9.js","./assets/game-FzwQMb1R.js","./assets/game-MScmwOzf.js","./assets/game-Nv1ZkwXQ.js","./assets/game-OPnTvn73.js","./assets/game-RGw9b0Mq.js","./assets/game-TDTyCpNj.js","./assets/game-XP-dhYhU.js","./assets/game-ZrLFTAxV.js","./assets/game-__7Zkm6f.js","./assets/game-_pFsmQrE.js","./assets/game-d0IS2qlx.js","./assets/game-db8HnfdQ.js","./assets/game-eZ-Vg9s-.js","./assets/game-fXnahNQt.js","./assets/game-irBjfy3t.js","./assets/game-lDOXxFaJ.js","./assets/game-m_--aq3j.js","./assets/game-om568zfd.js","./assets/game-pQRQj4w4.js","./assets/game-qRklB1-8.js","./assets/game-t6r1jukG.js","./assets/game-vHAQzqA_.js","./assets/game-vvwaK7Rw.js","./assets/game-yYy-PrMD.js","./assets/gameSkins-CeFSfHlD.js","./assets/guards-BRQZjza9.js","./assets/guides-Crn3ZiQP.js","./assets/hud-DrG7saaF.js","./assets/jsx-runtime-DLNB9Qsn.js","./assets/moveFeed-C3whjjTH.js","./assets/reactGame-CvrhNFkD.js","./assets/rng-CF0hxTOu.js","./assets/search-PBNH6H8g.js","./assets/soundSets-BbBkuu-T.js","./assets/spin-Cnqpf_xI.js","./assets/storage-FhXF3ulx.js","./assets/swapDuel-B9_GYR4y.js","./assets/turns-DWX4tYHc.js","./assets/ui-CsLMe9JX.js","./assets/useCoopGame-ASw5Jn9z.js","./assets/useCountdown-48T6VYL6.js","./assets/useElementSize-0Ho7WBKh.js","./assets/useHints-C6cZiAct.js","./assets/useOnlineMatch-6mtuo4S2.js","./assets/game-DPoCpSei.css","./assets/game-PqoHXDw_.css","./assets/index-Cj9o_L1a.css"];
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
