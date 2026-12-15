/* Speak B1 · Ms. Ngọc Huyền */
"use strict";
const $=s=>document.querySelector(s),esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const LS={g(k,d){try{const v=localStorage.getItem("spk_"+k);return v==null?d:JSON.parse(v)}catch(e){return d}},s(k,v){try{localStorage.setItem("spk_"+k,JSON.stringify(v))}catch(e){}}};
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
async function api(body){const r=await fetch(API,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify(body)});return r.json()}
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
const PAST={go:"went",play:"played",visit:"visited",have:"had",eat:"ate",buy:"bought",see:"saw",take:"took",come:"came",do:"did",watch:"watched",meet:"met",travel:"travelled"};
const G=[
[/\b(i|we|they|you|he|she) (am|is|are) agree\b/gi,m=>m.replace(/ (am|is|are) agree/i," agree"),"“agree” là động từ, không dùng am/is/are phía trước."],
[/\bi very (like|love|enjoy|want)\b/gi,m=>m.replace(/very (\w+)/i,"really $1"),"Không nói “I very like”. Dùng “I really like…” hoặc “I like … very much”."],
[/\b(he|she|it|my (mother|father|mom|dad|brother|sister|friend|teacher)) (like|go|play|live|have|want|work|study|watch|do|love|enjoy|help|teach|cook)\b/gi,m=>m.replace(/(\w+)$/,w=>({have:"has",do:"does",go:"goes",watch:"watches",teach:"teaches",study:"studies"})[w.toLowerCase()]||w+"s"),"Chủ ngữ số ít (he/she/it…) ở hiện tại đơn: động từ thêm -s/-es."],
[/\bmore (better|worse|bigger|easier|happier|cheaper|faster|larger|older)\b/gi,m=>m.replace(/more /i,""),"Tính từ đã ở dạng so sánh hơn, không thêm “more”."],
[/\blisten music\b/gi,()=>"listen to music","listen + to + danh từ."],[/\bdiscuss about\b/gi,()=>"discuss","“discuss” không đi với “about”."],
[/\bgo to home\b/gi,()=>"go home","“go home” – không có “to”."],[/\breturn back\b/gi,()=>"return","“return” đã có nghĩa là quay lại."],
[/\bmake (my |the )?homework\b/gi,m=>m.replace(/make/i,"do"),"Dùng “do homework”."],[/\bin (the )?weekends?\b/gi,()=>"at the weekend / on weekends","Giới từ với weekend: at the weekend / on weekends."],
[/\b(can|could|must|should|will|would) to (\w+)\b/gi,m=>m.replace(/ to /i," "),"Sau can/must/should/will… dùng động từ nguyên mẫu, không có “to”."],
[/\b(want|wants|need|needs|would like|plan|hope|decide) (go|play|visit|try|live|buy|travel|learn|study|work|see|move|become|take|improve)\b/gi,m=>m.replace(/ (\w+)$/," to $1"),"want / would like / hope… + to + V."],
[/\benjoy (to )?(go|play|watch|read|cook|travel|swim|listen|spend|walk)\b/gi,m=>m.replace(/enjoy (to )?(\w+)/i,(a,b,v)=>"enjoy "+(v==="swim"?"swimm":v.endsWith("e")?v.slice(0,-1):v)+"ing"),"enjoy + V-ing."],
[/\bpeople is\b/gi,()=>"people are","“people” là số nhiều → are."],[/\binformations\b/gi,()=>"information","“information” không đếm được."],[/\badvices\b/gi,()=>"advice","“advice” không đếm được."],
[/\bmarried with\b/gi,()=>"married to","be married to somebody."],[/\bi am (live|work|study|play|go|like|love)\b/gi,m=>m.replace(/am /i,""),"Không dùng “am” trước động từ thường: I live / I work…"],
[/\bthere (is|has) (many|a lot of|lots of)\b/gi,m=>m.replace(/(is|has)/i,"are"),"Danh từ số nhiều → there are."],[/\bi am (interesting|boring|exciting)\b/gi,m=>m.replace(/ing$/i,"ed"),"Người cảm thấy → -ed (interested, bored, excited)."],
[/\binteresting in\b/gi,()=>"interested in","be interested in."],
[/\b(last (week|weekend|month|year|summer|sunday|saturday|night|holiday|trip|time)|yesterday),? (i|we|my \w+|they) (go|play|visit|have|eat|buy|see|take|come|do|watch|meet|travel)\b/gi,m=>m.replace(/(\w+)$/,w=>PAST[w.toLowerCase()]||w),"Có mốc quá khứ (last…, yesterday) → động từ chia quá khứ."],
[/\bfor example,? like\b/gi,()=>"for example,","Dùng “for example, + câu” hoặc “such as + danh từ”."],[/\bi (has|does) /gi,m=>m.replace(/has/i,"have").replace(/does/i,"do"),"Chủ ngữ I → have / do."],
[/\ba (hour|honest|apple|interesting|old|amazing|important|easy|english)\b/gi,m=>m.replace(/^a /i,"an "),"Trước nguyên âm dùng “an”."]];
const goalOf=k=>k==="p3"?[180,240]:k==="p1"?[90,120]:[40,60];
let AN={secs:0,r:null,blob:null},anBackTo="list",anTopic=null;
function openAns(task,topic,back){curTask=task;anTopic=topic;anBackTo=back;renderAns();show("ans")}
$("#anBack").onclick=()=>{if(anBackTo==="list")renderList();if(anBackTo==="p1")renderP1();show(anBackTo)};
function hintFor(t){if(t.k==="p1")return `<ol class="ql">${D.p1.qs.map(q=>`<li>${esc(q)}</li>`).join("")}</ol><p style="font-size:.88rem">${esc(D.p1.tpl)}</p>`;
 return (t.k==="p3"?`<div class="are"><div class="cA"><b>MỞ BÀI</b>Today I’d like to talk about… I will focus on three points: ${esc(t.pts.join(", "))}.</div><div class="cR"><b>3 Ý</b>First of all,… Secondly,… Finally,… (mỗi ý + lý do / ví dụ)</div><div class="cE"><b>KẾT BÀI</b>In conclusion,…</div></div>`:`<div class="are"><div class="cA"><b>A · Answer</b>Trả lời thẳng câu hỏi.</div><div class="cR"><b>R · Reason</b>The reason is that… / This is because…</div><div class="cE"><b>E · Example</b>For example,… / For instance, last weekend…</div></div>`)+(anTopic?`<div class="chips" style="margin-top:8px">${anTopic.vocab.map(v=>`<span>${esc(v[0])}</span>`).join("")}</div>`:"")}
