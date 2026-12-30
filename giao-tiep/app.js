{
/* ---------- Tiện ích ---------- */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],app=$("#app"),root=document.documentElement;
const esc=s=>String(s??"").replace(/[<>&"']/g,c=>`&#${c.charCodeAt(0)};`);
const ls={g:k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},s:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}},d:k=>{try{localStorage.removeItem(k)}catch(e){}}};
const day=(d=new Date())=>d.toLocaleDateString("sv-SE",{timeZone:"Asia/Ho_Chi_Minh"});
const add=(s,n)=>{const d=new Date(s+"T12:00:00Z");d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10)};
const monday=()=>{const t=day();return add(t,-((new Date(t+"T12:00:00Z").getUTCDay()+6)%7))};
const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
let tt;const toast=t=>{$("#toast").textContent=t;clearTimeout(tt);tt=setTimeout(()=>$("#toast").textContent="",3200)};
const I={home:'<path d="M4 5h16v11H10l-5 4v-4H4z"/>',rev:'<path d="M4 12a8 8 0 0 1 14-5l2 2M20 4v5h-5M20 12a8 8 0 0 1-14 5l-2-2M4 20v-5h5"/>',sos:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.500"/><path d="m5.600 5.600 4 4m4.800 4.800 4 4m0-12.800-4 4m-4.800 4.800-4 4"/>',me:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 4-7 8-7s7 2 8 7"/>',x:'<path d="m6 6 12 12M18 6 6 18"/>',ok:'<path d="m5 13 4 4L19 7"/>',play:'<path d="M4 9v6h4l5 4V5L8 9zM16.500 8.500a5 5 0 0 1 0 7M19 6a9 9 0 0 1 0 12"/>',slow:'<path d="M12 7v5l3 2"/><circle cx="12" cy="12" r="9"/>',mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',stop:'<rect x="7" y="7" width="10" height="10" rx="1"/>',fire:'<path d="M12 3c1 4 6 6 6 11a6 6 0 0 1-12 0c0-2 1-4 2-5 0 2 1 3 2 3 1-3 0-6 2-9z"/>',chat:'<path d="M3 5h12v8H8l-3 3v-3H3zM18 9h3v8h-2v3l-3-3h-5v-2"/>',bolt:'<path d="M13 3 5 14h6l-1 7 8-11h-6z"/>',bulb:'<path d="M9 18h6M10 21h4M8 14a6 6 0 1 1 8 0c-1 1-1 2-1 2H9s0-1-1-2z"/>',find:'<circle cx="11" cy="11" r="6"/><path d="m16 16 5 5"/>',down:'<path d="m6 9 6 6 6-6"/>',eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',rest:'<path d="M20 14A8 8 0 1 1 10 4a6 6 0 0 0 10 10z"/>'};
const em=ART.em,ic=n=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${I[n]||n}</svg>`;
/* màu và hình của từng chặng */
const UC=["#1c5a94","#17688f","#2a5fa6","#1a5387","#24699c","#1b6a88","#2b5a9c","#1c5a94","#20508a","#17688f","#2a5fa6","#1a5387","#24699c","#1b6a88","#20508a","#2b5a9c"];
const LES=DATA.flatMap((u,i)=>u.l.map((_,j)=>`${i+1}-${j+1}`)),ALL=DATA.flatMap((u,i)=>[1,2,3,4,5].map(j=>`${i+1}-${j}`));
const get=id=>{const[a,b]=id.split("-").map(Number);return{u:DATA[a-1],a,b,l:DATA[a-1].l[b-1]}};
/* topic: chủ đề đang học, dùng cho tranh bên trái trên máy tính */
let topic=1;const tint=a=>{topic=a||1;root.style.setProperty("--c",UC[topic-1])};
/* mỗi chủ đề một màu: bước 7 trên vòng 16 màu để hai chủ đề cạnh nhau khác hẳn */
const hue=a=>`--h:${((a-1)*7%16)*22.5}`;

/* ---------- Tiến độ ---------- */
const fresh=()=>({v:1,done:{},days:[],srs:{},m:{},said:0,rv:0,c:{},fx:0,q:{},wk:{},start:1,why:"",nick:"",set:{},my:{},vq:{},pr:{h:[],g:{}},pw:{},nh:{},td:{},mn:[],fb:{},er:{},pl:{},tn:{},ct:{},st:{},nm:"",t:0});
let me=ls.g("gt:me"),S=null;
const key=()=>"gt:s:"+(me?me.mail:"khach");
const max=(a,b)=>Math.max(a||0,b||0);
/* gộp hai bản tiến độ, không bao giờ làm mất bài đã học */
function join(a,b){
  if(!a||!b)return{...fresh(),...(a||b||{})};
  const n=(a.t||0)>=(b.t||0)?a:b,o={...fresh(),...n};
  o.done={...b.done};for(const k in a.done){const x=a.done[k],y=b.done[k];o.done[k]=y&&(y.at||0)>(x.at||0)?y:x}
  o.days=[...new Set([...(a.days||[]),...(b.days||[])])].sort();
  o.srs={...b.srs};for(const k in a.srs){const x=a.srs[k],y=b.srs[k];o.srs[k]=!y||(x[2]||0)>=(y[2]||0)?x:y}
  o.m={...b.m,...a.m};o.said=max(a.said,b.said);o.rv=max(a.rv,b.rv);o.fx=max(a.fx,b.fx);
  o.c={...b.c};for(const k in a.c)o.c[k]=max(a.c[k],(b.c||{})[k]);
  o.my={...b.my};for(const k in a.my){const x=a.my[k],y=o.my[k];o.my[k]=y&&(y.at||0)>(x.at||0)?y:x}
  o.vq={...b.vq};for(const k in a.vq)o.vq[k]=max(a.vq[k],(b.vq||{})[k]);
  for(const f of["nh","td","pl"]){o[f]={...b[f]};for(const k in a[f])o[f][k]=max(a[f][k],(b[f]||{})[k])}
  /* phát âm: lịch sử điểm gộp theo thời điểm, nhóm âm và từ hay sai lấy bản mới hơn (số cuối là thời điểm) */
  const newer=(x={},y={})=>{const z={...y};for(const k in x)z[k]=z[k]&&z[k].at(-1)>x[k].at(-1)?z[k]:x[k];return z};
  o.pr={h:[...new Map([...(a.pr?.h||[]),...(b.pr?.h||[])].map(x=>[x.at(-1),x])).values()].sort((x,y)=>x.at(-1)-y.at(-1)).slice(-30),g:newer(a.pr?.g,b.pr?.g)};o.pw=newer(a.pw,b.pw);o.er=newer(a.er,b.er);o.st=newer(a.st,b.st);
  /* mức nói theo tháng: [ngày, giây có nói, từ mỗi phút, lần ngừng, từ liền mạch, mức, chặng, thời điểm]. Lời góp ý của cô: {lúc gửi: [tên bài, lời góp ý, lúc góp ý, đã xem]} */
  o.mn=[...new Map([...(a.mn||[]),...(b.mn||[])].map(x=>[x.at(-1),x])).values()].sort((x,y)=>x.at(-1)-y.at(-1)).slice(-60);
  o.fb={...b.fb};for(const k in a.fb){const y=o.fb[k];o.fb[k]=y&&(y[2]>a.fb[k][2]||y[2]===a.fb[k][2]&&y[3])?y:a.fb[k]}for(const k of Object.keys(o.fb).sort((x,y)=>y-x).slice(20))delete o.fb[k];
  /* bản ghi ngày đầu, ngày 7, ngày 30: {mốc: [ngày, giây, từ mỗi phút, lần ngừng, từ liền mạch, thời điểm]}, giữ lần sớm nhất. Giấy chứng nhận: {số thứ tự: [ngày, 4 chặng, số câu đã nói]} */
  o.tn={...b.tn};for(const k in a.tn){const x=a.tn[k],y=o.tn[k];if(!y||x[0]<y[0]||x[0]===y[0]&&x[5]>y[5])o.tn[k]=x}
  o.ct={...b.ct};for(const k in a.ct)if(!o.ct[k]||a.ct[k][0]<o.ct[k][0])o.ct[k]=a.ct[k];
  if(a.q?.d&&a.q.d===b.q?.d)o.q={...a.q,...b.q};
  o.wk={...b.wk};for(const k in a.wk)o.wk[k]=max(a.wk[k],(b.wk||{})[k]);
  return o}
S=join(ls.g(key()));
let state="",timer,busy=false,VO=null,dirty=false,sent=0,bd="";
/* máy lưu ngay từng bước; Firebase chỉ ghi nhiều nhất 45 giây một lần, cộng lúc xong bài và lúc rời trang, để ở trong hạn mức miễn phí */
const soon=ms=>{clearTimeout(timer);if(me)timer=setTimeout(sync,ms)};
function save(){S.t=Date.now();dirty=true;ls.s(key(),S);soon(Math.max(1500,sent+45e3-Date.now()))}
async function sync(){
  if(!me)return;if(busy){soon(3000);return}busy=true;const who=me.mail;let was=dirty;
  try{const u=await CLOUD.user();if(!u||u.mail!==who){state="out";return}
    const r=await CLOUD.pull(u);if(!me||me.mail!==who)return;
    was=dirty;S=join(S,r);ls.s(key(),S);sent=Date.now();const k=streak(),n=ALL.filter(x=>S.done[x]).length;
    if(was||JSON.stringify(S)!==JSON.stringify(r)){dirty=false;await CLOUD.push(u,S,{done:n,said:S.said,talks:mainTalks(),streak:k.n,last:S.days.at(-1)||"",days:S.days.slice(-60),week:S.wk[monday()]||0})}
    const row={nick:S.nick,w:monday(),xp:Math.min(20000,S.wk[monday()]||0)},bk=JSON.stringify(row);if(S.nick&&bk!==bd)await CLOUD.board(u,row).then(()=>bd=bk,()=>{});
    state="ok";if(!VO)loadVoice(u)}
  catch(e){dirty=dirty||was;state=e.code==="permission-denied"?"rules":"local"}
  finally{busy=false;const e=$("#sync");if(e)e.textContent=syncText()}}
const syncText=()=>({ok:"Đã lưu theo Gmail của bạn.",out:"Phiên đăng nhập đã hết. Đăng nhập lại để lưu theo Gmail.",rules:"Đang lưu trên máy này. Phần lưu theo Gmail chưa được giáo viên bật.",local:"Đang lưu trên máy này, có mạng sẽ tự đồng bộ."})[state]||"Đang đồng bộ…";
/* chuỗi ngày: cứ 5 ngày học được tặng 1 ngày nghỉ, giữ tối đa 2. Nghỉ có phép thì chuỗi không đứt. */
function streak(){
  const D=new Set(S.days),t=day();let n=0,c=0,fz=0,best=0;const rest=new Set();
  if(S.days.length)for(let d=S.days[0];d<=t;d=add(d,1)){
    if(D.has(d)){n++;c++;if(c%5===0)fz=Math.min(2,fz+1)}
    else if(d<t){if(fz&&n){fz--;rest.add(d)}else{n=0;c=0}}
    best=Math.max(best,n)}
  return{n,fz,best,rest,today:D.has(t),D}}
function studied(xp){const t=day(),w=monday(),first=!S.days.includes(t);if(first)S.days.push(t);S.wk={[w]:(S.wk[w]||0)+xp};save();return first}
/* số cuộc trò chuyện trong lộ trình; mã trên 100 là gói theo nghề */
const mainTalks=()=>Object.keys(S.c).filter(k=>+k<=CALLS.length).length;
/* ba việc trong ngày: l bài mới, r ôn câu, t trò chuyện hoặc phản xạ */
const mark=k=>{if(S.q.d!==day())S.q={d:day()};S.q[k]=1};const did=k=>S.q.d===day()&&!!S.q[k];
/* câu vừa học hôm nay, chưa tới hạn: ôn nhanh cho nhớ, không đổi lịch ôn */
const newly=()=>Object.keys(S.srs).filter(k=>k[1]!==":"&&S.srs[k][0]===0&&S.srs[k][1]>day()&&day(new Date(S.srs[k][2]))===day()&&phrase(k)).sort((a,b)=>S.srs[b][2]-S.srs[a][2]).slice(0,5);
const due=()=>Object.keys(S.srs).filter(k=>S.srs[k][1]<=day()&&phrase(k));
/* khóa ôn: "1-2-0" là câu trong bài, "w:gift" là từ đã lưu, "f:3-12" là thẻ từ vựng (chủ đề 3, từ thứ 12), "m:3" là câu tự soạn; bậc âm nghĩa là đã bỏ lưu */
/* thẻ từ vựng theo khóa "3-12": [chủ đề, thứ tự, [từ, nghĩa]] */
const fcard=x=>{const[a,i]=x.split("-").map(Number),c=CARDS[a-1]?.[i];return c&&[a,i,[c[0],c[2]]]};
const phrase=k=>{if(k[1]===":"){const x=k.slice(2);return S.srs[k]?.[0]<0?null:k[0]==="w"?Object.hasOwn(DICT,x)?[x,DICT[x]]:null:k[0]==="f"?fcard(x)?.[2]:mySay(+x)}const[a,b,c]=k.split("-").map(Number);return DATA[a-1]?.l[b-1]?.p[c]};
const learn=k=>{S.srs[k]=[0,add(day(),1),Date.now()];save()},kept=k=>S.srs[k]?.[0]>=0;
/* câu tự soạn: ghép khung câu với từ đã điền, trả về [tiếng Anh, tiếng Việt] */
const opts=o=>o.split("|").map(x=>x.split("=")),low=x=>x.trim().toLowerCase();
const fill=(t,v)=>{let i=0;return t.replace(/___/g,()=>v[i++]?.trim()||"_____")};
const build=(F,v)=>{const w=v.map((x,i)=>opts(F[2][i]).find(o=>low(o[0])===low(x))?.[1]??x);return[fill(F[0],v),fill(F[1],F[3]?F[3].map(i=>w[i]):w)]};
const mySay=i=>{const o=S.my[i],F=o&&MY[i]?.f[o.f];return F?build(F,o.v):null};
const nextId=()=>{const i=ALL.indexOf(`${S.start}-1`);return[...ALL.slice(i),...ALL.slice(0,i)].find(k=>!S.done[k])};
const stamps=()=>DATA.map((_,i)=>[1,2,3,4,5].every(j=>S.done[`${i+1}-${j}`]));
const BADGES=()=>{const n=LES.filter(k=>S.done[k]).length,k=streak().best,s=stamps().filter(Boolean).length,m=Object.keys(S.m).length;return[
  ["Mở lời","Xong bài đầu tiên",n,1],["Nói trăm câu","Nói thành tiếng 100 câu",S.said,100],["Nói nghìn câu","Nói thành tiếng 1000 câu",S.said,1000],
  ["Ba ngày liền","Chuỗi 3 ngày",k,3],["Một tuần bền bỉ","Chuỗi 7 ngày",k,7],["Thành thói quen","Chuỗi 30 ngày",k,30],
  ["Bước ra đời thật","Làm 5 nhiệm vụ ngoài đời",m,5],["Dám bắt chuyện","Xong 3 cuộc trò chuyện thật",Object.keys(S.c).length,3],["Gặp ai cũng nói được",`Xong cả ${CALLS.length} cuộc trò chuyện`,mainTalks(),CALLS.length],["Phản xạ nhanh","Bật ra 30 câu trước khi hết giờ",S.fx,30],["Nhớ lâu","Ôn đúng 50 câu",S.rv,50],["Con dấu đầu tiên","Xong 1 chặng",s,1],["Nửa đường",`Xong ${DATA.length/2} chặng`,s,DATA.length/2],["Nói được ngay",`Xong ${DATA.length} chặng`,s,DATA.length]]};
const MEDAL=["1f5e3","1f4af","1f3a4","1f525","1f31f","1f451","1f30d","1f91d","1f3c5","26a1","1f9e0","1f6c2","26f0","1f3c6"];
const won=()=>new Set(BADGES().filter(b=>b[2]>=b[3]).map(b=>b[0]));

/* ---------- Âm thanh ---------- */
const au=new Audio();let cur=0;const packs={};
const pack=f=>packs[f]??=fetch(`audio/${f}.json?v=${VER}`).then(r=>{if(!r.ok)throw 0;return r.json()}).catch(e=>{delete packs[f];throw e});
function hush(){cur++;au.pause();try{speechSynthesis.cancel()}catch(e){}}
async function play(f,k,slow,rate=1){
  hush();const n=cur;
  try{const p=await pack(f);if(n!==cur)return false;
    au.src="data:audio/mpeg;base64,"+p[k];au.defaultPlaybackRate=au.playbackRate=slow?.7:S.set.slow?.85:rate;await au.play();
    return await new Promise(r=>{const end=()=>{au.removeEventListener("ended",end);au.removeEventListener("pause",end);r(n===cur)};au.addEventListener("ended",end);au.addEventListener("pause",end)})}
  catch(e){if(n===cur&&e?.name!=="NotAllowedError"&&e?.name!=="AbortError")toast("Chưa tải được giọng đọc. Kiểm tra mạng rồi bấm nghe lại.");return false}}
/* giọng của trình duyệt, chỉ dùng cho câu người học tự soạn */
function speak(t){
  hush();const X=window.speechSynthesis;if(!X){toast("Máy này chưa đọc được câu tự soạn. Bạn đọc to theo chữ nhé.");return}
  const v=X.getVoices().filter(x=>/^en[-_]US/i.test(x.lang)),u=new SpeechSynthesisUtterance(t);u.lang="en-US";u.rate=S.set.slow?.8:.95;const g=v.find(x=>/natural|google|samantha|ava|aaron/i.test(x.name))||v[0];if(g)u.voice=g;X.speak(u)}
/* giọng đọc từ lẻ nằm trong 48 gói nhỏ audio/w0 đến w47 */
const shard=w=>"w"+[...w].reduce((n,c)=>(n*31+c.charCodeAt(0))%48,7);
const word=w=>pack(shard(w)).then(p=>p[w]?play(shard(w),w):speak(w),()=>speak(w));
/* tiếng báo ngắn khi làm đúng, tắt được trong Cài đặt */
let ac;const ding=(n=[660,990])=>{if(S.set.mute)return;try{ac??=new(window.AudioContext||window.webkitAudioContext)();ac.resume();n.forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+i*.1;o.type="sine";o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.12,t+.015);g.gain.exponentialRampToValueAtTime(.001,t+.32);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+.35)})}catch(e){}};
const sndBtns=(f,k)=>`<button data-p="${f}|${k}">${ic("play")}Nghe</button><button data-p="${f}|${k}|1">${ic("slow")}Chậm</button>`;
app.addEventListener("click",e=>{const b=e.target.closest("[data-p]");if(b){const[f,k,s]=b.dataset.p.split("|");play(f,k,s)}});

app.addEventListener("click",e=>{const b=e.target.closest("[data-say]");if(b)speak(b.dataset.say)});

/* ---------- Chạm vào từ để xem nghĩa ---------- */
const TOK=/\p{L}+(?:['’-]\p{L}+)*/gu,toks=t=>(t.replace(/’/g,"'").toLowerCase().match(TOK)||[]);
let CH;const chunks=()=>CH??=WORDS.flat().flatMap(opts).map(([e,v])=>[e.replace(/\s*(\.\.\.|…)\s*$/,""),v,toks(e)]).filter(x=>x[2].length>1&&!/\.\.\.|…/.test(x[0]));
/* tìm từ nằm đúng dưới ngón tay bằng khung của từng từ, chạy giống nhau trên mọi trình duyệt */
function wordAt(el,x,y){
  const tw=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),all=[];let n,hit=-1,box;
  while(n=tw.nextNode()){if(n.parentElement.closest("[lang]")!==el)continue;
    for(const m of n.data.matchAll(TOK)){all.push(m[0]);if(hit>=0)continue;const g=document.createRange();g.setStart(n,m.index);g.setEnd(n,m.index+m[0].length);
      for(const b of g.getClientRects())if(x>=b.left-3&&x<=b.right+3&&y>=b.top-3&&y<=b.bottom+3){hit=all.length-1;box=b;break}}}
  return hit<0?null:{w:all[hit],i:hit,all:all.map(t=>t.toLowerCase().replace(/’/g,"'")),box}}
const shut=()=>$("#wp")?.remove();
/* chỉ dẫn cho người mới, tự biến mất sau lần đầu bấm vào một từ */
const tipw=()=>S.set.tw?"":`<p class="tipw">${em("1f446")}<span>Không hiểu từ nào thì <b>bấm vào từ đó</b> để xem nghĩa.</span></p>`;
document.addEventListener("click",e=>{
  if(e.target.closest("#wp"))return;shut();const el=e.target.closest("[lang=en]");if(!el||el.matches("input")||el.closest(".opts,.res,.syls")||el.querySelector("u"))return;
  const h=wordAt(el,e.clientX,e.clientY),d=h&&look(h.w);if(!d)return;
  const w=h.w.toLowerCase().replace(/’/g,"'"),k="w:"+d[0],c=chunks().filter(([,,t])=>{for(let i=Math.max(0,h.i-t.length+1);i<=h.i;i++)if(t.every((q,j)=>q===h.all[i+j]))return true}).sort((a,b)=>b[2].length-a[2].length)[0];
  const p=document.createElement("div");p.id="wp";p.setAttribute("role","dialog");p.setAttribute("aria-label","Nghĩa của từ "+w);
  p.innerHTML=`<p><b>${esc(w)}</b>${d[0]!==w?`<small>từ gốc: ${esc(d[0])}</small>`:""}</p><p>${esc(d[1])}</p>${c?`<p class="cum"><b>${esc(c[0])}</b>${esc(c[1])}</p>`:""}<div class="row"><button>${ic("play")}Nghe từ</button><button></button></div>`;
  document.body.append(p);if(!S.set.tw){S.set.tw=1;save();$$(".tipw").forEach(x=>x.remove())}const[a,b]=$$("button",p),lab=()=>{b.textContent=kept(k)?"Đã lưu":"Lưu từ này";b.classList.toggle("sel",kept(k))};lab();
  a.onclick=()=>word(w);b.onclick=()=>{if(kept(k)){S.srs[k]=[-1,"9999-12-31",Date.now()];save()}else{learn(k);ding();toast("Đã lưu vào Sổ của tôi. Mai app sẽ hỏi lại từ này.")}lab()};
  const W=p.offsetWidth,H=p.offsetHeight,v=document.documentElement.clientWidth;p.style.left=Math.min(v-W-12,Math.max(12,h.box.left+h.box.width/2-W/2))+"px";p.style.top=(h.box.top-H-12>8?h.box.top-H-12:Math.min(innerHeight-H-8,h.box.bottom+12))+"px";p.dataset.y=scrollY},true);
addEventListener("scroll",()=>{const p=$("#wp");if(p&&Math.abs(scrollY-p.dataset.y)>30)shut()},{passive:true});
addEventListener("keydown",e=>{if(e.key==="Escape")shut()});

/* câu trả lời mẫu: bấm để nghe, có nghĩa tiếng Việt */
const model=(p,f,k)=>`<button class="mdl" data-p="${f}|${k}">${ic("play")}<span><b lang="en">${esc(p[0])}</b><small>${esc(p[1])}</small></span></button>`;
/* nút mở mẫu; mẫu nằm ngay trong khối .smp kế tiếp */
app.addEventListener("click",e=>{const b=e.target.closest("[data-m]");if(!b)return;const x=$("#"+b.dataset.m),s=x.hidden;x.hidden=!s;b.setAttribute("aria-expanded",s);b.textContent=s?"Ẩn mẫu":b.dataset.t});
const opener=(id,t)=>`<button class="mo" data-m="${id}" data-t="${t}" aria-expanded="false" aria-controls="${id}">${t}</button>`;

/* ---------- Nói và chấm ---------- */
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;let srBad=false;
/* iPhone: bộ nhận giọng nói không chạy trong app đã thêm vào màn hình chính (WebKit 225298), và trên Safari hay "điếc" từ lần nghe thứ hai mà không báo lỗi (WebKit 321436).
   Vì vậy mở từ màn hình chính thì ghi âm luôn, còn trong Safari thì một lần không ra chữ là chuyển sang ghi âm tới hết ngày. */
const canHear=()=>!!SR&&!srBad&&!(IOS&&(ALONE||ls.g("gt:sr")===day()));
/* một lượt nghe. text(chữ tạm), end(chữ, mã lỗi, máy có vẻ điếc) luôn được gọi đúng một lần, kể cả khi máy im luôn */
function listen(text,end){
  const r=new SR();let txt="",err="",done=false,t;r.lang="en-US";r.interimResults=true;r.maxAlternatives=1;
  const fin=()=>{if(done)return;done=true;clearTimeout(t);if(live===halt)live=null;const deaf=IOS&&!txt&&err!=="not-allowed";if(deaf)ls.s("gt:sr",day());end(txt,err,deaf)},halt=()=>{try{r.stop()}catch(e){}if(IOS){clearTimeout(t);t=setTimeout(fin,1500)}};
  r.onresult=e=>{if(done)return;clearTimeout(t);txt=[...e.results].map(x=>x[0].transcript).join(" ").trim();text(txt)};r.onerror=e=>err=e.error;r.onend=()=>IOS&&!txt?setTimeout(fin,400):fin();
  live=halt;r.start();if(IOS)t=setTimeout(()=>{try{r.abort()}catch(e){}fin()},8000)}
const TOREC="iPhone không trả chữ về nên app chuyển sang ghi âm. Bấm micro và nói lại nhé.";
/* bản ghi có tiếng không (chỉ xét độ to, để không chặn nhầm người nói nhỏ); không giải mã được thì coi như có */
async function voiced(bl){if(bl.size<500)return false;let x;try{x=new(window.AudioContext||window.webkitAudioContext)();const b=await x.decodeAudioData(await bl.arrayBuffer());const d=b.getChannelData(0),n=Math.round(b.sampleRate*.02);for(let i=0,k=0;i+n<=d.length;i+=n){let q=0;for(let j=i;j<i+n;j++)q+=d[j]*d[j];if(Math.sqrt(q/n)>.004&&++k>4)return true}return false}catch(e){return true}finally{x?.close?.()}}
const QUIET="Ghi được rồi nhưng gần như không có tiếng. Nói gần máy hơn, hoặc kiểm tra tai nghe Bluetooth đang giữ micro.";
const NAMES=new Set("linh daniel minh nam trang an mai huy chloe zoe marcus ryan priya tho singapore japan hue da lat ho chi joey walker grant spain leo sofia ethan hannah emily jack paul lan nguyen huyen brown karen oxford hanoi harris diana omar grace".split(" "));
const norm=s=>s.toLowerCase().replace(/[’']/g,"").replace(/\bokay\b/g,"ok").replace(/\bwi-fi\b/g,"wifi").replace(/[^a-z0-9 ]+/g," ").split(/\s+/).filter(Boolean);
/* từ đọc giống hệt nhau thì máy viết kiểu nào cũng tính đúng */
const SAME=new Map("zero 0|one won 1|two to too 2|three 3|four for 4|five 5|six 6|seven 7|eight ate 8|nine 9|ten 10|eleven 11|twelve 12|third 3rd|right write|see sea|meet meat|by buy bye|hear here|their there theyre|know no|week weak|our hour|its it|your youre|wear where|piece peace|whole hole|wait weight|road rode|son sun|male mail|new knew".split("|").flatMap(g=>g.split(" ").map((w,_,x)=>[w,x[0]])));
const canon=w=>SAME.get(w)||w;
/* so từng từ theo thứ tự; tên riêng và số không tính vì máy hay viết khác đi. w: từng từ, kèm chữ máy nghe được ở đúng chỗ bị sai */
function score(target,heard){
  const T=target.split(/\s+/),t=T.map(w=>canon(norm(w).join(""))),raw=norm(heard),h=raw.map(canon),free=t.map(w=>!w||NAMES.has(w)||/\d/.test(w));
  const M=Array.from({length:t.length+1},()=>new Uint8Array(h.length+1));
  for(let i=t.length-1;i>=0;i--)for(let j=h.length-1;j>=0;j--)M[i][j]=t[i]===h[j]?M[i+1][j+1]+1:Math.max(M[i+1][j],M[i][j+1]);
  const hit=t.map(()=>false),got=t.map(()=>""),at=t.map(()=>-1);let gi=[],gj=[];
  const pair=()=>{if(gi.length===gj.length)gi.forEach((x,k)=>got[x]=raw[gj[k]]);gi=[];gj=[]};
  let i=0,j=0;while(i<t.length||j<h.length){if(i<t.length&&j<h.length&&t[i]===h[j]){pair();hit[i]=true;at[i]=j;i++;j++}else if(j>=h.length||(i<t.length&&M[i+1][j]>=M[i][j+1]))gi.push(i++);else gj.push(j++)}pair();
  const need=t.filter((_,i)=>!free[i]).length||1,w=T.map((x,i)=>({w:norm(x).join(""),t:x,free:free[i],ok:hit[i],at:at[i],got:hit[i]?"":got[i]}));
  return{w,n:raw.length,r:w.filter(x=>!x.free&&x.ok).length/need,html:w.map(x=>x.ok||x.free?`<span class="hit">${esc(x.t)}</span>`:`<button class="miss" data-w="${esc(x.t.toLowerCase().replace(/’/g,"'").replace(/^[^a-z]+|[^a-z]+$/g,""))}">${esc(x.t)}</button>`).join(" ")}}
app.addEventListener("click",e=>{const b=e.target.closest(".miss[data-w]");if(b)word(b.dataset.w)});
/* từ máy chưa nghe ra: {từ:[số lần, máy nghe thành, thời điểm]}. Nói đúng lại thì trừ dần */
let slip=new Set();
function weak(s){
  if(s.r<.4&&s.w.length>1)return;
  for(const x of s.w){if(x.free||!x.w)continue;const k=x.t.toLowerCase().replace(/’/g,"'").replace(/^[^a-z]+|[^a-z]+$/g,""),o=S.pw[k];if(!k)continue;
    if(x.ok){slip.delete(k);if(o?.[0])S.pw[k]=[o[0]-1,o[1],Date.now()]}else{slip.add(k);S.pw[k]=[Math.min(5,(o?.[0]||0)+1),x.got||"",Date.now()]}}
  const K=Object.keys(S.pw);if(K.length>120)K.sort((a,b)=>S.pw[a][2]-S.pw[b][2]).slice(0,K.length-120).forEach(k=>delete S.pw[k]);save()}
/* câu đã được sửa: {câu đúng: [câu đã nói, giải thích, số lần nói lại đúng, thời điểm]}. Đúng hai lần thì coi như thuộc; người học bỏ câu thì ghi 9 */
const errList=()=>Object.entries(S.er).filter(x=>x[1][2]<2).sort((a,b)=>b[1][3]-a[1][3]);
function errAdd(said,r){if(r.k!=="sua"||r.lost||!r.why?.length)return;const o=S.er[r.s];if(o?.[2]===9)return;S.er[r.s]=[said.slice(0,160),r.why.map(x=>x[1]).join(" ").slice(0,220),0,Date.now()];
  const K=Object.keys(S.er);if(K.length>40)K.sort((x,y)=>S.er[x][3]-S.er[y][3]).slice(0,K.length-40).forEach(k=>delete S.er[k]);save()}
const weakList=()=>Object.entries(S.pw).filter(x=>x[1][0]>0).sort((a,b)=>b[1][0]-a[1][0]||b[1][2]-a[1][2]);
let live=null;const cut=()=>{const l=live;live=null;l?.()};
async function record(onStop){
  const st=await navigator.mediaDevices.getUserMedia({audio:true}),type=["audio/mp4","audio/webm"].find(x=>MediaRecorder.isTypeSupported?.(x)),r=new MediaRecorder(st,{audioBitsPerSecond:48000,...type?{mimeType:type}:{}}),c=[];
  let drop=false;r.ondataavailable=e=>c.push(e.data);r.onstop=()=>{st.getTracks().forEach(x=>x.stop());if(!drop)onStop(new Blob(c,{type:r.mimeType||type}))};r.start();
  return d=>{drop=!!d;if(r.state!=="inactive")r.stop()}}
/* thẻ mời tải bộ nghe: hiện khi trình duyệt không tự nhận giọng. then() chạy khi tải xong */
const needEars=()=>!canHear()&&ASR.can()&&!ASR.has();
function ears(box,then){
  if(!box)return;const pct=v=>`Đang tải ${Math.round(v*100)}%. Bạn cứ học tiếp, đừng đóng app.`;
  box.innerHTML=`<div class="note ear"><h3>Bật nhận xét trên máy này</h3><p>${IOS?"iPhone":"Trình duyệt này"} không trả chữ cho app. Tải bộ nghe một lần (${ASR.MB} MB, nên dùng Wi-Fi) để app hiểu câu bạn nói, sửa lỗi và gợi ý câu hay hơn. Miễn phí, giọng nói không rời khỏi máy.</p><button class="go">Tải bộ nghe</button><p class="dim" role="status"></p></div>`;
  const b=$("button",box),p=$("[role=status]",box),run=async()=>{b.disabled=true;b.textContent="Đang tải…";let last=-1;
    try{await ASR.load(v=>{const n=Math.round(v*100);if(n!==last){last=n;ears.v=v;p.textContent=pct(v)}});ASR.warm();if(box.isConnected){box.innerHTML="";then?.()}else toast("Đã tải xong bộ nghe. App bắt đầu nhận xét được câu bạn nói.")}
    catch(e){b.disabled=false;b.textContent="Tải tiếp";p.textContent="Mạng bị ngắt. Bấm để tải tiếp phần còn thiếu."}};
  b.onclick=run;if(ASR.busy())run()}
/* chữ từ bản ghi: null nếu máy chưa nghe được */
const written=bl=>ASR.on()?ASR.text(bl):Promise.resolve(null);
/* ô nói: target rỗng thì chỉ ghi âm và nghe lại */
function mic(box,target,done,hide,each){
  box.innerHTML=`<div class="mic"><button aria-label="Bấm để nói">${ic("mic")}</button><div class="said" aria-live="polite"></div><p class="dim">Bấm micro rồi nói to</p></div>`;
  const b=$("button",box),out=$(".said",box),msg=$("p",box),idle=()=>{b.classList.remove("live");b.innerHTML=ic("mic")},on=t=>{b.classList.add("live");b.innerHTML=ic("stop");msg.textContent=t;out.textContent=""};
  const count=()=>{S.said++;save();done()};if(each)$("p",box).textContent="Bấm micro rồi đọc to";let tries=0;
  const marked=(txt,bl)=>{const s=score(target,txt);if(hide&&!each&&s.r<.85&&norm(txt).length>1){const z=fixes(txt);if(z)errAdd(tidy(txt),{k:"sua",...z});out.innerHTML=`<span lang="en">${esc(z?z.s:tidy(txt))}</span>${z?whys(z):""}${bl?`<audio controls src="${URL.createObjectURL(bl)}"></audio>`:""}`;msg.textContent=z?"Đây là câu của bạn sau khi sửa. Cùng ý với câu mẫu là được.":"Bạn nói khác câu mẫu. Cùng ý là được, không cần giống từng chữ.";count();return}
      const bad=s.w.filter(x=>!x.ok&&!x.free),sub=bad.filter(x=>x.got&&s.r>=.4||x.got&&s.w.length===1);out.innerHTML=`${s.html}${bad.length&&s.r>=.4||s.w.length===1&&bad.length?`<small class="heard">${sub.length?`Máy nghe ${sub.slice(0,3).map(x=>`“${esc(x.got)}” thay vì “${esc(x.t.replace(/[.,!?]+$/,""))}”`).join(", ")}. `:""}Bấm vào từ gạch chân để nghe mẫu.</small>`:""}${bl?`<audio controls src="${URL.createObjectURL(bl)}"></audio>`:""}`;weak(s);each?.(s);
      msg.textContent=s.r>=.85?"Rõ lắm, nghe là hiểu ngay!":s.r>=.5?"Hiểu được rồi. Thử lại phần gạch chân nếu bạn muốn.":s.w.length===1?"Thử lại lần nữa nhé.":"Máy chưa nghe ra. Nghe mẫu rồi thử chậm hơn nhé.";
      if(s.r>=.5)count();else if(++tries>1)done()};
  const viaRec=async()=>{on("Đang mở micro…");
    try{const stop=await record(async bl=>{idle();msg.textContent="Đang nghe lại bản ghi…";const v=await voiced(bl);if(!box.isConnected||!b.isConnected)return;if(!v){msg.textContent=QUIET;if(++tries>1)done();return}
        if(target){const t=await written(bl);if(!box.isConnected||!b.isConnected)return;if(t){marked(t,bl);return}}
        msg.textContent="Đã ghi. Nghe lại giọng bạn, so với mẫu nhé.";const u=URL.createObjectURL(bl);out.innerHTML=`<audio controls src="${u}"></audio>`;each?.(null);count();if(target&&needEars()){const d=document.createElement("div");box.append(d);ears(d,async()=>{msg.textContent="Đang nghe lại bản ghi…";const t=await written(bl);if(b.isConnected&&t)marked(t,bl);else msg.textContent="Bộ nghe đã sẵn sàng. Bấm micro để nói."})}});
      if(!box.isConnected){stop(true);return}
      on("Đang ghi. Nói xong bấm lần nữa.");live=()=>{idle();stop(!box.isConnected)}}
    catch(e){idle();msg.textContent="Chưa dùng được micro. Bạn nói to theo mẫu rồi bấm tiếp tục nhé.";count()}};
  const viaSR=()=>{on("Đang nghe bạn nói…");try{listen(t=>{if(b.isConnected)out.textContent=hide?"…":t},(txt,err,deaf)=>{if(!box.isConnected||!b.isConnected)return;idle();if(deaf){msg.textContent=TOREC;return}
      if(["service-not-allowed","language-not-supported","network","audio-capture"].includes(err)){srBad=true;msg.textContent="Máy này chưa chấm giọng nói được. Bấm micro để ghi âm và tự nghe lại.";return}
      if(err==="not-allowed"){msg.textContent="Bạn cần cho phép dùng micro trong cài đặt trình duyệt. Hoặc nói to rồi bấm tiếp tục.";done();return}
      if(!txt){msg.textContent="Chưa nghe thấy gì. Bấm micro và nói gần máy hơn nhé.";if(++tries>1)done();return}
      marked(txt)})}catch(e){live=null;srBad=true;idle();viaRec()}};
  b.onclick=()=>{if(live){cut();return}hush();canHear()&&target?viaSR():viaRec()}}

/* giọng của bạn, chỉ giữ trong máy */
const idb=(m,f)=>new Promise((ok,no)=>{const r=indexedDB.open("gt-voice",1);r.onupgradeneeded=()=>r.result.createObjectStore("v");r.onerror=()=>no(r.error);r.onsuccess=()=>{const d=r.result,q=f(d.transaction("v",m).objectStore("v"));q.onsuccess=()=>{ok(q.result);d.close()};q.onerror=()=>{no(q.error);d.close()}}});
const vkey=u=>`${me?me.mail:"khach"}|${u}`;
const vput=async(u,b)=>{try{const o=await vget(u)||{};const x={b,at:day()};if(!o.a)o.a=x;else o.z=x;await idb("readwrite",s=>s.put(o,vkey(u)))}catch(e){}};
const moveVoice=async()=>{for(const k of await idb("readonly",s=>s.getAllKeys()))if(k.startsWith("khach|")){const u=k.slice(6),v=await idb("readonly",s=>s.get(k));if(!await vget(u))await idb("readwrite",s=>s.put(v,vkey(u)));await idb("readwrite",s=>s.delete(k))}};
const vget=u=>idb("readonly",s=>s.get(vkey(u))).catch(()=>null);

const takes=v=>[v?.a,v?.z].filter(Boolean).map((x,j)=>`<div><small>${j?"Gần nhất":"Lần đầu"}, ${x.at.split("-").reverse().join("/")}</small><audio controls src="${URL.createObjectURL(x.b)}"></audio></div>`).join("");
/* ghi một mạch tối đa 60 giây rồi đặt bản đầu tiên cạnh bản mới nhất */
function voice(box,id,each,one){
  box.innerHTML=`<div class="mic"><button aria-label="Ghi âm">${ic("mic")}</button><p class="dim" aria-live="polite">Bấm để ghi âm, tối đa 60 giây</p></div><div class="g tk2"></div><div class="g co"></div>`;
  const b=$("button",box),p=$("p",box),out=$(".tk2",box),old=vget(id).then(v=>{if(v&&!one){out.innerHTML=takes(v);toTeacher($(".co",box),id)}return v});let iv;
  b.onclick=async()=>{if(live){cut();return}hush();let stop;p.textContent="Đang mở micro…";b.disabled=true;
    try{stop=await record(async bl=>{clearInterval(iv);b.classList.remove("live");b.innerHTML=ic("mic");const had=await old;if(one)await idb("readwrite",s=>s.delete(vkey(id))).catch(()=>{});await vput(id,bl);const v=await vget(id);out.innerHTML=v&&!one?takes(v):`<audio controls src="${URL.createObjectURL(bl)}"></audio>`;
      p.textContent=!v?"Nghe lại giọng bạn nhé. Máy này không giữ được bản ghi cho lần sau.":one?"Đã giữ bản này. Chưa ưng thì bấm micro để ghi lại.":had||v.z?"Nghe hai bản cạnh nhau, bạn nói trôi hơn ở chỗ nào?":"Đã giữ bản đầu tiên. Lần sau nói lại, bạn sẽ nghe được mình tiến bộ.";toTeacher($(".co",box),id,bl);if(each)each(bl);else{S.said+=5;save()}})}
    catch(e){b.disabled=false;p.textContent="Chưa dùng được micro. Bạn kiểm tra quyền micro trong trình duyệt nhé.";return}
    b.disabled=false;if(!box.isConnected){stop(true);return}
    let s=60;b.classList.add("live");b.innerHTML=ic("stop");p.textContent="Đang ghi, còn 60 giây. Bấm để dừng.";live=()=>{clearInterval(iv);stop(!box.isConnected)};iv=setInterval(()=>{p.textContent=`Đang ghi, còn ${--s} giây. Bấm để dừng.`;if(s<=0)cut()},1000)}}

/* ---------- Cửa vào ---------- */
const UA=navigator.userAgent,IOS=/iPhone|iPad|iPod/.test(UA)||(/Macintosh/.test(UA)&&navigator.maxTouchPoints>1);
const ALONE=matchMedia("(display-mode: standalone)").matches||navigator.standalone===true;
const WEBVIEW=!ALONE&&(/Zalo|FBAN|FBAV|FB_IAB|FBIOS|Messenger|Instagram|Line\/|musical_ly|Bytedance|TikTok|; wv\)/i.test(UA)||(IOS&&!/Safari\//.test(UA)));
const HERE=location.href.split("#")[0];
const GI='<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.900 20-20c0-1.300-.1-2.600-.4-3.500z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.500 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.200-2.200 4.200-4.100 5.600l6.200 5.200C37 39.2 44 34 44 24c0-1.300-.1-2.600-.4-3.500z"/></svg>';
const GO="Vào học bằng Gmail";
function gate(err=""){
  const old=ls.g("gt:s:khach")?.days?.length;
  tint(1);app.className="";app.innerHTML=`<div class="gate hi"><div><div class="stage"><div class="art" style="background-image:url(img/tranh-bien.webp)"></div><span class="script" lang="en" aria-hidden="true">Let’s talk!</span><div class="talk"><p>Hi! What do you do?</p><p class="me">Ờ… ừm…</p></div></div><h1>Nói được ngay</h1><p>16 chặng tiếng Anh dùng ngay ngoài đời: gọi món, hỏi đường, thuê phòng, phỏng vấn, thuyết trình. Mỗi ngày một bài khoảng 10 phút.</p>
  ${WEBVIEW?`<div class="warn"><b>Bạn đang mở trong Zalo, Facebook hoặc ứng dụng khác.</b> Google chặn đăng nhập ở đây, nên bạn cần mở trang bằng ${IOS?"Safari":"Chrome"}.<a class="out" href="${IOS?"x-safari-"+HERE:`intent://${location.host+location.pathname}#Intent;scheme=https;package=com.android.chrome;end`}">Mở bằng ${IOS?"Safari":"Chrome"}</a><p>Nếu bấm không được, hãy bấm dấu ba chấm rồi chọn mở bằng trình duyệt, hoặc chép link rồi dán vào ${IOS?"Safari":"Chrome"}.</p><button id="cp">Chép link</button></div>`:""}
  ${old?`<div class="warn keep"><b>Phần bạn đã học trên máy này vẫn còn.</b> Đăng nhập Gmail là được chuyển vào lộ trình của bạn.</div>`:""}<button class="gbtn" id="in">${GI}<span>${GO}</span></button><div class="err" id="er" role="alert">${esc(err)}</div><small>Lộ trình được lưu theo Gmail, đổi máy vẫn học tiếp được. App không đọc thư của bạn. Giáo viên xem được tiến độ học.</small></div></div>`;
  $("#in").onclick=login;
  if(WEBVIEW)$("#cp").onclick=e=>navigator.clipboard.writeText(HERE).then(()=>e.target.textContent="Đã chép link",()=>e.target.textContent=HERE);
  /* Safari chỉ cho mở cửa sổ ngay khi bấm, nên tải xong Firebase rồi mới cho bấm; mạng chậm quá 8 giây thì vẫn mở nút */
  const b=$("#in"),sp=$("span",b);b.disabled=true;sp.textContent="Đang chuẩn bị…";
  Promise.race([CLOUD.load(),new Promise(r=>setTimeout(r,8000))]).catch(()=>{}).then(()=>{b.disabled=false;sp.textContent=GO})}
const why=e=>({"auth/popup-closed-by-user":`Chưa nhận được kết quả từ Google. Bấm lại, chọn Gmail rồi chờ trang tự quay về, đừng tự đóng cửa sổ.${IOS?" Nếu vẫn không được, mở link bằng Safari, tắt chế độ Riêng tư rồi thử lại.":""}`,"auth/cancelled-popup-request":"Bấm lại để đăng nhập.","auth/popup-blocked":`Trình duyệt chặn cửa sổ đăng nhập. Bấm lại, hoặc mở link bằng ${IOS?"Safari":"Chrome"}.`,"auth/unauthorized-domain":"Trang này chưa được cấp phép đăng nhập Google. Bạn báo giáo viên giúp nhé."})[e.code]||(/load|network/.test(e.code||"")?"Mạng đang chập chờn. Thử lại sau ít phút nhé.":`Chưa đăng nhập được (${e.code||"không rõ lỗi"}). Thử mở bằng ${IOS?"Safari":"Chrome"}.`);
/* vào học với tài khoản u. Kết quả có thể tới từ cửa sổ đăng nhập hoặc từ CLOUD.watch, chỉ nhận lần đầu */
async function enter(u){
  if(me&&state!=="out")return;const g=ls.g("gt:s:khach");me=u;state="";ls.s("gt:me",u);S=join(ls.g(key()));
  /* chuyển phần học thử cũ vào Gmail; t=1 để cài đặt sẵn có của tài khoản luôn được ưu tiên */
  if(g){S=join(S,{...g,t:1});ls.s(key(),S);ls.d("gt:s:khach");await moveVoice().catch(()=>{})}
  ls.d("gt:khach");app.innerHTML=`<div class="gate"><p>Đang lấy lộ trình của bạn…</p></div>`;await Promise.race([sync(),new Promise(r=>setTimeout(r,7000))]);ls.s(key(),S);boot()}
let late;
async function login(){
  const b=$("#in"),er=$("#er");if(b)b.disabled=true;if(er)er.textContent="";
  try{const p=CLOUD.signIn();late??=CLOUD.watch(u=>{if($("#in"))enter(u)}).catch(()=>{late=null});await enter(await p)}
  catch(e){if(me&&state!=="out")return;if(b){b.disabled=false;$("#er").textContent=why(e)}else toast(why(e))}}

/* ---------- Bắt đầu: lý do học và điểm xuất phát ---------- */
const WHY=["Đi làm, phỏng vấn","Đi du lịch","Kết bạn, trò chuyện","Du học, định cư","Tự tin hơn khi nói"];
const FROM=[[1,"Tôi biết ít, hay bí khi nói","Bắt đầu từ chào hỏi, ăn uống (A2)"],[5,"Tôi nói được câu đơn giản","Bắt đầu từ thuê nhà, dịch vụ (A2+)"],[9,"Tôi trò chuyện được, muốn tự nhiên hơn","Bắt đầu từ công việc, ý kiến (B1)"],[13,"Tôi nói khá, muốn nói chuyên nghiệp hơn","Bắt đầu từ khách hàng, thuyết trình, thương lượng (B1+ đến B2)"]];
let why0="";
function setup(){
  app.className="";let w=S.why||why0;app.innerHTML=`<div class="wrap stack"><div class="ask">${ART.bust(0)}<p>What brings you here?</p></div><h1>${me?`Chào ${esc(me.name.split(" ").at(-1))}, bạn`:"Bạn"} học nói để làm gì?</h1><div class="chips" id="w">${WHY.map(x=>`<button class="${x===w?"sel":""}" aria-pressed="${x===w}">${x}</button>`).join("")}</div><h2>Bạn muốn bắt đầu từ đâu?</h2><button class="wide" id="tst"><i>${em("1f3af")}</i><span>Chưa rõ? Kiểm tra trong 3 phút<small>Nghe rồi chọn câu đáp, app gợi ý chặng hợp với bạn</small></span></button><p class="dim">Hoặc tự chọn:</p><div class="g">${FROM.map(f=>`<button class="res" data-f="${f[0]}">${f[1]}<small>${f[2]}</small></button>`).join("")}</div><p class="dim">Bài nào cũng mở sẵn, bạn đổi lúc nào cũng được.</p></div>`;
  $$("#w button").forEach(b=>b.onclick=()=>{w=b.textContent;$$("#w button").forEach(x=>{x.classList.toggle("sel",x===b);x.setAttribute("aria-pressed",x===b)})});
  $$("[data-f]").forEach(b=>b.onclick=()=>{S.why=w||WHY[4];S.start=+b.dataset.f;save();route.open=0;go("hoc")});
  $("#tst").onclick=()=>{why0=w;go("kiemtra")}}

/* ---------- Kiểm tra đầu vào: 4 mức, mỗi mức 3 câu; mức nào đúng dưới 2 câu thì dừng và bắt đầu từ mức đó ---------- */
/* mỗi câu: lời người kia (đọc trong audio/t.json), câu đáp đúng, hai câu đáp sai */
const TEST=[
["So, what do you do?","I work at a bank.","I'm watching TV now.","Yes, I do."],
["Excuse me, how much is this one?","It's twelve dollars.","It's very big.","There are two."],
["Can I get you something to drink?","Just some water, please.","I'm drinking.","No, I can't."],
["How long have you lived here?","For about three years.","Three years ago.","Until next year."],
["The heating in my flat has stopped working.","Have you called the landlord?","Congratulations! When do you start?","Yes, I work there too."],
["Would you mind opening the window?","Not at all.","Yes, I would love one.","I opened it last year."],
["I was supposed to meet Kate at six, but she never showed up.","That's annoying. Did you call her?","Great! What did you two talk about?","Really? Where is the show?"],
["If I were you, I'd ask for it in writing.","Good idea. I'll email them today.","I'm glad you asked them.","I didn't know you wrote it."],
["We might have to put the meeting off until Friday.","That's fine. Same time?","OK, I'll turn it off now.","So it's earlier than planned?"],
["I see where you're coming from, but I'm not sure it would work in practice.","What worries you about it?","I'm coming from the office.","Great, so we all agree then."],
["We could have avoided all this if someone had double-checked the figures.","True. Let's add a final check next time.","Good thing someone checked them.","Yes, we avoided it just in time."],
["To be honest, my presentation fell a bit flat.","What do you think went wrong?","Congratulations, you must be proud!","Did anyone get hurt?"]];
const LEVEL=[["A2","Bạn hiểu những câu ngắn quen thuộc. Bắt đầu từ nền tảng sẽ giúp bạn nói chắc hơn."],["A2+","Bạn hiểu tốt các câu hỏi hằng ngày. Giờ là lúc xử lý những tình huống dài hơn."],["B1","Bạn theo kịp chuyện đời thường. Bạn sẽ tập nói ở chỗ làm và nêu ý kiến."],["B1+ đến B2","Bạn hiểu cả những ý nói gián tiếp. Bạn hợp với phần giao tiếp chuyên nghiệp."]];
function placement(){
  tint(1);pack("t").catch(()=>{});const ok=[0,0,0,0],st=[];let asked=0;
  const level=v=>[0,1,2].forEach(j=>st.push((m,f,next)=>{
    const n=v*3+j,[q,...o]=TEST[n],key="t"+n;
    m.innerHTML=`<div><p class="dim">Câu ${n+1}</p><h2>Nghe rồi chọn câu đáp hợp nhất</h2></div><div class="row"><button data-p="t|${key}">${ic("play")}Nghe lại</button></div><p class="said" lang="en" aria-live="polite"></p><div class="opts" lang="en">${mix(o).map(x=>`<button>${esc(x)}</button>`).join("")}</div>`;
    const pick=y=>{asked++;if(y)ok[v]++;if(j===2&&ok[v]>1&&v<3)level(v+1);next()};
    $$(".opts button",m).forEach(b=>b.onclick=()=>pick(b.textContent===o[0]));
    f.innerHTML='<button class="txt">Tôi không chắc, qua câu khác</button>';$("button",f).onclick=()=>pick(false);
    /* chưa tải được giọng đọc thì cho đọc chữ để vẫn làm tiếp được */
    pack("t").then(()=>play("t",key),()=>{if(m.isConnected){const e=$(".said",m);if(e)e.textContent=q}})}));
  level(0);
  session(st,{back:S.why?"toi":"hoc",total:TEST.length,end(){
    const k=ok.findIndex(x=>x<2),v=k<0?3:k,a=v*4+1,c=ok.reduce((x,y)=>x+y,0);tint(a);ding();
    app.className="";app.innerHTML=`<div class="ses"><main class="main" style="justify-content:center"><div class="card">${ART.scene(a)}<div class="big"><p>Đúng ${c} trên ${asked} câu đã làm</p><b>Nên bắt đầu từ chặng ${a}: ${esc(DATA[a-1].t)}</b><p>Khoảng trình độ ${LEVEL[v][0]}</p></div></div><p>${LEVEL[v][1]}</p><p class="dim">Bài này chỉ đo nghe hiểu và chọn câu đáp, chưa đo phát âm, nên bạn cứ coi là gợi ý. Bài nào cũng mở sẵn để bạn thử.</p></main><div class="foot"><button class="go">Bắt đầu từ chặng ${a}</button><button class="txt">Tự chọn điểm khác</button></div></div>`;scrollTo(0,0);
    S.lv={at:day(),v:LEVEL[v][0],a,c,n:asked};save();
    $(".foot .go").onclick=()=>{S.why||=why0||WHY[4];S.start=a;save();route.open=0;go("hoc")};$(".foot .txt").onclick=()=>{history.replaceState(null,"","#hoc");setup()}}})}

/* ---------- Nhắc học: tệp lịch trong nhac/ dùng cho iPhone, đường dẫn Google Lịch dùng cho Android ---------- */
const HOURS=["07:00","12:00","18:00","20:00","21:30"];
const remind=()=>{const h=HOURS.includes(S.set.at)?S.set.at:"20:00";return`<div class="g rem"><div class="chips" role="group" aria-label="Giờ nhắc">${HOURS.map(x=>`<button data-h="${x}" class="${x===h?"sel":""}" aria-pressed="${x===h}">${x}</button>`).join("")}</div><div class="row">${(IOS?[1,0]:[0,1]).map(i=>`<a class="cal" data-cal="${i}" ${i?"":'target="_blank" rel="noopener"'}>${i?"Lịch iPhone, máy Mac":"Google Lịch (Android)"}</a>`).join("")}</div><p class="dim">Bấm vào lịch bạn đang dùng, rồi lưu sự kiện. Lịch sẽ nhắc mỗi ngày, kể cả khi bạn chưa mở app.</p></div>`};
function remindOn(){
  const r=$(".rem");if(!r)return;
  const set=h=>{const[a,b]=h.split(":").map(Number),e=a*60+b+10,d=day().replace(/-/g,""),z=n=>String(n).padStart(2,"0");$$("[data-h]",r).forEach(x=>{const y=x.dataset.h===h;x.classList.toggle("sel",y);x.setAttribute("aria-pressed",y)});
    $("[data-cal='1']",r).href=`nhac/${h.replace(":","")}.ics`;
    $("[data-cal='0']",r).href=`https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent("10 phút nói tiếng Anh")}&details=${encodeURIComponent(location.href.split("#")[0])}&dates=${d}T${z(a)}${z(b)}00/${d}T${z(Math.floor(e/60))}${z(e%60)}00&ctz=Asia/Ho_Chi_Minh&recur=RRULE:FREQ=DAILY`};
  $$("[data-h]",r).forEach(x=>x.onclick=()=>{S.set.at=x.dataset.h;save();set(x.dataset.h)});$$("[data-cal]",r).forEach(x=>x.onclick=()=>{S.set.rem=1;save()});set($(".sel",r).dataset.h)}

/* ---------- Các tab ---------- */
const TABS=[["hoc","home","Lộ trình"],["on","rev","Luyện tập"],["cuu","sos","Cứu nguy"],["toi","me","Của tôi"]];
function tab(id,html){
  const n=due().length;app.className="tabs";app.innerHTML=html+`<nav aria-label="Mục chính">${TABS.map(t=>`<button data-go="${t[0]}"${t[0]===id?' aria-current="page"':""}>${ic(t[1])}${t[2]}${t[0]==="on"&&n?`<em>${n}</em>`:""}</button>`).join("")}</nav>`}
app.addEventListener("click",e=>{const b=e.target.closest("[data-go]");if(b)go(b.dataset.go)});
const weekRow=k=>`<div class="week">${Array.from({length:7},(_,i)=>add(monday(),i)).map((d,i)=>`<span class="${k.D.has(d)?"on":k.rest.has(d)?"rest":""}${d===day()?" now":""}">${["T2","T3","T4","T5","T6","T7","CN"][i]}<i>${k.D.has(d)?em("1f525"):k.rest.has(d)?em("1f319"):""}</i></span>`).join("")}</div>`;
const talks=()=>CALLS.map((_,i)=>i+1);
/* cuộc trò chuyện nên thử: chặng đã học ít nhất một bài và chưa nói lần nào, rồi tới cuộc nói ít nhất */
const nextTalk=()=>{const p=a=>[1,2,3,4,5].filter(j=>S.done[`${a}-${j}`]).length,o=talks().filter(p);return(o.length?o:[S.start]).sort((a,b)=>(S.c[a]||0)-(S.c[b]||0)||p(b)-p(a))[0]};
/* ba bước mỗi ngày: học mẫu, nói, ôn. Nút lớn ở trang chủ và ở cuối mỗi phần luôn dẫn tới bước chưa làm */
function today(){
  const id=nextId(),n=id&&get(id),d=due().length,tk=nextTalk(),nm=esc(CALLS[tk-1].w.split(",")[0]),mi=MY.findIndex((_,i)=>!mySay(i));
  return[
    id?{k:"l",h:"bai-"+id,n:"Học mẫu",t:n.l?esc(n.l.t):"Thử thách: "+esc(n.u.t),s:n.l?`Học xong, bạn có thể ${esc(n.l.can)}.`:esc(n.u.ch.s),m:10}:{k:"l",h:"nghe",n:"Học mẫu",t:"Nghe và nhại theo",s:"Nghe lại các câu đã học và nói theo.",m:5},
    {k:"t",h:"noi-"+tk,n:"Nói",t:"Nói chuyện với "+nm,s:S.c[tk]?`Nói lại lần ${S.c[tk]+1}, lần này ${nm} hỏi câu khác.`:`${esc(DATA[tk-1].t)}. Có hội thoại mẫu để học trước.`,m:3},
    d?{k:"r",h:"onbai",n:"Ôn",t:`Ôn ${Math.min(d,12)} câu và từ đến hạn`,s:"Nhìn tiếng Việt, bật ra tiếng Anh.",m:3}:newly().length&&!did("r")?{k:"r",h:"on-moi",n:"Ôn",t:`Nhớ lại ${newly().length} câu vừa học`,s:"Nhìn tiếng Việt, bật ra tiếng Anh. Câu nào khó, mai app sẽ hỏi lại.",m:2}:mi>=0?{k:"r",h:"so-"+mi,n:"Ôn",t:"Soạn một câu về bạn",s:`Câu hỏi: ${esc(MY[mi].v)}`,m:2}:{k:"r",h:"so-luyen",n:"Ôn",t:"Luyện các câu về bạn",s:"Trả lời lại những câu bạn đã soạn.",m:3}]}
const stepsRow=T=>`<div class="steps">${T.map(x=>`<button data-go="${x.h}" class="${did(x.k)?"on":""}" aria-label="${x.n}: ${did(x.k)?"đã xong":x.t}"><i>${em({l:"1f4d6",r:"1f9e0",t:"1f4ac"}[x.k])}${did(x.k)?`<u>${ic("ok")}</u>`:""}</i>${x.n}</button>`).join("")}</div>`;
/* đường nối các bài: tâm từng nút khớp với --x và chiều cao hàng 98px trong app.css */
const TRAIL=(()=>{const X=[0,34,54,34,0,34],p=X.map((x,i)=>[x+40,i*98+49]);return`<svg class="trail" width="140" height="588" aria-hidden="true"><path d="M${p[0]}${p.slice(1).map(([x,y],i)=>`C${p[i][0]} ${p[i][1]+49} ${x} ${y-49} ${x} ${y}`).join("")}"/></svg>`})();
function home(){
  const id=nextId(),k=streak(),n=id&&get(id),a=n?.a||DATA.length,d=due().length,open=route.open||a;tint(a);
  const T=today(),at=T.findIndex(x=>!did(x.k)),nx=T[at]||{h:id?"bai-"+id:"on",t:"Xong ba bước hôm nay!",s:id?"Còn thời gian thì học thêm một bài, hoặc mai quay lại.":"Mai quay lại để giữ chuỗi ngày học nhé."};
  tab("hoc",`<header class="hey"><div class="top"><p class="greet">Chào ${me?esc(me.name.split(" ").at(-1)):"bạn"} ${em("1f44b")}<small>Hôm nay mình nói gì nhỉ?</small></p><span class="pill" aria-label="${k.n} ngày liên tiếp">${em("1f525")}${k.n}</span><span class="pill" aria-label="${S.said} câu đã nói">${em("1f399")}${S.said}</span></div><section class="frame"><div class="art" style="background-image:url(${ART.paint(a)})"></div><span class="script" lang="en" aria-hidden="true">Let’s talk!</span><div class="now"><p class="tag">${at<0?"Học hôm nay":`Học hôm nay, bước ${at+1} trên 3`}</p><h1>${nx.t}</h1><p>${nx.s}</p><button class="go" data-go="${nx.h}">${at<0?id?"Học thêm một bài":"Luyện tập thêm":ls.g("gt:pos")?.id===id&&nx.k==="l"?"Học tiếp":`${at?"Tiếp tục":"Học hôm nay"}, khoảng ${nx.m} phút`}</button></div></section></header><div class="sheet"><div class="wrap cols"><div class="stack lead">${stepsRow(T)}
  <section class="g">${weekRow(k)}<p class="dim" style="font-size:14px">${S.why?`Bạn học để: ${esc(S.why.toLowerCase())}. `:""}${k.fz?`Bạn đang có ${k.fz} ngày nghỉ có phép, bận một hôm chuỗi vẫn giữ.`:"Học đủ 5 ngày được tặng 1 ngày nghỉ có phép."}</p></section>${newFb()?`<button class="wide" data-go="gopy"><i>${em("1f4ac")}</i><span>Cô vừa góp ý bài nói của bạn<small>Bấm để đọc</small></span></button>`:""}${LES.some(k=>S.done[k])?epCard():""}${tnDue()?`<button class="wide" data-go="ngaydau"><i>${em("1f399")}</i><span>${S.tn[1]?`${TNN[tnDue()]}: nghe lại mình của ngày đầu<small>Trả lời lại câu hỏi cũ rồi so hai bản ghi</small>`:"Ghi giọng ngày đầu của bạn<small>Nói tối đa 60 giây, sau này nghe lại để thấy mình tiến bộ</small>"}</span></button>`:S.pr.h.length?LES.filter(k=>S.done[k]).length>2&&!S.mn.some(x=>x[0].startsWith(month()))?`<button class="wide" data-go="mucnoi"><i>${em("1f4c8")}</i><span>Đo mức nói tháng ${+month().slice(5)}<small>Nói 60 giây, xem mình trôi chảy hơn chưa</small></span></button>`:"":`<button class="wide" data-go="giong"><i>${em("1f5e3")}</i><span>Mới: đánh giá phát âm<small>Đọc 9 câu, biết âm nào cần sửa trước</small></span></button>`}</div>
  <div><h2 class="rt">Lộ trình ${DATA.length} chặng</h2>
  ${[...new Set(DATA.map(u=>u.lv))].map(lv=>{const U=DATA.map((u,i)=>[u,i]).filter(x=>x[0].lv===lv),N=U.map(x=>x[1]+1),k=ALL.filter(x=>N.includes(+x.split("-")[0])&&S.done[x]).length;return`<details class="lvl"${N.includes(open)?" open":""}><summary><span><b>Trình độ ${lv}</b><small>Chặng ${N[0]} đến ${N.at(-1)}, xong ${k}/${N.length*5} phần</small></span>${ic("down")}</summary>${U.map(([u,i])=>{const c=i+1,dn=[1,2,3,4,5].map(j=>!!S.done[`${c}-${j}`]),all=dn.every(Boolean);return`<details class="unit" id="c${c}" style="--c:${UC[i]}"${c===open?" open":""}><summary><span class="pic" style="background-image:url(${ART.paint(c)})">${ART.bust(i)}</span><span class="ut"><b>${esc(u.t)}</b><small>${esc(u.sub)}</small><span class="seg" role="img" aria-label="Xong ${dn.filter(Boolean).length} trên 5 phần">${dn.map(x=>`<i class="${x?"on":""}"></i>`).join("")}</span></span>${all?`<span class="stp">${ic("ok")}</span>`:ic("down")}</summary><div class="path">${TRAIL}${[1,2,3,4,5].map(j=>{const x=`${c}-${j}`,l=u.l[j-1],ok=S.done[x];return`<button class="nd${ok?" done":""}${x===id?" next":""}" data-go="bai-${x}"><span class="orb">${em(ART.icon(c,j))}${ok?`<u>${ic("ok")}</u>`:""}</span><span class="tx"><b>${l?esc(l.t):"Thử thách 60 giây"}</b><small>${x===id?"Bài tiếp theo của bạn":l?esc(l.can[0].toUpperCase()+l.can.slice(1)):"Nói một mạch về cả chặng"}</small></span></button>`}).join("")}<button class="nd tk${S.c[c]?" done":""}" data-go="noi-${c}"><span class="orb">${ART.bust(i)}${S.c[c]?`<u>${ic("ok")}</u>`:""}</span><span class="tx"><b>Nói chuyện với ${esc(CALLS[i].w.split(",")[0])}</b><small>${S.c[c]?`Đã nói ${S.c[c]} lần`:"Có hội thoại mẫu để học trước"}</small></span></button></div>${DEEP[i]?`<button class="vb" data-go="sau-${c}">${em("1f5e3")}<span><b>Nói sâu hơn</b><small>4 hội thoại thứ hai, hai mức câu, 1 chuyện ở Việt Nam</small></span></button>`:""}<button class="vb" data-go="the-${c}">${em("1f4c7")}<span><b>Thẻ từ vựng</b><small>${CARDS[i].length} từ của chủ đề này, đã nhớ ${deckOf(c).ok}</small></span></button><button class="vb" data-go="cap-${c}">${em("1f91d")}<span><b>Nói theo cặp</b><small>${esc(PAIRS[i].t)}, hai bạn hai thẻ vai</small></span></button><button class="vb" data-go="video-${c}">${em("1f3ac")}<span><b>Video luyện thêm</b><small>4 video YouTube cùng chủ đề</small></span></button></details>`}).join("")}</details>`}).join("")}</div></div></div>`);
  /* mở một chặng thì đóng chặng khác, giữ đúng chỗ đang xem */
  $$(".unit>summary").forEach(x=>x.onclick=e=>{e.preventDefault();const u=x.parentNode,was=u.open,y=x.getBoundingClientRect().top;$$(".unit").forEach(z=>z.open=false);u.open=!was;route.open=+u.id.slice(1);scrollBy(0,x.getBoundingClientRect().top-y)})}
function review(){
  const nn=newly().length,d=due(),tk=nextTalk(),near=Object.keys(S.srs).filter(kept).map(k=>S.srs[k][1]).sort()[0];tint(1);
  tab("on",`<div class="wrap stack"><h1>Luyện tập</h1>${LES.some(k=>S.done[k])?"":`<div class="note g"><h3>Mới bắt đầu?</h3><p>Học bài đầu tiên trước, rồi quay lại đây để luyện những câu vừa học. Mỗi ngày chỉ cần ba bước ở trang Lộ trình là đủ.</p><button class="go" data-go="bai-${nextId()}">Học bài đầu tiên</button></div>`}
  <div class="card" style="--c:${UC[tk-1]}"><div class="stage">${ART.scene(tk)}<p class="say" lang="en">Hey, let's talk!</p></div><div class="hero"><p>Trò chuyện thật, khoảng 2 phút</p><h2>${esc(CALLS[tk-1].w)}</h2><p>${esc(CALLS[tk-1].s)}</p><button class="go" data-go="noi-${tk}">Bắt đầu nói</button></div></div>
  <section class="g"><h2>Bạn muốn luyện gì?</h2><div class="hub">${Object.entries(HUB).map(([k,[t,d,e,a]])=>`<button data-go="on-${k}" style="background-image:linear-gradient(rgb(9 34 72/.12),rgb(9 34 72/.9) 74%),url(${ART.paint(a)})">${em(e)}<b>${t}</b><small>${d}</small></button>`).join("")}</div></section>
  <div class="two"><button data-go="phanxa" style="--c:#5b46c9"><i>${em("26a1")}</i>Phản xạ 6 giây<small>Nghe một câu, đáp lại thật nhanh</small></button><button ${d.length?'data-go="onbai"':nn?'data-go="on-moi"':"disabled"} style="--c:#08756b"><i>${em("1f9e0")}</i>${d.length?`Ôn ${Math.min(12,d.length)} câu và từ`:nn?`Ôn ${nn} câu vừa học`:"Ôn câu cũ"}<small>${d.length?"Nhìn tiếng Việt, bật ra tiếng Anh":nn?"Nhớ lại ngay cho chắc":near?`Lượt tới: ${near.split("-").reverse().slice(0,2).join("/")}`:"Học xong một bài là có câu để ôn"}</small></button></div></div>`)}
/* bốn nhóm của trang Luyện tập: tên, mô tả, biểu tượng, tranh nền */
const HUB={noi:["Nói","Theo cặp, hỏi lại, xử lý chuyện bất ngờ","1f4ac",1],nghe:["Nghe","Nhiều giọng, nhại theo, video","1f3a7",4],tu:["Từ vựng","Thẻ từ, sổ và kho câu của bạn","1f4c7",2],am:["Phát âm","Âm cần sửa, trọng âm, mức nói","1f5e3",12]};
const row4=(h,e,t,s)=>`<button class="wide q" data-go="${h}"><i>${em(e)}</i><span>${t}<small>${s}</small></span></button>`;
function group(k){
  const pl=c=>`${Object.keys(S.pl).filter(x=>x[0]===c).length}/16 chủ đề đã luyện`,t=Object.keys(S.srs).filter(k=>k[1]!==":").length;tint(1);
  const L={
  noi:()=>[row4("ngaydau","1f399","Tôi của ngày đầu và hôm nay",S.tn[1]?tnDue()?`Tới lượt ghi lại: ${TNN[tnDue()].toLowerCase()}`:"Nghe lại các bản ghi của bạn":"Ghi giọng hôm nay để sau này nghe mình tiến bộ"),row4("truyen","1f3ac","Truyện: Cánh cửa xanh","Bạn là nhân vật chính, chọn câu nào truyện rẽ hướng đó"),row4("noinham","1f602","Chuyện hài vì nói nhầm","I'm bored hay I'm boring? Đọc cười rồi nói lại cho đúng"),row4("sau","1f5e3","Nói sâu hơn","Hội thoại thứ hai giống ngoài đời, hai mức câu, chuyện ở Việt Nam"),row4("cap","1f91d","Nói theo cặp",`Rủ một bạn, mỗi người một thẻ vai. ${pl("c")}`),row4("hoi","1f4ac","Trả lời, thêm ý, hỏi lại",`Giữ câu chuyện không bị đứt. ${pl("x")}`),row4("ngo","26a1","Tình huống bất ngờ",`Hết món, nhầm phòng, đổi giờ. ${pl("t")}`),row4("viec","1f4bc","Tình huống theo nghề",JOBS.map(g=>g.t.toLowerCase()).join("; ").replace(/^./,x=>x.toUpperCase())),errList().length?row4("loi","1f4dd","Luyện lại câu đã sửa",`${errList().length} câu bạn từng nói chưa chuẩn`):""].join("")+`</section><section class="g"><h2>Chọn người để nói chuyện</h2><div class="ppl">${CALLS.map((c,i)=>`<button data-go="noi-${i+1}" style="--c:${UC[i]}"><span class="pic">${ART.bust(i)}</span>${esc(DATA[i].t)}<small>${S.c[i+1]?`${S.c[i+1]} lần`:esc(c.w.split(",")[0])}</small></button>`).join("")}</div>`,
  nghe:()=>row4("nghegiong","1f442","Nghe nhiều giọng","Anh, Úc, Ấn Độ và bốn giọng khác, có tiếng ồn quán")+row4("nghe","1f3a7","Nghe và nhại theo","Tự chạy, hợp lúc đi bộ hay nấu ăn")+row4("video","1f3ac","Video theo chủ đề",`${VIDEO.flat().length} video YouTube, có bài tập và nhại từng câu`),
  tu:()=>row4("the","1f4c7","Thẻ từ vựng",`${known()}/${CARDS.flat().length} từ đã nhớ, chia theo ${CARDS.length} chủ đề`)+row4("so","1f4d4","Sổ của tôi",`${MY.filter((_,i)=>mySay(i)).length}/${MY.length} câu về bạn, ${Object.keys(S.srs).filter(k=>k[0]==="w"&&kept(k)).length} từ đã lưu`)+(t?`</section><section><h2>Kho câu của bạn (${t})</h2>${LES.filter(k=>S.srs[k+"-0"]).map(k=>{const x=get(k);return`<details class="acc"><summary>${esc(x.l.t)}${ic("down")}</summary><div class="chat">${x.l.p.map((p,i)=>`<button class="ln" data-p="${k}|p${i}">${esc(p[0])}<small>${esc(p[1])}</small></button>`).join("")}</div></details>`}).join("")}`:""),
  am:()=>row4("giong","1f5e3","Đánh giá phát âm",S.pr.h.length?`Lần gần nhất ${S.pr.h.at(-1)[1]}%. Xem âm cần sửa`:"Đọc 9 câu, biết âm nào cần sửa trước")+row4("nhip","1f3a4","Trọng âm và ngữ điệu","Xem giọng bạn lên xuống cạnh giọng mẫu")+row4("mucnoi","1f4c8","Mức nói theo tháng",S.mn.length?`Lần gần nhất: mức ${S.mn.at(-1)[5]}, ${S.mn.at(-1)[2]} từ mỗi phút`:"Nói 60 giây, đo tốc độ và chỗ ngừng")};
  const[n,d,e,a]=HUB[k];
  tab("on",`<div class="wrap stack"><div class="g">${upTo("on","Quay lại Luyện tập")}<div class="ban" style="background-image:linear-gradient(90deg,rgb(9 34 72/.86),rgb(9 34 72/.35)),url(${ART.paint(a)})">${em(e)}<div><h1>${n}</h1><p>${d}</p></div></div></div><section class="grp">${L[k]()}</section></div>`)}
/* tìm câu: gõ tiếng Việt có dấu hoặc không dấu, hoặc tiếng Anh */
const fold=s=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d").replace(/wi-fi/g,"wifi").replace(/['’]/g,"").replace(/[^a-z0-9]+/g," ").trim();
let IDX;const index=()=>IDX??=[...RESCUE.flatMap((r,a)=>r.p.map((p,b)=>({p,f:"r",k:`${a}_${b}`,x:fold(r.t)}))),...LES.flatMap(id=>{const{u,l}=get(id),x=fold(`${u.t} ${l.t} ${l.can}`);return[...l.p.map((p,i)=>({p,f:id,k:"p"+i,x})),...l.d.map((p,i)=>({p,f:id,k:"d"+i,x})).filter((_,i)=>i%2)]})].map(o=>({...o,h:` ${fold(o.p[0])} ${fold(o.p[1])} `}));
function find(q){const w=[...new Set(fold(q).split(" ").filter(Boolean))];if(!w.length)return[];const seen=new Set();
  return index().map(o=>{const a=w.filter(t=>o.h.includes(" "+t)).length,b=w.filter(t=>(o.h+o.x+" ").includes(" "+t)||o.x.startsWith(t)).length;return{o,s:a*2+b+w.filter(t=>o.h.includes(` ${t} `)).length+(o.h.includes(` ${fold(q)} `)||` ${o.x} `.includes(` ${fold(q)} `)?5:o.h.includes(" "+fold(q))?2:0),b}}).filter(x=>x.b>=Math.max(1,Math.ceil(w.length*.6))).sort((a,b)=>b.s-a.s).map(x=>x.o).filter(o=>!seen.has(o.p[0])&&seen.add(o.p[0])).slice(0,12)}
const SOON=[["Quán cà phê","2-1"],["Nhà hàng","2-2"],["Mua đồ","3-1"],["Hỏi đường","4-1"],["Taxi","4-2"],["Sân bay","8-1"],["Khách sạn","8-2"],["Khám bệnh","6-2"],["Gọi điện","7-1"],["Phỏng vấn","9-1"],["Họp","9-3"],["Tổng đài","7-4"]];
/* tên ngắn của 5 nhóm câu trong RESCUE */
const SOS=[["1f442","Nghe không kịp"],["1f914","Cần nghĩ thêm"],["1f4ad","Quên từ"],["1f6a8","Cần giúp gấp"],["1f4ac","Nối tiếp chuyện"]];
function rescue(keep){
  tint(1);tab("cuu",`<div class="wrap stack"><div class="g"><h1>Bạn cần nói gì?</h1><label class="srch">${ic("find")}<input type="search" id="sq" autocomplete="off" enterkeyhint="search" placeholder="Ví dụ: tính tiền, dị ứng, trễ" aria-label="Tìm câu cần nói"></label><h2>Bạn đang bí chỗ nào?</h2><div class="chips sos">${SOS.map(([e,t],i)=>`<button data-r5="${i}" aria-pressed="false">${em(e)}${t}</button>`).join("")}</div><h2>Hoặc bạn đang ở đâu?</h2><div class="chips scr">${SOON.map(x=>`<button data-s="${x[1]}" aria-pressed="false">${em(ART.icon(...x[1].split("-").map(Number)))}${x[0]}</button>`).join("")}</div></div><div class="stack" id="rs"></div></div>`);
  const box=$("#rs"),inp=$("#sq"),card=(p,f,k)=>`<button class="res" data-r="${f}|${k}"><span lang="en">${esc(p[0])}</span><small>${esc(p[1])}</small></button>`;let sel="",sos=0;
  const draw=()=>{const q=inp.value.trim();$$("[data-s]").forEach(b=>{const y=!q&&b.dataset.s===sel;b.classList.toggle("sel",y);b.setAttribute("aria-pressed",y)});$$("[data-r5]").forEach((b,i)=>{const y=!q&&!sel&&i===sos;b.classList.toggle("sel",y);b.setAttribute("aria-pressed",y)});
    if(q){const r=find(q);box.innerHTML=`<section class="g" aria-live="polite">${r.length?r.map(o=>card(o.p,o.f,o.k)).join(""):`<p>Chưa có câu nào khớp với "${esc(q)}". Thử từ ngắn hơn, hoặc dùng câu này:</p>${card(RESCUE[2].p[1],"r","2_1")}`}</section>`}
    else if(sel){const{l}=get(sel);box.innerHTML=`<section class="g"><h2>${esc(l.t)}</h2>${l.p.map((p,i)=>card(p,sel,"p"+i)).join("")}<button class="txt" data-go="bai-${sel}">Học cả bài này</button></section>`}
    else{const r=RESCUE[sos];box.innerHTML=`<section class="g"><h2>${esc(r.t)}</h2><p class="dim">Bấm một câu để nghe và hiện chữ thật to cho người đối diện đọc.</p>${r.p.map((p,b)=>card(p,"r",`${sos}_${b}`)).join("")}</section>`}};
  if(keep){inp.value=keep.q;sel=keep.sel;sos=keep.sos}draw();inp.oninput=draw;$$("[data-s]").forEach(b=>b.onclick=()=>{inp.value="";sel=sel===b.dataset.s?"":b.dataset.s;draw()});$$("[data-r5]").forEach(b=>b.onclick=()=>{inp.value="";sel="";sos=+b.dataset.r5;draw()});
  box.onclick=e=>{const b=e.target.closest("[data-r]");if(!b)return;const[f,k]=b.dataset.r.split("|"),p=index().find(o=>o.f===f&&o.k===k).p,st={q:inp.value,sel,sos},top=scrollY;play(f,k);app.className="";app.innerHTML=`<div class="full"><b lang="en">${esc(p[0])}</b><p>${esc(p[1])}</p><div class="row"><button data-p="${f}|${k}">${ic("play")}Nghe lại</button><button data-p="${f}|${k}|1">${ic("slow")}Chậm</button><button id="bk">Quay lại</button></div></div>`;scrollTo(0,0);$("#bk").onclick=()=>{hush();rescue(st);scrollTo(0,top)}}}
/* các mục đang mở ở trang Của tôi, nhớ trong lúc dùng app */
const opened=new Set();
async function mine(){
  certs();const k=streak(),st=stamps(),dn=LES.filter(x=>S.done[x]),mn=Object.keys(S.m).length;tint(1);
  tab("toi",`<div class="wrap stack"><div class="g"><h1>${esc(me.name)}</h1><p class="dim">${esc(me.mail)}<br><span id="sync">${syncText()}</span></p>${state!=="out"?"":`<button class="gbtn" id="in" style="border-color:var(--rule)">${GI}Đăng nhập lại</button><div id="er" class="miss"></div>`}</div>
  <div class="nums"><div><b>${k.n}</b>ngày liên tiếp</div><div><b>${S.said}</b>câu đã nói</div><div><b>${mn}</b>nhiệm vụ ngoài đời</div></div>${weekRow(k)}
  <div class="folds">${[
  ["1f6c2","Hộ chiếu giao tiếp",`${st.filter(Boolean).length}/${DATA.length} con dấu`,`<p class="dim">Xong 4 bài và thử thách nói của một chặng thì được đóng dấu.</p><div class="pass">${DATA.map((u,i)=>`<div class="${st[i]?"on":""}" style="--c:${UC[i]}"><i>${em(ART.STAMP[i])}</i>${esc(u.t)}</div>`).join("")}</div><button data-go="giay">Giấy chứng nhận của tôi (${Object.keys(S.ct).length}/${DATA.length/4})</button>`],
  ["1f3a4","Nghe mình tiến bộ","So giọng lúc đầu và bây giờ",`<button data-go="ngaydau">Tôi của ngày đầu và hôm nay</button><div id="vo" class="g"><p class="dim">Bản ghi âm thử thách nói và trò chuyện sẽ nằm ở đây, để bạn so giọng mình lúc đầu và sau này. Bản ghi chỉ giữ trong máy, trừ khi bạn bấm gửi cô.</p></div>${VO||Object.keys(S.fb).length?`<button data-go="gopy">Xem góp ý của cô</button>`:""}`],
  ["1f3af","Tôi nói được rồi",`${dn.length} việc làm được bằng tiếng Anh`,`${dn.length?`<ul style="padding-left:20px">${dn.map(x=>`<li>${esc(get(x).l.can[0].toUpperCase()+get(x).l.can.slice(1))}</li>`).join("")}</ul>`:`<p class="dim">Mỗi bài học xong sẽ thêm một điều bạn làm được bằng tiếng Anh vào đây.</p>`}`],
  ["1f3c5","Huy hiệu",`${BADGES().filter(b=>b[2]>=b[3]).length}/${BADGES().length} huy hiệu`,`<div class="bad">${BADGES().map((b,i)=>`<div class="${b[2]>=b[3]?"on":""}">${em(MEDAL[i])}<span><b>${b[0]}</b><small>${b[1]}</small><i class="mt"><i style="width:${Math.min(100,b[2]/b[3]*100)}%"></i></i></span><span>${b[2]>=b[3]?ic("ok"):`${b[2]}/${b[3]}`}</span></div>`).join("")}</div>`],
  ["1f3c6","Bảng tuần của lớp",S.nick?`Bạn đang tham gia với tên ${esc(S.nick)}`:"Tham gia nếu bạn thích thi đua",`${me?`<p class="dim">Ai muốn tham gia mới hiện tên. Điểm tính từ bài học và câu nói trong tuần, thứ Hai làm lại từ đầu.</p><form class="row" id="nf"><input type="text" id="nk" maxlength="20" placeholder="Biệt danh của bạn" aria-label="Biệt danh" value="${esc(S.nick)}" style="flex:1 1 180px"><button>${S.nick?"Đổi tên":"Tham gia"}</button>${S.nick?'<button type="button" class="txt" id="lv">Rời bảng</button>':""}</form><div id="bd"></div>`:`<p class="dim">Đăng nhập bằng Gmail để tham gia.</p>`}`],
  ["23f0","Nhắc tôi học mỗi ngày","Đặt giờ nhắc trong lịch của bạn",remind()],
  ["1f527","Cài đặt","Giọng đọc, nền tối, điểm bắt đầu",`<label class="set">Giọng đọc chậm hơn một chút<input type="checkbox" id="sl" ${S.set.slow?"checked":""}></label><label class="set">Tiếng báo khi làm đúng<input type="checkbox" id="mu" ${S.set.mute?"":"checked"}></label>${ASR.can()&&(ASR.has()||!canHear())?`<div class="set">${ASR.has()?`Bộ nghe đã tải (${ASR.MB} MB)<button id="xe">${ASR.on()?"Xóa":"Thử lại"}</button>`:`<div id="er3" style="flex:1"></div>`}</div>`:""}<label class="set">Nền tối<input type="checkbox" id="dk" ${(ls.g("gt:theme")||(matchMedia("(prefers-color-scheme:dark)").matches?"dark":"light"))==="dark"?"checked":""}></label>
  <div class="set"><span>Lý do học và điểm bắt đầu</span><button id="su">Đổi</button></div><div class="set"><span>Kiểm tra đầu vào${S.lv?`<small>Lần gần nhất: khoảng ${esc(S.lv.v)}</small>`:""}</span><button data-go="kiemtra">${S.lv?"Làm lại":"Làm bài"}</button></div>
  <p class="dim" style="padding-top:14px;font-size:14px">Khi chấm câu nói, trình duyệt gửi giọng của bạn tới dịch vụ nhận giọng nói của Google hoặc Apple. App không lưu giọng đó.</p>${me?'<button class="txt" id="so">Đăng xuất</button>':""}`]
  ].map(([e,t,d,h],i)=>`<details class="fold${i?"":" book"}"${opened.has(i)?" open":""}><summary>${em(e)}<span><b>${t}</b><small>${d}</small></span>${ic("down")}</summary><div class="g">${h}</div></details>`).join("")}</div></div>`);
  $$(".fold").forEach((d,i)=>d.ontoggle=()=>d.open?opened.add(i):opened.delete(i));
  if($("#in"))$("#in").onclick=login;remindOn();
  $("#sl").onchange=e=>{S.set.slow=e.target.checked;save()};$("#mu").onchange=e=>{S.set.mute=!e.target.checked;save();ding()};$("#dk").onchange=e=>{ls.s("gt:theme",root.dataset.theme=e.target.checked?"dark":"light")};$("#su").onclick=setup;if($("#er3"))ears($("#er3"),()=>go("toi"));if($("#xe"))$("#xe").onclick=async()=>{if(ASR.on()){await ASR.drop();toast("Đã xóa bộ nghe.")}else{ASR.retry();toast("App sẽ thử lại bộ nghe ở lần nói tới.")}go("toi")};
  if($("#so"))$("#so").onclick=async()=>{await sync();try{await CLOUD.signOut()}catch(e){}me=null;VO=null;ls.d("gt:me");S=join(ls.g(key()));gate("Bạn đã đăng xuất.")};
  if(me){$("#nf").onsubmit=async e=>{e.preventDefault();const v=$("#nk").value.trim();if(!v)return;S.nick=v;save();await sync();mine()};if($("#lv"))$("#lv").onclick=async()=>{S.nick="";bd="";save();try{await CLOUD.board(await CLOUD.user())}catch(e){}mine()};
    CLOUD.top(monday()).then(r=>{const e=$("#bd");if(e)e.innerHTML=r.length?r.slice(0,10).map((x,i)=>`<div class="bd${x.id===me.uid?" me":""}"><span>${i+1}</span><span>${esc(x.nick)}</span><span>${+x.xp||0}</span></div>`).join(""):'<p>Tuần này chưa có ai. Bạn mở hàng nhé?</p>'}).catch(()=>{const e=$("#bd");if(e)e.innerHTML='<p class="dim">Chưa tải được bảng tuần.</p>'})}
  const L=VOICES(),vs=await Promise.all(L.map(x=>vget(x[0])));
  if(vs.some(Boolean)&&$("#vo"))$("#vo").innerHTML=vs.map((v,i)=>v?`<div class="g note"><b>${esc(L[i][1])}</b>${takes(v)}<div class="g co" data-co="${i}"></div></div>`:"").join("");$$("[data-co]").forEach(e=>toTeacher(e,L[e.dataset.co][0]))}
/* ---------- Giấy chứng nhận: cứ xong 4 chặng bất kỳ được một tờ, ghi lại lúc nhận nên học lại bài không làm đổi tờ cũ ---------- */
function certs(){
  const got=new Set(Object.values(S.ct).flatMap(c=>c[1])),free=stamps().map((x,i)=>x&&!got.has(i+1)?i+1:0).filter(Boolean),nw=[];let n=Object.keys(S.ct).length;
  while(free.length>=4){S.ct[++n]=[day(),free.splice(0,4),S.said];nw.push(n)}if(nw.length)save();certs.left=free.length;return nw}
const dmy=s=>s.split("-").reverse().join("/"),full=()=>S.nm||me?.name||"Người học";
function papers(){
  certs();tint(1);const n=Object.keys(S.ct).length,N=DATA.length/4;
  tab("toi",`<div class="wrap stack"><div class="g">${upTo("toi")}<h1>Giấy chứng nhận</h1><p class="dim">Cứ xong 4 chặng, bạn nhận một tờ có tên mình. Một chặng tính là xong khi đủ 4 bài và thử thách nói.</p></div>
  <section class="g">${Array.from({length:N},(_,i)=>{const c=S.ct[i+1];return c?`<button class="wide q" data-go="giay-${i+1}"><i>${em("1f393")}</i><span>Giấy chứng nhận số ${i+1}<small>Ngày ${dmy(c[0])}. ${c[1].map(a=>esc(DATA[a-1].t)).join(", ")}</small></span></button>`:`<div class="wide q lock"><i>${em("1f393")}</i><span>Giấy chứng nhận số ${i+1}<small>${i===n?`Đã xong ${certs.left}/4 chặng`:`Mở sau tờ số ${i}`}</small>${i===n?`<i class="mt"><i style="width:${certs.left*25}%"></i></i>`:""}</span></div>`}).join("")}</section>
  ${n<N?`<button class="go" data-go="${nextId()?"bai-"+nextId():"hoc"}">Học bài tiếp theo</button>`:""}</div>`)}
const pic=async src=>{const i=new Image();i.src=src;await i.decode();return i};
async function drawPaper(n){
  const[d,A4,said]=S.ct[n],W=1600,H=1130,c=document.createElement("canvas");c.width=W;c.height=H;const g=c.getContext("2d"),name=full(),SF='"Source Serif 4",Georgia,serif',BF='"Be Vietnam Pro",sans-serif',f=(w,s,F=BF)=>g.font=`${w} ${s}px ${F}`,tx="Giấy chứng nhận đã hoàn thành chặng"+name;
  await Promise.race([Promise.all([`700 80px ${SF}`,`600 30px ${BF}`,`500 30px ${BF}`].map(x=>document.fonts.load(x,tx))),new Promise(r=>setTimeout(r,3000))]).catch(()=>{});
  g.fillStyle="#1c5a94";g.fillRect(0,0,W,H);try{const im=await pic(ART.paint(A4[0])),k=Math.max(W/im.width,H/im.height);g.drawImage(im,(W-im.width*k)/2,(H-im.height*k)/2,im.width*k,im.height*k)}catch(e){}
  g.shadowColor="rgb(9 34 72/.35)";g.shadowBlur=40;g.fillStyle="#fdf8ec";g.beginPath();g.roundRect(80,80,W-160,H-160,46);g.fill();g.shadowBlur=0;
  g.strokeStyle="#d5a94a";g.lineWidth=4;g.beginPath();g.roundRect(108,108,W-216,H-216,30);g.stroke();g.lineWidth=1.5;g.beginPath();g.roundRect(120,120,W-240,H-240,22);g.stroke();
  g.textAlign="center";const mid=W/2,T=(t,y,w,s,col,F,maxw=1240)=>{do f(w,s,F);while(g.measureText(t).width>maxw&&(s-=2)>16);g.fillStyle=col;g.fillText(t,mid,y)};
  T("Nói được ngay, tiếng Anh giao tiếp",200,600,28,"#1c5a94");T("Giấy chứng nhận",292,700,82,"#12284c",SF);T("Trao cho",352,500,28,"#5d6678");T(name,452,700,86,"#1c5a94",SF);
  g.strokeStyle="#d5a94a";g.lineWidth=3;g.beginPath();g.moveTo(mid-260,486);g.lineTo(mid+260,486);g.stroke();
  T(`đã hoàn thành ${A4.length} chặng tự học, 16 bài và 4 thử thách nói`,546,500,32,"#12284c");
  for(const[i,a]of A4.entries()){const x=mid+(i-1.5)*310,y=670;g.fillStyle="#fff";g.beginPath();g.arc(x,y,66,0,7);g.fill();g.strokeStyle=UC[a-1];g.lineWidth=6;g.stroke();try{g.drawImage(await pic(`img/${ART.STAMP[a-1]}.webp`),x-42,y-42,84,84)}catch(e){}
    f(600,25);g.fillStyle="#12284c";const L=[""];for(const w of DATA[a-1].t.split(" ")){const z=(L.at(-1)+" "+w).trim();if(g.measureText(z).width>280&&L.at(-1))L.push(w);else L[L.length-1]=z}L.slice(0,2).forEach((t,k)=>g.fillText(t,x,784+k*33))}
  T(`Đã nói thành tiếng ${said.toLocaleString("vi")} câu tiếng Anh`,878,600,30,"#1c5a94");
  g.textAlign="left";f(500,27);g.fillStyle="#5d6678";g.fillText("Ngày cấp",170,936);f(600,30);g.fillStyle="#12284c";g.fillText(dmy(d),170,974);
  g.textAlign="right";f(500,27);g.fillStyle="#5d6678";g.fillText("Giáo viên",W-170,936);f(700,36,SF);g.fillStyle="#12284c";g.fillText("Ms. Ngọc Huyền",W-170,976);
  g.textAlign="center";T("Ghi nhận hoàn thành phần tự học, không phải chứng chỉ trình độ.",978,500,20,"#5d6678",BF,620);
  return new Promise(r=>c.toBlob(r,"image/png"))}
/* lưu hoặc chia sẻ một tệp: điện thoại mở bảng chia sẻ, máy tính tải về */
async function giveFile(bl,name){
  const file=new File([bl],name,{type:bl.type});if(navigator.maxTouchPoints&&navigator.canShare?.({files:[file]})){try{await navigator.share({files:[file]});return}catch(e){if(e.name==="AbortError")return}}
  const a=document.createElement("a");a.href=URL.createObjectURL(bl);a.download=name;document.body.append(a);a.click();a.remove();toast("Đã tải về máy.")}
function paper(n){
  tint(S.ct[n][1][0]);let bl=null,turn=0;
  tab("toi",`<div class="wrap stack"><div class="g">${upTo("giay")}<h1>Giấy chứng nhận số ${n}</h1></div><div id="cv" class="cert" aria-live="polite"><p class="dim">Đang vẽ giấy chứng nhận…</p></div>
  <button class="go" id="sv" disabled>${navigator.maxTouchPoints?"Lưu ảnh hoặc chia sẻ":"Tải ảnh về"}</button><p class="dim">Trên điện thoại, bạn cũng có thể giữ tay vào ảnh để lưu. Ảnh có tên bạn, chỉ đăng nơi bạn muốn.</p>
  <form class="g" id="nf2"><label class="g">Tên trên giấy<input type="text" id="nm" maxlength="40" value="${esc(full())}"></label><button>Đổi tên</button></form></div>`);
  const draw=async()=>{const t=++turn,b=await drawPaper(n),o=$("#cv");if(t!==turn||!o||!$("#sv"))return;if(!b){o.innerHTML="<p>Máy này chưa vẽ được ảnh. Bạn thử mở bằng Chrome hoặc Safari nhé.</p>";return}bl=b;o.innerHTML=`<img alt="Giấy chứng nhận của ${esc(full())}, xong ${S.ct[n][1].map(a=>esc(DATA[a-1].t)).join(", ")}" src="${URL.createObjectURL(b)}">`;$("#sv").disabled=false};
  $("#sv").onclick=()=>giveFile(bl,`giay-chung-nhan-${n}.png`);$("#nf2").onsubmit=e=>{e.preventDefault();const v=$("#nm").value.trim().replace(/\s+/g," ");if(!v)return;S.nm=v;save();$("#nm").blur();draw();toast("Đã đổi tên trên giấy.")};draw()}

/* ---------- Khung phiên học ---------- */
const keepPos=(id,i)=>ls.s("gt:pos",{id,i});
/* tranh bên trái khi học trên máy tính; điện thoại ẩn bằng CSS */
const side=who=>{const t=/^(bai|hocthe|cap|hoi|ngo|bt|nhai)-/.test(location.hash.slice(1));return`<aside class="side" aria-hidden="true"><div style="background-image:url(${ART.paint(topic)})">${ART.bust(who??topic-1)}${t?`<p><small>Chủ đề ${topic}</small>${esc(DATA[topic-1].t)}</p>`:""}</div></aside>`};
function session(steps,{id,back="hoc",end,total,who}){
  const p=ls.g("gt:pos");let i=id&&p?.id===id&&p.i<steps.length?p.i:0;
  const show=()=>{
    cut();hush();if(i>=steps.length){ls.d("gt:pos");end();return}if(id)keepPos(id,i);
    app.className="";app.innerHTML=`<div class="ses duo2">${side(who)}<div class="bar"><button aria-label="Thoát bài">${ic("x")}</button><div role="progressbar" aria-label="Tiến trình bài" aria-valuenow="${i}" aria-valuemax="${total||steps.length}"><i style="width:${i/(total||steps.length)*100}%"></i></div></div><main class="main" tabindex="-1"></main><div class="foot"></div></div>`;
    $(".bar button").onclick=()=>go(back);scrollTo(0,0);const m=$(".main"),f=$(".foot");m.focus({preventScroll:true});let used=false;const next=()=>{if(!used){used=true;i++;show()}};steps[i](m,f,next)};
  show()}
const btn=(f,t,fn,off)=>{f.innerHTML=`<button class="go"${off?" disabled":""}>${t}</button>`;const b=$("button",f);b.onclick=fn;return b};
/* nút tiếp tục mở khi đã nói; ai chưa tiện nói thì bỏ qua lượt */
const speakFoot=(f,next)=>{const b=btn(f,"Tiếp tục",next,true),s=document.createElement("button");s.className="txt";s.textContent="Chỗ này chưa tiện nói, bỏ qua";s.onclick=next;f.append(s);return()=>{b.disabled=false;s.remove()}};

/* một lượt nói: hình và tên người nói nằm cạnh bong bóng. Giọng của "Bạn" luôn khác giới với người kia nên hình cũng vậy */
const meOf=who=>ART.GEN[who]==="f"?10:4;
const says=(who,nm,line,me,more="")=>`<div class="tr${me?" mine":""}"><div class="av">${ART.bust(who)}</div><div class="tb"><b class="nm">${nm}</b>${line}${more}</div></div>`;

/* ---------- Bài học ---------- */
const CONF=["Chưa dám","Hơi run","Tạm ổn","Khá tự tin","Nói được ngay"];
const confBox=(m,q,cb)=>{const d=document.createElement("div");d.className="g";d.innerHTML=`<h3>${q}</h3><div class="conf">${CONF.map((c,i)=>`<button aria-label="${i+1}, ${c}">${ART.mood(i)}</button>`).join("")}</div><p class="dim" aria-live="polite">Chọn một gương mặt giống bạn nhất.</p>`;m.append(d);$$("button",d).forEach((b,i)=>b.onclick=()=>{$$("button",d).forEach(x=>x.classList.toggle("sel",x===b));$("p",d).textContent=CONF[i];cb(i+1)})};
function gap(t){ /* che bớt từ dài, vẫn chừa chữ cái đầu để gợi nhớ */
  let n=0;return t.split(" ").map(w=>{const c=w.replace(/[^A-Za-z]/g,"");if(c.length>3&&!w.includes("'")&&n++%3!==2)return w.replace(/[A-Za-z]/g,(x,i)=>i?`<u>${x}</u>`:x).replace(/<\/u><u>/g,"");return esc(w)}).join(" ")}
function lesson(id){
  const{u,a,b,l}=get(id),who=ART.partner(a,b);tint(a);pack(id).catch(()=>{});let before=0,after=0,said0=S.said;const st=[];slip=new Set();
  st.push((m,f,next)=>{m.innerHTML=`<div class="card">${ART.scene(a,who)}<div class="big"><p>Chặng ${a}: ${esc(u.t)}</p><b>${esc(l.t)}</b><p>Sau bài này, bạn có thể ${esc(l.can)}.</p></div></div>`;confBox(m,"Ngay lúc này, bạn tự tin tới đâu?",v=>before=v);btn(f,"Vào bài",next)});
  l.p.forEach((p,i)=>st.push((m,f,next)=>{m.innerHTML=`<div class="big peek">${ART.bust(who)}<p>Mẫu câu ${i+1}/5</p><b lang="en">${esc(p[0])}</b><p>${esc(p[1])}</p><div class="row">${sndBtns(id,"p"+i)}</div></div>${tipw()}<div></div>`;const ok=speakFoot(f,next);mic(m.lastChild,p[0],ok);play(id,"p"+i)}));
  const quiz=mix([0,1,2,3,4]);
  quiz.slice(0,2).forEach(i=>st.push((m,f,next)=>{const o=mix([i,...mix([0,1,2,3,4].filter(x=>x!==i)).slice(0,2)]);m.innerHTML=`<h2>Nghe và chọn nghĩa</h2><div class="row">${sndBtns(id,"p"+i)}</div><div class="opts">${o.map(x=>`<button data-x="${x}">${esc(l.p[x][1])}</button>`).join("")}</div><p aria-live="polite" class="said"></p>`;const go=btn(f,"Tiếp tục",next,true);
    $$(".opts button",m).forEach(b=>b.onclick=()=>{if(!go.disabled)return;const y=+b.dataset.x===i;b.classList.add(y?"ok":"no");if(y){ding();$(".said",m).textContent=l.p[i][0];go.disabled=false}else b.disabled=true});play(id,"p"+i)}));
  quiz.slice(2,4).forEach(i=>st.push((m,f,next)=>{const w=l.p[i][0].split(" "),bank=mix(w.map((x,k)=>k));let pick=[];m.innerHTML=`<h2>Ghép thành câu</h2><p>${esc(l.p[i][1])}</p><div class="tiles tray"></div><div class="tiles bank">${bank.map(k=>`<button data-k="${k}">${esc(w[k])}</button>`).join("")}</div><p aria-live="polite" class="said"></p>`;const b=btn(f,"Kiểm tra",()=>{
        if(b.dataset.ok){next();return}
        if(pick.map(k=>w[k]).join(" ")===w.join(" ")){b.dataset.ok=1;ding();b.textContent="Tiếp tục";$(".said",m).innerHTML='<span class="hit">Đúng rồi!</span>';$$(".tiles button",m).forEach(x=>x.disabled=true);play(id,"p"+i)}
        else{$(".said",m).innerHTML='<span class="miss">Chưa đúng thứ tự.</span> Bấm vào từ để gỡ ra.';play(id,"p"+i)}},true);
    const draw=()=>{$(".tray",m).innerHTML=pick.map(k=>`<button data-k="${k}">${esc(w[k])}</button>`).join("");$$(".bank button",m).forEach(x=>x.classList.toggle("used",pick.includes(+x.dataset.k)));b.disabled=pick.length<w.length};
    m.onclick=e=>{const t=e.target.closest("[data-k]");if(!t||b.dataset.ok)return;const k=+t.dataset.k;pick=pick.includes(k)?pick.filter(x=>x!==k):[...pick,k];$(".said",m).textContent="";draw()}}));
  st.push((m,f,next)=>{const n=l.s.split("___").length-1;m.innerHTML=`<h2>Biến thành câu của bạn</h2><p>Điền thông tin thật của bạn, hoặc chọn một gợi ý để có ngay câu mẫu.</p><div class="g">${Array.from({length:n},(_,i)=>`<input type="text" maxlength="60" autocomplete="off" autocapitalize="off" lang="en" aria-label="Chỗ trống ${i+1}" placeholder="Ví dụ: ${esc(n>1?(v=>i===n-1?v.slice(i).join(", "):v[i])(l.o[0].split(", ")):l.o[0])}">`).join("")}</div><div class="chips">${l.o.map(o=>`<button>${esc(o)}</button>`).join("")}</div><div class="big"><b lang="en"></b></div><div></div>`;
    const ins=$$("input",m),out=$(".big b",m),box=m.lastChild;const ok=speakFoot(f,next);let t;const draw=()=>{let i=0;out.textContent=l.s.replace(/___/g,()=>ins[i++].value.trim()||"_____");clearTimeout(t);t=setTimeout(()=>{if(box.isConnected){cut();if(ins.every(x=>x.value.trim()))mic(box,out.textContent,ok);else box.innerHTML=""}},350)};
    ins.forEach(x=>x.oninput=draw);$$(".chips button",m).forEach((b,k)=>b.onclick=()=>{const v=n>1?l.o[k].split(", "):[l.o[k]];ins.forEach((x,i)=>x.value=i===n-1?v.slice(i).join(", "):v[i]);draw()});draw()});
  st.push((m,f,next)=>{m.innerHTML=`<h2>Nghe cả đoạn hội thoại</h2><div class="row"><button id="al">${ic("play")}Nghe từ đầu</button><button id="vi" aria-pressed="false">Hiện nghĩa</button></div><div class="chat">${l.d.map((d,i)=>says(i%2?meOf(who):who,i%2?"Bạn":"Người kia",`<button class="ln${i%2?" me":""}" data-l="${i}" lang="en">${esc(d[0])}<small lang="vi" hidden>${esc(d[1])}</small></button>`,i%2)).join("")}</div>`;
    const lit=i=>$$(".ln",m).forEach((x,k)=>{x.classList.toggle("on",k===i);x.closest(".tr").classList.toggle("spk",k===i)});const all=async()=>{for(let i=0;i<6;i++){lit(i);if(!await play(id,"d"+i))return;}lit(-1)};
    $("#al").onclick=all;$("#vi").onclick=e=>{const s=e.target.textContent==="Hiện nghĩa";e.target.textContent=s?"Ẩn nghĩa":"Hiện nghĩa";e.target.setAttribute("aria-pressed",s);$$(".ln small",m).forEach(x=>x.hidden=!s)};
    $$("[data-l]",m).forEach(b=>b.onclick=()=>{lit(+b.dataset.l);play(id,"d"+b.dataset.l)});btn(f,"Tới lượt tôi nói",next);all()});
  /* đóng vai 2 vòng: nhìn chữ, rồi chữ bị che. Nói từ nghĩa tiếng Việt để dành cho phần ôn */
  [["Vòng 1: nhìn và nói","Bạn đóng vai bong bóng bên phải."],["Vòng 2: chữ bị che bớt","Cố nhớ phần bị che. Bí thì bấm xem."]].forEach((r,k)=>[1,3,5].forEach(i=>st.push((m,f,next)=>{
    const d=l.d,shown=k?gap(d[i][0]):esc(d[i][0]);
    m.innerHTML=`<div><h2>${r[0]}</h2><p class="dim">${r[1]}</p></div><div class="chat">${i>1?`<div class="ln old" lang="en">${esc(d[i-3][0])}</div><div class="ln me old" lang="en">${esc(d[i-2][0])}</div>`:""}${says(who,"Người kia",`<button class="ln on" data-p="${id}|d${i-1}" lang="en">${esc(d[i-1][0])}<small lang="vi">${esc(d[i-1][1])}</small></button>`)}${says(meOf(who),"Bạn",`<div class="ln me"><span lang="en">${shown}</span><small lang="vi">${esc(d[i][1])}</small></div>`,1)}</div><div class="row">${k?'<button id="pk">Xem câu mẫu</button>':""}<button data-p="${id}|d${i}">${ic("play")}Nghe câu mẫu</button></div><div></div>`;
    const ok=speakFoot(f,next);if(k)$("#pk").onclick=()=>$(".ln.me:not(.old) span",m).textContent=d[i][0];mic(m.lastChild,d[i][0],ok);play(id,"d"+(i-1))})));
  st.push((m,f,next)=>{m.innerHTML=`<h2>Mang ra đời thật</h2><div class="note wi">${em("1f4a1")}<h3>Mẹo nói tự nhiên</h3><p>${esc(l.tip)}</p></div><div class="note sunny wi">${em("1f3af")}<h3>Nhiệm vụ của bạn</h3><p>${esc(l.m)}</p>${opener("sm","Xem lời mẫu")}</div><div class="note smp" id="sm" hidden><p class="dim">Một cách nói mẫu. Bạn thay bằng chuyện của mình nhé.</p>${model(SAMPLE[a-1].m[b-1],"s"+a,"m"+b)}</div><label class="ck"><input type="checkbox" ${S.m[id]?"checked":""}><span>Tôi đã làm nhiệm vụ này</span></label><p class="dim">Chưa làm được ngay thì cứ học xong bài, lúc nào làm rồi mở lại đánh dấu.</p>`;$("input",m).onchange=e=>{if(e.target.checked)S.m[id]=1;else delete S.m[id];save()};confBox(m,"Bây giờ bạn tự tin tới đâu?",v=>after=v);btn(f,"Hoàn thành bài",next)});
  const old=won();
  session(st,{id,who,end(){
    const n=S.said-said0;S.done[id]={at:Date.now(),b:before||S.done[id]?.b||0,a:after||S.done[id]?.a||0};
    mark("l");l.p.forEach((_,i)=>{const k=`${id}-${i}`;if(!S.srs[k])S.srs[k]=[0,add(day(),1),Date.now()]});finish(old,20+n,{redo:"bai-"+id,ai:aiScene(a,"The topic (in Vietnamese): "+l.t+". My goal: "+l.can,l.p.map(x=>x[0])),t:"Bạn vừa nói được thêm một việc",can:l.can,n,before,after,a,who,extra:`${slip.size?`<section class="g"><h3>Từ nên luyện lại</h3><p class="dim">Máy chưa nghe ra những từ này. Bấm để nghe rồi nói theo.</p><div class="chips">${[...slip].slice(0,8).map(w=>`<button data-word="${esc(w)}" lang="en">${ic("play")}${esc(w)}</button>`).join("")}</div></section>`:""}${epCard()}${DEEP[a-1]?`<button class="wide q" data-go="sau-${id}"><i class="vo">${ART.bust(DEEP[a-1][b-1].v-1)}</i><span>Hội thoại thứ hai của bài này<small>${esc(DEEP[a-1][b-1].s)}</small></span></button>`:""}`,more:`<section class="g"><h3>Video luyện thêm cho bài này</h3>${vcard(a,id.split("-")[1]-1)}</section>`})}})}
function party(){const d=document.createElement("div");d.className="conf2";d.innerHTML=Array.from({length:36},(_,i)=>`<i style="left:${Math.random()*100}%;background:${[...UC,"#ffd23f"][i%13]};animation-delay:${Math.random()*.7}s"></i>`).join("");document.body.append(d);setTimeout(()=>d.remove(),3500)}
function finish(old,xp,{t,can,n,before,after,a,extra="",more="",who,ai,redo}){
  /* redo: đường dẫn để làm lại, chỉ có ở phần cần nói. Chưa nói câu nào thì không khen, chỉ được 5 điểm */
  const mute=redo&&!n,ct=certs()[0];if(mute)xp=5;const first=studied(xp);soon(1500);const k=streak(),T=today(),at=T.findIndex(x=>!did(x.k)),nx=T[at],nw=[...won()].filter(x=>!old.has(x));if(!mute){party();ding([523,659,784,1047])}
  app.className="";app.innerHTML=`<div class="ses"><main class="main" style="justify-content:center"><div class="big peek">${ART.bust(who??(a||1)-1)}<p>${mute?"Bạn đã xem hết phần này":t}</p><b>${mute?"Giờ thử nói vài câu nhé":can?esc(can[0].toUpperCase()+can.slice(1)):"Giỏi lắm!"}</b>${mute?"<p>App chưa nghe câu nào của bạn. Khi có chỗ tiện nói, làm lại một lượt, chỉ cần nói ba câu cũng được.</p>":""}${before&&after>before?`<p>Tự tin tăng từ ${before} lên ${after} chỉ sau một bài.</p>`:""}</div><div class="nums"><div><b>${n}</b>câu vừa nói</div><div><b>+${xp}</b>điểm tuần</div><div><b>${k.n}</b>ngày liên tiếp</div></div>${mute?`<button data-go="${redo}">Làm lại và nói thử</button>`:""}${extra}${ct?`<button class="wide" data-go="giay-${ct}"><i>${em("1f393")}</i><span>Bạn vừa nhận giấy chứng nhận số ${ct}<small>Xong 4 chặng. Bấm để xem và lưu ảnh</small></span></button>`:""}${nw.length?`<div class="note sunny wi">${em("1f3c5")}<h3>Huy hiệu mới: ${nw.join(", ")}</h3></div>`:""}${first?weekRow(k):""}${first&&!S.set.rem?`<details class="acc"><summary>Đặt giờ nhắc để mai không quên${ic("down")}</summary>${remind()}</details>`:""}${stepsRow(T)}${more||ai?`<details class="acc" id="more"><summary>Luyện thêm nếu còn thời gian${ic("down")}</summary><div class="g">${more}${ai?aiBox(ai):""}</div></details>`:""}</main><div class="foot">${nx?`<button class="go" data-go="${nx.h}">Bước ${at+1}: ${nx.t}</button><div class="duo"><button class="txt" data-go="hoc">Về lộ trình</button><button class="txt" id="shr">Khoe với bạn bè</button></div>`:'<button class="go" data-go="hoc">Về lộ trình</button><button class="txt" id="shr">Khoe với bạn bè</button>'}</div></div>`;scrollTo(0,0);remindOn();$("#shr").onclick=e=>brag(e.currentTarget,who??(a||1)-1,a||1,can||t)}

/* ảnh khoe kết quả: không có tên hay Gmail của người học */
async function brag(b,who,a,text){
  b.disabled=true;const c=document.createElement("canvas");c.width=1080;c.height=1350;const g=c.getContext("2d"),f=(w,s)=>g.font=`${w} ${s}px "Nunito",sans-serif`,k=streak();
  g.fillStyle=UC[a-1];g.fillRect(0,0,1080,1350);g.fillStyle="#ffd23f";g.beginPath();g.arc(790,1010,330,0,7);g.fill();
  try{const im=new Image();im.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(ART.bust(who,'xmlns="http://www.w3.org/2000/svg" width="640" height="640"').replace(">",">"+ART.DEFS));await im.decode();g.drawImage(im,470,710,640,640)}catch(e){}
  g.fillStyle="#fff";g.beginPath();g.roundRect(70,80,940,560,[60,60,60,14]);g.fill();g.fillStyle="#5b6080";f(700,38);g.fillText("Hôm nay mình luyện nói tiếng Anh",130,170);
  g.fillStyle="#1b1f3b";let z=74,L;do{f(800,z);L=[""];for(const w of (text[0].toUpperCase()+text.slice(1)).split(" ")){const n=(L.at(-1)+" "+w).trim();if(g.measureText(n).width>820)L.push(w);else L[L.length-1]=n}}while(L.length>4&&(z-=6)>40);L.forEach((x,i)=>g.fillText(x,130,275+i*z*1.2));
  g.fillStyle="#fff";[[k.n,"ngày liên tiếp"],[S.said,"câu đã nói"]].forEach(([n,t],i)=>{f(800,110);g.fillText(n,80,830+i*200);f(700,36);g.fillText(t,84,880+i*200)});f(800,44);g.fillText("Nói được ngay",80,1270);
  c.toBlob(async bl=>{b.disabled=false;const file=new File([bl],"noi-duoc-ngay.png",{type:"image/png"}),link=location.href.split("#")[0];
    if(navigator.canShare?.({files:[file]})&&navigator.maxTouchPoints){try{await navigator.share({files:[file],text:link});return}catch(e){if(e.name==="AbortError")return}}
    const m=$(".main");if(!m)return;$("#brg")?.remove();const d=document.createElement("div");d.id="brg";d.className="g";d.innerHTML=`<img alt="Ảnh kết quả học hôm nay" src="${URL.createObjectURL(bl)}"><a download="noi-duoc-ngay.png" href="${URL.createObjectURL(bl)}">Tải ảnh về</a>`;m.append(d);d.scrollIntoView()},"image/png")}

/* ---------- Thử thách nói 60 giây ---------- */
function challenge(id){
  const{u,a}=get(id),c=u.ch;tint(a);pack(id).catch(()=>{});let n=0;const said0=S.said,old=won(),wasOn=stamps()[a-1];
  const talk=(title,sub,keep)=>(m,f,next)=>{
    m.innerHTML=`<div><h2>${title}</h2><p>${sub}</p></div><div class="note"><b>${esc(c.s)}</b></div><div class="g" style="gap:0">${c.c.map((x,i)=>`<div class="idea"><label class="ck"><input type="checkbox"><span>${esc(x)}</span></label>${opener("h"+i,"Mẫu")}<div class="smp" id="h${i}" hidden>${model(SAMPLE[a-1].h[i],"s"+a,"h"+i)}</div></div>`).join("")}</div>${opener("full","Xem cả bài nói mẫu")}<div class="note smp" id="full" hidden><div class="row">${sndBtns(id,"c")}</div><p lang="en" style="line-height:1.7">${esc(c.a)}</p></div><div class="mic"><button aria-label="Ghi âm">${ic("mic")}</button><div class="said" style="font-variant-numeric:tabular-nums">60 giây</div><p class="dim">Bấm để ghi âm</p></div><div></div>`;
    const b=$(".mic button",m),t=$(".said",m),p=$(".mic p",m),ok=speakFoot(f,next);let iv;
    b.onclick=async()=>{if(live){cut();return}hush();let stop;p.textContent="Đang mở micro…";b.disabled=true;
      try{stop=await record(bl=>{clearInterval(iv);b.classList.remove("live");b.innerHTML=ic("mic");p.textContent="Nghe lại và đánh dấu những ý bạn đã nói. Bấm micro để ghi lại.";m.lastChild.innerHTML=`<audio controls src="${URL.createObjectURL(bl)}"></audio>`;if(keep){vput(a,bl);const co=document.createElement("div");co.className="g co";m.lastChild.append(co);toTeacher(co,a,bl)}n++;S.said+=5;save();ok()})}
      catch(e){b.disabled=false;p.textContent="Chưa dùng được micro. Bạn nói to 60 giây rồi bấm tiếp tục nhé.";ok();return}
      b.disabled=false;if(!m.isConnected){stop(true);return}
      let s=60;b.classList.add("live");b.innerHTML=ic("stop");p.textContent="Đang ghi. Bấm để dừng.";t.textContent="60 giây";const end=()=>{clearInterval(iv);stop(!m.isConnected)};live=end;iv=setInterval(()=>{t.textContent=--s+" giây";if(s<=0)cut()},1000)}};
  session([
    (m,f,next)=>{m.innerHTML=`<div><h2>Học bài mẫu trước</h2><p>Đây là một cách nói về tình huống này. Nghe, rồi đọc theo từng ý.</p></div><div class="note"><b>${esc(c.s)}</b></div>${c.c.map((x,i)=>`<section class="g" style="gap:6px"><h3>${i+1}. ${esc(x)}</h3>${model(SAMPLE[a-1].h[i],"s"+a,"h"+i)}</section>`).join("")}<h3>Cả bài nói mẫu khác</h3><div class="row">${sndBtns(id,"c")}</div><div class="note" lang="en" style="line-height:1.75">${esc(c.a)}</div>`;btn(f,"Tới lượt tôi nói",next)},
    talk("Lần 1: cứ nói thử","Nhìn 5 ý bên dưới rồi nói theo cách của bạn. Bí ý nào thì bấm Mẫu ở ý đó."),
    talk("Lần 2: nói lại hay hơn","Mượn thêm vài câu trong bài mẫu. Bản này được giữ trong máy để sau này bạn nghe mình tiến bộ.",true)],
    {id,end(){S.done[id]={at:Date.now()};mark("l");const on=stamps()[a-1]&&!wasOn;finish(old,30,{redo:"bai-"+id,ai:aiScene(a,"The situation (described in Vietnamese): "+c.s,SAMPLE[a-1].h.map(x=>x[0])),t:on?"Đóng dấu hộ chiếu":"Xong thử thách",can:on?`Xong chặng ${a}: ${u.t}`:c.s,n:S.said-said0,a,extra:on?`<div class="pass" style="grid-template-columns:1fr"><div class="on"><i style="width:120px;height:120px">${em(ART.STAMP[a-1])}</i></div></div>`:""})}})}

/* ---------- Ôn ngắt quãng ---------- */
const GAPS=[1,3,7,14,30,60];
function drill(mine){
  tint(7);const old=won(),said0=S.said,q=mix(mine===true?MY.map((_,i)=>"m:"+i).filter(k=>mySay(+k.slice(2))):mine==="new"?newly():due()).slice(0,mine===true?6:12);if(!q.length){go(mine===true?"so":"on");return}let good=0;
  session(q.map(k=>(m,f,next)=>{
    const p=phrase(k),t=k[1]===":"?k[0]:"",x=k.slice(2),[a,b,c]=k.split("-"),id=`${a}-${b}`,fc=t==="f"&&fcard(x),hear=()=>fc?play("f"+fc[0],"w"+fc[1]):t==="w"?word(x):t==="m"?speak(p[0]):play(id,"p"+c);if(!t||fc)pack(fc?"f"+fc[0]:id).catch(()=>{});
    m.innerHTML=`${t==="m"?`<div class="with">${ART.bust(0)}<button class="ln on" lang="en" data-p="my|q${x}">${esc(MY[x].q)}<small lang="vi">${esc(MY[x].v)}</small></button></div>`:`<p class="dim">${fc?"Từ vựng: "+esc(DATA[fc[0]-1].t):t?"Từ bạn đã lưu":esc(get(id).l.t)}</p>`}<div class="big"><p>${t==="m"?"Trả lời bằng câu của bạn":t?"Từ này tiếng Anh là gì?":"Câu này tiếng Anh nói sao?"}</p><b>${esc(p[1])}</b>${t==="m"?`<p class="cue" lang="en">${gap(p[0])}</p>`:""}</div><div class="g" id="an"></div><div></div>`;
    const reveal=()=>{$("#an").innerHTML=`<h2 lang="en">${esc(p[0])}</h2>${fc?`<p lang="en">${esc(CARDS[fc[0]-1][fc[1]][3])}</p>`:""}<div class="row"><button id="hr">${ic("play")}Nghe</button></div>`;$("#hr").onclick=hear;f.innerHTML=`<div class="row" style="flex-wrap:nowrap"><button id="n0" style="flex:1">Chưa nhớ</button><button id="n1" class="go" style="flex:1">Nhớ rồi</button></div>`;
      const set=y=>{const s=S.srs[k]||[0],x=y?Math.min(5,Math.max(0,s[0])+1):0;if(mine!=="new")S.srs[k]=[x,add(day(),y?GAPS[x]:1),Date.now()];if(y){good++;S.rv++}save();next()};$("#n0").onclick=()=>set(false);$("#n1").onclick=()=>set(true)};
    mic(m.lastChild,p[0],()=>{if(!$("#n1"))reveal()},true);btn(f,"Xem đáp án",()=>{cut();reveal();hear()});if(t==="m")play("my","q"+x)}),
    {back:mine===true?"so":"on",end(){mark("r");finish(old,q.length+(S.said-said0),{t:"Ôn xong",can:`Nhớ ${good} trên ${q.length} câu và từ`,n:S.said-said0,a:7})}})}

/* ---------- Thẻ từ vựng (cards.js) ---------- */
/* khóa ôn "f:<chủ đề>-<thứ tự>"; bậc 0 là đang học, từ 1 trở lên là đã nhớ. Từ đã xem tự vào phần Ôn khi tới hạn */
const fk=(a,i)=>`f:${a}-${i}`,ROUND=10;
const deckOf=a=>{const v=CARDS[a-1].map((_,i)=>S.srs[fk(a,i)]?.[0]??-1);return{v,n:v.length,ok:v.filter(x=>x>0).length,on:v.filter(x=>x===0).length,no:v.filter(x=>x<0).length}};
/* lượt này học gì: tối đa 5 từ đang học, thêm từ mới cho đủ 10; nhớ hết rồi thì ôn từ sắp tới hạn nhất */
const deal=a=>{const D=deckOf(a),I=D.v.map((_,i)=>i),L=mix(I.filter(i=>D.v[i]===0)),N=I.filter(i=>D.v[i]<0);
  if(L.length+N.length){const k=Math.max(5,ROUND-N.length);return[...L.slice(0,k),...N].slice(0,ROUND)}
  const d=i=>S.srs[fk(a,i)][1];return I.sort((x,y)=>d(x)<d(y)?-1:d(x)>d(y)?1:0).slice(0,ROUND)};
const cbar=D=>`<span class="cb" aria-hidden="true"><i style="width:${D.ok/D.n*100}%"></i><i class="b" style="width:${D.on/D.n*100}%"></i></span>`;
const known=()=>CARDS.reduce((n,_,i)=>n+deckOf(i+1).ok,0);
function decks(){
  tint(1);tab("on",`<div class="wrap stack"><div class="g"><button class="txt" data-go="on-tu" style="justify-self:start">Quay lại</button><h1>Thẻ từ vựng</h1><p class="dim">${CARDS.length} chủ đề, mỗi chủ đề ${CARDS[0].length} từ có giọng đọc và câu ví dụ. Bạn đã nhớ ${known()}/${CARDS.flat().length} từ.</p></div><div class="dks">${DATA.map((u,i)=>{const D=deckOf(i+1);return`<button data-go="the-${i+1}"><span class="pic" style="${hue(i+1)}">${em(ART.icon(i+1,1))}</span><b>${esc(u.t)}</b><small>${D.ok}/${D.n} từ đã nhớ</small>${cbar(D)}</button>`}).join("")}</div></div>`)}
function deck(a){
  tint(a);pack("f"+a).catch(()=>{});const D=deckOf(a),n=deal(a).length,on=route.from==="on",T=x=>x>0?["y","Đã nhớ"]:x===0?["l","Đang học"]:["","Chưa học"];
  tab(on?"on":"hoc",`<div class="wrap stack"><div class="g"><button class="txt" data-go="${on?"the":"hoc"}" style="justify-self:start">Quay lại</button><div class="ban hu" style="${hue(a)}">${em(ART.icon(a,1))}<h1>Từ vựng: ${esc(DATA[a-1].t)}</h1></div>${cbar(D)}<p class="dim">${D.ok} từ đã nhớ, ${D.on} từ đang học, ${D.no} từ chưa học</p></div>
  <section class="g"><h3 id="fdt">Mặt trước của thẻ</h3><div class="two2 row fd" role="group" aria-labelledby="fdt"><button data-fd="0"><span>Tiếng Anh<small>Dễ hơn, để làm quen</small></span></button><button data-fd="1"><span>Tiếng Việt<small>Khó hơn, để nói được</small></span></button></div><button class="go" data-go="hocthe-${a}">${D.ok===D.n?`Ôn lại ${n} từ`:D.no===D.n?`Học ${n} từ đầu tiên`:`Học tiếp ${n} từ`}</button></section>
  <section class="g"><h2>Cả bộ ${D.n} từ</h2><p class="dim">Bấm vào một từ để nghe.</p>${CARDS[a-1].map((c,i)=>{const s=T(D.v[i]);return`<button class="cw" data-p="f${a}|w${i}">${em(c[5])}<span>${esc(c[0])}<small>${esc(c[2])}</small></span><u class="${s[0]}">${s[1]}</u></button>`}).join("")}</section>
  ${a<CARDS.length?`<button data-go="the-${a+1}">Chủ đề tiếp theo: ${esc(DATA[a].t)}</button>`:""}</div>`);
  const seg=()=>$$("[data-fd]").forEach(b=>{const y=+b.dataset.fd===(S.set.fd||0);b.classList.toggle("sel",y);b.setAttribute("aria-pressed",y)});seg();$$("[data-fd]").forEach(b=>b.onclick=()=>{S.set.fd=+b.dataset.fd;save();seg()})}
function flash(a){
  const F="f"+a,old=won(),said0=S.said,Q=deal(a),vi=!!S.set.fd,seen=new Set(),miss=new Set(),steps=[];let at=0;tint(a);pack(F).catch(()=>{});
  const one=i=>(m,f,next)=>{
    at++;const c=CARDS[a-1][i],k=fk(a,i),again=seen.has(i);seen.add(i);
    const en=`<b class="w" lang="en">${esc(c[0])}</b><span class="ipa">/${esc(c[1])}/</span>`,mean=`${em(c[5])}<b>${esc(c[2])}</b>`;
    m.innerHTML=`<p class="tag">${again?"Gặp lại từ chưa nhớ":`Từ ${seen.size}/${Q.length}`}</p><div class="fc"><button class="fs">${vi?mean:en}<small>${vi?"Nói to từ tiếng Anh, rồi chạm để lật":"Nghĩa là gì nhỉ? Chạm để lật"}</small></button><div class="fs bk" inert>${em(c[5])}${en}<span class="mn">${esc(c[2])}</span><div class="ex"><p lang="en">${esc(c[3])}</p><small>${esc(c[4])}</small></div><div class="row"><button data-p="${F}|w${i}">${ic("play")}Nghe từ</button><button data-p="${F}|e${i}">${ic("play")}Nghe câu</button></div></div></div><div id="sy"></div>`;
    const flip=()=>{
      const[x,y]=$$(".fs",m);if(x.inert)return;x.inert=true;y.inert=false;$(".fc",m).classList.add("on");play(F,(vi?"w":"e")+i);
      const sy=$("#sy",m);sy.innerHTML=`<button class="txt">${ic("mic")}Nói thử câu ví dụ</button>`;$("button",sy).onclick=()=>{hush();mic(sy,c[3],()=>{});sy.scrollIntoView({block:"nearest"})};
      f.innerHTML=`<div class="row two2"><button id="n0">Chưa nhớ</button><button id="n1" class="go">Nhớ rồi</button></div>`;
      /* chưa nhớ thì gặp lại sau ba thẻ và mai hỏi lại; nhớ ngay lần đầu mới được lên bậc */
      $("#n0").onclick=()=>{S.srs[k]=[0,add(day(),1),Date.now()];miss.add(i);steps.splice(at+3,0,one(i));save();next()};
      $("#n1").onclick=()=>{const s=S.srs[k];if(!miss.has(i)&&(!s||s[0]<1||s[1]<=day())){const x=Math.min(5,Math.max(0,s?s[0]:0)+1);S.srs[k]=[x,add(day(),GAPS[x]),Date.now()];if(s)S.rv++;save()}next()}};
    $(".fs",m).onclick=flip;btn(f,"Lật thẻ",flip);if(!vi)play(F,"w"+i)};
  steps.push(...Q.map(one));
  session(steps,{back:"the-"+a,end(){
    const D=deckOf(a),M=[...miss].map(i=>CARDS[a-1][i]);
    finish(old,Q.length+(S.said-said0),{t:`Từ vựng: ${esc(DATA[a-1].t)}`,can:`Nhớ ngay ${Q.length-M.length} trên ${Q.length} từ`,n:S.said-said0,a,
      extra:`<div class="note g">${cbar(D)}<p>${D.ok}/${D.n} từ của chủ đề này đã nhớ.${M.length?` Mai app hỏi lại: <b lang="en">${M.map(c=>esc(c[0])).join(", ")}</b>.`:" Vài ngày nữa app sẽ hỏi lại để bạn nhớ lâu."}</p>${D.no?`<button data-go="hocthe-${a}">Học tiếp ${Math.min(ROUND,D.no+D.on)} từ</button>`:""}</div>`})}})}

/* ---------- Sổ của tôi: câu tự soạn và từ đã lưu ---------- */
function book(){
  tint(1);const W=Object.keys(S.srs).filter(k=>k[0]==="w"&&phrase(k)).sort((a,b)=>S.srs[b][2]-S.srs[a][2]),n=MY.filter((_,i)=>mySay(i)).length;
  tab("on",`<div class="wrap stack"><div class="g"><button class="txt" data-go="on-tu" style="justify-self:start">Quay lại</button><h1>Sổ của tôi</h1><p>Những câu ai cũng sẽ hỏi bạn. Soạn sẵn một lần, luyện vài lượt, gặp người thật là nói được.</p>${n?`<button class="go" data-go="so-luyen">Luyện ${Math.min(6,n)} câu đã soạn</button>`:""}</div>
  <section class="g"><h2>Câu về tôi (${n}/${MY.length})</h2>${MY.map((x,i)=>{const y=mySay(i);return`<button class="res${y?" has":""}" data-go="so-${i}"><small lang="en">${esc(x.q)}</small><span${y?' lang="en"':""}>${esc(y?y[0]:x.v)}</span><small class="act">${y?"Bấm để sửa":"Soạn câu trả lời"}</small></button>`}).join("")}</section>
  <section class="g"><h2>Từ đã lưu (${W.length})</h2>${W.length?W.map(k=>{const p=phrase(k);return`<div class="wd"><button class="ln" data-w="${esc(p[0])}"><b>${esc(p[0])}</b><small>${esc(p[1])}</small></button><button class="txt" data-x="${esc(k)}" aria-label="Bỏ từ ${esc(p[0])}">Bỏ</button></div>`}).join(""):'<p class="dim">Chưa có từ nào. Trong bài học hay trò chuyện, bấm vào một từ tiếng Anh để xem nghĩa rồi chọn Lưu từ này.</p>'}</section></div>`);
  $$("[data-w]").forEach(b=>b.onclick=()=>word(b.dataset.w));$$("[data-x]").forEach(b=>b.onclick=()=>{S.srs[b.dataset.x]=[-1,"9999-12-31",Date.now()];save();const y=scrollY;book();scrollTo(0,y)})}
/* gõ tiếng Việt thì gợi ý từ tiếng Anh: tìm trong gợi ý của câu này trước, rồi tới từ điển của app */
function hintEn(q,o){
  const r=low(q),z=fold(q);if(z.length<2||toks(q).every(look))return[];
  const rank=v=>Math.max(...v.split(/[,(]/).map(low).map(x=>x===r?4:fold(x)===z?3:x.startsWith(r)?2:fold(x).startsWith(z+" ")||(z.length>3&&(" "+fold(x)).includes(" "+z))?1:0));
  const seen=new Set();return[...opts(o).map(x=>[...x,rank(x[1])]).filter(x=>x[2]).map(x=>[x[0],x[1],x[2]+9]),...Object.entries(DICT).map(x=>[...x,rank(x[1])]).filter(x=>x[2])].sort((a,b)=>b[2]-a[2]).filter(x=>!seen.has(x[0])&&seen.add(x[0])).slice(0,6)}
function compose(i){
  const M=MY[i];tint(7);pack("my").catch(()=>{});let k=S.my[i]?.f??0;if(!M.f[k])k=0;let v=S.my[i]?.f===k?[...S.my[i].v]:[];
  session([(m,f,next)=>{
    m.innerHTML=`<div class="with">${ART.bust(0)}<button class="ln on" lang="en" data-p="my|q${i}">${esc(M.q)}<small lang="vi">${esc(M.v)}</small></button></div><section class="g"><h2>Chọn một kiểu trả lời</h2><div class="opts fr">${M.f.map((x,j)=>`<button data-f="${j}"><span>${esc(x[0].replace(/___/g,"…"))}</span><small>${esc(x[1].replace(/___/g,"…"))}</small></button>`).join("")}</div></section><section class="g" id="bl"></section><div class="big"><p>Câu của bạn</p><b lang="en"></b><p id="pv"></p><div class="row"><button id="sp">${ic("play")}Nghe đọc</button></div></div><div id="mc"></div><p class="dim" style="font-size:14px">Câu lấy từ gợi ý là câu đúng sẵn. Phần bạn tự gõ thì app chưa kiểm tra được ngữ pháp.</p>`;
    const go1=btn(f,"Lưu vào sổ",()=>{S.my[i]={f:k,v:v.map(x=>x.trim()),at:Date.now()};learn("m:"+i);mark("r");studied(5);toast("Đã lưu. Mai app sẽ hỏi lại câu này.");next()},true),mc=$("#mc",m);let t;
    const full=()=>M.f[k][2].every((_,j)=>v[j]?.trim());
    const draw=()=>{const[e,vi]=build(M.f[k],M.f[k][2].map((_,j)=>v[j]||""));$(".big b",m).textContent=e;$("#pv").textContent=vi;go1.disabled=!full();$("#sp").disabled=!full();clearTimeout(t);cut();mc.innerHTML="";t=setTimeout(()=>{if(mc.isConnected&&full())mic(mc,e,()=>{})},500)};
    const frame=()=>{$$("[data-f]",m).forEach(b=>{const y=+b.dataset.f===k;b.classList.toggle("ok",y);b.setAttribute("aria-pressed",y)});
      $("#bl").innerHTML=M.f[k][2].map((o,j)=>`<div class="g blk"><h3>${M.f[k][2].length>1?`Chỗ trống ${j+1}`:"Điền chỗ trống"}</h3><input type="text" maxlength="60" autocomplete="off" autocapitalize="off" aria-label="Chỗ trống ${j+1}" placeholder="Gõ tiếng Anh, hoặc gõ tiếng Việt để tìm từ" value="${esc(v[j]||"")}"><div class="chips sg" hidden></div><div class="chips">${opts(o).map(x=>`<button data-e="${esc(x[0])}">${esc(x[0])}<small>${esc(x[1])}</small></button>`).join("")}</div></div>`).join("");
      $$(".blk",m).forEach((d,j)=>{const inp=$("input",d),sg=$(".sg",d),mark2=()=>$$("[data-e]",d).forEach(b=>b.classList.toggle("sel",low(b.dataset.e)===low(inp.value)));
        inp.oninput=()=>{v[j]=inp.value;const h=hintEn(inp.value,M.f[k][2][j]);sg.hidden=!h.length;sg.innerHTML=h.map(x=>`<button data-e="${esc(x[0])}">${esc(x[0])}<small>${esc(x[1])}</small></button>`).join("");mark2();draw()};
        d.onclick=e=>{const b=e.target.closest("[data-e]");if(b){inp.value=v[j]=b.dataset.e;sg.hidden=true;mark2();draw()}};mark2()});draw()};
    $$("[data-f]",m).forEach(b=>b.onclick=()=>{if(k!==+b.dataset.f){k=+b.dataset.f;v=[];frame()}});$("#sp").onclick=()=>speak($(".big b",m).textContent);frame();play("my","q"+i)}],
    {back:"so",end(){go("so")}})}

/* ---------- Trò chuyện thật: nghe rồi tự trả lời, không có chữ sẵn, không chấm đúng sai ---------- */
const AGAIN=/say (that|it) again|repeat that|pardon|more slowly|slow down|didnt (quite )?(catch|get) (that|you)|dont understand|what does that mean/;
function talk(a){
  /* a từ 111 trở lên là cuộc trong gói theo nghề: từ gợi ý và nghĩa câu mẫu nằm ngay trong jobs.js */
  const J=a>100?jobTalk(a):null,C=J?{...J,l:J.l.map(x=>[x[0],x[1],x[2],x[3],x[5]])}:CALLS[a-1],VI=J?J.l.map(x=>[x[4],x[6]]):SAMPLE[a-1].a,WD=J?J.l.map(x=>x[7]):WORDS[a-1],sc=J?J.sc:a,who=J?J.v-1:a-1,home=J?a>200?"sau-"+(a-200):"viec":route.from||"hoc",f="c"+a,name=C.w.split(",")[0],old=won(),said0=S.said,log=[];tint(sc);pack(f).catch(()=>{});let i=0;
  /* lần đầu dùng câu gốc, lần hai hỏi bằng câu khác, từ lần ba trộn hai bộ và nói nhanh hơn một chút */
  const rd=J?0:S.c[a]||0,Q=C.l.map((x,k)=>rd&&(rd<2||Math.random()<.5)?[...ALT[a-1][k],"v"+a]:[x[0],x[1],f]),rate=rd>1?1.12:1,src=k=>k[0]==="q"?Q[k.slice(1)][2]:f;if(rd)pack("v"+a).catch(()=>{});
  app.className="";app.innerHTML=`<div class="ses talkp"><div class="bar"><button aria-label="Thoát cuộc trò chuyện">${ic("x")}</button><div class="seg">${C.l.map(()=>"<i></i>").join("")}</div></div><main class="main" tabindex="-1"></main><div class="foot"></div></div>`;scrollTo(0,0);
  const page=$(".talkp"),m=$(".main"),ft=$(".foot");$(".bar button").onclick=()=>go(home);
  m.innerHTML=`<div class="card">${ART.scene(sc,who)}<div class="big"><p>${esc(J?J.t:DATA[a-1].t)}</p><b>Nói chuyện với ${esc(C.w)}</b><p>${esc(C.s)}</p></div></div>${rd?`<div class="note sunny wi">${em("1f501")}<h3>Lần nói thứ ${rd+1}</h3><p>${esc(name)} sẽ hỏi bằng câu khác${rd>1?" và nói nhanh hơn một chút":""}. Bạn vẫn dùng được những câu đã học.</p></div>`:""}<ul class="tips"><li>${ic("mic")}<span>Trả lời theo ý bạn. Nói xong, app sửa lỗi ngay trên câu của bạn và giữ nguyên ý.</span></li><li>${ic("bulb")}<span>Bí ý thì bấm <b>Gợi ý</b>, bí câu thì bấm <b>Câu mẫu</b>. Nghe chưa kịp thì nói <b lang="en">“Sorry, could you say that again?”</b>, ${esc(name)} sẽ nói chậm lại.</span></li></ul>`;
  /* ba mức giúp: 0 hiện sẵn câu mẫu, 1 chỉ hiện từ, 2 tự nói */
  const HELP=[["Hiện câu mẫu","Có sẵn từ và câu tiếng Anh để nói theo"],["Chỉ hiện từ","Có từ tiếng Anh, bạn tự ghép câu"],["Tự nói","Không có chữ, bí mới bấm"]];
  const words=k=>`<div class="wds">${WD[k].split("|").map(x=>x.split("=")).map(([e,v])=>`<span><b lang="en">${esc(e)}</b>${esc(v)}</span>`).join("")}</div>`;
  let sup=[0,1,2].includes(S.set.sup)?S.set.sup:0;
  $(".tips",m).insertAdjacentHTML("beforebegin",`<section class="g"><h2>Bạn muốn được giúp tới đâu?</h2><div class="opts sup">${HELP.map((h,k)=>`<button data-u="${k}" class="${k===sup?"ok":""}" aria-pressed="${k===sup}">${h[0]}<small>${h[1]}</small></button>`).join("")}</div></section>`);
  $$("[data-u]",m).forEach(b=>b.onclick=()=>{sup=S.set.sup=+b.dataset.u;save();$$("[data-u]",m).forEach(x=>{x.classList.toggle("ok",x===b);x.setAttribute("aria-pressed",x===b)})});
  if(needEars()){const d=document.createElement("div");$(".tips",m).before(d);ears(d,()=>toast("Xong! App đã nhận xét được câu bạn nói."))}ASR.warm();
  btn(ft,"Học hội thoại mẫu trước",study);ft.insertAdjacentHTML("beforeend",'<button class="txt" id="now">Vào nói luôn</button>');$("#now").onclick=turn;
  function study(){
    cut();hush();const V=VI;let run=0;
    m.innerHTML=`<div><h2>Hội thoại mẫu</h2><p class="dim">${esc(name)} hỏi, bạn trả lời. Bấm vào câu nào để nghe câu đó.</p></div>${tipw()}<div class="row"><button id="al">${ic("play")}Nghe cả đoạn</button><button id="sh">${ic("mic")}Nhại theo</button></div><div class="chat talkrows">${C.l.map((x,k)=>`<section class="luot" aria-label="Lượt ${k+1}">${says(who,esc(name),`<button class="ln" data-l="q${k}" lang="en">${esc(Q[k][0])}<small lang="vi">${esc(Q[k][1])}</small></button>`)}${says(meOf(who),"Bạn",`<button class="ln me" data-l="a${k}" lang="en">${esc(x[3])}<small lang="vi">${esc(V[k][0])}</small></button>`,1,`<div class="wl"><p>Từ để đổi câu</p>${WD[k].split("|").map(w=>w.split("=")).map(([e,v])=>`<div><b lang="en">${esc(e)}</b><span>${esc(v)}</span></div>`).join("")}</div>`)}</section>`).join("")}${says(who,esc(name),`<button class="ln" data-l="e" lang="en">${esc(C.e[0])}<small lang="vi">${esc(C.e[1])}</small></button>`)}</div>`;scrollTo(0,0);
    const lit=k=>$$("[data-l]",m).forEach(x=>{const y=x.dataset.l===k;x.classList.toggle("on",y);x.closest(".tr").classList.toggle("spk",y);if(y&&run)x.scrollIntoView({block:"center",behavior:"smooth"})});
    const go2=async(keys,gap)=>{const t=++run;for(const k of keys){if(run!==t||!$(".chat",m))return;lit(k);if(!await play(src(k),k))return;if(gap){toast("Bạn nói theo!");await new Promise(r=>setTimeout(r,Math.max(1800,(au.duration||2)*1500)))}}if(run===t)lit("")};
    $("#al").onclick=()=>go2([...C.l.flatMap((_,k)=>["q"+k,"a"+k]),"e"]);$("#sh").onclick=()=>go2(C.l.map((_,k)=>"a"+k),true);
    $$("[data-l]",m).forEach(b=>b.onclick=()=>{run=0;lit(b.dataset.l);play(src(b.dataset.l),b.dataset.l)});
    btn(ft,"Tôi học xong, vào nói",()=>{run=-1;turn()})}
  function turn(){
    cut();hush();const[,,hint,sa,sb]=C.l[i],[q,vi]=Q[i],L=log[i]={txt:"",help:0};$$(".bar .seg i",page).forEach((x,k)=>x.className=k<i?"on":k===i?"now":"");
    m.innerHTML=`<div class="stage talkst">${ART.scene(sc,who)}</div><button class="ln on qt" lang="en" aria-label="Hiện chữ">${ic("eye")}<span>Hiện chữ</span></button><div class="hint" hidden></div><div class="mic"><button aria-label="Bấm để trả lời">${ic("mic")}</button><div class="said" aria-live="polite"></div><p class="dim"></p></div>`;
    page.classList.remove("rv");const foot=()=>{ft.innerHTML=`<div class="row tri"><button id="ag">${ic("slow")}Nghe chậm</button><button id="hi">${ic("bulb")}Gợi ý</button><button id="sm">${ic("chat")}Câu mẫu</button></div><button class="txt" id="sk">Tôi đã trả lời, nói tiếp</button>`;$("#ag").onclick=()=>say(true);$("#sk").onclick=next;$("#hi").onclick=()=>{L.help=Math.max(L.help,1);if(!$(".mdl",box))tip("")};$("#sm").onclick=()=>{L.help=2;tip(two());cut();st.classList.remove("talking");play(f,"a"+i);msg.textContent="Đổi câu mẫu thành chuyện của bạn, hoặc nói theo ý khác."}};scrollTo(0,0);
    const here=()=>m.isConnected&&log[i]===L&&!!$(".mic",m),b=$(".mic button",m),out=$(".said",m),msg=$(".mic p",m),st=$(".talkst",m);let over=false;
    const say=async slow=>{cut();msg.textContent=`${name} đang nói…`;st.classList.add("talking");const ok=await play(Q[i][2],"q"+i,slow,rate);if(!here())return false;st.classList.remove("talking");if(!live)msg.textContent="Tới lượt bạn. Bấm micro để trả lời.";return ok};
    const next=()=>{if(over)return;over=true;cut();hush();i++;i<C.l.length?turn():bye()};
    const idle=()=>{b.classList.remove("live");b.innerHTML=ic("mic")},on=(t,keep)=>{b.classList.add("live");b.innerHTML=ic("stop");msg.textContent=t;if(!keep)out.textContent=""};
    /* nói xong thì dừng lại nhận xét: máy nghe được gì, chỗ cần sửa, câu nên nói lại */
    const got=bl=>{S.said++;save();const r=L.fb=L.txt?comment(L.txt,{q,v:vi,hint,S:[sa,sb],wd:WD[i]},score):null;if(r)errAdd(tidy(L.txt),r);L.n=(L.n||0)+1;
      const own=L.url?`<audio controls src="${L.url}"></audio>`:"",two2=model([sa,VI[i][0]],f,"a"+i)+model([sb,VI[i][1]],f,"b"+i);
      page.classList.add("rv");$(".fb",m)?.remove();$(".mic",m).insertAdjacentHTML("beforebegin",`<section class="fb ${r?r.k:""}" aria-live="polite">${r?`<div class="ln me" lang="en">${esc(tidy(L.txt))}<small lang="vi">Máy nghe bạn nói</small></div>${own}<div class="vd"><h3>${{tot:"Tốt lắm!",sua:r.soft?"Đúng ý rồi":"Gần chuẩn rồi",ngan:"Đúng rồi, nói thêm nhé",rieng:"Bạn trả lời theo ý riêng"}[r.k]}</h3><p>${esc(r.t)}</p>${r.why?`<ul>${r.why.map(([w,x])=>`<li>${w?`<b lang="en">${esc(w)}</b>: `:""}${esc(x)}</li>`).join("")}</ul>`:""}</div>${yours(r)}<p class="dim">Máy nghe có thể nhầm. Câu trên khác điều bạn nói thì bấm Nói lại, nói chậm và rõ hơn.</p>${others(`<div class="smp">${two2}</div>`)}${askAI(q,L.txt)}`:`<h3>Nghe lại câu của bạn</h3>${own}<p class="dim">Hai cách nói để tham khảo, bạn không cần nói giống.</p><div class="smp">${two2}</div>${ASR.on()?'<p class="dim">Lần này máy chưa nghe ra chữ. Bấm Nói lại, nói gần máy hơn nhé.</p>':'<div class="er2"></div>'}`}</section>`);
      if(!r&&needEars())ears($(".er2",m),async()=>{const t=bl&&await written(bl);if(t&&here()&&!over&&L.url){L.txt=t;S.said--;got(bl)}});
      ft.innerHTML=`<div class="row two2"><button id="ag2">${ic("mic")}Nói lại</button><button class="go" id="sk">Nói tiếp</button></div>`;$("#sk").onclick=next;$("#ag2").onclick=()=>{page.classList.remove("rv");$(".fb",m)?.remove();foot();msg.textContent=r&&r.k==="sua"?"Nói lại câu của bạn nhé.":"Nói lại lần nữa nhé.";out.textContent=r&&r.k==="sua"?r.s:"";b.click()};scrollTo(0,0)};
    const rec=async()=>{on("Đang mở micro…",true);b.disabled=true;try{const stop=await record(async bl=>{idle();msg.textContent="Đang nghe lại bản ghi…";const v=await voiced(bl);if(!here()||over)return;if(!v){msg.textContent=QUIET;return}if(ASR.on())msg.textContent="Đang xem câu bạn nói…";const t=await written(bl);if(!here()||over)return;out.textContent="";if(t&&AGAIN.test(norm(t).join(" "))){toast("Đúng câu cần dùng khi nghe chưa kịp!");S.said++;save();say(true);return}
        L.url=URL.createObjectURL(bl);L.txt=t||"";msg.textContent="Đã nghe.";got(bl)});b.disabled=false;if(!here()||over){stop(true);return}on("Đang nghe. Nói xong bấm lần nữa.",true);live=()=>{idle();stop(!here()||over)}}
      catch(e){b.disabled=false;idle();msg.textContent="Chưa dùng được micro. Bạn cứ nói to rồi bấm dòng dưới để tiếp tục."}};
    const hear=auto=>{on("Đang nghe bạn…");try{listen(t=>{if(here())out.textContent=t},(txt,err,deaf)=>{if(!here()||over)return;idle();if(deaf){msg.textContent=TOREC;return}
        if(txt){if(AGAIN.test(norm(txt).join(" "))){toast("Đúng câu cần dùng khi nghe chưa kịp!");S.said++;save();say(true);return}L.txt=txt;L.url="";msg.textContent="Đã nghe.";got();return}
        if(["service-not-allowed","language-not-supported","network","audio-capture"].includes(err)){srBad=true;msg.textContent="Máy này chưa hiện chữ được. Bấm micro để ghi âm câu trả lời.";return}
        if(err==="not-allowed"&&!auto){msg.textContent="Bạn cần cho phép dùng micro. Hoặc nói to rồi bấm dòng dưới để tiếp tục.";return}
        msg.textContent="Bấm micro để trả lời."})}catch(e){live=null;idle();if(!auto){srBad=true;rec()}else msg.textContent="Bấm micro để trả lời."}};
    b.onclick=()=>{if(live){cut();return}hush();st.classList.remove("talking");canHear()?hear(false):rec()};
    $(".qt",m).onclick=e=>{const t=e.currentTarget;t.innerHTML=`${esc(q)}<small lang="vi">${esc(vi)}</small>`;t.onclick=()=>say()};
    /* gợi ý cho biết ý và từ tiếng Anh cần dùng; câu mẫu hiện hai cách trả lời kèm nghĩa */
    const box=$(".hint",m),tip=x=>{box.hidden=false;box.innerHTML=`<b>Bạn có thể:</b> ${esc(hint)}. Ý khác cũng được.${x}${words(i)}`;box.scrollIntoView({block:"nearest"})},two=()=>{const v=VI[i],y=J?null:mySay(MY.findIndex(x=>x.t.includes(`${a}.${i}`)));return`<div class="smp">${y?`<button class="mdl own" data-say="${esc(y[0])}">${ic("play")}<span><small>Câu trong sổ của bạn</small><b lang="en">${esc(y[0])}</b></span></button>`:""}${model([sa,v[0]],f,"a"+i)}${model([sb,v[1]],f,"b"+i)}</div>`};
    foot();
    if(sup<2){$(".qt",m).click();L.help=2-sup;tip(sup?"":two());scrollTo(0,0)}
    /* máy Android tự mở micro sau câu hỏi; iPhone thường chặn nên để người học bấm */
    say().then(ok=>{if(ok&&here()&&!live&&!over&&canHear()&&!IOS&&i>0)hear(true)})}
  async function bye(){
    $$(".bar .seg i",page).forEach(x=>x.className="on");m.innerHTML=`<div class="stage talkst talking">${ART.scene(sc,who)}</div><div class="ln on qt" lang="en">${esc(C.e[0])}<small lang="vi">${esc(C.e[1])}</small></div>`;btn(ft,"Xem lại cuộc trò chuyện",report);await play(f,"e");$(".talkst",m)?.classList.remove("talking")}
  function report(){
    cut();hush();const w=log.reduce((n,x)=>n+norm(x.txt).length,0),alone=log.filter(x=>x.help<2&&(x.txt||x.url)).length,ans=log.filter(x=>x.txt||x.url).length;
    m.innerHTML=`<h1>${ans?"Bạn vừa nói chuyện với":"Bạn đã nghe hết cuộc trò chuyện với"} ${esc(name)}</h1><div class="nums"><div><b>${ans}/6</b>lượt máy nghe được</div><div><b>${alone}</b>lượt không cần câu mẫu</div><div><b>${w||"–"}</b>từ bạn đã nói</div></div>${sup<2&&ans?`<div class="note sunny wi">${em("1f3af")}<h3>Lần tới, thử mức "${HELP[sup+1][0]}"</h3><p>${HELP[sup+1][1]}. Nói lại cùng cuộc này sẽ dễ hơn nhiều.</p></div>`:""}${(F=>F.length?`<section class="g" id="nho"><h2>Câu nên nhớ hôm nay</h2>${F.map(([x])=>`<button class="mdl" data-say="${esc(x.s)}">${ic("play")}<span><b lang="en">${esc(x.s)}</b><small>${esc(x.why[0][1])}</small></span></button>`).join("")}</section>`:"")(log.map((x,k)=>[x.fb,k]).filter(([x])=>x&&x.k==="sua").slice(0,3))}<details class="acc" id="rec"><summary>Ghi giọng để nghe mình tiến bộ${ic("down")}</summary><div class="g"><p>Nói liền một mạch sáu ý dưới đây. Bản ghi chỉ giữ trong máy này, trừ khi bạn bấm gửi cô.</p><ol>${C.l.map(x=>`<li>${esc(x[2].replace(/^Bất ngờ: /,""))}</li>`).join("")}</ol><div id="vr"></div></div></details><details class="acc" id="cmp"><summary>Câu của bạn và câu tham khảo${ic("down")}</summary><div class="g"><p class="dim">Mỗi câu hỏi có hai cách trả lời để tham khảo, không phải đáp án duy nhất.</p>${C.l.map((x,k)=>`<section class="chat turn"><button class="ln" lang="en" data-p="${Q[k][2]}|q${k}">${esc(Q[k][0])}<small lang="vi">${esc(Q[k][1])}</small></button>${log[k].txt?`<div class="ln me" lang="en">${esc(tidy(log[k].txt))}</div>`:log[k].url?`<audio controls src="${log[k].url}"></audio>`:""}<div class="smp">${[0,1].map(z=>model([x[3+z],VI[k][z]],f,"ab"[z]+k)).join("")}</div></section>`).join("")}</div></details>`;scrollTo(0,0);voice($("#vr"),"noi"+a);
    btn(ft,"Hoàn thành",()=>{cut();if(S.said>said0)S.c[a]=(S.c[a]||0)+1;mark("t");finish(old,15+(S.said-said0),{redo:(J?"viec-":"noi-")+a,ai:aiScene(sc,`You play this person (in Vietnamese): ${C.w}. The situation (in Vietnamese): ${C.s}`,C.l.map(x=>x[3])),t:sup<2?"Trả lời được cả cuộc trò chuyện":"Nói chuyện thật, không nhìn chữ",can:`Xong một cuộc trò chuyện với ${name}`,n:S.said-said0,a:sc,who,extra:J?`<button data-go="${home}">${a>200?"Xem các hội thoại khác":"Chọn tình huống khác"}</button>`:""})})}}

/* ---------- Nghe và nhại theo, không cần chạm máy ---------- */
async function radio(){
  const pool=LES.filter(k=>S.done[k]),q=(pool.length?pool.reverse():[`${S.start}-1`]).flatMap(id=>get(id).l.p.map((p,i)=>({id,i,p})));let n=0,run=true,turn=0,lock;
  app.className="";app.innerHTML=`<div class="ses"><div class="bar"><button aria-label="Thoát">${ic("x")}</button><b style="flex:1">Nghe và nhại theo</b></div><main class="main" tabindex="-1"></main><div class="foot"><div class="row tri"><button id="pv">Câu trước</button><button id="nx">Câu sau</button></div><button class="go" id="pp">Tạm dừng</button></div></div>`;
  const page=$(".ses"),m=$(".main"),ok=t=>page.isConnected&&run&&t===turn,wait=ms=>new Promise(r=>setTimeout(r,ms));$(".bar button").onclick=()=>go("on-nghe");
  try{lock=await navigator.wakeLock?.request("screen")}catch(e){}if(!page.isConnected){lock?.release();return}
  const loop=async()=>{const t=++turn;while(ok(t)){const{id,i,p}=q[n],g=get(id);tint(g.a);m.innerHTML=`<div class="big peek">${ART.bust(ART.partner(g.a,g.b))}<p>${esc(g.l.t)}, câu ${n+1}/${q.length}</p><b lang="en">${esc(p[0])}</b><p>${esc(p[1])}</p></div><p class="turnp" aria-hidden="true"></p><p class="dim">Mỗi câu đọc hai lần, giữa hai lần có khoảng trống để bạn nhại theo. Giữ màn hình mở nhé.</p>`;
      const cue=$(".turnp",m);let bad=false;for(let k=0;k<2&&ok(t);k++){cue.textContent="Nghe…";const y=await play(id,"p"+i);if(!ok(t))return;if(!y){bad=true;break}cue.textContent="Bạn nói!";await wait(Math.max(1800,(au.duration||2)*1500))}
      if(!ok(t))return;if(bad){run=false;$("#pp").textContent="Tiếp tục";cue.textContent="Đang dừng";return}n=(n+1)%q.length}};
  const jump=d=>{n=(n+d+q.length)%q.length;run=true;$("#pp").textContent="Tạm dừng";hush();loop()};
  $("#pv").onclick=()=>jump(-1);$("#nx").onclick=()=>jump(1);$("#pp").onclick=e=>{run=!run;e.currentTarget.textContent=run?"Tạm dừng":"Tiếp tục";if(run)loop();else{turn++;hush();$(".turnp",m).textContent="Đang dừng"}};
  addEventListener("hashchange",()=>lock?.release(),{once:true});loop()}

/* ---------- Phản xạ 6 giây ---------- */
function reflex(){
  const pool=LES.filter(k=>S.done[k]),src=pool.length?pool:[`${S.start}-1`],old=won(),said0=S.said,q=mix(src.flatMap(id=>[0,2,4].map(i=>[id,i]))).slice(0,8);let fast=0;
  session(q.map(([id,i],n)=>(m,f,next)=>{const{a,b,l}=get(id),x=l.d[i],y=l.d[i+1];tint(a);pack(id).catch(()=>{});let shown=false,t;
    m.innerHTML=`<p class="dim">Câu ${n+1}/${q.length}, ${esc(l.t)}</p><div class="with">${ART.bust(ART.partner(a,b))}<button class="ln on" lang="en" data-p="${id}|d${i}">${esc(x[0])}</button></div><div class="note"><small class="dim">Đáp lại ý này bằng tiếng Anh</small><p><b>${esc(y[1])}</b></p><p class="cue" lang="en">${gap(y[0])}</p></div><div class="clock" aria-hidden="true"><i></i></div><div class="g" id="an"></div><div></div>`;
    const bar=$(".clock",m),stop=()=>{clearTimeout(t);bar.classList.add("held")};
    const reveal=late=>{if(shown||!m.isConnected||!bar.isConnected)return;shown=true;stop();$("#an").innerHTML=`<h2 lang="en">${esc(y[0])}</h2><div class="row">${sndBtns(id,"d"+(i+1))}</div>`;f.innerHTML=`<div class="row" style="flex-wrap:nowrap"><button id="n0" style="flex:1">Còn chậm</button><button id="n1" class="go" style="flex:1">Bật ra được</button></div>`;$("#n0").onclick=next;$("#n1").onclick=()=>{fast++;S.fx++;save();next()};if(late){toast("Hết giờ. Nghe câu mẫu rồi nói theo nhé.");play(id,"d"+(i+1))}};
    mic(m.lastChild,y[0],()=>reveal(),true);$(".mic button",m).addEventListener("click",stop,true);btn(f,"Xem câu trả lời mẫu",()=>{cut();reveal();play(id,"d"+(i+1))});
    play(id,"d"+i).then(()=>{if(shown||!bar.isConnected||bar.classList.contains("held")||live)return;bar.classList.add("run");t=setTimeout(()=>{if(!live)reveal(true)},6000)})}),
    {back:"on",end(){mark("t");finish(old,q.length+(S.said-said0),{redo:"phanxa",t:"Luyện phản xạ xong",can:`Bật ra ngay ${fast} trên ${q.length} câu`,n:S.said-said0,a:7})}})}

/* ---------- Điều hướng ---------- */
const go=h=>{if(location.hash==="#"+h)route();else location.hash=h};
/* ---------- Video YouTube luyện thêm (videos.js) ---------- */
const vcard=(a,j)=>{const[id,ch,len,t]=VIDEO[a-1][j];return`<div class="vid" style="--c:${UC[a-1]}"><button class="vp" data-yt="${id}" aria-label="Xem video ${esc(t)}"><img src="https://i.ytimg.com/vi/${id}/mqdefault.jpg" width="320" height="180" loading="lazy" alt="" onerror="this.hidden=true"><i>${ic('<path fill="currentColor" d="M8 5v14l11-7z"/>')}</i><u>${len}</u></button><b>${esc(DATA[a-1].l[j].t)}</b><p class="dim"><span lang="en">${esc(t)}</span>, kênh ${esc(ch)}. <a href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener">Mở trên YouTube</a></p><div class="vb2"><button class="btv${S.vq[a+"-"+(j+1)]!=null?" done":""}" data-go="bt-${a}-${j+1}">${S.vq[a+"-"+(j+1)]!=null?`${ic("ok")}Đúng ${S.vq[a+"-"+(j+1)]}/3, làm lại`:"Làm bài tập"}</button><button class="btv${S.nh[a+"-"+(j+1)]?" done":""}" data-go="nhai-${a}-${j+1}">${S.nh[a+"-"+(j+1)]?ic("ok"):ic("mic")}Nhại từng câu</button></div></div>`};
app.addEventListener("click",e=>{const b=e.target.closest("[data-yt]");if(!b)return;hush();
  $$(".vp iframe").forEach(f=>{const p=f.parentNode;p.outerHTML=p.dataset.old});
  const d=document.createElement("div");d.className="vp";d.dataset.old=b.outerHTML;d.innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${b.dataset.yt}?autoplay=1&playsinline=1&rel=0&cc_load_policy=1&cc_lang_pref=en&hl=vi" title="${esc(b.getAttribute("aria-label"))}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;b.replaceWith(d)});
/* bài tập kèm video (quiz.js): xem, ba câu hiểu ý, rồi nói lại theo ý mình */
function vquiz(a,j){
  const Z=QUIZ[a-1][j],id=`${a}-${j+1}`,[y,ch,len,t]=VIDEO[a-1][j],old=won(),said0=S.said;tint(a);pack("b"+a).catch(()=>{});let ok=0;
  session([
    (m,f,next)=>{m.innerHTML=`<div><p class="tag">Bài tập video, chặng ${a}</p><h1>${esc(DATA[a-1].l[j].t)}</h1></div>${vcard(a,j).replace(/<div class="vb2">.*?<\/div>/,"")}<div class="note"><h3>Xem để trả lời ba câu này</h3><ol>${Z.q.map(q=>`<li>${esc(q[0])}</li>`).join("")}</ol></div>`;btn(f,"Tôi xem xong, trả lời",next)},
    ...Z.q.map(([q,...o],n)=>(m,f,next)=>{m.innerHTML=`<div><p class="dim">Câu ${n+1}/3</p><h2>${esc(q)}</h2></div><div class="opts">${mix(o).map(x=>`<button>${esc(x)}</button>`).join("")}</div><p class="said" aria-live="polite"></p>`;const g=btn(f,"Tiếp tục",next,true);let first=true;
      $$(".opts button",m).forEach(b=>b.onclick=()=>{if(!g.disabled)return;const r=b.textContent===o[0];b.classList.add(r?"ok":"no");if(r){if(first)ok++;ding();g.disabled=false;$(".said",m).textContent=first?"Đúng rồi!":"Đây mới là ý đúng."}else{first=false;b.disabled=true;$(".said",m).textContent="Chưa đúng, chọn lại nhé."}})}),
    (m,f,next)=>{const p=Z.s;m.innerHTML=`<div><p class="tag">Nói theo ý bạn</p><h2>${esc(p[0])}</h2></div><p class="dim">Học câu mẫu, đổi thành chuyện của bạn, rồi ghi âm.</p>${model([p[1],p[2]],"b"+a,"s"+j)}${tipw()}<div id="vr"></div>`;voice($("#vr"),"video"+id);btn(f,"Hoàn thành",next);play("b"+a,"s"+j)}],
    {back:"video-"+a,end(){S.vq[id]=max(ok,S.vq[id]);mark("t");finish(old,10+ok*2,{t:`Đúng ${ok}/3 câu ngay lần đầu`,can:`Xong bài tập video: ${DATA[a-1].l[j].t}`,n:S.said-said0,a,extra:j<3?`<button data-go="bt-${a}-${j+2}">Video tiếp theo của chặng</button>`:""})}})}
/* ---------- Nhại từng câu trong video (clips.js): lặp một đoạn ngắn, ghi âm, nghe hai bản cạnh nhau ---------- */
/* điều khiển trình phát YouTube bằng tin nhắn, không cần tải thêm thư viện */
function tube(box,id,at){
  const O="https://www.youtube-nocookie.com",f=document.createElement("iframe"),T={t:at,on:false,dead:false,tick:null,ready:false};
  f.src=`${O}/embed/${id}?enablejsapi=1&playsinline=1&rel=0&cc_load_policy=1&cc_lang_pref=en&hl=vi&start=${Math.floor(at)}&origin=${encodeURIComponent(location.origin)}`;f.title="Video luyện nhại";f.allow="autoplay; encrypted-media; picture-in-picture";f.referrerPolicy="strict-origin-when-cross-origin";
  const post=o=>f.contentWindow?.postMessage(JSON.stringify(o),O),hear=e=>{if(!f.isConnected){removeEventListener("message",hear);clearInterval(hi);return}if(e.source!==f.contentWindow)return;let d;try{d=JSON.parse(e.data)}catch(x){return}
    T.ready=true;const n=d.info;if(d.event==="onError"){T.dead=true;T.tick?.();return}if(n&&typeof n==="object"){if(n.playerState!=null)T.on=n.playerState===1;if(n.currentTime!=null)T.t=n.currentTime;T.tick?.()}};
  const hi=setInterval(()=>{if(!f.isConnected||T.ready){clearInterval(hi);return}post({event:"listening",id:1,channel:"widget"})},400);
  addEventListener("message",hear);T.cmd=(func,...args)=>post({event:"command",func,args});box.append(f);return T}
function shadow(a,j){
  const id=`${a}-${j+1}`,[y,ch,len,t]=VIDEO[a-1][j],C=(CLIP[id]||[]).map(([s,d])=>[s,s+d+.6]),old=won(),said0=S.said,heard=new Set();tint(a);let k=C.length?0:-1,cur=C[0]?[...C[0]]:null,loop=false,slow=false,want=false,url="",turn=0;
  app.className="";app.innerHTML=`<div class="ses"><div class="bar"><button aria-label="Thoát">${ic("x")}</button><b style="flex:1">Nhại từng câu</b></div><main class="main" tabindex="-1"><div class="vp" id="yt"></div><p class="dim" id="hd"></p>${C.length?`<div class="chips" id="ck">${C.map((_,i)=>`<button data-c="${i}">Đoạn ${i+1}</button>`).join("")}<button data-c="-1">Tự chọn</button></div>`:""}<div class="row tri"><button id="pl">${ic("play")}Nghe</button><button id="sl" aria-pressed="false">${ic("slow")}Chậm</button><button id="lp" aria-pressed="false">${ic("rev")}Lặp</button></div><button id="pk">Lặp câu tôi vừa nghe</button><div class="mic" id="mc"><button aria-label="Ghi âm">${ic("mic")}</button><p class="dim" aria-live="polite">Nghe vài lần, rồi bấm micro và nói theo</p></div><div class="g" id="my"></div><div class="row nud"><button class="txt" id="n1">Lùi đầu đoạn 1 giây</button><button class="txt" id="n2">Dài thêm 1 giây</button></div></main><div class="foot"></div></div>`;scrollTo(0,0);
  const page=$(".ses"),yt=tube($("#yt"),y,cur?cur[0]:0),hd=$("#hd"),mb=$("#mc button"),mp=$("#mc p");$(".bar button").onclick=()=>go("video-"+a);
  const mm=x=>`${Math.floor(x/60)}:${String(Math.floor(x%60)).padStart(2,"0")}`;
  const draw=()=>{hd.textContent=yt.dead?"Video này chưa phát được ở đây. Bạn mở trên YouTube, hoặc chọn video khác nhé.":cur?`Đoạn ${mm(cur[0])} đến ${mm(cur[1])}. Chưa thấy phụ đề thì bấm nút CC.`:"Bấm phát video. Nghe tới câu bạn thích thì bấm “Lặp câu tôi vừa nghe”.";$$("#ck button").forEach(b=>{const v=+b.dataset.c===k;b.classList.toggle("sel",v);b.setAttribute("aria-pressed",v)});
    for(const x of["pl","n1","n2","lp"])$("#"+x).disabled=!cur;$("#pk").hidden=k>=0;$(".nud",page).hidden=!cur;mb.disabled=!cur};
  /* phát đúng đoạn; khi tới cuối thì dừng hoặc lặp */
  let done=null,since=0;const stop=()=>{want=false;yt.cmd("pauseVideo");done?.();done=null};
  const seg=()=>new Promise(ok=>{hush();done?.();done=ok;want=true;since=Date.now();yt.cmd("setPlaybackRate",slow?.75:1);yt.cmd("seekTo",cur[0],true);yt.cmd("playVideo");
    setTimeout(()=>{if(want&&!yt.on&&page.isConnected)toast("Nếu video chưa chạy, bấm vào giữa video một lần nhé.")},2500)});
  yt.tick=()=>{if(yt.dead)draw();if(!want||!cur||!yt.on||Date.now()-since<700||yt.t<cur[1]||yt.t>cur[1]+20)return;
    if(loop){since=Date.now();yt.cmd("seekTo",cur[0],true)}else stop()};
  const free=()=>{if(live)cut();turn++;stop();au.pause()};
  $("#pl").onclick=()=>{free();seg()};
  const tog=(b,v)=>{b.classList.toggle("sel",v);b.setAttribute("aria-pressed",v)};
  $("#sl").onclick=e=>{slow=!slow;tog(e.currentTarget,slow);yt.cmd("setPlaybackRate",slow?.75:1)};$("#lp").onclick=e=>{loop=!loop;tog(e.currentTarget,loop);if(loop&&!want){free();seg()}};
  $("#n1").onclick=()=>{cur[0]=Math.max(0,cur[0]-1);draw();free();seg()};$("#n2").onclick=()=>{cur[1]+=1;draw();free();seg()};
  $("#pk").onclick=()=>{if(yt.t<2){toast("Bấm phát video và nghe tới một câu bạn thích trước nhé.");return}cur=[Math.max(0,yt.t-5),yt.t+.3];wipe();draw();free();seg()};
  const wipe=()=>{$("#my").innerHTML="";url=""};
  const choose=i=>{free();k=i;cur=C[i]?[...C[i]]:null;wipe();draw();if(cur)seg()};$$("#ck button").forEach(b=>b.onclick=()=>choose(+b.dataset.c));
  mb.onclick=async()=>{if(live){cut();return}free();loop=false;tog($("#lp"),false);let st,tm;mb.disabled=true;mp.textContent="Đang mở micro…";
    try{st=await record(bl=>{clearTimeout(tm);mb.classList.remove("live");mb.innerHTML=ic("mic");mp.textContent="Bấm micro để nói lại.";S.said++;heard.add(k<0?"t"+Math.round(cur[0]):k);save();url=URL.createObjectURL(bl);
      $("#my").innerHTML=`<audio controls src="${url}"></audio><button id="cp">${ic("play")}Nghe video rồi nghe tôi</button>`;$("#cp").onclick=async()=>{free();const n=turn;loop=false;tog($("#lp"),false);await seg();if(n!==turn||!page.isConnected)return;$("#my audio")?.play().catch(()=>{})};foot();$("#my").scrollIntoView({block:"center",behavior:"smooth"})})}
    catch(e){mb.disabled=false;mp.textContent="Chưa dùng được micro. Bạn kiểm tra quyền micro trong trình duyệt nhé.";return}
    mb.disabled=false;if(!page.isConnected){st(true);return}mb.classList.add("live");mb.innerHTML=ic("stop");mp.textContent="Đang ghi. Nói xong bấm lần nữa.";live=()=>st(!page.isConnected);tm=setTimeout(cut,20000)};
  const foot=()=>{const nx=C.findIndex((_,i)=>!heard.has(i));if(heard.size&&nx>=0&&k>=0){btn($(".foot"),`Sang đoạn ${nx+1}`,()=>{choose(nx);foot()});$(".foot").insertAdjacentHTML("beforeend",'<button class="txt">Dừng ở đây</button>');$(".foot .txt").onclick=end;return}
    btn($(".foot"),heard.size?"Hoàn thành":"Nói theo ít nhất một câu",end,!heard.size)};
  const end=()=>{free();S.nh[id]=max(S.nh[id],heard.size);mark("t");finish(old,8+heard.size*3,{redo:`nhai-${a}-${j+1}`,t:"Nhại theo video",can:`Nói theo ${heard.size} câu trong video ${DATA[a-1].l[j].t.toLowerCase()}`,n:S.said-said0,a,extra:`<button data-go="${j<3?`nhai-${a}-${j+2}`:`video-${a}`}">${j<3?"Nhại video tiếp theo":"Xem các video của chặng"}</button>`})};
  addEventListener("hashchange",()=>{turn++;done?.()},{once:true});draw();foot()}
/* gói tình huống theo nghề (jobs.js) */
const jobTalk=n=>n>200?VNT[n-201]:JOBS[Math.floor((n-100)/10)-1]?.c[n%10-1];
function jobs(){
  tint(1);tab("on",`<div class="wrap stack"><div class="g"><button class="txt" data-go="on-noi" style="justify-self:start">Quay lại</button><h1>Tình huống theo nghề</h1><p class="dim">Bạn là người đang làm việc, người kia là khách hoặc đồng nghiệp. Mỗi cuộc khoảng 2 phút, có hội thoại mẫu để học trước.</p></div>${JOBS.map((g,i)=>`<section class="g jb"><div class="jh">${em(g.e)}<div><h2>${esc(g.t)}</h2><p class="dim">${esc(g.sub)}</p></div></div>${g.c.map((c,k)=>{const n=100+(i+1)*10+k+1;return`<button class="jt" data-go="viec-${n}" style="--c:${UC[c.sc-1]}"><span class="pic">${ART.bust(c.v-1)}</span><span><b>${esc(c.t)}</b><small>${esc(c.w)}</small></span>${S.c[n]?`<u>${ic("ok")}${S.c[n]} lần</u>`:ic('<path d="m9 5 7 7-7 7"/>')}</button>`}).join("")}</section>`).join("")}</div>`)}
/* ---------- Nói với người thật (people.js) ---------- */
/* S.pl đếm số lần đã luyện: c<chủ đề> thẻ vai, x hỏi lại, t tình huống bất ngờ; n<giọng> là số câu nghe đúng nhiều nhất trong một lượt */
const did4=(k,a)=>S.pl[k+a]||0,tally=(k,a)=>{S.pl[k+a]=did4(k,a)+1;save()},upTo=(h,t="Quay lại")=>`<button class="txt" data-go="${h}" style="justify-self:start">${t}</button>`;
function topics(k,h,t,s){
  tint(1);tab("on",`<div class="wrap stack"><div class="g">${upTo("on-noi","Quay lại")}<h1>${t}</h1><p class="dim">${s}</p></div><div class="dks">${DATA.map((u,i)=>`<button data-go="${h}-${i+1}"><span class="pic" style="${hue(i+1)}">${em(ART.icon(i+1,1))}</span><b>${esc(k==="c"?PAIRS[i].t:u.t)}</b><small>${did4(k,i+1)?`Đã luyện ${did4(k,i+1)} lần`:"Chưa luyện"}</small></button>`).join("")}</div></div>`)}
/* nói tự do rồi nhận chữ: cb(chữ hoặc "", bản ghi hoặc null). Dùng khi không có câu mẫu cố định để so */
function openMic(box,cb){
  box.innerHTML=`<div class="mic"><button aria-label="Bấm để nói">${ic("mic")}</button><div class="said" aria-live="polite"></div><p class="dim">Bấm micro rồi nói theo ý bạn</p></div><div></div>`;
  const b=$("button",box),out=$(".said",box),msg=$("p",box),here=()=>box.isConnected&&b.isConnected,idle=()=>{b.classList.remove("live");b.innerHTML=ic("mic")},on=t=>{b.classList.add("live");b.innerHTML=ic("stop");msg.textContent=t;out.textContent=""};
  const end=(t,bl)=>{S.said++;save();cb(t||"",bl||null)};
  const rec=async()=>{on("Đang mở micro…");b.disabled=true;try{const stop=await record(async bl=>{idle();msg.textContent="Đang nghe lại bản ghi…";const v=await voiced(bl);if(!here())return;if(!v){msg.textContent=QUIET;return}const t=await written(bl);if(here())end(t,bl)});
      b.disabled=false;if(!here()){stop(true);return}on("Đang nghe. Nói xong bấm lần nữa.");live=()=>{idle();stop(!here())}}
    catch(e){b.disabled=false;idle();msg.textContent="Chưa dùng được micro. Bạn cứ nói to rồi bấm nút bên dưới."}};
  const hear=()=>{on("Đang nghe bạn…");try{listen(t=>{if(here())out.textContent=t},(txt,err,deaf)=>{if(!here())return;idle();if(deaf){msg.textContent=TOREC;return}if(txt){end(txt);return}
      if(["service-not-allowed","language-not-supported","network","audio-capture"].includes(err)){srBad=true;msg.textContent="Máy này chưa hiện chữ được. Bấm micro để ghi âm câu trả lời.";return}
      msg.textContent=err==="not-allowed"?"Bạn cần cho phép dùng micro. Hoặc nói to rồi bấm nút bên dưới.":"Chưa nghe thấy gì. Bấm micro và nói gần máy hơn nhé."})}catch(e){live=null;srBad=true;idle();rec()}};
  b.onclick=()=>{if(live){cut();return}hush();canHear()?hear():rec()};
  if(needEars())ears(box.lastChild,()=>toast("Xong! App đã nhận xét được câu bạn nói."))}
const mine2=(txt,bl)=>`${txt?`<div class="ln me" lang="en">${esc(tidy(txt))}<small lang="vi">Máy nghe bạn nói</small></div>`:""}${bl?`<audio controls src="${URL.createObjectURL(bl)}"></audio>`:""}`;
/* gợi ý dựng từ chính câu người học: câu đã sửa hoặc giữ nguyên, rồi một ý nói thêm */
const yours=r=>`<h3>${r.k==="sua"?r.soft?"Câu của bạn, lịch sự hơn":"Câu của bạn sau khi sửa":"Câu của bạn"}</h3><button class="mdl own" data-say="${esc(r.s)}">${ic("play")}<span><b lang="en">${esc(r.s)}</b><small>${r.k==="sua"?"Nghe rồi nói lại":"Nghe câu của bạn đọc chuẩn"}</small></span></button>${r.m?`<div class="note mo2"><h3>Muốn nói dài hơn?</h3><p>${esc(r.m[0])}</p><p lang="en"><b>${esc(r.m[1])}</b></p></div>`:""}`;
const others=(h,t="Cách nói khác, chỉ để tham khảo")=>`<details class="acc oth"><summary>${t}${ic("down")}</summary><div class="g">${h}</div></details>`;
/* nhờ AI của người học sửa kỹ hơn mà vẫn giữ ý: chỉ chép lời nhắc, app không gửi gì đi */
const askAI=(q,txt)=>`<div class="g"><button class="txt" data-ask="${esc(`I am a Vietnamese learner of English. Someone said to me: "${q}" I answered: "${tidy(txt)}" (from speech recognition, so ignore punctuation). Please correct my answer but keep my own idea. Do not replace it with a different answer. Reply in Vietnamese with: 1) my sentence corrected, 2) what was wrong and why, 3) one natural way to add a detail to my own idea.`)}">Nhờ ChatGPT hoặc Gemini sửa kỹ hơn</button></div>`;
app.addEventListener("click",async e=>{const b=e.target.closest("[data-ask]");if(!b)return;const t=b.dataset.ask;let ok=true;try{await navigator.clipboard.writeText(t)}catch(x){ok=false}
  if(b.isConnected)b.parentNode.innerHTML=`<p>${ok?"Đã chép câu của bạn kèm lời nhắc. Mở ứng dụng rồi dán vào ô chat.":"Máy không cho chép tự động. Bạn giữ vào đoạn dưới đây để chép nhé."}</p>${ok?"":`<textarea readonly rows="5" lang="en" aria-label="Lời nhắc cho AI">${esc(t)}</textarea>`}<div class="duo"><a class="abtn" target="_blank" rel="noopener" href="https://chatgpt.com/">Mở ChatGPT</a><a class="abtn" target="_blank" rel="noopener" href="https://gemini.google.com/app">Mở Gemini</a></div>`});
