"use strict";
/* ================= Speak B1 · 🎧 Lộ trình nghe VSTEP 12 tuần ================= */
let NG=null,ngW=0,ngI=0,ngStep={},ngA={},ngKW={},ngHint={},ngVi={};
const ngAu=new Audio();ngAu.preload="auto";
const PNAME={1:"Part 1 · Thông báo / hướng dẫn",2:"Part 2 · Hội thoại",3:"Part 3 · Bài nói"};
(function(){const st=document.createElement("style");st.textContent=`
.ngq h4{margin:.2rem 0 .35rem;font-size:.95rem}.ngo{display:flex;gap:8px;width:100%;text-align:left;border:1.5px solid #EEDCE4;background:#fff;border-radius:12px;padding:8px 10px;margin:5px 0;font:500 .92rem inherit;color:inherit;cursor:pointer}
.ngo i{font-style:normal;font-weight:800;width:22px;height:22px;border-radius:50%;border:1.5px solid currentColor;display:inline-grid;place-items:center;flex:0 0 22px;font-size:.72rem}
.ngo.sel{border-color:var(--pk);background:#FFF0F5}.ngo.ok{border-color:#1E8E4A;background:#E7F6EC}.ngo.no{border-color:#B3261E;background:#FDECEC;text-decoration:line-through}
.ngex{background:#F4FBF6;border-radius:10px;padding:7px 10px;font-size:.85rem;margin:4px 0 10px}
.ngts{line-height:2.2;font-size:.98rem}.ngts p{margin:.2rem 0 .5rem}.ngts b.sp{color:var(--pk);margin-right:4px}
.ngts input{font:600 .92rem inherit;border:0;border-bottom:2px solid #E86A97;background:#FFF6FA;border-radius:6px 6px 0 0;padding:1px 5px;text-align:center;outline:none;max-width:70vw}
.ngts input.ok{border-color:#1E8E4A;background:#E7F6EC;color:#1E8E4A}.ngts input.no{border-color:#B3261E;background:#FDECEC;color:#B3261E}.ngts .fx{font-size:.76rem;font-weight:800;color:#1E8E4A;margin:0 3px}
.ngts mark{background:#FFF1A8;border-radius:4px}
.ngpl{display:flex;gap:8px;align-items:center;flex-wrap:wrap}.ngbar{height:8px;background:#F4E6EC;border-radius:8px;overflow:hidden;margin:8px 0}.ngbar i{display:block;height:100%;background:#E86A97;width:0}
.ngst{display:flex;gap:6px;margin:.2rem 0 .6rem}.ngst button{flex:1;border:0;border-radius:10px;padding:8px 4px;font:700 .8rem inherit;background:#F4EEF1;cursor:pointer}.ngst button.on{background:var(--pk);color:#fff}
.ngwk{display:flex;gap:10px;align-items:center}.ngwk .n{width:44px;height:44px;border-radius:14px;background:#FFF0F5;color:var(--pk);font-weight:900;display:grid;place-items:center;flex:0 0 44px}
.ngwk.now .n{background:var(--pk);color:#fff}.ngwk.soon{opacity:.75}
.ngplan li{margin:.25rem 0}.ngvi{background:#FFF8FB;border-left:4px solid #E86A97;padding:8px 10px;border-radius:10px;font-size:.88rem;margin-top:8px}
.ngvoc{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}.ngvoc span{background:#F6F0F3;border-radius:20px;padding:2px 9px;font-size:.82rem}.ngvoc b{color:var(--pk)}
`;document.head.appendChild(st)})();
async function ngLoad(){if(NG)return NG;try{NG=await (await fetch("nghe/data.json?v=2")).json()}catch(e){NG={weeks:[]}}return NG}
const ngKey=id=>"L-"+id,ngKKey=id=>"LK-"+id;
const ngKeys=it=>it.lines.flatMap(l=>l.s.filter(x=>typeof x==="object").map(x=>x.k));
const NGN={zero:0,one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,eleven:11,twelve:12,thirteen:13,fourteen:14,fifteen:15,sixteen:16,seventeen:17,eighteen:18,nineteen:19,twenty:20,thirty:30,forty:40,fifty:50,sixty:60,seventy:70,eighty:80,ninety:90};
const ngNum=s=>s.replace(/\b(twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety)[- ](one|two|three|four|five|six|seven|eight|nine)\b/g,(m,a,b)=>NGN[a]+NGN[b]).replace(/\b(zero|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety)\b/g,m=>NGN[m]).replace(/(\d)\s*(hundred)\b/g,"$100").replace(/\b(\d+)\s*thousand\b/g,"$1000").replace(/%/g," percent").replace(/\b(\d+)\s+(\d+)\b/g,"$1$2");
const ngNorm=s=>ngNum(String(s||"").toLowerCase().replace(/[’']/g,"'").replace(/%/g," percent").replace(/[^a-z0-9':.\- ]/g,"").replace(/\s+/g," ").trim()).replace(/\s+/g," ").trim();
function ngLev(a,b){const d=Array.from({length:a.length+1},(_,i)=>[i]);for(let j=1;j<=b.length;j++)d[0][j]=j;for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));return d[a.length][b.length]}
const ngGood=(u,k)=>{u=ngNorm(u);k=ngNorm(k);if(!u)return false;if(u===k||u.replace(/-/g," ")===k.replace(/-/g," "))return true;const kw=k.replace(/\bpercent\b/,"%");if(u===kw)return true;return k.length>=6&&ngLev(u,k)<=1};
function ngWeekNow(){if(!NG||!NG.start)return 1;const d=Math.floor((Date.now()-new Date(NG.start+"T00:00:00"))/864e5);return Math.max(1,Math.min(12,Math.floor(d/7)+1))}
const ngWDone=w=>{const L=w.items;return{d:L.filter(it=>ST.prog[ngKey(it.id)]!=null).length,n:L.length}};

/* ---------- danh sách 12 tuần ---------- */
async function ngList(){await ngLoad();const now=ngWeekNow();
 $("#ngItems").innerHTML=`<div class="tipc">🎯 <b>Lộ trình nghe 12 tuần</b> theo đề VSTEP B1 (UEH): Part 1 thông báo · Part 2 hội thoại · Part 3 bài nói. Mỗi tuần 5 buổi × 20–30 phút ở nhà. ${esc(NG.src||"")}</div>`+
 NG.weeks.map((w,i)=>{const c=ngWDone(w),has=w.items.length;return `<div class="card ngwk ${w.w===now?"now":""} ${has?"":"soon"}" data-ngw="${i}" style="cursor:pointer"><div class="n">${w.w}</div><div style="flex:1"><b>${esc(w.title)}</b>${w.w===now?' <span class="chip" style="background:#FFF0F5;color:var(--pk);border-radius:99px;padding:1px 8px;font-size:.72rem;font-weight:800">Tuần này</span>':""}<div class="mlbl" style="text-align:left">${esc(w.focus)}${has?` · ${c.d}/${c.n} bài`:" · đang soạn, sẽ mở trước tuần học"}</div>${has?`<div class="pbar"><i style="width:${c.d/c.n*100}%"></i></div>`:""}</div><b style="color:var(--pk)">›</b></div>`}).join("")}

/* ---------- 1 tuần ---------- */
function ngWeek(){const w=NG.weeks[ngW];$("#ngwTitle").textContent=`🎧 Tuần ${w.w} · ${w.title}`;
 const it=w.items,P=p=>it.map((x,i)=>({x,i})).filter(o=>o.x.part===p);
 const row=o=>{const s=ST.prog[ngKey(o.x.id)],k=ST.prog[ngKKey(o.x.id)];return `<div class="li" data-ngi="${o.i}" style="cursor:pointer"><span style="flex:1">${esc(o.x.title)}</span><b style="color:${s!=null?"var(--ok)":"var(--mut)"}">${s!=null?"✓ "+s+"/10":"›"}${k!=null?" · ✍️":""}</b></div>`};
 $("#ngwBody").innerHTML=`<div class="card"><b>💡 Chiến thuật tuần ${w.w}</b><ul style="margin:.4rem 0 0;padding-left:1.1rem">${w.tips.map(t=>`<li style="margin:.25rem 0">${esc(t)}</li>`).join("")}</ul></div>`+
 (w.mock?`<div class="card"><b>📝 Đề thi thử ${w.w-10} · 35 câu · ~40 phút</b><p class="mlbl" style="text-align:left;margin:.3rem 0 0">Làm như thi thật trên trang web nghe (mỗi bài nghe 1 lần, nộp bài mới xem đáp án). Điểm tự lưu vào app.</p><div class="btnrow"><a class="btn" href="../nghe/#week-${ngW}" style="text-decoration:none">▶ Làm đề thi thử</a></div>${ST.prog["LM-w"+w.w]!=null?`<p style="margin:.4rem 0 0">Lần gần nhất: <b style="color:var(--pk)">${ST.prog["LM-w"+w.w]}/35</b></p>`:""}</div>`:"")+(it.length?`<div class="card"><b>🗓 Kế hoạch 5 buổi (20–30 phút/buổi)</b><ol class="ngplan" style="margin:.4rem 0 0;padding-left:1.2rem"><li>Đọc chiến thuật + làm <b>Part 1</b></li><li>Làm <b>Part 2</b> – hội thoại</li><li>Làm <b>Part 3</b> – bài nói</li><li><b>Điền từ khoá</b> lại các bài sai nhiều</li><li>Nghe lại, đọc to theo lời thoại · <b>gửi kết quả cho cô</b></li></ol></div>
 <div class="card"><b>${PNAME[1]}</b>${P(1).map(row).join("")}</div><div class="card"><b>${PNAME[2]}</b>${P(2).map(row).join("")}</div><div class="card"><b>${PNAME[3]}</b>${P(3).map(row).join("")}</div>
 <div class="card"><button class="btn" id="ngSend" style="width:100%">📨 Gửi kết quả tuần ${w.w} cho cô (Zalo)</button></div>`
 :`<div class="card"><p class="mlbl" style="text-align:left;margin:0">Bài nghe tuần này cô đang soạn, sẽ mở trước khi tới tuần học. Trong lúc chờ, em ôn lại các tuần trước và luyện chiến thuật ở trên nhé.</p></div>`);
 const sb=$("#ngSend");if(sb)sb.onclick=()=>ngSendWeek(w)}
function ngSendWeek(w){if(!name()){toast("Em chọn tên ở tab 👤 trước nhé");return}
 const L=w.items.map(it=>`• ${PNAME[it.part].split(" · ")[0]} · ${it.title}: ${ST.prog[ngKey(it.id)]!=null?ST.prog[ngKey(it.id)]+"/10":"chưa làm"}${ST.prog[ngKKey(it.id)]!=null?" · từ khoá "+ST.prog[ngKKey(it.id)]+"/10":""}`);
 const msg=`🎧 NGHE B1 · TUẦN ${w.w} · ${w.title}\nHọc viên: ${name()}\n${L.join("\n")}`;try{navigator.clipboard.writeText(msg).catch(()=>{})}catch(e){}
 logAct("Gửi kết quả nghe","Tuần "+w.w,"",null);toast("Đã copy kết quả – mở Zalo của cô, em dán rồi gửi nhé");setTimeout(()=>window.open("https://zalo.me/0779693605","_blank"),700)}

/* ---------- 1 bài nghe ---------- */
const ngFmt=s=>isFinite(s)?Math.floor(s/60)+":"+String(Math.floor(s%60)).padStart(2,"0"):"0:00";
function ngItem(){const w=NG.weeks[ngW],it=w.items[ngI],id=it.id,st=ngStep[id]||1,chk=ST.prog[ngKey(id)]!=null&&ngA[id]&&ngA[id].chk,a=(ngA[id]||{}).a||{},kd=ngKW[id]||{},kc=kd.chk;
 if(ngAu.dataset.src!==it.audio){ngAu.pause();ngAu.src=it.audio;ngAu.dataset.src=it.audio}
 $("#ngiTitle").textContent=`Tuần ${w.w} · ${it.title}`;
 const ks=ngKeys(it);let n=-1;
 const ts=it.lines.map(l=>`<p>${l.sp?`<b class="sp">${l.sp==="W"?"Woman:":"Man:"}</b>`:""}${l.s.map(x=>{if(typeof x==="string")return esc(x);n++;const k=x.k;if(st===3)return `<mark>${esc(k)}</mark>`;const v=kd[n]||"",cls=kc?(ngGood(v,k)?"ok":"no"):"";return `<input data-ngk="${n}" value="${esc(v)}" class="${cls}" style="width:${Math.max(4,k.length+1)*.62+1}em" placeholder="${ngHint[id]?esc(k[0])+"…":""}" ${kc?"readonly":""} autocomplete="off" autocapitalize="off" spellcheck="false">${kc&&cls==="no"?`<span class="fx">${esc(k)}</span>`:""}`}).join("")}</p>`).join("");
 let body="";
 if(st===1)body=it.qs.map((q,j)=>`<div class="ngq"><h4>${j+1}. ${esc(q.t)}</h4>${q.o.map((o,k)=>{let c="ngo";if(chk){if(k===q.a)c+=" ok";else if(k===a[j])c+=" no"}else if(a[j]===k)c+=" sel";return `<button class="${c}" data-ngo="${j}:${k}"><i>${"ABCD"[k]}</i><span>${esc(o)}</span></button>`}).join("")}${chk?`<div class="ngex">✅ <b>${"ABCD"[q.a]}</b> — ${esc(q.ex)}</div>`:""}</div>`).join("")+
  `<div class="btnrow">${chk?`<button class="btn" data-ngs="2">Tiếp: ② Điền từ khoá ›</button>`:`<button class="btn" id="ngChk">✔ Chấm</button>`}</div>`;
 if(st===2)body=`<p class="mlbl" style="text-align:left;margin:0 0 .3rem">Nghe lại và điền từ còn thiếu. Bấm ⏪ 5 giây để nghe lại đoạn vừa qua.</p><div class="ngts">${ts}</div><div class="btnrow">${kc?`<b style="color:var(--pk)">Đúng ${ks.filter((k,j)=>ngGood(kd[j],k)).length}/${ks.length}</b><button class="btn" id="ngKre">↺ Làm lại</button><button class="btn" data-ngs="3">③ Lời thoại ›</button>`:`<button class="btn" id="ngHint">💡 ${ngHint[id]?"Ẩn":"Gợi ý"} chữ đầu</button><button class="btn" id="ngKchk">✔ Chấm từ khoá</button>`}</div>`;
 if(st===3)body=`<p class="mlbl" style="text-align:left;margin:0 0 .3rem">Từ <mark>tô vàng</mark> là từ khoá. Nghe lại và đọc to theo (shadowing).</p><div class="ngts" style="line-height:1.85">${ts}</div><div class="btnrow"><button class="btn" id="ngViB">🇻🇳 ${ngVi[id]?"Ẩn":"Hiện"} bản dịch</button>${ngI<w.items.length-1?`<button class="btn" id="ngNext">Bài tiếp ›</button>`:""}</div>${ngVi[id]?`<div class="ngvi">${esc(it.vi)}</div>`:""}<div class="ngvoc">${it.vocab.map(v=>`<span><b>${esc(v[0])}</b> ${esc(v[1])}</span>`).join("")}</div>`;
 $("#ngiBody").innerHTML=`<div class="card"><div class="mlbl" style="text-align:left;margin:0 0 .3rem">${PNAME[it.part]}</div><div class="ngpl"><button class="btn" id="ngPlay" style="padding:.5rem .9rem">▶ Nghe</button><button class="btn lt" id="ngBack5" style="padding:.5rem .7rem;white-space:nowrap">⏪ 5s</button><span class="mlbl" id="ngTm" style="margin:0">0:00</span><span style="flex:1"></span>${[0.8,0.9,1].map(r=>`<button class="btn lt" data-ngr="${r}" style="padding:.3rem .5rem;font-size:.78rem;min-width:0;${ngAu.playbackRate===r?"background:var(--pk);color:#fff":""}">${r===1?"1×":r+"×"}</button>`).join("")}</div><div class="ngbar" id="ngBar"><i id="ngBi"></i></div></div>
 <div class="card"><div class="ngst"><button data-ngs="1" class="${st===1?"on":""}">① Câu hỏi${chk?" ✓":""}</button><button data-ngs="2" class="${st===2?"on":""}">② Điền từ${kc?" ✓":""}</button><button data-ngs="3" class="${st===3?"on":""}">③ Lời thoại</button></div>${body}</div>`;ngPaint()}
function ngPaint(){const p=$("#ngPlay");if(!p)return;p.textContent=ngAu.paused?"▶ Nghe":"⏸ Dừng";$("#ngTm").textContent=ngFmt(ngAu.currentTime)+" / "+ngFmt(ngAu.duration);$("#ngBi").style.width=(ngAu.duration?ngAu.currentTime/ngAu.duration*100:0)+"%"}
["timeupdate","play","pause","loadedmetadata","ended"].forEach(e=>ngAu.addEventListener(e,ngPaint));
function ngSave(){LS.s("ngA",ngA);LS.s("ngKW",ngKW)}
document.addEventListener("click",async e=>{
 const op=e.target.closest('[data-open="nghe"]');if(op){await ngList();show("ng");logAct("Mở lộ trình nghe","","",null);return}
 const wk=e.target.closest("[data-ngw]");if(wk){ngW=+wk.dataset.ngw;ngWeek();show("ngw");return}
 const ii=e.target.closest("[data-ngi]");if(ii){ngI=+ii.dataset.ngi;ngItem();show("ngi");return}
 if(!NG||!$("#s-ngi")||!$("#s-ngi").classList.contains("on"))return;
 const it=NG.weeks[ngW].items[ngI],id=it.id;
 if(e.target.closest("#ngPlay")){ngAu.paused?ngAu.play():ngAu.pause();return}
 if(e.target.closest("#ngBack5")){ngAu.currentTime=Math.max(0,ngAu.currentTime-5);if(ngAu.paused)ngAu.play();return}
 const bar=e.target.closest("#ngBar");if(bar&&ngAu.duration){const r=bar.getBoundingClientRect();ngAu.currentTime=(e.clientX-r.left)/r.width*ngAu.duration;return}
 const rr=e.target.closest("[data-ngr]");if(rr){ngAu.playbackRate=+rr.dataset.ngr;ngItem();return}
 const s=e.target.closest("[data-ngs]");if(s){ngStep[id]=+s.dataset.ngs;ngItem();return}
 const o=e.target.closest("[data-ngo]");if(o){ngA[id]=ngA[id]||{a:{}};if(ngA[id].chk)return;const [j,k]=o.dataset.ngo.split(":").map(Number);ngA[id].a[j]=k;ngSave();ngItem();return}
 if(e.target.closest("#ngChk")){const A=(ngA[id]||{}).a||{};if(Object.keys(A).length<it.qs.length){toast("Em chọn đủ các câu rồi chấm nhé");return}
  ngA[id].chk=1;const ok=it.qs.filter((q,j)=>A[j]===q.a).length,sc=Math.round(ok/it.qs.length*10);ST.prog[ngKey(id)]=Math.max(ST.prog[ngKey(id)]||0,sc);ST.xp+=5*ok;LS.s("st",ST);ngSave();
  logAct("Nghe",`Tuần ${NG.weeks[ngW].w} · ${PNAME[it.part].split(" · ")[0]}`,it.title,`${ok}/${it.qs.length}`);toast(`Em đúng ${ok}/${it.qs.length} câu`);try{hwCheck()}catch(e){}ngItem();return}
 if(e.target.closest("#ngHint")){ngHint[id]=!ngHint[id];ngItem();return}
 if(e.target.closest("#ngKchk")){const kd=ngKW[id]=ngKW[id]||{};kd.chk=1;const ks=ngKeys(it),ok=ks.filter((k,j)=>ngGood(kd[j],k)).length;ST.prog[ngKKey(id)]=Math.max(ST.prog[ngKKey(id)]||0,Math.round(ok/ks.length*10));ST.xp+=2*ok;LS.s("st",ST);ngSave();logAct("Nghe điền từ",`Tuần ${NG.weeks[ngW].w}`,it.title,`${ok}/${ks.length}`);toast(`Em điền đúng ${ok}/${ks.length} từ`);ngItem();return}
 if(e.target.closest("#ngKre")){ngKW[id]={};ngSave();ngItem();return}
 if(e.target.closest("#ngViB")){ngVi[id]=!ngVi[id];ngItem();return}
 if(e.target.closest("#ngNext")){ngI++;ngItem();scrollTo(0,0);return}
},true);
document.addEventListener("input",e=>{const i=e.target.closest("[data-ngk]");if(i&&NG){const id=NG.weeks[ngW].items[ngI].id;ngKW[id]=ngKW[id]||{};ngKW[id][+i.dataset.ngk]=i.value;ngSave()}});
document.addEventListener("keydown",e=>{const i=e.target.closest("[data-ngk]");if(i&&e.key==="Enter"){e.preventDefault();const n=document.querySelector(`[data-ngk="${+i.dataset.ngk+1}"]`);if(n)n.focus()}});
/* gắn vào điều hướng, giao bài, trang chủ */
const _show2=show;show=function(id){if(id!=="ngi")ngAu.pause();_show2(id);if(id==="ngw"&&NG)ngWeek();if(id==="ng"&&NG)ngList()};
const _itemKeys=itemKeys;itemKeys=function(it){if(it.t==="listen"){const w=NG&&NG.weeks.find(x=>"w"+x.w===it.id);return w?w.items.filter(x=>it.part==="all"||String(x.part)===String(it.part)).map(x=>ngKey(x.id)):[]}return _itemKeys(it)};
const _itemLabel=itemLabel;itemLabel=function(it){if(it.t==="listen"){const w=NG&&NG.weeks.find(x=>"w"+x.w===it.id);return w?`🎧 Nghe tuần ${w.w} · ${w.title}${it.part!=="all"?" · Part "+it.part:""}`:"🎧 Nghe"}return _itemLabel(it)};
const _hwOpen=hwOpen;hwOpen=async function(v){const [id,j]=v.split("|"),a=(LS.g("hw",[])||[]).find(x=>x.id===id);const it=a&&a.items[+j];if(it&&it.t==="listen"){await ngLoad();const i=NG.weeks.findIndex(x=>"w"+x.w===it.id);if(i>=0){ngW=i;ngWeek();show("ngw")}return}return _hwOpen(v)};
ngA=LS.g("ngA",{})||{};ngKW=LS.g("ngKW",{})||{};
ngLoad().then(()=>{try{renderHW()}catch(e){}const el=$("#ngHome");if(el){const w=NG.weeks[ngWeekNow()-1]||NG.weeks[0],c=ngWDone(w);el.innerHTML=`<div class="card ngwk now" data-open="nghe" style="cursor:pointer"><div class="n">🎧</div><div style="flex:1"><b>Lộ trình nghe · Tuần ${w.w}</b><div class="mlbl" style="text-align:left">${esc(w.title)}${w.items.length?` · ${c.d}/${c.n} bài`:""}</div></div><b style="color:var(--pk)">›</b></div>`}});
