/* Hình vẽ: nhân vật và bối cảnh của 12 chặng, vẽ bằng SVG nên nhẹ và nét ở mọi cỡ màn hình */
const ART=(()=>{
const INK="#1b1f3b";
const HAIR={
 short:["",'<path d="M55 88Q46 32 100 30T145 88Q142 66 124 58 92 70 68 60 58 70 55 88Z"/>'],
 side:["",'<path d="M55 90Q44 30 104 28 152 30 145 90 141 70 134 62 104 62 84 46 76 62 62 66 57 76 55 90Z"/>'],
 bob:['<path d="M46 126Q38 28 100 28T154 126Q140 138 126 130H74Q60 138 46 126Z"/>','<path d="M56 92Q50 34 100 32T144 92Q140 70 130 60 100 72 72 58 60 70 56 92Z"/>'],
 long:['<path d="M44 92Q42 26 100 26T156 92Q156 140 166 172H34Q44 140 44 92Z"/>','<path d="M56 94Q50 34 100 32T144 94Q140 66 104 48 72 60 56 94Z"/>'],
 bun:['<circle cx="100" cy="24" r="19"/>','<path d="M55 90Q48 32 100 31T145 90Q140 62 100 54 60 62 55 90Z"/>'],
 curly:['<g><circle cx="58" cy="66" r="21"/><circle cx="142" cy="66" r="21"/><circle cx="52" cy="98" r="18"/><circle cx="148" cy="98" r="18"/></g>','<g><circle cx="70" cy="48" r="18"/><circle cx="100" cy="40" r="21"/><circle cx="130" cy="48" r="18"/></g>']};
const EXTRA={
 apron:'<path d="M70 146 78 200H122L130 146 118 172H82Z" fill="#1b1f3b"/>',
 coat:'<path d="M20 200Q22 152 76 145L100 200 124 145Q178 152 180 200Z" fill="#fff"/><path d="M76 146Q70 184 100 184T124 146" fill="none" stroke="#1b1f3b" stroke-width="5"/><circle cx="100" cy="186" r="8" fill="#9aa3c4"/>',
 headset:'<path d="M54 92Q50 26 100 26T146 92" fill="none" stroke="#1b1f3b" stroke-width="7"/><rect x="46" y="80" width="15" height="28" rx="7" fill="#1b1f3b"/><rect x="139" y="80" width="15" height="28" rx="7" fill="#1b1f3b"/><path d="M52 106Q56 128 82 126" fill="none" stroke="#1b1f3b" stroke-width="4"/>',
 blazer:'<path d="M20 200Q22 152 76 145L100 196 124 145Q178 152 180 200Z" fill="#1b1f3b"/>',
 cap:'<path d="M54 72Q56 26 100 26T146 72Z" fill="#1b1f3b"/><path d="M50 70H150Q156 80 144 80H56Q44 80 50 70Z" fill="#363c66"/>',
 scarf:'<path d="M70 136Q100 156 130 136L136 156Q100 176 64 156Z" fill="#ffd23f"/><path d="M116 160 132 200H112L104 164Z" fill="#f2b705"/>'};
/* da, tóc, kiểu tóc, áo, phụ kiện, kính */
const WHO=[["#f3c6a0","#5a3420","side","#2f6fd6"],["#f7d3b5","#a4471f","bun","#fff","apron"],["#8d5a3b","#1f1720","short","#ffd23f"],["#efc3a2","#8a8794","short","#7fa7d9","cap"],["#e8b48c","#3b2520","bob","#f28b6c","scarf"],["#f0c49a","#17151f","bob","#9ed3cc","coat",1],["#6f4630","#17131a","curly","#b9a6f5","headset"],["#fbdcc4","#d79a3c","bun","#fff","blazer"],["#f3c9a5","#33202a","long","#fff","blazer",1],["#a86f49","#241619","curly","#ff8a5c"],["#f6d0b0","#2b2b38","side","#6fc0a0","",1],["#f9d8bf","#c2572b","long","#7d6be0","scarf"]];
const GEN="mfmmffffffmf";
function bust(i,at=""){const[sk,hr,st,tp,ex,gl]=WHO[i],h=HAIR[st],late=ex==="headset"||ex==="cap";
 return`<svg class="bust" ${at} viewBox="0 0 200 200" aria-hidden="true"><g fill="${hr}">${h[0]}</g><path d="M20 200Q22 152 78 145H122Q178 152 180 200Z" fill="${tp}"/><path d="M128 146Q178 152 180 200H150Q152 164 128 146Z" fill="#000" opacity=".09"/><path d="M84 118H116V146Q100 164 84 146Z" fill="${sk}"/><path d="M84 128Q100 142 116 128V138Q100 150 84 138Z" fill="#000" opacity=".13"/>${late?"":EXTRA[ex]||""}<circle cx="58" cy="94" r="9" fill="${sk}"/><circle cx="142" cy="94" r="9" fill="${sk}"/><ellipse cx="100" cy="88" rx="43" ry="47" fill="${sk}"/><path d="M118 45Q143 56 143 88T108 135Q130 120 130 88T118 45Z" fill="#000" opacity=".07"/><ellipse cx="82" cy="72" rx="20" ry="14" fill="#fff" opacity=".16"/><g fill="#e8604c" opacity=".28"><ellipse cx="74" cy="106" rx="9" ry="6"/><ellipse cx="126" cy="106" rx="9" ry="6"/></g><g fill="${hr}">${h[1]}</g>${ex==="cap"?"":'<path d="M72 50Q84 37 104 37" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".22"/>'}${late?EXTRA[ex]:""}<g class="eyes" fill="${INK}"><ellipse cx="83" cy="92" rx="4.500" ry="5.500"/><ellipse cx="117" cy="92" rx="4.500" ry="5.500"/></g><path d="M75 80Q83 75 90 79M110 79Q117 75 125 80" fill="none" stroke="${hr}" stroke-width="4" stroke-linecap="round"/>${gl?`<g fill="none" stroke="${INK}" stroke-width="3"><circle cx="83" cy="92" r="13"/><circle cx="117" cy="92" r="13"/><path d="M96 90h8"/></g>`:""}<path class="mouth" d="M86 110H114Q112 125 100 125T86 110Z" fill="#7a1f2b"/><path d="M89 110H111V113Q100 116 89 113Z" fill="#fff"/></svg>`}
/* hình 3D: Fluent Emoji của Microsoft (MIT), tên tệp là mã Unicode */
const em=(h,c="")=>`<img class="em ${c}" src="img/${h}.webp" alt="" width="64" height="64" decoding="async">`;
/* ba đồ vật của từng chặng: một lớn, hai nhỏ */
const PROP=[["2615","1f950","1f4ac"],["1f35c","1f355","1f957"],["1f6cd","1f45f","1f9e2"],["1f695","1f6a6","1f5fa"],["1f6cb","1fab4","1f511"],["1f48a","1fa7a","1fa79"],["1f4e6","260e","1f4ee"],["1f9f3","2708","1f334"],["1f4bb","1f4ca","2615"],["1f381","1f388","1f333"],["1f4a1","1f4c8","1f4ac"],["1f4da","1f3b8","1f319"]];
const scene=(a,who=a-1)=>`<div class="scene" aria-hidden="true">${em(PROP[a-1][2],"p3")}${em(PROP[a-1][1],"p2")}${em(PROP[a-1][0],"p1")}${bust(who)}</div>`;
/* hình của từng bài và con dấu của từng chặng */
const LESSON=[["1f44b","1f4bc","1f3b8","1f4f1"],["1f9cb","1f37d","1f990","1f9fe"],["1f6d2","1f455","1f3f7","1f4e6"],["1f5fa","1f695","1f68c","23f0"],["1f511","1f527","1f9f9","1f6cb"],["1f912","1fa7a","1f48a","1f691"],["260e","1f4c5","1f3e6","1f3a7"],["2708","1f3e8","1f4f8","1f9f3"],["1f91d","1f3e2","1f4ca","1f4dd"],["1f37f","1f389","1f490","1f49d"],["1f4a1","2696","1f4e2","1f9ed"],["1f4d6","1f680","1f3ac","1f9e9"]];
const icon=(a,b)=>LESSON[a-1][b-1]||"1f399";
const STAMP=["1f44b","1f37d","1f6cd","1f695","1f3e0","1f48a","260e","2708","1f4bc","1f490","1f4a1","1f4d6"];
/* giọng người kia trong từng bài: chọn nhân vật cùng giới với giọng đọc */
const VOICE="mmmmmmmmmmmmmmfmffffffffffffmmmmfmffmmmmmmmmmmmm";
const partner=(a,b)=>{const g=VOICE[(a-1)*4+b-1];if(!g||GEN[a-1]===g)return a-1;const o=[...GEN].map((x,i)=>x===g?i:-1).filter(i=>i>=0);return o[(a*3+b)%o.length]};
/* 5 gương mặt cho mức tự tin */
const mood=i=>`<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18" fill="#ffd23f"/><g fill="${INK}"><circle cx="13.500" cy="16.500" r="2.400"/><circle cx="26.500" cy="16.500" r="2.400"/></g>${i===4?`<path d="M11 23H29Q28 32 20 32T11 23Z" fill="#7a1f2b"/>`:`<path d="M12.500 ${[29,27,26,24.5][i]}Q20 ${[22,24.5,26,31][i]} 27.500 ${[29,27,26,24.5][i]}" fill="none" stroke="${INK}" stroke-width="2.600" stroke-linecap="round"/>`}</svg>`;
return{bust,scene,partner,mood,em,icon,STAMP}})();