function renderAns(){const t=curTask,g=goalOf(t.k);$("#anH").textContent=t.k==="p1"?"👋 Part 1":"💬 Trả lời câu hỏi";
 $("#anTag").textContent=t.k==="p3"?"Part 3 · thuyết trình 3–4 phút":t.k==="p1"?"Part 1 · giới thiệu bản thân · 1,5–2 phút":"Part 2 · "+(anTopic?anTopic.name:"")+" · 40–60 giây";$("#anQ").textContent=t.q;
 $("#anHint").innerHTML=hintFor(t);$("#anGoal").textContent="Mục tiêu "+(t.k==="p3"?"3–4 phút":t.k==="p1"?"1,5–2 phút":"40–60 giây");$("#anBar").style.width="0";$("#anTimer").textContent="0:00";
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
 const need=t.k==="p3"?[150,90]:t.k==="p1"?[90,50]:[45,25];let f=n>=need[0]?2:n>=need[1]?1:0;const wpm=dur>5?Math.round(n/dur*60):0;
 let fm=`${n} từ${dur>5?` · ${fmt(dur)} · ${wpm} từ/phút`:""}. `+(f<2?(t.k==="p3"?"Part 3 nên nói 3–4 phút, mỗi ý có lý do + ví dụ.":t.k==="p1"?"Part 1 nên nói khoảng 2 phút.":"Mỗi câu Part 2 nên khoảng 50–80 từ."):"Độ dài tốt.");if(wpm&&wpm<70){fm+=" Hơi chậm – nói liền mạch hơn.";if(f===2)f=1}
 C.push(["fluency","⏱ Độ dài & trôi chảy",f,fm]);
 let s,sm;
 if(t.k==="p3"||t.k==="p1"){const RR=t.k==="p3"?P3R:P1R;const hit=RR.map(([l,re])=>[l,re.test(tx)]),c=hit.filter(x=>x[1]).length;s=c>=5?2:c>=3?1:0;sm=hit.map(([l,h])=>(h?"✓ ":"✗ ")+l).join(" · ");
  if(t.k==="p3"){const M={"Mở bài":`“Today I’d like to talk about … I will focus on three points: ${t.pts.join(", ")}.”`,"Ý 1":`“First of all, ${t.pts[0]} is very important…”`,"Ý 2":`“Secondly, ${t.pts[1]} matters…”`,"Ý 3":`“Finally, ${t.pts[2]} is essential…”`,"Kết bài":"“In conclusion, …” – tóm lại 3 ý."};hit.forEach(([l,h])=>{if(!h)tips.push("Thêm "+l+": "+M[l])})}
  else hit.forEach(([l,h])=>{if(!h)tips.push("Em chưa nói về: "+l)})}
 else{const a=(t.kw||[]).some(k=>low.includes(" "+k))||n>=6,re=RE_R.test(tx),e=RE_E.test(tx);const c=[a,re,e].filter(Boolean).length;s=c===3?2:c===2?1:0;sm=`${a?"✓":"✗"} Answer · ${re?"✓":"✗"} Reason · ${e?"✓":"✗"} Example`;if(!a)tips.push("Câu đầu trả lời thẳng câu hỏi, ví dụ: “"+t.m[0]+"”");if(!re)tips.push("Thêm lý do: “The reason is that… / This is because…”");if(!e)tips.push("Thêm ví dụ cụ thể: “For example, last weekend… / every Saturday…”")}
 C.push(["structure",t.k==="p3"?"🧱 Bố cục 1–3–1":t.k==="p1"?"🧱 Đủ ý Part 1":"🧱 Bố cục A–R–E",s,sm]);
 const pool=topic?[...topic.vocab.map(v=>v[0]),...(topic.extra||[])]:[];const used=pool.filter(v=>low.includes(" "+v.toLowerCase())),ttr=n?new Set(w).size/n:0;const v=t.k==="p1"?(ttr>.5&&n>40?2:1):used.length>=3&&ttr>.45?2:used.length>=1?1:0;
 C.push(["vocabulary","📚 Từ vựng",v,t.k==="p1"?"Đa dạng từ: "+Math.round(ttr*100)+"%":used.length?"Đã dùng: "+used.join(", "):"Chưa dùng từ nào của chủ đề."]);
 const errs=[];G.forEach(([re,fix,why])=>{tx.replace(re,m=>{errs.push({wrong:m,right:fix(m),why_vi:why});return m})});const gr=errs.length===0?2:errs.length<=2?1:0;
 C.push(["grammar","✍️ Ngữ pháp",gr,errs.length?errs.length+" lỗi cần sửa (xem bên dưới).":"Không thấy lỗi thường gặp 👍"]);
 const ac=r&&r.confs&&r.confs.length?r.confs.reduce((a,b)=>a+b,0)/r.confs.length:0;let cl,cm;if(ac){cl=ac>=.85?2:ac>=.7?1:0;cm=`Máy nghe rõ ~${Math.round(ac*100)}%. `+(cl<2?"Nói rõ âm cuối -s, -ed, -t; luyện thêm mục 👄 Âm khó.":"Phát âm rõ!")}else{cl=n>=need[1]?1:0;cm="Luyện phần 🗣 Phát âm để máy kiểm tra từng từ."}
 C.push(["pronunciation","🗣 Phát âm & độ rõ",cl,cm]);
 return {mode:"local",scores:Object.fromEntries(C.map(c=>[c[0],c[2]])),notes:Object.fromEntries(C.map(c=>[c[0],c[3]])),total:C.reduce((a,c)=>a+c[2],0),corrections:errs,tips_vi:tips,used,transcript:tx}}
