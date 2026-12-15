"use strict";
const $=s=>document.querySelector(s),esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
let ROSTER=[],API="",PASS="",ROWS=[],ACTS=[],TOPICS=[],DEMO=false,S=[],selSid="";
const DAY=864e5,dk=d=>{d=new Date(d);return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate()};
const when=s=>{const d=new Date(s);return isNaN(d)?"":`${d.getDate()}/${d.getMonth()+1} ${String(d.getHours()).padStart(2,"0")}:${String(d.getMinutes()).padStart(2,"0")}`};
const ago=t=>{if(!t)return"–";const h=(Date.now()-t)/36e5;return h<1?"vừa xong":h<24?Math.floor(h)+" giờ trước":Math.floor(h/24)+" ngày trước"};
const num=s=>{const m=String(s).match(/[\d.]+/);return m?+m[0]:NaN};
const cls=v=>v>=7?"s-ok":v>=5?"s-mid":"s-bad";
(async()=>{try{const d=await (await fetch("data.json?v=7")).json();API=(d.api||"").trim();ROSTER=d.roster||[];TOPICS=d.topics.map(t=>({name:t.name,emo:t.emo,p2:t.tasks.filter(x=>x.k==="p2").map(x=>x.q),p3:t.tasks.filter(x=>x.k==="p3").map(x=>x.q)}))}catch(e){}
 const q=new URLSearchParams(location.search);if(q.get("api"))API=q.get("api");
 if(q.get("demo")){DEMO=true;makeDemo();$("#login").hidden=true;$("#dash").hidden=false;$("#demoNote").hidden=false;render();return}
 try{PASS=localStorage.getItem("spk_gvpass")||""}catch(e){}$("#pw").value=PASS;
 if(!API){$("#msg").innerHTML="Chưa kết nối máy chủ (Apps Script) nên chưa có dữ liệu thật. Cô bấm <b>Xem thử với dữ liệu mẫu</b> để xem bảng trước.";$("#go").disabled=true;return}
 if(PASS)load()})();
$("#go").onclick=()=>{PASS=$("#pw").value.trim();try{localStorage.setItem("spk_gvpass",PASS)}catch(e){}load()};
$("#reload").onclick=()=>DEMO?render():load();$("#range").onchange=render;$("#mxMode").onchange=render;
async function load(){$("#msg").textContent="Đang tải…";try{const r=await (await fetch(API+"?action=list&pass="+encodeURIComponent(PASS))).json();if(r.error){$("#msg").textContent=r.error;return}ROWS=r.rows||[];ACTS=r.acts||[];$("#login").hidden=true;$("#dash").hidden=false;render()}catch(e){$("#msg").textContent="Không tải được: "+e}}
document.querySelectorAll(".tabs button").forEach(b=>b.onclick=()=>{document.querySelectorAll(".tabs button").forEach(x=>x.classList.toggle("on",x===b));document.querySelectorAll("[data-p]").forEach(p=>p.hidden=p.dataset.p!==b.dataset.tab)});
/* per-student model */
const fold=x=>String(x||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/gi,"d").toLowerCase().trim();
const rosterOf=nm=>{const f=fold(nm);if(!f)return null;return ROSTER.find(r=>{const g=fold(r);return f===g||f.split(/\s+/).pop()===g})||null};
function model(){const by={},alias={};
 [...ACTS.map(a=>[a[1],a[2]]),...ROWS.map(r=>[r[1],r[2]])].forEach(([sid,nm])=>{const r=rosterOf(nm);if(r&&sid)alias[sid]="R:"+r});
 const get=(sid,nm)=>{const r=rosterOf(nm);const k=r?"R:"+r:(alias[sid]||sid||nm||"?");return by[k]=by[k]||{sid:k,name:r||"",ev:[],subs:[]}};
 ROSTER.forEach(r=>get("",r));
 ACTS.forEach(a=>{const s=get(a[1],a[2]);if(a[2])s.name=s.name||a[2];s.ev.push({t:+new Date(a[0]),type:a[3],topic:a[4],item:a[5],score:a[6]})});
 ROWS.forEach(r=>{const s=get(r[1],r[2]);if(r[2])s.name=s.name||r[2];s.subs.push(r);const ty=r[4]==="p3"?"Part 3":r[4]==="p1"?"Part 1":"Part 2";if(!s.ev.some(e=>Math.abs(e.t-new Date(r[0]))<3e5&&e.type===ty))s.ev.push({t:+new Date(r[0]),type:ty,topic:String(r[3]).replace("THI THỬ · ",""),item:r[5],score:r[7]+"/10"})});
 return Object.values(by).map(s=>{s.ev.sort((a,b)=>b.t-a.t);s.last=s.ev[0]?s.ev[0].t:0;const n=s.ev.find(e=>e.type==="Đổi tên"&&e.item);if(n&&!s.sid.startsWith("R:"))s.name=n.item;return s}).sort((a,b)=>(a.name||"~").localeCompare(b.name||"~","vi"))}
