/* Phòng thi Đọc – Viết · B1 của em (đề thật VSTEP Collection) */
const XQT={ins:"Chèn câu",hl:"Diễn đạt lại câu",voc:"Từ vựng",ref:"Quy chiếu",not:"NOT / EXCEPT",main:"Ý chính",pur:"Mục đích tác giả",att:"Thái độ",inf:"Suy luận",det:"Chi tiết"};
const XTIP={
 voc:"Đọc cả câu chứa từ được gạch chân, thay thử từng phương án vào đúng chỗ đó – phương án giữ nguyên nghĩa câu là đáp án. Đừng chọn nghĩa “quen” của từ nếu không hợp ngữ cảnh.",
 ref:"Đại từ (it, they, this, their…) thay cho danh từ đứng TRƯỚC nó, thường ngay trong câu đó hoặc câu liền trước. Thay đáp án vào chỗ đại từ để kiểm tra số ít/số nhiều và nghĩa.",
 not:"Câu NOT/EXCEPT: tìm 3 phương án CÓ trong bài rồi gạch bỏ – phương án còn lại là đáp án. Dò từng phương án, đừng đoán theo trí nhớ.",
 main:"Ý chính phải bao quát CẢ bài. Đọc câu đầu mỗi đoạn; loại phương án chỉ nói về một chi tiết hay một đoạn.",
 pur:"“Tác giả nhắc tới X để làm gì?” – đọc câu trước và sau X. Thường X là ví dụ minh hoạ hoặc bằng chứng cho ý ngay trước đó.",
 att:"Tìm các tính từ/trạng từ thể hiện cảm xúc của tác giả (fortunately, unfortunately, clearly, should…). Bài báo khoa học thường trung lập hoặc tích cực có chừng mực.",
 inf:"Đáp án suy luận không viết sẵn trong bài nhưng chắc chắn đúng dựa vào thông tin trong bài. Loại phương án quá mạnh (always, never) hoặc không có căn cứ.",
 det:"Gạch chân từ khoá trong câu hỏi, dò từ khoá (hoặc từ đồng nghĩa) trong bài, rồi đọc kỹ 1–2 câu quanh đó. Đáp án thường là cách diễn đạt khác của câu trong bài.",
 ins:"Câu cần chèn thường có từ nối hoặc đại từ (this, these, however, for example…). Đặt thử vào từng ô ■: nó phải nối được với câu ngay trước VÀ câu ngay sau.",
 hl:"Tìm ý cốt lõi của câu tô nền (ai – làm gì – vì sao/kết quả). Loại phương án đổi nghĩa, đảo quan hệ nguyên nhân–kết quả hoặc bỏ mất thông tin quan trọng."};
function xqType(q){if(q.ty==="ins")return"ins";if(q.ty==="hl")return"hl";const t=q.t;
 if(/closest in meaning|is closest/i.test(t))return"voc";
 if(/refers? to\b/i.test(t))return"ref";
 if(/\bEXCEPT\b|\bNOT\b/.test(t))return"not";
 if(/main idea|topic of|title|mainly|main purpose|primarily about|best describes the passage/i.test(t))return"main";
 if(/attitude|tone/i.test(t))return"att";
 if(/in order to|why does the author|purpose|author (mentions|uses|describes)|analogy/i.test(t))return"pur";
 if(/infer|impl|probably|most likely|course/i.test(t))return"inf";
 return"det"}
const L4="ABCD";
const rwAll=()=>[...((typeof RD!=="undefined"&&RD&&RD.easy)||[]),...((typeof RD!=="undefined"&&RD&&RD.b1p)||[]),...(REAL?[...REAL.tests,...(REAL.b7||[])]:[])];const rwGet=n=>rwAll().find(x=>x.n===n);const tNm=t=>t.sn?`Đề ${t.sn}`:`Đề ${t.n}`;const tSrc=t=>t.src||"VSTEP Collection";
let RX=null,RXT=null;
const rxKey=n=>"b1rx_"+((USER&&USER.email)||"x")+"_"+n;
function rxSave(){if(!RX||RX.stage!=="room"||RX.sub)return;try{const o={...RX};delete o.rev;localStorage.setItem(rxKey(RX.n),JSON.stringify(o))}catch(e){}}
function rxSaved(n){try{return JSON.parse(localStorage.getItem(rxKey(n))||"null")}catch(e){return null}}
function rxDrop(n){try{localStorage.removeItem(rxKey(n))}catch(e){}}
const rxT=()=>rwGet(RX.n);
function rxQs(t){const L=[];t.rx.forEach((p,pi)=>p.qs.forEach(q=>L.push({pi,q})));return L}
function rxFind(t,n){for(let pi=0;pi<t.rx.length;pi++){const q=t.rx[pi].qs.find(x=>x.n===n);if(q)return{pi,q}}return null}
function openRX(n){const t=rwGet(n);if(!t&&!REAL){toast("Đề thật chưa mở – cô cần bật mã trên trang giáo viên");return}if(!t||!t.rx){toast("Đề này chưa có bản tương tác");return}RX={n,stage:"start"};go({s:"rreal"})}
function rxStart(mode,only){RX={n:RX.n,stage:"room",mode,a:{},fl:{},h:{},cur:0,qcur:null,t0:Date.now(),sub:false,fs:18,focus:false,view:"p",only:only||null};const t=rxT();if(only){const f=rxFind(t,only[0]);RX.cur=f.pi;RX.qcur=only[0]}else RX.qcur=t.rx[0].qs[0].n;rxSave();rReadReal()}
function xClose(){clearInterval(RXT);clearInterval(WXT);xPopOff();history.back()}
/* ---------- màn bắt đầu ---------- */
function rReadReal(){if(typeof RD!=="undefined"&&!RD){loadRD().then(()=>{if(V.s==="rreal")rReadReal()});return}document.body.classList.add("xopen");const t=RX&&rxT();if(!t||!t.rx){document.body.classList.remove("xopen");go({s:"read"});return}
 if(RX.stage==="start")return rxStartView(t);
 const sv=RX.stage==="room";
 $("#root").innerHTML=`<div class="xr" id="xr">
 <div class="xh"><button class="xback" id="xBk" aria-label="Thoát">‹</button>
  <div class="xtitle"><small>${tSrc(t)}${t.own?" · Đề luyện":" · Đề thật"}</small><b>Reading · ${tNm(t)}</b></div>
  <span class="xmode ${RX.mode==="prac"?"prac":""}">${RX.mode==="prac"?(RX.only?"Làm lại câu sai":"Luyện tập · chấm từng câu"):"Thi thử · 60 phút"}</span>
  <div class="xtools"><button class="xt hm" data-x="fs-" title="Chữ nhỏ hơn">A−</button><button class="xt hm" data-x="fs+" title="Chữ to hơn">A+</button><button class="xt hm ${RX.focus?"on":""}" data-x="focus" title="Chế độ tập trung: làm mờ các đoạn khác">👁</button><button class="xt" data-x="vocab" title="Sổ từ của em">📒<span class="hm">Sổ từ</span></button></div>
  <span class="xclock" id="xClk">⏱</span>${RX.sub?"":`<button class="xsub" id="xSub">${RX.mode==="prac"?"Xem kết quả":"Nộp bài"}</button>`}</div>
 <div class="xseg"><button data-v="p" class="${RX.view==="p"?"on":""}">📄 Bài đọc</button><button data-v="q" class="${RX.view==="q"?"on":""}">${RX.sub?"📊 Kết quả":"❓ Câu hỏi"}</button></div>
 <div class="xb" data-v="${RX.view}"><section class="xp" id="xP"></section><section class="xq" id="xQ"></section></div>
 <div class="xf" id="xF"></div></div>`;
 rxPass();rxRight();rxFoot();rxBind();rxClock()}
function rxStartView(t){const sv=rxSaved(t.n),hist=((P.mocks||{})["RR"+t.n]||[]).slice(-5);
 $("#root").innerHTML=`<div class="xr xr2"><div class="xh"><button class="xback" id="xBk">‹</button><div class="xtitle"><small>${tSrc(t)}${t.own?" · Đề luyện":" · Đề thật"}</small><b>Reading · ${tNm(t)}</b></div></div>
 <div class="xs"><div class="in">
  <div class="xhero"><small>PHÒNG ĐỌC · ${tSrc(t).toUpperCase()} · ${tNm(t).toUpperCase()}</small><h1>4 bài đọc · 40 câu</h1><p>${t.own?"Đề luyện dạng VSTEP B1, mức dễ hơn đề thật – cô soạn để em làm quen trước":"Đề trong sách "+tSrc(t)}, làm trực tiếp trên trang: tô màu từ khoá, lưu từ mới, đánh dấu câu cần xem lại và xem vị trí đáp án sau khi nộp.</p>
   <div class="chips">${t.rx.map(p=>`<span>Passage ${p.k} · ${p.paras.join(" ").split(/\s+/).length} từ</span>`).join("")}</div></div>
  ${sv&&!sv.sub?`<button class="mc" id="xResume" style="width:100%;margin-top:16px;flex-direction:row;align-items:center;border-color:#D9D3FF"><span class="ic">⏯</span><span style="flex:1"><b style="display:block;color:var(--ink)">Làm tiếp bài đang dở</b>${sv.mode==="prac"?"Luyện tập":"Thi thử"} · đã làm ${Object.keys(sv.a).length}/40 câu</span><em>Tiếp tục ›</em></button>`:""}
  <div class="mcards">
   <button class="mc" data-mode="exam"><span class="ic">⏱</span><b>Thi thử như thật</b><span>60 phút, đồng hồ đếm ngược, hết giờ tự nộp. Nộp xong mới thấy đáp án, điểm từng bài và từng dạng câu.</span><em>Bắt đầu thi ›</em></button>
   <button class="mc" data-mode="prac"><span class="ic" style="background:#E3F5EC">🎯</span><b>Luyện tập từng câu</b><span>Không giới hạn giờ. Chọn đáp án là biết đúng/sai ngay, kèm mẹo làm cho từng dạng câu hỏi.</span><em style="color:var(--ok)">Bắt đầu luyện ›</em></button>
  </div>
  <div class="tips"><h4>💡 Cách làm trên trang</h4><ol><li><b>Bôi đen</b> chữ trong bài để tô màu từ khoá hoặc bấm <b>＋ Sổ từ</b> để lưu từ mới.</li><li>Từ được hỏi trong câu hỏi được <b><u>gạch chân</u></b> trong bài; câu “highlighted” có <span style="background:#ECEAF8;padding:0 4px;border-radius:4px">nền tím nhạt</span>.</li><li>Bấm 🔎 cạnh câu hỏi để nhảy tới chỗ cần đọc; 🚩 để đánh dấu câu muốn xem lại.</li><li>Phím tắt trên máy tính: <b>A–D</b> chọn đáp án · <b>← →</b> câu trước/sau · <b>F</b> đánh dấu.</li></ol>
  ${hist.length?`<h4 style="margin:12px 0 0">Lần làm trước</h4><div class="hist">${hist.map(m=>`<span>${m.s}/40 · ${new Date(m.t).toLocaleDateString("vi-VN")}${m.m==="p"?" · luyện":""}</span>`).join("")}</div>`:""}</div>
 </div></div></div>`;
 $("#xBk").onclick=xClose;
 document.querySelectorAll("[data-mode]").forEach(b=>b.onclick=()=>{rxDrop(t.n);rxStart(b.dataset.mode)});
 const r=$("#xResume");if(r)r.onclick=()=>{RX={...sv,stage:"room",view:"p"};rReadReal()}}
