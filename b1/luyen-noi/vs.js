"use strict";
/* ================= Speak B1 · VSTEP + Bài cô giao + Mức dự đoán ================= */
const VS=()=>D.vstep||[];
const vsTopic=s=>({id:s.id,name:"Đề VSTEP "+s.n,emo:"🎯",vocab:[],extra:[]});
function vsTasks(s){const L=[];
 s.p1.forEach((g,j)=>g.qs.forEach((x,i)=>L.push({part:"p1",k:"v1",id:`${s.id}-p1-${j}-${i}`,q:x.q,m:x.m,kw:[],grp:g.topic})));
 L.push({part:"sol",k:"sol",id:`${s.id}-sol`,q:s.sol.sit+" Which option do you think is the best? Why?",sit:s.sol.sit,opts:s.sol.opts,kw:s.sol.kw,m:s.sol.m});
 L.push({part:"p3",k:"p3",id:`${s.id}-p3`,q:s.p3.topic,pts:s.p3.ideas,fu:s.p3.fu,m:s.p3.m});
 s.p3.fu.forEach((q,i)=>L.push({part:"fu",k:"v1",id:`${s.id}-fu-${i}`,q,m:[],kw:[]}));return L}
const vsKey=(s,t)=>`${s.id}-a-${t.id}`;
const vsDone=s=>{const L=vsTasks(s).filter(t=>t.part!=="fu");return{d:L.filter(t=>ST.prog[vsKey(s,t)]).length,n:L.length}};
let vsCur=null;

/* ---------- màn hình danh sách đề + 1 đề ---------- */
function renderVsList(){$("#vsItems").innerHTML=`<div class="tipc">Đề luyện theo đúng định dạng <b>VSTEP bậc 3 (B1)</b> mà UEH dùng: Part 1 trả lời câu hỏi 2 chủ đề · Part 2 chọn giải pháp cho tình huống · Part 3 phát triển chủ đề + câu hỏi phụ.</div>`+
 VS().map((s,i)=>{const c=vsDone(s),mk=ST.prog["mock-"+s.id];return `<div class="tcard" data-vs="${i}"><div class="ic" style="background:#FFF1D6">🎯</div><div style="flex:1"><b>Đề ${s.n} · ${esc(s.p1.map(g=>g.topic).join(" & "))}</b><span>Part 3: ${esc(s.p3.topic)}</span><div class="pbar"><i style="width:${c.d/c.n*100}%"></i></div></div><span style="font-weight:800;color:var(--pk);text-align:right">${c.d}/${c.n}${mk!=null?`<br><small style="color:var(--ok)">🎓 ${mk}/10</small>`:""}</span></div>`}).join("")+
 `<p class="mlbl" style="text-align:left;margin-top:10px">Nguồn định dạng: đề mẫu VSTEP bậc 3 (ĐHNN – ĐHQGHN), hướng dẫn thi VSTEP. Câu hỏi do cô soạn theo các chủ đề hay ra.</p>`}
function renderVset(){const s=vsCur;if(!s)return;const L=vsTasks(s),tp=vsTopic(s);$("#vsTitle").textContent=`🎯 Đề VSTEP ${s.n}`;
 const row=t=>{const sc=ST.prog[vsKey(s,t)];return `<div class="li" data-vt="${esc(t.id)}"><span style="flex:1">${esc(t.k==="sol"?t.sit:t.q)}</span><b style="color:${sc!=null?"var(--ok)":"var(--mut)"}">${sc!=null?"✓ "+sc+"/10":"›"}</b></div>`};
 $("#vsBody").innerHTML=`<div class="card"><b>Part 1 · Tương tác xã hội</b> <small class="mlbl">(trả lời 2–3 câu mỗi câu hỏi)</small>${s.p1.map((g,j)=>`<div class="mlbl" style="text-align:left;margin:.5rem 0 .2rem"><b>${esc(g.topic)}</b></div>`+L.filter(t=>t.id.startsWith(`${s.id}-p1-${j}-`)).map(row).join("")).join("")}</div>
 <div class="card"><b>Part 2 · Thảo luận giải pháp</b>${row(L.find(t=>t.k==="sol"))}<ol class="ql" style="margin-top:6px">${s.sol.opts.map(o=>`<li>${esc(o)}</li>`).join("")}</ol></div>
 <div class="card"><b>Part 3 · Phát triển chủ đề</b>${row(L.find(t=>t.part==="p3"))}<div class="chips" style="margin:6px 0">${s.p3.ideas.map(x=>`<span>${esc(x)}</span>`).join("")}<span>+ ý của em</span></div><div class="mlbl" style="text-align:left;margin:.4rem 0 .2rem"><b>Câu hỏi phụ của giám khảo</b></div>${L.filter(t=>t.part==="fu").map(row).join("")}</div>
 <div class="card"><button class="btn" id="vsMock" style="width:100%">🎓 Thi thử cả đề này (~12 phút, như thật)</button>${ST.prog["mock-"+s.id]!=null?`<p class="mlbl">Lần thi thử gần nhất: <b>${ST.prog["mock-"+s.id]}/10</b></p>`:""}</div>`;
 $("#vsMock").onclick=()=>vsMock(s)}
