/* Nhận xét câu nói bằng luật, chạy trong máy, không dùng AI. Mỗi luật là một lỗi người Việt hay gặp: [mẫu tìm, cách sửa, giải thích].
   Chỉ giữ luật chắc chắn: thà bỏ sót còn hơn báo sai. Thêm luật mới thì chạy lại phép thử: không luật nào được báo lỗi trên câu mẫu của app. */
const GRAM=(()=>{
  const V="go|have|do|like|want|need|know|think|live|work|make|take|get|come|say|see|eat|drink|buy|play|study|speak|help|love|look|feel|call|meet|use|pay|stay|start|leave|find|give|tell|ask|try|wait|book|order|change|send|bring|cook|read|write|learn|talk|visit|open|close|watch|sleep|finish|check|cost|travel";
  const es=v=>v==="have"?"has":/(?:o|ss|sh|ch|x)$/.test(v)?v+"es":/[^aeiou]y$/.test(v)?v.slice(0,-1)+"ies":v+"s";
  const PAST={go:"went",eat:"ate",see:"saw",buy:"bought",meet:"met",have:"had",come:"came",get:"got",do:"did",make:"made",take:"took",drink:"drank",sleep:"slept",leave:"left",work:"worked",study:"studied",visit:"visited",watch:"watched",play:"played",cook:"cooked",call:"called",learn:"learned",stay:"stayed"};
  const BASE={went:"go",saw:"see",had:"have",got:"get",ate:"eat",bought:"buy",came:"come",took:"take",made:"make",did:"do",met:"meet",told:"tell",said:"say",knew:"know",thought:"think",left:"leave",found:"find",paid:"pay",has:"have",goes:"go",does:"do",likes:"like",wants:"want",needs:"need",works:"work",lives:"live",knows:"know",wanted:"want",liked:"like",worked:"work",received:"receive",arrived:"arrive",ordered:"order",called:"call"};
  const ING={go:"going",have:"having",help:"helping",come:"coming",work:"working",see:"seeing",meet:"meeting",hear:"hearing",play:"playing",watch:"watching",read:"reading",cook:"cooking",listen:"listening",travel:"traveling",learn:"learning",wait:"waiting",talk:"talking",eat:"eating",swim:"swimming",speak:"speaking",study:"studying",invite:"inviting",call:"calling",take:"taking"};
  const NUM="two|three|four|five|six|seven|eight|nine|ten|twenty|thirty|many|several|a few",ONE="day|week|month|year|hour|minute|friend|ticket|bag|night|dollar|book|room|student|coffee|bottle|question|photo|picture|sister|brother|language",STOP="$|\\s+(?:ago|and|or|but|in|at|on|for|from|with|because|so|please|to|here|there|now|left|before|after)\\b";
  const JOB="student|teacher|nurse|doctor|engineer|accountant|driver|waiter|waitress|receptionist|manager|developer|designer|salesperson|cook|chef|worker|freelancer|tour guide|beginner";
  const R=(a,b,c)=>[new RegExp(`\\b(?:${a})`,"i"),b,c],keys=o=>Object.keys(o).join("|");
  return[
  R("i(?:'m| am) agree\\b","I agree","“Agree” là động từ, không đi với “am”."),
  R("(i|we|they|you) very (like|love|want|enjoy|need|miss)\\b",(_,a,b)=>`${a} really ${b}`,"“Very” không đứng trước động từ. Dùng “really”."),
  R("i(?:'m| am) (want|need|have|think|live|know|come|work|study|love|go|understand|believe)\\b(?! experience)",(_,v)=>"I "+v,"Bỏ “am” khi sau đó đã có động từ."),
  R("i(?:'m| am) not (understand|know|want|have|like|think|remember|agree)\\b",(_,v)=>"I don't "+v,"Phủ định của động từ thường dùng “don't”."),
  R("i (?:not|no) (understand|know|want|have|like|think|need|remember|eat|drink|agree)\\b",(_,v)=>"I don't "+v,"Phủ định của động từ thường dùng “don't”."),
  R("(?<!\\bam )i (allergic|busy|tired|hungry|thirsty|sorry|interested|worried|ready|late|sick|happy|excited|nervous|free|from|here|sure|afraid|looking|staying|working|calling|going|waiting|traveling)\\b",(_,w)=>"I'm "+w,"Thiếu “am”: tiếng Việt bỏ được, tiếng Anh thì phải có."),
  R("i has\\b","I have","“I” đi với “have”."),R("(we|they|you) (has)\\b",(_,a)=>a+" have","“We, they, you” đi với “have”."),
  R("(he|she|it) (?:don't|do not)\\b",(_,a)=>a+" doesn't","“He, she, it” đi với “doesn't”."),
  R("(we|they|you) was\\b",(_,a)=>a+" were","“We, they, you” đi với “were”."),
  [new RegExp(`(?<!\\b(?:does|did|do|can|could|will|would|should|might|may|must|let|make|makes|help|see|hear|if|that|and|or|suggest|recommend|doesn't|didn't|can't|won't|to|cancel|does|watch|when|where|why|how|what)\\s)\\b(he|she|it) (${V})\\b(?! (?:you|we|i|they)\\b)`,"i"),(_,a,v)=>`${a} ${es(v)}`,"Với “he, she, it”, động từ hiện tại thêm s hoặc es."],
  R(`(can|could|will|would|should|must|might) to (${V})\\b`,(_,a,v)=>`${a} ${v}`,"Sau “can, will, should” dùng thẳng động từ, không có “to”."),
  R(`(can|could|will|would|should|must|didn't|did not|doesn't|does not|don't|can't|won't|to) (${keys(BASE)})\\b(?<!to (?:did|left|found|made|said|thought|works|needs|wants|likes|lives|has|had|worked|liked|wanted|called|ordered))(?<!(?:would|could|will|should|can|must) (?:had|left|found|made))`,(_,a,v)=>`${a} ${BASE[v.toLowerCase()]}`,"Sau từ này, động từ để nguyên dạng gốc."),
  R(`(yesterday|last (?:night|week|month|year)),? (i|we|they|he|she) (${keys(PAST)})\\b`,(_,t,a,v)=>`${t} ${a} ${PAST[v.toLowerCase()]}`,"Chuyện đã qua thì động từ chia quá khứ."),
  [new RegExp(`(?<!(?:did|do|can|could|should|would|will|didn't|don't) )\\b(i|we|they) (${keys(PAST)})( (?:[a-z']+ ){0,5}(?:yesterday|last (?:night|week|month|year)))\\b`,"i"),(_,a,v,t)=>`${a} ${PAST[v.toLowerCase()]}${t}`,"Chuyện đã qua thì động từ chia quá khứ."],
  [new RegExp(`\\b(${NUM}) (${ONE})(?=${STOP})`,"i"),(_,a,b)=>`${a} ${b}s`,"Từ hai trở lên thì danh từ thêm s. Nhớ bật âm s ở cuối."],
  R(`(i'm|i am|he's|she's|he is|she is) (${JOB})\\b`,(_,a,b)=>`${a} ${/^[aeiou]/i.test(b)?"an":"a"} ${b}`,"Trước nghề nghiệp cần “a” hoặc “an”."),
  R("a (apple|egg|hour|umbrella|orange|idea|email|appointment|order|example|issue|account|english|office|old|early|easy|interesting|extra|elevator|airport)\\b",(_,w)=>"an "+w,"Trước âm nguyên âm dùng “an”."),
  R("i(?:'m| am) (\\w+) years experience\\b",(_,n)=>`I have ${n} years of experience`,"Nói kinh nghiệm thì dùng “have … years of experience”."),
  R("i have (\\w+(?: \\w+)?) years old\\b",(_,n)=>`I'm ${n} years old`,"Nói tuổi dùng “be”, không dùng “have”."),
  R("(?:there|here) (?:have|has) (?=(?:some|many|two|three|four|five|a lot of|a few)\\b)","there are ","“Có” ở một nơi là “there is” hoặc “there are”."),
  R("(?:there|here) (?:have|has) (?=(?:a|an|no|one)\\b)","there is ","“Có” ở một nơi là “there is” hoặc “there are”."),
  R("people is\\b","people are","“People” là số nhiều."),
  R("how much (people|friends|days|books|tickets|rooms|times|hours|students)\\b",(_,w)=>"how many "+w,"Với thứ đếm được thì dùng “how many”."),
  R("explain (me|us)\\b",(_,w)=>"explain to "+w,"Phải nói “explain to me”."),
  R("discuss about\\b","discuss","“Discuss” đã có nghĩa là bàn về, không cần “about”."),
  R("contact with (me|you|him|her|us|them)\\b",(_,w)=>"contact "+w,"“Contact” không cần “with”."),
  R("(go|went|going|come|came|get|got) to home\\b",(_,w)=>w+" home","“Home” ở đây không cần “to”."),
  R("(go|went|going) to shopping\\b",(_,w)=>w+" shopping","Nói “go shopping”, không có “to”."),
  R("listen (music|you|me|him|her|them|the|this|that)\\b",(_,w)=>"listen to "+w,"“Listen” luôn đi với “to”."),
  R("wait (me|you|him|her|us|them)\\b",(_,w)=>"wait for "+w,"“Wait” đi với “for”."),
  R("arriv(e|ed) to\\b",(_,e)=>`arriv${e} at`,"“Arrive” đi với “at” hoặc “in”."),
  R("(?:i'm|i am) (?:interest|interesting) in\\b","I'm interested in","Nói về cảm giác của mình thì dùng “interested”."),
  R("(i'm|i am|i feel|i'm so|i'm very) (boring|exciting|tiring|confusing)\\b",(_,a,w)=>`${a} ${{boring:"bored",exciting:"excited",tiring:"tired",confusing:"confused"}[w.toLowerCase()]}`,"Cảm giác của mình thì dùng đuôi -ed."),
  R("more (better|cheaper|bigger|faster|easier|smaller|older|nicer)\\b",(_,w)=>w,"Từ này đã là so sánh hơn, không cần “more”."),
  R("married with\\b","married to","“Married” đi với “to”."),
  R("(informations|advices|furnitures|luggages|homeworks|equipments)\\b",w=>w.slice(0,-1),"Từ này không đếm được nên không thêm s."),
  R("(help|come|wait|call|invite|listen)(?= me\\b|$)(?<=thank you for (?:help|come|wait|call|invite|listen)|thanks for (?:help|come|wait|call|invite|listen))",(_,w)=>ING[w.toLowerCase()],"Sau “thank you for” dùng động từ thêm -ing."),
  R("(can|could) you to (help|give|tell|show|bring|send|check|speak|say|repeat|explain|wait|change|make)\\b",(_,a,v)=>`${a} you ${v}`,"Sau “can you” dùng thẳng động từ, không có “to”."),
  R("(can|could|will|would|should) (helps|gives|goes|comes|makes|takes|gets|works|speaks|eats|brings|sends)\\b",(_,a,v)=>`${a} ${v==="goes"?"go":v.slice(0,-1)}`,"Sau “can, will, should” động từ không thêm s."),
  R("look(ing)? forward to (see|hear|meet|work)\\b",(_,g,v)=>`look${g||""} forward to ${ING[v.toLowerCase()]}`,"Sau “look forward to” dùng động từ thêm -ing."),
  R(`enjoy (?:to )?(${keys(ING)})\\b`,(_,v)=>"enjoy "+ING[v.toLowerCase()],"Sau “enjoy” dùng động từ thêm -ing."),
  R(`(would like|i'd like|we'd like|want|need) (have|order|go|get|book|see|buy|ask|make|pay|know|speak|talk|try|change|open|send|eat|drink)\\b`,(_,a,v)=>`${a} to ${v}`,"Giữa hai động từ này cần “to”."),
  R("nice meet you\\b","nice to meet you","Đủ câu là “Nice to meet you”."),
  R("i(?:'m| am) come from\\b","I come from","Chọn một trong hai: “I'm from” hoặc “I come from”."),
  R("although (.+?),? but\\b",(_,x)=>`although ${x}`,"Đã có “although” thì bỏ “but”."),
  R("because (.+?),? so (i|we|he|she|they|it)\\b",(_,x,s)=>`because ${x}, ${s}`,"Đã có “because” thì bỏ “so”."),
  R("in the (\\d+|one|two|three|four|five|six|seven|eight|nine|ten) o'?clock\\b",(_,n)=>`at ${n} o'clock`,"Giờ đi với “at”."),
  R("(?:in|at) (monday|tuesday|wednesday|thursday|friday|saturday|sunday)\\b",(_,d)=>"on "+d,"Thứ trong tuần đi với “on”.")]})();