const whys=r=>r.why?.length?`<ul>${r.why.map(([w,x])=>`<li>${w?`<b lang="en">${esc(w)}</b>: `:""}${esc(x)}</li>`).join("")}</ul>`:"";

/* 1. Nói theo cặp: hai máy, hai thẻ vai có thông tin khác nhau */
const theirs=l=>l.replace(/\btôi\b/g,"bạn kia").replace(/^Tôi(?= )/,"Bạn kia"),asks=o=>o.f.filter(x=>!/bí mật/.test(x[0]));
function pair(a){
  const P=PAIRS[a-1],u=`${HERE}#cap-${a}-b`;tint(a);
  tab(route.from==="on"?"on":"hoc",`<div class="wrap stack"><div class="g">${upTo(route.from==="on"?"cap":"hoc")}<p class="tag">Nói theo cặp, chặng ${a}</p><h1>${esc(P.t)}</h1><p>${esc(P.s)}</p></div>
  <section class="note g"><h3>Cách chơi</h3><ol><li>Mỗi bạn dùng điện thoại của mình, một người cầm thẻ A, một người cầm thẻ B. Đừng nhìn thẻ của nhau.</li><li>Hỏi bằng tiếng Anh để điền hết chỗ trống. Gọi Zalo hoặc ngồi cạnh nhau đều được.</li><li>Trả lời câu chốt, so đáp án, rồi đổi vai nói lại.</li></ol></section>
  <section class="g"><h2>Bạn cầm thẻ nào?</h2>${["a","b"].map(r=>`<button class="wide q" data-go="cap-${a}-${r}"><i class="ab">${r.toUpperCase()}</i><span>${esc(P[r].w)}<small>Thẻ ${r.toUpperCase()}</small></span></button>`).join("")}<button class="go" id="shr">Rủ bạn cầm thẻ B</button><p class="dim" id="shm" aria-live="polite">Bạn kia mở link, đăng nhập Gmail là thấy ngay thẻ B.</p></section>
  <section class="g"><button data-go="noi-${a}">Chưa có bạn luyện? Nói chuyện với app</button><button class="txt" data-go="cap-${a}-in">Dành cho giáo viên: in hai thẻ cho lớp</button></section></div>`);
  $("#shr").onclick=async()=>{const t=`Luyện nói tiếng Anh với mình nhé: ${P.t}. Bạn cầm thẻ B: ${u}`;if(navigator.share){try{await navigator.share({text:t});return}catch(e){if(e.name==="AbortError")return}}
    navigator.clipboard.writeText(t).then(()=>$("#shm").textContent="Đã chép lời rủ và link. Dán vào Zalo hoặc Messenger nhé.",()=>$("#shm").textContent=u)}}
