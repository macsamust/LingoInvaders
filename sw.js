/* Español Invaders service worker: offline play. Bump VERSION on each release. */
const VERSION='esinv-v24';
const CORE=['./','./index.html','./manual.html','./docs/buttons.png','./docs/game.png','./docs/landing.png','./docs/huge.png','./docs/lens.png','./docs/menu.png','./docs/settings_panel.png','./docs/themes.png','./docs/languages.png','./docs/nihongo.png','./docs/deutsch.png','./docs/hangugeo.png','./docs/italiano.png','./lang/it.js','./lang/pt.js','./lang/fr.js','./lang/ja.js','./lang/de.js','./lang/ko.js','./lang/ar.js','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./apple-touch-icon.png'];
self.addEventListener('install',e=>{
  e.waitUntil(caches.open(VERSION).then(c=>Promise.all(CORE.map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET')return;
  const u=new URL(r.url);
  const font=u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com';
  if(u.origin!==location.origin&&!font)return;
  if(r.mode==='navigate'){
    // network first so players get new releases, cached copy when offline
    const key=/manual\.html$/.test(u.pathname)?'./manual.html':'./index.html';
    e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(VERSION).then(c=>c.put(key,cp));return res}).catch(()=>caches.match(key).then(m=>m||caches.match('./index.html')||caches.match('./'))));
    return;
  }
  // everything else (icons, manifest, fonts): cache first, fill in the background
  e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res&&(res.ok||res.type==='opaque')){const cp=res.clone();caches.open(VERSION).then(c=>c.put(r,cp))}return res})));
});