/* ---------- bài đọc ---------- */
function rxMarks(P){const M=[];P.qs.forEach(q=>{if(q.wp)M.push({p:q.wp[0],s:q.wp[1],e:q.wp[2],c:"vk",n:q.n});if(q.hl)P.paras.forEach((x,i)=>{const s=x.indexOf(q.hl);if(s>=0)M.push({p:i,s,e:s+q.hl.length,c:"hls",n:q.n})})});return M}
function rxPass(){const t=rxT(),pi=RX.cur,P=t.rx[pi],M=rxMarks(P),H=(RX.h||{})[pi]||{};
 const iq=P.qs.find(q=>q.ty==="ins"),ia=iq?RX.a[iq.n]:undefined;let wi=0;
 const tokHTML=(x,i,base)=>{let pos=0,out="";for(const tk of (x.match(/\S+|\s+/g)||[])){const s=base+pos,e=s+tk.length;pos+=tk.length;if(/^\s+$/.test(tk)){out+=" ";continue}
   const m=tk.match(/^\[([A-D])\]$/);if(m){const k=L4.indexOf(m[1]);const isK=RX.sub&&iq&&iq.a===k;out+=`<button class="sq ${ia===k||isK?"on":""}" data-sq="${k}" title="Vị trí ${m[1]}">■ ${m[1]}</button>`;
    if(iq&&(ia===k||(RX.sub&&iq.a===k)))out+=` <span class="insp ${RX.sub&&iq.a!==k?"bad":""}">${esc(iq.ins)}</span>`;continue}
   const cl=M.filter(mk=>mk.p===i&&s<mk.e&&e>mk.s);out+=`<span class="w ${cl.map(c=>c.c).join(" ")}" data-i="${wi}"${cl.length?` data-q="${cl[0].n}"`:""}${H[wi]?` data-h="${H[wi]}"`:""}>${esc(tk)}</span>`;wi++}return out};
 let paras;
 if(P.lines&&P.lines.length){paras=P.paras.map((x,i)=>{const L=P.lines.filter(l=>l[1]===i);return `<p data-p="${i}" class="lnp"><span class="pn">${i+1}</span>${L.map(l=>`<span class="lnr" data-ln="${l[0]}">${l[0]%5===0||l[0]===1?`<i class="lnm" title="Dòng ${l[0]}">${l[0]}</i>`:""}${tokHTML(x.slice(l[2],l[2]+l[3]),i,l[2])}</span>`).join(" ")}</p>`}).join("")}
 else paras=P.paras.map((x,i)=>`<p data-p="${i}"><span class="pn">${i+1}</span>${tokHTML(x,i,0)}</p>`).join("");
 const q0=P.qs[0].n,q1=P.qs[P.qs.length-1].n,lm=P.lines&&P.lines.length;
 $("#xP").innerHTML=`<div class="paper ${lm?"lm":""}"><div class="pk"><b>PASSAGE ${P.k}</b><span>Câu ${q0}–${q1} · ${P.paras.length} đoạn${lm?" · có số dòng":""}</span><span style="margin-left:auto">✍️ Bôi đen chữ để tô màu / lưu từ</span></div>${P.title?`<h3 class="ptitle">${esc(P.title)}</h3>`:""}<div class="ptx ${RX.focus?"focus":""}" style="--fs:${RX.fs||18}px">${paras}</div></div>`;
 $("#xP").scrollTop=0;
 $("#xP").querySelectorAll(".sq").forEach(b=>b.onclick=()=>{if(RX.sub||!iq)return;rxAnswer(iq.n,+b.dataset.sq)});
 $("#xP").querySelectorAll(".ptx p").forEach(p=>p.onclick=()=>{if(!RX.focus)return;$("#xP").querySelectorAll(".ptx p").forEach(x=>x.classList.toggle("on",x===p))})}
/* ---------- câu hỏi ---------- */
function rxVisible(t,pi){return t.rx[pi].qs.filter(q=>!RX.only||RX.only.includes(q.n))}
function rxCard(q){const ty=xqType(q),a=RX.a[q.n],done=a!=null,prac=RX.mode==="prac",lock=RX.sub||(prac&&done),loc=q.wp||q.hl||q.ty==="ins"||/paragraph \d|lines? \d/.test(q.t);
 const oc=k=>{if(!lock)return a===k?"sel":"";if(k===q.a)return"ok";if(a===k)return"no";return RX.sub?"":"x"};
 let fb="";if(prac&&done&&!RX.sub)fb=a===q.a?`<div class="fb ok">✓ <b>Chính xác!</b> ${esc(XTIP[ty].split(".")[0])}.</div>`:`<div class="fb no">✗ <b>Chưa đúng</b> – đáp án đúng là <b>${L4[q.a]}</b>. ${q.ex?esc(q.ex)+" ":""}${esc(XTIP[ty])}${loc?`<button data-loc="${q.n}">🔎 Xem trong bài</button>`:""}</div>`;
 return `<div class="qc ${RX.qcur===q.n?"cur":""} ${done?"ans":""}" id="qc${q.n}" data-qc="${q.n}"><div class="qt"><b>${q.n}</b><div style="flex:1"><span class="qtag">${XQT[ty]}</span><div>${esc(q.t)}</div>${q.ins?`<span class="ins">“${esc(q.ins)}”</span>`:""}${q.hl?`<span class="hlq">${esc(q.hl)}</span>`:""}${q.img?`<img class="qimg" src="${q.img}" alt="Hình minh hoạ câu ${q.n}">`:""}</div>
  <div class="qa"><button data-fl="${q.n}" class="${RX.fl[q.n]?"on":""}" title="Đánh dấu xem lại">🚩</button>${loc?`<button data-loc="${q.n}" title="Tìm trong bài">🔎</button>`:""}</div></div>
  <div class="ops">${q.o.map((x,k)=>`<button class="op ${oc(k)}" data-op="${q.n}:${k}"${lock?" disabled":""}><i>${L4[k]}</i><span>${esc(x)}</span></button>`).join("")}</div>${fb}</div>`}
function rxRight(){if(RX.sub)return rxResult();const t=rxT(),pi=RX.cur,P=t.rx[pi],vis=rxVisible(t,pi),done=vis.filter(q=>RX.a[q.n]!=null).length;
 const pis=t.rx.map((p,i)=>i).filter(i=>rxVisible(t,i).length),ix=pis.indexOf(pi);
 $("#xQ").innerHTML=`<div class="qh"><div><small>PASSAGE ${P.k}</small><h3>Câu ${vis[0].n}–${vis[vis.length-1].n}</h3></div><small>${done}/${vis.length} câu đã làm</small></div>${vis.map(rxCard).join("")}
 <div class="qnav">${ix>0?`<button data-go="${pis[ix-1]}">‹ Passage ${t.rx[pis[ix-1]].k}</button>`:"<span></span>"}${ix<pis.length-1?`<button class="pri" data-go="${pis[ix+1]}">Passage ${t.rx[pis[ix+1]].k} ›</button>`:`<button class="pri" data-x="submit">${RX.mode==="prac"?"Xem kết quả":"Nộp bài"} ✓</button>`}</div>`;
 rxBindQ()}
function rxBindQ(){const Q=$("#xQ");
 Q.querySelectorAll("[data-op]").forEach(b=>b.onclick=()=>{const [n,k]=b.dataset.op.split(":").map(Number);rxAnswer(n,k)});
 Q.querySelectorAll("[data-fl]").forEach(b=>b.onclick=e=>{e.stopPropagation();const n=+b.dataset.fl;RX.fl[n]=!RX.fl[n];b.classList.toggle("on",RX.fl[n]);rxFoot();rxSave()});
 Q.querySelectorAll("[data-loc]").forEach(b=>b.onclick=e=>{e.stopPropagation();rxLocate(+b.dataset.loc)});
 Q.querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>{rxGoP(+b.dataset.go);$("#xQ").scrollTop=0});
 Q.querySelectorAll("[data-qc]").forEach(c=>c.onclick=()=>{RX.qcur=+c.dataset.qc;Q.querySelectorAll(".qc").forEach(x=>x.classList.toggle("cur",x===c));rxFoot()});
 Q.querySelectorAll('[data-x="submit"]').forEach(b=>b.onclick=rxSubmitAsk)}
function rxAnswer(n,k){if(RX.sub)return;if(RX.mode==="prac"&&RX.a[n]!=null)return;const t=rxT(),f=rxFind(t,n);RX.a[n]=k;RX.qcur=n;rxSave();
 const sc=$("#xQ").scrollTop;if(f.q.ty==="ins")rxPass();rxRight();$("#xQ").scrollTop=sc;rxFoot()}