document.addEventListener("click",e=>{
 const a=e.target.closest("[data-vs]");if(a){vsCur=VS()[+a.dataset.vs];logAct("Xem đề VSTEP","Đề VSTEP "+vsCur.n,"",null);renderVset();show("vset");return}
 const b=e.target.closest("[data-vt]");if(b&&vsCur){const t=vsTasks(vsCur).find(x=>x.id===b.dataset.vt);if(t)openAns(t,vsTopic(vsCur),"vset");return}
 const o=e.target.closest('[data-open="vstep"]');if(o){renderVsList();show("vs");return}
 const h=e.target.closest("[data-hw]");if(h){hwOpen(h.dataset.hw);return}
 const r=e.target.closest("[data-rec]");if(r){recGo(r.dataset.rec);return}
},true);

/* ---------- thi thử 1 đề VSTEP ---------- */
function vsMock(s){const L=vsTasks(s),tp=vsTopic(s);logAct("Bắt đầu thi thử","Đề VSTEP "+s.n,"",null);
 MK={running:true,i:0,res:[],vset:s,stages:[
  ...L.filter(t=>t.part==="p1").map((t,i)=>({k:"v1",part:1,q:t.q,task:t,topic:tp,max:35,label:`Part 1 · ${t.grp} · Câu ${i%3+1}/3`})),
  {k:"sol",part:2,q:L.find(t=>t.k==="sol").q,task:L.find(t=>t.k==="sol"),topic:tp,max:150,prep:60,label:"Part 2 · Giải pháp"},
  {k:"p3",part:3,q:s.p3.topic,task:L.find(t=>t.part==="p3"),topic:tp,max:180,prep:60,label:"Part 3 · Phát triển chủ đề"},
  ...L.filter(t=>t.part==="fu").map((t,i)=>({k:"v1",part:3,q:t.q,task:t,topic:tp,max:35,label:`Part 3 · Câu hỏi phụ ${i+1}/3`}))]};
 show("mock");mockStage()}
const _mockEnd=mockEnd;
mockEnd=async function(){const s=MK&&MK.vset;await _mockEnd();if(s){const h=(LS.g("hist",[])||[])[0];const sc=h?parseFloat(String(h.score)):NaN;if(!isNaN(sc)){ST.prog["mock-"+s.id]=Math.max(ST.prog["mock-"+s.id]||0,sc);if(h)h.topic="Đề VSTEP "+s.n;LS.s("st",ST);const H=LS.g("hist",[]);if(H[0]){H[0].topic="Đề VSTEP "+s.n;LS.s("hist",H)}}hwCheck()}recordMock()};

/* ---------- ghi điểm từng tiêu chí → mức dự đoán ---------- */
const CR=[["fluency","Độ dài & trôi chảy"],["structure","Bố cục"],["vocabulary","Từ vựng"],["grammar","Ngữ pháp"],["pronunciation","Phát âm"]];
function pushScores(g,k){if(!g||!g.scores)return;const o={t:Date.now(),k};CR.forEach(([c])=>o[c]=Number(g.scores[c])||0);o.tot=CR.reduce((a,[c])=>a+o[c],0);ST.ch=(ST.ch||[]).concat([o]).slice(-30);LS.s("st",ST)}
const _showResult=showResult;
showResult=function(g,t,topic,tx){_showResult(g,t,topic,tx);pushScores(g,t.k);hwCheck();try{levelInResult()}catch(e){}};
function recordMock(){}
function level(){const H=(ST.ch||[]).slice(-12);if(H.length<3)return null;const avg=c=>H.reduce((a,o)=>a+o[c],0)/H.length,tot=H.reduce((a,o)=>a+o.tot,0)/H.length;
 const cr=CR.map(([c,l])=>({c,l,v:avg(c)})),weak=cr.slice().sort((a,b)=>a.v-b.v)[0];
 const band=tot>=7.5?["Vững B1 – có thể hướng tới B2","var(--ok)"]:tot>=5?["Có khả năng đạt B1","var(--mid)"]:["Chưa chắc đạt B1 – cần luyện thêm","var(--bad)"];return{tot,cr,weak,band,n:H.length}}
