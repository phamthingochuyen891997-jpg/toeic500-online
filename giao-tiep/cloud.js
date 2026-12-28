/* Đăng nhập Google và lưu tiến độ lên Firebase. Không có mạng hoặc chưa đăng nhập thì app vẫn chạy và lưu trên máy. */
const CLOUD=(()=>{
  const CFG={apiKey:"AIzaSyACo9wh9u1VZdBKh3cNVfdO7L3qZ_aOIsI",authDomain:"my-english-workspace-cf8d7.firebaseapp.com",projectId:"my-english-workspace-cf8d7",storageBucket:"my-english-workspace-cf8d7.firebasestorage.app",messagingSenderId:"989721870907",appId:"1:989721870907:web:e25d3c69a8e682d399d21e"};
  /* từ 13.5.1 mới hết lỗi trên iPhone: đăng nhập xong vẫn báo auth/popup-closed-by-user. Đừng hạ xuống bản cũ */
  const G="https://www.gstatic.com/firebasejs/13.5.1/";
  let fb=null;
  async function load(){
    if(fb)return fb;
    const get=async n=>{for(let k=0;;k++)try{return await import(G+n+(k?"?r="+k:""))}catch(e){if(k>1){e.code="gt/load";throw e}await new Promise(r=>setTimeout(r,700*(k+1)))}};
    const [A,U,F]=await Promise.all(["firebase-app.js","firebase-auth.js","firebase-firestore.js"].map(get));
    const app=A.getApps().length?A.getApp():A.initializeApp(CFG),auth=U.getAuth(app),db=F.getFirestore(app);
    auth.languageCode="vi";
    return fb={U,F,auth,db};
  }
  const mail=u=>(u&&u.email||"").toLowerCase();
  const who=u=>u?{mail:mail(u),name:u.displayName||mail(u).split("@")[0],uid:u.uid}:null;
  return{
    load,
    async user(){const f=await load();await f.auth.authStateReady();return who(f.auth.currentUser)},
    async signIn(){const f=await load(),p=new f.U.GoogleAuthProvider();p.setCustomParameters({prompt:"select_account"});return who((await f.U.signInWithPopup(f.auth,p)).user)},
    /* gọi fn khi Firebase báo đã có người đăng nhập, kể cả khi cửa sổ đăng nhập trả kết quả muộn. Trả về hàm ngừng theo dõi */
    async watch(fn){const f=await load();return f.U.onAuthStateChanged(f.auth,u=>u&&fn(who(u)))},
    async signOut(){const f=await load();await f.U.signOut(f.auth)},
    async pull(me){const f=await load(),x=await f.F.getDoc(f.F.doc(f.db,"gt_progress",me.mail));return x.exists()?JSON.parse(x.data().j):null},
    async push(me,S,sum){const f=await load();await f.F.setDoc(f.F.doc(f.db,"gt_progress",me.mail),{email:me.mail,name:me.name,j:JSON.stringify(S),...sum,updatedAt:f.F.serverTimestamp()})},
    async board(me,row){const f=await load(),r=f.F.doc(f.db,"gt_board",me.uid);return row?f.F.setDoc(r,{...row,at:f.F.serverTimestamp()}):f.F.deleteDoc(r)},
    /* bài nói gửi cô: gt_voice giữ tên bài và lời góp ý, gt_sound giữ âm thanh, cùng một mã. Mỗi người tối đa 3 chỗ */
    async voices(me){const f=await load(),q=await f.F.getDocs(f.F.query(f.F.collection(f.db,"gt_voice"),f.F.where("email","==",me.mail)));return q.docs.map(d=>({id:d.id,...d.data()}))},
    async sendVoice(me,n,row,a,type){const f=await load(),id=me.uid+"_"+n,b=f.F.writeBatch(f.db);b.set(f.F.doc(f.db,"gt_voice",id),{email:me.mail,name:me.name,cm:"",...row});b.set(f.F.doc(f.db,"gt_sound",id),{email:me.mail,a,type});await b.commit()},
    async dropVoice(id){const f=await load(),b=f.F.writeBatch(f.db);b.delete(f.F.doc(f.db,"gt_voice",id));b.delete(f.F.doc(f.db,"gt_sound",id));await b.commit()},
    async waiting(){const f=await load(),q=await f.F.getDocs(f.F.query(f.F.collection(f.db,"gt_voice"),f.F.where("cm","==",""),f.F.limit(100)));return q.docs.map(d=>({id:d.id,...d.data()})).sort((x,y)=>x.at-y.at)},
    async sound(id){const f=await load(),x=await f.F.getDoc(f.F.doc(f.db,"gt_sound",id));return x.exists()?x.data():null},
    async reply(id,cm){const f=await load();await f.F.updateDoc(f.F.doc(f.db,"gt_voice",id),{cm,ca:Date.now()})},
    async top(w){const f=await load(),q=await f.F.getDocs(f.F.query(f.F.collection(f.db,"gt_board"),f.F.where("w","==",w),f.F.limit(200)));return q.docs.map(d=>({id:d.id,...d.data()})).sort((a,b)=>b.xp-a.xp)}
  };
})();