function stats(s,days){const since=Date.now()-days*DAY,E=s.ev.filter(e=>e.t>=since),d7=new Set(s.ev.filter(e=>e.t>=Date.now()-7*DAY).map(e=>dk(e.t))).size;
 const pr=E.filter(e=>e.type==="Phát âm").map(e=>num(e.score)).filter(x=>!isNaN(x)),an=E.filter(e=>/^Part/.test(e.type)).map(e=>num(e.score)).filter(x=>!isNaN(x));
 const real=s.ev.filter(e=>e.type!=="Mở app"&&e.type!=="Đổi tên");
 return{E,d7,views:E.filter(e=>/^Xem|Nghe bài mẫu/.test(e.type)).length,opens:E.filter(e=>e.type==="Mở app").length,
  pron:pr.length,prAvg:pr.length?Math.round(pr.reduce((a,b)=>a+b,0)/pr.length):null,ans:an.length,anAvg:an.length?an.reduce((a,b)=>a+b,0)/an.length:null,
  voc:E.filter(e=>e.type==="Từ vựng").length,snd:E.filter(e=>e.type==="Âm khó").length,mock:E.filter(e=>e.type==="Thi thử").length,
  topics:new Set(E.filter(e=>e.topic&&TOPICS.some(t=>t.name===e.topic)).map(e=>e.topic)).size,
  status:!real.length?["Chưa vào","s-no"]:(Date.now()-s.last)>3*DAY?["Bỏ bê","s-bad"]:d7>=4?["Đều đặn","s-ok"]:["Thỉnh thoảng","s-mid"]}}
let SORT={k:"name",d:1};
function render(){S=model();const days=+$("#range").value;S.forEach(s=>s.st=stats(s,days));
 $("#upd").textContent=(DEMO?"Dữ liệu mẫu · ":"")+"Cập nhật "+when(Date.now());
 $("#k1").textContent=S.length;$("#k2").textContent=S.filter(s=>s.st.d7>0).length;$("#k3").textContent=S.filter(s=>/Bỏ bê|Chưa vào/.test(s.st.status[0])).length;
 $("#k4").textContent=S.reduce((a,s)=>a+s.st.E.length,0);const allA=S.filter(s=>s.st.anAvg!=null);$("#k5").textContent=allA.length?(allA.reduce((a,s)=>a+s.st.anAvg,0)/allA.length).toFixed(1):"–";$("#k6").textContent=ROWS.filter(r=>!r[16]).length;
 ov();mx();hm(days);svList();subsFilter();subs()}