function rxGoP(pi){RX.cur=pi;const t=rxT(),v=rxVisible(t,pi);if(v.length&&!v.some(q=>q.n===RX.qcur))RX.qcur=v[0].n;rxPass();rxRight();rxFoot();rxSave()}
function rxGoQ(n,open){const t=rxT(),f=rxFind(t,n);if(!f)return;RX.qcur=n;if(f.pi!==RX.cur){RX.cur=f.pi;rxPass();if(!RX.sub)rxRight()}
 if(RX.sub){RX.rev=n;rxRight();if(open!==false)rxLocate(n,true)}else{$("#xQ").querySelectorAll(".qc").forEach(x=>x.classList.toggle("cur",+x.dataset.qc===n));const c=$("#qc"+n);if(c)c.scrollIntoView({block:"nearest",behavior:"smooth"});if(RX.view==="p"&&innerWidth<900)rxView("q")}
 rxFoot()}
function rxLocate(n,quiet){const t=rxT(),f=rxFind(t,n);if(!f)return;if(f.pi!==RX.cur){RX.cur=f.pi;rxPass();if(!RX.sub)rxRight()}
 if(innerWidth<900&&!quiet)rxView("p");const X=$("#xP"),q=f.q;let els=[...X.querySelectorAll(`.w[data-q="${n}"]`)];
 if(!els.length&&q.ty==="ins")els=[...X.querySelectorAll(".sq")];
 if(!els.length){const m2=q.t.match(/lines? (\d+)/);if(m2){const ln=X.querySelector(`.lnr[data-ln="${m2[1]}"]`);if(ln)els=[ln]}}
 if(!els.length){const m=q.t.match(/paragraph (\d+)/);if(m){const p=X.querySelector(`p[data-p="${+m[1]-1}"]`);if(p)els=[p]}}
 if(!els.length)return;els[0].scrollIntoView({block:"center",behavior:"smooth"});els.forEach(e=>{e.classList.remove("flash");void e.offsetWidth;e.classList.add("flash")})}
function rxView(v){RX.view=v;const b=$(".xb");if(b)b.dataset.v=v;document.querySelectorAll(".xseg button").forEach(x=>x.classList.toggle("on",x.dataset.v===v))}
/* ---------- thanh dưới ---------- */
function rxFoot(){const t=rxT();let tot=0,done=0;
 const html=t.rx.map((p,pi)=>{const v=rxVisible(t,pi);if(!v.length)return"";return `<div class="pp ${pi===RX.cur?"on":""}"><span data-pp="${pi}">P${p.k}</span><div class="qn">${v.map(q=>{tot++;const a=RX.a[q.n];if(a!=null)done++;let c=a!=null?"a":"";if(RX.sub||(RX.mode==="prac"&&a!=null))c=a==null?"":a===q.a?"g":"r";return `<button class="${c} ${RX.qcur===q.n?"c":""} ${RX.fl[q.n]?"f":""}" data-qn="${q.n}">${q.n}</button>`}).join("")}</div></div>`}).join("");
 $("#xF").innerHTML=html+`<span class="sp"></span><span class="cnt">${RX.sub?"Đã nộp":`Đã làm ${done}/${tot}`}${Object.values(RX.fl).filter(Boolean).length?` · 🚩 ${Object.values(RX.fl).filter(Boolean).length}`:""}</span>`;
 $("#xF").querySelectorAll("[data-pp]").forEach(s=>s.onclick=()=>{rxGoP(+s.dataset.pp);if(RX.sub){const v=rxVisible(t,+s.dataset.pp);RX.rev=v[0].n;rxRight()}});
 $("#xF").querySelectorAll("[data-qn]").forEach(b=>b.onclick=()=>rxGoQ(+b.dataset.qn));
 const c=$("#xF").querySelector("button.c");if(c)c.scrollIntoView({block:"nearest",inline:"nearest"})}
/* ---------- đồng hồ, nộp ---------- */
function rxClock(){clearInterval(RXT);const tick=()=>{const e=$("#xClk");if(!e||V.s!=="rreal"){clearInterval(RXT);return}
  const el=Math.floor((Date.now()-RX.t0)/1000);if(RX.sub){e.textContent="⏱ "+Math.max(1,Math.round((RX.end-RX.t0)/60000))+" phút";return}
  if(RX.mode==="exam"){const l=Math.max(0,3600-el);e.textContent="⏱ "+Math.floor(l/60)+":"+String(l%60).padStart(2,"0");e.classList.toggle("low",l<300);if(l<=0){toast("Hết 60 phút – bài được nộp tự động");rxSubmit()}}
  else e.textContent="⏱ "+Math.floor(el/60)+":"+String(el%60).padStart(2,"0")};tick();RXT=setInterval(tick,1000)}
function rxSubmitAsk(){const t=rxT(),all=rxQs(t).filter(x=>!RX.only||RX.only.includes(x.q.n)),left=all.filter(x=>RX.a[x.q.n]==null).length,fl=Object.values(RX.fl).filter(Boolean).length;
 if((left||fl)&&!RX.warn){RX.warn=1;toast(left?`Còn ${left} câu chưa làm${fl?` và ${fl} câu 🚩`:""} – bấm lần nữa để nộp`:`Còn ${fl} câu 🚩 đánh dấu – bấm lần nữa để nộp`);setTimeout(()=>{if(RX)RX.warn=0},4000);return}rxSubmit()}
function rxScore(t){const all=rxQs(t).filter(x=>!RX.only||RX.only.includes(x.q.n));const per={},ty={};let s=0;
 all.forEach(({pi,q})=>{const ok=RX.a[q.n]===q.a;if(ok)s++;const k=t.rx[pi].k;per[k]=per[k]||[0,0];per[k][1]++;if(ok)per[k][0]++;const y=xqType(q);ty[y]=ty[y]||[0,0];ty[y][1]++;if(ok)ty[y][0]++});return{s,tot:all.length,per,ty}}
function rxSubmit(){clearInterval(RXT);const t=rxT();RX.sub=true;RX.end=Date.now();const r=rxScore(t);RX.sc=r;
 if(!RX.only){P.mocks["RR"+t.n]=[...(P.mocks["RR"+t.n]||[]),{s:r.s,t:Date.now(),p:Object.fromEntries(Object.entries(r.per).map(([k,v])=>[k,v[0]])),ty:Object.fromEntries(Object.entries(r.ty).map(([k,v])=>[k,v[0]+"/"+v[1]])),m:RX.mode==="prac"?"p":"e",min:Math.round((RX.end-RX.t0)/60000)}].slice(-10);setProg("RT-"+t.n,Math.round(r.s/4),{readtest:t.n,title:"Reading · "+tNm(t)+" · "+tSrc(t)})}
 else{saveLocal();queueSave()}
 rxDrop(t.n);const w=rxQs(t).find(x=>RX.a[x.q.n]!==x.q.a&&(!RX.only||RX.only.includes(x.q.n)));RX.rev=w?w.q.n:rxQs(t)[0].q.n;
 rReadReal();rxView("q");if(innerWidth>=900)rxGoQ(RX.rev);}
/* ---------- kết quả ---------- */
function rxResult(){const t=rxT(),r=RX.sc||rxScore(t),pct=Math.round(r.s/r.tot*100),b10=(r.s/r.tot*10).toFixed(1);
 const bar=(lab,v)=>{const p=Math.round(v[0]/v[1]*100);return `<div><span>${lab}</span><i><s class="${p<50?"lo":""}" style="width:${p}%"></s></i><b>${v[0]}/${v[1]}</b></div>`};
 const f=rxFind(t,RX.rev),q=f.q,ty=xqType(q),a=RX.a[q.n],weak=Object.entries(r.ty).filter(([k,v])=>v[1]>=2).sort((x,y)=>x[1][0]/x[1][1]-y[1][0]/y[1][1])[0];
 const all=rxQs(t).filter(x=>!RX.only||RX.only.includes(x.q.n)),wrong=all.filter(x=>RX.a[x.q.n]!==x.q.a).map(x=>x.q.n);
 $("#xQ").innerHTML=`<div class="rs"><div class="big"><div class="ring" style="--p:${pct}"><b>${r.s}<small>/ ${r.tot}</small></b></div><div><h3>${RX.only?"Làm lại câu sai":"Điểm đọc ≈ "+b10+"/10"}</h3>
  ${RX.only?`<span class="lvl ${r.s===r.tot?"ok":"no"}">${r.s===r.tot?"Đã sửa hết lỗi 🎉":"Còn "+(r.tot-r.s)+" câu sai"}</span>`:`<span class="lvl ${b10>=4?"ok":"no"}">${b10>=6?"🎯 Vượt mức B1":b10>=4?"✅ Đạt mức B1":"⚠️ Chưa đạt B1 (cần ≥ 4.0)"}</span>`}
  <div class="mut" style="margin-top:6px;font-size:.82rem">Thời gian: ${Math.max(1,Math.round((RX.end-RX.t0)/60000))} phút · ${RX.mode==="prac"?"Luyện tập":"Thi thử"}</div></div></div>
  <div class="bars">${Object.entries(r.per).map(([k,v])=>bar("Passage "+k,v)).join("")}</div>
  <div class="mut" style="font-size:.72rem;font-weight:800;letter-spacing:.06em;margin-top:14px">THEO DẠNG CÂU HỎI</div><div class="bars">${Object.entries(r.ty).sort((x,y)=>y[1][1]-x[1][1]).map(([k,v])=>bar(XQT[k],v)).join("")}</div>
  ${weak&&weak[1][0]<weak[1][1]?`<div class="xdet" style="margin:12px 0 0;border-color:#FFE1BD;background:#FFF8EE"><b>💡 Dạng cần luyện thêm: ${XQT[weak[0]]}</b><div class="tip" style="background:transparent;padding:4px 0 0">${esc(XTIP[weak[0]])}</div></div>`:""}
  <div class="rbtn">${wrong.length?`<button class="pri" data-x="retry">↺ Làm lại ${wrong.length} câu sai</button>`:""}<button data-x="again">Làm lại cả đề</button><button data-x="zalo">📨 Gửi cô</button><button data-x="vocab">📒 Sổ từ</button></div></div>
 <div class="rs"><b>Xem lại từng câu</b> <span class="mut" style="font-size:.8rem">· xanh đúng · đỏ sai · xám bỏ trống</span><div class="rgrid">${all.map(x=>{const v=RX.a[x.q.n];return `<button class="${v==null?"e":v===x.q.a?"":"r"} ${x.q.n===RX.rev?"c":""}" data-rv="${x.q.n}">${x.q.n}</button>`}).join("")}</div></div>
 <div class="xdet"><div class="qt" style="display:flex;gap:10px;font-weight:700"><b style="flex:none;width:30px;height:30px;border-radius:10px;background:${a===q.a?"var(--ok)":"var(--no)"};color:#fff;display:grid;place-items:center;font-size:.8rem">${q.n}</b><div><span class="qtag" style="font-size:.66rem;font-weight:800;color:var(--mut);background:#F1F2F8;border-radius:6px;padding:2px 7px">${XQT[ty]}</span><div>${esc(q.t)}</div>${q.ins?`<span class="ins" style="display:block;margin-top:6px;font-style:italic">“${esc(q.ins)}”</span>`:""}${q.img?`<img class="qimg" src="${q.img}" alt="">`:""}</div></div>
  <div class="ops" style="margin-top:10px">${q.o.map((x,k)=>`<div class="op ${k===q.a?"ok":a===k?"no":""}" style="cursor:default"><i>${L4[k]}</i><span>${esc(x)}</span></div>`).join("")}</div>
  <div class="two"><div class="${a===q.a?"ok":""}">Em chọn<b>${a==null?"(bỏ trống)":L4[a]+". "+esc(q.o[a])}</b></div><div class="ok">Đáp án<b>${L4[q.a]}. ${esc(q.o[q.a])}</b></div></div>
  ${q.ex?`<div class="tip" style="background:#EAF7EF">📝 <b>Giải thích:</b> ${esc(q.ex)}</div>`:""}<div class="tip">💡 <b>Mẹo dạng “${XQT[ty]}”:</b> ${esc(XTIP[ty])}</div>
  <div class="rbtn" style="margin-top:10px"><button data-rvp="-1">‹ Câu trước</button>${(q.wp||q.hl||q.ty==="ins"||/paragraph \d|lines? \d/.test(q.t))?`<button class="pri" data-loc="${q.n}">🔎 Xem chỗ cần đọc</button>`:""}<button data-rvp="1">Câu sau ›</button></div></div>`;
 const Q=$("#xQ");
 Q.querySelectorAll("[data-rv]").forEach(b=>b.onclick=()=>rxGoQ(+b.dataset.rv));
 Q.querySelectorAll("[data-rvp]").forEach(b=>b.onclick=()=>{const i=all.findIndex(x=>x.q.n===RX.rev)+ +b.dataset.rvp;if(all[i])rxGoQ(all[i].q.n)});
 Q.querySelectorAll("[data-loc]").forEach(b=>b.onclick=()=>rxLocate(+b.dataset.loc));
 Q.querySelectorAll("[data-x]").forEach(b=>b.onclick=()=>rxTool(b.dataset.x,wrong))}
