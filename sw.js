/* 1 Milliarden Offline Games – Service Worker: offline spielbar, online immer die neueste Version.
   Vorlage: das Plugin "mrd-pwa" in vite.config.ts setzt Cache-Name und Vorab-Liste ein und schreibt dist/sw.js. */
const CACHE = 'mrd-offline-games-9f7f7b5';
const PRECACHE = ["./","./index.html","./manifest.webmanifest","./icons/icon-180.png","./icons/icon-192.png","./icons/icon-512-maskable.png","./icons/icon-512.png","./assets/index-CTbjtycG.js","./assets/BackupSheet-CnpJQzlB.js","./assets/BonusSheet-DITOCZDt.js","./assets/ChallengesSheet-h1HdJksY.js","./assets/PlayingCard-DM-ffpHc.js","./assets/ShopSheet-BkJf2JjH.js","./assets/StatsSheet-BJKBOdew.js","./assets/backend-DUVOWSrZ.js","./assets/ballLooks-DEw97Tl-.js","./assets/canvasGame-BXOl5J8L.js","./assets/canvasMenu-FN3EhjM2.js","./assets/cosmetics-B59z6Phw.js","./assets/firebaseBackend-VLZ8jQrg.js","./assets/fitWorld-kOZbmpb_.js","./assets/game--FfL5tSn.js","./assets/game--srG_lzD.js","./assets/game-0vYxiE1J.js","./assets/game-1dvx41Le.js","./assets/game-35mrM0Wj.js","./assets/game-5v7R4GJU.js","./assets/game-6EwnskkD.js","./assets/game-6yVj6e9y.js","./assets/game-7JZFSJu_.js","./assets/game-B-N6EyKd.js","./assets/game-B-VScraS.js","./assets/game-B0t2TaXG.js","./assets/game-B1JH9TCC.js","./assets/game-B1UDdyTe.js","./assets/game-B2BJ6Uc_.js","./assets/game-B2SPqERz.js","./assets/game-B40y1aVQ.js","./assets/game-B5e5uhvV.js","./assets/game-B5snu6OI.js","./assets/game-B9tEy4Fv.js","./assets/game-BAb39P06.js","./assets/game-BC0TyGEf.js","./assets/game-BFEBt2yd.js","./assets/game-BFelUCUR.js","./assets/game-BIQB4df5.js","./assets/game-BJMA9Azp.js","./assets/game-BLA6yy7M.js","./assets/game-BLbu-I54.js","./assets/game-BLqa38XV.js","./assets/game-BNdaPPL_.js","./assets/game-BOLjs2qE.js","./assets/game-BS7eLSFf.js","./assets/game-BTc_wrHC.js","./assets/game-BUV3GVLP.js","./assets/game-BXFCjvXW.js","./assets/game-BXZKXwB8.js","./assets/game-BXuaZwS_.js","./assets/game-BbNBRgct.js","./assets/game-BeogN7As.js","./assets/game-BeuXKcDI.js","./assets/game-Bg7o-t4C.js","./assets/game-BgKdNKBh.js","./assets/game-Bgw92Bkv.js","./assets/game-Bk_Ia2ll.js","./assets/game-Bo_P9slt.js","./assets/game-Bq1oEYkd.js","./assets/game-BqiqM1jz.js","./assets/game-BrIV5EWh.js","./assets/game-BricKKdH.js","./assets/game-BvDz5POn.js","./assets/game-BwU_fBds.js","./assets/game-BxlQoepm.js","./assets/game-C4XzPF_f.js","./assets/game-C6cCmdSY.js","./assets/game-C8qz2seh.js","./assets/game-CFvJ8dmp.js","./assets/game-CFyZioXU.js","./assets/game-CIc3K8k-.js","./assets/game-CJR2PH6U.js","./assets/game-CLUw9Fkd.js","./assets/game-CNcXtbIc.js","./assets/game-CNyNIQ1I.js","./assets/game-CPYa7LAT.js","./assets/game-CU2NVQYD.js","./assets/game-CZ4tf2Cz.js","./assets/game-C_pFppVo.js","./assets/game-Cc4uRqhM.js","./assets/game-Ccbj2m3S.js","./assets/game-CcguFGAG.js","./assets/game-CdGHjByf.js","./assets/game-CdUd2jHi.js","./assets/game-CdnXKjRM.js","./assets/game-CdtcnViK.js","./assets/game-CdxClmz0.js","./assets/game-Ce6-Uodn.js","./assets/game-CeBwMy7h.js","./assets/game-Cfc_PVdf.js","./assets/game-ChQ6V_q6.js","./assets/game-ClVq-YuF.js","./assets/game-CmQHN9k1.js","./assets/game-CmWLRHxo.js","./assets/game-CmtVlKhD.js","./assets/game-Cou9dVPy.js","./assets/game-CrwP3KK-.js","./assets/game-Cu36fEC8.js","./assets/game-CuV5FPDa.js","./assets/game-CwLVcyv0.js","./assets/game-CyYF2-Qw.js","./assets/game-D-dJ3dYb.js","./assets/game-D0ozzrFv.js","./assets/game-D13Mvhz_.js","./assets/game-D1gXsJ0G.js","./assets/game-D2LJq56K.js","./assets/game-D4t_11jo.js","./assets/game-D70gTw7X.js","./assets/game-D8L-4ndO.js","./assets/game-DAENiwiS.js","./assets/game-DDrb0qu1.js","./assets/game-DHfodXnb.js","./assets/game-DLCYgWGf.js","./assets/game-DN1tVAry.js","./assets/game-DSROKd3D.js","./assets/game-DTXYDoeF.js","./assets/game-DUO_qP0m.js","./assets/game-DVdZIG5d.js","./assets/game-DX9Raeen.js","./assets/game-DXgXthnw.js","./assets/game-DeTuzUvA.js","./assets/game-Df2bnQ1P.js","./assets/game-Dh-3xm0W.js","./assets/game-DlL8aMRH.js","./assets/game-DmaIvmnF.js","./assets/game-DnnHiU6y.js","./assets/game-Dq7-6IR7.js","./assets/game-Dr9jyfuc.js","./assets/game-Dr9mvlw-.js","./assets/game-DtTrSaBr.js","./assets/game-Du_ZIhvi.js","./assets/game-Durbo1V7.js","./assets/game-DxNzpS41.js","./assets/game-DybcRs-T.js","./assets/game-Dz3q6q-A.js","./assets/game-HqCZXBKx.js","./assets/game-JSbTLc9C.js","./assets/game-Jd1al1qh.js","./assets/game-L2Spol4r.js","./assets/game-LKrSw23v.js","./assets/game-M_D_Ck9l.js","./assets/game-P9ed3IQW.js","./assets/game-PF_oAsGf.js","./assets/game-PmImKuZL.js","./assets/game-XJWxHZty.js","./assets/game-YRL8GNe5.js","./assets/game-cP5fehoz.js","./assets/game-ceQ-rK-d.js","./assets/game-d3sWtls4.js","./assets/game-h-MuVZsj.js","./assets/game-iErFwVYL.js","./assets/game-kpOyaap6.js","./assets/game-lQ9CPnl4.js","./assets/game-orDRwgIy.js","./assets/game-pU-w6NNA.js","./assets/game-py2m8fjh.js","./assets/game-qmg4VceD.js","./assets/game-u-WHI2z7.js","./assets/game-urvI_fqx.js","./assets/game-vXEnIKRo.js","./assets/game-wMiLcALc.js","./assets/game-xugdkgCC.js","./assets/game-yhidt5In.js","./assets/game-z-zxZ7HP.js","./assets/game-zct70kJr.js","./assets/gameSkins-fV2j5iU0.js","./assets/guards-BRQZjza9.js","./assets/guides-DdLuuMSQ.js","./assets/hud-DEzVG6Zm.js","./assets/jsx-runtime-DLNB9Qsn.js","./assets/moveFeed-BVgVsXqu.js","./assets/reactGame-DJfo61Ed.js","./assets/rng-CF0hxTOu.js","./assets/search-PBNH6H8g.js","./assets/soundSets-BbBkuu-T.js","./assets/spin-Cnqpf_xI.js","./assets/storage-FhXF3ulx.js","./assets/swapDuel-B9_GYR4y.js","./assets/turns-DmrQ0Sda.js","./assets/ui-CsLMe9JX.js","./assets/useCoopGame-BMN2zvnt.js","./assets/useCountdown-48T6VYL6.js","./assets/useElementSize-0Ho7WBKh.js","./assets/useHints-C6cZiAct.js","./assets/useOnlineMatch-Bob-ZOVe.js","./assets/game-DPoCpSei.css","./assets/game-PqoHXDw_.css","./assets/index-DpwB5DQH.css"];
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
