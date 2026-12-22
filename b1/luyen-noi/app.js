/* Bài mẫu cho người đi làm (mặc định) / học sinh – sinh viên */
var AD=(function(){try{return localStorage.getItem("b1sp_ad")!=="0"}catch(e){return true}})();
function applyAd(){if(!AD)return;(D.topics||[]).forEach(function(t){t.tasks.forEach(function(k){if(k.am){k.sm=k.m;k.m=k.am;if(k.avi)k.vi=k.avi}})});
 if(D.p1&&D.p1.am){D.p1.m=D.p1.am;D.p1.vi=D.p1.avi;if(D.p1.atpl)D.p1.tpl=D.p1.atpl}
 (D.vstep||[]).forEach(function(v){v.p1.forEach(function(p){p.qs.forEach(function(q){if(q.am)q.m=q.am})})})}
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("#adT");if(!b)return;try{localStorage.setItem("b1sp_ad",AD?"0":"1")}catch(x){}location.reload()});
function adLbl(){var b=document.getElementById("adT");if(b)b.textContent=AD?"👔 Bài mẫu: người đi làm":"🎓 Bài mẫu: học sinh – SV"}if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",adLbl);else adLbl();
/* Speak B1 · Ms. Ngọc Huyền */
"use strict";
const $=s=>document.querySelector(s),esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const LS={g(k,d){try{const v=localStorage.getItem("spk_"+k);return v==null?d:JSON.parse(v)}catch(e){return d}},s(k,v){try{localStorage.setItem("spk_"+k,JSON.stringify(v))}catch(e){}if(k==="st"||k==="hist"||k==="badges")queueSync()}};
const ZALO="https://zalo.me/0779693605";
let D=null,T=[],AUD={},API="";
const norm=w=>w.toLowerCase().replace(/[’]/g,"'").replace(/[^a-z0-9']/g,"");
const words=s=>(String(s).toLowerCase().replace(/[’]/g,"'").match(/[a-z0-9']+/g)||[]);
const NUM={one:"1",two:"2",three:"3",four:"4",five:"5",six:"6",seven:"7",eight:"8",nine:"9",ten:"10",fifteen:"15",twenty:"20",thirty:"30"};
const canon=w=>{w=norm(w);return NUM[w]||w.replace(/our$/,"or").replace(/re$/,"er").replace(/ise$/,"ize").replace(/ll(ed|ing)$/,"l$1")};
function lev(a,b){const m=a.length,n=b.length;if(!m)return n;if(!n)return m;let p=[...Array(n+1).keys()];for(let i=1;i<=m;i++){const c=[i];for(let j=1;j<=n;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[n]}
function toast(t){const e=$("#toast");e.textContent=t;e.style.display="block";clearTimeout(e._t);e._t=setTimeout(()=>e.style.display="none",2600)}
function xpPop(n){const d=document.createElement("div");d.className="xp";d.textContent="+"+n+" XP";document.body.appendChild(d);setTimeout(()=>d.remove(),1300)}
const fmt=s=>Math.floor(s/60)+":"+String(Math.floor(s%60)).padStart(2,"0");
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
/* ---------- audio: real MP3 first, phone voice as fallback ---------- */
let voices=[];function vload(){try{voices=speechSynthesis.getVoices()}catch(e){}}vload();try{speechSynthesis.onvoiceschanged=vload}catch(e){}
let player=null;
function stopAudio(){try{player&&player.pause()}catch(e){}try{speechSynthesis.cancel()}catch(e){}}
function say(t,rate,onend){stopAudio();rate=rate||1;const h=AUD[t];
 if(h){player=new Audio("audio/"+h+".mp3");player.playbackRate=rate<1?Math.max(.6,rate):1;if("preservesPitch" in player)player.preservesPitch=true;player.onended=()=>onend&&onend();player.play().catch(()=>tts(t,rate,onend));return}
 tts(t,rate,onend)}
function tts(t,rate,onend){try{const u=new SpeechSynthesisUtterance(t);u.lang="en-US";u.rate=(rate||1)*.92;const v=voices.find(v=>/^en[-_]US/i.test(v.lang)&&/natural|samantha|google|aria|jenny|ava/i.test(v.name))||voices.find(v=>/^en/i.test(v.lang));if(v)u.voice=v;u.onend=()=>onend&&onend();speechSynthesis.speak(u)}catch(e){onend&&onend()}}
function sayList(list,i){i=i||0;if(i<list.length)say(list[i],1,()=>setTimeout(()=>sayList(list,i+1),350))}
/* ---------- student identity & progress ---------- */
let SID=LS.g("sid","");if(!SID){SID=Math.random().toString(36).slice(2,10);LS.s("sid",SID)}
const name=()=>LS.g("name","");
let ST=LS.g("st",{xp:0,days:[],done:0,prog:{},cnt:{pron:0,ans:0,mock:0,best:0},sounds:{}});
ST.cnt=ST.cnt||{pron:0,ans:0,mock:0,best:0};ST.sounds=ST.sounds||{};
const dkey=d=>d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate();
function streak(){const set=new Set(ST.days);let s=0;const d=new Date();if(!set.has(dkey(d)))d.setDate(d.getDate()-1);while(set.has(dkey(d))){s++;d.setDate(d.getDate()-1)}return s}
function addXP(n,key,score,kind){ST.xp+=n;ST.done++;if(!ST.days.includes(dkey(new Date())))ST.days.push(dkey(new Date()));if(key)ST.prog[key]=Math.max(ST.prog[key]||0,score);if(kind)ST.cnt[kind]=(ST.cnt[kind]||0)+1;LS.s("st",ST);xpPop(n);paintStats();checkBadges()}
function paintStats(){$("#stStreak").textContent=streak()+"🔥";$("#stXP").textContent=ST.xp;$("#stDone").textContent=ST.done;const n=name();$("#hello").textContent=n?`Xin chào, ${n} 👋`:"Xin chào 👋"}
function topicKeys(t){return [...t.tasks.map(x=>`${t.id}-a-${x.id}`),...t.tasks.filter(x=>x.k==="p2").flatMap(x=>x.m.map((s,k)=>`${t.id}-p-${x.id}-${k}`)),...t.vocab.map((v,j)=>`${t.id}-v${j}`)]}
function topicPct(t){const k=topicKeys(t);return Math.round(k.filter(x=>ST.prog[x]).length/k.length*100)}
/* ---------- badges ---------- */
function badgeOn(id){const c=ST.cnt;return{first:ST.done>0,streak3:streak()>=3,streak7:streak()>=7,pron50:c.pron>=50,ans10:c.ans>=10,score8:c.best>=8,topic:T.some(t=>topicPct(t)===100),mock:c.mock>0,sounds:Object.keys(ST.sounds).length>=6,xp500:ST.xp>=500}[id]}
function renderBadges(){const B=D.badges;const on=B.filter(b=>badgeOn(b[0])).length;$("#bdCount").textContent=`${on}/${B.length}`;$("#badges").innerHTML=B.map(b=>`<div class="bd ${badgeOn(b[0])?"on":""}"><span>${b[1]}</span>${esc(b[2])}</div>`).join("")}
function checkBadges(){const got=LS.g("badges",[]);D.badges.forEach(b=>{if(badgeOn(b[0])&&!got.includes(b[0])){got.push(b[0]);setTimeout(()=>toast(`🏅 Huy hiệu mới: ${b[1]} ${b[2]}`),900)}});LS.s("badges",got)}
/* ---------- API (AI chấm qua Google Apps Script) ---------- */
async function api(body,ms){const ac=new AbortController(),tm=setTimeout(()=>ac.abort(),ms||90000);try{const r=await fetch(API,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify(body),signal:ac.signal});return await r.json()}finally{clearTimeout(tm)}}
/* activity queue: kept on the phone until the teacher server is connected, then sent */
function logAct(type,topic,item,score){const Q=LS.g("q",[]);Q.push({t:Date.now(),type,topic:topic||"",item:String(item||"").slice(0,240),score:score==null?"":String(score)});LS.s("q",Q.slice(-400));clearTimeout(logAct._t);logAct._t=setTimeout(flushLogs,1500)}
let flushing=false;
async function flushLogs(){if(!API||flushing)return;const Q=LS.g("q",[]);if(!Q.length)return;flushing=true;
 try{const r=await api({action:"logs",sid:SID,name:name(),events:Q.slice(0,150)});if(r&&r.ok){const rest=LS.g("q",[]).slice(Math.min(150,Q.length));LS.s("q",rest);if(rest.length)setTimeout(flushLogs,500)}}catch(e){}flushing=false}
const b64=blob=>new Promise(res=>{const r=new FileReader();r.onload=()=>res(String(r.result).split(",")[1]);r.readAsDataURL(blob)});
/* ---------- navigation ---------- */
let ti=0,ki=0,listMode="ans",curTask=null;
function show(id){stopRec();stopAudio();document.querySelectorAll(".scr").forEach(s=>s.classList.toggle("on",s.id==="s-"+id));window.scrollTo(0,0)}
function tab(t){document.querySelectorAll(".nav button").forEach(b=>b.classList.toggle("on",b.dataset.tab===t))}
function renderHome(){paintStats();renderBadges();const q=($("#search").value||"").toLowerCase();
 $("#topicList").innerHTML=T.map((t,i)=>({t,i})).filter(({t})=>!q||(t.name+" "+t.vi).toLowerCase().includes(q)).map(({t,i})=>{const p=topicPct(t),n3=t.tasks.filter(x=>x.k==="p3").length;return `<div class="tcard" data-ti="${i}"><div class="ic" style="background:${t.col}">${t.emo}</div><div style="flex:1"><b>${i+1} · ${esc(t.name)}</b><span>${esc(t.vi)} · 3 câu Part 2${n3?" · "+n3+" đề Part 3":""} · ${t.vocab.length} từ</span><div class="pbar"><i style="width:${p}%"></i></div></div><span style="font-weight:800;color:var(--pk)">${p}%</span></div>`}).join("")}
$("#search").oninput=renderHome;
function renderTopic(){const t=T[ti];if(renderTopic._last!==t.id){renderTopic._last=t.id;logAct("Xem chủ đề",t.name,"",null)}$("#tpTitle").textContent=`${t.emo} ${ti+1} · ${t.name}`;
 $("#tpMods").innerHTML=[["pron","🗣","#FFE4EE","Luyện phát âm","9 câu mẫu · chấm từng từ"],["ans","💬","#E6EEFF","Trả lời câu hỏi",`Part 2${t.tasks.some(x=>x.k==="p3")?" + Part 3":""} · ${API?"AI chấm, sửa lỗi":"chấm 5 tiêu chí, sửa lỗi"}`],["voc","📚","#DDF6EA","Từ vựng chủ đề",`${t.vocab.length} từ · nói đúng mới qua`]].map(([k,i,c,b,s])=>`<div class="mod" data-mod="${k}"><div class="ic" style="background:${c}">${i}</div><div style="flex:1"><b>${b}</b><span>${s}</span></div><span style="font-size:1.3rem;color:var(--mut)">›</span></div>`).join("")}
function renderList(){const t=T[ti];const tasks=listMode==="pron"?t.tasks.filter(x=>x.k==="p2"):t.tasks;$("#lsTitle").textContent=listMode==="pron"?"🗣 Chọn câu để đọc":"💬 Chọn câu hỏi";
 $("#lsItems").innerHTML=tasks.map(x=>{const i=t.tasks.indexOf(x),lab=x.k==="p3"?"Part 3 · thuyết trình":"Part 2 · Câu "+(i+1);let s;
  if(listMode==="ans"){const v=ST.prog[`${t.id}-a-${x.id}`];s=v?`<span class="s" style="color:${v>=7?"var(--ok)":v>=5?"var(--mid)":"var(--bad)"}">${v}/10</span>`:`<span class="s" style="color:var(--mut)">›</span>`}
  else{const d=x.m.filter((q,j)=>ST.prog[`${t.id}-p-${x.id}-${j}`]).length;s=`<span class="s" style="color:var(--mut)">${d}/${x.m.length}</span>`}
  return `<div class="li" data-ki="${i}"><span class="n">${x.k==="p3"?"P3":i+1}</span><span class="t"><small style="color:var(--mut);font-weight:600">${lab}</small><br>${esc(x.q)}</span>${s}</div>`}).join("")}
document.addEventListener("click",e=>{
 const g=e.target.closest("[data-go]");if(g){const t=g.dataset.go;if(t==="home")renderHome();if(t==="topic")renderTopic();if(t==="list")renderList();if(t==="sounds")renderSounds();show(t);return}
 const tb=e.target.closest("[data-tab]");if(tb){tab(tb.dataset.tab);const t=tb.dataset.tab;if(t==="home")renderHome();if(t==="hist")renderHist();if(t==="me")renderMe();show(t);return}
 const c=e.target.closest("[data-ti]");if(c){ti=+c.dataset.ti;renderTopic();show("topic");return}
 const m=e.target.closest("[data-mod]");if(m){const k=m.dataset.mod;if(k==="voc"){vi=0;renderVoc();show("voc")}else{listMode=k;renderList();show("list")}return}
 const l=e.target.closest("[data-ki]");if(l){ki=+l.dataset.ki;const x=T[ti].tasks[ki];if(listMode==="pron"){openPron(x.m.map((s,j)=>({s,v:x.vi[j]||"",key:`${T[ti].id}-p-${x.id}-${j}`})),"🗣 "+T[ti].name,"list")}else openAns(x,T[ti],"list");return}
 const o=e.target.closest("[data-open]");if(o){const k=o.dataset.open;if(k==="p1"){renderP1();show("p1")}if(k==="sounds"){renderSounds();show("sounds")}if(k==="mock"){mockIntro();show("mock")}return}
 const w=e.target.closest("#prSent .w");if(w){say(w.dataset.w,.8)}
 const sw=e.target.closest("[data-sayw]");if(sw)say(sw.dataset.sayw,.85);
});
/* ---------- recorder ---------- */
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
let R={on:false};
function waveBars(el){if(el)el.innerHTML=Array.from({length:18},()=>"<i></i>").join("")}
async function startRec(o){stopRec();stopAudio();const my={on:true,final:"",confs:[],alts:[],chunks:[],t0:Date.now(),o};R=my;
 if(SR){const r=new SR();my.sr=r;r.lang="en-US";r.continuous=!!o.cont;r.interimResults=true;r.maxAlternatives=3;
  r.onresult=e=>{let it="";for(let i=e.resultIndex;i<e.results.length;i++){const x=e.results[i];if(x.isFinal){my.final+=(my.final?" ":"")+x[0].transcript.trim();if(x[0].confidence>0)my.confs.push(x[0].confidence);for(let a=1;a<x.length;a++)my.alts.push(x[a].transcript)}else it+=x[0].transcript}o.onText&&o.onText(my.final,it)};
  r.onerror=e=>{if(e.error==="not-allowed"||e.error==="service-not-allowed"){toast("Em cho phép dùng micro rồi thử lại nhé");$("#noSR").hidden=false}};
  r.onend=()=>{if(my.on&&o.cont){try{r.start()}catch(x){}}else if(my.on)finish()};
  try{r.start()}catch(x){}}
 try{const st=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true}});if(!my.on){st.getTracks().forEach(t=>t.stop());return}my.stream=st;
  try{const ac=new (window.AudioContext||window.webkitAudioContext)(),an=ac.createAnalyser();ac.createMediaStreamSource(st).connect(an);an.fftSize=64;const buf=new Uint8Array(an.frequencyBinCount);my.ac=ac;const bars=o.wave?o.wave.querySelectorAll("i"):[];(function loop(){if(!my.on)return;an.getByteFrequencyData(buf);bars.forEach((b,i)=>b.style.height=(6+buf[i+1]/255*24)+"px");requestAnimationFrame(loop)})()}catch(x){}
  const type=["audio/webm;codecs=opus","audio/webm","audio/mp4","audio/ogg"].find(t=>window.MediaRecorder&&MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported(t));const mr=new MediaRecorder(st,type?{mimeType:type,audioBitsPerSecond:32000}:undefined);my.mr=mr;mr.ondataavailable=e=>{if(e.data&&e.data.size)my.chunks.push(e.data)};mr.onstop=()=>{if(my.chunks.length){const b=new Blob(my.chunks,{type:mr.mimeType||"audio/webm"});if(b.size>2000){my.blob=b;o.onAudio&&o.onAudio(b)}}};mr.start(500)}catch(x){}
 if(o.tick)my.tk=setInterval(()=>o.tick((Date.now()-my.t0)/1000),250);
 if(!SR&&!o.cont)my.to=setTimeout(()=>my.on&&finish(),7000);
}
function stopRec(){const my=R;if(!my.on)return;my.on=false;clearInterval(my.tk);clearTimeout(my.to);try{my.sr&&my.sr.stop()}catch(e){}try{my.mr&&my.mr.state!=="inactive"&&my.mr.stop()}catch(e){}setTimeout(()=>{try{my.stream&&my.stream.getTracks().forEach(t=>t.stop())}catch(e){}try{my.ac&&my.ac.close()}catch(e){}},400)}
function finish(){const my=R;if(!my.on)return;const secs=(Date.now()-my.t0)/1000;stopRec();setTimeout(()=>my.o.onDone&&my.o.onDone(my.final,secs,my),700)}
/* ---------- PRONUNCIATION (shared) ---------- */
let PL=[],si=0,prAudio=null,prBackTo="list";
function openPron(list,title,back){PL=list;si=0;prBackTo=back;$("#prTitle").textContent=title;renderPron();show("pron")}
$("#prBack").onclick=()=>{if(prBackTo==="list")renderList();if(prBackTo==="p1")renderP1();show(prBackTo)};
function renderPron(){const it=PL[si];$("#prCount").textContent=`${si+1}/${PL.length}`;$("#prBar").style.width=(si/PL.length*100)+"%";
 $("#prSent").innerHTML=it.s.split(/\s+/).map(w=>`<span class="w" data-w="${esc(w.replace(/[^A-Za-z'’-]/g,""))}">${esc(w)}</span>`).join(" ");$("#prVi").textContent=it.v||"";
 $("#prRes").hidden=true;$("#prMine").hidden=true;$("#prLbl").textContent="Bấm 🎙️ rồi đọc câu trên";$("#prMic").classList.remove("on");$("#prMic").textContent="🎙️";waveBars($("#prWave"));$("#prNext").textContent=si<PL.length-1?"Câu tiếp ›":"Hoàn thành ✓"}
$("#prSay").onclick=()=>say(PL[si].s,1);$("#prSlow").onclick=()=>say(PL[si].s,.7);$("#prMine").onclick=()=>{prAudio&&prAudio.play()};
$("#prMic").onclick=()=>{if(R.on){finish();return}
 $("#prMic").classList.add("on");$("#prMic").textContent="■";$("#prLbl").textContent="Đang nghe… đọc xong bấm ■";$("#prRes").hidden=true;
 startRec({cont:false,wave:$("#prWave"),onText:(f,i)=>liveColor(f+" "+i),onAudio:b=>{prAudio=new Audio(URL.createObjectURL(b));$("#prMine").hidden=false},onDone:(f,s,r)=>{$("#prMic").classList.remove("on");$("#prMic").textContent="🎙️";scorePron(f,r)}})};
function liveColor(t){const said=new Set(words(t).map(canon));document.querySelectorAll("#prSent .w").forEach(el=>{const k=canon(el.textContent);el.className="w"+(k&&said.has(k)?" g":"")})}
function scorePron(said,r){const main=words(said).map(canon),pool=words(said+" "+r.alts.join(" ")).map(canon);
 if(!main.length){$("#prLbl").textContent="Máy chưa nghe được – em nói to, rõ hơn rồi thử lại nhé";return}
 let tot=0,pts=0;const bad=[];
 document.querySelectorAll("#prSent .w").forEach(el=>{const k=canon(el.textContent);if(!k)return;tot++;let c="r";
  if(main.includes(k)){c="g";pts+=1}else if(pool.includes(k)){c="y";pts+=.6}else if(main.some(x=>x.length>2&&lev(x,k)<=Math.max(1,Math.floor(k.length/4)))){c="y";pts+=.5}else bad.push(el.dataset.w);el.className="w "+c});
 const pct=Math.round(pts/tot*100),conf=r.confs.length?r.confs.reduce((a,b)=>a+b,0)/r.confs.length:0,fin=conf?Math.round(pct*.8+conf*100*.2):pct;
 const ring=$("#prRing");ring.style.setProperty("--p",fin);ring.style.setProperty("--c",fin>=85?"var(--ok)":fin>=65?"var(--mid)":"var(--bad)");$("#prPct").textContent=fin;
 $("#prFb").textContent=fin>=90?"Xuất sắc! 🎉":fin>=75?"Tốt lắm! 👍":fin>=55?"Khá – luyện lại các từ màu đỏ nhé":"Cố lên! Nghe mẫu rồi đọc chậm, rõ từng từ";
 $("#prTip").innerHTML=bad.length?"Bấm vào từ <b style='color:var(--bad)'>màu đỏ</b> để nghe lại: "+esc(bad.slice(0,6).join(", ")):"Tất cả các từ đều rõ ✓";
 $("#prRes").hidden=false;$("#prLbl").textContent="Bấm 🎙️ để đọc lại";
 const it=PL[si];addXP(fin>=75?10:5,it.key,fin,"pron");hpush({type:"Phát âm",topic:it.topic||(T[ti]&&T[ti].name)||"",q:it.s,score:fin+"%"});logAct("Phát âm",it.topic||(T[ti]&&T[ti].name)||"",it.s,fin+"%")}
$("#prRetry").onclick=()=>renderPron();
$("#prNext").onclick=()=>{if(si<PL.length-1){si++;renderPron()}else{toast("Hoàn thành bài đọc 🎉");$("#prBack").click()}};
/* ---------- ANSWER (Part 1/2/3) ---------- */
const RE_R=/\b(because|the reason|reason is|this is why|that's why|that is why|since|so that|so i|as a result|which (makes|helps))\b/i;
const RE_E=/\b(for example|for instance|such as|like when|last (week|weekend|month|year|summer|sunday|saturday)|every (day|week|weekend|morning|evening|saturday|sunday|summer)|yesterday|once|one time)\b/i;
const P3R=[["Mở bài",/\b(today i(['’]d| would) like to|i(['’]d| would) like to talk|i(['’]m| am) going to talk|i will (talk|focus)|i want to talk|three (points|ideas|reasons))\b/i],["Ý 1",/\b(first(ly)?|first of all|to begin with)\b/i],["Ý 2",/\b(second(ly)?|next|in addition|besides)\b/i],["Ý 3",/\b(finally|third(ly)?|lastly|last but not least)\b/i],["Kết bài",/\b(in conclusion|to sum up|to conclude|in short|in summary|overall)\b/i]];
const P1R=[["Tên",/\b(my name is|i'?m [a-z]+|call me)\b/i],["Quê",/\b(i come from|i'?m from|i live in|my hometown)\b/i],["Công việc / học",/\b(student|work|job|study|studying|company|school|university)\b/i],["Sở thích",/\b(free time|hobby|hobbies|enjoy|like|love)\b/i],["Dự định",/\b(future|hope|plan|want to|would like to|dream|goal)\b/i]];
const PAST={go:"went",play:"played",visit:"visited",have:"had",eat:"ate",buy:"bought",see:"saw",take:"took",come:"came",do:"did",watch:"watched",meet:"met",travel:"travelled",stay:"stayed",cook:"cooked",swim:"swam",walk:"walked",get:"got",feel:"felt",make:"made",spend:"spent",ride:"rode",enjoy:"enjoyed",decide:"decided",try:"tried",think:"thought",find:"found",help:"helped",learn:"learned",study:"studied",start:"started",give:"gave",bring:"brought",leave:"left",arrive:"arrived",sing:"sang",dance:"danced",talk:"talked",celebrate:"celebrated",wear:"wore",rent:"rented",drive:"drove",fly:"flew",sleep:"slept",wake:"woke",say:"said",tell:"told",win:"won",lose:"lost",begin:"began",become:"became",send:"sent",pay:"paid",read:"read",write:"wrote",swims:"swam",goes:"went",has:"had",does:"did",takes:"took",makes:"made",gets:"got",likes:"liked",loves:"loved",like:"liked",love:"loved",want:"wanted",need:"needed",live:"lived",work:"worked",join:"joined",climb:"climbed",relax:"relaxed",explore:"explored",shop:"shopped"};
const VB="go|play|visit|have|eat|buy|see|take|come|do|watch|meet|travel|stay|cook|swim|walk|get|feel|make|spend|ride|enjoy|decide|try|think|find|help|learn|study|start|give|bring|leave|arrive|sing|dance|talk|celebrate|wear|rent|drive|fly|sleep|wake|say|tell|win|lose|begin|become|send|pay|write|like|love|want|need|live|work|join|climb|relax|explore|shop";
const ING=v=>{v=v.toLowerCase();const d={swim:"swimming",shop:"shopping",jog:"jogging",run:"running",get:"getting",sit:"sitting",cut:"cutting",see:"seeing",be:"being",lie:"lying",die:"dying"};if(d[v])return d[v];return /[^aeiou]e$/.test(v)?v.slice(0,-1)+"ing":v+"ing"};
const S3=w=>{const l=w.toLowerCase(),d={have:"has",do:"does",go:"goes",watch:"watches",teach:"teaches",study:"studies",try:"tries",fly:"flies",cry:"cries",relax:"relaxes",fix:"fixes",miss:"misses",wash:"washes",finish:"finishes",carry:"carries",worry:"worries"};return d[l]||l+"s"};
const BASE={going:"go",playing:"play",watching:"watch",reading:"read",cooking:"cook",listening:"listen",swimming:"swim",shopping:"shop",eating:"eat",studying:"study",working:"work",making:"make",riding:"ride",taking:"take",having:"have",visiting:"visit",travelling:"travel",traveling:"travel",spending:"spend",walking:"walk",jogging:"jog",doing:"do",learning:"learn",getting:"get",meeting:"meet",helping:"help"};
const PLUR={attraction:"attractions",place:"places",thing:"things",friend:"friends",book:"books",film:"films",movie:"movies",game:"games",activity:"activities",country:"countries",city:"cities",student:"students",tourist:"tourists",park:"parks",restaurant:"restaurants",shop:"shops",building:"buildings",tree:"trees",dish:"dishes",beach:"beaches",festival:"festivals",subject:"subjects",hobby:"hobbies",benefit:"benefits",advantage:"advantages",disadvantage:"disadvantages",reason:"reasons",problem:"problems",job:"jobs",skill:"skills",language:"languages",sport:"sports",song:"songs",car:"cars",motorbike:"motorbikes",house:"houses",factory:"factories",market:"markets",temple:"temples",museum:"museums",year:"years",day:"days",hour:"hours",member:"members",child:"children",person:"people"};
const NUMW="many|several|a few|lots of|a lot of|so many|too many|two|three|four|five|six|some|different|other|these|those";
const G=[
[/\b(i|we|they|you|he|she) (am|is|are) agree\b/gi,m=>m.replace(/ (am|is|are) agree/i," agree"),"“agree” là động từ, không dùng am/is/are phía trước."],
[/\b(i'?m|i am) agree\b/gi,()=>"I agree","“agree” là động từ: I agree."],
[/\b(i|we|they) very (like|love|enjoy|want)\b/gi,m=>m.replace(/very (\w+)/i,"really $1"),"Không nói “I very like”. Dùng “I really like…” hoặc “I like … very much”."],
[/\b(my (?:hometown|city|village|house|room|school|family|job|country|neighbourhood|neighborhood)|the (?:food|weather|people|city|beach|town|trip|film|movie|book|place|park|market)|it|he|she|this place) (very|so|really|quite|too) (?!(?:like|love|enjoy|want|much)\b)(\w+)\b/gi,m=>m.replace(/^(.+?) (very|so|really|quite|too) /i,(a,s,v)=>s+" "+(/^the people$/i.test(s)?"are":"is")+" "+v+" "),"Thiếu động từ “to be”: chủ ngữ + is/are + tính từ."],
[/\b(they|we|people|the people) (very|so|really|quite) (friendly|kind|nice|helpful|busy|happy|beautiful|polite|hard-working|hardworking|generous|lovely)\b/gi,m=>m.replace(/^(\w+(?: people)?) /i,"$1 are "),"Thiếu động từ “to be”: chủ ngữ + are + tính từ."],
[/\b(i|we|they|you) (usually|often|always|sometimes|normally) (going|playing|watching|reading|cooking|listening|swimming|shopping|eating|studying|working|making|riding|taking|having|visiting|travelling|traveling|spending|walking|jogging|doing|learning|getting|meeting|helping)\b/gi,m=>m.replace(/(\w+)$/,w=>BASE[w.toLowerCase()]),"Thói quen → hiện tại đơn (I usually go), không dùng V-ing."],
[/\bgo(es)? to (swimming|shopping|fishing|camping|jogging|cycling|hiking|dancing|running|sightseeing)\b/gi,m=>m.replace(/ to /i," "),"go + V-ing (go swimming, go shopping) – không có “to”."],
[/\b(he|she|it|this|that|everyone|everybody|someone|nobody|reading|learning|studying|travelling|traveling|cooking|swimming|exercise|music|english|technology|the internet|my family|my (?:mother|father|mom|dad|brother|sister|friend|best friend|teacher|grandmother|grandfather|boss|hometown|city|family)) ((?:always|usually|often|sometimes|never|also|really) )?(like|go|play|live|have|want|work|study|watch|do|love|enjoy|help|teach|cook|make|give|take|need|mean|cost|bring|keep|seem|look|rain|get|become|start|open|close|know|think|feel|say|try|relax)\b/gi,m=>m.replace(/(\w+)$/,S3),"Chủ ngữ số ít (he/she/it, V-ing…) ở hiện tại đơn: động từ thêm -s/-es."],
[/\bmore (better|worse|bigger|easier|happier|cheaper|faster|larger|older|smaller|younger|busier)\b/gi,m=>m.replace(/more /i,""),"Tính từ đã ở dạng so sánh hơn, không thêm “more”."],
[/\blisten music\b/gi,()=>"listen to music","listen + to + danh từ."],[/\bdiscuss about\b/gi,()=>"discuss","“discuss” không đi với “about”."],
[/\bgo to home\b/gi,()=>"go home","“go home” – không có “to”."],[/\breturn back\b/gi,()=>"return","“return” đã có nghĩa là quay lại."],
[/\bmake (my |the )?homework\b/gi,m=>m.replace(/make/i,"do"),"Dùng “do homework”."],[/\b(in|on) the weekend\b/gi,()=>"at the weekend","Giới từ với weekend: at the weekend (hoặc on weekends)."],[/\bin weekends\b/gi,()=>"on weekends","on weekends."],
[/\b(can|could|must|should|will|would|may|might) to (\w+)\b/gi,m=>m.replace(/ to /i," "),"Sau can/must/should/will… dùng động từ nguyên mẫu, không có “to”."],
[/\b(can|could|must|should|will|may|might) (goes|plays|makes|helps|has|does|likes|gets|takes)\b/gi,m=>m.replace(/(\w+)$/,w=>({goes:"go",has:"have",does:"do"})[w.toLowerCase()]||w.slice(0,-1)),"Sau can/will/should… dùng động từ nguyên mẫu."],
[/\b(want|wants|need|needs|would like|plan|plans|hope|hopes|decide|decided|wanted|try to|learn how) (go|play|visit|try|live|buy|travel|learn|study|work|see|move|become|take|improve|get|have|find|start|make|open|join|be|spend|save|help|speak)\b/gi,m=>/^(try to|learn how)/i.test(m)?m:m.replace(/ (\w+)$/," to $1"),"want / would like / hope… + to + V."],
[/\b(enjoy|enjoys|enjoyed|finish|avoid|mind|practise|practice|keep|suggest) (to )?(go|play|watch|read|cook|travel|swim|listen|spend|walk|talk|learn|study|sing|dance|draw|take|ride|shop|meet|eat|chat|do)\b/gi,m=>m.replace(/^(\w+) (to )?(\w+)/i,(a,e,b,v)=>e+" "+ING(v)),"enjoy / finish / avoid / keep + V-ing."],
[/\b(i|we|they|you) (like|love|prefer|hate) (go|play|watch|read|cook|travel|swim|listen|spend|walk|talk|learn|study|sing|dance|draw|take|ride|shop|meet|eat|chat|stay)\b/gi,m=>m.replace(/(\w+)$/,ING),"like / love / prefer + V-ing (hoặc to V)."],
[/\b(have|has|had) problem\b/gi,m=>m.replace(/problem/i,"a problem"),"problem đếm được → a problem / problems."],[/\b(do|have|get|find|doing|having|getting|finding) part[- ]time job\b/gi,m=>m.replace(/part[- ]time job/i,"a part-time job"),"a part-time job (đếm được, cần “a”)."],
[/\b(enjoy|enjoys|like|likes|love|loves) (\w+ing)((?: \w+){0,4}) and (listen|watch|read|play|cook|go|travel|swim|sing|dance|draw|shop|chat|walk)\b/gi,m=>m.replace(/(\w+)$/,ING),"Hai hoạt động sau enjoy/like nối bằng “and” → cùng dạng V-ing."],
[/\bpeople is\b/gi,()=>"people are","“people” là số nhiều → are."],[/\b(everyone|everybody) are\b/gi,m=>m.replace(/are/i,"is"),"everyone / everybody + động từ số ít (is)."],[/\binformations\b/gi,()=>"information","“information” không đếm được."],[/\badvices\b/gi,()=>"advice","“advice” không đếm được."],[/\bhomeworks\b/gi,()=>"homework","“homework” không đếm được."],
[/\bmarried with\b/gi,()=>"married to","be married to somebody."],[/\b(i am|i'm) (live|work|study|play|go|like|love|have|want|think|come|teach)\b/gi,m=>"I "+m.split(" ").pop(),"Không dùng “am” trước động từ thường: I live / I work…"],
[/\b(i am|i'm|he is|she is|my (?:mother|father|mom|dad|brother|sister) is) (student|teacher|engineer|doctor|nurse|accountant|worker|freshman|designer|developer|lawyer|farmer|housewife|office worker|manager|sales assistant|driver|chef|pharmacist|architect|businessman|businesswoman|tour guide)\b/gi,m=>m.replace(/(office worker|sales assistant|tour guide|\w+)$/i,n=>(/^[aeiou]/i.test(n)?"an ":"a ")+n),"Nghề nghiệp số ít cần “a/an”: I am a student."],
[/\b(i|he|she|we|they) born\b/gi,m=>m.replace(/ born/i,/^(we|they)$/i.test(m.split(" ")[0])?" were born":" was born"),"Sinh ra: I was born in…"],
[/\bthere (is|has|have) (many|a lot of|lots of|some|two|three|several|so many)\b/gi,m=>m.replace(/^there \w+/i,"there are"),"Danh từ số nhiều → there are."],[/\bthere has (a|an|one)\b/gi,m=>m.replace(/has/i,"is"),"Có… → there is (không dùng “there has”)."],
[/\bi am (interesting|boring|exciting|tiring)\b/gi,m=>m.replace(/ing$/i,"ed"),"Người cảm thấy → -ed (interested, bored, excited)."],
[/\b(interesting|exciting) (in|about)\b/gi,m=>m.replace(/ing /i,"ed "),"be interested in / excited about."],
[/\b(it is|it's) depend(s)?\b/gi,()=>"it depends","“It depends on…” – depend là động từ."],
[/\bsince (\d+|two|three|four|five|six|ten|a few) (years|months|weeks|days) ago\b/gi,m=>m.replace(/^since /i,""),"“… ago” không đi với since: 5 years ago."],
[/\bsince (\d+|two|three|four|five|six|many|a few) (years|months|weeks|days)\b(?! ago)/gi,m=>m.replace(/since/i,"for"),"Khoảng thời gian → for (for 3 years); since + mốc thời gian."],
[/\b(so|too|how) much (people|friends|students|things|places|cars|motorbikes|tourists|books)\b/gi,m=>m.replace(/much/i,"many"),"Danh từ đếm được số nhiều → many."],
[/\ba lot (people|things|friends|places|students|tourists|time|money|fun)\b/gi,m=>m.replace(/a lot /i,"a lot of "),"a lot + of + danh từ."],
[/\b(make|makes|let|lets) (me|us|him|her|them|people) to (\w+)\b/gi,m=>m.replace(/ to /i," "),"make / let + O + V (không có “to”)."],
[/\b(on|at) the (morning|afternoon|evening)\b/gi,m=>m.replace(/^(on|at) /i,"in "),"in the morning / afternoon / evening."],[/\bin (monday|tuesday|wednesday|thursday|friday|saturday|sunday)s?\b/gi,m=>m.replace(/^in /i,"on "),"Thứ trong tuần → on Monday…"],
[/\bspend(s)? (my |our |a lot of |much )?(time|money|hours) to (go|play|watch|read|cook|travel|learn|study|buy|shop|talk|chat|do)\b/gi,m=>m.replace(/ to (\w+)$/i,(a,v)=>" "+ING(v)),"spend time / money + V-ing."],
[new RegExp("\\b("+NUMW+") ((?:\\w+ )?)("+Object.keys(PLUR).join("|")+")\\b(?!['s])","gi"),m=>m.replace(/(\w+)$/,w=>PLUR[w.toLowerCase()]),"Sau many / some / two… danh từ đếm được ở số nhiều."],
[/\bfor example,? like\b/gi,()=>"for example,","Dùng “for example, + câu” hoặc “such as + danh từ”."],[/\bi (has|does|goes|likes|wants|lives|works) /gi,m=>"I "+({has:"have",does:"do",goes:"go"}[m.split(" ")[1].toLowerCase()]||m.split(" ")[1].slice(0,-1))+" ","Chủ ngữ I → động từ không thêm -s."],
[/\b(last (week|weekend|month|year|summer|winter|sunday|saturday|monday|tuesday|wednesday|thursday|friday|night|holiday|trip|time|tet)|yesterday),? (i|we|my \w+|they|he|she) (go|play|visit|have|eat|buy|see|take|come|do|watch|meet|travel|stay|get|feel|make|spend|ride|enjoy)\b/gi,m=>m.replace(/(\w+)$/,w=>PAST[w.toLowerCase()]||w),"Có mốc quá khứ (last…, yesterday) → động từ chia quá khứ."],
[/\ba (hour|honest|apple|interesting|old|amazing|important|easy|english|engineer|office|orange|egg|actor|artist|idea|island|umbrella|excellent|expensive|exciting|awesome|accountant|architect)\b/gi,m=>m.replace(/^a /i,m[0]==="A"?"An ":"an "),"Trước nguyên âm dùng “an”."]];
const goalOf=k=>k==="p3"?[180,240]:k==="p1"?[90,120]:k==="v1"?[20,40]:k==="sol"?[90,150]:[40,60];
let AN={secs:0,r:null,blob:null},anBackTo="list",anTopic=null;
function openAns(task,topic,back){curTask=task;anTopic=topic;anBackTo=back;renderAns();show("ans")}
$("#anBack").onclick=()=>{if(anBackTo==="list")renderList();if(anBackTo==="p1")renderP1();show(anBackTo)};
function hintFor(t){if(t.k==="v1")return `<div class="are"><div class="cA"><b>Trả lời thẳng</b>Yes, I do. / My favourite… is…</div><div class="cR"><b>+ 1 lý do / ví dụ</b>because… / For example,…</div></div><p class="mlbl" style="text-align:left">VSTEP Part 1: mỗi câu 2–3 câu, khoảng 20–30 giây.</p>`;
 if(t.k==="sol")return `<p style="font-size:.9rem;margin:.2rem 0"><b>3 phương án:</b></p><ol class="ql">${t.opts.map(o=>`<li>${esc(o)}</li>`).join("")}</ol><div class="are"><div class="cA"><b>1 · Chọn</b>In my opinion, the best option is to…</div><div class="cR"><b>2 · Lý do</b>Firstly,… Secondly,… / This is because…</div><div class="cE"><b>3 · Bác 2 phương án kia</b>…sounds good, but… / …is not a good idea because…</div></div><p class="mlbl" style="text-align:left">Kết: “So I think … is the best choice.” · VSTEP Part 2: 1 phút chuẩn bị, nói khoảng 2 phút.</p>`;
 if(t.k==="p1")return `<ol class="ql">${D.p1.qs.map(q=>`<li>${esc(q)}</li>`).join("")}</ol><p style="font-size:.88rem">${esc(D.p1.tpl)}</p>`;
 return (t.k==="p3"?`<div class="are"><div class="cA"><b>MỞ BÀI</b>Today I’d like to talk about… I will focus on three points: ${esc(t.pts.join(", "))}.</div><div class="cR"><b>3 Ý</b>First of all,… Secondly,… Finally,… (mỗi ý + lý do / ví dụ)</div><div class="cE"><b>KẾT BÀI</b>In conclusion,…</div></div>`:`<div class="are"><div class="cA"><b>A · Answer</b>Trả lời thẳng câu hỏi.</div><div class="cR"><b>R · Reason</b>The reason is that… / This is because…</div><div class="cE"><b>E · Example</b>For example,… / For instance, last weekend…</div></div>`)+(anTopic?`<div class="chips" style="margin-top:8px">${anTopic.vocab.map(v=>`<span>${esc(v[0])}</span>`).join("")}</div>`:"")}
function renderAns(){const t=curTask,g=goalOf(t.k);$("#anH").textContent=t.k==="p1"?"👋 Part 1":t.k==="sol"?"🧩 Giải quyết tình huống":"💬 Trả lời câu hỏi";
 $("#anTag").textContent=t.k==="v1"?"VSTEP Part 1 · "+(anTopic?anTopic.name:"")+" · 20–40 giây":t.k==="sol"?"VSTEP Part 2 · chọn 1 trong 3 phương án · 1,5–2,5 phút":t.k==="p3"?"Part 3 · thuyết trình 3–4 phút":t.k==="p1"?"Part 1 · giới thiệu bản thân · 1,5–2 phút":"Part 2 · "+(anTopic?anTopic.name:"")+" · 40–60 giây";$("#anQ").textContent=t.q;
 $("#anHint").innerHTML=hintFor(t);$("#anGoal").textContent="Mục tiêu "+(t.k==="p3"?"3–4 phút":t.k==="p1"?"1,5–2 phút":t.k==="v1"?"20–40 giây":t.k==="sol"?"1,5–2,5 phút":"40–60 giây");$("#anBar").style.width="0";$("#anTimer").textContent="0:00";
 $("#anLive").innerHTML="Chữ em nói sẽ hiện ở đây…";$("#anTx").value="";$("#anRes").innerHTML="";$("#anLbl").textContent="Bấm 🎙️ và trả lời";$("#anMic").classList.remove("on");$("#anMic").textContent="🎙️";waveBars($("#anWave"));AN={secs:0,r:null,blob:null}}
$("#anSay").onclick=()=>say(curTask.q,1);
$("#anMic").onclick=()=>{if(R.on){finish();return}const g=goalOf(curTask.k);$("#anRes").innerHTML="";
 $("#anMic").classList.add("on");$("#anMic").textContent="■";$("#anLbl").textContent="Đang thu âm… nói xong bấm ■";
 startRec({cont:true,wave:$("#anWave"),onText:(f,i)=>{$("#anLive").innerHTML=`<b>${esc(f)}</b> ${esc(i)}`;$("#anTx").value=f},
  tick:s=>{$("#anTimer").textContent=fmt(s);$("#anBar").style.width=Math.min(100,s/g[1]*100)+"%";if(s>g[1]+30)finish()},
  onAudio:b=>{AN.blob=b},
  onDone:(f,s,r)=>{AN.secs=s;AN.r=r;if(!AN.blob&&r.blob)AN.blob=r.blob;$("#anMic").classList.remove("on");$("#anMic").textContent="🎙️";$("#anLbl").textContent="Bấm 🎙️ để nói lại";if(f)$("#anTx").value=f;
   if($("#anTx").value.trim()||AN.blob)gradeAns();else{$("#anEditBox").open=true;toast("Máy chưa nghe rõ – em gõ lại bài nói rồi bấm Chấm bài")}}})};
$("#anGrade").onclick=()=>gradeAns();
const barH=(p,max)=>{const pc=p/max*100;return `<div class="pbar"><i style="width:${pc}%;background:${pc>=80?"var(--ok)":pc>=50?"var(--mid)":"var(--bad)"}"></i></div>`};
function localGrade(t,tx,dur,r,topic){const w=words(tx),n=w.length,low=" "+tx.toLowerCase()+" ",C=[],tips=[];
 const need=t.k==="p3"?[150,90]:t.k==="p1"?[90,50]:t.k==="v1"?[30,15]:t.k==="sol"?[110,60]:[45,25];let f=n>=need[0]?2:n>=need[1]?1:0;const wpm=dur>5?Math.round(n/dur*60):0;
 let fm=`${n} từ${dur>5?` · ${fmt(dur)} · ${wpm} từ/phút`:""}. `+(f<2?(t.k==="v1"?"Mỗi câu Part 1 nên 2–3 câu (25–40 từ).":t.k==="sol"?"Part 2 VSTEP nên nói khoảng 2 phút (110–180 từ).":t.k==="p3"?"Part 3 nên nói 3–4 phút, mỗi ý có lý do + ví dụ.":t.k==="p1"?"Part 1 nên nói khoảng 2 phút.":"Mỗi câu Part 2 nên khoảng 50–80 từ."):"Độ dài tốt.");if(wpm&&wpm<70){fm+=" Hơi chậm – nói liền mạch hơn.";if(f===2)f=1}
 C.push(["fluency","⏱ Độ dài & trôi chảy",f,fm]);
 let s,sm;
 if(t.k==="p3"||t.k==="p1"){const RR=t.k==="p3"?P3R:P1R;const hit=RR.map(([l,re])=>[l,re.test(tx)]),c=hit.filter(x=>x[1]).length;s=c>=5?2:c>=3?1:0;sm=hit.map(([l,h])=>(h?"✓ ":"✗ ")+l).join(" · ");
  if(t.k==="p3"){const M={"Mở bài":`“Today I’d like to talk about … I will focus on three points: ${t.pts.join(", ")}.”`,"Ý 1":`“First of all, ${t.pts[0]} is very important…”`,"Ý 2":`“Secondly, ${t.pts[1]} matters…”`,"Ý 3":`“Finally, ${t.pts[2]} is essential…”`,"Kết bài":"“In conclusion, …” – tóm lại 3 ý."};hit.forEach(([l,h])=>{if(!h)tips.push("Thêm "+l+": "+M[l])})}
  else hit.forEach(([l,h])=>{if(!h)tips.push("Em chưa nói về: "+l)})}
 else if(t.k==="v1"){const a=n>=5,x=RE_R.test(tx)||RE_E.test(tx)||n>=25;s=a&&x?2:a?1:0;sm=`${a?"✓":"✗"} Trả lời · ${x?"✓":"✗"} Mở rộng (lý do/ví dụ)`;if(!x)tips.push("Thêm 1 lý do hoặc ví dụ: “…because…” / “For example,…”")}
 else if(t.k==="sol"){const ch=/\b(the best|best (option|choice|idea|way|solution)|should|i (would )?(choose|recommend|suggest|prefer)|in my opinion)\b/i.test(tx),re=RE_R.test(tx)||/\b(firstly|secondly|first of all)\b/i.test(tx),om=(t.kw||[]).filter(K=>K.some(k=>low.includes(k))).length,rej=om>=2&&/\b(but|however|although|not (a )?good|not suitable|too (far|expensive|tiring))\b/i.test(tx);const c=[ch,re,rej].filter(Boolean).length;s=c===3?2:c===2?1:0;sm=`${ch?"✓":"✗"} Chọn phương án · ${re?"✓":"✗"} Lý do · ${rej?"✓":"✗"} Bác 2 phương án kia (đã nhắc ${om}/3)`;if(!ch)tips.push("Nói rõ lựa chọn: “In my opinion, the best option is to …”");if(!re)tips.push("Đưa 2 lý do: “Firstly, … Secondly, …”");if(!rej)tips.push("Nói vì sao KHÔNG chọn 2 phương án còn lại: “… sounds good, but …”")}
 else{const a=(t.kw||[]).some(k=>low.includes(" "+k))||n>=6,re=RE_R.test(tx),e=RE_E.test(tx);const c=[a,re,e].filter(Boolean).length;s=c===3?2:c===2?1:0;sm=`${a?"✓":"✗"} Answer · ${re?"✓":"✗"} Reason · ${e?"✓":"✗"} Example`;if(!a)tips.push("Câu đầu trả lời thẳng câu hỏi, ví dụ: “"+t.m[0]+"”");if(!re)tips.push("Thêm lý do: “The reason is that… / This is because…”");if(!e)tips.push("Thêm ví dụ cụ thể: “For example, last weekend… / every Saturday…”")}
 C.push(["structure",t.k==="sol"?"🧱 Chọn – Lý do – Bác":t.k==="v1"?"🧱 Trả lời + mở rộng":t.k==="p3"?"🧱 Bố cục 1–3–1":t.k==="p1"?"🧱 Đủ ý Part 1":"🧱 Bố cục A–R–E",s,sm]);
 const pool=topic?[...topic.vocab.map(v=>v[0]),...(topic.extra||[])]:[];const used=pool.filter(v=>low.includes(" "+v.toLowerCase())),ttr=n?new Set(w).size/n:0;const gen=t.k==="p1"||!pool.length,v=gen?(ttr>.5&&n>(t.k==="v1"?15:40)?2:ttr>.4?1:0):used.length>=3&&ttr>.45?2:used.length>=1?1:0;
 C.push(["vocabulary","📚 Từ vựng",v,gen?"Đa dạng từ: "+Math.round(ttr*100)+"%":used.length?"Đã dùng: "+used.join(", "):"Chưa dùng từ nào của chủ đề."]);
 const errs=[];G.forEach(([re,fix,why])=>{tx.replace(re,m=>{errs.push({wrong:m,right:fix(m),why_vi:why});return m})});const gr=errs.length===0?2:errs.length<=2?1:0;
 C.push(["grammar","✍️ Ngữ pháp",gr,errs.length?errs.length+" lỗi cần sửa (xem bên dưới).":"Không thấy lỗi thường gặp 👍"]);
 const ac=r&&r.confs&&r.confs.length?r.confs.reduce((a,b)=>a+b,0)/r.confs.length:0;let cl,cm;if(ac){cl=ac>=.85?2:ac>=.7?1:0;cm=`Máy nghe rõ ~${Math.round(ac*100)}%. `+(cl<2?"Nói rõ âm cuối -s, -ed, -t; luyện thêm mục 👄 Âm khó.":"Phát âm rõ!")}else{cl=n>=need[1]?1:0;cm="Luyện phần 🗣 Phát âm để máy kiểm tra từng từ."}
 C.push(["pronunciation","🗣 Phát âm & độ rõ",cl,cm]);
 return {mode:"local",scores:Object.fromEntries(C.map(c=>[c[0],c[2]])),notes:Object.fromEntries(C.map(c=>[c[0],c[3]])),total:C.reduce((a,c)=>a+c[2],0),corrections:errs,tips_vi:tips,used,transcript:tx}}
const CRIT=[["fluency","⏱ Độ dài & trôi chảy"],["structure","🧱 Bố cục"],["vocabulary","📚 Từ vựng"],["grammar","✍️ Ngữ pháp"],["pronunciation","🗣 Phát âm"]];
async function gradeAns(){const tx=$("#anTx").value.trim(),t=curTask,topic=anTopic;
 if(API&&AN.blob){$("#anRes").innerHTML=`<div class="card" style="text-align:center"><div class="spin"></div><b>🤖 AI đang nghe và chấm bài của em…</b><p class="mlbl">Khoảng 20–60 giây – em chờ chút nhé</p></div>`;$("#anRes").scrollIntoView({behavior:"smooth"});
  try{const res=await api({action:"grade",sid:SID,name:name(),topic:topic?topic.name:"Part 1",kind:t.k,q:t.q,transcript:tx,secs:AN.secs,mime:AN.blob.type,audio:await b64(AN.blob)});
   if(res&&!res.error&&res.scores){res.mode="ai";return showResult(res,t,topic,tx)}toast("AI đang bận – máy chấm tạm, bài vẫn gửi về cô")}catch(e){toast("AI phản hồi chậm – máy chấm tạm, bài vẫn gửi về cô")}AIFAIL=true}
 if(!tx){$("#anRes").innerHTML="";$("#anEditBox").open=true;return}
 const lg=localGrade(t,tx,AN.secs,AN.r,topic);showResult(lg,t,topic,tx);if(API&&AIFAIL){AIFAIL=false;try{logAct("Bài nói (máy chấm tạm)",topic?topic.name:"Part 1",(t.q||"")+" | "+tx,lg.total+"/10")}catch(e){}}}
let AIFAIL=false;
let LAST=null;
function showResult(g,t,topic,tx){const total=g.total,pct=total*10,ai=g.mode==="ai";const FB=buildFeedback(g,t,tx);LAST={topic:topic?topic.name:"Part 1",q:t.q,tx:g.transcript||tx,total,scores:g.scores,corr:g.corrections||[]};
 $("#anRes").innerHTML=`<div class="card"><div class="ring" style="--p:${pct};--c:${pct>=80?"var(--ok)":pct>=50?"var(--mid)":"var(--bad)"}"><div><span><b>${total}</b><small>/10</small></span></div></div>
 <div class="fb">${total>=8?"Xuất sắc! 🎉":total>=6?"Khá tốt! Sửa thêm chút nữa 💪":total>=4?"Đạt mức cơ bản – bổ sung ý nhé":"Cố lên! Xem gợi ý bên dưới"}</div>
 ${g.summary_vi?`<p style="font-size:.9rem;text-align:center;margin:.3rem 0">${esc(g.summary_vi)}</p>`:""}
 <div ${AN.blob?"":"hidden"} style="margin-top:8px"><audio id="anPlay" controls style="width:100%"></audio></div>
 <div class="crit">${CRIT.map(([k,l])=>{const p=+(g.scores&&g.scores[k])||0;return `<div class="cr"><div class="h">${l}<span>${p}/2</span></div>${barH(p,2)}${g.notes&&g.notes[k]?`<p>${esc(g.notes[k])}</p>`:""}</div>`}).join("")}</div>
 <div class="src">${ai?"🤖 Chấm bởi AI Gemini (nghe file ghi âm)":"⚙️ Máy chấm theo tiêu chí"+(API?" (AI tạm thời chưa chấm được)":"")}</div></div>
 ${g.transcript&&ai?`<div class="card"><b>📝 AI nghe được em nói</b><p style="font-size:.9rem;margin:.4rem 0 0">${esc(g.transcript)}</p></div>`:""}
 ${feedbackHTML(FB,ai)}
 ${(g.pronunciation||[]).length?`<div class="card"><b>🗣 Phát âm cần sửa</b>${g.pronunciation.map(p=>`<div class="pron"><b data-sayw="${esc(p.word)}" style="cursor:pointer">🔊 ${esc(p.word)}</b> – ${esc(p.issue_vi)}</div>`).join("")}</div>`:""}
 ${(g.corrections||[]).length&&!FB.S.length?`<div class="card"><b>🛠 Sửa lỗi</b>${g.corrections.map(c=>`<div class="fix"><s>${esc(c.wrong)}</s> → <ins>${esc(c.right)}</ins><small>${esc(c.why_vi)}</small></div>`).join("")}</div>`:""}
 <div class="card"><b>💡 Gợi ý nâng cấp</b>${(g.tips_vi||[]).length?g.tips_vi.map(x=>`<div class="tipc">${esc(x)}</div>`).join(""):`<div class="okc">Bố cục đầy đủ – rất tốt!</div>`}
 ${(g.better_words||[]).length?`<div class="chips" style="margin-top:10px">${g.better_words.map(b=>`<span class="u" data-sayw="${esc(b.word)}">🔊 ${esc(b.word)} – ${esc(b.vi)}</span>`).join("")}</div>`:topic?`<div class="chips" style="margin-top:10px">${(g.used||[]).map(x=>`<span class="u">✓ ${esc(x)}</span>`).join("")}${topic.vocab.map(v=>v[0]).filter(x=>!(g.used||[]).includes(x)).map(x=>`<span>${esc(x)}</span>`).join("")}</div>`:""}</div>
 <div class="card"><b>📖 Bài mẫu</b><div class="model">${t.m.map((x,i)=>`<p>${t.k==="p2"?`<span class="tag">${"ARE"[i]}</span> `:""}${esc(x)}</p><p class="v">${esc((t.vi||[])[i]||"")}</p>`).join("")}</div><div class="lis"><button class="pill" id="anModel">🔊 Nghe bài mẫu</button></div></div>
 ${ai?"":`<div class="card"><b>🤖 Nhờ AI chữa chi tiết</b><p class="mlbl" style="margin:.3rem 0 0;text-align:left">Đề và bài nói đã soạn sẵn thành câu lệnh – bấm để mở rồi gửi.</p><div class="btnrow"><a class="btn" target="_blank" rel="noopener" href="https://chatgpt.com/?q=${encodeURIComponent(aiPrompt(t,tx))}">ChatGPT</a><a class="btn lt" target="_blank" rel="noopener" href="https://gemini.google.com/app">Gemini</a></div></div>`}
 <div class="card"><b>📤 ${ai?"Bài đã tự gửi về cho cô ✓":"Gửi cô"}</b>${ai?`<p class="mlbl" style="text-align:left;margin:.3rem 0 0">Cô sẽ nghe file ghi âm và nhận xét – xem ở tab 📈 Lịch sử.</p>`:`<div class="btnrow"><button class="btn z" id="anZalo">💬 Gửi kết quả qua Zalo</button></div>`}<div class="btnrow" style="margin-top:8px"><button class="btn lt" id="anDl" ${AN.blob?"":"disabled"}>⬇️ Tải ghi âm</button><button class="btn lt" id="anAgain">↻ Nói lại</button></div></div>`;
 if(AN.blob)$("#anPlay").src=URL.createObjectURL(AN.blob);
 $("#anModel").onclick=()=>{sayList(t.m);logAct("Nghe bài mẫu",topic?topic.name:"Part 1",t.q,null)};const impAll=()=>addTxt(FB);fillAdds(FB,t,topic,tx,g);$("#anRes").querySelectorAll(".fbsay").forEach(b=>b.onclick=()=>tts(b.dataset.say));if($("#fbSay"))$("#fbSay").onclick=()=>tts(impAll(),1);
 if($("#fbCopy"))$("#fbCopy").onclick=async()=>{await copy(impAll());toast("Đã copy bài đã sửa")};
 if($("#fbPron"))$("#fbPron").onclick=()=>{const L=impAll().replace(/([.!?])\s+/g,"$1\n").split("\n").filter(x=>x.trim().length>2);logAct("Luyện bài đã sửa",topic?topic.name:"Part 1",t.q,null);openPron(L.map((x,j)=>({s:x,v:"",key:"imp-"+Date.now()+"-"+j,topic:topic?topic.name:"Part 1"})),"✨ Bài của em đã sửa","ans")};$("#anAgain").onclick=()=>{renderAns();window.scrollTo(0,0)};
 $("#anDl").onclick=()=>{if(!AN.blob)return;const a=document.createElement("a");a.href=URL.createObjectURL(AN.blob);a.download=`speaking-${(topic?topic.id:"p1")}-${t.id||t.k}.${AN.blob.type.includes("mp4")?"m4a":"webm"}`;a.click()};
 if($("#anZalo"))$("#anZalo").onclick=async()=>{if(!name())toast("Nhớ vào tab 👤 Gửi cô ghi họ tên nhé");await copy(zaloText([LAST]));toast("Đã copy kết quả – dán vào Zalo cô");setTimeout(()=>window.open(ZALO,"_blank"),700)};
 const key=topic?`${topic.id}-a-${t.id}`:"p1";addXP(total>=6?20:10,key,total,"ans");if(total>(ST.cnt.best||0)){ST.cnt.best=total;LS.s("st",ST);checkBadges()}
 hpush({type:t.k==="p3"?"Part 3":t.k==="p1"?"Part 1":"Part 2",topic:topic?topic.name:"Part 1",q:t.q,score:total+"/10",tx:g.transcript||tx,ai});
 logAct(t.k==="p3"?"Part 3":t.k==="p1"?"Part 1":"Part 2",topic?topic.name:"Part 1",t.q+" → "+(g.transcript||tx).slice(0,200),total+"/10"+(ai?" (AI)":" (máy)"));
 setTimeout(()=>$("#anRes").scrollIntoView({behavior:"smooth"}),120)}
function aiPrompt(t,tx){return `Bạn là giáo viên chấm thi nói tiếng Anh B1 (Việt Nam). Hãy chấm và chữa bài nói dưới đây (bản chữ do máy nhận dạng giọng nói nên có thể sai vài từ).
Dạng bài: ${t.k==="p3"?"Part 3 – thuyết trình ~4 phút theo cấu trúc 1–3–1":t.k==="p1"?"Part 1 – giới thiệu bản thân ~2 phút":"Part 2 – trả lời 1 câu hỏi ~1 phút theo cấu trúc A–R–E"}.
Đề: ${t.q}
Bài nói: "${tx}"
Trả lời bằng tiếng Việt, ngắn gọn: 1) chấm 5 tiêu chí × 2 điểm (độ dài & trôi chảy, bố cục, từ vựng, ngữ pháp, phát âm/độ rõ); 2) liệt kê lỗi: câu gốc → câu sửa → giải thích; 3) gợi ý từ vựng hay; 4) viết lại bài ở mức B1+ (giữ ý của học viên).`}
/* ---------- VOCAB ---------- */
let vi=0;
function renderVoc(){const V=T[ti].vocab,v=V[vi];if(vi===0)logAct("Xem từ vựng",T[ti].name,"",null);$("#voCount").textContent=`${vi+1}/${V.length}`;$("#voBar").style.width=(vi/V.length*100)+"%";$("#voEmo").textContent=v[3];$("#voWord").textContent=v[0];$("#voWord").style.color="";$("#voMean").textContent=v[1];$("#voEx").textContent=v[2];$("#voLbl").textContent=ST.prog[`${T[ti].id}-v${vi}`]?"✓ Em đã nói đúng từ này":"Bấm 🎙️ và nói to từ này";$("#voMic").classList.remove("on");$("#voMic").textContent="🎙️"}
$("#voSay").onclick=()=>say(T[ti].vocab[vi][0],.9);$("#voSayEx").onclick=()=>say(T[ti].vocab[vi][2],1);
$("#voMic").onclick=()=>{if(R.on){finish();return}$("#voMic").classList.add("on");$("#voMic").textContent="■";$("#voLbl").textContent="Đang nghe…";
 startRec({cont:false,onDone:(f,s,r)=>{$("#voMic").classList.remove("on");$("#voMic").textContent="🎙️";const tgt=words(T[ti].vocab[vi][0]).map(canon),said=words(f+" "+r.alts.join(" ")).map(canon);
  const ok=said.length&&tgt.every(x=>said.includes(x)||said.some(y=>y.length>2&&lev(x,y)<=1));
  if(ok){logAct("Từ vựng",T[ti].name,T[ti].vocab[vi][0],"✓");$("#voWord").style.color="var(--ok)";$("#voLbl").textContent="✓ Chính xác! Máy nghe: “"+f+"”";addXP(5,`${T[ti].id}-v${vi}`,1);hpush({type:"Từ vựng",topic:T[ti].name,q:T[ti].vocab[vi][0],score:"✓"});setTimeout(()=>{if(vi<T[ti].vocab.length-1){vi++;renderVoc()}else toast("Hoàn thành từ vựng 🎉")},1100)}
  else{$("#voWord").style.color="var(--bad)";$("#voLbl").textContent=f?"Máy nghe thành “"+f+"” – nghe mẫu rồi thử lại":"Máy chưa nghe được – nói to, rõ hơn nhé"}}})};
$("#voPrev").onclick=()=>{if(vi>0){vi--;renderVoc()}};$("#voNext").onclick=()=>{if(vi<T[ti].vocab.length-1){vi++;renderVoc()}else{toast("Hoàn thành từ vựng 🎉");renderTopic();show("topic")}};
/* ---------- SOUNDS (minimal pairs) ---------- */
let SG=null,dq=[],di=0;
function renderSounds(){$("#sdList").innerHTML=D.mp.map((g,i)=>{const s=ST.sounds[g.id];return `<div class="li" data-sg="${i}"><span class="n">👄</span><span class="t">${esc(g.name)}<br><small style="color:var(--mut);font-weight:500">${esc(g.tip)}</small></span><span class="s" style="color:${s?"var(--ok)":"var(--mut)"}">${s?s+"%":"›"}</span></div>`}).join("")}
document.addEventListener("click",e=>{const s=e.target.closest("[data-sg]");if(!s)return;SG=D.mp[+s.dataset.sg];dq=shuffle(SG.items.flatMap(p=>[[p,0],[p,1]]));di=0;SG._ok=0;$("#drTitle").textContent="👄 "+SG.name;$("#drTip").textContent="💡 "+SG.tip;renderDrill();show("drill")});
function renderDrill(){const [p,w]=dq[di];$("#drCount").textContent=`${di+1}/${dq.length}`;$("#drBar").style.width=(di/dq.length*100)+"%";$("#drA").textContent=p[0];$("#drB").textContent=p[1];$("#drA").className="pw"+(w===0?" t":"");$("#drB").className="pw"+(w===1?" t":"");
 $("#drAsk").innerHTML=`Hãy nói từ: <b style="color:var(--pk);font-size:1.3rem">${esc(p[w])}</b>`;$("#drLbl").textContent="Bấm 2 thẻ để nghe khác biệt, rồi bấm 🎙️";$("#drMic").classList.remove("on");$("#drMic").textContent="🎙️";$("#drNext").textContent=di<dq.length-1?"Tiếp ›":"Xem kết quả"}
$("#drA").onclick=()=>say(dq[di][0][0],.85);$("#drB").onclick=()=>say(dq[di][0][1],.85);
$("#drMic").onclick=()=>{if(R.on){finish();return}$("#drMic").classList.add("on");$("#drMic").textContent="■";$("#drLbl").textContent="Đang nghe…";
 startRec({cont:false,onDone:(f,s,r)=>{$("#drMic").classList.remove("on");$("#drMic").textContent="🎙️";const [p,w]=dq[di],tgt=canon(p[w]),oth=canon(p[1-w]);const main=words(f).map(canon),all=words(f+" "+r.alts.join(" ")).map(canon);
  const el=w===0?$("#drA"):$("#drB");
  if(main.includes(tgt)||(!main.includes(oth)&&all.includes(tgt))){el.className="pw ok";$("#drLbl").textContent="✓ Chuẩn! Máy nghe: “"+f+"”";if(!dq[di].done){SG._ok++;dq[di].done=1}addXP(3)}
  else{el.className="pw no";$("#drLbl").textContent=f?(main.includes(oth)?`✗ Máy nghe thành “${p[1-w]}” – xem mẹo ở trên và thử lại`:"✗ Máy nghe: “"+f+"” – thử lại nhé"):"Máy chưa nghe được – nói to, rõ hơn"}}})};
$("#drNext").onclick=()=>{if(di<dq.length-1){di++;renderDrill()}else{const pct=Math.round(SG._ok/dq.length*100);ST.sounds[SG.id]=Math.max(ST.sounds[SG.id]||0,pct);LS.s("st",ST);checkBadges();hpush({type:"Âm khó",topic:SG.name,q:"Cặp từ",score:pct+"%"});logAct("Âm khó",SG.name,"cặp từ",pct+"%");toast(`Hoàn thành: ${pct}% từ đúng 🎉`);renderSounds();show("sounds")}};
$("#drSent").onclick=()=>openPron(SG.sent.map((s,j)=>({s,v:"",key:"snd-"+SG.id+"-"+j,topic:SG.name})),"👄 "+SG.name,"drill");
/* ---------- PART 1 ---------- */
function renderP1(){logAct("Xem Part 1","Part 1","",null);$("#p1Qs").innerHTML=D.p1.qs.map(q=>`<li>${esc(q)}</li>`).join("");$("#p1Tpl").textContent=D.p1.tpl;$("#p1Model").innerHTML=D.p1.m.map((x,i)=>`<p>${esc(x)}</p><p class="v">${esc(D.p1.vi[i])}</p>`).join("")}
$("#p1Say").onclick=()=>sayList(D.p1.m);
$("#p1Pron").onclick=()=>openPron(D.p1.m.map((s,j)=>({s,v:D.p1.vi[j],key:"p1-p"+j,topic:"Part 1"})),"👋 Part 1","p1");
$("#p1Go").onclick=()=>openAns({k:"p1",id:"p1",q:"Please introduce yourself.",m:D.p1.m,vi:D.p1.vi},null,"p1");
/* ---------- MOCK TEST ---------- */
let MK=null;
function mockIntro(){MK=null;$("#mkTimer").textContent="";$("#mkBody").innerHTML=`<div class="card"><b>Bài thi thử gồm 3 phần (~11 phút)</b><ol class="ql"><li><b>Part 1</b> – giới thiệu bản thân: 2 phút.</li><li><b>Part 2</b> – 3 câu hỏi cùng một chủ đề rút thăm: mỗi câu 1 phút.</li><li><b>Part 3</b> – 1 đề thuyết trình: <b>1 phút chuẩn bị</b> + 4 phút nói.</li></ol>
 <div class="tipc">Máy đọc đề như giám khảo, hết giờ tự chuyển phần. Em ngồi chỗ yên tĩnh, đeo tai nghe có mic càng tốt.</div>${API?`<div class="okc">🤖 Có AI chấm: cả bài được gửi cho cô sau khi làm xong.</div>`:""}
 <div class="btnrow"><button class="btn" id="mkStart">🎓 Bắt đầu thi</button></div></div>`;
 $("#mkStart").onclick=mockStart}
$("#mkBack").onclick=()=>{if(MK&&MK.running&&!confirmLeave())return;stopRec();MK=null;renderHome();show("home")};
function confirmLeave(){if(MK._leave){return true}MK._leave=1;toast("Bấm ‹ lần nữa để thoát (bài thi sẽ không được lưu)");setTimeout(()=>{if(MK)MK._leave=0},2500);return false}
function mockStart(){logAct("Bắt đầu thi thử","Thi thử","",null);const tp=T.filter(t=>t.tasks.some(x=>x.k==="p3")),t2=T[Math.floor(Math.random()*T.length)],pool=T.flatMap(t=>t.tasks.filter(x=>x.k==="p3").map(x=>({x,t}))),p3=pool[Math.floor(Math.random()*pool.length)];
 MK={running:true,i:0,res:[],stages:[{k:"p1",q:"Please introduce yourself: your name, where you are from, your job or study, your hobbies and your future plans.",task:{k:"p1",id:"p1",q:"Please introduce yourself.",m:D.p1.m,vi:D.p1.vi},topic:null,max:120,label:"Part 1 · Giới thiệu bản thân"},
  ...t2.tasks.filter(x=>x.k==="p2").map((x,j)=>({k:"p2",q:x.q,task:x,topic:t2,max:60,label:`Part 2 · ${t2.name} · Câu ${j+1}/3`})),
  {k:"p3",q:p3.x.q,task:p3.x,topic:p3.t,max:240,prep:60,label:"Part 3 · Thuyết trình"}]};
 mockStage()}
function mockBar(){return `<div class="mkst">${MK.stages.map((s,i)=>`<i class="${i<MK.i?"done":i===MK.i?"on":""}"></i>`).join("")}</div>`}
function mockStage(){const st=MK.stages[MK.i];if(!st)return mockEnd();
 $("#mkBody").innerHTML=`${mockBar()}<div class="card"><div style="text-align:center"><span class="tag">${esc(st.label)}</span></div><div class="qbox">${esc(st.q)}</div>${st.prep?`<div class="mlbl">${st.k==="sol"?"Phương án: "+esc(st.task.opts.map((o,i)=>(i+1)+") "+o).join(" · ")):"3 ý gợi ý: "+esc(st.task.pts.join(" · "))}</div>`:""}<div class="bigt" id="mkBig">…</div><div class="mlbl" id="mkLbl">Nghe đề…</div>
 ${st.prep?`<textarea class="note" id="mkNote" placeholder="Ghi nhanh từ khoá cho Mở bài – 3 ý – Kết bài…"></textarea>`:""}<div class="micwrap"><div class="wave" id="mkWave"></div></div><div class="live" id="mkLive"></div><div class="btnrow"><button class="btn" id="mkNext" disabled>Xong phần này ›</button></div></div>`;
 waveBars($("#mkWave"));
 let go=false;const begin=()=>{if(go||!MK||MK.stages[MK.i]!==st)return;go=true;if(st.prep)prep(st);else rec(st)};
 $("#mkNext").disabled=false;$("#mkNext").textContent="Bỏ qua, bắt đầu ›";$("#mkNext").onclick=()=>{stopAudio();begin()};
 say(st.q,1,()=>setTimeout(begin,400));setTimeout(begin,Math.max(5000,st.q.split(" ").length*420+2000));
 function prep(st){let left=st.prep;$("#mkLbl").textContent="⏳ Thời gian chuẩn bị";$("#mkNext").disabled=false;$("#mkNext").textContent="Bắt đầu nói ›";$("#mkNext").onclick=()=>{clearInterval(MK.pt);rec(st)};
  $("#mkBig").textContent=fmt(left);MK.pt=setInterval(()=>{left--;$("#mkBig").textContent=fmt(Math.max(0,left));$("#mkTimer").textContent=fmt(Math.max(0,left));if(left<=0){clearInterval(MK.pt);rec(st)}},1000)}
 function rec(st){if(!MK)return;$("#mkLbl").textContent="🔴 Đang thu âm – nói đi em!";$("#mkNext").disabled=false;$("#mkNext").textContent="Xong phần này ›";$("#mkNext").onclick=()=>finish();
  const r0={blob:null};startRec({cont:true,wave:$("#mkWave"),onText:(f,i)=>{$("#mkLive").innerHTML=`<b>${esc(f)}</b> ${esc(i)}`},tick:s=>{const l=st.max-s;$("#mkBig").textContent=fmt(Math.max(0,l));$("#mkTimer").textContent=fmt(Math.max(0,l));if(l<=0)finish()},onAudio:b=>{r0.blob=b},
   onDone:(f,secs,r)=>{if(!MK)return;MK.res.push({st,tx:f,secs,r,blob:r0.blob||r.blob});MK.i++;mockStage()}})}}
async function mockEnd(){MK.running=false;$("#mkTimer").textContent="";$("#mkBody").innerHTML=`<div class="card" style="text-align:center"><div class="spin"></div><b>Đang chấm bài thi…</b><p class="mlbl" id="mkProg"></p></div>`;
 const out=[];for(let i=0;i<MK.res.length;i++){const x=MK.res[i];$("#mkProg").textContent=`Phần ${i+1}/${MK.res.length}`;let g=null;
  if(API&&x.blob){try{const res=await api({action:"grade",sid:SID,name:name(),topic:"THI THỬ · "+(x.st.topic?x.st.topic.name:"Part 1"),kind:x.st.k,q:x.st.q,transcript:x.tx,secs:x.secs,mime:x.blob.type,audio:await b64(x.blob)});if(res&&res.scores&&!res.error){g=res;g.mode="ai"}}catch(e){}}
  if(!g)g=localGrade(x.st.task,x.tx||"",x.secs,x.r,x.st.topic);out.push({x,g})}
 const partOf=st=>st.part||(st.k==="p1"?1:st.k==="p3"?3:2),p2=out.filter(o=>partOf(o.x.st)===2),avg=a=>a.length?a.reduce((s,o)=>s+o.g.total,0)/a.length:0;
 const parts=[["Part 1",avg(out.filter(o=>partOf(o.x.st)===1))],["Part 2",avg(p2)],["Part 3",avg(out.filter(o=>partOf(o.x.st)===3))]],total=Math.round(parts.reduce((s,p)=>s+p[1],0)/3*10)/10;
 ST.cnt.mock=(ST.cnt.mock||0)+1;addXP(50,null,0);hpush({type:"Thi thử",topic:"3 phần",q:"Bài thi thử 11 phút",score:total+"/10",tx:out.map(o=>o.x.st.label+": "+(o.g.transcript||o.x.tx||"")).join(" | ")});
logAct("Thi thử","3 phần",parts.map(p=>p[0]+" "+p[1].toFixed(1)).join(", "),total+"/10");
 LAST={topic:"THI THỬ",q:parts.map(p=>p[0]+": "+p[1].toFixed(1)+"/10").join(" · "),tx:out.map(o=>`[${o.x.st.label}] ${o.g.transcript||o.x.tx||""}`).join("\n"),total,scores:{},corr:out.flatMap(o=>o.g.corrections||[]).slice(0,8)};
 $("#mkBody").innerHTML=`<div class="card"><div class="ring" style="--p:${total*10};--c:${total>=8?"var(--ok)":total>=5?"var(--mid)":"var(--bad)"}"><div><span><b>${total}</b><small>/10</small></span></div></div><div class="fb">Kết quả thi thử</div>
 <div class="crit">${parts.map(p=>`<div class="cr"><div class="h">${p[0]}<span>${p[1].toFixed(1)}/10</span></div>${barH(p[1],10)}</div>`).join("")}</div></div>
 ${out.map(o=>`<div class="card"><span class="tag">${esc(o.x.st.label)}</span> <b style="float:right;color:var(--pk)">${o.g.total}/10</b><div class="qbox" style="font-size:.95rem;text-align:left">${esc(o.x.st.q)}</div>${(()=>{const F=buildFeedback(o.g,o.x.st.task,o.x.tx||"");return F.S.length?`<details class="hint" open><summary>📝 Nhận xét từng câu (${F.S.length} câu)</summary>${fbRows(F)}</details><div class="tx" style="background:#FFF8FB;border-radius:12px;padding:.5rem .7rem;margin-top:8px;font-size:.9rem"><b>✨ Bài nói của em sau khi sửa:</b> ${esc(F.improved)}${F.added.length?" "+F.added.map((a,i)=>addHTML(a,i)).join(" "):""} <button class="fbsay" data-say="${esc(addTxt(F))}">🔊</button></div>`:`<p style="font-size:.85rem;color:#5d4752">(không nghe được)</p>`})()}${o.g.summary_vi?`<div class="tipc">${esc(o.g.summary_vi)}</div>`:""}${(o.g.tips_vi||[]).slice(0,2).map(x=>`<div class="tipc">${esc(x)}</div>`).join("")}<details class="hint"><summary>📖 Bài mẫu</summary><div class="model">${o.x.st.task.m.map((x,i)=>`<p>${o.x.st.k==="p2"?`<span class="tag">${"ARE"[i]}</span> `:""}${esc(x)}</p><p class="v">${esc((o.x.st.task.vi||[])[i]||"")}</p>`).join("")}</div><div class="lis"><button class="pill" data-mkm="${out.indexOf(o)}">🔊 Nghe bài mẫu</button></div></details></div>`).join("")}
 <div class="card"><div class="btnrow">${API&&out.every(o=>o.g.mode==="ai")?`<div class="okc" style="flex:1">✓ Bài thi đã tự gửi về cho cô</div>`:`<button class="btn z" id="mkZalo">💬 Gửi kết quả cho cô</button>`}</div><div class="btnrow"><button class="btn lt" id="mkAgain">↻ Thi lại đề khác</button></div></div>`;
 $("#mkBody").querySelectorAll(".fbsay").forEach(b=>b.onclick=()=>tts(b.dataset.say));document.querySelectorAll("[data-mkm]").forEach(b=>b.onclick=()=>sayList(out[+b.dataset.mkm].x.st.task.m));if($("#mkZalo"))$("#mkZalo").onclick=async()=>{await copy(zaloText([LAST]));toast("Đã copy kết quả – dán vào Zalo cô");setTimeout(()=>window.open(ZALO,"_blank"),700)};$("#mkAgain").onclick=mockIntro;MK=null}
/* ---------- history, comments, send ---------- */
function hpush(h){const H=LS.g("hist",[]);h.t=Date.now();H.unshift(h);LS.s("hist",H.slice(0,100))}
const ico=t=>({"Phát âm":"🗣","Từ vựng":"📚","Âm khó":"👄","Thi thử":"🎓"})[t]||"💬";
async function renderHist(){const H=LS.g("hist",[]);$("#hsList").innerHTML=H.length?H.slice(0,50).map(h=>{const d=new Date(h.t);return `<div class="li"><span class="n">${ico(h.type)}</span><span class="t"><small style="color:var(--mut)">${d.getDate()}/${d.getMonth()+1} ${String(d.getHours()).padStart(2,"0")}:${String(d.getMinutes()).padStart(2,"0")} · ${esc(h.topic)} · ${esc(h.type)}${h.ai?" · 🤖":""}</small><br>${esc(h.q)}</span><span class="s" style="color:var(--pk)">${esc(h.score)}</span></div>`}).join(""):`<div class="empty">Chưa có lượt luyện nào.<br>Vào tab 🏠 Học để bắt đầu nhé!</div>`;
 $("#cmts").innerHTML="";if(!API)return;
 try{const r=await (await fetch(API+"?action=mine&sid="+encodeURIComponent(SID))).json();if(r.rows&&r.rows.length)$("#cmts").innerHTML=r.rows.slice(0,10).map(x=>`<div class="cmt"><b>👩‍🏫 Cô nhận xét</b> <small style="color:var(--mut)">· ${esc(String(x.q).slice(0,60))} · ${esc(x.score)}/10</small><p style="margin:.3rem 0 0">${esc(x.comment)}</p></div>`).join("")}catch(e){}}
async function copy(s){try{await navigator.clipboard.writeText(s);return true}catch(e){const ta=document.createElement("textarea");ta.value=s;document.body.appendChild(ta);ta.select();let ok=false;try{ok=document.execCommand("copy")}catch(x){}ta.remove();return ok}}
function zaloText(list){const d=new Date(),p=x=>String(x).padStart(2,"0");return `🎙️ LUYỆN NÓI B1 · ${name()||"(chưa ghi tên)"}\n`+list.map(L=>`Chủ đề: ${L.topic}\nĐề: ${L.q}\nĐiểm: ${L.total}/10\nBài nói: ${L.tx}${L.corr.length?"\nLỗi: "+L.corr.map(e=>e.wrong+" → "+e.right).join("; "):""}`).join("\n\n")+`\n(${p(d.getHours())}:${p(d.getMinutes())} ${p(d.getDate())}/${p(d.getMonth()+1)}/${d.getFullYear()})`}
function renderMe(){$("#nm").value=name();$("#rost").innerHTML=(D.roster||[]).map(n=>`<button class="pill ${n===name()?"blue":""}" data-pick="${esc(n)}">${esc(n)}</button>`).join("");paintSync();$("#meNote").innerHTML=API?"🤖 Bài trả lời câu hỏi và thi thử <b>tự gửi về cho cô</b> kèm file ghi âm. Nhận xét của cô hiện ở tab 📈 Lịch sử.":"Kết quả gửi cô qua Zalo <b>0779693605</b>."}
$("#nm").oninput=()=>{LS.s("name",$("#nm").value.trim());paintStats()};$("#nm").onchange=()=>logAct("Đổi tên","",name(),null);
$("#sendAll").onclick=async()=>{const H=LS.g("hist",[]).filter(h=>new Date(h.t).toDateString()===new Date().toDateString());if(!H.length){toast("Hôm nay em chưa luyện bài nào");return}
 const ans=H.filter(h=>/^Part|Thi/.test(h.type)),pr=H.filter(h=>h.type==="Phát âm"),vo=H.filter(h=>h.type==="Từ vựng"),sd=H.filter(h=>h.type==="Âm khó");
 const txt=`🎙️ TỔNG KẾT LUYỆN NÓI HÔM NAY · ${name()||"(chưa ghi tên)"}\n🔥 Chuỗi ${streak()} ngày · ${ST.xp} XP\n🗣 Phát âm: ${pr.length} câu${pr.length?" · trung bình "+Math.round(pr.reduce((a,h)=>a+parseInt(h.score),0)/pr.length)+"%":""}\n📚 Từ vựng: ${vo.length} từ nói đúng\n👄 Âm khó: ${sd.map(h=>h.topic+" "+h.score).join(", ")||"chưa luyện"}\n💬 Trả lời câu hỏi / thi thử:\n`+(ans.map(h=>`• ${h.topic} · ${h.q} → ${h.score}\n  “${String(h.tx||"").slice(0,300)}”`).join("\n")||"• (chưa có)");
 await copy(txt);toast("Đã copy tổng kết – dán vào Zalo cô");setTimeout(()=>window.open(ZALO,"_blank"),700)};
/* ---------- PWA install ---------- */
let deferred=null;
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferred=e;if(!LS.g("noInstall",0)){$("#install").hidden=false;$("#installBtn").hidden=false;$("#installTxt").textContent="Mở nhanh như app, có biểu tượng riêng."}});
$("#installBtn").onclick=async()=>{if(!deferred)return;deferred.prompt();await deferred.userChoice;$("#install").hidden=true};
$("#installX").onclick=()=>{$("#install").hidden=true;LS.s("noInstall",1)};
if(/iphone|ipad/i.test(navigator.userAgent)&&!navigator.standalone&&!LS.g("noInstall",0)){$("#install").hidden=false;$("#installTxt").innerHTML="Trên Safari: bấm nút <b>Chia sẻ ⬆️</b> → <b>Thêm vào MH chính</b>."}
if("serviceWorker" in navigator&&location.protocol==="https:")navigator.serviceWorker.register("sw.js").catch(()=>{});
/* ---------- boot ---------- */
if(!SR)$("#noSR").hidden=false;
(async function(){try{D=await (await fetch("data.json?v=11")).json();applyAd()}catch(e){document.body.innerHTML="<p style='padding:2rem'>Không tải được dữ liệu. Em kiểm tra mạng rồi tải lại trang nhé.</p>";return}
 T=D.topics;AUD=D.aud||{};API=(D.api||"").trim();const q=new URLSearchParams(location.search);if(q.get("api"))API=q.get("api");
 if(API){$("#aiBadge").hidden=false;try{const p=await (await fetch(API+"?action=ping")).json();if(!p.ok)throw 0}catch(e){API="";$("#aiBadge").hidden=true}}
 renderHome();checkBadges();if(!name()&&(D.roster||[]).length)pickName();if(!sessionStorage.getItem("spk_open")){sessionStorage.setItem("spk_open",1);logAct("Mở app","","",null)}flushLogs();setInterval(flushLogs,60000);pullSync();setInterval(()=>{if(syncDirty)pushSync()},60000)})();

/* roster name picker */

/* ---------- lưu tiến độ lên máy chủ (Google Sheet của cô) ---------- */
var syncT=null,syncBusy=false,syncDirty=false;
function snap(){return{st:LS.g("st",null),hist:(LS.g("hist",[])||[]).slice(0,100).map(h=>Object.assign({},h,{tx:String(h.tx||"").slice(0,400)})),badges:LS.g("badges",[]),t:Date.now()}}
function queueSync(){syncDirty=true;clearTimeout(syncT);syncT=setTimeout(pushSync,5000)}
async function pushSync(){if(!API||!name()||syncBusy)return;syncBusy=true;syncDirty=false;try{const r=await api({action:"save",sid:SID,name:name(),state:JSON.stringify(snap())},30000);if(r&&r.ok){LS.s("synced",Date.now());paintSync()}else syncDirty=true}catch(e){syncDirty=true}syncBusy=false}
function beaconSync(){if(!API||!name()||!syncDirty)return;try{navigator.sendBeacon(API,new Blob([JSON.stringify({action:"save",sid:SID,name:name(),state:JSON.stringify(snap())})],{type:"text/plain"}));syncDirty=false}catch(e){}}
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="hidden")beaconSync()});addEventListener("pagehide",beaconSync);
const mx=(a,b)=>Math.max(Number(a)||0,Number(b)||0);
function mergeObj(a,b){const o=Object.assign({},a||{});for(const k in (b||{}))o[k]=typeof b[k]==="number"||typeof o[k]==="number"?mx(o[k],b[k]):(o[k]!=null?o[k]:b[k]);return o}
function mergeCloud(c){if(!c||!c.st)return false;const L=ST,C=c.st,before=JSON.stringify([L.xp,L.done,L.days.length,Object.keys(L.prog).length]);
 const M={xp:mx(L.xp,C.xp),done:mx(L.done,C.done),days:[...new Set([...(L.days||[]),...(C.days||[])])].sort(),prog:mergeObj(L.prog,C.prog),cnt:mergeObj(L.cnt,C.cnt),sounds:mergeObj(L.sounds,C.sounds)};
 Object.assign(ST,M);localStorage.setItem("spk_st",JSON.stringify(ST));
 const H=[...(LS.g("hist",[])||[]),...(c.hist||[])],seen=new Set(),H2=H.filter(h=>{const k=h.t+"|"+h.q;if(seen.has(k))return false;seen.add(k);return true}).sort((a,b)=>(b.t||0)-(a.t||0)).slice(0,100);localStorage.setItem("spk_hist",JSON.stringify(H2));
 localStorage.setItem("spk_badges",JSON.stringify([...new Set([...(LS.g("badges",[])||[]),...(c.badges||[])])]));
 return before!==JSON.stringify([ST.xp,ST.done,ST.days.length,Object.keys(ST.prog).length])}
async function pullSync(){if(!API||!name())return;try{const r=await (await fetch(API+"?action=load&name="+encodeURIComponent(name())+"&sid="+encodeURIComponent(SID))).json();if(r&&r.state){const changed=mergeCloud(JSON.parse(r.state));LS.s("synced",Date.now());if(changed){paintStats();try{renderHome()}catch(e){}toast("☁️ Đã khôi phục tiến độ của "+name())}}pushSync()}catch(e){}}
function paintSync(){const el=$("#syncNote");if(!el)return;const t=LS.g("synced",0);el.innerHTML=!API?"":t?`☁️ Tiến độ đã lưu lên máy chủ của cô lúc ${new Date(t).toLocaleTimeString("vi-VN",{hour:"2-digit",minute:"2-digit"})} ${new Date(t).toLocaleDateString("vi-VN")}. Đổi máy/xoá trình duyệt chỉ cần chọn đúng tên là lấy lại.`:"☁️ Chưa lưu lên máy chủ – em chọn tên để lưu tiến độ."}
function setName(n){const old=name();LS.s("name",n);paintStats();if(n&&n!==old){logAct("Đổi tên","",n,null);pullSync()}if($("#nm"))$("#nm").value=n}
function pickName(){const d=document.createElement("div");d.className="pick";d.innerHTML=`<div class="pbox"><div style="font-size:2.2rem">👋</div><b style="font-size:1.15rem">Em là ai?</b><p class="mlbl" style="margin:.3rem 0 1rem">Chọn tên để cô theo dõi tiến độ của em</p><div class="pgrid">${D.roster.map(n=>`<button class="btn" data-pick="${esc(n)}">${esc(n)}</button>`).join("")}</div><button class="pill gray" style="margin-top:12px" data-pick="">Để sau</button></div>`;document.body.appendChild(d)}
document.addEventListener("click",e=>{const b=e.target.closest("[data-pick]");if(!b)return;if(b.dataset.pick){setName(b.dataset.pick);toast("Chào "+b.dataset.pick+" 👋");if($("#rost"))renderMe()}const m=document.querySelector(".pick");if(m)m.remove()});

/* ---------- feedback on the learner's own speech + improved version ---------- */
const UPG=[[/\bvery good\b/gi,"excellent","dùng 1 từ mạnh thay “very good”"],[/\bvery bad\b/gi,"terrible","thay “very bad”"],[/\bvery big\b/gi,"huge","thay “very big”"],[/\bvery small\b/gi,"tiny","thay “very small”"],[/\bvery tired\b/gi,"exhausted","thay “very tired”"],[/\bvery beautiful\b/gi,"stunning","thay “very beautiful”"],[/\bvery interesting\b/gi,"fascinating","thay “very interesting”"],[/\bvery important\b/gi,"essential","thay “very important”"],[/\bvery hot\b/gi,"boiling hot","thay “very hot”"],[/\bvery cold\b/gi,"freezing","thay “very cold”"],[/\bvery funny\b/gi,"hilarious","thay “very funny”"],[/\bvery scared\b/gi,"terrified","thay “very scared”"],[/\bvery angry\b/gi,"furious","thay “very angry”"],[/\bvery crowded\b/gi,"packed","thay “very crowded”"],[/\bvery fun\b/gi,"great fun","tự nhiên hơn “very fun”"],[/\bvery happy\b/gi,"really happy","tự nhiên hơn"],[/\bso so\b/gi,"not bad","“so so” không trang trọng"],[/\bgood for health\b/gi,"good for our health","good for + tính từ sở hữu + health"],[/\bvery delicious\b/gi,"really delicious","“delicious” đã là “rất ngon” → really delicious"],[/\bvery nice\b/gi,"lovely","thay “very nice”"]];
const PROPER=["Vietnam","Viet Nam","Ho Chi Minh City","Saigon","Sai Gon","Hanoi","Ha Noi","Da Nang","Da Lat","Hue","Hoi An","Can Tho","Vung Tau","Nha Trang","Phu Quoc","Ha Long Bay","Sa Pa","Sapa","Ben Thanh Market","Mekong Delta","Tet","English","Vietnamese","Japanese","Korean","Chinese","Japan","Korea","China","Thailand","Singapore","Facebook","TikTok","YouTube","UEH","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday","January","February","March","April","June","July","August","September","October","November","December","Christmas","Lunar New Year","Binh Chanh","District 1","District 7"];
const PROPRE=new RegExp("\\b("+PROPER.map(p=>p.replace(/ /g,"\\s+")).join("|")+")\\b","gi"),PROPMAP=Object.fromEntries(PROPER.map(p=>[p.toLowerCase(),p]));
const properCase=s=>s.replace(PROPRE,m=>PROPMAP[m.toLowerCase().replace(/\s+/g," ")]||m).replace(/\bdistrict (\d+)\b/gi,"District $1");
const MARK=["first of all","firstly","to begin with","secondly","second","thirdly","finally","lastly","last but not least","in conclusion","to sum up","to conclude","for example","for instance","however","in addition","besides","moreover","on the other hand","in my opinion","personally","nowadays","in the future","in my free time","in my spare time","today","yesterday","in the past","after that","then"];
const SUBJ=/^(i|we|they|he|she|you)$/i,NOBRK=/^(and|but|or|because|so|when|if|that|think|thought|know|believe|hope|where|while|before|after|as|than|since|until|said|how|what|why|which|who|feel|guess|mean|sure|whether|once|although|though|then|also|example|instance|opinion|conclusion|addition|personally|firstly|secondly|finally|lastly|besides|moreover|however|all|with|of|to|for|in|on|at)$/i;
const ITV=/^(is|was|has|had|helps?|makes?|gives?|can|will|would|does|did|takes?|costs?|seems?|looks?|brings?|keeps?|means?|depends?|rains?|becomes?|gets?|'s|isn't|wasn't|doesn't|didn't|might|may|should|must)$/i;
function segs(tx){let s=String(tx).replace(/\s+/g," ").trim();if(!s)return[];
 if((s.match(/[.!?]/g)||[]).length>=2||/[.!?]\s+\S/.test(s))return s.replace(/([.!?])\s+/g,"$1\n").split("\n").map(x=>x.trim()).filter(Boolean);
 const W=s.split(" "),out=[];let cur=[];
 for(let i=0;i<W.length;i++){const w=W[i],lw=w.toLowerCase().replace(/[^a-z']/g,""),prev=(cur[cur.length-1]||"").toLowerCase().replace(/[^a-z']/g,""),nx=(W[i+1]||"").toLowerCase();let brk=false;
  const rest=W.slice(i,i+5).join(" ").toLowerCase();const mk=MARK.find(m=>rest===m||rest.startsWith(m+" ")||rest.startsWith(m+","));
  if(cur.length>=3){
   const LIST=/^(first of all|firstly|to begin with|secondly|thirdly|finally|lastly|last but not least|in conclusion|to sum up|to conclude|for example|for instance|however|in addition|moreover|on the other hand)$/;
   const sub=cur.map(x=>x.toLowerCase()).lastIndexOf(cur.map(x=>x.toLowerCase()).filter(x=>/^(when|if|while|although|though|before|once|unless)$/.test(x)).pop());const inSub=sub>=0&&sub<=3&&cur.length-sub<=7;const head=cur.join(" ").toLowerCase().replace(/,/g,"");const lead=MARK.includes(head)||/^(in|on|at|every|last|this|next|during|after|before) (\w+ )?(\w+ )?\w+$/.test(head)&&cur.length<=4;
   if(mk&&LIST.test(mk))brk=true;
   else if(mk&&mk!=="second"){const after=W.slice(i+mk.split(" ").length,i+mk.split(" ").length+1).join("").toLowerCase().replace(/,/,"");brk=SUBJ.test(after)&&!NOBRK.test(prev)}
   else if(cur.length>=4&&/^(last|every|on|in|at|this|next)$/.test(lw)&&SUBJ.test((W[i+2]||"").replace(/,/,""))&&/^(week|weekend|month|year|summer|winter|sunday|saturday|monday|tuesday|wednesday|thursday|friday|night|holiday|morning|evening|afternoon|time|tet|day)$/i.test(W[i+1]||"")&&!NOBRK.test(prev))brk=true;
   else if(SUBJ.test(lw)&&!inSub&&!lead&&!NOBRK.test(prev)&&!/^(to|of|for|about|like|than|me|you|us|him|her|them)$/.test(prev))brk=true;
   else if(lw==="it"&&ITV.test(nx.replace(/[^a-z']/g,""))&&!NOBRK.test(prev)&&!/^(to|of|for|about|like|than|make|makes|find|think|love|like|enjoy|do|did)$/.test(prev))brk=true;
   else if(lw==="there"&&/^(is|are|was|were)$/.test(nx)&&!NOBRK.test(prev))brk=true;
   else if(lw==="my"&&/^(hometown|city|village|house|family|favourite|favorite|mother|father|mom|dad|brother|sister|friends?|parents|job|dream|teacher)$/i.test(nx)&&/^(is|are|was|were|has|have|lives?|works?|likes?|loves?)$/.test((W[i+2]||"").toLowerCase())&&!NOBRK.test(prev)&&!/^(to|of|for|about|with|like|than|in|at|on|from|and|visit|visited|see|saw|love|like|miss|meet|met|help|helped|tell|told|ask|asked|call|called)$/.test(prev))brk=true;}
  if(cur.length>=30&&/^(and|but|so|i|we|they|he|she|it)$/.test(lw))brk=true;
  if(brk){out.push(cur.join(" "));cur=[]}cur.push(w)}
 if(cur.length)out.push(cur.join(" "));return out}
const COMMA=/^(in my free time|in my spare time|in the future|first of all|firstly|to begin with|secondly|thirdly|finally|lastly|last but not least|in conclusion|to sum up|to conclude|for example|for instance|however|in addition|besides|moreover|on the other hand|in my opinion|personally|nowadays|after that)\b(?!,)/i;
const cap=s=>{s=String(s).trim();if(!s)return s;s=s.replace(COMMA,"$1,");s=s.charAt(0).toUpperCase()+s.slice(1);s=s.replace(/\bi\b/g,"I").replace(/\bi'(m|ve|ll|d)\b/g,"I'$1").replace(/([.!?]) ([a-z])/g,(m,p,c)=>p+" "+c.toUpperCase());s=properCase(s).replace(/\b(friend|sister|brother|teacher|name|mother|father|cousin|classmate|roommate|neighbour) is (lan|mai|nam|hoa|linh|minh|trang|nhan|phuc|huy|tuan|hung|long|thao|ngoc|vy|anh|duy|khoa|quan|hieu|tam|thu|hanh|ha|my|nhi|giang|dung|son|binh|bao|khanh)\b/gi,(m,a,n)=>a+" is "+n[0].toUpperCase()+n.slice(1)).replace(/\b(my name is|call me|i'm|i am) ([a-z])(\w+)\b(?= *[.,]|$)/gi,(m,a,c,r)=>/^(i'm|i am)$/i.test(a)&&!/^(nam|lan|mai|hoa|linh|minh|an|trang|nhan|phuc|huy|tuan|hung|long)$/i.test(c+r)?m:a+" "+c.toUpperCase()+r).replace(/\s+([.,!?])/g,"$1").replace(/,([.!?])$/,"$1");return /[.!?]$/.test(s)?s:s+"."};
function fixSeg(o){let s=" "+String(o).trim()+" ",notes=[],up=0;
 G.forEach(([re,fix,why])=>{s=s.replace(re,m=>{const r=fix(m);if(r.toLowerCase()!==m.toLowerCase())notes.push({t:"g",m:`“${m.trim()}” → “${r.trim()}”: ${why}`});return r})});
 UPG.forEach(([re,r,why])=>{if(up>=2)return;s=s.replace(re,m=>{if(up>=2)return m;up++;notes.push({t:"u",m:`“${m}” → “${r}”: ${why}`});return r})});
 s=s.replace(/\band then (i|we|they|he|she|my)\b/gi,(m,w)=>{notes.push({t:"u",m:"“and then” → “After that,”: tách câu, nối ý tự nhiên hơn"});return ". After that, "+w});
 s=s.replace(/\b(\w+) \1\b/gi,(m,w)=>{if(/^(that|had|very)$/i.test(w)&&!/^very$/i.test(w))return m;notes.push({t:"g",m:`Bỏ từ lặp “${w} ${w}”`});return w});
 s=s.replace(/\b(um+|uh+|er+|ah+|you know)\b,?\s*/gi,m=>{notes.push({t:"f",m:`Bỏ từ đệm “${m.trim().replace(/,$/,"")}”`});return""});
 return {original:String(o).trim(),better:cap(s.replace(/\s+/g," ")),notes,note_vi:notes.map(n=>(n.t==="g"?"🔧 ":n.t==="u"?"⬆️ ":n.t==="t"?"🕘 ":"✂️ ")+n.m).join("\n")}}
function wdiff(a,b){const A=a.split(/\s+/).filter(Boolean),B=b.split(/\s+/).filter(Boolean),n=A.length,m=B.length,L=Array.from({length:n+1},()=>new Array(m+1).fill(0));const k=w=>w.toLowerCase().replace(/[^a-z0-9']/g,"");
 for(let i=n-1;i>=0;i--)for(let j=m-1;j>=0;j--)L[i][j]=k(A[i])===k(B[j])?L[i+1][j+1]+1:Math.max(L[i+1][j],L[i][j+1]);
 let i=0,j=0,o=[];while(i<n&&j<m){if(k(A[i])===k(B[j])){o.push(esc(B[j]));i++;j++}else if(L[i+1][j]>=L[i][j+1])o.push(`<del>${esc(A[i++])}</del>`);else o.push(`<ins>${esc(B[j++])}</ins>`)}
 while(i<n)o.push(`<del>${esc(A[i++])}</del>`);while(j<m)o.push(`<ins>${esc(B[j++])}</ins>`);return o.join(" ")}
const PASTMK=/\b(last (week|weekend|month|year|summer|winter|night|holiday|time|trip|tet|sunday|saturday|monday|tuesday|wednesday|thursday|friday)|yesterday|\d+ (days|weeks|months|years) ago|ago|in 20[012]\d|when i was (a child|young|little|a kid|a student))\b/i;
const PRESMK=/\b(usually|often|always|every (day|week|weekend|morning|evening|year|summer)|nowadays|now|today|in my opinion|i think|i believe|in the future|i hope|i want|in conclusion|generally|these days)\b/i;
function pastify(x){let s=x.better,ch=[];
 s=s.replace(new RegExp("\\b(I|we|they|he|she|you|my \\w+|people|everyone|everybody|we all|and|then|also) ("+VB+"|goes|has|does|takes|makes|gets|likes|loves)\\b(?! (to|ing))","gi"),(m,a,v)=>{if(/^(and|then|also)$/i.test(a)&&!/\b(I|we|they|he|she)\b/i.test(s))return m;const p=PAST[v.toLowerCase()];if(!p)return m;ch.push(v+"→"+p);return a+" "+p});
 s=s.replace(/\b(it|this|that|the \w+|everything|everyone|he|she|my \w+) is\b/gi,(m,a)=>{ch.push("is→was");return a+" was"}).replace(/\b(we|they|you|people|the \w+s|my \w+s) are\b/gi,(m,a)=>{ch.push("are→were");return a+" were"}).replace(/\bI am\b/g,()=>{ch.push("am→was");return"I was"})
  .replace(/\b(it|this|that|the \w+|he|she) (doesn't|does not)\b/gi,(m,a)=>a+" didn't").replace(/\bthere (is|are)\b/gi,(m,v)=>{ch.push(v+"→"+(v==="is"?"was":"were"));return"there "+(v.toLowerCase()==="is"?"was":"were")});
 if(ch.length){x.better=s;x.notes.push({t:"t",m:"Đang kể chuyện quá khứ → chia quá khứ ("+[...new Set(ch)].slice(0,4).join(", ")+")"});x.note_vi=(x.note_vi?x.note_vi+"\n":"")+"🕘 "+x.notes[x.notes.length-1].m}}
function buildFeedback(g,t,tx){
 const ai=!!(g.sentences&&g.sentences.length);let S=ai?g.sentences.map(x=>({original:x.original||"",better:x.better||x.original||"",note_vi:x.note_vi||"",notes:[]})):segs(g.transcript||tx).map(fixSeg);
 if(!ai){let past=false;S.forEach(x=>{const b=x.better;if(PASTMK.test(b))past=true;else if(PRESMK.test(b))past=false;if(past)pastify(x)})}
 let improved=g.improved||"",added=[];
 if(!improved){improved=S.map(x=>x.better).join(" ");const low=" "+improved.toLowerCase()+" ";
  const F=(k,frame,hint)=>added.push({k,s:frame,hint,frame:true});
  if(t.k==="v1"){if(!RE_R.test(low)&&!RE_E.test(low))F("Reason","… because …","thêm 1 lý do hoặc ví dụ")}
  else if(t.k==="sol"){if(!/\b(best|should|in my opinion|i (would )?(choose|recommend|suggest))\b/i.test(low))F("Choice","In my opinion, the best option is to …","phương án em chọn");if(!RE_R.test(low))F("Reason","This is because …","lý do chọn");if(!/\b(but|however)\b/i.test(low))F("Why not the other two options","… sounds good, but …","vì sao không chọn 2 phương án kia")}
  else if(t.k==="p2"){if(!RE_R.test(low))F("Reason","The main reason is that …","lý do vì sao em trả lời như vậy");if(!RE_E.test(low))F("Example","For example, …","1 ví dụ / trải nghiệm thật của em")}
  else if(t.k==="p3"){const FR=["Today I’d like to talk about … I will focus on three main points.","First of all, …","Secondly, …","Finally, …","In conclusion, …"];P3R.forEach(([l,re],i)=>{if(!re.test(low))F(l,FR[i]||"…",l)})}
  else if(t.k==="p1"){const FR=["My name is …","I come from …","I am a student at … / I work as …","In my free time, I enjoy …","In the future, I hope to …"];P1R.forEach(([l,re],i)=>{if(!re.test(low))F(l,FR[i]||"…",l)})}}
 const cnt={g:0,u:0,t:0};S.forEach(x=>(x.notes||[]).forEach(n=>{if(cnt[n.t]!=null)cnt[n.t]++}));if(ai)cnt.g=S.filter(x=>x.note_vi).length;
 return {S,improved,added,cnt,ai}}
function fbRows(fb){return fb.S.map((x,i)=>{const changed=x.better&&x.better.replace(/\W/g,"").toLowerCase()!==String(x.original).replace(/\W/g,"").toLowerCase();
  return `<div class="fbs"><span class="fbn">${i+1}</span><div style="flex:1"><div class="fbo">${changed?wdiff(String(x.original),x.better):esc(cap(String(x.original)))} <button class="fbsay" data-say="${esc(x.better||x.original)}" aria-label="Nghe câu đúng">🔊</button></div>${x.note_vi?`<div class="fbx">💡 ${esc(x.note_vi)}</div>`:changed?"":`<div class="fbk">✓ Câu này ổn</div>`}</div></div>`}).join("")}
async function fillAdds(FB,t,topic,tx,g){const fr=FB.added.filter(a=>a.frame);if(!fr.length||!API)return;
 const box=$("#anRes");box.querySelectorAll("mark.frm").forEach(m=>m.classList.add("ld"));
 try{const r=await api({action:"suggest",kind:t.k,q:t.q,transcript:FB.improved||tx,need:fr.map(a=>a.k)},30000);
  const L=(r&&r.add)||[];fr.forEach((a,i)=>{if(L[i]){a.s=String(L[i]);a.frame=false;a.ai=true}});
  FB.added.forEach((a,i)=>{const m=box.querySelector(`mark[data-add="${i}"]`);if(m){m.outerHTML=addHTML(a,i)}});
  if(L.length)toast("✨ Đã gợi ý phần còn thiếu theo ý của em")}catch(e){}
 box.querySelectorAll("mark.ld").forEach(m=>m.classList.remove("ld"))}
function addHTML(a,i){a=typeof a==="string"?{s:a}:a;return `<mark class="add${a.frame?" frm":""}" data-add="${i}">${esc(a.s)}${a.frame&&a.hint?`<small> (${esc(a.hint)})</small>`:""}</mark>`}
const addTxt=fb=>[fb.improved,...fb.added.filter(a=>typeof a==="string"||!a.frame).map(a=>typeof a==="string"?a:a.s)].join(" ");
function feedbackHTML(fb,ai){if(!fb.S.length)return"";const rows=fbRows(fb);
 const full=esc(fb.improved)+(fb.added.length?" "+fb.added.map((a,i)=>addHTML(a,i)).join(" "):"");
 return `<div class="card"><b>📝 Nhận xét trên bài nói của em</b>${fb.cnt?`<div class="fbsum"><span class="c-g">🔧 ${fb.cnt.g} lỗi đã sửa</span>${fb.ai?"":`<span class="c-u">⬆️ ${fb.cnt.u} chỗ nâng cấp</span>${fb.cnt.t?`<span class="c-t">🕘 ${fb.cnt.t} câu sửa thì</span>`:""}`}${fb.added.length?`<span class="c-a">➕ ${fb.added.length} ý gợi ý</span>`:""}</div>`:""}<p class="mlbl" style="text-align:left;margin:.2rem 0 .4rem"><del>gạch đỏ</del> = bỏ/sai · <ins>xanh</ins> = sửa/thêm${ai?" · 🤖 AI nhận xét":""}</p>${rows}</div>
 <div class="card"><b>✨ Bài nói của em sau khi sửa</b><p class="mlbl" style="text-align:left;margin:.2rem 0 .5rem">Giữ ý của em, đã sửa lỗi và nâng cấp từ${fb.added.length?" · <mark class='add'>phần tô vàng</mark> là phần em còn thiếu – gợi ý theo đúng ý em đã nói, em nói lại bằng ý của mình nhé":""}.</p>
 <p class="imp">${full}</p><div class="lis"><button class="pill" id="fbSay">🔊 Nghe bản đã sửa</button><button class="pill blue" id="fbPron">🗣 Luyện đọc bản này</button><button class="pill gray" id="fbCopy">📋 Copy</button></div></div>`}