/* máy nghe trả chữ thường không dấu câu: viết hoa lại cho dễ đọc */
const tidy=t=>t.replace(/[’]/g,"'").replace(/\bi\b/gi,"I").replace(/\b(monday|tuesday|wednesday|thursday|friday|saturday|sunday|english|vietnam|vietnamese|hanoi|hue)\b/g,x=>x[0].toUpperCase()+x.slice(1)).trim().replace(/^./,x=>x.toUpperCase());
/* tìm lỗi chắc chắn, trả về câu đã sửa và lời giải thích. Tối đa 2 lỗi để người học không bị ngợp */
function fixes(t){
  let s=tidy(t);const why=[];
  for(const[re,to,ex]of GRAM){if(why.length>1)break;const m=re.exec(s);if(!m)continue;const n=s.replace(re,to);if(n.toLowerCase()===s.toLowerCase())continue;why.push([m[0],ex]);s=n}
  return why.length?{s:tidy(s),why}:null}
/* câu đúng ngữ pháp nhưng nghe cộc: cách nói lịch sự hơn */
const SOFT=[[/^(?:yes,? |ok,? |okay,? |hi,? |hello,? )?i want (?=an? |some |the |two |three |one |to (?:order|book|buy|change|return|pay|cancel|rent|check|see|have|try)\b)/i,"I'd like ","“I want” nghe hơi cộc khi nhờ hoặc gọi món. “I'd like” lịch sự hơn."],[/^(?:please )?give me /i,"Could I have ","“Give me” nghe như ra lệnh. “Could I have” lịch sự hơn."],[/^(?:please )?(?=(?:help|tell|show|repeat|check|call|send|bring|speak)\b)/i,"Could you ","Câu bắt đầu bằng động từ nghe như ra lệnh. Thêm “Could you” cho lịch sự."]];
function soften(t){const s=tidy(t);if(/\?$/.test(s))return null;for(const[re,to,ex]of SOFT)if(re.test(s))return{s:tidy(s.replace(re,to))+(to.startsWith("Could")?"?":""),why:[["",ex]]};return null}
/* nhận xét một câu trả lời. x: {q câu hỏi, hint ý cần nói, S:[mẫu 1, mẫu 2], wd:"từ=nghĩa|…"}; cmp(mẫu,câu) là hàm score trong app.js.
   Trả về {k:"tot"|"ngan"|"sua"|"lac", t: lời nhận xét, why: [[phần sai, giải thích]], s: câu nên nói, z: số thứ tự câu mẫu nếu s là câu mẫu} */