/* ---------- công cụ ---------- */
function rxTool(x,wrong){const t=rxT();
 if(x==="fs+"||x==="fs-"){RX.fs=Math.min(24,Math.max(14,(RX.fs||18)+(x==="fs+"?1:-1)));const p=document.querySelector(".ptx");if(p)p.style.setProperty("--fs",RX.fs+"px");rxSave()}
 else if(x==="focus"){RX.focus=!RX.focus;document.querySelector(".ptx").classList.toggle("focus",RX.focus);document.querySelector('[data-x="focus"]').classList.toggle("on",RX.focus);rxSave()}
 else if(x==="vocab")vocabDrawer();
 else if(x==="submit")rxSubmitAsk();
 else if(x==="retry"){const n=RX.n;RX={n,stage:"start"};rxStart("prac",wrong)}
 else if(x==="again"){RX={n:RX.n,stage:"start"};rReadReal()}
 else if(x==="zalo"){const r=RX.sc;copyZalo(`📘 READING B1 · ${tNm(t)} (${tSrc(t)})\nHọc viên: ${USER.name} (${USER.email})\n${RX.mode==="prac"?"Luyện tập":"Thi thử"}: đúng ${r.s}/${r.tot} ≈ ${(r.s/r.tot*10).toFixed(1)}/10\n${Object.entries(r.per).map(([k,v])=>`Passage ${k}: ${v[0]}/${v[1]}`).join(" · ")}\nDạng sai nhiều: ${Object.entries(r.ty).filter(([k,v])=>v[0]<v[1]).map(([k,v])=>XQT[k]+" "+v[0]+"/"+v[1]).join(", ")||"không"}`)}}
function rxBind(){$("#xBk").onclick=()=>{if(!RX.sub&&RX.stage==="room")toast("Bài đang làm được lưu – lần sau bấm “Làm tiếp”");xClose()};
 const s=$("#xSub");if(s)s.onclick=rxSubmitAsk;
 document.querySelectorAll(".xh [data-x]").forEach(b=>b.onclick=()=>rxTool(b.dataset.x));
 document.querySelectorAll(".xseg button").forEach(b=>b.onclick=()=>rxView(b.dataset.v));
 const X=$("#xP");const sel=()=>setTimeout(()=>xSelPop(X,"r"),10);X.addEventListener("mouseup",sel);X.addEventListener("touchend",sel);X.addEventListener("scroll",xPopOff,{passive:true});$("#xQ").addEventListener("scroll",xPopOff,{passive:true})}
document.addEventListener("keydown",e=>{if(V&&V.s==="rreal"&&RX&&RX.stage==="room"&&!RX.sub&&!/INPUT|TEXTAREA/.test(document.activeElement.tagName)&&!e.metaKey&&!e.ctrlKey){const t=rxT();if(!t)return;const all=rxQs(t).filter(x=>!RX.only||RX.only.includes(x.q.n)),i=all.findIndex(x=>x.q.n===RX.qcur),k=e.key.toUpperCase();
 if("ABCD".includes(k)&&k.length===1&&RX.qcur){rxAnswer(RX.qcur,"ABCD".indexOf(k));e.preventDefault()}
 else if(e.key==="ArrowRight"&&all[i+1]){rxGoQ(all[i+1].q.n);e.preventDefault()}else if(e.key==="ArrowLeft"&&i>0){rxGoQ(all[i-1].q.n);e.preventDefault()}
 else if(k==="F"&&RX.qcur){RX.fl[RX.qcur]=!RX.fl[RX.qcur];rxRight();rxFoot();rxSave()}}});
/* ---------- tô màu + sổ từ ---------- */
function xPopOff(){const p=$("#xPop");if(p)p.remove()}
function xSelPop(root,kind){xPopOff();const s=getSelection();if(!s||s.isCollapsed||!s.rangeCount)return;const r=s.getRangeAt(0);if(!root.contains(r.commonAncestorContainer))return;
 const ws=[...root.querySelectorAll(".w")].filter(w=>r.intersectsNode(w));if(!ws.length)return;const b=r.getBoundingClientRect();
 const txt=ws.map(w=>w.textContent).join(" ").replace(/^[^\w]+|[^\w]+$/g,"");
 const d=document.createElement("div");d.className="xpop";d.id="xPop";
 d.innerHTML=["#FFE36E","#FFB8CB","#A9E8BF","#B4DAFF","#D7C6FF"].map((c,i)=>`<i style="background:${c}" data-c="${i+1}"></i>`).join("")+`<button data-c="0">⌫</button>${txt.split(/\s+/).length<=6?`<button data-v="1">＋ Sổ từ</button>`:""}`;
 document.body.appendChild(d);d.style.left=Math.max(8,Math.min(innerWidth-d.offsetWidth-8,b.left+b.width/2-d.offsetWidth/2))+"px";d.style.top=(b.top>60?b.top-d.offsetHeight-8:b.bottom+8)+"px";
 d.onmousedown=e=>e.preventDefault();
 d.querySelectorAll("[data-c]").forEach(x=>x.onclick=()=>{const c=+x.dataset.c;if(kind==="r"){const pi=RX.cur;RX.h=RX.h||{};RX.h[pi]=RX.h[pi]||{};ws.forEach(w=>{if(c){w.dataset.h=c;RX.h[pi][w.dataset.i]=c}else{delete w.dataset.h;delete RX.h[pi][w.dataset.i]}});rxSave()}s.removeAllRanges();xPopOff()});
 const v=d.querySelector("[data-v]");if(v)v.onclick=()=>{const p=ws[0].closest("p")||ws[0].parentElement,full=p.textContent.replace(/^\d+/,""),sents=full.split(/(?<=[.!?])\s+/),ctx=(sents.find(x=>x.includes(ws[0].textContent))||"").trim();addVocab(txt,ctx,kind==="r"?"Reading · Đề "+RX.n:"");s.removeAllRanges();xPopOff()}}
function addVocab(w,ctx,src){w=w.trim();if(!w)return;P.vocab=P.vocab||[];if(P.vocab.some(x=>x.w.toLowerCase()===w.toLowerCase())){toast("“"+w+"” đã có trong sổ từ");return}P.vocab.push({w,ctx:ctx.slice(0,240),src,t:Date.now(),box:0,due:Date.now()});P.vocab=P.vocab.slice(-300);saveLocal();queueSave();toast("📒 Đã lưu “"+w+"” vào sổ từ")}
function vocabDrawer(){const old=$("#xDr");if(old){old.remove();return}const V2=(P.vocab||[]).slice().reverse();const d=document.createElement("div");d.className="drawer";d.id="xDr";
 const paint=()=>{const L=(P.vocab||[]).slice().reverse();d.innerHTML=`<div class="dh"><b>📒 Sổ từ của em · ${L.length}</b><span><button class="xt" id="vCp" ${L.length?"":"disabled"}>Copy</button> <button class="xt" id="vX">✕</button></span></div><div class="db">${L.length?L.map(x=>`<div class="vc"><div><b>${esc(x.w)}</b><small>${esc(x.ctx||"")}</small><small style="font-family:inherit;font-size:.7rem">${esc(x.src||"")}</small></div><button data-del="${x.t}" title="Xoá">🗑</button></div>`).join(""):`<div class="mut" style="padding:10px 0">Chưa có từ nào. Bôi đen một từ trong bài đọc rồi bấm <b>＋ Sổ từ</b>.</div>`}</div>`;
  d.querySelector("#vX").onclick=()=>d.remove();const cp=d.querySelector("#vCp");if(cp)cp.onclick=()=>{try{navigator.clipboard.writeText(L.map(x=>x.w+"\t"+(x.ctx||"")).join("\n"))}catch(e){}toast("Đã copy – dán vào Quizlet/Excel được luôn")};
  d.querySelectorAll("[data-del]").forEach(b=>b.onclick=()=>{P.vocab=(P.vocab||[]).filter(x=>x.t!==+b.dataset.del);saveLocal();queueSave();paint()})};
 paint();document.body.appendChild(d)}