const CRIT=[["fluency","⏱ Độ dài & trôi chảy"],["structure","🧱 Bố cục"],["vocabulary","📚 Từ vựng"],["grammar","✍️ Ngữ pháp"],["pronunciation","🗣 Phát âm"]];
async function gradeAns(){const tx=$("#anTx").value.trim(),t=curTask,topic=anTopic;
 if(API&&AN.blob){$("#anRes").innerHTML=`<div class="card" style="text-align:center"><div class="spin"></div><b>🤖 AI đang nghe và chấm bài của em…</b><p class="mlbl">Khoảng 10–30 giây</p></div>`;$("#anRes").scrollIntoView({behavior:"smooth"});
  try{const res=await api({action:"grade",sid:SID,name:name(),topic:topic?topic.name:"Part 1",kind:t.k,q:t.q,transcript:tx,secs:AN.secs,mime:AN.blob.type,audio:await b64(AN.blob)});
   if(res&&!res.error&&res.scores){res.mode="ai";return showResult(res,t,topic,tx)}toast("AI chưa chấm được – máy chấm tạm"+(res&&res.error?": "+String(res.error).slice(0,60):""))}catch(e){toast("Không kết nối được máy chấm AI – máy chấm tạm")}}
 if(!tx){$("#anRes").innerHTML="";$("#anEditBox").open=true;return}
 showResult(localGrade(t,tx,AN.secs,AN.r,topic),t,topic,tx)}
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
 ${(g.corrections||[]).length?`<div class="card"><b>🛠 Sửa lỗi</b>${g.corrections.map(c=>`<div class="fix"><s>${esc(c.wrong)}</s> → <ins>${esc(c.right)}</ins><small>${esc(c.why_vi)}</small></div>`).join("")}</div>`:""}
 <div class="card"><b>💡 Gợi ý nâng cấp</b>${(g.tips_vi||[]).length?g.tips_vi.map(x=>`<div class="tipc">${esc(x)}</div>`).join(""):`<div class="okc">Bố cục đầy đủ – rất tốt!</div>`}
 ${(g.better_words||[]).length?`<div class="chips" style="margin-top:10px">${g.better_words.map(b=>`<span class="u" data-sayw="${esc(b.word)}">🔊 ${esc(b.word)} – ${esc(b.vi)}</span>`).join("")}</div>`:topic?`<div class="chips" style="margin-top:10px">${(g.used||[]).map(x=>`<span class="u">✓ ${esc(x)}</span>`).join("")}${topic.vocab.map(v=>v[0]).filter(x=>!(g.used||[]).includes(x)).map(x=>`<span>${esc(x)}</span>`).join("")}</div>`:""}</div>
 <div class="card"><b>📖 Bài mẫu</b><div class="model">${t.m.map((x,i)=>`<p>${t.k==="p2"?`<span class="tag">${"ARE"[i]}</span> `:""}${esc(x)}</p><p class="v">${esc((t.vi||[])[i]||"")}</p>`).join("")}</div><div class="lis"><button class="pill" id="anModel">🔊 Nghe bài mẫu</button></div></div>
 ${ai?"":`<div class="card"><b>🤖 Nhờ AI chữa chi tiết</b><p class="mlbl" style="margin:.3rem 0 0;text-align:left">Đề và bài nói đã soạn sẵn thành câu lệnh – bấm để mở rồi gửi.</p><div class="btnrow"><a class="btn" target="_blank" rel="noopener" href="https://chatgpt.com/?q=${encodeURIComponent(aiPrompt(t,tx))}">ChatGPT</a><a class="btn lt" target="_blank" rel="noopener" href="https://gemini.google.com/app">Gemini</a></div></div>`}
 <div class="card"><b>📤 ${ai?"Bài đã tự gửi về cho cô ✓":"Gửi cô"}</b>${ai?`<p class="mlbl" style="text-align:left;margin:.3rem 0 0">Cô sẽ nghe file ghi âm và nhận xét – xem ở tab 📈 Lịch sử.</p>`:`<div class="btnrow"><button class="btn z" id="anZalo">💬 Gửi kết quả qua Zalo</button></div>`}<div class="btnrow" style="margin-top:8px"><button class="btn lt" id="anDl" ${AN.blob?"":"disabled"}>⬇️ Tải ghi âm</button><button class="btn lt" id="anAgain">↻ Nói lại</button></div></div>`;
 if(AN.blob)$("#anPlay").src=URL.createObjectURL(AN.blob);
 $("#anModel").onclick=()=>{sayList(t.m);logAct("Nghe bài mẫu",topic?topic.name:"Part 1",t.q,null)};const impAll=[FB.improved,...FB.added].join(" ");if($("#fbSay"))$("#fbSay").onclick=()=>tts(impAll,1);
 if($("#fbCopy"))$("#fbCopy").onclick=async()=>{await copy(impAll);toast("Đã copy bài đã sửa")};
 if($("#fbPron"))$("#fbPron").onclick=()=>{const L=impAll.replace(/([.!?])\s+/g,"$1\n").split("\n").filter(x=>x.trim().length>2);logAct("Luyện bài đã sửa",topic?topic.name:"Part 1",t.q,null);openPron(L.map((x,j)=>({s:x,v:"",key:"imp-"+Date.now()+"-"+j,topic:topic?topic.name:"Part 1"})),"✨ Bài của em đã sửa","ans")};$("#anAgain").onclick=()=>{renderAns();window.scrollTo(0,0)};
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
 $("#mkBody").innerHTML=`${mockBar()}<div class="card"><div style="text-align:center"><span class="tag">${esc(st.label)}</span></div><div class="qbox">${esc(st.q)}</div>${st.prep?`<div class="mlbl">3 ý gợi ý: ${esc(st.task.pts.join(" · "))}</div>`:""}<div class="bigt" id="mkBig">…</div><div class="mlbl" id="mkLbl">Nghe đề…</div>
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
 const p2=out.filter(o=>o.x.st.k==="p2"),avg=a=>a.length?a.reduce((s,o)=>s+o.g.total,0)/a.length:0;
 const parts=[["Part 1",avg(out.filter(o=>o.x.st.k==="p1"))],["Part 2",avg(p2)],["Part 3",avg(out.filter(o=>o.x.st.k==="p3"))]],total=Math.round(parts.reduce((s,p)=>s+p[1],0)/3*10)/10;
 ST.cnt.mock=(ST.cnt.mock||0)+1;addXP(50,null,0);hpush({type:"Thi thử",topic:"3 phần",q:"Bài thi thử 11 phút",score:total+"/10",tx:out.map(o=>o.x.st.label+": "+(o.g.transcript||o.x.tx||"")).join(" | ")});
