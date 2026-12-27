/* Bộ nghe chạy trong máy người học: nhận 16 kHz, trả chữ tiếng Anh. Âm thanh không rời khỏi máy. */
import * as ort from "./ort.mjs";
/* tính log-mel 80 dải như lúc huấn luyện mô hình (cửa sổ 25 ms, bước 10 ms, FFT 512, thang mel Slaney), rồi chuẩn hóa từng dải */
const asrFeat=(()=>{
  const N=512,H=160,W=400,M=80,win=new Float32Array(N),o=(N-W)/2;for(let i=0;i<W;i++)win[o+i]=.5-.5*Math.cos(2*Math.PI*i/(W-1));
  const h2m=f=>f<1000?f*3/200:15+Math.log(f/1000)/(Math.log(6.4)/27),m2h=m=>m<15?m*200/3:1000*Math.exp((m-15)*Math.log(6.4)/27);
  const pts=Array.from({length:M+2},(_,i)=>m2h(h2m(8000)*i/(M+1))),FB=[];for(let m=0;m<M;m++){const[a,b,c]=pts.slice(m,m+3),w=[];for(let k=0;k<=N/2;k++){const f=k*16000/N,v=Math.min((f-a)/(b-a),(c-f)/(c-b));if(v>0)w.push([k,v*2/(c-a)])}FB.push(w)}
  const cos=new Float32Array(N/2),sin=new Float32Array(N/2),rev=new Uint16Array(N);for(let i=0;i<N/2;i++){cos[i]=Math.cos(2*Math.PI*i/N);sin[i]=Math.sin(2*Math.PI*i/N)}for(let i=0;i<N;i++){let r=0;for(let b=0;b<9;b++)if(i>>b&1)r|=1<<(8-b);rev[i]=r}
  return x=>{const T=Math.floor(x.length/H)+1,F=new Float32Array(M*T),re=new Float32Array(N),im=new Float32Array(N),at=i=>i<=0||i>=x.length?(i===0?x[0]||0:0):x[i]-.97*x[i-1];
    for(let t=0;t<T;t++){for(let i=0;i<N;i++){re[rev[i]]=win[i]?at(t*H-N/2+i)*win[i]:0;im[i]=0}
      for(let s=2;s<=N;s*=2)for(let i=0;i<N;i+=s)for(let k=0,h=s/2,q=N/s;k<h;k++){const c=cos[k*q],d=-sin[k*q],a=i+k,b=a+h,r=re[b]*c-im[b]*d,j=re[b]*d+im[b]*c;re[b]=re[a]-r;im[b]=im[a]-j;re[a]+=r;im[a]+=j}
      for(let m=0;m<M;m++){let e=0;for(const[k,v]of FB[m])e+=v*(re[k]*re[k]+im[k]*im[k]);F[m*T+t]=Math.log(e+2**-24)}}
    for(let m=0;m<M;m++){let s=0,q=0;for(let t=0;t<T;t++)s+=F[m*T+t];s/=T;for(let t=0;t<T;t++)q+=(F[m*T+t]-s)**2;q=Math.sqrt(q/Math.max(1,T-1))+1e-5;for(let t=0;t<T;t++)F[m*T+t]=(F[m*T+t]-s)/q}
    return{F,T}}})();
/* giải mã CTC đơn giản: lấy mảnh từ có điểm cao nhất ở mỗi khung, gộp mảnh trùng, bỏ khung trống */
function asrText(P,V,tok){let last=-1,s="";for(let t=0;t*V<P.length;t++){let b=0,v=-1e9;for(let k=0;k<V;k++)if(P[t*V+k]>v){v=P[t*V+k];b=k}if(b!==last&&b!==V-1)s+=tok[b];last=b}return s.replace(/▁/g," ").trim()}
let ses,tok;
onmessage=async({data:d})=>{try{
  if(d.model){tok=d.tok.split(" ");ort.env.wasm.numThreads=1;ort.env.wasm.wasmBinary=d.wasm;ses=await ort.InferenceSession.create(new Uint8Array(d.model),{executionProviders:["wasm"]});postMessage({id:d.id,ok:1});return}
  const{F,T}=asrFeat(d.x),o=await ses.run({audio_signal:new ort.Tensor("float32",F,[1,80,T]),length:new ort.Tensor("int64",BigInt64Array.from([BigInt(T)]),[1])});
  postMessage({id:d.id,text:asrText(o.logprobs.data,tok.length,tok)})}catch(e){postMessage({id:d.id,err:String(e&&e.message||e)})}};
