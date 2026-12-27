/* Mở app và học lại các bài đã tải khi không có mạng. index.html quyết định phiên bản (?v=...). */
const C='tieng-anh-giao-tiep',HOME=new URL('./',self.location).href;
const font=u=>/(^|\.)fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.webmanifest','icon-192.png'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
async function put(req,res){const c=await caches.open(C),u=new URL(req.url);await c.put(req,res);
  if(u.search)for(const k of await c.keys(req,{ignoreSearch:true}))if(k.url!==req.url)await c.delete(k)}
const keep=(e,req,res)=>{if(res.ok||res.type==='opaque')e.waitUntil(put(req,res.clone()).catch(()=>{}));return res};
/* trang chính: ưu tiên bản mới, mạng chậm quá 4 giây thì dùng bản trong máy */
async function page(e){const net=fetch(e.request).then(r=>keep(e,new Request(HOME),r));e.waitUntil(net.catch(()=>{}));
  const old=await(await caches.open(C)).match(HOME);
  return old?Promise.race([net.then(r=>r.ok?r:old),new Promise(ok=>setTimeout(()=>ok(old),4000))]).catch(()=>old):net}
async function file(e){const c=await caches.open(C),hit=await c.match(e.request);if(hit)return hit;
  try{return keep(e,e.request,await fetch(e.request))}catch(x){const o=await c.match(e.request,{ignoreSearch:true});if(o)return o;throw x}}
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
  if(e.request.method!=='GET'||/quan-ly\.html$|\.ics$|\/asr\/.*\.(onnx|wasm|txt)$/.test(u.pathname)||!(u.href.startsWith(HOME)||font(u)))return;
  e.respondWith(e.request.mode==='navigate'?page(e):file(e))});