document.addEventListener("mousedown",e=>{const p=$("#xPop");if(p&&!p.contains(e.target))xPopOff()});
/* =================== VIẾT =================== */
const LNK=["firstly","secondly","thirdly","finally","first of all","in addition","moreover","furthermore","besides","also","however","on the other hand","although","even though","whereas","while","nevertheless","because","since","as a result","therefore","so","consequently","for example","for instance","such as","in fact","in my opinion","i believe","personally","in conclusion","to sum up","overall","to conclude","another","then","after that","by the way","anyway","what's more","unless","if","when","in order to","so that","not only","as well as","due to","thanks to","otherwise","instead"];
const TY2={adv:"Ưu – nhược điểm",solution:"Vấn đề – giải pháp",opinion:"Nêu quan điểm",cause:"Nguyên nhân – giải pháp",posneg:"Tác động tích cực – tiêu cực + giải pháp"};
const SK2={adv:"[Mở bài] It is suggested that … . This solution has both advantages and disadvantages, which will be discussed below.\n\n[Ưu điểm] On the one hand, … . Firstly, … . For example, … .\n\n[Nhược điểm] On the other hand, … . To begin with, … . Moreover, … .\n\n[Kết bài] In conclusion, … . In my opinion, … .",
 solution:"[Mở bài] Nowadays, … . This trend causes some serious problems, but there are ways to deal with them.\n\n[Vấn đề] The main problem is that … . In addition, … . For example, … .\n\n[Giải pháp] To solve these problems, … should … . Another solution is to … .\n\n[Kết bài] In conclusion, … .",
 opinion:"[Mở bài] Some people believe that …, while others think that … . Personally, I agree that … .\n\n[Lý do 1] Firstly, … . For example, … .\n\n[Lý do 2] Secondly, … . As a result, … .\n\n[Ý kiến trái chiều] Admittedly, … . However, … .\n\n[Kết bài] In conclusion, … .",
 cause:"[Mở bài] In recent years, … . There are several reasons for this, and some solutions can be suggested.\n\n[Nguyên nhân] The first reason is that … . Another reason is … . For instance, … .\n\n[Giải pháp] To tackle this problem, … should … . Moreover, … .\n\n[Kết bài] In conclusion, … .",
 posneg:"[Mở bài] Nowadays, … . This has both positive and negative effects.\n\n[Tích cực] On the positive side, … . For example, … .\n\n[Tiêu cực] On the negative side, … . Moreover, … .\n\n[Giải pháp] To reduce the bad effects, parents should … . In addition, … .\n\n[Kết bài] In conclusion, … ."};
const PH1={"Mở đầu":["Dear {N},","Thanks for your email. It was great to hear from you!","Sorry for not writing back sooner – I've been really busy with …","I'm writing to tell you about …"],"Trả lời từng ý":["You asked me about …","As for …,","Let me tell you about …","Guess what? …","I'm really happy that …","Unfortunately, …"],"Gợi ý / hỏi lại":["Why don't we …?","How about …?","What do you think about …?","Have you ever …?","I'd love to …"],"Kết thư":["Anyway, I'd better go now.","Write back soon and tell me all your news.","I'm looking forward to hearing from you.","Best wishes,","Love,","Take care,"]};
const PH2={"Mở bài":["It is often argued that …","Nowadays, more and more people …","This essay will discuss …","In my opinion, …","I strongly believe that …"],"Thân bài":["Firstly, …","Another advantage/problem is that …","For example, …","This means that …","As a result, …","On the other hand, …","However, …","Moreover, …"],"Giải pháp":["One possible solution is to …","The government should …","Parents and teachers need to …","It would be better if …"],"Kết bài":["In conclusion, …","To sum up, …","Overall, I believe that …"]};
let WX=null,WXT=null;
const wxKey=n=>"b1wx_"+((USER&&USER.email)||"x")+"_"+n;
function wxSave(){if(!WX||WX.sub)return;try{localStorage.setItem(wxKey(WX.n),JSON.stringify(WX))}catch(e){}}
function openWX(n){if(!REAL){toast("Đề thật chưa mở – cô cần bật mã trên trang giáo viên");return}const t=rwGet(n);if(!t||!t.wx){toast("Đề này chưa có bản tương tác");return}
 let s=null;try{s=JSON.parse(localStorage.getItem(wxKey(n))||"null")}catch(e){}
 WX=s&&!s.sub?{...s,resumed:1}:{n,tab:1,t0:Date.now(),sub:false,t1:"",t2:"",plan:{},ck:{},self:{},view:"p"};go({s:"wreal"})}