logAct("Thi thử","3 phần",parts.map(p=>p[0]+" "+p[1].toFixed(1)).join(", "),total+"/10");
 LAST={topic:"THI THỬ",q:parts.map(p=>p[0]+": "+p[1].toFixed(1)+"/10").join(" · "),tx:out.map(o=>`[${o.x.st.label}] ${o.g.transcript||o.x.tx||""}`).join("\n"),total,scores:{},corr:out.flatMap(o=>o.g.corrections||[]).slice(0,8)};
 $("#mkBody").innerHTML=`<div class="card"><div class="ring" style="--p:${total*10};--c:${total>=8?"var(--ok)":total>=5?"var(--mid)":"var(--bad)"}"><div><span><b>${total}</b><small>/10</small></span></div></div><div class="fb">Kết quả thi thử</div>
 <div class="crit">${parts.map(p=>`<div class="cr"><div class="h">${p[0]}<span>${p[1].toFixed(1)}/10</span></div>${barH(p[1],10)}</div>`).join("")}</div></div>
 ${out.map(o=>`<div class="card"><span class="tag">${esc(o.x.st.label)}</span> <b style="float:right;color:var(--pk)">${o.g.total}/10</b><div class="qbox" style="font-size:.95rem;text-align:left">${esc(o.x.st.q)}</div><p style="font-size:.85rem;color:#5d4752">${esc(o.g.transcript||o.x.tx||"(không nghe được)")}</p>${o.g.summary_vi?`<div class="tipc">${esc(o.g.summary_vi)}</div>`:""}${(o.g.corrections||[]).slice(0,4).map(c=>`<div class="fix"><s>${esc(c.wrong)}</s> → <ins>${esc(c.right)}</ins><small>${esc(c.why_vi)}</small></div>`).join("")}${(o.g.tips_vi||[]).slice(0,2).map(x=>`<div class="tipc">${esc(x)}</div>`).join("")}${o.g.improved?`<div class="tx" style="background:#FFF8FB;border-radius:12px;padding:.5rem .7rem;margin-top:8px;font-size:.88rem"><b>✨ Bản nâng cấp của em:</b> ${esc(o.g.improved)}</div>`:""}<details class="hint"><summary>📖 Bài mẫu</summary><div class="model">${o.x.st.task.m.map((x,i)=>`<p>${o.x.st.k==="p2"?`<span class="tag">${"ARE"[i]}</span> `:""}${esc(x)}</p><p class="v">${esc((o.x.st.task.vi||[])[i]||"")}</p>`).join("")}</div><div class="lis"><button class="pill" data-mkm="${out.indexOf(o)}">🔊 Nghe bài mẫu</button></div></details></div>`).join("")}
 <div class="card"><div class="btnrow">${API&&out.every(o=>o.g.mode==="ai")?`<div class="okc" style="flex:1">✓ Bài thi đã tự gửi về cho cô</div>`:`<button class="btn z" id="mkZalo">💬 Gửi kết quả cho cô</button>`}</div><div class="btnrow"><button class="btn lt" id="mkAgain">↻ Thi lại đề khác</button></div></div>`;
 document.querySelectorAll("[data-mkm]").forEach(b=>b.onclick=()=>sayList(out[+b.dataset.mkm].x.st.task.m));if($("#mkZalo"))$("#mkZalo").onclick=async()=>{await copy(zaloText([LAST]));toast("Đã copy kết quả – dán vào Zalo cô");setTimeout(()=>window.open(ZALO,"_blank"),700)};$("#mkAgain").onclick=mockIntro;MK=null}