const LITTLE=new Set("a an the is am are was were be been do does did have has had to of in on at for from with and or but so my your me us that this it its i im you he she we they there not no yes please can could would will just very really okay ok well oh um uh hi hello what how when where who why some any if then than as by about up out id ill ive dont doesnt didnt thats theres like go get want need think know good".split(" "));
function comment(txt,x,cmp){
  const W=txt.toLowerCase().replace(/[’']/g,"").match(/[a-z0-9]+/g)||[],stem=w=>w.length>4?w.replace(/(?:ing|ed|es|s)$/,""):w.length>3?w.replace(/s$/,""):w,said=new Set(W.map(stem));
  const tight=txt.replace(/\b(it|he|she|that|there|what|where) is\b/gi,"$1's").replace(/\bi am\b/gi,"I'm").replace(/\bi (?:would)\b/gi,"I'd").replace(/\bi will\b/gi,"I'll"),C=x.S.map(s=>{const a=cmp(s,txt),b=cmp(s,tight);return b.r>a.r?b:a}),z=C[1].r>C[0].r?1:0,near=C[z],use=x.wd.split("|").map(p=>p.split("=")[0]).filter(e=>{const k=(e.toLowerCase().replace(/[’']/g,"").match(/[a-z0-9]+/g)||[]).filter(w=>!LITTLE.has(w)).map(stem);return k.length&&k.every(w=>said.has(w))});
  const key=new Set([x.q,...x.S,x.wd.replace(/=[^|]*/g," ")].join(" ").toLowerCase().replace(/[’']/g,"").match(/[a-z0-9]+/g).filter(w=>!LITTLE.has(w)).map(stem)),hit=[...said].some(w=>key.has(w)),yn=/^(?:yes|yeah|yep|no|sure|of course|okay|ok|not|im sorry|sorry|thank|thanks)\b/.test(W.join(" "));
  const f=fixes(txt),p=soften(f?f.s:txt),good=use.length?` Bạn dùng được: ${use.slice(0,3).map(e=>`“${e}”`).join(", ")}.`:"";
  if(f&&p&&f.why.length<2){f.why.push(["",p.why[0][1]]);f.s=p.s}
  if(f)return{k:"sua",t:`${near.r>.3||hit||yn?"Hiểu được ý bạn rồi.":"Câu rõ rồi."} Sửa ${f.why.length>1?"hai chỗ":"một chỗ"} nhỏ là chuẩn.`,why:f.why,s:f.s};
  /* gần giống một câu mẫu nhưng rơi mất từ nhỏ */
  const extra=(tight.match(/\S+/g)||[]).length-near.w.filter(w=>w.ok).length,lost=near.r>=.6&&near.r<1&&extra<2?near.w.filter(w=>!w.ok&&!w.got&&!w.free&&/^(?:a|an|the|is|are|am|to|for|of|at|on|in|im|its|id|could|can|would|do|does|you|i|it|with)$/.test(w.w)):[];
  /* thiếu cả ý (ví dụ bỏ “No, I don't”) là cách nói ngắn, không phải rơi từ */
  if(lost.length&&lost.length===near.w.filter(w=>!w.ok&&!w.free).length)return{k:"sua",t:"Gần trọn câu rồi, chỉ thiếu từ nhỏ.",why:[[lost.map(w=>w.t.replace(/[.,!?]+$/,"")).join(", "),"Máy chưa nghe thấy từ này. Nếu bạn có nói thì lần tới bật rõ hơn."]],s:x.S[z],z,lost:true};
  if(near.r>=.95)return{k:"tot",...near.r===1?{as:x.S[z]}:{},t:"Khớp câu mẫu, nói rõ. Lần tới thử đổi một chi tiết thành chuyện của bạn.",s:x.S[1-z],z:1-z};
  if(p)return{k:"sua",t:`Rõ ý rồi.${good} Nói mềm hơn một chút sẽ hay hơn.`,why:p.why,s:p.s};
  if(!hit&&!yn&&near.r<.4)return{k:"lac",t:`App chưa thấy từ nào gắn với ý “${x.hint}”. Có thể câu lạc ý, hoặc máy nghe nhầm.`,s:x.S[z],z};
  if(W.length<4)return{k:"ngan",t:`Trả lời được rồi nhưng còn ngắn.${good} Thêm một chi tiết để câu tự nhiên hơn.`,s:x.S[z],z};
  return{k:"tot",t:`Đúng ý, câu đủ rõ.${good}`,s:x.S[near.r>=.6?1-z:z],z:near.r>=.6?1-z:z}}
