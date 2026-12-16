// 離線快取：網頁用「先連網、失敗用快取」，圖片／程式／模型用「先快取、沒有再下載並存起來」
const CACHE='face-games-v1';
const PRECACHE=['games.html','blink.html','eater.html','gomoku.html','index.html','manifest.json','icon-192.png','icon-512.png','icon-180.png','eater-assets/atubo0.webp','eater-assets/atubo1.webp','eater-assets/atubo2.webp','eater-assets/bg.webp','eater-assets/bodies.json','eater-assets/caishen0.webp','eater-assets/caishen1.webp','eater-assets/caishen2.webp','eater-assets/dog0.webp','eater-assets/dog1.webp','eater-assets/dog2.webp','eater-assets/duck0.webp','eater-assets/duck1.webp','eater-assets/duck2.webp','eater-assets/f_burger.webp','eater-assets/f_chicken.webp','eater-assets/f_cupcake.webp','eater-assets/f_donut.webp','eater-assets/f_dumpling.webp','eater-assets/f_hotdog.webp','eater-assets/f_icecream.webp','eater-assets/f_pizza.webp','eater-assets/f_riceball.webp','eater-assets/f_strawberry.webp','eater-assets/f_sushi.webp','eater-assets/f_watermelon.webp','eater-assets/fish0.webp','eater-assets/fish1.webp','eater-assets/fish2.webp','eater-assets/g_monocle.webp','eater-assets/g_round.webp','eater-assets/g_star.webp','eater-assets/g_sun.webp','eater-assets/items.json','eater-assets/princess0.webp','eater-assets/princess1.webp','eater-assets/princess2.webp','eater-assets/samurai0.webp','eater-assets/samurai1.webp','eater-assets/samurai2.webp','eater-assets/snowman0.webp','eater-assets/snowman1.webp','eater-assets/snowman2.webp','eater-assets/soldier0.webp','eater-assets/soldier1.webp','eater-assets/soldier2.webp','eater-assets/tee0.webp','eater-assets/tee1.webp','eater-assets/tee2.webp','eater-assets/warrior0.webp','eater-assets/warrior1.webp','eater-assets/warrior2.webp','eater-assets/wizard0.webp','eater-assets/wizard1.webp','eater-assets/wizard2.webp'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>Promise.all(PRECACHE.map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const req=e.request;if(req.method!=='GET')return;
  const url=new URL(req.url);
  if(url.searchParams.has('nc'))return; // 版本檢查一律走網路
  const isPage=req.mode==='navigate'||(url.origin===location.origin&&url.pathname.endsWith('.html'));
  if(isPage){
    e.respondWith(fetch(req).then(r=>{if(r.ok){const cp=r.clone();caches.open(CACHE).then(c=>c.put(url.origin+url.pathname,cp))}return r})
      .catch(()=>caches.match(url.origin+url.pathname).then(r=>r||caches.match(req,{ignoreSearch:true}))));
    return;
  }
  if(url.origin===location.origin){
    // 同網站的圖片／程式：先用快取（忽略 ?v=），背景更新
    const key=url.origin+url.pathname;
    e.respondWith(caches.open(CACHE).then(c=>c.match(key).then(hit=>{
      const net=fetch(req).then(r=>{if(r.ok)c.put(key,r.clone());return r});
      if(hit){net.catch(()=>{});return hit}
      return net;
    })));
    return;
  }
  if(!/storage\.googleapis\.com|cdn\.jsdelivr\.net|fonts\.(googleapis|gstatic)\.com/.test(url.host))return;
  e.respondWith(caches.match(req).then(hit=>hit||fetch(req).then(r=>{if(r.ok||r.type==='opaque'){const cp=r.clone();caches.open(CACHE).then(c=>c.put(req,cp))}return r})));
});