/* ---------- history, comments, send ---------- */
function hpush(h){const H=LS.g("hist",[]);h.t=Date.now();H.unshift(h);LS.s("hist",H.slice(0,100))}
const ico=t=>({"Phát âm":"🗣","Từ vựng":"📚","Âm khó":"👄","Thi thử":"🎓"})[t]||"💬";
async function renderHist(){const H=LS.g("hist",[]);$("#hsList").innerHTML=H.length?H.slice(0,50).map(h=>{const d=new Date(h.t);return `<div class="li"><span class="n">${ico(h.type)}</span><span class="t"><small style="color:var(--mut)">${d.getDate()}/${d.getMonth()+1} ${String(d.getHours()).padStart(2,"0")}:${String(d.getMinutes()).padStart(2,"0")} · ${esc(h.topic)} · ${esc(h.type)}${h.ai?" · 🤖":""}</small><br>${esc(h.q)}</span><span class="s" style="color:var(--pk)">${esc(h.score)}</span></div>`}).join(""):`<div class="empty">Chưa có lượt luyện nào.<br>Vào tab 🏠 Học để bắt đầu nhé!</div>`;
 $("#cmts").innerHTML="";if(!API)return;
 try{const r=await (await fetch(API+"?action=mine&sid="+encodeURIComponent(SID))).json();if(r.rows&&r.rows.length)$("#cmts").innerHTML=r.rows.slice(0,10).map(x=>`<div class="cmt"><b>👩‍🏫 Cô nhận xét</b> <small style="color:var(--mut)">· ${esc(String(x.q).slice(0,60))} · ${esc(x.score)}/10</small><p style="margin:.3rem 0 0">${esc(x.comment)}</p></div>`).join("")}catch(e){}}
