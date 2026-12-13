import {initializeApp} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import * as FS from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import {getAuth, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged, signInAnonymously} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import {initializeAppCheck, ReCaptchaEnterpriseProvider} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app-check.js";
if(window.FIREBASE_CONFIG){
  const fbApp=initializeApp(window.FIREBASE_CONFIG);
  try{
    initializeAppCheck(fbApp,{
      provider:new ReCaptchaEnterpriseProvider('6LdO10YuAAAAAEnw0LpRX_Tk2VRb4PSzaVclzGhe'),
      isTokenAutoRefreshEnabled:true
    });
  }catch(e){console.warn('AppCheck init:',e)}
  const db=FS.getFirestore(fbApp);
  const auth=getAuth(fbApp);
  window.FB_ADMIN_EMAIL='';
  onAuthStateChanged(auth,(u)=>{
    window.FB_ADMIN_EMAIL=(u&&u.email)?u.email:'';
    if(window.onAdminAuthChange)window.onAdminAuthChange(window.FB_ADMIN_EMAIL);
  });
  const vs=FS.collection(db,'visitors');
  const cnt=(q)=>FS.getCountFromServer(q).then((x)=>x.data().count);
  window.FB={
    adminLogin:()=>{const p=new GoogleAuthProvider();p.setCustomParameters({prompt:'select_account'});return signInWithPopup(auth,p).then(r=>(r.user&&r.user.email)||'')},
    adminLogout:()=>signOut(auth),
    adminEmail:()=>(auth.currentUser&&auth.currentUser.email)||window.FB_ADMIN_EMAIL||'',
    submit:(wk,uid,name,pts,meta)=>{
      const ref=FS.doc(db,'weeks',String(wk),'scores',uid);
      const cleanName=String(name||'بطل').slice(0,14);
      const cleanPts=Math.max(0,Math.min(5000000,Math.round(Number(pts)||0)));
      const base={name:cleanName,pts:cleanPts,t:FS.serverTimestamp()};
      return FS.setDoc(ref,base).catch((err)=>{console.warn('FB.submit error:',err);throw err});
    },
    findByName:async(wkList,name)=>{
      const target=String(name||'').trim();
      if(!target)return [];
      const found=[];
      for(let i=0;i<wkList.length;i++){
        try{
          const s=await FS.getDocs(FS.query(FS.collection(db,'weeks',String(wkList[i]),'scores'),FS.where('name','==',target),FS.limit(5)));
          s.docs.forEach(d=>found.push(Object.assign({id:d.id,wk:wkList[i]},d.data())));
        }catch(e){}
      }
      return found;
    },
    grpSet:(id,d)=>FS.setDoc(FS.doc(db,'cgroups',String(id)),Object.assign({},d,{t:FS.serverTimestamp()})),
    grpDel:(id)=>FS.deleteDoc(FS.doc(db,'cgroups',String(id))),
    grpList:async()=>{const s=await FS.getDocs(FS.collection(db,'cgroups'));return s.docs.map(d=>Object.assign({id:d.id},d.data()))},
    raidAdd:(toUid,d)=>FS.addDoc(FS.collection(db,'raids',String(toUid),'list'),Object.assign({},d,{t:FS.serverTimestamp()})),
    raidsGet:async(uid)=>{const s=await FS.getDocs(FS.query(FS.collection(db,'raids',String(uid),'list'),FS.orderBy('t','desc'),FS.limit(8)));return s.docs.map(d=>Object.assign({id:d.id},d.data()))},
    top:async(wk,n)=>{const s=await FS.getDocs(FS.query(FS.collection(db,'weeks',String(wk),'scores'),FS.orderBy('pts','desc'),FS.limit(n||10)));return s.docs.map(d=>Object.assign({id:d.id},d.data()))},
    log:(d)=>FS.addDoc(FS.collection(db,'logs'),Object.assign({},d,{t:FS.serverTimestamp()})),
    saveGet:async(c)=>{const x=await FS.getDoc(FS.doc(db,'saves',c));return x.exists()?x.data():null},
    saveSet:(c,d)=>FS.setDoc(FS.doc(db,'saves',c),Object.assign({},d,{t:FS.serverTimestamp()})),
    adjGet:async(u)=>{const x=await FS.getDoc(FS.doc(db,'adj',u));return x.exists()?x.data():null},
    adjSet:async(uid,d)=>{
      await FS.setDoc(FS.doc(db,'adj',String(uid)),Object.assign({},d,{t:FS.serverTimestamp()}));
    },
    logsGet:async(n)=>{
      const s=await FS.getDocs(FS.query(FS.collection(db,'logs'),FS.orderBy('t','desc'),FS.limit(n||40)));
      return s.docs.map(d=>Object.assign({id:d.id},d.data()));
    },
    askAdd:(d)=>FS.addDoc(FS.collection(db,'askq'),Object.assign({a:''},d,{t:FS.serverTimestamp()})).then((r)=>r.id),
    askGet:async(id)=>{const x=await FS.getDoc(FS.doc(db,'askq',id));return x.exists()?x.data():null},
    askList:async()=>{
      const s=await FS.getDocs(FS.query(FS.collection(db,'askq'),FS.orderBy('t','desc'),FS.limit(30)));
      return s.docs.map(d=>Object.assign({id:d.id},d.data()));
    },
    askReply:async(id,ans)=>{
      const clean=String(ans||'').trim().slice(0,600);
      await FS.updateDoc(FS.doc(db,'askq',String(id)),{a:clean,ansAt:FS.serverTimestamp()});
    },
    askDel:async(id)=>{
      await FS.deleteDoc(FS.doc(db,'askq',String(id)));
    },
    giftGet:async(c)=>{const x=await FS.getDoc(FS.doc(db,'gifts',c));return x.exists()?x.data():null},
    giftSet:async(c,d)=>{
      const cleanCode=String(c||'').trim().toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,18);
      await FS.setDoc(FS.doc(db,'gifts',cleanCode),Object.assign({active:true},d,{t:FS.serverTimestamp()}));
    },
    giftList:async()=>{
      const s=await FS.getDocs(FS.query(FS.collection(db,'gifts'),FS.limit(50)));
      return s.docs.map(d=>Object.assign({code:d.id},d.data()));
    },
    giftDel:async(c)=>{
      const cleanCode=String(c||'').trim().toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,18);
      await FS.deleteDoc(FS.doc(db,'gifts',cleanCode));
    },
    ytSet:(k,d)=>FS.setDoc(FS.doc(db,'cfg','yt'),{[k]:d||null,t:FS.serverTimestamp()},{merge:true}),
    ytGet:async()=>{const x=await FS.getDoc(FS.doc(db,'cfg','yt'));return x.exists()?x.data():null},
    alertSet:async(msg)=>{
      const clean=String(msg||'').trim().slice(0,240);
      await FS.setDoc(FS.doc(db,'cfg','alert'),{msg:clean,t:FS.serverTimestamp()},{merge:true});
    },
    alertGet:async()=>{
      const x=await FS.getDoc(FS.doc(db,'cfg','alert'));
      return x.exists()?x.data():null;
    },
    bonusSet:async(d)=>{
      await FS.setDoc(FS.doc(db,'cfg','bonus'),Object.assign({},d,{t:FS.serverTimestamp()}));
    },
    bonusGet:async()=>{
      const x=await FS.getDoc(FS.doc(db,'cfg','bonus'));
      return x.exists()?x.data():null;
    },
    ping:(uid,first)=>{const d={last:FS.serverTimestamp(),v:FS.increment(1)};if(first)d.first=FS.serverTimestamp();return FS.setDoc(FS.doc(db,'visitors',uid),d,{merge:true})},
    beat:(uid)=>FS.setDoc(FS.doc(db,'visitors',uid),{last:FS.serverTimestamp()},{merge:true}),
    board:async(wk,lo,hi,mine,n)=>{
      const col=FS.collection(db,'weeks',String(wk),'scores');
      const W=(...c)=>FS.query(col,FS.where('pts','>=',lo),FS.where('pts','<',hi),...c);
      const ds=(s)=>s.docs.map((d)=>Object.assign({id:d.id},d.data()));
      const r=await Promise.all([FS.getDocs(W(FS.orderBy('pts','desc'),FS.limit(n))).then(ds),cnt(W()),cnt(W(FS.where('pts','>',mine)))]);
      let above=[],below=[];
      if(r[2]>=n){const x=await Promise.all([FS.getDocs(W(FS.where('pts','>',mine),FS.orderBy('pts','asc'),FS.limit(3))).then(ds),FS.getDocs(W(FS.where('pts','<',mine),FS.orderBy('pts','desc'),FS.limit(3))).then(ds)]);above=x[0];below=x[1]}
      return {rows:r[0],total:r[1],rank:r[2]+1,above:above,below:below};
    },
    grades:async(base,n)=>{
      if(!(FS.getAggregateFromServer&&FS.sum&&FS.count))return null;
      const p=[];for(let g=1;g<=n;g++){p.push(FS.getAggregateFromServer(FS.collection(db,'weeks',base+'g'+g,'scores'),{n:FS.count(),s:FS.sum('pts')}).then((a)=>({g:g,n:a.data().n,s:a.data().s})).catch(()=>({g:g,n:0,s:0})))}
      return Promise.all(p);
    },
    roomGet:async(c)=>{const x=await FS.getDoc(FS.doc(db,'rooms',c));return x.exists()?x.data():null},
    roomCreate:(c,d)=>FS.setDoc(FS.doc(db,'rooms',c),d),
    roomJoin:async(c,uid,name,stage)=>{
      const r=FS.doc(db,'rooms',c),x=await FS.getDoc(r);
      if(!x.exists())return {err:'مفيش روم بالكود ده'};
      const d=x.data();
      if(d.u1===uid)return {err:'دي الروم بتاعتك، ابعت الكود لصاحبك'};
      if(d.u2)return {err:'الروم دي اتملت'};
      if(d.stage!==stage)return {err:'الروم دي لمرحلة تانية'};
      const end=Date.now()+864e5;
      await FS.updateDoc(r,{u2:uid,n2:name,end:end});
      return {d:Object.assign({},d,{u2:uid,n2:name,end:end})};
    },
    roomPts:(c,side,p)=>FS.updateDoc(FS.doc(db,'rooms',c),side===1?{p1:p}:{p2:p}),
    roomMsg:(c,side,i)=>FS.updateDoc(FS.doc(db,'rooms',c),side===1?{m1:i}:{m2:i}),
    rank:async(wk,mine)=>{
      const col=FS.collection(db,'weeks',String(wk),'scores');
      const r=await Promise.all([cnt(FS.query(col,FS.where('pts','>',mine))),cnt(col)]);
      return {rank:r[0]+1,total:r[1]};
    },
    stats:async(startMs)=>{
      const T=FS.Timestamp.fromMillis;
      const r=await Promise.all([cnt(vs),cnt(FS.query(vs,FS.where('last','>=',T(Date.now()-120000)))),cnt(FS.query(vs,FS.where('last','>=',T(startMs)))),
        FS.getAggregateFromServer&&FS.sum?FS.getAggregateFromServer(vs,{v:FS.sum('v')}).then((x)=>x.data().v).catch(()=>null):Promise.resolve(null)]);
      return {total:r[0],online:Math.max(1,r[1]),today:Math.max(1,r[2]),visits:r[3]};
    }
  };
    /* طبقة Firestore للواجبات الأونلاين */
  const mapDocs=(s)=>s.docs.map((d)=>Object.assign({id:d.id},d.data()));
  window.HWFB={
    uid:async()=>{if(auth.currentUser)return auth.currentUser.uid;try{const r=await signInAnonymously(auth);return r.user.uid}catch(e){return null}},
    listByGrade:async(g)=>mapDocs(await FS.getDocs(FS.query(FS.collection(db,'homeworks'),FS.where('grade','==',g)))),
    listAll:async()=>mapDocs(await FS.getDocs(FS.collection(db,'homeworks'))),
    publish:(id,d)=>FS.setDoc(FS.doc(db,'homeworks',id),Object.assign({},d,{createdAt:FS.serverTimestamp()})),
    setActive:(id,on)=>FS.updateDoc(FS.doc(db,'homeworks',id),{active:!!on}),
    getSub:async(id)=>{const x=await FS.getDoc(FS.doc(db,'hw_submissions',id));return x.exists()?Object.assign({id:x.id},x.data()):null},
    mySubs:async(uid)=>mapDocs(await FS.getDocs(FS.query(FS.collection(db,'hw_submissions'),FS.where('studentUid','==',uid)))),
    submit:(id,d)=>{
      const ref=FS.doc(db,'hw_submissions',id);
      return FS.runTransaction(db,async(tx)=>{
        const s=await tx.get(ref);
        if(s.exists())throw {code:'already-submitted'};
        tx.set(ref,Object.assign({},d,{createdAt:FS.serverTimestamp()}));
      });
    },
    subsList:async(n)=>mapDocs(await FS.getDocs(FS.query(FS.collection(db,'hw_submissions'),FS.orderBy('createdAt','desc'),FS.limit(n||200)))),
    grade:(id,d)=>FS.updateDoc(FS.doc(db,'hw_submissions',id),Object.assign({},d,{status:'graded',gradedAt:FS.serverTimestamp(),gradedBy:(auth.currentUser&&auth.currentUser.email)||''}))
  };
  if(window.onFB)window.onFB();
}