const facts=o=>`<dl class="fx">${o.f.map(x=>`<dt>${esc(x[0])}</dt><dd lang="en">${esc(x[1])}</dd>`).join("")}</dl>`;
function pairCard(a,r){
  const P=PAIRS[a-1],o=r==="a"?"b":"a",A=P[r],B=P[o],Q=asks(B),f="p"+a,old=won();tint(a);pack(f).catch(()=>{});let got=0;
  session([(m,ft,next)=>{
    m.innerHTML=`<div><p class="tag">Thẻ ${r.toUpperCase()}: ${esc(P.t)}</p><h1>Bạn là ${esc(A.w[0].toLowerCase()+A.w.slice(1))}</h1><p class="dim">${esc(P.s)}</p></div>
    <section class="note g"><h3>Thông tin của bạn</h3><p class="dim">Chỉ nói khi bạn kia hỏi tới.</p>${facts(A)}</section>
    <section class="g"><h2>Hỏi bạn kia để điền</h2>${Q.map((x,i)=>`<label class="fq"><span>${esc(theirs(x[0]))}</span><input type="text" maxlength="80" autocomplete="off" autocapitalize="off" data-i="${i}" placeholder="Ghi điều bạn nghe được"><small lang="en" hidden>${esc(x[1])}</small></label>`).join("")}</section>
    <section class="g"><h2>Câu dùng được</h2>${A.p.map((p,i)=>model(p,f,"p"+r+i)).join("")}<p class="dim">Nghe chưa kịp thì nói: <b lang="en">Sorry, could you say that again?</b></p></section>
    <section class="note sunny wi">${em("1f91d")}<h3>Câu chốt</h3><p>${esc(P.q)}</p><p id="key" hidden>Gợi ý đáp án: <b lang="en">${esc(P.k)}</b></p></section>`;
    btn(ft,"Nói xong, so đáp án",()=>{got=$$(".fq input",m).filter(x=>x.value.trim()).length;$$(".fq small",m).forEach(x=>x.hidden=false);$("#key").hidden=false;$$(".fq input",m).forEach(x=>x.readOnly=true);$(".fq",m).scrollIntoView({block:"center",behavior:"smooth"});toast("So với bạn kia. Khác nhau thì hỏi lại nhé.");btn(ft,"Hoàn thành",next)})}],
    {back:"cap-"+a,end(){tally("c",a);S.said+=got;save();mark("t");finish(old,15+got,{t:"Nói theo cặp",can:`Xong vai ${A.w[0].toLowerCase()+A.w.slice(1)}`,n:got,a,extra:`<button data-go="cap-${a}-${o}">Đổi vai, cầm thẻ ${o.toUpperCase()}</button>`})}})}