const REC={fluency:["Nói dài và liền mạch hơn","Làm 1 bài Part 3: mỗi ý thêm lý do + ví dụ, nói đủ 3 phút.","p3"],structure:["Trả lời đúng bố cục","Luyện Part 2 VSTEP: chọn – lý do – bác 2 phương án kia.","sol"],vocabulary:["Dùng thêm từ theo chủ đề","Ôn từ vựng 1 chủ đề rồi cố dùng 3 từ mới khi nói.","voc"],grammar:["Bớt lỗi ngữ pháp","Đọc to câu mẫu đúng ngữ pháp, rồi đọc lại bài đã sửa của em.","gram"],pronunciation:["Phát âm rõ hơn","Luyện 👄 Âm khó: âm cuối -s, -ed, -t và các cặp âm dễ nhầm.","sounds"]};
function recGo(k){const S=VS();const s=S[Math.floor(Math.random()*S.length)];
 if(k==="p3"||k==="sol"){const t=vsTasks(s).find(x=>x.k===k||x.part===k);vsCur=s;openAns(t,vsTopic(s),"vset");return}
 if(k==="voc"){ti=Math.floor(Math.random()*T.length);vi=0;renderVoc();show("voc");return}
 if(k==="sounds"){renderSounds();show("sounds");return}
 if(k==="gram"){const t=vsTasks(s).find(x=>x.k==="sol");const L=[...t.m,...vsTasks(s).find(x=>x.part==="p3").m.slice(0,2)];openPron(L.map((x,j)=>({s:x,v:"",key:`${s.id}-g-${j}`,topic:"Đề VSTEP "+s.n})),"✍️ Đọc câu mẫu đúng ngữ pháp","home");return}}
function levelCard(L,compact){const w=REC[L.weak.c];return `<div class="card lvc"><div class="row" style="display:flex;justify-content:space-between;align-items:center"><b>🎯 Mức ước lượng của em</b><small class="mlbl">từ ${L.n} bài gần nhất</small></div>
 <div style="display:flex;gap:12px;align-items:center;margin:.5rem 0"><div class="lvn" style="color:${L.band[1]}">${L.tot.toFixed(1)}<small>/10</small></div><div><b style="color:${L.band[1]}">${L.band[0]}</b><div class="mlbl" style="text-align:left">Điểm luyện tập /10 · càng nhiều bài càng chính xác</div></div></div>
 ${compact?"":`<div class="lvbars">${L.cr.map(x=>`<div><span>${x.l}</span><div class="pbar"><i style="width:${x.v/2*100}%;background:${x===L.weak?"var(--bad)":"var(--ok)"}"></i></div><b>${x.v.toFixed(1)}/2</b></div>`).join("")}</div>`}
 <div class="tipc" style="margin-top:.5rem">💡 <b>Em cần cải thiện nhất: ${w[0]}.</b> ${w[1]}</div><div class="btnrow"><button class="btn" data-rec="${w[2]}">Luyện ngay ›</button></div>
 <p class="mlbl" style="text-align:left;margin:.3rem 0 0">Chỉ là ước lượng từ bài luyện trong app, không phải điểm thi thật.</p></div>`}
function renderLevel(){const el=$("#lvBox");if(!el)return;const L=level();el.innerHTML=L?levelCard(L):`<div class="card lvc"><b>🎯 Mức ước lượng của em</b><p class="mlbl" style="text-align:left;margin:.3rem 0 0">Làm thêm ${3-((ST.ch||[]).length)} bài trả lời câu hỏi để app ước lượng mức B1 và chỉ ra điểm em cần cải thiện nhất.</p></div>`}
function levelInResult(){const L=level();if(!L)return;const box=$("#anRes");if(!box||box.querySelector(".lvc"))return;const d=document.createElement("div");d.innerHTML=levelCard(L,true);box.appendChild(d.firstElementChild)}

/* ---------- BÀI CÔ GIAO ---------- */
const fold2=x=>String(x||"").normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/đ/gi,"d").toLowerCase().trim();
function itemKeys(it){
 if(it.t==="topic"){const t=T.find(x=>x.id===it.id);if(!t)return[];return t.tasks.filter(x=>it.part==="all"||x.k===it.part).map(x=>`${t.id}-a-${x.id}`)}
 if(it.t==="vs"){const s=VS().find(x=>x.id===it.id);if(!s)return[];if(it.part==="mock")return["mock-"+s.id];return vsTasks(s).filter(x=>x.part!=="fu"&&(it.part==="all"||x.part===it.part)).map(x=>vsKey(s,x))}
 if(it.t==="p1")return["p1"];return[]}
