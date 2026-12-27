/* Bộ nghe tải một lần, chạy ngay trong máy: dùng khi trình duyệt không tự nhận giọng nói (nhất là iPhone).
   Tệp lớn nằm trong asr/ và được giữ bằng Cache API, tách khỏi bộ nhớ của sw.js. */
const ASR=(()=>{
  const BOX="gt-asr-1",FILES=[["asr/model.onnx",46419854],["asr/ort.wasm",14848852],["asr/tokens.txt",7000]],MB=61,all=FILES.reduce((n,f)=>n+f[1],0),url=f=>new URL(f,document.baseURI).href;
  let have=false,w=null,ready=null,busy=null,n=0;const wait=new Map();
  const get=k=>{try{return localStorage.getItem(k)}catch(e){return null}},set=(k,v)=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){}};
  const can=()=>typeof WebAssembly==="object"&&!!window.caches&&!!window.Worker&&!!(window.OfflineAudioContext||window.webkitOfflineAudioContext);
  const check=(async()=>{if(!can())return;try{if(!await caches.has(BOX))return;const c=await caches.open(BOX);have=(await Promise.all(FILES.map(f=>c.match(url(f[0]))))).every(Boolean)}catch(e){}})();
  /* tải từng tệp, báo phần trăm; tệp nào xong thì giữ luôn, mất mạng giữa chừng thì lần sau tải tiếp tệp còn thiếu */
  const load=step=>busy||=(async()=>{try{const c=await caches.open(BOX);let got=0;try{navigator.storage?.persist?.()}catch(e){}
    for(const[f,size]of FILES){const u=url(f);if(await c.match(u)){got+=size;step?.(got/all);continue}
      const r=await fetch(u,{cache:"no-store"});if(!r.ok)throw Error("tải "+r.status);const rd=r.body.getReader(),a=[];let m=0;for(;;){const{done,value}=await rd.read();if(done)break;a.push(value);m+=value.length;step?.(Math.min(1,(got+m)/all))}
      if(size>1e6&&m<size)throw Error("thiếu dữ liệu");await c.put(u,new Response(new Blob(a)));got+=size}
    have=true;set("gt:asr",null)}finally{busy=null}})();
  const ask=(o,move,ms)=>new Promise((ok,no)=>{const id=++n,t=setTimeout(()=>{wait.delete(id);no(Error("chậm"))},ms);wait.set(id,d=>{clearTimeout(t);wait.delete(id);d.err?no(Error(d.err)):ok(d)});w.postMessage({id,...o},move)});
  const stop=()=>{w?.terminate();w=null;ready=null};
  const start=()=>ready||=(async()=>{const c=await caches.open(BOX),[a,b,t]=await Promise.all(FILES.map(f=>c.match(url(f[0])))),model=await a.arrayBuffer(),wasm=await b.arrayBuffer(),tok=(await t.text()).trim();
    w=new Worker(`asr/worker.js?v=${window.VER||""}`,{type:"module"});w.onmessage=e=>wait.get(e.data.id)?.(e.data);w.onerror=()=>{for(const f of[...wait.values()])f({err:"worker"})};await ask({model,wasm,tok},[model,wasm],60000)})();
  /* đổi bản ghi về 16 kHz một kênh */
  async function wave(bl){const A=window.AudioContext||window.webkitAudioContext,O=window.OfflineAudioContext||window.webkitOfflineAudioContext,x=new A();let b;try{b=await x.decodeAudioData(await bl.arrayBuffer())}finally{x.close?.()}
    const o=new O(1,Math.max(1,Math.ceil(Math.min(60,b.duration)*16000)),16000),s=o.createBufferSource();s.buffer=b;s.connect(o.destination);s.start();return(await o.startRendering()).getChannelData(0)}
  /* chữ nghe được; null nếu bộ nghe chưa có hoặc hỏng. Dấu "đang chạy" còn sót lại nghĩa là máy hết bộ nhớ và trang bị đóng: hai lần thì thôi, không thử nữa */
  async function text(bl){if(!on())return null;const k=+get("gt:asr")||0;set("gt:asr",k+1);
    try{const x=await wave(bl);await start();const r=await ask({x},[x.buffer],30000);set("gt:asr",null);return r.text}catch(e){console.warn("ASR",e.message);stop();if(!/decod/i.test(e.name+e.message)&&k+1<2)set("gt:asr",k+1);return null}}
  const on=()=>have&&(+get("gt:asr")||0)<2;
  const drop=async()=>{stop();have=false;set("gt:asr",null);await caches.delete(BOX)};
  return{MB,can,check,load,text,on,drop,has:()=>have,busy:()=>!!busy,retry:()=>set("gt:asr",null),warm:()=>{if(on())start().catch(stop)}}})();