function pairPrint(a){
  const P=PAIRS[a-1];tint(a);tab("on",`<div class="wrap stack prt"><div class="g np">${upTo("cap-"+a)}<h1>In thẻ cho lớp</h1><p class="dim">Mỗi cặp một tờ, cắt đôi theo đường kẻ. Đáp án nằm ở trang này, không in ra.</p><button class="go" id="pr">In hai thẻ</button><div class="note"><b>${esc(P.q)}</b><p lang="en">${esc(P.k)}</p></div></div>
  ${["a","b"].map(r=>{const B=P[r==="a"?"b":"a"];return`<section class="pc"><h2>Thẻ ${r.toUpperCase()}: ${esc(P[r].w)}</h2><p>${esc(P.s)}</p><h3>Thông tin của bạn</h3>${facts(P[r])}<h3>Hỏi bạn kia</h3>${asks(B).map(x=>`<p class="bk2">${esc(theirs(x[0]))}: <i></i></p>`).join("")}<h3>Câu dùng được</h3><ul>${P[r].p.map(p=>`<li><span lang="en">${esc(p[0])}</span> (${esc(p[1])})</li>`).join("")}</ul><p><b>Câu chốt:</b> ${esc(P.q)}</p></section>`}).join("")}</div>`);
  $("#pr").onclick=()=>print()}