const wcount=t=>(String(t||"").trim().match(/[A-Za-z0-9'’-]+/g)||[]).length;
const paraCount=t=>String(t||"").split(/\n\s*\n|\n/).filter(x=>x.trim().length>15).length;
function linkersIn(t){const s=" "+String(t).toLowerCase().replace(/[’]/g,"'").replace(/[^a-z' ]/g," ").replace(/\s+/g," ")+" ";return LNK.filter(l=>s.includes(" "+l+" "))}
function wxChecks(tab,txt,t){const w=wcount(txt),pc=paraCount(txt),lk=linkersIn(txt);
 if(tab===1){const nm=t.wx.t1.to||t.wx.t1.from,pts=t.wx.t1.pts,ck=pts.filter((p,i)=>WX.ck["1-"+i]).length;return[
  [/^\s*(dear|hi|hello)\b/i.test(txt),`Có lời chào (Dear ${nm},)`],[/(best wishes|love|regards|take care|see you|yours|cheers)[,!.]?\s*\n?\s*\S*\s*$/i.test(txt.trim())||/(best wishes|love,|regards|take care)/i.test(txt.slice(-80)),"Có câu kết + ký tên"],
  [pc>=3,`Chia đoạn rõ ràng (${pc} đoạn, nên ≥ 3)`],[w>=120,`Đủ số từ (${w}/120)`],[ck===pts.length,`Trả lời đủ các ý đề yêu cầu (${ck}/${pts.length}) – tick ở phần đề bài`]]}
 return[[w>=250,`Đủ số từ (${w}/250)`],[pc>=4,`Có mở bài – thân bài – kết bài (${pc} đoạn, nên ≥ 4)`],[/(in my opinion|i believe|i think|personally|this essay will|i agree|i disagree|in my view)/i.test(txt),"Nêu rõ quan điểm/hướng bài ở mở bài"],[/(in conclusion|to sum up|to conclude|overall,|in summary)/i.test(txt),"Có đoạn kết luận"],[lk.length>=5,`Dùng từ nối đa dạng (${lk.length}/5)`],[/(for example|for instance|such as)/i.test(txt),"Có ví dụ minh hoạ"]]}
function rWriteReal(){document.body.classList.add("xopen");const t=WX&&REAL&&rwGet(WX.n);if(!t||!t.wx){document.body.classList.remove("xopen");go({s:"write"});return}
 const w1=wcount(WX.t1),w2=wcount(WX.t2);
 $("#root").innerHTML=`<div class="xr" id="xr">
 <div class="xh w"><button class="xback" id="xBk">‹</button><div class="xtitle"><small>${tSrc(t)} · Đề thật</small><b>Writing · ${tNm(t)}</b></div>
  <div class="wtabs"><button data-tab="1" class="${WX.tab===1?"on":""} ${w1>=120?"done":""}">✉️ Task 1 <em>${w1}/120</em></button><button data-tab="2" class="${WX.tab===2?"on":""} ${w2>=250?"done":""}">📝 Task 2 <em>${w2}/250</em></button></div>
  <span class="xclock" id="xClk">⏱</span>${WX.sub?"":`<button class="xsub" id="xSub">Nộp bài</button>`}</div>
 <div class="xseg"><button data-v="p" class="${WX.view==="p"?"on":""}">📄 Đề bài</button><button data-v="q" class="${WX.view==="q"?"on":""}">${WX.sub?"📊 Tự chấm":"✍️ Bài viết"}</button></div>
 <div class="xb" data-v="${WX.view}"><section class="xp" id="xP"></section><section class="xq" id="xQ"></section></div></div>`;
 wxLeft(t);wxRight(t);
 $("#xBk").onclick=()=>{if(!WX.sub)toast("Bài viết được lưu nháp trên máy");xClose()};
 document.querySelectorAll("[data-tab]").forEach(b=>b.onclick=()=>{WX.tab=+b.dataset.tab;wxSave();rWriteReal()});
 document.querySelectorAll(".xseg button").forEach(b=>b.onclick=()=>{WX.view=b.dataset.v;$(".xb").dataset.v=WX.view;document.querySelectorAll(".xseg button").forEach(x=>x.classList.toggle("on",x===b))});
 const sb=$("#xSub");if(sb)sb.onclick=()=>wxSubmit(t);
 clearInterval(WXT);const tick=()=>{const e=$("#xClk");if(!e||V.s!=="wreal"){clearInterval(WXT);return}if(WX.sub){e.textContent="⏱ "+(WX.min||0)+" phút";return}const l=Math.max(0,3600-Math.floor((Date.now()-WX.t0)/1000));e.textContent="⏱ "+Math.floor(l/60)+":"+String(l%60).padStart(2,"0");e.classList.toggle("low",l<300&&l>0)};tick();WXT=setInterval(tick,1000)}
function wxLeft(t){const X=$("#xP");
 if(WX.sub){const M=WX.tab===1?t.wr.m1:t.wr.m2,lvs=M&&typeof M==='object'?Object.keys(M):null,lv=lvs?(lvs.includes(WX.lv)?WX.lv:(lvs.find(x=>x.startsWith('B1'))||lvs[0])):null,m=lvs?M[lv]:M,mine=WX.tab===1?WX.t1:WX.t2;const mk=s=>{let h=esc(s);LNK.filter(l=>l.length>3).sort((a,b)=>b.length-a.length).forEach(l=>{h=h.replace(new RegExp("\\b("+l.replace(/'/g,"['’]")+")\\b","gi"),"<mark>$1</mark>")});return h};
  X.innerHTML=`<div style="max-width:980px;margin:0 auto"><div class="qh"><div><small>${WX.tab===1?"TASK 1 · THƯ/EMAIL":"TASK 2 · BÀI LUẬN"}</small><h3>So sánh với bài mẫu của sách</h3></div><small>Từ nối được <mark style="background:#EEEBFF;color:var(--v);border-radius:4px;padding:0 3px">đánh dấu</mark></small></div>
  <div class="cmp"><div><h5>Bài của em <span>${wcount(mine)} từ · ${linkersIn(mine).length} từ nối</span></h5><div class="tx">${mine.trim()?mk(mine):"<i class='mut'>(chưa viết)</i>"}</div></div><div style="border-top:4px solid var(--ok)">${lvs?`<div class="wtabs" style="margin-bottom:8px">${lvs.map(x=>`<button data-lv="${x}" class="${x===lv?"on":""}">Bài mẫu ${x}</button>`).join("")}</div>`:""}<h5>Bài mẫu${lv?" mức "+lv:""} <span>${wcount(m)} từ · ${linkersIn(m).length} từ nối</span></h5><div class="tx">${mk(m||"")}</div></div></div></div>`;X.querySelectorAll("[data-lv]").forEach(b=>b.onclick=()=>{WX.lv=b.dataset.lv;wxLeft(t)});return}
 if(WX.tab===1){const T=t.wx.t1;X.innerHTML=`<div class="wsit">📌 ${esc(T.sit)}</div>
${T.mail&&T.mail.length?`  <div class="mail"><div class="mh"><div class="av">${esc(T.from[0])}</div><div style="flex:1"><b>${esc(T.from)}</b><small>gửi tới: em · Hộp thư đến</small></div><small style="color:var(--mut)">✉️</small></div><div class="mb"><p class="dots">……</p>${T.mail.map(x=>`<p>${esc(x)}</p>`).join("")}<p>${esc(T.from)}</p></div></div>`:""}
  <div class="wtask"><h4><span>✅ ${esc(T.task)} ${T.pg?"Gợi ý các ý nên viết:":"Em cần:"}</span><small class="mut">≥ 120 từ · ~20 phút</small></h4>${T.pts.map((p,i)=>`<label class="ck ${WX.ck["1-"+i]?"done":""}"><input type="checkbox" data-ck="1-${i}" ${WX.ck["1-"+i]?"checked":""}><span>${esc(p)}</span></label>`).join("")}
  <div class="plan" style="margin-top:10px"><div class="mut" style="font-size:.72rem;font-weight:800;letter-spacing:.06em">📝 GHI Ý NHANH TRƯỚC KHI VIẾT</div>${T.pts.map((p,i)=>`<label>${i+1}. ${esc(p)}<input data-pl="1-${i}" value="${esc(WX.plan["1-"+i]||"")}" placeholder="ý của em (tiếng Anh hoặc tiếng Việt)…"></label>`).join("")}</div></div>`}
 else{const T=t.wx.t2;X.innerHTML=`<div class="essay"><small>TASK 2 · BÀI LUẬN · ≥ 250 TỪ · ~40 PHÚT</small><blockquote>${esc(T.topic)}</blockquote><div class="qq">❓ ${esc(T.q)}</div><span class="tyc">Dạng bài: ${TY2[T.ty]}</span><div class="mut" style="font-size:.82rem;margin-top:10px">Give reasons for your answer and include any relevant examples from your own experience or knowledge.</div></div>
  <div class="wtask"><h4><span>🧱 Dàn ý của em</span><button class="xt" id="wSk">Chèn khung bài ↘</button></h4><div class="plan">${[["2-0","Mở bài – em sẽ nói gì / quan điểm"],["2-1","Thân bài 1 – ý chính + ví dụ"],["2-2","Thân bài 2 – ý chính + ví dụ"],["2-3","Kết bài – tóm tắt"]].map(([k,l])=>`<label>${l}<input data-pl="${k}" value="${esc(WX.plan[k]||"")}" placeholder="ghi ý ngắn…"></label>`).join("")}</div></div>`}
 X.querySelectorAll("[data-ck]").forEach(c=>c.onchange=()=>{WX.ck[c.dataset.ck]=c.checked;c.closest(".ck").classList.toggle("done",c.checked);wxSave();wxChecksPaint(t)});
 X.querySelectorAll("[data-pl]").forEach(i=>i.oninput=()=>{WX.plan[i.dataset.pl]=i.value;wxSave()});
 const sk=$("#wSk");if(sk)sk.onclick=()=>{const ta=$("#wTa");if(ta.value.trim()&&!confirm("Khung bài sẽ được chèn vào cuối bài đang viết. Tiếp tục?"))return;ta.value=(ta.value.trim()?ta.value.trim()+"\n\n":"")+SK2[t.wx.t2.ty];ta.dispatchEvent(new Event("input"));if(innerWidth<900){WX.view="q";rWriteReal()}toast("Đã chèn khung – thay các dấu … bằng ý của em, xoá phần [ngoặc vuông]")}}
function wxRight(t){const X=$("#xQ");
 if(WX.sub){const C=[["ta","Hoàn thành yêu cầu","Trả lời đủ ý đề hỏi, đúng dạng thư/bài luận, đủ số từ"],["org","Bố cục & liên kết","Chia đoạn hợp lý, có mở – thân – kết, dùng từ nối"],["voc","Từ vựng","Đúng chủ đề, ít lặp từ, có cụm từ hay"],["gra","Ngữ pháp","Đúng thì, có câu phức, ít lỗi chính tả"]];
  const est=wxEst();X.innerHTML=`<div class="rs"><div class="big"><div class="ring" style="--p:${est*10}"><b>${est.toFixed(1)}<small>/ 10</small></b></div><div><h3>Tự chấm bài viết</h3><span class="lvl ${est>=4?"ok":"no"}">${est>=4?"✅ Ước tính đạt B1":"Kéo thanh để tự chấm"}</span><div class="mut" style="font-size:.8rem;margin-top:6px">Task 1 tính 1/3, Task 2 tính 2/3 điểm Viết. Cô sẽ xem bài và nhận xét trên bảng giáo viên.</div></div></div>
   ${[1,2].map(k=>`<div style="margin-top:14px"><b>${k===1?"✉️ Task 1":"📝 Task 2"}</b> <span class="mut" style="font-size:.8rem">· ${wcount(k===1?WX.t1:WX.t2)} từ</span><div class="sl">${C.map(([id,l,d])=>`<div><span>${l}</span><input type="range" min="0" max="10" step="0.5" value="${(WX.self[k+id]??5)}" data-sl="${k}${id}"><b data-slv="${k}${id}">${WX.self[k+id]??5}</b><small>${d}</small></div>`).join("")}</div></div>`).join("")}
   <div class="rbtn"><button class="pri" data-w="zalo">📨 Gửi bài cho cô qua Zalo</button><button data-w="again">↺ Viết lại đề này</button><button data-w="back">‹ Về trang Viết</button></div></div>
   <div class="rs"><b>Bài em đã nộp – kiểm tra nhanh</b>${[1,2].map(k=>`<div class="chks" style="padding:8px 0 0"><div class="mut" style="font-size:.72rem;font-weight:800">${k===1?"TASK 1":"TASK 2"}</div>${wxChecks(k,k===1?WX.t1:WX.t2,t).map(([ok,l])=>`<div class="${ok?"y":""}"><i>${ok?"✓":"·"}</i>${esc(l)}</div>`).join("")}</div>`).join("")}</div>`;
  X.querySelectorAll("[data-sl]").forEach(s=>s.oninput=()=>{WX.self[s.dataset.sl]=+s.value;X.querySelector(`[data-slv="${s.dataset.sl}"]`).textContent=s.value;const e=wxEst();X.querySelector(".ring").style.setProperty("--p",e*10);X.querySelector(".ring b").innerHTML=e.toFixed(1)+"<small>/ 10</small>";clearTimeout(wxSave.t);wxSave.t=setTimeout(()=>{const it=(P.wr||[]).find(x=>x.t===WX.at);if(it){it.self={...WX.self};it.est=wxEst();saveLocal();queueSave()}},800)});
  X.querySelectorAll("[data-w]").forEach(b=>b.onclick=()=>{const w=b.dataset.w;if(w==="zalo")copyZalo(`✍️ WRITING B1 · ${tNm(t)} (${tSrc(t)})\nHọc viên: ${USER.name}\nTự chấm ≈ ${wxEst().toFixed(1)}/10\n\nTASK 1 (${wcount(WX.t1)} từ):\n${WX.t1}\n\nTASK 2 (${wcount(WX.t2)} từ):\n${WX.t2}`);else if(w==="again"){WX={n:t.n,tab:1,t0:Date.now(),sub:false,t1:"",t2:"",plan:{},ck:{},self:{},view:"p"};wxSave();rWriteReal()}else xClose()});return}
 const tab=WX.tab,txt=tab===1?WX.t1:WX.t2,min=tab===1?120:250,PH=tab===1?PH1:PH2,nm=t.wx.t1.to||t.wx.t1.from;
 X.innerHTML=`<div class="ed"><div class="edbar"><div class="stat"><b id="wW">0</b><small>/ ${min} từ</small></div><div class="stat"><b id="wP">0</b><small>đoạn</small></div><div class="stat"><b id="wS">0</b><small>câu</small></div><div class="stat"><b id="wL">0</b><small>từ nối</small></div><div class="stat"><b id="wA">0</b><small>từ/câu</small></div></div>
  <div class="wbar"><s id="wBar"></s></div>
  <div class="edw"><textarea id="wTa" spellcheck="true" placeholder="${tab===1?`Dear ${nm},\n\nThanks for your email…`:"Viết bài luận của em ở đây… (Enter 2 lần để sang đoạn mới)"}">${esc(txt)}</textarea></div>
  <div class="lnk" id="wLk"></div>
  <div class="chks" id="wCk"></div>
  <details class="help" open><summary>💬 Cụm câu hay – bấm để chèn vào bài</summary><div class="hb">${Object.entries(PH).map(([h,L])=>`<div><h5>${h}</h5><div class="phr">${L.map(x=>`<button data-ph="${esc(x.replace("{N}",nm))}">${esc(x.replace("{N}",nm))}</button>`).join("")}</div></div>`).join("")}</div></details>
  ${tab===1?`<button class="xsub" id="wNext" style="align-self:flex-end">Sang Task 2 ›</button>`:""}</div>`;
 const ta=$("#wTa");ta.oninput=()=>{if(WX.tab===1)WX.t1=ta.value;else WX.t2=ta.value;wxStats(t);clearTimeout(wxRight.t);wxRight.t=setTimeout(wxSave,400)};
 X.querySelectorAll("[data-ph]").forEach(b=>b.onclick=()=>{const v=b.dataset.ph,s=ta.selectionStart??ta.value.length,e=ta.selectionEnd??s,pre=ta.value.slice(0,s),add=(pre&&!/\s$/.test(pre)?(/,$/.test(v)?"\n\n":" "):"")+v+(/,$/.test(v)?"\n":" ");ta.value=pre+add+ta.value.slice(e);ta.focus();const c=(pre+add).length;ta.setSelectionRange(c,c);ta.dispatchEvent(new Event("input"))});
 const nx=$("#wNext");if(nx)nx.onclick=()=>{WX.tab=2;wxSave();rWriteReal()};
 wxStats(t)}
function wxStats(t){const tab=WX.tab,txt=tab===1?WX.t1:WX.t2,min=tab===1?120:250,w=wcount(txt),sn=(txt.match(/[.!?]+(\s|$)/g)||[]).length,lk=linkersIn(txt);
 const set=(id,v)=>{const e=$("#"+id);if(e)e.textContent=v};set("wW",w);set("wP",paraCount(txt));set("wS",sn);set("wL",lk.length);set("wA",sn?Math.round(w/sn):0);
 const b=$("#wBar");if(b){b.style.width=Math.min(100,w/min*100)+"%";b.classList.toggle("full",w>=min)}
 const L=$("#wLk");if(L)L.innerHTML=lk.length?"<small class='mut' style='font-weight:700;font-size:.74rem;margin-right:4px'>Từ nối em đã dùng:</small>"+lk.map(x=>`<span>${esc(x)}</span>`).join(""):"<small class='mut'>Từ nối em dùng sẽ hiện ở đây (firstly, however, for example…)</small>";
 const tb=document.querySelector(`[data-tab="${tab}"]`);if(tb){tb.querySelector("em").textContent=w+"/"+min;tb.classList.toggle("done",w>=min)}
 wxChecksPaint(t)}
function wxChecksPaint(t){const c=$("#wCk");if(!c)return;const tab=WX.tab;c.innerHTML=`<div class="mut" style="font-size:.72rem;font-weight:800;letter-spacing:.06em">KIỂM TRA TỰ ĐỘNG</div>`+wxChecks(tab,tab===1?WX.t1:WX.t2,t).map(([ok,l])=>`<div class="${ok?"y":""}"><i>${ok?"✓":"·"}</i>${esc(l)}</div>`).join("")}
function wxEst(){const g=k=>["ta","org","voc","gra"].reduce((a,c)=>a+(WX.self[k+c]??5),0)/4;return Math.round((g(1)/3+g(2)*2/3)*10)/10}
function wxSubmit(t){const w1=wcount(WX.t1),w2=wcount(WX.t2);if(w1+w2<30){toast("Em viết bài trước rồi mới nộp nhé");return}
 if((w1<120||w2<250)&&!WX.warn){WX.warn=1;toast(`Task 1: ${w1}/120 từ · Task 2: ${w2}/250 từ – bấm Nộp lần nữa nếu vẫn muốn nộp`);setTimeout(()=>{if(WX)WX.warn=0},4000);return}
 clearInterval(WXT);WX.sub=true;WX.min=Math.max(1,Math.round((Date.now()-WX.t0)/60000));WX.at=Date.now();
 P.wr=(P.wr||[]).concat([{id:"W"+t.n,kind:"real",title:"Writing · "+tNm(t)+" · "+tSrc(t),t:WX.at,t1:WX.t1.trim(),t2:WX.t2.trim(),w1,w2,min:WX.min}]).slice(-20);
 if(!P.days.includes(today()))P.days.push(today());P.last={k:"W"+t.n,t:Date.now(),title:"Writing · "+tNm(t)};saveLocal();queueSave();
 try{localStorage.removeItem(wxKey(t.n))}catch(e){}toast("Đã nộp – xem bài mẫu và tự chấm nhé");WX.view="q";rWriteReal()}
/* =================== SỔ TỪ · FLASHCARD =================== */
const VIV=[1,3,7,16,35],DAY=864e5;
const vList=()=>(P.vocab||[]);
const vDue=()=>vList().filter(x=>(x.due||0)<=Date.now()&&(x.box||0)<5);
function vSay(w){try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(w);u.lang="en-US";u.rate=.9;speechSynthesis.speak(u)}catch(e){}}
function vSave(){saveLocal();queueSave()}
function vCtxHTML(x,blank){const c=esc(x.ctx||""),w=x.w.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");return c.replace(new RegExp("\\b("+w+")\\b","i"),blank?'<b class="vbl">______</b>':"<b>$1</b>")}
let VF="all";
function rVocab(){const L=vList().slice().reverse(),due=vDue().length,known=L.filter(x=>(x.box||0)>=3).length,noM=L.filter(x=>!x.mean).length,cl=L.filter(x=>x.ctx).length;
 const F=VF==="nomean"?L.filter(x=>!x.mean):VF==="known"?L.filter(x=>(x.box||0)>=3):VF==="learn"?L.filter(x=>(x.box||0)<3):L;
 $("#root").innerHTML=`<div class="top"><div class="trow"><button class="back" id="vBk">‹</button><span style="flex:1"></span>${avHTML()}</div><div class="hi" style="font-size:1.45rem">📒 Sổ từ của em</div><div class="sub">Từ em lưu khi đọc bài + từ tự thêm · ôn lại cách quãng 1–3–7–16–35 ngày</div>
 <div class="tiles" style="grid-template-columns:repeat(3,1fr);margin-top:14px"><div class="tile"><b style="font-size:1.4rem">${L.length}</b><span>Tổng số từ</span></div><div class="tile"><b style="font-size:1.4rem">${due}</b><span>Đến hạn ôn</span></div><div class="tile"><b style="font-size:1.4rem">${known}</b><span>Đã thuộc</span></div></div></div><main>
 <div class="card wide vact">${L.length?`<button class="btn" data-vr="due" ${due?"":"disabled"}>🔁 Ôn ${due} từ đến hạn</button><button class="btn lt" data-vr="all">🃏 Lật thẻ tất cả</button><button class="btn lt" data-vr="cloze" ${cl?"":"disabled"}>✍️ Điền từ vào câu</button>`:`<div class="mut">Chưa có từ nào. Khi làm đề thật Reading, em <b>bôi đen một từ</b> rồi bấm <b>＋ Sổ từ</b> – hoặc thêm từ ở ô bên dưới.</div>`}</div>
 <div class="card wide"><b>＋ Thêm từ</b><div class="vadd"><input id="vW" placeholder="từ / cụm từ tiếng Anh"><input id="vM" placeholder="nghĩa tiếng Việt"><button class="btn sm" id="vAdd">Thêm</button></div></div>
 ${L.length?`<div class="card wide"><div class="trow" style="flex-wrap:wrap;gap:6px"><b style="flex:1">Danh sách từ</b>${[["all","Tất cả"],["learn","Đang học"],["nomean","Chưa có nghĩa ("+noM+")"],["known","Đã thuộc"]].map(([k,l])=>`<button class="pill ${VF===k?"":"off"}" data-vf="${k}">${l}</button>`).join("")}</div>
  ${noM?`<div class="mut" style="font-size:.82rem;margin:6px 0">💡 Gõ nghĩa tiếng Việt cho từng từ để thẻ ôn có mặt sau đầy đủ.</div>`:""}
  ${F.map(x=>`<div class="vrow"><div class="vtop"><button class="vsp" data-sp="${esc(x.w)}">🔊</button><b>${esc(x.w)}</b><span class="vbox">${[0,1,2,3,4].map(i=>`<i class="${i<(x.box||0)?"on":""}"></i>`).join("")}</span><button class="vdel" data-del="${x.t}" title="Xoá">🗑</button></div>
   <input class="vmean" data-mean="${x.t}" value="${esc(x.mean||"")}" placeholder="✏️ gõ nghĩa…">${x.ctx?`<div class="vctx">${vCtxHTML(x)}</div>`:""}${x.src?`<div class="vsrc">${esc(x.src)}</div>`:""}</div>`).join("")||'<div class="mut">Không có từ nào ở mục này.</div>'}
  <div class="btnrow"><button class="btn sm lt" id="vCopy">📋 Copy cả sổ (dán vào Quizlet)</button></div></div>`:""}</main>`;
 $("#vBk").onclick=()=>{TAB="read";paintNav();go({s:"read"})};
 document.querySelectorAll("[data-vr]").forEach(b=>b.onclick=()=>vStart(b.dataset.vr));
 document.querySelectorAll("[data-vf]").forEach(b=>b.onclick=()=>{VF=b.dataset.vf;rVocab()});
 document.querySelectorAll("[data-sp]").forEach(b=>b.onclick=()=>vSay(b.dataset.sp));
 document.querySelectorAll("[data-mean]").forEach(i=>i.onchange=()=>{const x=vList().find(v=>v.t===+i.dataset.mean);if(x){x.mean=i.value.trim();x.u=Date.now();vSave();toast("Đã lưu nghĩa")}});
 document.querySelectorAll("[data-del]").forEach(b=>b.onclick=()=>{const x=vList().find(v=>v.t===+b.dataset.del);if(!x)return;if(!b.dataset.ok){b.dataset.ok=1;b.textContent="Xoá?";setTimeout(()=>{b.textContent="🗑";delete b.dataset.ok},2500);return}P.vocab=vList().filter(v=>v.t!==x.t);vSave();rVocab()});
 $("#vAdd").onclick=()=>{const w=$("#vW").value.trim(),m=$("#vM").value.trim();if(!w){toast("Em gõ từ trước nhé");return}if(vList().some(x=>x.w.toLowerCase()===w.toLowerCase())){toast("Từ này đã có trong sổ");return}P.vocab=vList().concat([{w,mean:m,ctx:"",src:"Tự thêm",t:Date.now(),box:0,due:Date.now()}]);vSave();rVocab()};
 $("#vM").onkeydown=e=>{if(e.key==="Enter")$("#vAdd").click()};
 const cp=$("#vCopy");if(cp)cp.onclick=()=>{try{navigator.clipboard.writeText(vList().map(x=>x.w+"\t"+(x.mean||"")+(x.ctx?" — "+x.ctx:"")).join("\n"))}catch(e){}toast("Đã copy – mở Quizlet › Nhập (Import) › dán vào")}}
let VR=null;
function vStart(kind){let L=kind==="due"?vDue():kind==="cloze"?vList().filter(x=>x.ctx):vList().slice();L=L.sort(()=>Math.random()-.5).slice(0,20);if(!L.length){toast("Chưa có từ để ôn");return}
 VR={kind,L:L.map(x=>x.t),i:0,flip:false,res:{ok:0,mid:0,no:0},again:[]};go({s:"vrev"})}
function vRate(x,r){x.n=(x.n||0)+1;x.u=Date.now();if(r===0){x.box=0;x.due=Date.now();VR.again.push(x.t);VR.res.no++}else{x.box=Math.min(5,(x.box||0)+(r===2?2:1));x.due=Date.now()+VIV[Math.min(4,x.box-1)]*DAY;r===2?VR.res.ok++:VR.res.mid++}vSave()}
function rVocabRev(){if(!VR){go({s:"vocab"});return}
 if(VR.i>=VR.L.length&&VR.again.length){VR.L=VR.L.concat(VR.again);VR.again=[]}
 if(VR.i>=VR.L.length){const r=VR.res;$("#root").innerHTML=`<div class="top light"><div class="trow"><button class="back" id="vBk">‹</button><b style="flex:1">Ôn từ xong!</b></div></div><main><div class="card wide" style="text-align:center"><div style="font-size:3rem">🎉</div><b style="font-size:1.2rem">Em vừa ôn ${new Set(VR.L).size} từ</b><div class="mut" style="margin:6px 0 12px">😎 Dễ: ${r.ok} · 🙂 Nhớ: ${r.mid} · 😕 Chưa nhớ (đã ôn lại): ${r.no}</div><div class="mut" style="font-size:.85rem">Từ nhớ rồi sẽ quay lại sau 1 → 3 → 7 → 16 → 35 ngày.</div><div class="btnrow" style="justify-content:center"><button class="btn" id="vEnd">Về Sổ từ</button></div></div></main>`;$("#vBk").onclick=$("#vEnd").onclick=()=>go({s:"vocab"});return}
 const x=vList().find(v=>v.t===VR.L[VR.i]);if(!x){VR.i++;return rVocabRev()}
 const n=VR.L.length,pct=Math.round(VR.i/n*100),cl=VR.kind==="cloze";
 $("#root").innerHTML=`<div class="top light"><div class="trow"><button class="back" id="vBk">‹</button><div style="flex:1"><div class="mut">${cl?"Điền từ vào câu":"Lật thẻ"} · ${VR.i+1}/${n}</div><div class="bar" style="margin-top:4px"><i style="width:${pct}%"></i></div></div></div></div><main>
 ${cl?`<div class="card wide vcz"><div class="mut" style="font-size:.78rem;font-weight:800;letter-spacing:.06em">ĐIỀN TỪ CÒN THIẾU</div><div class="vctx big">${vCtxHTML(x,true)}</div>${x.mean?`<div class="mut">Gợi ý nghĩa: <b>${esc(x.mean)}</b></div>`:`<div class="mut">Gợi ý: bắt đầu bằng “${esc(x.w[0])}”, ${x.w.length} chữ cái</div>`}
  <div class="vadd" style="margin-top:12px"><input id="vIn" placeholder="gõ từ…" autocomplete="off" autocapitalize="off" ${VR.flip?"disabled":""} value="${esc(VR.typed||"")}"><button class="btn sm" id="vChk" ${VR.flip?"disabled":""}>Kiểm tra</button></div>
  ${VR.flip?`<div class="fb ${VR.okc?"ok":"no"}" style="margin-top:10px">${VR.okc?"✓ Chính xác!":"✗ Đáp án: <b>"+esc(x.w)+"</b>"} <button class="vsp" data-sp="${esc(x.w)}">🔊</button></div><div class="vrate">${VR.okc?`<button class="btn" data-r="2">Tiếp ›</button>`:`<button class="btn" data-r="0">Tiếp ›</button>`}</div>`:""}</div>`
 :`<div class="vcard wide ${VR.flip?"flip":""}" id="vCard"><div class="vf vff"><button class="vsp" data-sp="${esc(x.w)}">🔊</button><div class="vw">${esc(x.w)}</div><div class="mut">${esc(x.src||"")}</div><div class="vtap">Chạm để lật thẻ</div></div>
  <div class="vf vfb"><div class="vw sm">${esc(x.w)}</div>${x.mean?`<div class="vm">${esc(x.mean)}</div>`:`<input class="vmean" id="vMe" placeholder="✏️ chưa có nghĩa – gõ nghĩa vào đây">`}${x.ctx?`<div class="vctx">${vCtxHTML(x)}</div>`:""}</div></div>
  ${VR.flip?`<div class="vrate wide"><button class="btn lt r0" data-r="0">😕 Chưa nhớ</button><button class="btn lt r1" data-r="1">🙂 Nhớ rồi</button><button class="btn lt r2" data-r="2">😎 Quá dễ</button></div><div class="mut wide" style="text-align:center;font-size:.78rem">Phím tắt: 1 · 2 · 3</div>`:`<div class="mut wide" style="text-align:center;font-size:.8rem;margin-top:10px">Nghĩ nghĩa của từ trước, rồi chạm thẻ (hoặc phím Space)</div>`}`}
 </main>`;
 $("#vBk").onclick=()=>go({s:"vocab"});
 document.querySelectorAll("[data-sp]").forEach(b=>b.onclick=e=>{e.stopPropagation();vSay(b.dataset.sp)});
 const card=$("#vCard");if(card)card.onclick=e=>{if(e.target.tagName==="INPUT")return;if(!VR.flip){VR.flip=true;rVocabRev();vSay(x.w)}};
 const me=$("#vMe");if(me)me.onchange=()=>{x.mean=me.value.trim();x.u=Date.now();vSave()};
 document.querySelectorAll("[data-r]").forEach(b=>b.onclick=()=>{const m=$("#vMe");if(m&&m.value.trim()){x.mean=m.value.trim()}vRate(x,+b.dataset.r);VR.i++;VR.flip=false;VR.typed="";rVocabRev()});
 const ck=$("#vChk"),inp=$("#vIn");if(ck){const chk=()=>{const v=inp.value.trim().toLowerCase().replace(/[^\w\s'-]/g,"");if(!v)return;VR.typed=inp.value;VR.okc=v===x.w.toLowerCase().replace(/[^\w\s'-]/g,"");VR.flip=true;rVocabRev();vSay(x.w)};ck.onclick=chk;inp.onkeydown=e=>{if(e.key==="Enter")chk()};setTimeout(()=>inp.focus(),50)}}
document.addEventListener("keydown",e=>{if(!V||V.s!=="vrev"||!VR||/INPUT|TEXTAREA/.test(document.activeElement.tagName))return;
 if(e.key===" "&&!VR.flip&&VR.kind!=="cloze"){e.preventDefault();const c=$("#vCard");if(c)c.click()}
 else if(VR.flip&&"123".includes(e.key)){const b=document.querySelector(`[data-r="${+e.key-1}"]`)||document.querySelector("[data-r]");if(b)b.click()}
 else if(VR.flip&&e.key==="Enter"){const b=document.querySelector("[data-r]");if(b)b.click()}});
/* =================== CÀI APP (PWA) =================== */
let BIP=null;window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();BIP=e;document.querySelectorAll(".instBtn").forEach(b=>b.hidden=false)});
const isStandalone=()=>matchMedia("(display-mode: standalone)").matches||navigator.standalone===true;
function installCard(){if(isStandalone())return"";const ios=/iphone|ipad|ipod/i.test(navigator.userAgent);
 return `<div class="card wide inst"><div class="trow"><div class="ic" style="background:#EEEBFF;color:var(--v)">📲</div><div style="flex:1"><b>Cài “B1 của em” lên màn hình điện thoại</b><div class="mut" style="font-size:.84rem">Mở nhanh như app, toàn màn hình, bài đang làm vẫn lưu khi mạng yếu.</div></div></div>
 ${ios?`<div class="mut" style="font-size:.85rem;margin-top:8px">Trên iPhone: mở bằng <b>Safari</b> → bấm nút <b>Chia sẻ</b> (ô vuông có mũi tên lên) → <b>Thêm vào MH chính</b> → <b>Thêm</b>.</div>`:`<div class="btnrow"><button class="btn sm instBtn" ${BIP?"":"hidden"} onclick="doInstall()">📲 Cài app</button></div><div class="mut" style="font-size:.82rem;margin-top:6px">Nếu không thấy nút: mở menu ⋮ của Chrome → <b>Thêm vào màn hình chính</b> / <b>Cài đặt ứng dụng</b>.</div>`}</div>`}
async function doInstall(){if(!BIP)return;BIP.prompt();try{const r=await BIP.userChoice;if(r.outcome==="accepted")toast("Đã cài – app nằm trên màn hình chính")}catch(e){}BIP=null}
if("serviceWorker" in navigator&&location.protocol==="https:")window.addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));