async function copy(s){try{await navigator.clipboard.writeText(s);return true}catch(e){const ta=document.createElement("textarea");ta.value=s;document.body.appendChild(ta);ta.select();let ok=false;try{ok=document.execCommand("copy")}catch(x){}ta.remove();return ok}}
function zaloText(list){const d=new Date(),p=x=>String(x).padStart(2,"0");return `🎙️ LUYỆN NÓI B1 · ${name()||"(chưa ghi tên)"}\n`+list.map(L=>`Chủ đề: ${L.topic}\nĐề: ${L.q}\nĐiểm: ${L.total}/10\nBài nói: ${L.tx}${L.corr.length?"\nLỗi: "+L.corr.map(e=>e.wrong+" → "+e.right).join("; "):""}`).join("\n\n")+`\n(${p(d.getHours())}:${p(d.getMinutes())} ${p(d.getDate())}/${p(d.getMonth()+1)}/${d.getFullYear()})`}
function renderMe(){$("#nm").value=name();$("#rost").innerHTML=(D.roster||[]).map(n=>`<button class="pill ${n===name()?"blue":""}" data-pick="${esc(n)}">${esc(n)}</button>`).join("");$("#meNote").innerHTML=API?"🤖 Bài trả lời câu hỏi và thi thử <b>tự gửi về cho cô</b> kèm file ghi âm. Nhận xét của cô hiện ở tab 📈 Lịch sử.":"Kết quả gửi cô qua Zalo <b>0779693605</b>."}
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
(async function(){try{D=await (await fetch("data.json?v=6")).json()}catch(e){document.body.innerHTML="<p style='padding:2rem'>Không tải được dữ liệu. Em kiểm tra mạng rồi tải lại trang nhé.</p>";return}
 T=D.topics;AUD=D.aud||{};API=(D.api||"").trim();const q=new URLSearchParams(location.search);if(q.get("api"))API=q.get("api");
 if(API){$("#aiBadge").hidden=false;try{const p=await (await fetch(API+"?action=ping")).json();if(!p.ok)throw 0}catch(e){API="";$("#aiBadge").hidden=true}}
 renderHome();checkBadges();if(!name()&&(D.roster||[]).length)pickName();if(!sessionStorage.getItem("spk_open")){sessionStorage.setItem("spk_open",1);logAct("Mở app","","",null)}flushLogs();setInterval(flushLogs,60000)})();