/* 2. Trả lời, thêm một ý, hỏi lại */
const P3=["Trả lời","Thêm một ý","Hỏi lại"];
const p3=x=>`<div class="p3">${P3.map((t,i)=>`<div class="k${i}"><small>${t}</small><b lang="en">${esc(x[2+i*2])}</b><small>${esc(x[3+i*2])}</small></div>`).join("")}</div>`;
/* chấm ba phần từ chữ máy nghe được (không có dấu câu): tìm chỗ bắt đầu câu hỏi, trước đó phải đủ 6 từ mới tính là hai ý */
const ends=s=>/[.!?]$/.test(s)?"":".";
const WHQ=/^(?:how|what|where|when|who|which|why)(?:'s)?$/,AUX=/^(?:do|did|does|are|is|was|were|have|has|would|can|could|should|will)$/,SUB=/^(?:you|your|it|i|we|they|he|she|there|that|the|this|one|two|three|four|five|six|seven|eight|nine|ten)$/;
function three(txt){
  const w=txt.toLowerCase().replace(/’/g,"'").match(/[a-z0-9']+/g)||[];let q=-1;
  for(let i=1;i<w.length-1&&q<0;i++){const n=w[i+1],b=w[i-1];
    if(WHQ.test(w[i])?/'s$/.test(w[i])||n==="about"||AUX.test(n)&&(SUB.test(w[i+2]||"")||/^(?:the|made)$/.test(n))||/^(?:kind|helps|made|else)$/.test(n)||w[i]==="which"&&i>3:w[i]==="any"&&n==="big"||/^(?:do|did)$/.test(w[i])&&/^(?:you|your)$/.test(n)||AUX.test(w[i])&&SUB.test(n)&&!/^(?:it|he|she|this|that|there|they|we|i|you|who|which|and|but)$/.test(b))q=i}
  if(q<0&&w.at(-1)==="you"&&w.at(-2)==="and")q=w.length-2;
  const n=q<0?w.length:q;return[n>=1,n>=6,q>=0]}
function echo(a){
  const X=ECHO[a-1],f="p"+a,old=won(),said0=S.said,who=a-1;let full=0;tint(a);pack(f).catch(()=>{});
  const ask=(x,i)=>`<div class="with">${ART.bust(who)}<button class="ln on" lang="en" data-p="${f}|xq${i}">${esc(x[0])}<small lang="vi">${esc(x[1])}</small></button></div>`;
  session(X.flatMap((x,i)=>[
    (m,ft,next)=>{const o=mix([x[6],x[8],x[9]]);m.innerHTML=`<p class="tag">Câu ${i+1}/${X.length}: đừng để câu chuyện dừng lại</p>${ask(x,i)}<div class="ln me" lang="en">${esc(x[2])} ${esc(x[4])}<small lang="vi">${esc(x[3])} ${esc(x[5])}</small></div><h2>Hỏi lại câu nào cho hợp?</h2><div class="opts">${o.map(t=>`<button lang="en">${esc(t)}</button>`).join("")}</div><p class="said" aria-live="polite"></p>`;
      const g=btn(ft,"Tiếp tục",next,true);$$(".opts button",m).forEach((b,k)=>b.onclick=()=>{if(!g.disabled)return;const y=o[k]===x[6];b.classList.add(y?"ok":"no");if(y){ding();$(".said",m).textContent=x[7];g.disabled=false;play(f,"xf"+i)}else{b.disabled=true;$(".said",m).textContent="Câu này lạc sang chuyện khác. Chọn lại nhé."}});play(f,"xq"+i)},
    (m,ft,next)=>{m.innerHTML=`<p class="tag">Nói liền ba phần</p>${ask(x,i)}${p3(x)}<div class="row" style="justify-content:center">${sndBtns(f,"xf"+i)}</div><div></div>`;const ok=speakFoot(ft,next);mic(m.lastChild,`${x[2]} ${x[4]} ${x[6]}`,ok);play(f,"xf"+i)},
    (m,ft,next)=>{m.innerHTML=`<p class="tag">Giờ là chuyện của bạn</p>${ask(x,i)}<p class="dim">Trả lời thật về bạn, thêm một ý, rồi hỏi lại người ta.</p><div id="r3"></div><div id="o3"></div>`;
      const run=()=>{$("#r3").innerHTML="";openMic($("#o3"),(txt,bl)=>{const box=$("#r3");$("#o3").innerHTML="";
          if(txt){const t=three(txt),r=fixes(txt),n=t.filter(Boolean).length,me3=r?r.s:tidy(txt);if(n===3)full++;if(r)errAdd(tidy(txt),{k:"sua",...r});box.innerHTML=`<section class="fb">${mine2(txt,bl)}<div class="vd"><h3>${n===3?"Đủ ba phần, hay lắm!":t[2]?"Có hỏi lại rồi. Thêm một ý nữa nhé":"Nhớ hỏi lại người ta nhé"}</h3><div class="l3">${P3.map((p,k)=>`<span class="${t[k]?"y":""}">${t[k]?ic("ok"):""}${p}</span>`).join("")}</div>${r?whys(r):""}</div>${yours({k:r?"sua":"tot",s:me3+(t[2]?"":ends(me3)+" "+x[6]),m:t[1]?null:more(me3)})}${t[2]?"":`<p class="dim">Đã thêm câu hỏi lại vào sau câu của bạn. Bạn hỏi câu khác cũng được.</p>`}${others(p3(x))}${askAI(x[0],txt)}</section>`}
          else box.innerHTML=`<section class="fb"><h3>Nghe lại rồi tự kiểm</h3>${mine2("",bl)}<p>Bạn đã trả lời, thêm một ý và hỏi lại chưa?</p>${p3(x)}</section>`;
          ft.innerHTML=`<div class="row two2"><button id="ag2">${ic("mic")}Nói lại</button><button class="go" id="sk">Tiếp tục</button></div>`;$("#ag2").onclick=()=>{run();foot();$(".mic button",m).click()};$("#sk").onclick=next;scrollTo(0,0)})},
        foot=()=>{ft.innerHTML=`<button class="txt">Chỗ này chưa tiện nói, bỏ qua</button>`;$("button",ft).onclick=next};run();foot();play(f,"xq"+i)}]),
    {back:"hoi",end(){tally("x",a);mark("t");finish(old,10+(S.said-said0)*2,{redo:"hoi-"+a,t:"Trả lời, thêm ý, hỏi lại",can:full?`${full} trên ${X.length} câu của bạn đủ ba phần`:"Bạn đã tập hỏi lại để câu chuyện đi tiếp",n:S.said-said0,a,extra:a<16?`<button data-go="hoi-${a+1}">Chủ đề tiếp theo: ${esc(DATA[a].t)}</button>`:""})}})}

/* 3. Tình huống bất ngờ: nghe một câu ngoài dự tính, tự xử lý, rồi mới xem mẫu */
function twist(a){
  const W=TWIST[a-1],f="p"+a,old=won(),said0=S.said,who=a-1;tint(a);pack(f).catch(()=>{});
  const turn=(x,i,two)=>(m,ft,next)=>{
    const q=two?x[8]:x[1],vi=two?x[9]:x[2],k=(two?"tr":"tq")+i,SM=two?[[x[10],x[11],"tc"]]:[[x[4],x[5],"ta"],[x[6],x[7],"tb"]],smp=()=>`<div class="smp">${SM.map(s=>model(s,f,s[2]+i)).join("")}</div>`;
    m.innerHTML=`<p class="tag">Tình huống ${i+1}/${W.length}${two?", người kia nói tiếp":""}</p>${two?"":`<h2>${esc(x[0])}</h2>`}<div class="with">${ART.bust(who)}<button class="ln on" id="tl" lang="en" aria-label="Hiện chữ">${ic("eye")}<span lang="vi">Hiện chữ</span></button></div><div class="note"><small class="dim">Bạn cần làm</small><p><b>${two?"Đáp lại cho trọn câu chuyện":esc(x[3])}</b></p><div id="hp" hidden>${`<div class="wds">${x[12].split("|").map(z=>z.split("=")).map(([e,v])=>`<span><b lang="en">${esc(e)}</b>${esc(v)}</span>`).join("")}</div>`}</div></div><div id="r3"></div><div id="o3"></div>`;
    const text=()=>{$("#tl").innerHTML=`${esc(q)}<small lang="vi">${esc(vi)}</small>`;$("#tl").onclick=()=>play(f,k)};$("#tl").onclick=text;
    const show=(txt,bl,peek)=>{const r=txt?comment(txt,{q,v:vi,hint:x[3],S:SM.length>1?[SM[0][0],SM[1][0]]:[SM[0][0],SM[0][0]],wd:x[12]},score):null;if(r)errAdd(tidy(txt),r);$("#o3").innerHTML="";text();
      $("#r3").innerHTML=`<section class="fb ${r?r.k:""}">${mine2(txt,bl)}${r?`<div class="vd"><h3>${{tot:"Xử lý tốt lắm!",sua:r.soft?"Đúng ý rồi":"Gần chuẩn rồi",ngan:"Đúng rồi, nói thêm nhé",rieng:"Bạn xử lý theo ý riêng"}[r.k]}</h3><p>${esc(r.t)}</p>${whys(r)}</div>${yours(r)}`:peek?"":"<h3>Nghe lại câu của bạn</h3>"}${r?others(smp(),"Cách xử lý khác, chỉ để tham khảo")+askAI(q,txt):`<h3>${SM.length>1?"Hai cách xử lý để tham khảo":"Một cách đáp để tham khảo"}</h3>${smp()}`}</section>`;
      ft.innerHTML=`<div class="row two2"><button id="ag2">${ic("mic")}${peek?"Tôi thử nói":"Nói lại"}</button><button class="go" id="sk">Nói tiếp</button></div>`;$("#sk").onclick=next;$("#ag2").onclick=()=>{open();$(".mic button",m).click()};scrollTo(0,0)};
    const open=()=>{$("#r3").innerHTML="";openMic($("#o3"),show);ft.innerHTML=`<div class="row tri"><button id="ag">${ic("slow")}Nghe chậm</button><button id="hi">${ic("bulb")}Gợi ý</button><button id="sm">${ic("chat")}Câu mẫu</button></div>`;$("#ag").onclick=()=>{cut();play(f,k,true)};$("#hi").onclick=()=>{$("#hp").hidden=false;$("#hp").scrollIntoView({block:"nearest"})};$("#sm").onclick=()=>{cut();show("",null,true)}};
    open();play(f,k)};
  session(W.flatMap((x,i)=>[turn(x,i,false),turn(x,i,true)]),{back:"ngo",end(){tally("t",a);mark("t");finish(old,10+(S.said-said0)*3,{redo:"ngo-"+a,t:"Tình huống bất ngờ",can:`Bạn đã xử lý ${W.length} chuyện ngoài dự tính`,n:S.said-said0,a,extra:a<16?`<button data-go="ngo-${a+1}">Chủ đề tiếp theo: ${esc(DATA[a].t)}</button>`:""})}})}

/* 4. Nghe nhiều giọng: giọng máy dựng từ người nói ở từng vùng, có bản lẫn tiếng quán */
const ACC={anh:["Anh","Âm r cuối từ gần như không nghe thấy: “car” nghe như “cah”."],uc:["Úc","“Day” có khi nghe hơi giống “die”. Âm r cuối từ không đọc rõ."],an:["Ấn Độ","Nhịp đều từng âm tiết, âm t và d nghe đậm, v và w gần giống nhau."],sc:["Scotland","Âm r đọc rõ ở mọi chỗ, nguyên âm ngắn và gọn."],ai:["Ireland","Âm r đọc rõ, “th” có khi nghe gần như t hoặc d."],np:["Nam Phi","“Yes” có khi nghe như “yis”, câu nói nhanh và gọn."],nz:["New Zealand","“Pen” có khi nghe như “pin”, “fish” nghe như “fush”."]};
const ACW={anh:10,uc:7,an:9,sc:1,ai:11,np:12,nz:0};
const ACCS=ACCENT.flatMap((r,a)=>r.map((x,i)=>({x,a:a+1,i})));
function accents(){
  tint(1);tab("on",`<div class="wrap stack"><div class="g">${upTo("on-nghe","Quay lại")}<h1>Nghe nhiều giọng</h1><p class="dim">Ngoài đời ít ai nói rõ như bài mẫu. Nghe một câu, chọn ý đúng, rồi mới xem chữ.</p></div>
  <section class="g"><label class="sw2"><input type="checkbox" id="nz"${S.set.nz?" checked":""}><span>Thêm tiếng ồn quán xá<small>Khó hơn, giống nói chuyện ở quán cà phê</small></span></label><button class="go" data-go="nghegiong-tron">Nghe trộn 6 câu</button></section>
  <section class="g"><h2>Luyện riêng một giọng</h2>${Object.entries(ACC).map(([g,[t,s]])=>{const n=Math.min(6,ACCS.filter(o=>o.x[0]===g).length);return`<button class="wide q" data-go="nghegiong-${g}"><i class="vo">${ART.bust(ACW[g])}<img src="img/co-${g}.svg" alt=""></i><span>Giọng ${t}<small>${s}${S.pl["n"+g]!=null?` Tốt nhất: ${S.pl["n"+g]}/${n} câu.`:""}</small></span></button>`}).join("")}</section>
  <p class="dim">Đây là giọng máy, dựng từ bản thu người nói thật ở từng vùng (bộ dữ liệu VCTK).</p></div>`);
  $("#nz").onchange=e=>{S.set.nz=e.target.checked;save()}}
function hearing(g){
  const pool=mix(ACCS.filter(o=>g==="tron"||o.x[0]===g));let q=pool.slice(0,6);if(g==="tron"){const s=new Set();q=[...pool.filter(o=>!s.has(o.x[0])&&s.add(o.x[0])),...pool].filter((o,i,A)=>A.indexOf(o)===i).slice(0,6)}
  const old=won(),said0=S.said;let ok=0;tint(6);
  session(q.map(({x,a,i},n)=>(m,ft,next)=>{const f="n"+a,k=()=>(S.set.nz?"nn":"n")+i,o=mix(x.slice(4));pack(f).catch(()=>{});let first=true;
    m.innerHTML=`<p class="tag co"><img src="img/co-${x[0]}.svg" alt="">Câu ${n+1}/${q.length}, giọng ${ACC[x[0]][0]}</p><div class="big"><p>Nghe rồi chọn ý đúng</p><div class="row"><button id="h1">${ic("play")}Nghe</button><button id="h2">${ic("slow")}Chậm</button><button id="h3" aria-pressed="${!!S.set.nz}"></button></div></div><h2>${esc(x[3])}</h2><div class="opts">${o.map(t=>`<button>${esc(t)}</button>`).join("")}</div><p class="said" aria-live="polite"></p><div id="an" class="g"></div><div></div>`;
    const nz=()=>{$("#h3").textContent=S.set.nz?"Bỏ tiếng ồn":"Thêm tiếng ồn";$("#h3").setAttribute("aria-pressed",!!S.set.nz)};nz();$("#h1").onclick=()=>play(f,k());$("#h2").onclick=()=>play(f,k(),true);$("#h3").onclick=()=>{S.set.nz=!S.set.nz;save();nz();play(f,k())};
    const b=btn(ft,"Tiếp tục",next,true);$$(".opts button",m).forEach((e,z)=>e.onclick=()=>{if(!b.disabled)return;const y=o[z]===x[4];e.classList.add(y?"ok":"no");if(!y){first=false;e.disabled=true;$(".said",m).textContent="Chưa đúng. Nghe lại rồi chọn tiếp nhé.";play(f,k());return}
      if(first)ok++;ding();b.disabled=false;$(".said",m).textContent=first?"Nghe chuẩn lắm!":"Đúng rồi!";$("#an").innerHTML=`<div class="note g"><h3 lang="en">${esc(x[1])}</h3><p>${esc(x[2])}</p><div class="row"><button data-p="${f}|n${i}">${ic("play")}Giọng ${ACC[x[0]][0]}</button><button data-p="${f}|u${i}">${ic("play")}Giọng Mỹ</button></div><p class="dim">${ACC[x[0]][1]}</p></div><button class="txt" id="rp">${ic("mic")}Nói lại câu này</button>`;
      $("#rp").onclick=()=>{hush();$("#rp").remove();mic(m.lastChild,x[1],()=>{});m.lastChild.scrollIntoView({block:"nearest"})};$("#an").scrollIntoView({block:"nearest"})});play(f,k())}),
    {back:"nghegiong",end(){if(g!=="tron"){S.pl["n"+g]=max(S.pl["n"+g],ok);save()}finish(old,8+ok*2,{t:"Nghe nhiều giọng",can:`Hiểu ngay ${ok} trên ${q.length} câu`,n:S.said-said0,a:6,extra:`<button data-go="nghegiong-${g}">Nghe lượt nữa</button>`})}})}

/* ---------- Nói sâu hơn (deep.js): hội thoại thứ hai, hai mức câu cho cùng một ý, tình huống ở Việt Nam ---------- */
const upD=a=>[1,2,3,4].filter(b=>S.pl[`d${a}-${b}`]).length+(S.c[200+a]?1:0);
function deepAll(){
  tint(1);tab("on",`<div class="wrap stack"><div class="g">${upTo("on-noi")}<h1>Nói sâu hơn</h1><p class="dim">Hội thoại thứ hai của từng bài: có ngập ngừng, nghe nhầm, hỏi lại như ngoài đời. Mỗi ý có câu dễ và câu tự nhiên hơn.</p></div><div class="ppl">${DEEP.map((_,i)=>`<button data-go="sau-${i+1}" style="--c:${UC[i]}">${ART.bust(DEEP[i][0].v-1)}<b>${esc(DATA[i].t)}</b><small>${upD(i+1)}/5 đã nói</small></button>`).join("")}</div></div>`)}
function deeper(a){
  const u=DATA[a-1],X=DEEP[a-1],V=VNT[a-1],n=200+a;tint(a);
  const row=(h,v,t,s,c)=>`<button class="jt" data-go="${h}" style="--c:${UC[a-1]}"><span class="pic">${ART.bust(v-1)}</span><span><b>${esc(t)}</b><small>${esc(s)}</small></span>${c?`<u>${ic("ok")}${c} lần</u>`:ic('<path d="m9 5 7 7-7 7"/>')}</button>`;
  tab(route.from==="on"?"on":"hoc",`<div class="wrap stack"><div class="g">${upTo(route.from==="on"?"sau":"hoc")}<p class="tag">Chặng ${a}: ${esc(u.t)}</p><h1>Nói sâu hơn</h1></div>
  <section class="g jb"><h2>Hội thoại giống ngoài đời</h2><p class="dim">Mỗi cuộc khoảng 4 phút. Học bài tương ứng trước thì dễ hơn.</p>${X.map((x,i)=>row(`sau-${a}-${i+1}`,x.v,u.l[i].t,x.s,S.pl[`d${a}-${i+1}`])).join("")}</section>
  <section class="g jb"><h2>Ở Việt Nam</h2><p class="dim">Người kia là khách nước ngoài, bạn bè hoặc đồng nghiệp. Trả lời theo ý bạn.</p>${row("viec-"+n,V.v,V.t,V.s,S.c[n])}</section></div>`)}
function deepTalk(a,b){
  const X=DEEP[a-1][b-1],f=`d${a}-${b}`,who=X.v-1,mw=meOf(who),nm=X.w.split(",")[0],old=won(),said0=S.said,L=X.d;tint(a);pack(f).catch(()=>{});
  /* mức câu: 0 dễ, 1 tự nhiên hơn. Chưa chọn thì theo trình độ của chủ đề */
  let lv=S.set.mx??(DATA[a-1].lv==="A2"?0:1);
  const line=(i,on)=>says(L[i][0]?mw:who,L[i][0]?"Bạn":esc(nm),`<button class="ln${L[i][0]?" me":""}${on?" on":""}" data-l="${i}" lang="en">${esc(L[i][1])}<small lang="vi">${esc(L[i][2])}</small></button>`,L[i][0]);
  const chat=(m,run)=>{const lit=i=>$$("[data-l]",m).forEach(x=>{const y=+x.dataset.l===i;x.classList.toggle("on",y);x.closest(".tr").classList.toggle("spk",y)});$$("[data-l]",m).forEach(q=>q.onclick=()=>{run.n++;lit(+q.dataset.l);play(f,"t"+q.dataset.l)});return lit};
  const all=async(m,run,lit)=>{const t=++run.n;for(let i=0;i<L.length;i++){if(run.n!==t||!m.isConnected||!$("#al",m))return;lit?.(i);if(!await play(f,"t"+i))return}lit?.(-1)};
  const st=X.lv.map(([vi,e,n],i)=>(m,ft,next)=>{
    m.innerHTML=`<div><p class="tag">Ý ${i+1}/3, hai cách nói</p><h2>${esc(vi)}</h2></div><div class="opts lv2">${[["Dễ",e],["Tự nhiên hơn",n]].map(([t,x],k)=>`<button data-k="${k}"><small>${t}</small><b lang="en">${esc(x)}</b></button>`).join("")}</div><p class="dim">Hai câu cùng một ý. Chọn câu hợp với bạn, nghe rồi nói theo.</p><div></div>`;
    const ok=speakFoot(ft,next),set=k=>{lv=k;$$("[data-k]",m).forEach(q=>{const y=+q.dataset.k===k;q.classList.toggle("ok",y);q.setAttribute("aria-pressed",y)});cut();mic(m.lastChild,[e,n][k],ok);play(f,"en"[k]+i)};
    $$("[data-k]",m).forEach(q=>q.onclick=()=>{S.set.mx=+q.dataset.k;save();set(S.set.mx)});set(lv)});
  st.push((m,ft,next)=>{const run={n:0},o=mix(X.q.slice(1));
    m.innerHTML=`<div class="card">${ART.scene(a,who)}<div class="big"><p>${esc(X.w)}</p><b>${esc(DATA[a-1].l[b-1].t)}</b><p>${esc(X.s)}</p></div></div><h3>Nghe trước, chưa nhìn chữ</h3><div class="row"><button id="al">${ic("play")}Nghe cả cuộc nói chuyện</button></div><h2>${esc(X.q[0])}</h2><div class="opts">${o.map(t=>`<button>${esc(t)}</button>`).join("")}</div><p class="said" aria-live="polite"></p>`;
    const g=btn(ft,"Xem chữ",next,true);$("#al").onclick=()=>all(m,run);
    $$(".opts button",m).forEach((q,k)=>q.onclick=()=>{if(!g.disabled)return;const y=o[k]===X.q[1];q.classList.add(y?"ok":"no");if(y){ding();g.disabled=false;$(".said",m).textContent="Đúng rồi!"}else{q.disabled=true;$(".said",m).textContent="Chưa đúng. Nghe lại một lần nữa nhé."}})});
  st.push((m,ft,next)=>{const run={n:0};m.innerHTML=`<div><h2>Đọc và nghe lại</h2><p class="dim">Bấm vào câu nào để nghe câu đó.</p></div>${tipw()}<div class="row"><button id="al">${ic("play")}Nghe cả đoạn</button></div><div class="chat talkrows">${L.map((_,i)=>line(i)).join("")}</div>`;
    const lit=chat(m,run);$("#al").onclick=()=>all(m,run,lit);btn(ft,"Tới lượt tôi nói",()=>{run.n++;next()})});
  const mineI=L.map((x,i)=>x[0]?i:-1).filter(i=>i>=0),shown=i=>S.set.gp?gap(L[i][1]):esc(L[i][1]),lab=()=>S.set.gp?"Hiện đủ chữ":"Che bớt chữ";
  mineI.forEach((i,k)=>st.push((m,ft,next)=>{
    m.innerHTML=`<div><p class="tag">Câu ${k+1}/${mineI.length} của bạn</p></div><div class="chat talkrows">${i?line(i-1,1):""}${says(mw,"Bạn",`<div class="ln me"><span lang="en">${shown(i)}</span><small lang="vi">${esc(L[i][2])}</small></div>`,1)}</div><div class="row"><button id="gp" aria-pressed="${!!S.set.gp}">${lab()}</button><button data-p="${f}|t${i}">${ic("play")}Nghe câu của bạn</button></div><div></div>`;
    chat(m,{n:0});const ok=speakFoot(ft,next);$("#gp").onclick=e=>{S.set.gp=!S.set.gp;save();$(".ln.me span",m).innerHTML=shown(i);e.target.textContent=lab();e.target.setAttribute("aria-pressed",S.set.gp)};
    mic(m.lastChild,L[i][1],ok);if(i)play(f,"t"+(i-1))}));
  const nx=[1,2,3,4].map(z=>(b+z-1)%4+1).find(z=>!S.pl[`d${a}-${z}`]&&z!==b);
  session(st,{back:"sau-"+a,who,end(){tally("d",`${a}-${b}`);mark("t");finish(old,15+(S.said-said0),{redo:`sau-${a}-${b}`,ai:aiScene(a,`You play this person (in Vietnamese): ${X.w}. The situation (in Vietnamese): ${X.s}`,X.lv.map(x=>x[1+lv])),t:"Xong hội thoại thứ hai",can:`Nói trọn cuộc với ${nm}`,n:S.said-said0,a,who,extra:nx?`<button data-go="sau-${a}-${nx}">Hội thoại tiếp: ${esc(DATA[a-1].l[nx-1].t)}</button>`:`<button data-go="viec-${200+a}">Ở Việt Nam: ${esc(VNT[a-1].t)}</button>`})}})}

/* ---------- Truyện nhiều tập có chọn câu nói (story.js) ----------
   S.st: {"1a": [mã kết, lần đầu gặp], "1": [mã kết gần nhất, lúc nào]}. Tập sau mở khi học xong một bài sau khi xem xong tập trước */
const VIBE={l:["Lịch sự","tot"],c:["Hơi cộc","sua"],v:["Vui tính","rieng"]};
const endsOf=n=>Object.values(STORY[n-1].N).filter(x=>x.end).map(x=>x.end),gotE=n=>endsOf(n).filter(e=>S.st[n+e[0]]);
const epAt=n=>Math.min(...endsOf(n).map(e=>S.st[n+e[0]]?.at(-1)||1/0));
const epOpen=n=>n===1||epAt(n-1)<1/0&&Object.values(S.done).some(x=>x.at>epAt(n-1));
const epNew=()=>STORY.findIndex((_,i)=>epOpen(i+1)&&!gotE(i+1).length)+1;
const epCard=()=>{const n=epNew();return n?`<button class="wide" data-go="truyen-${n}"><i>${em("1f3ac")}</i><span>${n>1?`Tập ${n} đã mở: `:"Truyện nhiều tập: "}${esc(STORY[n-1].t)}<small>${esc(STORY[n-1].s)}</small></span></button>`:""};
const myAn=()=>S.set.an==="m"?"m":"f",anFace=()=>myAn()==="m"?10:15;
function stories(){
  tint(1);const nx=STORY.findIndex((_,i)=>!epOpen(i+1));
  tab("on",`<div class="wrap stack"><div class="g">${upTo("on-noi","Quay lại")}</div><div class="card stc">${ART.scene(2,CAST.w[2]-1)}<div class="big"><p>Truyện nhiều tập, bạn là nhân vật chính</p><b>Cánh cửa xanh</b><p>Một chiếc vali ghi tên bạn, dù bạn chưa từng gặp chủ của nó. Bạn nói gì, truyện đi theo hướng đó.</p></div></div>
  <section class="g">${STORY.map((e,i)=>{const n=i+1,o=epOpen(n),A=endsOf(n),g=gotE(n);return`<button class="wide q${o?"":" lock"}" data-go="${o?"truyen-"+n:"hoc"}"><i class="ab">${n}</i><span>${esc(e.t)}<small>${o?g.length?`Đã gặp ${g.length}/${A.length} kết: ${g.map(x=>esc(x[1])).join(", ")}${g.length<A.length?". Chọn câu khác để gặp kết còn lại":""}`:esc(e.s):i===nx?"Học xong một bài là tập này mở":"Xem xong tập trước để mở"}</small></span></button>`}).join("")}<p class="dim">Tập 5 đang được viết.</p></section>
  <section class="g"><h2>Nhân vật</h2><div class="ppl">${Object.values(CAST).map(([t,r,v])=>`<div>${ART.bust(v-1)}<b>${t}</b><small>${r}</small></div>`).join("")}</div></section>
  <section class="g"><h2>An là bạn</h2><p class="dim">Chọn hình và giọng mẫu cho An.</p><div class="chips" id="an">${[["f","Nữ"],["m","Nam"]].map(([k,t])=>`<button data-an="${k}" class="${k===myAn()?"sel":""}" aria-pressed="${k===myAn()}">${t}</button>`).join("")}</div></section></div>`);
  $$("[data-an]").forEach(b=>b.onclick=()=>{S.set.an=b.dataset.an;save();stories()})}
function episode(n){
  if(!epOpen(n)){go("truyen");return}
  const E=STORY[n-1],f="s"+n,old=won(),said0=S.said,g=myAn(),prev=S.st[n-1]?.[0];let fin=null;tint(E.a);pack(f).catch(()=>{});
  const line=(k,j,[w,en,vi],on)=>says(CAST[w][2]-1,CAST[w][0],`<button class="ln${on?" on":""}" data-p="${f}|${k}-${j}" lang="en">${esc(en)}<small lang="vi">${esc(vi)}</small></button>`);
  const st=[],node=k=>(m,ft,next)=>{
    const x=E.N[k],B=x.b||[],nar=x.if?x.if[prev]||x.if.a:x.n,to=q=>{st.push(node(q));next()};
    m.innerHTML=`${k==="s"?`<div class="card stc">${ART.scene(E.sc,CAST[B[0][0]][2]-1)}<div class="big"><p>Tập ${n}</p><b>${esc(E.t)}</b></div></div>`:""}${nar?`<p class="nar">${esc(nar)}</p>`:""}<div class="chat talkrows" id="ls"></div><div id="ch" class="g"></div>`;
    const ls=$("#ls"),ch=$("#ch");let run=true,all=false;
    const after=()=>{if(!run)return;run=false;all=true;
      if(x.end){fin=x.end;ch.innerHTML=`<div class="note g ket"><small class="dim">Bạn vừa gặp một kết</small><h2>${esc(fin[1])}</h2><p>${esc(fin[2])}</p></div>`;const t=Date.now();S.st[n+fin[0]]??=[fin[0],t];S.st[n]=[fin[0],t];save();btn(ft,"Xem kết quả",next);return}
      if(!x.c){btn(ft,"Tiếp tục",()=>to(x.to));return}
      const pick=()=>{cut();hush();ft.innerHTML="";ch.innerHTML=`<h2>Bạn nói gì?</h2><div class="opts lv2">${x.c.map((q,j)=>`<button data-j="${j}"><b lang="en">${esc(q[1])}</b><small>${esc(q[2])}</small></button>`).join("")}</div>`;
        $$("[data-j]",ch).forEach(b=>b.onclick=()=>{const j=+b.dataset.j,q=x.c[j],T=VIBE[q[0]];
          ch.innerHTML=`<div class="chat talkrows">${says(anFace(),"Bạn",`<button class="ln me" data-p="${f}|${k}-c${j}${g}" lang="en">${esc(q[1])}<small lang="vi">${esc(q[2])}</small></button>`,1)}</div><div class="fb ${T[1]}"><div class="vd"><h3>${T[0]}</h3><p>${esc(q[3])}</p></div></div><div></div><button class="txt" id="re">Chọn câu khác</button>`;
          $("#re").onclick=pick;const ok=speakFoot(ft,()=>to(q[4]));mic(ch.children[2],q[1],ok);play(f,`${k}-c${j}${g}`);ch.scrollIntoView({block:"start",behavior:"smooth"})})};pick();ch.scrollIntoView({block:"nearest",behavior:"smooth"})};
    const add=j=>{$$(".ln.on",ls).forEach(z=>z.classList.remove("on"));ls.insertAdjacentHTML("beforeend",line(k,j,B[j],true));ls.lastElementChild.scrollIntoView({block:"nearest",behavior:"smooth"})};
    if(B.length){btn(ft,"Hiện hết",()=>{if(all)return;hush();for(let j=ls.children.length;j<B.length;j++)add(j);after()});
      (async()=>{for(let j=0;j<B.length;j++){if(!run||!ls.isConnected)return;add(j);if(!await play(f,k+"-"+j))await new Promise(r=>setTimeout(r,1400));if(!run||!ls.isConnected)return}after()})()}
    else after()};
  st.push(node("s"));
  session(st,{back:"truyen",total:8,end(){tally("s",n);mark("t");const A=endsOf(n),G=gotE(n),last=n===STORY.length,o=!last&&epOpen(n+1);
    finish(old,10+(S.said-said0)*3,{redo:"truyen-"+n,t:`Tập ${n}: ${esc(E.t)}`,can:`Kết của bạn: ${fin[1]}`,n:S.said-said0,a:E.a,who:anFace(),
      extra:`<div class="note g"><b>Đã gặp ${G.length}/${A.length} kết của tập này</b><p>${A.map(e=>S.st[n+e[0]]?esc(e[1]):"???").join(", ")}</p></div>${G.length<A.length?`<button data-go="truyen-${n}">Xem lại và chọn câu khác</button>`:""}${last?"":o?`<button class="wide" data-go="truyen-${n+1}"><i>${em("1f3ac")}</i><span>Xem tiếp tập ${n+1}<small>${esc(STORY[n].t)}</small></span></button>`:`<p class="dim">Học xong một bài bất kỳ là tập ${n+1} mở.</p>`}`})}})}

/* ---------- Chuyện hài vì nói nhầm (story.js, MIXUP) ---------- */
function mixups(){
  tint(1);tab("on",`<div class="wrap stack"><div class="g">${upTo("on-noi","Quay lại")}<h1>Chuyện hài vì nói nhầm</h1><p class="dim">Sai một chữ là thành chuyện khác. Mỗi chuyện chưa tới hai phút, đọc xong gửi cho bạn bè được luôn.</p></div><section class="g jb">${MIXUP.map((x,i)=>`<button class="jt" data-go="noinham-${i+1}" style="--c:${UC[x.v-1]}"><span class="pic">${ART.bust(x.v-1)}</span><span><b>${esc(x.t)}</b><small>${esc(x.g)}</small></span>${S.pl["h"+(i+1)]?`<u>${ic("ok")}xong</u>`:ic('<path d="m9 5 7 7-7 7"/>')}</button>`).join("")}</section></div>`)}
function mixup(n){
  const X=MIXUP[n-1],f="mix",i=n-1,old=won(),said0=S.said,mw=meOf(X.v-1);tint(X.v);pack(f).catch(()=>{});
  const row=(d,j)=>says(d[0]?mw:X.v-1,d[0]?"Bạn":"Người nghe",`<button class="ln${d[0]?" me":""}" data-p="${f}|${i}-${j}" lang="en">${esc(d[1])}<small lang="vi">${esc(d[2])}</small></button>`,d[0]);
  session([(m,ft,next)=>{
    m.innerHTML=`<div><p class="tag">Chuyện ${n}/${MIXUP.length}</p><h1>${esc(X.t)}</h1></div><p class="nar">${esc(X.s)}</p><div class="chat talkrows">${X.d.map(row).join("")}</div><div class="fb sua"><div class="vd"><h3>Nhầm ở đâu?</h3><p>Người nghe hiểu câu <b lang="en">${esc(X.d[X.x][1])}</b> là: ${esc(X.d[X.x][2])}</p></div></div>`;
    btn(ft,"Vậy nói sao mới đúng?",next);let go2=true;(async()=>{for(let j=0;j<X.d.length;j++){if(!m.isConnected||!go2)return;if(!await play(f,i+"-"+j))return}})();m.addEventListener("click",()=>{go2=false})},
  (m,ft,next)=>{
    m.innerHTML=`<div><p class="tag">Nói cho đúng</p></div><div class="big peek">${ART.bust(X.v-1)}<p>${esc(X.rv)}</p><b lang="en">${esc(X.r)}</b><div class="row"><button data-p="${f}|${i}-r">${ic("play")}Nghe</button></div></div><div class="note"><p>${esc(X.y)}</p></div><div></div>`;const ok=speakFoot(ft,next);mic(m.lastChild,X.r,ok);play(f,i+"-r")}],
  {back:"noinham",who:X.v-1,end(){tally("h",n);mark("t");finish(old,5+(S.said-said0)*3,{redo:"noinham-"+n,t:"Hết chuyện",can:`Từ nay không nhầm ${X.g} nữa`,n:S.said-said0,a:X.v,who:X.v-1,extra:`<button id="mxs">${ic("chat")}Gửi chuyện này cho bạn bè</button><button data-go="noinham-${n%MIXUP.length+1}">Chuyện tiếp: ${esc(MIXUP[n%MIXUP.length].t)}</button>`});
    $("#mxs").onclick=async e=>{const b=e.currentTarget;b.disabled=true;try{await giveFile(await drawMix(n),`noi-nham-${n}.png`)}catch(z){toast("Máy này chưa vẽ được ảnh.")}b.disabled=false}}})}
/* ảnh để chia sẻ, không có tên người học */
async function drawMix(n){
  const X=MIXUP[n-1],W=1080,H=1350,c=document.createElement("canvas");c.width=W;c.height=H;const g=c.getContext("2d"),SF='"Source Serif 4",Georgia,serif',BF='"Be Vietnam Pro",sans-serif';
  await Promise.race([Promise.all([`700 70px ${SF}`,`700 40px ${BF}`,`500 32px ${BF}`].map(x=>document.fonts.load(x,X.t+X.y))),new Promise(r=>setTimeout(r,3000))]).catch(()=>{});
  const wrap=(t,w)=>{const L=[""];for(const z of t.split(" ")){const q=(L.at(-1)+" "+z).trim();if(L.at(-1)&&g.measureText(q).width>w)L.push(z);else L[L.length-1]=q}return L};
  g.fillStyle="#f5f0e6";g.fillRect(0,0,W,H);try{const im=await pic(ART.paint(X.v)),k=W/im.width;g.drawImage(im,0,0,W,im.height*k);g.fillStyle="rgb(18 40 76/.55)";g.fillRect(0,0,W,Math.min(330,im.height*k));g.fillStyle="#f5f0e6";g.fillRect(0,330,W,H)}catch(e){g.fillStyle="#1c5a94";g.fillRect(0,0,W,330)}
  g.fillStyle="#fff";g.font=`600 32px ${BF}`;g.fillText("Chuyện hài vì nói nhầm",70,100);g.font=`700 66px ${SF}`;wrap(X.t,W-140).slice(0,2).forEach((t,i)=>g.fillText(t,70,190+i*76));
  let y=380;const box=(lab,en,vi,bg,bd)=>{g.font=`700 44px ${BF}`;const A=wrap(en,W-240);g.font=`500 32px ${BF}`;const B=wrap(vi,W-240),h=70+A.length*56+B.length*44+36;g.fillStyle=bg;g.strokeStyle=bd;g.lineWidth=4;g.beginPath();g.roundRect(60,y,W-120,h,34);g.fill();g.stroke();
    g.fillStyle=bd;g.font=`700 28px ${BF}`;g.fillText(lab,100,y+54);g.fillStyle="#12284c";g.font=`700 44px ${BF}`;A.forEach((t,i)=>g.fillText(t,100,y+114+i*56));g.fillStyle="#4d576b";g.font=`500 32px ${BF}`;B.forEach((t,i)=>g.fillText(t,100,y+114+A.length*56-6+i*44));y+=h+30};
  box("Bạn nói",X.d[X.x][1],"Người nghe hiểu: "+X.d[X.x][2],"#fff3f0","#b4452f");box("Nói đúng là",X.r,X.rv,"#ecf8f0","#1f7a4d");
  g.fillStyle="#12284c";g.font=`500 32px ${BF}`;wrap(X.y,W-140).forEach((t,i)=>g.fillText(t,70,y+30+i*46));const end=Math.max(1080,y+wrap(X.y,W-140).length*46+150);
  g.fillStyle="#1c5a94";g.font=`700 34px ${BF}`;g.fillText("Nói được ngay, tiếng Anh giao tiếp miễn phí",70,end-60);
  const o=document.createElement("canvas");o.width=W;o.height=end;o.getContext("2d").drawImage(c,0,0);return new Promise(r=>o.toBlob(r,"image/png"))}

/* ---------- Đánh giá phát âm (sounds.js) ---------- */
app.addEventListener("click",e=>{const b=e.target.closest("[data-word]");if(b)word(b.dataset.word)});
const bare=x=>x.replace(/\*/g,""),pct=x=>Math.round(x*100);
const grade=v=>v>=90?"Rất rõ":v>=75?"Dễ hiểu":v>=50?"Nghe được phần lớn":"Cần luyện thêm";
/* đo độ trôi chảy từ bản ghi ngay trong máy: khoảng có tiếng, số lần ngừng trên 0,6 giây, số từ mỗi phút */
async function flow(bl,words){
  const C=window.AudioContext||window.webkitAudioContext,x=new C();try{const b=await x.decodeAudioData(await bl.arrayBuffer()),d=b.getChannelData(0),n=Math.round(b.sampleRate*.02),e=[];
    for(let i=0;i+n<=d.length;i+=n){let q=0;for(let k=i;k<i+n;k++)q+=d[k]*d[k];e.push(Math.sqrt(q/n))}
    const z=[...e].sort((p,q)=>p-q),lim=Math.max(.004,z[Math.floor(z.length*.1)]*2.5,z[Math.floor(z.length*.95)]*.12),on=e.map(v=>v>lim),a=on.indexOf(true),o=on.lastIndexOf(true);if(a<0)return null;
    let run=0,ps=0;for(let i=a;i<=o;i++){if(on[i]){if(run>30)ps++;run=0}else run++}
    const sec=(o-a+1)*.02;const wpm=Math.round(words/sec*60);/* nhanh hơn mức này nghĩa là chưa đọc hết đoạn */return wpm>230?null:{sec,ps,wpm}}
  catch(e){return null}finally{x.close?.()}}
const flowText=v=>`${v.wpm} từ mỗi phút, ${v.ps} lần ngừng dài. ${v.wpm<75?"Bạn đọc khá chậm. Thử nối các từ trong cùng một cụm rồi mới nghỉ.":v.wpm>190?"Bạn đọc rất nhanh. Chậm lại một chút để âm cuối kịp bật ra.":v.ps>9?"Tốc độ vừa phải. Lần tới, thử chỉ nghỉ ở dấu phẩy và dấu chấm.":"Tốc độ dễ nghe, ngắt nghỉ gọn."}`;
/* một lượt đọc: máy chấm từng từ, hoặc người học tự chấm khi máy không nhận giọng nói. cb(kết quả) giữ lần tốt nhất */
function sayStep(m,f,next,{head,text,vi,f:pk,k,keys,cb}){
  const show=keys?esc(text).split(" "):[esc(text)];m.innerHTML=`${head}<div class="big"><b lang="en">${keys?show.map((w,i)=>keys.has(i)?`<span class="key">${w}</span>`:w).join(" "):show[0]}</b><p>${esc(vi)}</p><div class="row">${pk?sndBtns(pk,k):`<button data-word="${esc(text)}">${ic("play")}Nghe</button>`}</div></div><div id="sf"></div><div></div>`;
  const ok=speakFoot(f,next);let best=null;const keep=s=>{if(!best||s.r>best.r){best=s;cb(s)}};
  mic(m.lastChild,text,ok,false,s=>{ok();if(s){keep(s);return}
    $("#sf").innerHTML=`<div class="g"><h3>So với mẫu, bạn đọc giống tới đâu?</h3><div class="chips">${[["Giống",1],["Gần giống",.7],["Chưa giống",.3]].map(([t,v])=>`<button data-v="${v}">${t}</button>`).join("")}</div></div>`;
    $$("#sf button").forEach(b=>b.onclick=()=>{best=null;$$("#sf button").forEach(x=>x.classList.toggle("sel",x===b));keep({r:+b.dataset.v,self:true})})})}
/* từ được đánh dấu * trong câu của nhóm âm */
const marks=x=>new Set(x.split(" ").map((w,i)=>w.includes("*")?i:-1).filter(i=>i>=0));
const keyRate=(s,K)=>{if(s.self)return s.r;const w=s.w.filter((x,i)=>K.has(i)&&!x.free);return w.length?w.filter(x=>x.ok).length/w.length:s.r};
function voiceTest(){
  tint(6);pack("pr").catch(()=>{});const old=won(),said0=S.said,res=[];let fl=null;slip=new Set();
  session([
    (m,f,next)=>{m.innerHTML=`<div><h1>Kiểm tra phát âm</h1><p>Bạn đọc chín câu ngắn, mỗi câu tập trung vào một nhóm âm người Việt hay nhầm. Cuối cùng đọc một đoạn để đo tốc độ.</p></div><ul class="tips"><li>${ic("mic")}<span>Ngồi chỗ yên tĩnh, để máy cách miệng khoảng một gang tay.</span></li><li>${ic("play")}<span>Cứ đọc thử trước khi nghe mẫu, như vậy điểm mới phản ánh đúng giọng của bạn.</span></li><li>${ic("bulb")}<span>Máy chấm bằng cách xem nó nghe ra từ nào. Từ không nghe ra thường là từ người nước ngoài cũng khó hiểu.</span></li></ul>`;btn(f,"Bắt đầu, khoảng 3 phút",next)},
    ...SOUNDS.map((g,i)=>(m,f,next)=>{const x=g.s[0],K=marks(x[0]);sayStep(m,f,next,{head:`<p class="tag">Câu ${i+1}/${SOUNDS.length}: ${esc(g.t)}</p>`,text:bare(x[0]),vi:x[1],f:"pr",k:`g${i}s0`,keys:K,cb:s=>res[i]={r:s.r,k:keyRate(s,K),self:s.self}})}),
    (m,f,next)=>{m.innerHTML=`<div><p class="tag">Đọc cả đoạn</p><h2>Đọc như đang kể cho bạn nghe</h2></div><div class="note" lang="en" style="font-size:19px;line-height:1.7">${esc(PASSAGE[0])}</div><details class="acc"><summary>Xem nghĩa và nghe mẫu${ic("down")}</summary><div class="g" style="padding-bottom:14px"><p>${esc(PASSAGE[1])}</p><div class="row">${sndBtns("pr","p")}</div></div></details><div class="mic"><button aria-label="Ghi âm">${ic("mic")}</button><p class="dim" aria-live="polite">Bấm để ghi âm, đọc xong bấm lần nữa</p></div><div id="fr"></div>`;
      const b=$(".mic button",m),p=$(".mic p",m),ok=speakFoot(f,next);let tm;
      b.onclick=async()=>{if(live){cut();return}hush();let stop;b.disabled=true;p.textContent="Đang mở micro…";
        try{stop=await record(async bl=>{clearTimeout(tm);b.classList.remove("live");b.innerHTML=ic("mic");p.textContent="Đang đo…";const v=await flow(bl,PASSAGE[0].split(" ").length);await vput("doc",bl);if(!m.isConnected)return;if(v){fl=v;S.said+=5;save()}p.textContent=v?"Bấm micro để đọc lại.":"Bản ghi hơi ngắn hoặc quá nhỏ, có thể bạn chưa đọc hết. Bấm micro để đọc lại cả đoạn nhé.";const r=$("#fr");if(r)r.innerHTML=`<audio controls src="${URL.createObjectURL(bl)}"></audio>${v?`<p>${flowText(v)}</p>`:""}`;ok()})}
        catch(e){b.disabled=false;p.textContent="Chưa dùng được micro. Bạn kiểm tra quyền micro trong trình duyệt nhé.";ok();return}
        b.disabled=false;if(!m.isConnected){stop(true);return}b.classList.add("live");b.innerHTML=ic("stop");p.textContent="Đang ghi. Đọc xong bấm để dừng.";live=()=>stop(!m.isConnected);tm=setTimeout(cut,60000)}}],
    {back:"giong",total:SOUNDS.length+2,end(){
      const R=res.map((x,i)=>x&&{...x,i}).filter(Boolean);if(!R.length&&!fl){toast("Bạn chưa đọc câu nào nên chưa có kết quả.");go("giong");return}
      const now=Date.now(),v=R.length?pct(R.reduce((n,x)=>n+x.r,0)/R.length):null,self=R.some(x=>x.self),bad=[...R].sort((x,y)=>x.k-y.k).filter(x=>x.k<.8).slice(0,3);
      R.forEach(x=>S.pr.g[x.i]=[pct(x.k),now]);if(R.length>=5)S.pr.h=[...S.pr.h,[day(),v,fl?.wpm||0,self?1:0,now]].slice(-30);mark("t");
      finish(old,20+(S.said-said0),{t:v===null?"Đã đo tốc độ đọc":self?"Điểm bạn tự chấm":"Máy nghe ra được",can:v===null?`${fl.wpm} từ mỗi phút`:`${v}% số từ. ${grade(v)}`,n:S.said-said0,a:6,extra:`${fl&&v!==null?`<div class="note"><h3>Độ trôi chảy</h3><p>${flowText(fl)}</p></div>`:""}${bad.length?`<section class="g"><h3>Nên luyện trước</h3>${bad.map(x=>soundRow(x.i)).join("")}</section>`:R.length?`<div class="note"><h3>Chưa thấy nhóm âm nào yếu rõ</h3><p>Vào từng nhóm để thử cặp từ dễ lẫn, phần đó khó hơn.</p></div>`:""}<button data-go="giong">Xem bảng phát âm của tôi</button>`})}})}
/* ---------- Luyện tiếp trong ChatGPT hoặc Gemini của người học: chỉ chép lời nhắc, app không gửi gì đi ---------- */
const aiScene=(a,scene,ps)=>`You are my friendly English speaking partner. I am a Vietnamese learner, level ${DATA[a-1].lv}. Let's role-play.
${scene}

Rules:
1. Speak only English. Use short, simple sentences.
2. Ask me one question at a time, then stop and wait for my answer.
3. Do not correct me while we are talking. If my answer is short, ask a follow-up question.
4. If I say "help", give me two short sample answers.
5. After about 8 turns, or when I say "finish", stop the role-play. Then explain in Vietnamese: one thing I did well, three of my sentences to fix with a better version, and two useful phrases for next time.

Phrases I have just learned and want to use:
${ps.map(x=>"- "+x).join("\n")}

Start now with your first line.`;
let AIP="";
const aiBox=t=>{AIP=t;return`<section class="note g" id="ai"><h3>Nói tiếp với ChatGPT hoặc Gemini</h3><p>Chép lời nhắc này, dán vào ứng dụng AI bạn đang dùng rồi bật chế độ nói. AI sẽ đóng vai đúng tình huống vừa học và góp ý cho bạn sau cùng.</p><button id="aic">Chép lời nhắc</button><div class="g" id="aio" aria-live="polite"></div></section>`};
app.addEventListener("click",async e=>{if(!e.target.closest("#aic"))return;const o=$("#aio"),t=AIP;let ok=true;try{await navigator.clipboard.writeText(t)}catch(x){ok=false}
  if(!o.isConnected)return;o.innerHTML=`<p>${ok?"Đã chép. Mở ứng dụng, dán vào ô chat rồi gửi. Sau đó bấm biểu tượng giọng nói để trò chuyện.":"Máy không cho chép tự động. Bạn giữ vào đoạn dưới đây, chọn hết rồi chép nhé."}</p>${ok?"":`<textarea readonly rows="6" lang="en" aria-label="Lời nhắc cho AI">${esc(t)}</textarea>`}<div class="duo"><a class="abtn" target="_blank" rel="noopener" href="https://chatgpt.com/">Mở ChatGPT</a><a class="abtn" target="_blank" rel="noopener" href="https://gemini.google.com/app">Mở Gemini</a></div><p class="dim">AI có thể nói sai. Đừng kể thông tin riêng như số điện thoại, địa chỉ.</p>`});

/* ---------- Gửi bản ghi cho cô nghe. VO là danh sách bài đã gửi; null nghĩa là chưa bật Rules hoặc chưa có mạng, khi đó ẩn nút gửi ---------- */
const VOICES=()=>[...[1,7,30].map(k=>["tn"+k,"Tôi của "+TNN[k].toLowerCase()]),["thang","Mức nói theo tháng"],["doc","Đoạn đọc kiểm tra phát âm"],...DATA.map((u,i)=>[i+1,u.t]),...CALLS.map((c,i)=>["noi"+(i+1),"Nói chuyện với "+c.w.split(",")[0]]),...VNT.map((c,i)=>["noi"+(201+i),"Ở Việt Nam: "+c.t.toLowerCase()]),...JOBS.flatMap((g,i)=>g.c.map((c,k)=>["noi"+(100+(i+1)*10+k+1),`${g.t}: ${c.t.toLowerCase()}`])),...DATA.flatMap((u,i)=>u.l.map((l,k)=>[`video${i+1}-${k+1}`,"Bài tập video: "+l.t]))];
const newFb=()=>Object.values(S.fb).some(x=>!x[3]);
async function loadVoice(u){
  try{const v=await CLOUD.voices(u);if(!me||me.mail!==u.mail)return;VO=v}catch(e){return}
  let n=0;for(const x of VO)if(x.cm&&S.fb[x.at]?.[2]!==x.ca){S.fb[x.at]=[x.t,x.cm,x.ca,0];n++}
  if(n){save();if(S.why&&/^#?(hoc)?$/.test(location.hash)&&scrollY<80)route()}}
function toTeacher(box,id,bl){
  if(!VO||!box)return;id=String(id);const sent=VO.find(x=>x.q===id&&!x.cm),free=[0,1,2].find(n=>!VO.some(x=>x.id===me.uid+"_"+n)),old=VO.filter(x=>x.cm).sort((a,b)=>a.at-b.at)[0],slot=free??(old?+old.id.at(-1):-1);
  if(sent&&!bl){box.innerHTML='<p class="dim">Đã gửi cô, đang chờ cô nghe.</p>';return}
  if(!sent&&slot<0){box.innerHTML='<p class="dim">Cô đang có 3 bài của bạn chờ nghe. Khi cô góp ý xong, bạn gửi tiếp nhé.</p>';return}
  box.innerHTML=`<button class="snd">${ic("mic")}${sent?"Gửi bản mới thay bản cũ":"Gửi cô nghe và góp ý"}</button>`;
  $(".snd",box).onclick=()=>{box.innerHTML='<div class="note g"><b>Gửi bản ghi mới nhất cho cô?</b><p>Giọng nói, tên và Gmail của bạn sẽ được lưu trên máy chủ của lớp. Chỉ bạn và cô giáo nghe được. Bạn xóa được bất cứ lúc nào ở mục Góp ý của cô.</p><div class="duo"><button class="yes">Đồng ý, gửi</button><button class="txt no">Thôi</button></div><p class="miss" role="alert"></p></div>';
    $(".no",box).onclick=()=>toTeacher(box,id,bl);
    $(".yes",box).onclick=async e=>{const b=e.currentTarget,er=$(".miss",box);b.disabled=true;b.textContent="Đang gửi…";
      try{const v=bl||(x=>x?.z?.b||x?.a?.b)(await vget(id));if(!v)throw{m:"Không tìm thấy bản ghi trong máy này."};
        const a=await new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(r.result.split(",")[1]);r.onerror=no;r.readAsDataURL(v)});if(a.length>=9e5)throw{m:"Bản ghi này nặng quá. Bạn ghi lại ngắn hơn một chút nhé."};
        const n=sent?+sent.id.at(-1):slot,row={q:id,t:VOICES().find(x=>String(x[0])===id)?.[1]||"Bài nói",at:Date.now()},u=await CLOUD.user();if(!u||u.mail!==me.mail)throw{m:"Phiên đăng nhập đã hết. Bạn đăng nhập lại rồi gửi nhé."};
        await CLOUD.sendVoice(u,n,row,a,v.type||"audio/mp4");VO=[...VO.filter(x=>x.id!==u.uid+"_"+n),{id:u.uid+"_"+n,cm:"",...row}];box.innerHTML='<p class="hit" role="status">Đã gửi. Cô góp ý xong, app sẽ báo ở trang chủ.</p>'}
      catch(x){b.disabled=false;b.textContent="Gửi lại";er.textContent=x.m||"Chưa gửi được. Bạn kiểm tra mạng rồi thử lại nhé."}}}}
function notes(){
  tint(4);const F=Object.entries(S.fb).sort((a,b)=>b[0]-a[0]),w=(VO||[]).filter(x=>!x.cm),dt=t=>day(new Date(+t)).split("-").reverse().join("/");
  tab("toi",`<div class="wrap stack"><div class="g"><button class="txt" data-go="toi" style="justify-self:start">Quay lại</button><h1>Góp ý của cô</h1><p class="dim">Ghi âm xong một bài nói, bấm "Gửi cô nghe và góp ý". Mỗi lần có thể gửi tối đa 3 bài.</p></div>
  ${w.map(x=>`<div class="note g"><b>${esc(x.t)}</b><p class="dim">Gửi ngày ${dt(x.at)}, đang chờ cô nghe</p><button class="txt" data-rm="${esc(x.id)}">Xóa bài đã gửi</button></div>`).join("")}
  ${F.map(([k,x])=>{const v=VO?.find(y=>y.at===+k);return`<div class="note g${x[3]?"":" sunny"}"><b>${esc(x[0])}</b><p style="white-space:pre-line">${esc(x[1])}</p><p class="dim">Cô góp ý ngày ${dt(x[2])}</p>${v?`<button class="txt" data-rm="${esc(v.id)}">Xóa bản ghi đã gửi</button>`:""}</div>`}).join("")||(w.length?"":'<p>Chưa có góp ý nào. Thử ghi một bài nói 60 giây rồi gửi cô nhé.</p>')}<button class="go" data-go="mucnoi">Ghi một bài nói</button></div>`);
  if(newFb()){for(const k in S.fb)S.fb[k][3]=1;save()}
  $$("[data-rm]").forEach(b=>b.onclick=async()=>{b.disabled=true;try{await CLOUD.dropVoice(b.dataset.rm);VO=VO.filter(x=>x.id!==b.dataset.rm);toast("Đã xóa bản ghi khỏi máy chủ.");notes()}catch(e){b.disabled=false;toast("Chưa xóa được, bạn thử lại nhé.")}})}

/* ---------- Mức nói theo tháng: nói tự do 60 giây, đo độ trôi chảy trong máy (talkLine ở pitch.js) ---------- */
const month=()=>day().slice(0,7),LVL=["Nói từng chút","Bắt đầu nối câu","Nói được thành đoạn","Nói khá trôi","Nói trôi chảy"],CUT=[60,85,110,135];
const LVTIP=["Học thuộc hai ba cụm mở đầu, ví dụ “I'd like to talk about…”, để vào bài không bị khựng.","Nối hai câu bằng because, so, but trước khi nghỉ.","Thêm một ví dụ cho mỗi ý. Khi bí từ, nói “Let me think” thay vì im lặng.","Thử nói lại cùng đề mà không nhìn ý, chỉ nghỉ ở cuối câu.","Bạn nói đủ trôi rồi. Giờ tập trung vào phát âm và ngữ điệu cho dễ nghe."];
const lvTip=r=>r[1]<30&&r[5]<1+CUT.filter(c=>r[2]>=c).length?"Bạn nói nhanh rồi nhưng bài hơi ngắn. Nói từ 30 giây trở lên thì mức mới tính đủ tốc độ của bạn.":LVTIP[r[5]-1];
async function measure(bl){
  let x;try{x=new(window.AudioContext||window.webkitAudioContext)();const b=await x.decodeAudioData(await bl.arrayBuffer()),v=talkLine(b.getChannelData(0),b.sampleRate);if(!v||v.sec<8||v.rate>400)return null;
    const wpm=Math.round(v.rate/1.35),lv=1+CUT.filter(c=>wpm>=c).length;return{sec:v.sec,wpm,ps:v.ps,run:Math.max(1,Math.round(v.run/1.35)),lv:v.sec<15?Math.min(lv,2):v.sec<30?Math.min(lv,3):lv}}
  catch(e){return null}finally{x?.close?.()}}
/* mỗi tháng lấy lần có mức cao nhất, bằng nhau thì lấy lần nhanh hơn */
const months=()=>{const M={};for(const r of S.mn){const k=r[0].slice(0,7),o=M[k];if(!o||r[5]>o[5]||r[5]===o[5]&&r[2]>=o[2])M[k]=r}return Object.entries(M).sort().slice(-6)};
const lvNums=r=>`<div class="nums"><div><b>${r[2]}</b>từ mỗi phút, ước lượng</div><div><b>${r[3]}</b>lần ngừng lâu</div><div><b>${r[4]}</b>từ nói liền mỗi lượt</div></div>`;
function level(){
  tint(9);const M=months(),z=M.at(-1),now=z?.[0]===month(),last=S.mn.at(-1)?.[6]||+(nextId()||"1").split("-")[0],p=M.at(-2);
  tab("on",`<div class="wrap stack"><div class="g"><button class="txt" data-go="on-am" style="justify-self:start">Quay lại</button><h1>Mức nói theo tháng</h1></div>
  <div class="big ps">${z?`<p>Tháng ${+z[0].slice(5)}${now?"":", lần đo gần nhất"}</p><b>Mức ${z[1][5]}/5</b><p>${LVL[z[1][5]-1]}</p>`:`<b>Tháng này bạn nói trôi tới đâu?</b><p>Nói tự do 60 giây về một đề quen. App đo tốc độ và chỗ ngừng, mỗi tháng đo lại để thấy mình tiến bộ.</p>`}</div>
  ${z?`${lvNums(z[1])}${M.length>1?`<section class="g"><h2>Các tháng</h2><div class="hist lv" role="img" aria-label="${M.map(([k,r])=>`Tháng ${+k.slice(5)}: mức ${r[5]}, ${r[2]} từ mỗi phút`).join("; ")}">${M.map(([k,r])=>`<span><b>${r[2]}</b><i style="height:${Math.max(8,Math.min(120,r[2]*.7))}px"></i>T${+k.slice(5)}</span>`).join("")}</div><p class="dim">Cột là số từ mỗi phút. ${z[1][2]>p[1][2]?`Nhanh hơn tháng trước đó ${z[1][2]-p[1][2]} từ.`:"Tốc độ chững lại là bình thường, nhất là khi bạn nói ý khó hơn."}</p></section>`:""}<div class="note sunny wi">${em("1f4a1")}<h3>Để lên mức tiếp theo</h3><p>${lvTip(z[1])}</p></div>`:""}
  <section class="g"><h2>${now?"Đo lại trong tháng":"Đo tháng này"}</h2><label class="g">Đề nói<select id="lvs">${DATA.map((u,i)=>`<option value="${i+1}"${i+1===last?" selected":""}>${esc(u.t)}</option>`).join("")}</select></label><p class="dim">${S.mn.length?"Giữ cùng một đề thì so với tháng trước đúng hơn.":"Chọn đề bạn đã học để có sẵn từ mà nói."}</p><button class="go" id="lvg">Bắt đầu, khoảng 3 phút</button></section>
  <div class="note"><h3>Mức này có nghĩa là gì?</h3><p>Mức chỉ cho biết bạn nói trôi tới đâu, tính theo tốc độ và thời gian bạn thật sự nói. App không chấm ngữ pháp hay từ vựng, và đây không phải trình độ A2, B1 hay điểm thi. Số từ là ước lượng từ âm thanh, có thể lệch khoảng một phần mười.</p></div></div>`);
  $("#lvg").onclick=()=>go("mucnoi-"+$("#lvs").value)}
function levelTest(a){
  tint(a);const c=DATA[a-1].ch,old=won(),said0=S.said;let R=null;pack("s"+a).catch(()=>{});
  session([
    (m,f,next)=>{m.innerHTML=`<div><h2>Chuẩn bị một phút</h2><p>Đọc năm ý và câu mẫu. Lát nữa bạn chỉ nhìn ý tiếng Việt, nên hãy đổi mẫu thành chuyện của mình.</p></div><div class="note"><b>${esc(c.s)}</b></div>${c.c.map((x,i)=>`<section class="g" style="gap:6px"><h3>${i+1}. ${esc(x)}</h3>${model(SAMPLE[a-1].h[i],"s"+a,"h"+i)}</section>`).join("")}${tipw()}`;btn(f,"Tới lượt tôi nói",next)},
    (m,f,next)=>{m.innerHTML=`<div><h2>Nói liền 60 giây</h2><p>Nói theo ý bên dưới, không cần đủ năm ý. Ngồi chỗ yên tĩnh để đo đúng hơn.</p></div><div class="note"><b>${esc(c.s)}</b><ol>${c.c.map(x=>`<li>${esc(x)}</li>`).join("")}</ol></div><div id="vr"></div><div id="lr" class="g" aria-live="polite"></div>`;
      const ok=speakFoot(f,next);voice($("#vr"),"thang",async bl=>{const o=$("#lr");o.innerHTML="<p>Đang đo…</p>";const v=await measure(bl);if(!o.isConnected)return;
        if(v){R=[day(),v.sec,v.wpm,v.ps,v.run,v.lv,a,Date.now()];S.mn=[...S.mn,R].slice(-60);S.said+=5;save();o.innerHTML=`<h3>Mức ${v.lv}/5: ${LVL[v.lv-1]}</h3>${lvNums(R)}`;o.scrollIntoView({block:"center",behavior:"smooth"})}
        else o.innerHTML="<p>Bản ghi ngắn quá hoặc hơi nhỏ nên chưa đo được. Bạn nói gần máy hơn và nói ít nhất 15 giây nhé.</p>";ok()})}],
    {back:"mucnoi",end(){if(!R){toast("Bạn chưa ghi bài nói nên chưa có kết quả.");go("mucnoi");return}mark("t");
      finish(old,20,{t:`Mức nói tháng ${+month().slice(5)}`,can:`Mức ${R[5]}/5. ${LVL[R[5]-1]}`,n:S.said-said0,a,extra:`<div class="note sunny wi">${em("1f4a1")}<h3>Để lên mức tiếp theo</h3><p>${lvTip(R)}</p></div><button data-go="mucnoi">Xem các tháng</button>`})}})}

/* ---------- Tôi của ngày đầu và hôm nay: cùng một câu hỏi ở ngày đầu, ngày 7 và ngày 30. Bản ghi nằm trong máy (khóa tn1, tn7, tn30), số đo nằm trong S.tn ---------- */
const TNN={1:"Ngày đầu",7:"Ngày 7",30:"Ngày 30"},TNQ=["Tell me about yourself. What do you do, and what do you enjoy?","Kể về bạn đi. Bạn làm gì, và thích gì?"];
const TNI=[["Tên và quê","My name is … and I'm from …"],["Việc học hoặc việc làm","I study … / I work …"],["Lúc rảnh","In my free time, I like …"],["Một ngày của bạn","I usually …"],["Vì sao học tiếng Anh","I want to speak English because …"]];
const tnN=()=>S.tn[1]?Math.round((new Date(day())-new Date(S.tn[1][0]))/864e5)+1:1;
/* mốc cần ghi hôm nay, 0 là chưa tới hạn. Lỡ ngày 7 thì vẫn ghi được, tới ngày 30 thì ghi luôn bản ngày 30 */
const tnDue=()=>!S.tn[1]?1:tnN()>=30&&!S.tn[30]?30:tnN()>=7&&!S.tn[7]&&!S.tn[30]?7:0;
const tnNums=r=>r[2]?`<dl class="fx"><dt>Thời gian nói</dt><dd>${Math.round(r[1])} giây</dd><dt>Tốc độ</dt><dd>khoảng ${r[2]} từ mỗi phút</dd><dt>Ngừng lâu</dt><dd>${r[3]} lần</dd></dl>`:"";
/* chỉ nêu điều đã tốt lên; không tốt lên thì nói bình thường */
function tnSay(a,z){
  if(!a[2]||!z[2])return"Nghe hai bản liền nhau rồi tự nhận xét: bản nào nói dài hơn, ít ngập ngừng hơn?";
  const g=[z[1]-a[1]>=3&&`nói lâu hơn ${Math.round(z[1]-a[1])} giây`,z[2]-a[2]>=5&&`nhanh hơn khoảng ${z[2]-a[2]} từ mỗi phút`,z[3]<a[3]&&`bớt ${a[3]-z[3]} lần ngừng lâu`].filter(Boolean);
  return g.length?`So với ngày đầu, bạn ${g.join(", ")}.`:"Các con số chưa đổi nhiều. Khi bạn nói ý khó hơn thì chậm lại là bình thường. Hãy nghe thử từ và câu bạn dùng có khác không."}
const tnClip=(k,v)=>{const b=v?.z?.b||v?.a?.b,r=S.tn[k];return`<div class="note g"><h3>${TNN[k]}</h3><p class="dim">Ghi ngày ${dmy(r[0])}</p>${b?`<audio controls src="${URL.createObjectURL(b)}"></audio>`:`<p class="dim">Bản ghi không còn trong máy này. Nếu bạn đã lưu tệp thì chọn lại để nghe.</p><label class="abtn">Chọn tệp đã lưu<input type="file" accept="audio/*,video/mp4,video/webm" data-tf="${k}" hidden></label>`}${tnNums(r)}${b?`<button class="txt" data-ts="${k}">Lưu thêm một bản về máy</button>`:""}</div>`};
async function tnBox(o){
  const K=[1,7,30].filter(k=>S.tn[k]),show=K.length>2?[1,30]:K,vs=await Promise.all(K.map(k=>vget("tn"+k)));if(!o?.isConnected)return;
  const z=show.at(-1),clip=k=>tnClip(k,vs[K.indexOf(k)]);o.innerHTML=`${show.length>1?`<div class="note sunny wi">${em("1f331")}${(t=>`<h3>${t.startsWith("So với")?"Bạn đã khác ngày đầu":"Nghe lại hai bản của bạn"}</h3><p>${t}</p>`)(tnSay(S.tn[1],S.tn[z]))}</div>`:""}<div class="tnv">${show.map(clip).join("")}</div>${K.length>2?`<details class="acc"><summary>Nghe thêm bản ngày 7${ic("down")}</summary>${clip(7)}</details>`:""}<p class="dim">Bản ghi chỉ nằm trong máy này. Lâu không mở app, iPhone có thể tự xóa, nên bạn lưu thêm một bản cho chắc.</p>`;
  $$("[data-ts]",o).forEach(b=>b.onclick=()=>{const v=vs[K.indexOf(+b.dataset.ts)],bl=v.z?.b||v.a.b;giveFile(bl,`noi-duoc-ngay-ngay-${b.dataset.ts}.${/webm/.test(bl.type)?"webm":"m4a"}`)});
  $$("[data-tf]",o).forEach(i=>i.onchange=async()=>{const x=i.files[0];if(!x)return;await vput("tn"+i.dataset.tf,x);tnBox(o)});
  $$("audio",o).forEach(a=>a.onplay=()=>$$("audio",o).forEach(x=>x!==a&&x.pause()))}
function thenNow(){
  tint(1);const k=tnDue(),d=S.tn[1]?.[0],at={1:d,7:d&&add(d,6),30:d&&add(d,29)},nx=[7,30].find(x=>!S.tn[x]&&!(x===7&&S.tn[30])),last=[30,7,1].find(x=>S.tn[x]);
  tab(route.from==="on"?"on":"hoc",`<div class="wrap stack"><div class="g">${upTo(route.from==="on"?"on-noi":"hoc")}<h1>Tôi của ngày đầu và hôm nay</h1><p class="dim">Một câu hỏi, trả lời ba lần: hôm nay, ngày 7 và ngày 30. Nghe các bản ghi cạnh nhau, bạn sẽ biết mình đã đổi khác thế nào.</p></div>
  <ol class="tnl">${[1,7,30].map(x=>`<li class="${S.tn[x]?"on":x===k?"now":""}"><i>${S.tn[x]?ic("ok"):x}</i><b>${TNN[x]}</b><small>${S.tn[x]?dmy(S.tn[x][0]).slice(0,5):at[x]?dmy(at[x]).slice(0,5):x===1?"Hôm nay":""}</small></li>`).join("")}</ol>
  ${k?`<button class="go" data-go="ngaydau-ghi">${k===1?"Ghi giọng ngày đầu":"Trả lời lại câu hỏi cũ"}</button>`:nx?`<div class="note"><h3>Hẹn bạn ngày ${dmy(at[nx])}</h3><p>Hôm đó app sẽ nhắc ở trang Lộ trình để bạn nói lại câu này.</p></div>`:'<div class="note"><h3>Bạn đã đi trọn 30 ngày</h3><p>Muốn theo dõi tiếp, bạn đo mức nói mỗi tháng.</p><button data-go="mucnoi">Xem mức nói theo tháng</button></div>'}
  ${d?'<div id="tb" class="g"></div>':""}${!k&&S.tn[last][0]===day()?'<button class="txt" data-go="ngaydau-ghi">Ghi lại bản hôm nay</button>':""}</div>`);if(d)tnBox($("#tb"))}
function tnRec(){
  const k=tnDue()||[30,7,1].find(x=>S.tn[x]?.[0]===day());if(!k){go("ngaydau");return}
  const old=won(),said0=S.said;let R=null;tint(1);pack("tn").catch(()=>{});
  const ask=`<div class="with">${ART.bust(10)}<button class="ln on" lang="en" data-p="tn|q">${esc(TNQ[0])}<small lang="vi">${esc(TNQ[1])}</small></button></div>`,ideas=`<div class="tni">${TNI.map(([v,e])=>`<div><small>${v}</small><b lang="en">${esc(e)}</b></div>`).join("")}</div>`;
  session([
    (m,f,next)=>{m.innerHTML=`<div><p class="tag">${TNN[k]}</p><h2>${k===1?"Trả lời câu này theo cách của bạn":"Vẫn câu hỏi của ngày đầu"}</h2></div>${ask}<h3>Bạn có thể nói về</h3>${ideas}<p class="dim">${k===1?"Nói được tới đâu hay tới đó. Sai hay ngập ngừng đều được, đây là mốc để sau này bạn so lại.":"Nói như đang kể cho một người mới quen. Chưa cần nghe lại bản cũ, lát nữa app mở cả hai bản."}</p>`;btn(f,"Tôi sẵn sàng nói",next);play("tn","q")},
    (m,f,next)=>{m.innerHTML=`${ask}<div id="vr"></div><details class="acc"${k===1?" open":""}><summary>Từ để bắt đầu câu${ic("down")}</summary>${ideas}</details>`;const ok=speakFoot(f,next);
      voice($("#vr"),"tn"+k,async bl=>{const v=await measure(bl);R=S.tn[k]=v?[day(),v.sec,v.wpm,v.ps,v.run,Date.now()]:[day(),0,0,0,0,Date.now()];S.said+=5;save();navigator.storage?.persist?.().catch(()=>{});ok()},true)},
    ...k===1?[]:[(m,f,next)=>{if(!R){next();return}m.innerHTML='<h2>Nghe hai bản cạnh nhau</h2><div id="tb" class="g"></div>';tnBox($("#tb"));btn(f,"Xong",next)}]],
    {back:"ngaydau",end(){if(!R){toast("Bạn chưa ghi nên chưa có bản để so.");go("ngaydau");return}mark("t");const d=S.tn[1][0],nx=k===1?add(d,6):k===7?add(d,29):"";
      finish(old,20,{t:k===1?"Đã giữ giọng ngày đầu của bạn":`Xong bản ghi ${TNN[k].toLowerCase()}`,can:nx&&nx>day()?`Hẹn bạn nói lại ngày ${dmy(nx)}`:"Bạn đã nói lại câu của ngày đầu",n:S.said-said0,a:1,extra:'<button data-go="ngaydau">Xem các bản ghi</button>'})}})}

/* ---------- Trọng âm và ngữ điệu (stress.js, pitch.js) ---------- */
let AC;const decode=async buf=>{AC??=new(window.AudioContext||window.webkitAudioContext)();const b=await AC.decodeAudioData(buf);return voiceLine(b.getChannelData(0),b.sampleRate)};
const lines={};const modelLine=(f,k)=>lines[f+k]??=pack(f).then(p=>decode(Uint8Array.from(atob(p[k]),c=>c.charCodeAt(0)).buffer)).catch(()=>{delete lines[f+k];return null});
/* vẽ đường giọng: ngang là thời gian, dọc là cao độ, nét dày là chỗ đọc to. Hai đường được kéo về cùng chiều dài để dễ so */
const curve=(l,c)=>{let out="",run=[];const Y=s=>60-Math.max(-8,Math.min(8,s))*6,flush=()=>{if(run.length>2)for(let i=2;i<run.length;i+=2){const p=run[i-2],q=run[i];out+=`<path d="M${p[0].toFixed(1)} ${p[1].toFixed(1)}L${q[0].toFixed(1)} ${q[1].toFixed(1)}" stroke-width="${(2.5+7*q[2]).toFixed(1)}"/>`}run=[]};
  l.st.forEach((s,i)=>{if(s===null)flush();else run.push([8+304*i/l.n,Y(s),l.e[i]])});flush();return`<g class="${c}">${out}</g>`};
function tonePad(box,{f,k,text,judge,done}){
  box.innerHTML=`<div class="tone"><svg viewBox="0 0 320 120" role="img" aria-label="Đường lên xuống của giọng"><path class="ax" d="M8 60H312"/><g id="gm"></g><g id="gy"></g></svg><p class="lg"><span class="a">Giọng mẫu</span><span class="b">Giọng bạn</span></p></div><div class="mic"><button aria-label="Ghi âm">${ic("mic")}</button><p class="dim" aria-live="polite">Nghe mẫu, rồi bấm micro và nói: <span lang="en">${esc(text)}</span></p></div><div class="g" id="tv" aria-live="polite"></div>`;
  const b=$(".mic button",box),p=$(".mic p",box);let M=null,tm;const ready=modelLine(f,k).then(l=>{M=l;const g=$("#gm",box);if(l&&g)g.innerHTML=curve(l,"m")});
  b.onclick=async()=>{if(live){cut();return}hush();let stop;b.disabled=true;p.textContent="Đang mở micro…";
    try{stop=await record(async bl=>{clearTimeout(tm);b.classList.remove("live");b.innerHTML=ic("mic");p.textContent="Đang vẽ giọng của bạn…";await ready;let l=null;try{l=await decode(await bl.arrayBuffer())}catch(e){}if(!box.isConnected||!$("#tv",box))return;S.said++;save();p.textContent="Bấm micro để nói lại.";
      $("#gy",box).innerHTML=l?curve(l,"y"):"";$("#tv",box).innerHTML=`${l?judge(l,M):"<p>Bản ghi hơi nhỏ nên chưa vẽ được. Bạn nói to và gần máy hơn nhé.</p>"}<audio controls src="${URL.createObjectURL(bl)}"></audio>`;done()})}
    catch(e){b.disabled=false;p.textContent="Chưa dùng được micro. Bạn kiểm tra quyền micro trong trình duyệt nhé.";done();return}
    b.disabled=false;if(!box.isConnected){stop(true);return}b.classList.add("live");b.innerHTML=ic("stop");p.textContent="Đang ghi. Nói xong bấm lần nữa.";live=()=>stop(!box.isConnected);tm=setTimeout(cut,10000)}}
const tip2=(ok,t)=>`<p class="tj ${ok?"y":"n"}">${ic(ok?"ok":"bulb")}<span>${t}</span></p>`;
/* chữ có đánh dấu âm nhấn */
const syl=x=>x[1].split("·").map((y,i)=>i+1===x[2]?`<u class="st">${esc(y)}</u>`:esc(y)).join("·");
function stressDrill(n){
  const g=STRESS[n],old=won(),said0=S.said;let ok=0;tint(7);pack("st").catch(()=>{});
  session([(m,f,next)=>{m.innerHTML=`<div class="big"><p>Trọng âm từ</p><b>${esc(g.t)}</b><p>${g.how}</p></div><h2>Bấm để nghe</h2><div class="g">${g.l.map((x,i)=>`<button class="sw" data-p="st|${n}_${i}">${ic("play")}<span><b lang="en">${syl(x)}</b><small>${esc(x[3])}</small></span></button>`).join("")}</div>`;btn(f,"Tôi nghe xong",next)},
    ...mix(g.l.map((x,i)=>i)).slice(0,4).flatMap((i,q)=>{const x=g.l[i],k=`${n}_${i}`;return[
      (m,f,next)=>{m.innerHTML=`<div><p class="dim">Từ ${q+1}/4</p><h2>Âm nào được nhấn?</h2></div><div class="row">${sndBtns("st",k)}</div><div class="syls" lang="en">${x[1].split("·").map((y,z)=>`<button data-x="${z+1}">${esc(y)}</button>`).join("")}</div><p class="said" aria-live="polite"></p>`;const c=btn(f,"Tiếp tục",next,true);
        $$(".syls button",m).forEach(b=>b.onclick=()=>{if(!c.disabled)return;const y=+b.dataset.x===x[2];b.classList.add(y?"ok":"no");if(y){ok++;ding()}else $(`.syls [data-x="${x[2]}"]`,m).classList.add("ok");$(".said",m).innerHTML=`${y?"Đúng rồi!":"Âm được nhấn là"} <span lang="en">${syl(x)}</span>`;c.disabled=false});play("st",k)},
      (m,f,next)=>{m.innerHTML=`<div class="big"><b lang="en">${syl(x)}</b><p>${esc(x[3])}</p><div class="row">${sndBtns("st",k)}</div></div><div></div>`;const go1=speakFoot(f,next);tonePad(m.lastChild,{f:"st",k,text:x[0],done:go1,judge:()=>`<p class="dim">Nhìn hai đường: chỗ cao và dày nhất của bạn có nằm cùng chỗ với mẫu không? Máy chưa tự chấm được trọng âm, nên bạn nghe lại và so bằng tai nhé.</p>`})}]})],
    {back:"nhip",end(){S.td["t"+n]=max(S.td["t"+n],Math.max(1,ok*25));mark("t");finish(old,12+(S.said-said0),{t:"Luyện trọng âm",can:`Nghe đúng ${ok}/4 từ`,n:S.said-said0,a:7,extra:`<button data-go="nhip">Chọn phần khác</button>`})}})}
function toneDrill(n){
  const g=TONE[n],old=won(),said0=S.said;let good=0;tint(7);pack("nd").catch(()=>{});
  const mk=x=>x[0].split(" ").map((w,i)=>x[2].includes(i)?`<span class="key">${esc(w)}</span>`:esc(w)).join(" ")+` <i class="ar" aria-label="${g.end>0?"lên giọng":"xuống giọng"}">${ic(g.end>0?'<path d="M5 18 19 6m0 0h-8m8 0v8"/>':'<path d="M5 6l14 12m0 0h-8m8 0v-8"/>')}</i>`;
  session([(m,f,next)=>{m.innerHTML=`<div class="big"><p>Ngữ điệu câu</p><b>${esc(g.t)}</b><p>${g.how}</p></div><h2>Bấm để nghe</h2><div class="g">${g.l.map((x,i)=>`<button class="sw" data-p="nd|${n}_${i}">${ic("play")}<span><b lang="en">${mk(x)}</b><small>${esc(x[1])}</small></span></button>`).join("")}</div>`;btn(f,"Tôi nghe xong",next)},
    ...g.l.map((x,i)=>(m,f,next)=>{const k=`${n}_${i}`;let hit=false;m.innerHTML=`<div class="big"><p>Câu ${i+1}/${g.l.length}</p><b lang="en">${mk(x)}</b><p>${esc(x[1])}</p><div class="row">${sndBtns("nd",k)}</div></div><div></div>`;const go1=speakFoot(f,next);
      tonePad(m.lastChild,{f:"nd",k,text:x[0],done:go1,judge:(l,M)=>{const e=lineEnd(l),rg=lineRange(l),y=e===g.end,R=M?l.n/M.n:1;if(y&&!hit){hit=true;good++}
        const need=Math.min(4.5,(M?lineRange(M):9)*.6);return tip2(y,y?`Cuối câu bạn ${g.end>0?"lên":"xuống"} giọng, đúng kiểu câu này.`:`Cuối câu bạn ${e===0?"giữ giọng ngang":e>0?"lên giọng":"xuống giọng"}. Câu này cần ${g.end>0?"lên":"xuống"} giọng.`)+tip2(rg>=need,rg>=need?"Giọng bạn có lên có xuống, nghe tự nhiên.":"Giọng bạn còn hơi đều. Thử đẩy từ gạch chân lên cao hơn hẳn.")+(R>1.7?tip2(false,"Bạn đọc chậm hơn mẫu nhiều. Nối các từ nhỏ lại với nhau."):"")}});play("nd",k)})],
    {back:"nhip",end(){S.td["c"+n]=max(S.td["c"+n],Math.max(1,Math.round(good/g.l.length*100)));mark("t");finish(old,12+(S.said-said0),{redo:"ngudieu-"+(n+1),t:"Luyện ngữ điệu",can:`Đúng hướng giọng ở ${good}/${g.l.length} câu`,n:S.said-said0,a:7,extra:`<button data-go="nhip">Chọn phần khác</button>`})}})}
function rhythm(){
  tint(7);const row=(h,g,ar)=>`<button class="sr" data-go="${h}"><i>${ar}</i><span><b>${esc(g.t)}</b><small>${S.td[h.replace("trongam-","t").replace("ngudieu-","c").replace(/\d$/,x=>x-1)]?"Đã luyện":h[0]==="t"?`${g.l.length} từ`:`${g.l.length} câu`}</small></span>${ic('<path d="m9 5 7 7-7 7"/>')}</button>`;
  tab("on",`<div class="wrap stack"><div class="g"><button class="txt" data-go="giong" style="justify-self:start">Quay lại</button><h1>Trọng âm và ngữ điệu</h1><p class="dim">Nói đúng âm mà đều giọng thì người nghe vẫn khó theo. App vẽ đường lên xuống của giọng bạn cạnh giọng mẫu để bạn nhìn thấy chỗ khác nhau.</p></div>
  <section class="g"><h2>Ngữ điệu câu</h2>${TONE.map((g,i)=>row("ngudieu-"+(i+1),g,ic(g.end>0?'<path d="M5 18 19 6m0 0h-8m8 0v8"/>':'<path d="M5 6l14 12m0 0h-8m8 0v-8"/>'))).join("")}</section>
  <section class="g"><h2>Trọng âm từ</h2>${STRESS.map((g,i)=>row("trongam-"+(i+1),g,["Oo","oO","oOo","-ion"][i])).join("")}</section></div>`)}
const soundRow=i=>{const g=SOUNDS[i],v=S.pr.g[i]?.[0];return`<button class="sr" data-go="giong-${i+1}"><i lang="en">${g.k}</i><span><b>${esc(g.t)}</b><small>${v==null?"Chưa đo":`${v}%, ${grade(v).toLowerCase()}`}</small><span class="mt"><i style="width:${v||0}%"></i></span></span>${ic('<path d="m9 5 7 7-7 7"/>')}</button>`};
function sounds(){
  tint(6);const h=S.pr.h,z=h.at(-1),w=weakList().slice(0,12);
  tab("on",`<div class="wrap stack"><div class="g"><button class="txt" data-go="on-am" style="justify-self:start">Quay lại</button><h1>Đánh giá phát âm</h1></div>
  <div class="big ps">${z?`<p>Lần gần nhất, ${z[0].split("-").reverse().slice(0,2).join("/")}${z[3]?", tự chấm":""}</p><b>${z[1]}%</b><p>${grade(z[1])}${z[2]?`, đọc ${z[2]} từ mỗi phút`:""}</p>${h.length>1?`<div class="hist" role="img" aria-label="Điểm các lần: ${h.slice(-8).map(x=>x[1]).join(", ")}">${h.slice(-8).map(x=>`<span><i style="height:${Math.max(6,x[1]*.7)}px"></i>${x[1]}</span>`).join("")}</div>`:""}`:`<b>Người nước ngoài nghe bạn rõ tới đâu?</b><p>Đọc chín câu ngắn và một đoạn. App chỉ ra từ nào chưa rõ và nhóm âm cần sửa trước.</p>`}<button class="go" data-go="giong-test">${z?"Kiểm tra lại":"Kiểm tra giọng, khoảng 3 phút"}</button></div>
  ${w.length?`<section class="g"><h2>Từ bạn hay bị nghe nhầm</h2><div class="chips">${w.map(([k,o])=>`<button data-word="${esc(k)}">${ic("play")}<span lang="en">${esc(k)}</span>${o[1]?`<small class="dim">nghe thành ${esc(o[1])}</small>`:""}</button>`).join("")}</div><button data-go="giong-tu">Luyện nói ${Math.min(8,w.length)} từ này</button></section>`:""}
  <button class="wide q" data-go="nhip"><i>${em("1f3a4")}</i><span>Trọng âm và ngữ điệu<small>Xem giọng bạn lên xuống cạnh giọng mẫu</small></span></button>
  <section class="g"><h2>Luyện từng nhóm âm</h2>${SOUNDS.map((_,i)=>soundRow(i)).join("")}</section>
  <div class="note"><h3>Điểm này có nghĩa là gì?</h3><p>Điểm cho biết máy nhận giọng nói nghe ra bao nhiêu phần trăm số từ của bạn. Máy đôi khi tự đoán theo ngữ cảnh, nên điểm chỉ để tham khảo. Muốn biết chắc hơn, bạn nghe lại bản ghi hoặc nhờ giáo viên nghe giúp.</p></div></div>`)}
/* luyện một nhóm âm: cách đặt miệng, nghe phân biệt, nói từng từ, nói cả câu */
function soundDrill(n){
  const g=SOUNDS[n],old=won(),said0=S.said,res=[];tint(6);pack("pr").catch(()=>{});g.p.flatMap(p=>[p[0],p[2]]).forEach(w=>pack(shard(w)).catch(()=>{}));
  session([
    (m,f,next)=>{m.innerHTML=`<div class="big"><p>${esc(g.t)}</p><b lang="en">${g.k}</b><p>${g.how}</p></div><h2>Nghe cặp từ dễ lẫn</h2>${g.p.map(p=>`<div class="pr2">${[0,2].map(k=>`<button data-word="${p[k]}">${ic("play")}<span><b lang="en">${p[k]}</b><small>${p[k+1]}</small></span></button>`).join("")}</div>`).join("")}`;btn(f,"Tôi nghe xong",next)},
    ...g.p.map((p,i)=>(m,f,next)=>{const k=Math.random()<.5?0:2;m.innerHTML=`<div><p class="dim">Nghe phân biệt ${i+1}/${g.p.length}</p><h2>Bạn vừa nghe từ nào?</h2></div><div class="row"><button data-word="${p[k]}">${ic("play")}Nghe lại</button></div><div class="opts">${[0,2].map(x=>`<button data-x="${x}"><b lang="en">${p[x]}</b><small>${p[x+1]}</small></button>`).join("")}</div><p class="said" aria-live="polite"></p>`;const c=btn(f,"Tiếp tục",next,true);
      $$(".opts button",m).forEach(b=>b.onclick=()=>{if(!c.disabled)return;const y=+b.dataset.x===k;b.classList.add(y?"ok":"no");$(".said",m).textContent=y?"Đúng rồi!":`Đó là từ ${p[k]}. Nghe lại hai từ nhé.`;if(y)ding();else $(`[data-x="${k}"]`,m).classList.add("ok");c.disabled=false});word(p[k])}),
    ...g.p.map((p,i)=>(m,f,next)=>sayStep(m,f,next,{head:`<p class="tag">Nói từng từ ${i+1}/${g.p.length}. Đừng để máy nghe thành “${p[2]}”</p>`,text:p[0],vi:p[1],cb:s=>res[i]=s.r})),
    ...[1,0].map((x,i)=>(m,f,next)=>{const K=marks(g.s[x][0]);sayStep(m,f,next,{head:`<p class="tag">Nói cả câu ${i+1}/2, chú ý từ gạch chân</p>`,text:bare(g.s[x][0]),vi:g.s[x][1],f:"pr",k:`g${n}s${x}`,keys:K,cb:s=>res[g.p.length+i]=keyRate(s,K)})})],
    {back:"giong",end(){const R=res.filter(x=>x!=null),was=S.pr.g[n]?.[0],v=R.length?pct(R.reduce((a,b)=>a+b,0)/R.length):null;if(v!==null)S.pr.g[n]=[v,Date.now()];mark("t");
      finish(old,15+(S.said-said0),{t:v===null?"Đã nghe xong nhóm âm":was!=null&&v>was?`Tăng từ ${was}% lên ${v}%`:`Rõ ${v}%`,can:`Luyện ${g.t[0].toLowerCase()+g.t.slice(1)}`,n:S.said-said0,a:6,extra:`<div class="duo"><button data-go="giong-${n+1}">Luyện lại</button><button data-go="giong${n+1<SOUNDS.length?"-"+(n+2):""}">${n+1<SOUNDS.length?"Nhóm âm tiếp theo":"Bảng phát âm"}</button></div>`})}})}
function weakDrill(){
  const L=weakList().slice(0,8).map(x=>x[0]),old=won(),said0=S.said;let good=0;tint(6);if(!L.length){go("giong");return}
  session(L.map((w,i)=>(m,f,next)=>{const d=look(w);let done=false;sayStep(m,f,next,{head:`<p class="tag">Từ ${i+1}/${L.length}${S.pw[w]?.[1]?`, lần trước máy nghe thành “${esc(S.pw[w][1])}”`:""}</p>`,text:w,vi:d?d[1]:"",cb:s=>{if(s.r>=.7&&!done){done=true;good++;if(s.self){S.pw[w]=[Math.max(0,S.pw[w][0]-1),S.pw[w][1],Date.now()];save()}}}});word(w)}),
    {back:"giong",end(){mark("t");finish(old,L.length+(S.said-said0),{redo:"giong-tu",t:"Luyện từ hay bị nghe nhầm",can:`${good} trên ${L.length} từ đã rõ`,n:S.said-said0,a:6,extra:'<button data-go="giong">Bảng phát âm của tôi</button>'})}})}
/* luyện lại câu đã sửa: nhìn câu cũ và lý do, tự nói câu đúng, rồi mới xem đáp án */
function fixDrill(){
  const L=errList().slice(0,6),old=won(),said0=S.said;let good=0;tint(1);if(!L.length){go("on-noi");return}
  session(L.map(([s,[was,why]],i)=>(m,f,next)=>{let open=false,did1=false;
    m.innerHTML=`<p class="tag">Câu ${i+1}/${L.length}</p><h2>Nói lại câu này cho chuẩn</h2><div class="ln" lang="en">${esc(was)}<small lang="vi">Lần trước bạn nói</small></div><div class="note"><p>${esc(why)}</p></div><div id="an"></div><button class="txt" id="bo">Máy nghe nhầm, bỏ câu này</button><div></div>`;
    const show=()=>{if(open)return;open=true;$("#an").innerHTML=`<button class="mdl" data-say="${esc(s)}">${ic("play")}<span><b lang="en">${esc(s)}</b><small>Câu chuẩn, bấm để nghe</small></span></button>`;btn(f,"Tiếp tục",next)};
    $("#bo").onclick=()=>{S.er[s]=[was,why,9,Date.now()];save();next()};
    mic(m.lastChild,s,show,true,x=>{if(did1)return;if(x&&x.r>=.85&&!open){did1=true;good++;S.er[s]=[was,why,(S.er[s]?.[2]||0)+1,Date.now()];save();show()}else if(!x)show()});btn(f,"Xem câu chuẩn",show)}),
    {back:"on-noi",end(){mark("t");finish(old,L.length*2+(S.said-said0),{redo:errList().length?"loi":"on",t:"Luyện lại câu đã sửa",can:`${good} trên ${L.length} câu tự nói lại đúng`,n:S.said-said0,a:1})}})}
function videos(a){
  const top=`<button class="txt" data-go="${a?route.from==="on"?"video":"hoc":"on-nghe"}" style="justify-self:start">Quay lại</button>`;
  tab(a&&route.from!=="on"?"hoc":"on",a?`<div class="wrap stack"><div class="g">${top}<h1>Video luyện thêm</h1><p class="dim">Chặng ${a}: ${esc(DATA[a-1].t)}. Mỗi bài trong chặng có một video cùng chủ đề.</p></div><div class="note"><h3>Cách xem để nói được</h3><ol><li>Xem hết một lần, chỉ cần hiểu ý chính.</li><li>Xem lại, dừng sau mỗi câu và nói theo.</li><li>Chọn một câu bạn thích, đổi thành câu về bạn rồi nói to ba lần.</li></ol></div><div class="vids">${[0,1,2,3].map(j=>vcard(a,j)).join("")}</div>${a<VIDEO.length?`<button data-go="video-${a+1}">Video chặng ${a+1}: ${esc(DATA[a].t)}</button>`:""}<p class="dim">Video thuộc về các kênh trên YouTube. Nếu video nào không mở được, bạn báo giáo viên để đổi video khác nhé.</p></div>`
  :`<div class="wrap stack"><div class="g">${top}<h1>Video theo chủ đề</h1><p class="dim">${VIDEO.flat().length} video tiếng Anh, chọn chặng bạn đang học.</p></div><div class="ppl">${DATA.map((u,i)=>`<button data-go="video-${i+1}" style="--c:${UC[i]}">${ART.bust(i)}<b>${esc(u.t)}</b><small>Chặng ${i+1}, 4 video</small></button>`).join("")}</div></div>`)}

function route(){
  cut();hush();shut();$(".conf2")?.remove();if(!me){gate();return}if(state==="out"&&location.hash!=="#toi"){gate("Phiên đăng nhập đã hết. Bạn đăng nhập lại để lộ trình tiếp tục được lưu nhé.");return}const h=location.hash.slice(1)||"hoc";if(h==="kiemtra"){placement();return}if(!S.why){setup();return}
  const gr=/^on-(noi|nghe|tu|am)$/.exec(h);if(h==="hoc"||h==="on"||gr)route.from=gr?"on":h;if(gr){group(gr[1]);scrollTo(0,0);return}const c=/^noi-(\d+)$/.exec(h),m=/^bai-(\d+-\d)$/.exec(h);
  if(m&&ALL.includes(m[1])){m[1].endsWith("-5")?challenge(m[1]):lesson(m[1]);return}
  if(c&&CALLS[c[1]-1]){talk(+c[1]);return}
  const q=/^bt-(\d+)-([1-4])$/.exec(h);if(q&&QUIZ[q[1]-1]){vquiz(+q[1],q[2]-1);return}
  const nh=/^nhai-(\d+)-([1-4])$/.exec(h);if(nh&&VIDEO[nh[1]-1]){shadow(+nh[1],nh[2]-1);return}
  const tr=/^(trongam|ngudieu)-([1-4])$/.exec(h);if(tr){(tr[1]==="trongam"?stressDrill:toneDrill)(tr[2]-1);return}
  const jb=/^viec-([12]\d\d)$/.exec(h);if(jb&&jobTalk(+jb[1])){talk(+jb[1]);return}
  const mt=/^mucnoi-(\d+)$/.exec(h);if(mt&&DATA[mt[1]-1]){levelTest(+mt[1]);return}
  if(h==="ngaydau-ghi"){tnRec();return}const gy=/^giay-([1-4])$/.exec(h);if(gy){certs();if(S.ct[gy[1]]){paper(+gy[1]);scrollTo(0,0);return}}
  const su=/^sau-(\d+)(?:-([1-4]))?$/.exec(h);if(su&&DEEP[su[1]-1]){su[2]?deepTalk(+su[1],+su[2]):deeper(+su[1]);scrollTo(0,0);return}
  const tk=/^(truyen|noinham)-(\d+)$/.exec(h);if(tk&&(tk[1]==="truyen"?STORY:MIXUP)[tk[2]-1]){(tk[1]==="truyen"?episode:mixup)(+tk[2]);scrollTo(0,0);return}
  if(h==="giong-test"){voiceTest();return}if(h==="giong-tu"){weakDrill();return}
  const sd=/^giong-(\d)$/.exec(h);if(sd&&SOUNDS[sd[1]-1]){soundDrill(sd[1]-1);return}
  const v=/^video-(\d+)$/.exec(h);if(v&&VIDEO[v[1]-1]){videos(+v[1]);scrollTo(0,0);return}
  const cd=/^(the|hocthe)-(\d+)$/.exec(h);if(cd&&CARDS[cd[2]-1]){(cd[1]==="the"?deck:flash)(+cd[2]);scrollTo(0,0);return}
  const pp=/^cap-(\d+)(?:-(a|b|in))?$/.exec(h);if(pp&&PAIRS[pp[1]-1]){const n=+pp[1];pp[2]==="in"?pairPrint(n):pp[2]?pairCard(n,pp[2]):pair(n);scrollTo(0,0);return}
  const hn=/^(hoi|ngo)-(\d+)$/.exec(h);if(hn&&ECHO[hn[2]-1]){(hn[1]==="hoi"?echo:twist)(+hn[2]);return}
  const ng=/^nghegiong-(\w+)$/.exec(h);if(ng&&(ng[1]==="tron"||Object.hasOwn(ACC,ng[1]))){hearing(ng[1]);return}
  const b=/^so-(\d+)$/.exec(h);if(b&&MY[b[1]]){compose(+b[1]);return}
  ({cap:()=>topics("c","cap","Nói theo cặp","Hai bạn, hai thẻ vai, mỗi người biết một nửa. Phải hỏi nhau mới xong việc."),hoi:()=>topics("x","hoi","Trả lời, thêm ý, hỏi lại","Đừng trả lời một câu rồi im. Mỗi lượt có 3 câu hỏi, khoảng 4 phút."),ngo:()=>topics("t","ngo","Tình huống bất ngờ","Mỗi chủ đề có 2 chuyện ngoài dự tính. Nghe, tự xử lý, rồi mới xem mẫu."),nghegiong:accents,the:decks,loi:fixDrill,mucnoi:level,gopy:notes,giong:sounds,nhip:rhythm,viec:jobs,on:review,phanxa:reflex,nghe:radio,onbai:drill,so:book,video:()=>videos(0),"so-luyen":()=>drill(true),"on-moi":()=>drill("new"),cuu:rescue,toi:mine,sau:deepAll,truyen:stories,noinham:mixups,ngaydau:thenNow,giay:papers}[h]||home)();
  if(h==="hoc"&&route.at){scrollTo(0,route.at)}else scrollTo(0,0)}
app.addEventListener("click",e=>{const b=e.target.closest(".nd,.vb");if(b){route.at=scrollY;route.open=+b.closest(".unit").id.slice(1)}},true);
addEventListener("hashchange",route);addEventListener("online",()=>me&&sync());
document.addEventListener("visibilitychange",()=>{if(document.hidden&&me&&dirty){clearTimeout(timer);sync()}});
function boot(){route();if(me)sync().then(()=>{if(!S.why&&$("#w"))return;/* đang chọn lý do học thì đừng vẽ lại */if(/^#?(hoc)?$/.test(location.hash)&&scrollY<80)route()})}
const th=ls.g("gt:theme");if(th)root.dataset.theme=th;
/* biết máy đã có bộ nghe chưa rồi mới vẽ; không chờ quá nửa giây */
Promise.race([ASR.check,new Promise(r=>setTimeout(r,500))]).finally(boot);
if("serviceWorker"in navigator&&location.protocol==="https:")navigator.serviceWorker.register("sw.js").catch(()=>{});
}