const OVC=[["name","Học viên"],["status","Tình trạng"],["last","Lần học cuối"],["d7","Ngày học /7"],["opens","Mở app"],["views","Lượt xem bài"],["topics","Chủ đề đã học"],["pron","Câu phát âm"],["prAvg","Phát âm TB"],["voc","Từ vựng đúng"],["snd","Âm khó"],["ans","Câu trả lời"],["anAvg","Điểm nói TB"],["mock","Thi thử"]];
function ov(){const val=(s,k)=>k==="name"?(s.name||"~"):k==="last"?s.last:k==="status"?["Chưa vào","Bỏ bê","Thỉnh thoảng","Đều đặn"].indexOf(s.st.status[0]):s.st[k]==null?-1:s.st[k];
 const L=[...S].sort((a,b)=>{const x=val(a,SORT.k),y=val(b,SORT.k);return (typeof x==="string"?x.localeCompare(y,"vi"):x-y)*SORT.d});
 $("#tOv").innerHTML=`<thead><tr>${OVC.map(([k,l])=>`<th class="${k==="name"?"nm":""}" data-sort="${k}">${l}${SORT.k===k?(SORT.d>0?" ▲":" ▼"):""}</th>`).join("")}</tr></thead><tbody>`+L.map(s=>{const t=s.st;return `<tr><td class="nm"><a href="#" data-sv="${esc(s.sid)}" style="color:inherit">${esc(s.name||"(chưa ghi tên)")}</a></td><td><span class="st ${t.status[1]}">${t.status[0]}</span></td><td>${s.last?when(s.last)+` <span class="mut">· ${ago(s.last)}</span>`:"–"}</td><td>${t.d7}</td><td>${t.opens}</td><td>${t.views}</td><td>${t.topics}/20</td><td>${t.pron}</td><td>${t.prAvg==null?"–":`<span class="st ${cls(t.prAvg/10)}">${t.prAvg}%</span>`}</td><td>${t.voc}</td><td>${t.snd}</td><td>${t.ans}</td><td>${t.anAvg==null?"–":`<span class="st ${cls(t.anAvg)}">${t.anAvg.toFixed(1)}</span>`}</td><td>${t.mock}</td></tr>`}).join("")+`</tbody>`}
document.addEventListener("click",e=>{const h=e.target.closest("[data-sort]");if(h){const k=h.dataset.sort;SORT={k,d:SORT.k===k?-SORT.d:(k==="name"?1:-1)};ov()}
 const v=e.target.closest("[data-sv]");if(v){e.preventDefault();selSid=v.dataset.sv;document.querySelector('[data-tab="sv"]').click();svList()}});
function mx(){const ans=$("#mxMode").value==="ans";
 $("#tMx").innerHTML=`<thead><tr><th class="nm">Học viên</th>${TOPICS.map((t,i)=>`<th class="rot" title="${esc(t.name)}">${t.emo} ${i+1}. ${esc(t.name)}</th>`).join("")}<th class="rot">👋 Part 1</th><th class="rot">👄 Âm khó</th><th class="rot">🎓 Thi thử</th></tr></thead><tbody>`+S.map(s=>{
  const cells=TOPICS.map(t=>{const E=s.ev.filter(e=>e.topic===t.name),A=E.filter(e=>/^Part/.test(e.type)),sc=A.map(e=>num(e.score)).filter(isFinite),best=sc.length?Math.max(...sc):null;
   const qs=new Set(A.map(e=>String(e.item).split(" → ")[0]));const done=t.p2.every(q=>qs.has(q))&&(!t.p3.length||t.p3.some(q=>qs.has(q)));
   let c=0,txt="";if(E.length)c=1;if(E.some(e=>e.type==="Phát âm"||e.type==="Từ vựng"))c=2;if(A.length){c=3;txt=best==null?"✓":best}if(done)c=4;if(ans&&!A.length){c=0;txt=""}
   const tip=`${t.name}: ${E.filter(e=>/^Xem|Nghe/.test(e.type)).length} lượt xem · ${E.filter(e=>e.type==="Phát âm").length} câu phát âm · ${E.filter(e=>e.type==="Từ vựng").length} từ · ${A.length} câu trả lời`;
   return `<td><div class="cell c${c}" title="${esc(tip)}">${c===1?"👁":c===2?"🗣":txt}</div></td>`}).join("");
  const p1=s.ev.filter(e=>e.type==="Part 1").map(e=>num(e.score)).filter(isFinite),p1v=s.ev.some(e=>e.type==="Xem Part 1"),snd=new Set(s.ev.filter(e=>e.type==="Âm khó").map(e=>e.topic)).size,mk=s.ev.filter(e=>e.type==="Thi thử");
  return `<tr><td class="nm">${esc(s.name||"(chưa ghi tên)")}</td>${cells}<td><div class="cell ${p1.length?"c3":p1v?"c1":"c0"}">${p1.length?Math.max(...p1):p1v?"👁":""}</div></td><td><div class="cell ${snd>=6?"c4":snd?"c2":"c0"}">${snd?snd+"/6":""}</div></td><td><div class="cell ${mk.length?"c3":"c0"}">${mk.length?num(mk[0].score):""}</div></td></tr>`}).join("")+`</tbody>`}