/* roster name picker */
function setName(n){const old=name();LS.s("name",n);paintStats();if(n&&n!==old)logAct("Đổi tên","",n,null);if($("#nm"))$("#nm").value=n}
function pickName(){const d=document.createElement("div");d.className="pick";d.innerHTML=`<div class="pbox"><div style="font-size:2.2rem">👋</div><b style="font-size:1.15rem">Em là ai?</b><p class="mlbl" style="margin:.3rem 0 1rem">Chọn tên để cô theo dõi tiến độ của em</p><div class="pgrid">${D.roster.map(n=>`<button class="btn" data-pick="${esc(n)}">${esc(n)}</button>`).join("")}</div><button class="pill gray" style="margin-top:12px" data-pick="">Để sau</button></div>`;document.body.appendChild(d)}
document.addEventListener("click",e=>{const b=e.target.closest("[data-pick]");if(!b)return;if(b.dataset.pick){setName(b.dataset.pick);toast("Chào "+b.dataset.pick+" 👋");if($("#rost"))renderMe()}const m=document.querySelector(".pick");if(m)m.remove()});

/* ---------- feedback on the learner's own speech + improved version ---------- */
const UPG=[[/\bvery good\b/gi,"excellent"],[/\bvery bad\b/gi,"terrible"],[/\bvery big\b/gi,"huge"],[/\bvery small\b/gi,"tiny"],[/\bvery happy\b/gi,"delighted"],[/\bvery tired\b/gi,"exhausted"],[/\bvery beautiful\b/gi,"stunning"],[/\bvery interesting\b/gi,"fascinating"],[/\bvery important\b/gi,"essential"],[/\bvery busy\b/gi,"extremely busy"],[/\bvery hot\b/gi,"boiling hot"],[/\bvery cold\b/gi,"freezing"],[/\bvery delicious\b/gi,"delicious"],[/\bvery funny\b/gi,"hilarious"],[/\bvery scared\b/gi,"terrified"],[/\bvery angry\b/gi,"furious"],[/\bvery clean\b/gi,"spotless"],[/\bvery crowded\b/gi,"packed"],[/\bvery cheap\b/gi,"really affordable"],[/\bvery expensive\b/gi,"really costly"],[/\band then\b/gi,"after that"],[/\bso so\b/gi,"not bad"],[/\bgood for health\b/gi,"good for my health"],[/\ba lot of\b/gi,"plenty of"]];
const UPGVI={"excellent":"dùng 1 từ mạnh thay cho “very good”","terrible":"thay “very bad”","huge":"thay “very big”","tiny":"thay “very small”","delighted":"thay “very happy”","exhausted":"thay “very tired”","stunning":"thay “very beautiful”","fascinating":"thay “very interesting”","essential":"thay “very important”","boiling hot":"thay “very hot”","freezing":"thay “very cold”","hilarious":"thay “very funny”","terrified":"thay “very scared”","furious":"thay “very angry”","spotless":"thay “very clean”","packed":"thay “very crowded”","after that":"nối câu tự nhiên hơn “and then”","plenty of":"đa dạng hơn “a lot of”"};
function segs(tx){let s=String(tx).replace(/\s+/g," ").trim();if(!s)return[];
 if(/[.!?]/.test(s.slice(0,-1)))return s.replace(/([.!?])\s+/g,"$1\n").split("\n").filter(Boolean);
 const W=s.split(" "),out=[];let cur=[];const brk=/^(because|so|but|for|also|then|however|finally|secondly|first|in|today|after|when|i)$/i;
 W.forEach((w,i)=>{const nx2=(w+" "+(W[i+1]||"")).toLowerCase();if(cur.length>=6&&(/^(for example|for instance|the reason|in conclusion|first of|after that|in my|on the|last weekend|last week|last year|last month|last summer|every day|every weekend|every morning)$/.test(nx2)||/^(yesterday|secondly|finally|however)$/i.test(w)||(cur.length>=12&&brk.test(w))||cur.length>=20)){out.push(cur.join(" "));cur=[]}cur.push(w)});
 if(cur.length)out.push(cur.join(" "));return out}
const cap=s=>{s=s.trim();if(!s)return s;s=s.charAt(0).toUpperCase()+s.slice(1);s=s.replace(/\bi\b/g,"I");return /[.!?]$/.test(s)?s:s+"."};
function fixSeg(o){let s=o,notes=[];G.forEach(([re,fix,why])=>{s=s.replace(re,m=>{const r=fix(m);if(r!==m)notes.push(`“${m}” → “${r}”: ${why}`);return r})});
 UPG.forEach(([re,r])=>{s=s.replace(re,m=>{notes.push(`“${m}” → “${r}”: ${UPGVI[r]||"từ hay hơn"}`);return r})});
 s=s.replace(/\b(\w+) \1\b/gi,(m,w)=>{notes.push(`Bỏ từ lặp “${w} ${w}”`);return w});
 return {original:o,better:cap(s),note_vi:notes.join(" · ")}}
