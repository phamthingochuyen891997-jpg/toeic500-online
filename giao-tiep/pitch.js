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