function itemLabel(it){const P={p2:"Part 2",p3:"Part 3",all:"cả chủ đề",p1:"Part 1",sol:"Part 2",mock:"thi thử cả đề"};
 if(it.t==="topic"){const t=T.find(x=>x.id===it.id);return t?`${t.emo} ${t.name} · ${P[it.part]||""}`:"?"}
 if(it.t==="vs"){const s=VS().find(x=>x.id===it.id);return s?`🎯 Đề VSTEP ${s.n} · ${it.part==="all"?"cả 3 phần":P[it.part]}`:"?"}
 if(it.t==="p1")return"👋 Giới thiệu bản thân (Part 1)";return"?"}
const mine=a=>!a.to||!a.to.length||a.to.some(n=>fold2(n)===fold2(name()));
function hwProg(a){const K=a.items.flatMap(itemKeys);return{d:K.filter(k=>ST.prog[k]!=null).length,n:K.length}}
async function hwLoad(){if(!API)return;try{const r=await (await fetch(API+"?action=assigned")).json();if(r&&r.list){LS.s("hw",r.list);renderHW()}}catch(e){}}
function dueTxt(d){if(!d)return"";const t=new Date(d+"T23:59:59"),h=(t-Date.now())/36e5;return h<0?`<b style="color:var(--bad)">Quá hạn ${new Date(d).toLocaleDateString("vi-VN")}</b>`:h<48?`<b style="color:var(--mid)">⏰ Hạn ${new Date(d).toLocaleDateString("vi-VN")}</b>`:`Hạn ${new Date(d).toLocaleDateString("vi-VN")}`}
function renderHW(){const el=$("#hwBox");if(!el)return;const L=(LS.g("hw",[])||[]).filter(mine);if(!L.length){el.innerHTML="";return}
 el.innerHTML=`<h2 style="margin-top:4px">📌 Bài cô giao</h2>`+L.map(a=>{const p=hwProg(a),ok=p.n&&p.d>=p.n;return `<div class="card hwc ${ok?"ok":""}"><div style="display:flex;justify-content:space-between;gap:8px"><b>${ok?"✅ ":""}${esc(a.title)}</b><small class="mlbl">${dueTxt(a.due)}</small></div>${a.note?`<p class="mlbl" style="text-align:left;margin:.2rem 0">💬 ${esc(a.note)}</p>`:""}
 <div class="pbar" style="margin:.4rem 0"><i style="width:${p.n?p.d/p.n*100:0}%"></i></div><small class="mlbl">${p.d}/${p.n} bài</small>${a.items.map((it,j)=>{const K=itemKeys(it),d=K.filter(k=>ST.prog[k]!=null).length;return `<div class="li" data-hw="${esc(a.id)}|${j}"><span style="flex:1">${esc(itemLabel(it))}</span><b style="color:${d>=K.length&&K.length?"var(--ok)":"var(--mut)"}">${d>=K.length&&K.length?"✓":d+"/"+K.length} ›</b></div>`}).join("")}</div>`}).join("")}
function hwOpen(v){const [id,j]=v.split("|"),a=(LS.g("hw",[])||[]).find(x=>x.id===id);if(!a)return;const it=a.items[+j];
 if(it.t==="topic"){const i=T.findIndex(x=>x.id===it.id);if(i<0)return;ti=i;listMode="ans";renderList();show("list");return}
 if(it.t==="vs"){vsCur=VS().find(x=>x.id===it.id);if(!vsCur)return;if(it.part==="mock"){renderVset();show("vset");return}renderVset();show("vset");return}
 if(it.t==="p1"){renderP1();show("p1")}}
function hwCheck(){const done=LS.g("hwdone",[])||[];(LS.g("hw",[])||[]).filter(mine).forEach(a=>{const p=hwProg(a);if(p.n&&p.d>=p.n&&!done.includes(a.id)){done.push(a.id);LS.s("hwdone",done);logAct("Hoàn thành bài cô giao",a.title,a.id,p.d+"/"+p.n);toast("🎉 Em đã hoàn thành bài cô giao: "+a.title)}})}

/* ---------- gắn vào app ---------- */
const _renderHome=renderHome;renderHome=function(){_renderHome();renderHW();renderLevel()};
const _show=show;show=function(id){_show(id);if(id==="vset")renderVset();if(id==="vs")renderVsList();if(id==="home"){renderHW();renderLevel()}};
setTimeout(function w(){if(!D){setTimeout(w,300);return}renderHW();renderLevel();hwLoad();setInterval(hwLoad,5*60000)},300);