function wdiff(a,b){const A=a.split(/\s+/).filter(Boolean),B=b.split(/\s+/).filter(Boolean),n=A.length,m=B.length,L=Array.from({length:n+1},()=>new Array(m+1).fill(0));const k=w=>w.toLowerCase().replace(/[^a-z0-9']/g,"");
 for(let i=n-1;i>=0;i--)for(let j=m-1;j>=0;j--)L[i][j]=k(A[i])===k(B[j])?L[i+1][j+1]+1:Math.max(L[i+1][j],L[i][j+1]);
 let i=0,j=0,o=[];while(i<n&&j<m){if(k(A[i])===k(B[j])){o.push(esc(B[j]));i++;j++}else if(L[i+1][j]>=L[i][j+1])o.push(`<del>${esc(A[i++])}</del>`);else o.push(`<ins>${esc(B[j++])}</ins>`)}
 while(i<n)o.push(`<del>${esc(A[i++])}</del>`);while(j<m)o.push(`<ins>${esc(B[j++])}</ins>`);return o.join(" ")}
function buildFeedback(g,t,tx){
 let S=(g.sentences&&g.sentences.length)?g.sentences:segs(g.transcript||tx).map(fixSeg);
 if(!(g.sentences&&g.sentences.length)){let past=false;S.forEach(x=>{if(/\b(last (week|weekend|month|year|summer|night|holiday|time|trip)|yesterday|ago|went|was|were)\b/i.test(x.better))past=past||/\b(last|yesterday|ago)\b/i.test(x.better);
  if(past){const b2=x.better.replace(/\b(I|we|they|he|she|my \w+) (go|play|visit|have|eat|buy|see|take|come|do|watch|meet|travel|stay|cook|swim|walk)\b/g,(m,a,v)=>a+" "+(PAST[v]||{stay:"stayed",cook:"cooked",swim:"swam",walk:"walked"}[v]||v));
   if(b2!==x.better){x.note_vi=(x.note_vi?x.note_vi+" · ":"")+"Đang kể chuyện quá khứ → động từ chia quá khứ";x.better=b2}}})}
 let improved=g.improved||"",added=[];
 if(!improved){improved=S.map(x=>x.better).join(" ");const low=" "+improved.toLowerCase()+" ";
  if(t.k==="p2"){if(!RE_R.test(low)&&t.m[1]){added.push(t.m[1])}if(!RE_E.test(low)&&t.m[2]){added.push(t.m[2])}}
  else if(t.k==="p3"){P3R.forEach(([l,re],i)=>{if(!re.test(low)&&t.m[i])added.push(t.m[i])})}
  else if(t.k==="p1"){P1R.forEach(([l,re],i)=>{if(!re.test(low)&&t.m[i])added.push(t.m[i])})}}
 return {S,improved,added}}
function feedbackHTML(fb,ai){if(!fb.S.length)return"";
 const rows=fb.S.map((x,i)=>{const changed=x.better&&x.better.replace(/\W/g,"").toLowerCase()!==String(x.original).replace(/\W/g,"").toLowerCase();
  return `<div class="fbs"><span class="fbn">${i+1}</span><div style="flex:1"><div class="fbo">${changed?wdiff(String(x.original),x.better):esc(cap(String(x.original)))}</div>${x.note_vi?`<div class="fbx">💡 ${esc(x.note_vi)}</div>`:changed?"":`<div class="fbk">✓ Câu này ổn</div>`}</div></div>`}).join("");
 const full=esc(fb.improved)+(fb.added.length?" "+fb.added.map(a=>`<mark class="add">${esc(a)}</mark>`).join(" "):"");
 return `<div class="card"><b>📝 Nhận xét trên bài nói của em</b><p class="mlbl" style="text-align:left;margin:.2rem 0 .4rem"><del>gạch đỏ</del> = bỏ/sai · <ins>xanh</ins> = sửa/thêm${ai?" · 🤖 AI nhận xét":""}</p>${rows}</div>
 <div class="card"><b>✨ Bài nói của em sau khi sửa</b><p class="mlbl" style="text-align:left;margin:.2rem 0 .5rem">Giữ ý của em, đã sửa lỗi và nâng cấp từ${fb.added.length?" · <mark class='add'>phần tô vàng</mark> là ý cô gợi ý thêm (em thay bằng ý của mình nhé)":""}.</p>
 <p class="imp">${full}</p><div class="lis"><button class="pill" id="fbSay">🔊 Nghe bản đã sửa</button><button class="pill blue" id="fbPron">🗣 Luyện đọc bản này</button><button class="pill gray" id="fbCopy">📋 Copy</button></div></div>`}
