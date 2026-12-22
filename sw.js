/* 1 Milliarden Offline Games – Service Worker: offline spielbar, online immer die neueste Version.
   Vorlage: das Plugin "mrd-pwa" in vite.config.ts setzt Cache-Name und Vorab-Liste ein und schreibt dist/sw.js. */
const CACHE = 'mrd-offline-games-2db2838';
const PRECACHE = ["./","./index.html","./manifest.webmanifest","./icons/icon-180.png","./icons/icon-192.png","./icons/icon-512-maskable.png","./icons/icon-512.png","./assets/index-Ci15y37R.js","./assets/BackupSheet-fP5D5zAw.js","./assets/BonusSheet-8lWGEc9e.js","./assets/ChallengesSheet-DkXH_8pN.js","./assets/PlayingCard-BLdQcwgw.js","./assets/ShopSheet-DxyWSRVE.js","./assets/StatsSheet-DTG-htow.js","./assets/core-C-uxX5EB.js","./assets/firebaseBackend-CO-Y2bCI.js","./assets/game--UMwMenA.js","./assets/game-195xOlED.js","./assets/game-1Z_jYtBt.js","./assets/game-26m3Hox-.js","./assets/game-4TakO-Ku.js","./assets/game-8EV5XjTv.js","./assets/game-8q7rHMuM.js","./assets/game-B1mfgDvQ.js","./assets/game-B4CcrtIz.js","./assets/game-B53ArUXS.js","./assets/game-B5gTeDFn.js","./assets/game-B6h1btkw.js","./assets/game-B6qt_6mk.js","./assets/game-B7VK8qjB.js","./assets/game-BCxDtMD4.js","./assets/game-BDuhDgq4.js","./assets/game-BF-FHkul.js","./assets/game-BGE2i7mN.js","./assets/game-BGxvDWtt.js","./assets/game-BIKXERo6.js","./assets/game-BIL-ywql.js","./assets/game-BImnVEit.js","./assets/game-BLxalCud.js","./assets/game-BMacpn5C.js","./assets/game-BNDHL-bT.js","./assets/game-BNNShbnE.js","./assets/game-BOD8V3w5.js","./assets/game-BPGjfHff.js","./assets/game-BQ9O-0tg.js","./assets/game-BR806rMz.js","./assets/game-BSZdfuSD.js","./assets/game-BT5oG9XK.js","./assets/game-BVP8pIMT.js","./assets/game-BVcEf_aU.js","./assets/game-BYsAzr4r.js","./assets/game-B_fwoure.js","./assets/game-Bc4YSFXi.js","./assets/game-Bfuw44mu.js","./assets/game-BgAyTZ8P.js","./assets/game-Bh_8_3Cr.js","./assets/game-BkN1ypft.js","./assets/game-Bko5JVSo.js","./assets/game-BmN_0t3w.js","./assets/game-Bp0rmuab.js","./assets/game-BqOzbYG2.js","./assets/game-BtSBk0Es.js","./assets/game-Bx3AqebE.js","./assets/game-BxFBveGq.js","./assets/game-Bzzgi9AN.js","./assets/game-C0SuO0J9.js","./assets/game-C0kk3QCv.js","./assets/game-C0np7p1j.js","./assets/game-C2-47kUx.js","./assets/game-C3oa2Mw7.js","./assets/game-C80VtUpP.js","./assets/game-CAhyMuRg.js","./assets/game-CBTG1ziE.js","./assets/game-CBXfu15S.js","./assets/game-CCuBvxN5.js","./assets/game-CDs-9iNy.js","./assets/game-CG9IEc31.js","./assets/game-CHnAF3C8.js","./assets/game-CK3zvsfc.js","./assets/game-CKT8pvOS.js","./assets/game-CMxa_zTE.js","./assets/game-CSPHY29K.js","./assets/game-CSXAQOOS.js","./assets/game-CSx90Bek.js","./assets/game-CT-T3vJm.js","./assets/game-CUs1XquK.js","./assets/game-CYXuAAjG.js","./assets/game-CYnZgnxA.js","./assets/game-C_3wn1pB.js","./assets/game-CaaOmndK.js","./assets/game-CbwPZCXu.js","./assets/game-Cc66SsQo.js","./assets/game-CfUkDesT.js","./assets/game-Cff84Ctq.js","./assets/game-ChxkSBMV.js","./assets/game-CiAOgHly.js","./assets/game-CiveICCj.js","./assets/game-ClPyclwZ.js","./assets/game-CoFjXVjo.js","./assets/game-CoukLZOr.js","./assets/game-CowG1GXH.js","./assets/game-CrPyoE9v.js","./assets/game-CuXnZz2U.js","./assets/game-Cv15cojH.js","./assets/game-Cw07Ww9o.js","./assets/game-CzmD8x0e.js","./assets/game-D0TEw6XS.js","./assets/game-D4HsMmYY.js","./assets/game-D85YwcUy.js","./assets/game-DCV6Lzff.js","./assets/game-DHC30cAx.js","./assets/game-DI7bZaw5.js","./assets/game-DI8IN-38.js","./assets/game-DKI2j-9U.js","./assets/game-DLBeIAjn.js","./assets/game-DMKRF0S-.js","./assets/game-DN80k9M3.js","./assets/game-DNJM1GxQ.js","./assets/game-DQSZgE6-.js","./assets/game-DRLFPR5A.js","./assets/game-DS7vvtQP.js","./assets/game-DSY3dSzu.js","./assets/game-DSh-lWyu.js","./assets/game-DU1fL--X.js","./assets/game-DUt-j448.js","./assets/game-DVra3BBL.js","./assets/game-DY-QwuPh.js","./assets/game-DZ_PRUCX.js","./assets/game-D_S8A0E0.js","./assets/game-DbOmHZho.js","./assets/game-Dbo1lxsF.js","./assets/game-Dbxo5_Tg.js","./assets/game-Dh3X9r6h.js","./assets/game-DhmRaAsb.js","./assets/game-DnH_3oDC.js","./assets/game-DoQqoJH9.js","./assets/game-Dongvq70.js","./assets/game-DosNYfrc.js","./assets/game-DqS7Gepk.js","./assets/game-DrO197xy.js","./assets/game-DslXvdd2.js","./assets/game-DueHPGHS.js","./assets/game-DwrqsgyQ.js","./assets/game-Dxdi36Bl.js","./assets/game-E8rsp4ga.js","./assets/game-G36eUZkx.js","./assets/game-JXxKi5si.js","./assets/game-K7fv_IGZ.js","./assets/game-LbN4uuOi.js","./assets/game-M07fl4KF.js","./assets/game-Okri_Sej.js","./assets/game-SRKeKcde.js","./assets/game-SZpajiLj.js","./assets/game-StOPgsy9.js","./assets/game-Tdn7_Ih4.js","./assets/game-Uu72jYeb.js","./assets/game-YFic-ObC.js","./assets/game-YbBCsy78.js","./assets/game-aZq1Phk6.js","./assets/game-aufYNHmW.js","./assets/game-cRjK0Bnb.js","./assets/game-ewOoOXWQ.js","./assets/game-gp2oaP-P.js","./assets/game-h0QQZYVh.js","./assets/game-h24K7e9B.js","./assets/game-jkNbkgEu.js","./assets/game-l2DOJ8eY.js","./assets/game-oqB4gyqc.js","./assets/game-qC_4FZbq.js","./assets/game-qgl9Dzcd.js","./assets/game-rXWu9N9w.js","./assets/game-sxIjQ0gz.js","./assets/game-t-EqpUTt.js","./assets/game-tuRBcTfM.js","./assets/game-uvbtDPxM.js","./assets/game-wlcMFKbE.js","./assets/game-xHAXaWTC.js","./assets/game-xoJLWqSZ.js","./assets/game-y5UPAvSM.js","./assets/game-y8YBClMw.js","./assets/gameSkins-DPKOa7Ym.js","./assets/guides-y7XehV-i.js","./assets/react-EV4rRv3L.js","./assets/soundSets-BbBkuu-T.js","./assets/spin-Cnqpf_xI.js","./assets/terms-DxDoX4V_.js","./assets/ui-DyIycq89.js","./assets/useCountdown-zJ_L_ehl.js","./assets/game-DPoCpSei.css","./assets/game-PqoHXDw_.css","./assets/index-B7Fb7EHe.css"];
const PREFIX = 'mrd-offline-games-';   // additiv3.github.io teilt sich den Cache mit anderen Apps → nur eigene löschen

/* Vorab laden in kleinen Päckchen (über 250 Dateien auf einmal überfordern schwaches Netz); was scheitert, wird einmal
   wiederholt. Fehlt danach noch etwas, holt cacheFirst() es beim ersten Öffnen des Spiels nach. */
function precache(cache, urls) {
  const failed = [];
  // Dateien unter assets/ tragen ihren Inhalt als Hash im Namen: Liegt eine schon im Vorrat der vorigen Version, wird sie
  // übernommen statt neu geladen – ein Update kostet so nur die wirklich geänderten Dateien.
  const known = (u) => (u.includes('/assets/') ? caches.match(u) : Promise.resolve(undefined));
  const one = (u) => known(u)
    .then((hit) => (hit ? cache.put(u, hit) : cache.add(new Request(u, { cache: 'reload' }))))
    .catch(() => { failed.push(u); });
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