function hm(days){const D=[];for(let i=days-1;i>=0;i--)D.push(new Date(Date.now()-i*DAY));const col=n=>!n?"#F4EEF1":n<=5?"#FFD1E1":n<=15?"#F07BA8":"#C41F63";
 $("#tHm").innerHTML=`<thead><tr><th class="nm">Học viên</th>${D.map(d=>`<th style="text-align:center">${["CN","T2","T3","T4","T5","T6","T7"][d.getDay()]}<br>${d.getDate()}/${d.getMonth()+1}</th>`).join("")}<th>Tổng</th></tr></thead><tbody>`+S.map(s=>{const by={};s.ev.forEach(e=>{const k=dk(e.t);by[k]=(by[k]||0)+1});let tot=0;
  return `<tr><td class="nm">${esc(s.name||"(chưa ghi tên)")}</td>${D.map(d=>{const n=by[dk(d)]||0;tot+=n;return `<td><div class="hm" style="background:${col(n)};color:${n>5?"#fff":"#8a5a6e"}" title="${n} lượt">${n||""}</div></td>`}).join("")}<td><b>${tot}</b></td></tr>`}).join("")+`</tbody>`}
function svList(){$("#svList").innerHTML=S.map(s=>`<div class="li ${s.sid===selSid?"on":""}" data-sv="${esc(s.sid)}"><span><b>${esc(s.name||"(chưa ghi tên)")}</b><br><small class="mut">${ago(s.last)}</small></span><span class="st ${s.st.status[1]}">${s.st.status[0]}</span></div>`).join("");if(selSid)sv()}
const ICO={"Mở app":"📱","Xem chủ đề":"👁","Xem từ vựng":"👁","Xem Part 1":"👁","Nghe bài mẫu":"🔊","Phát âm":"🗣","Từ vựng":"📚","Âm khó":"👄","Part 1":"👋","Part 2":"💬","Part 3":"🎤","Thi thử":"🎓","Bắt đầu thi thử":"🎓","Đổi tên":"✏️"};
function sv(){const s=S.find(x=>x.sid===selSid);if(!s)return;const t=s.st;
 $("#svBody").innerHTML=`<div class="row" style="justify-content:space-between"><div><h2 style="margin:0">${esc(s.name||"(chưa ghi tên)")}</h2><span class="mut">Lần học cuối: ${s.last?when(s.last)+" · "+ago(s.last):"chưa học"}</span></div><span class="st ${t.status[1]}" style="font-size:.9rem">${t.status[0]}</span></div>
 <div class="kpi" style="grid-template-columns:repeat(4,1fr);margin-top:12px"><div><b>${t.d7}/7</b><span>Ngày học tuần này</span></div><div><b>${t.topics}/20</b><span>Chủ đề đã học</span></div><div><b>${t.prAvg==null?"–":t.prAvg+"%"}</b><span>Phát âm TB (${t.pron} câu)</span></div><div><b>${t.anAvg==null?"–":t.anAvg.toFixed(1)}</b><span>Điểm nói TB (${t.ans} câu)</span></div></div>
 <b>Nhật ký hoạt động</b><div class="tl">${s.ev.slice(0,300).map(e=>`<div><span class="mut">${when(e.t)}</span><span>${ICO[e.type]||"•"} ${esc(e.type)}</span><span>${esc(e.topic)}${e.item?" · "+esc(String(e.item).slice(0,120)):""}</span><b style="text-align:right">${esc(e.score)}</b></div>`).join("")||`<p class="mut">Chưa có hoạt động.</p>`}</div>`}
function subsFilter(){const v=$("#fs").value;$("#fs").innerHTML=`<option value="">Tất cả học viên</option>`+S.filter(s=>s.subs.length).map(s=>`<option value="${esc(s.sid)}">${esc(s.name||"(chưa ghi tên)")} (${s.subs.length})</option>`).join("");$("#fs").value=v}
$("#fs").onchange=subs;$("#fn").onchange=subs;
function subs(){const f=$("#fs").value,nc=$("#fn").checked;const L=ROWS.filter(r=>(!f||r[1]===f||r[2]===f)&&(!nc||!r[16])).slice(0,100);
 $("#subs").innerHTML=L.map(r=>{let j={};try{j=JSON.parse(r[14]||"{}")}catch(e){}
  return `<div class="sub"><div class="h"><div><b>${esc(r[2]||"(chưa ghi tên)")}</b> <span class="tag">${esc(r[4]==="p3"?"Part 3":r[4]==="p1"?"Part 1":"Part 2")}</span><span class="tag">${esc(r[3])}</span><span class="mut">${when(r[0])}</span></div><div class="st ${cls(+r[7])}" style="font-size:1rem">${esc(r[7])}/10</div></div>
  <div style="margin-top:4px"><b>${esc(r[5])}</b></div><div class="bars" style="margin-top:4px"><span>Lưu loát ${esc(r[8])}</span><span>Bố cục ${esc(r[9])}</span><span>Từ vựng ${esc(r[10])}</span><span>Ngữ pháp ${esc(r[11])}</span><span>Phát âm ${esc(r[12])}</span></div>
  ${/^https:\/\//.test(r[15])?`<div style="margin-top:6px"><a href="${esc(r[15])}" target="_blank" rel="noopener">🎧 Nghe file ghi âm</a></div>`:""}<div class="tx">${esc(r[6])}</div>
  <details style="margin-top:6px"><summary>🤖 Nhận xét AI</summary><p>${esc(r[13])}</p>${(j.pronunciation||[]).map(p=>`<div class="fix">🗣 <b>${esc(p.word)}</b> – ${esc(p.issue_vi)}</div>`).join("")}${(j.corrections||[]).map(c=>`<div class="fix"><s>${esc(c.wrong)}</s> → <ins>${esc(c.right)}</ins> · ${esc(c.why_vi)}</div>`).join("")}${j.improved?`<div class="tx"><b>Bản nâng cấp:</b> ${esc(j.improved)}</div>`:""}</details>
  <textarea data-c="${esc(r[17])}" placeholder="Nhận xét của cô (học viên xem trong tab Lịch sử)…">${esc(r[16])}</textarea><div class="row" style="justify-content:flex-end;margin-top:4px"><span class="mut" data-m="${esc(r[17])}"></span><button class="btn" data-save="${esc(r[17])}">Lưu nhận xét</button></div></div>`}).join("")||`<p class="mut">Chưa có bài nói nào được AI chấm.</p>`}
document.addEventListener("click",async e=>{const b=e.target.closest("[data-save]");if(!b)return;const id=b.dataset.save,c=document.querySelector(`[data-c="${id}"]`).value.trim(),m=document.querySelector(`[data-m="${id}"]`);
 if(DEMO){m.textContent="✓ (dữ liệu mẫu – không lưu)";return}b.disabled=true;m.textContent="Đang lưu…";
 try{const r=await (await fetch(API,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify({action:"comment",pass:PASS,id,comment:c})})).json();m.textContent=r.ok?"✓ Đã lưu":"Lỗi: "+(r.error||"");const row=ROWS.find(x=>String(x[17])===id);if(row&&r.ok)row[16]=c}catch(x){m.textContent="Lỗi kết nối"}b.disabled=false});
$("#csv").onclick=()=>{const H=OVC.map(c=>c[1]);
 const L=S.map(s=>{const t=s.st;return [s.name||"(chưa ghi tên)",t.status[0],s.last?when(s.last):"",t.d7,t.opens,t.views,t.topics,t.pron,t.prAvg==null?"":t.prAvg,t.voc,t.snd,t.ans,t.anAvg==null?"":t.anAvg.toFixed(1),t.mock]});
 const csv="﻿"+[H,...L].map(r=>r.map(x=>`"${String(x).replace(/"/g,'""')}"`).join(",")).join("\n");const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([csv],{type:"text/csv"}));a.download="theo-doi-speak-b1-"+dk(Date.now())+".csv";a.click()};
/* demo data */
function makeDemo(){const N=[["Phúc",.9],["Trang",.6],["Nhân",.2]];const now=Date.now();let id=0;
 N.forEach(([nm,p],k)=>{const sid="demo"+k;ACTS.push([new Date(now-(p?21:20)*DAY).toISOString(),sid,nm,"Mở app","","",""]);if(!p)return;
  for(let d=20;d>=0;d--){if(Math.random()>p)continue;let t=now-d*DAY-Math.random()*8*36e5;const push=(ty,tp,it,sc)=>{t+=6e4*(1+Math.random()*3);ACTS.push([new Date(Math.min(t,now)).toISOString(),sid,nm,ty,tp,it,sc])};
   push("Mở app","","","");const tp=TOPICS[Math.min(TOPICS.length-1,Math.floor((20-d)*p*.8+Math.random()*2))];push("Xem chủ đề",tp.name,"","");
   for(let i=0;i<3+Math.floor(Math.random()*6);i++)push("Phát âm",tp.name,"sentence "+i,Math.round(55+p*35+Math.random()*10)+"%");
   if(Math.random()<.7){push("Xem từ vựng",tp.name,"","");for(let i=0;i<4;i++)push("Từ vựng",tp.name,"word","✓")}
   tp.p2.forEach(q=>{if(Math.random()<p){const sc=Math.max(3,Math.min(10,Math.round(4+p*5+Math.random()*2)));push("Part 2",tp.name,q+" → ...",sc+"/10 (AI)");if(Math.random()<.6)ROWS.push([new Date(Math.min(t,now)).toISOString(),sid,nm,tp.name,"p2",q,"My answer is about "+tp.name.toLowerCase()+" because it is important to me. For example, last weekend I went out with my family.",sc,1,2,1,1,1,"Em trả lời đủ ý, cần thêm ví dụ cụ thể và nói rõ âm cuối.",JSON.stringify({corrections:[{wrong:"I go",right:"I went",why_vi:"Có mốc quá khứ → chia quá khứ"}],pronunciation:[{word:"weekend",issue_vi:"Âm /d/ cuối chưa rõ"}],improved:"..."}),"",Math.random()<.5?"Em làm tốt, nhớ thêm ví dụ nhé!":"","d"+(id++)])}});
   if(tp.p3.length&&Math.random()<p*.5)push("Part 3",tp.name,tp.p3[0]+" → ...",Math.round(4+p*5)+"/10 (AI)");
   if(Math.random()<.3)push("Âm khó",["Âm cuối -s / -es","Âm cuối -ed","/θ/ – /ð/ (th)"][Math.floor(Math.random()*3)],"cặp từ",Math.round(50+p*40)+"%");
   if(d===3&&p>.5)push("Thi thử","3 phần","Part 1 6.0, Part 2 7.0, Part 3 6.0",(6+p).toFixed(1)+"/10")}});
 ACTS.sort((a,b)=>new Date(b[0])-new Date(a[0]));ROWS.sort((a,b)=>new Date(b[0])-new Date(a[0]))}
