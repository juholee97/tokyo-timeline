// 오프라인 지원: 앱 셸 + 암호화 티켓 + pdf.js 를 캐시. (구글 지도 타일/경로는 온라인 필요)
const V='tl-v18',CORE=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','config.js','tickets.enc.json','lib/pdf.min.js','lib/pdf.worker.min.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(CORE.map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;
 const fresh=r.mode==='navigate'||/\/(index\.html|config\.js|tickets\.enc\.json)$/.test(u.pathname)||u.pathname.endsWith('/');
 const put=res=>{if(res&&res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp));}return res;};
 if(fresh){e.respondWith(fetch(r).then(put).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('index.html'))));}
 else{e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>{const n=fetch(r).then(put).catch(()=>m);return m||n;}));}
});
