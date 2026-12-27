/* Đo cao độ và độ to của giọng nói ngay trong máy, không gửi đi đâu.
   voiceLine(mẫu âm, tần số lấy mẫu) trả về {n: số khung 10 mili giây, st: [nửa cung so với mức giữa, hoặc null], e: [độ to 0 đến 1]} */
function voiceLine(d,sr){
  const k=Math.max(1,Math.round(sr/12000)),fs=sr/k,x=new Float32Array(Math.floor(d.length/k));
  for(let i=0;i<x.length;i++){let s=0;for(let j=0;j<k;j++)s+=d[i*k+j];x[i]=s/k}
  const hop=Math.round(fs*.01),W=Math.round(fs*.03),lo=Math.floor(fs/420),hi=Math.ceil(fs/70),N=Math.floor((x.length-W-hi)/hop);if(N<15)return null;
  const E=[];for(let f=0;f<N;f++){let s=0;for(let i=f*hop,z=i+W;i<z;i++)s+=x[i]*x[i];E.push(Math.sqrt(s/W))}
  const q=[...E].sort((a,b)=>a-b),top=q[Math.floor(N*.97)],thr=Math.max(.003,q[Math.floor(N*.08)]*2.5,top*.1);if(top<.006)return null;
  let a=E.findIndex((v,i)=>v>thr&&E[i+2]>thr),b=N-1;while(b>a&&!(E[b]>thr&&E[b-2]>thr))b--;if(a<0||b-a<12)return null;
  const hz=[];
  for(let f=a;f<=b;f++){if(E[f]<thr){hz.push(null);continue}
    const o=f*hop,R=new Float32Array(hi+1);let s0=0,best=0;for(let i=0;i<W;i++)s0+=x[o+i]*x[o+i];
    let sl=0;for(let i=0;i<W;i++)sl+=x[o+lo+i]*x[o+lo+i];
    for(let L=lo;L<=hi;L++){let c=0;for(let i=0;i<W;i++)c+=x[o+i]*x[o+L+i];R[L]=c/Math.sqrt(s0*sl+1e-9);if(R[L]>best)best=R[L];sl+=x[o+L+W]*x[o+L+W]-x[o+L]*x[o+L]}
    if(best<.55){hz.push(null);continue}
    let L=lo+1;while(L<hi&&!(R[L]>best*.88&&R[L]>=R[L-1]&&R[L]>=R[L+1]))L++;hz.push(L<hi?fs/L:null)}
  /* bỏ điểm nhảy quãng tám và làm mượt */
  const v=hz.filter(Boolean).sort((p,r)=>p-r);if(v.length<8)return null;const mid=v[v.length>>1];
  let st=hz.map(h=>h?12*Math.log2(h/mid):null).map(s=>s!==null&&Math.abs(s)>11?null:s);
  st=st.map((s,i)=>{if(s===null)return null;const w=st.slice(Math.max(0,i-3),i+4).filter(y=>y!==null).sort((p,r)=>p-r);return w.length<3?null:w[w.length>>1]});
  return{n:st.length,st,e:E.slice(a,b+1).map(z=>Math.min(1,z/top))}}
/* khoảng lên xuống: hiệu giữa vùng cao và vùng thấp, tính bằng nửa cung */
const lineRange=l=>{const v=l.st.filter(s=>s!==null).sort((a,b)=>a-b);return v.length?v[Math.floor(v.length*.92)]-v[Math.floor(v.length*.08)]:0};
/* cuối câu: 1 lên, -1 xuống, 0 ngang */
const lineEnd=l=>{const p=l.st.map((s,i)=>[i,s]).filter(x=>x[1]!==null&&l.e[x[0]]>.14),z=p.at(-1)?.[0],w=p.filter(x=>x[0]>z-32);if(w.length<8)return 0;
  const mx=w.reduce((n,x)=>n+x[0],0)/w.length,my=w.reduce((n,x)=>n+x[1],0)/w.length,k=w.reduce((n,x)=>n+(x[0]-mx)*(x[1]-my),0)/w.reduce((n,x)=>n+(x[0]-mx)**2,0),d=k*(w.at(-1)[0]-w[0][0]);return d>1.2?1:d<-1.2?-1:0};
/* đo một bài nói tự do: đếm âm tiết theo các đỉnh độ to có giọng, không cần biết người học nói gì.
   Trả về {sec: giây có nói, syl: số âm tiết, ps: số lần im từ 0,7 giây, rate: âm tiết mỗi phút tính cả lúc nghỉ, run: số âm tiết liền mạch trung bình} */
function talkLine(d,sr){
  const k=Math.max(1,Math.round(sr/8000)),fs=sr/k,x=new Float32Array(Math.floor(d.length/k));
  for(let i=0;i<x.length;i++){let s=0;for(let j=0;j<k;j++)s+=d[i*k+j];x[i]=s/k}
  const hop=Math.round(fs*.01),W=Math.round(fs*.025),lo=Math.floor(fs/400),hi=Math.ceil(fs/75),N=Math.floor((x.length-W-hi)/hop);if(N<100)return null;
  const E=[];for(let f=0;f<N;f++){let s=0;for(let i=f*hop,z=i+W;i<z;i++)s+=x[i]*x[i];E.push(10*Math.log10(s/W+1e-10))}
  const q=[...E].sort((a,b)=>a-b),top=q[Math.floor(N*.95)],thr=Math.max(top-25,q[Math.floor(N*.08)]+6);if(top<-44||thr>top-6)return null;
  const S=E.map((_,i)=>{let s=0,n=0;for(let j=Math.max(0,i-2);j<=Math.min(N-1,i+2);j++){s+=E[j];n++}return s/n});
  const voiced=f=>{const o=f*hop;let s0=0,b=0;for(let i=0;i<W;i++)s0+=x[o+i]**2;for(let L=lo;L<=hi;L++){let c=0,s=0;for(let i=0;i<W;i++){c+=x[o+i]*x[o+L+i];s+=x[o+L+i]**2}b=Math.max(b,c/Math.sqrt(s0*s+1e-12))}return b>.5};
  /* một đỉnh chỉ tính khi trước nó độ to đã tụt ít nhất DIP dB */
  const DIP=1.3,pk=[];let low=S[0],hiV=-99,hiI=-1;
  for(let i=1;i<N;i++){if(hiI<0){if(S[i]<low)low=S[i];else if(S[i]>low+DIP){hiV=S[i];hiI=i}}
    else if(S[i]>hiV){hiV=S[i];hiI=i}else if(S[i]<hiV-DIP){if(hiV>thr&&voiced(hiI))pk.push(hiI);low=S[i];hiI=-1}}
  if(pk.length<4)return null;
  const on=S.map(v=>v>thr),a=pk[0],z=pk.at(-1);let quiet=0,ps=0,talk=0;
  for(let i=Math.max(0,a-10);i<=Math.min(N-1,z+15);i++){if(on[i]){if(quiet>=70)ps++;if(quiet<25)talk+=quiet;quiet=0;talk++}else quiet++}
  /* thử trên 32 đoạn đã biết số âm tiết: cách đếm này thấy đều khoảng 84% nên chia lại cho đúng, sai số còn khoảng 9% */
  const span=(z-a+25)*.01,n=pk.length/.84;return{sec:Math.round(talk*.01),syl:Math.round(n),ps,rate:Math.round(n/span*60),run:Math.round(n/(ps+1))}}
