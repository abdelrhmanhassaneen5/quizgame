(function(){
'use strict';
var K_NAME='gq_student_name',K_GRADE='gq_student_grade',K_TERM='gq_student_term',K_UID='gq_hw_local_uid';
var TERMS=[['t1','الترم الأول (مراجعات وامتحانات)'],['t2','الترم الثاني']];
function termName(t){return t==='t2'?'الترم الثاني':'الترم الأول'}
var GRADES=[['g1','الصف الأول الابتدائي'],['g2','الصف الثاني الابتدائي'],['g3','الصف الثالث الابتدائي'],['g4','الصف الرابع الابتدائي'],['g5','الصف الخامس الابتدائي'],['g6','الصف السادس الابتدائي'],['g7','الصف الأول الإعدادي'],['g8','الصف الثاني الإعدادي'],['g9','الصف الثالث الإعدادي'],['g10','الصف الأول الثانوي'],['g11','الصف الثاني الثانوي'],['g12','الصف الثالث الثانوي']];
function gradeName(id){for(var i=0;i<GRADES.length;i++)if(GRADES[i][0]===id)return GRADES[i][1];return id||''}

/* الواجب التجريبي — تانية ابتدائي */
var TRIAL={id:'g2_trial_1',title:'واجب تجريبي 1: التحيات والعائلة (Unit 1 - Meet my family)',grade:'g2',term:'t1',unit:'Unit 1',reward:150,active:true,questions:[
 {type:'mcq',q:'What do we say in the morning?',qAr:'ماذا نقول في الصباح؟',options:['Good morning','Good night','Goodbye','Sorry'],answer:'Good morning'},
 {type:'mcq',q:'What is your name?',qAr:'اختر الإجابة الصحيحة',options:['I am fine.','My name is Ali.','I am seven.','Thank you.'],answer:'My name is Ali.'},
 {type:'mcq',q:'Father, mother, brother and sister are my ____.',qAr:'اختر الكلمة المناسبة',options:['family','school','toys','books'],answer:'family'},
 {type:'mcq',q:'This is my brother. He is a ____.',qAr:'اختر الكلمة المناسبة',options:['girl','boy','mother','teacher'],answer:'boy'},
 {type:'mcq',q:'How are you?',qAr:'اختر الرد المناسب',options:["I'm fine, thank you.",'My name is Sara.','Good night.','He is my father.'],answer:"I'm fine, thank you."},
 {type:'short',q:'Complete the word: m _ ther',qAr:'أكمل الحرف الناقص (أم) — اكتب حرفاً واحداً',answer:'o'},
 {type:'short',q:'Complete the word: s _ ster',qAr:'أكمل الحرف الناقص (أخت) — اكتب حرفاً واحداً',answer:'i'}
]};

/* أدوات */
function escapeHtml(v){return String(v==null?'':v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;')}
function norm(s){return String(s==null?'':s).trim().replace(/\s+/g,' ').toLowerCase()}
function $id(i){return document.getElementById(i)}
function lsGet(k,d){try{var v=localStorage.getItem(k);return v==null?d:v}catch(e){return d}}
function lsSet(k,v){try{localStorage.setItem(k,v)}catch(e){}}
function fmtDate(ts){try{var d=ts&&ts.toDate?ts.toDate():null;return d?d.toLocaleString('ar-EG',{dateStyle:'medium',timeStyle:'short'}):''}catch(e){return ''}}
function errText(e){var c=e&&e.code?String(e.code):'';
  if(c.indexOf('permission-denied')>=0)return 'لا توجد صلاحية لهذه العملية. راجع قواعد Firestore.';
  if(c.indexOf('unavailable')>=0)return 'تعذّر الاتصال بالإنترنت. حاول مرة أخرى.';
  return 'حدث خطأ غير متوقع. حاول مرة أخرى.'}
function fbReady(){return !!(window.HWFB)}
function getUid(){
  try{if(typeof S!=='undefined'&&S&&S.uid)return String(S.uid)}catch(e){}
  var id=lsGet(K_UID,'');
  if(!id){id='local_'+Math.random().toString(36).slice(2,10)+Date.now().toString(36);lsSet(K_UID,id)}
  return id;
}
function defaultName(){
  var n=lsGet(K_NAME,'');if(n)return n;
  try{if(typeof effNick==='function'&&typeof S!=='undefined'&&S&&S.nick)return effNick()}catch(e){}
  return '';
}
function isAdmin(){try{return typeof isCloudAdmin==='function'&&isCloudAdmin()}catch(e){return false}}
/* هوية الواجبات: حساب Firebase مجهول (لربط التسليم بصاحبه في القواعد)، وإلا المعرّف المحلي */
function getUidA(){return fbReady()?window.HWFB.uid().then(function(u){return u||getUid()}):Promise.resolve(getUid())}

var msgTimer;
function msg(t,err){
  var m=$id('hwMsg');
  if(!m){try{showToast(t,err)}catch(e){}return}
  m.textContent=t;m.className='hw-msg show'+(err?' err':'');
  clearTimeout(msgTimer);msgTimer=setTimeout(function(){m.className='hw-msg'},3200);
}

/* النافذة */
function openModal(title,html){
  closeModal();
  var o=document.createElement('div');
  o.className='hw-ov';o.id='hwOv';
  o.innerHTML='<div class="hw-modal" role="dialog" aria-modal="true" aria-label="'+escapeHtml(title)+'">'+
    '<div class="hw-h"><h3>'+escapeHtml(title)+'</h3><button class="hw-x" type="button" data-hw="close" aria-label="إغلاق">×</button></div>'+
    '<div class="hw-b"><div class="hw-msg" id="hwMsg" role="status"></div><div id="hwBody">'+html+'</div></div></div>';
  o.addEventListener('mousedown',function(e){if(e.target===o)closeModal()});
  document.body.appendChild(o);
}
function closeModal(){var o=$id('hwOv');if(o&&o.parentNode)o.parentNode.removeChild(o)}
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&$id('hwOv'))closeModal()});

/* ======================= الطالب ======================= */
var st={hws:[],mySubs:{}};

function hwOpen(){
  var grade=lsGet(K_GRADE,'g2');
  var term=lsGet(K_TERM,'t1');
  var opts=GRADES.map(function(g){return '<option value="'+g[0]+'"'+(g[0]===grade?' selected':'')+'>'+escapeHtml(g[1])+'</option>'}).join('');
  var tOpts=TERMS.map(function(t){return '<option value="'+t[0]+'"'+(t[0]===term?' selected':'')+'>'+escapeHtml(t[1])+'</option>'}).join('');
  openModal('📝 الواجبات الأونلاين',
    '<div class="hw-row">'+
      '<div class="hw-f"><label for="hwGrade">الصف الدراسي</label><select class="hw-i" id="hwGrade">'+opts+'</select></div>'+
      '<div class="hw-f"><label for="hwTerm">الترم الدراسي</label><select class="hw-i" id="hwTerm">'+tOpts+'</select></div>'+
      '<div class="hw-f"><label for="hwName">اسم الطالب</label><input class="hw-i" id="hwName" maxlength="60" autocomplete="off" placeholder="اكتب اسمك هنا" value="'+escapeHtml(defaultName())+'"></div>'+
    '</div><div id="hwArea"></div>');
  $id('hwGrade').addEventListener('change',function(){lsSet(K_GRADE,this.value);loadList()});
  $id('hwTerm').addEventListener('change',function(){lsSet(K_TERM,this.value);loadList()});
  $id('hwName').addEventListener('input',function(){lsSet(K_NAME,this.value.trim())});
  loadList();
}

function loadList(){
  var area=$id('hwArea');if(!area)return;
  var grade=$id('hwGrade').value;
  var term=$id('hwTerm')?$id('hwTerm').value:'t1';
  area.innerHTML='<p class="hw-empty">⏳ جاري تحميل الواجبات...</p>';
  var list=[],warn='';
  var p=fbReady()?window.HWFB.listByGrade(grade).then(function(rows){rows.forEach(function(h){if(h.active!==false&&(h.term||'t1')===term)list.push(h)})}).catch(function(e){warn=errText(e)}):Promise.resolve().then(function(){warn='تعذّر الاتصال بالخادم.'});
  p.then(function(){
    if(grade===TRIAL.grade&&term==='t1'&&!list.some(function(h){return h.id===TRIAL.id||h.title===TRIAL.title}))list.unshift(TRIAL);
    list.sort(function(a,b){return ((b.createdAt&&b.createdAt.seconds)||0)-((a.createdAt&&a.createdAt.seconds)||0)});
    st.hws=list;return loadMine();
  }).then(function(){renderList(warn)});
}
function loadMine(){
  st.mySubs={};
  if(!fbReady())return Promise.resolve();
  return getUidA().then(function(uid){return window.HWFB.mySubs(uid)}).then(function(rows){rows.forEach(function(s){st.mySubs[s.hwId]=s})}).catch(function(){});
}
function renderList(warn){
  var area=$id('hwArea');if(!area)return;
  var h=warn?'<p class="hw-vd bad" style="margin-top:10px">⚠️ '+escapeHtml(warn)+'</p>':'';
  if(!st.hws.length){area.innerHTML=h+'<p class="hw-empty">لا توجد واجبات متاحة لهذا الصف حالياً.</p>';return}
  area.innerHTML=h+st.hws.map(function(w,i){
    var s=st.mySubs[w.id];
    var tag=s?(s.status==='graded'?'<span class="hw-tag ok">تم الاعتماد</span>':'<span class="hw-tag warn">تم التسليم</span>'):'';
    return '<div class="hw-card"><div class="hw-in"><h4 class="hw-ltr">'+escapeHtml(w.title)+'</h4>'+
      '<div class="hw-meta"><span class="hw-tag term">'+escapeHtml(termName(w.term))+'</span>'+(w.isFinalReview?'<span class="hw-tag rev">🔥 مراجعة نهائية</span>':'')+'<span class="hw-tag">'+escapeHtml(w.unit||'')+'</span><span class="hw-tag">'+(w.questions?w.questions.length:0)+' أسئلة</span><span class="hw-tag gold">🎁 '+escapeHtml(w.reward||0)+' نقطة</span>'+tag+'</div></div>'+
      '<button class="hw-btn" type="button" data-hw="open" data-i="'+i+'">'+(s?'عرض النتيجة':'ابدأ الحل')+'</button></div>';
  }).join('');
}
function openOne(i){
  var w=st.hws[i];if(!w)return;
  if(!fbReady()){msg('تعذّر الاتصال بالخادم.',true);return}
  $id('hwArea').innerHTML='<p class="hw-empty">⏳ جاري التحميل...</p>';
  getUidA().then(function(uid){return window.HWFB.getSub(w.id+'_'+uid)}).then(function(s){
    if(s)renderResult(w,s);else renderSolve(w);
  }).catch(function(e){msg(errText(e),true);renderList()});
}
function renderSolve(w){
  var qs=(w.questions||[]).map(function(q,i){
    var body;
    if(q.type==='mcq'){
      body='<div class="hw-opts">'+(q.options||[]).map(function(o){return '<label class="hw-opt"><input type="radio" name="hq'+i+'" value="'+escapeHtml(o)+'"><span>'+escapeHtml(o)+'</span></label>'}).join('')+'</div>';
    }else{
      body='<input class="hw-i en" type="text" name="hq'+i+'" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Write here">';
    }
    return '<div class="hw-q"><div class="hw-qt">'+(i+1)+'. '+escapeHtml(q.q)+(q.qAr?'<span class="hw-qa">'+escapeHtml(q.qAr)+'</span>':'')+'</div>'+body+'</div>';
  }).join('');
  $id('hwArea').innerHTML='<div class="hw-row" style="margin-top:12px"><button class="hw-btn line sm" type="button" data-hw="back">← رجوع للقائمة</button></div>'+
    '<h4 class="hw-ltr" style="margin:10px 0 0">'+escapeHtml(w.title)+'</h4>'+
    '<form id="hwForm" novalidate>'+qs+'<div class="hw-row" style="margin-top:14px"><button class="hw-btn ok big" type="submit" id="hwSend">إرسال الواجب ✅</button><span class="hw-note">لن تستطيع التعديل بعد الإرسال.</span></div></form>';
  $id('hwForm').addEventListener('submit',function(e){e.preventDefault();send(w)});
}
function isCorrect(q,given){
  var acc=[];if(Array.isArray(q.answers))acc=acc.concat(q.answers);if(q.answer!=null)acc.push(q.answer);
  var g=norm(given);return !!g&&acc.some(function(a){return norm(a)===g});
}
function send(w){
  var name=($id('hwName').value||'').trim();
  if(name.length<2){msg('اكتب اسمك أولاً (في أعلى النافذة).',true);return}
  var form=$id('hwForm'),answers=[],all=true;
  (w.questions||[]).forEach(function(q,i){
    var v='';
    if(q.type==='mcq'){var c=form.querySelector('input[name="hq'+i+'"]:checked');v=c?c.value:''}
    else v=(form.elements['hq'+i].value||'').trim();
    if(!v)all=false;answers.push(v);
  });
  if(!all){msg('أجب عن كل الأسئلة قبل الإرسال.',true);return}
  lsSet(K_NAME,name);
  if(!fbReady()){msg('تعذّر الاتصال بالخادم.',true);return}
  var results=w.questions.map(function(q,i){return isCorrect(q,answers[i])});
  var correct=results.filter(Boolean).length,total=results.length,reward=Number(w.reward)||0;
  var btn=$id('hwSend');btn.disabled=true;
  var sid;
  getUidA().then(function(uid){
    sid=w.id+'_'+uid;
    var data={hwId:w.id,hwTitle:w.title,grade:w.grade,unit:w.unit||'',studentUid:uid,studentName:name,answers:answers,results:results,
      correct:correct,total:total,score:correct,reward:reward,earned:total?Math.round(reward*correct/total):0,status:'submitted'};
    return window.HWFB.submit(sid,data).then(function(){return data});
  }).then(function(data){
    msg('تم إرسال الواجب 🎉');
    return window.HWFB.getSub(sid).then(function(s){return s||Object.assign({id:sid},data)});
  }).then(function(s){
    st.mySubs[w.id]=s;renderResult(w,s);
  }).catch(function(e){
    if(e&&e.code==='already-submitted'){msg('هذا الواجب مُرسَل من قبل.',true);openOne(st.hws.indexOf(w))}
    else{msg(errText(e),true);btn.disabled=false}
  });
}
function answersHtml(w,s){
  return (w.questions||[]).map(function(q,i){
    var given=(s.answers||[])[i]||'';
    var ok=(s.results&&typeof s.results[i]==='boolean')?s.results[i]:isCorrect(q,given);
    return '<div class="hw-q '+(ok?'right':'wrong')+'"><div class="hw-qt">'+(i+1)+'. '+escapeHtml(q.q)+(q.qAr?'<span class="hw-qa">'+escapeHtml(q.qAr)+'</span>':'')+'</div>'+
      '<div class="hw-ans">'+escapeHtml(given||'—')+'</div>'+
      (ok?'<div class="hw-vd ok">✔ إجابة صحيحة</div>':'<div class="hw-vd bad">✘ الإجابة الصحيحة: <span dir="ltr">'+escapeHtml(q.answer)+'</span></div>')+'</div>';
  }).join('');
}
function renderResult(w,s){
  var g=s.status==='graded';
  $id('hwArea').innerHTML='<div class="hw-row" style="margin-top:12px"><button class="hw-btn line sm" type="button" data-hw="back">← رجوع للقائمة</button></div>'+
    '<h4 class="hw-ltr" style="margin:10px 0">'+escapeHtml(w.title)+'</h4>'+
    '<div class="hw-score"><b class="n">'+escapeHtml(s.score)+' / '+escapeHtml(s.total)+'</b><div>'+(g?'تم اعتماد درجتك من المستر ✅ — حصلت على <b>'+escapeHtml(s.earned)+'</b> نقطة':'درجتك التلقائية — بانتظار اعتماد المستر')+'</div></div>'+
    '<p class="hw-note" style="margin-top:8px">هذا عرض للقراءة فقط، ولا يمكن إعادة إرسال نفس الواجب.</p>'+answersHtml(w,s);
}

/* ======================= المستر (الأدمن) ======================= */
var adm={hws:{},subs:[]};
function needAdmin(){if(!isAdmin()){msg('هذه الصفحة للمستر فقط (سجّل دخول Google بحساب الأدمن).',true);return false}return true}

function publishTrial(){
  if(!needAdmin()||!fbReady())return;
  window.HWFB.publish(TRIAL.id,{title:TRIAL.title,grade:TRIAL.grade,term:TRIAL.term||'t1',unit:TRIAL.unit,reward:TRIAL.reward,active:true,questions:TRIAL.questions}).then(function(){
    msg('تم نشر الواجب التجريبي ✅');loadAdmHws();
  }).catch(function(e){msg(errText(e),true)});
}
function hwManage(){
  if(!isAdmin()){
    openModal('📝 إدارة الواجبات','<div class="hw-empty"><p style="font-weight:800">🔐 هذه الصفحة للمستر فقط.</p><p class="hw-note" style="margin:6px 0 12px">سجّل دخول Google بحساب mbtsman@gmail.com لإدارة الواجبات.</p><button class="hw-btn gold" type="button" data-hw="login">🔑 تسجيل دخول المستر بحساب Google</button></div>');
    return;
  }
  var gOpts=GRADES.map(function(g){return '<option value="'+g[0]+'"'+(g[0]==='g2'?' selected':'')+'>'+escapeHtml(g[1])+'</option>'}).join('');
  var tOpts=TERMS.map(function(t){return '<option value="'+t[0]+'">'+escapeHtml(t[1])+'</option>'}).join('');
  openModal('📝 إدارة الواجبات',
    '<div class="hw-row">'+
      '<button class="hw-btn gold" type="button" data-hw="trial">نشر الواجب التجريبي (تانية ابتدائي)</button>'+
      '<button class="hw-btn" type="button" data-hw="toggleCreate">➕ إنشاء واجب / مراجعة نهائية</button>'+
    '</div>'+
    '<div id="hwCreateBox" class="hw-create" style="display:none">'+
      '<div class="hw-row">'+
        '<div class="hw-f" style="flex:2"><label>عنوان الواجب / المراجعة</label><input class="hw-i" id="hwNewTitle" placeholder="مثال: مراجعة نهائية Unit 1-3"></div>'+
        '<div class="hw-f"><label>الوحدة</label><input class="hw-i" id="hwNewUnit" placeholder="Unit 1 / Final"></div>'+
      '</div>'+
      '<div class="hw-row">'+
        '<div class="hw-f"><label>الصف</label><select class="hw-i" id="hwNewGrade">'+gOpts+'</select></div>'+
        '<div class="hw-f"><label>الترم</label><select class="hw-i" id="hwNewTerm">'+tOpts+'</select></div>'+
        '<div class="hw-f" style="max-width:110px"><label>المكافأة</label><input class="hw-i" id="hwNewReward" type="number" value="150" min="0" max="2000"></div>'+
        '<label class="hw-chk"><input type="checkbox" id="hwNewRev" checked> 🔥 مراجعة نهائية</label>'+
      '</div>'+
      '<div id="hwDraftQs"></div>'+
      '<div class="hw-row">'+
        '<button class="hw-btn line sm" type="button" data-hw="addMcq">+ سؤال اختياري (MCQ)</button>'+
        '<button class="hw-btn line sm" type="button" data-hw="addShort">+ سؤال كتابة قصير</button>'+
        '<button class="hw-btn gold" type="button" data-hw="publishNew">💾 حفظ ونشر للطلاب</button>'+
      '</div>'+
    '</div>'+
    '<div class="hw-sec">الواجبات المنشورة</div><div id="hwAdmList"></div>'+
    '<div class="hw-sec">تسليمات الطلاب</div>'+
    '<div class="hw-row"><div class="hw-f"><label for="hwFilter">عرض</label><select class="hw-i" id="hwFilter"><option value="all">كل التسليمات</option><option value="submitted">بانتظار الاعتماد</option><option value="graded">المعتمدة</option></select></div></div>'+
    '<div id="hwAdmSubs"></div>');
  $id('hwFilter').addEventListener('change',renderAdmSubs);
  loadAdmHws();loadAdmSubs();
}
function loadAdmHws(){
  var box=$id('hwAdmList');if(!box||!fbReady())return;
  box.innerHTML='<p class="hw-empty">⏳ جاري التحميل...</p>';
  window.HWFB.listAll().then(function(rows){
    adm.hws={};rows.forEach(function(h){adm.hws[h.id]=h});
    if(!rows.length){box.innerHTML='<p class="hw-empty">لا توجد واجبات منشورة بعد.</p>';return}
    box.innerHTML=rows.map(function(h){
      var on=h.active!==false;
      return '<div class="hw-card"><div class="hw-in"><h4 class="hw-ltr">'+escapeHtml(h.title)+'</h4><div class="hw-meta"><span class="hw-tag">'+escapeHtml(gradeName(h.grade))+'</span><span class="hw-tag">'+escapeHtml(h.unit||'')+'</span><span class="hw-tag gold">'+escapeHtml(h.reward||0)+' نقطة</span><span class="hw-tag '+(on?'ok':'warn')+'">'+(on?'ظاهر للطلاب':'مخفي')+'</span></div></div>'+
        '<button class="hw-btn line sm" type="button" data-hw="toggle" data-id="'+escapeHtml(h.id)+'" data-on="'+(on?1:0)+'">'+(on?'إخفاء':'إظهار')+'</button></div>';
    }).join('');
    renderAdmSubs();
  }).catch(function(e){box.innerHTML='<p class="hw-vd bad">'+escapeHtml(errText(e))+'</p>'});
}
function toggleHw(id,on){
  if(!needAdmin())return;
  window.HWFB.setActive(id,!on).then(function(){msg(on?'تم إخفاء الواجب':'تم إظهار الواجب');loadAdmHws()}).catch(function(e){msg(errText(e),true)});
}
function loadAdmSubs(){
  var box=$id('hwAdmSubs');if(!box||!fbReady())return;
  box.innerHTML='<p class="hw-empty">⏳ جاري التحميل...</p>';
  window.HWFB.subsList(200).then(function(rows){adm.subs=rows;renderAdmSubs()}).catch(function(e){box.innerHTML='<p class="hw-vd bad">'+escapeHtml(errText(e))+'</p>'});
}
function hwOf(s){return s.hwId===TRIAL.id?TRIAL:(adm.hws[s.hwId]||null)}
function renderAdmSubs(){
  var box=$id('hwAdmSubs');if(!box)return;
  var f=$id('hwFilter')?$id('hwFilter').value:'all';
  var rows=adm.subs.filter(function(s){return f==='all'||s.status===f});
  if(!rows.length){box.innerHTML='<p class="hw-empty">لا توجد تسليمات.</p>';return}
  box.innerHTML=rows.map(function(s){
    var g=s.status==='graded',w=hwOf(s);
    var det=w?answersHtml(w,s):'<div class="hw-note">'+(s.answers||[]).map(function(a,i){return (i+1)+') <span dir="ltr">'+escapeHtml(a)+'</span>'}).join(' &nbsp; ')+'</div>';
    var gid='hwg_'+escapeHtml(s.id);
    return '<div class="hw-card" style="display:block"><div class="hw-row"><strong style="flex:1;min-width:130px">'+escapeHtml(s.studentName)+'</strong><span class="hw-tag">'+escapeHtml(gradeName(s.grade))+'</span><span class="hw-tag '+(g?'ok':'warn')+'">'+(g?'معتمد':'بانتظار الاعتماد')+'</span></div>'+
      '<div class="hw-note hw-ltr" style="direction:ltr;text-align:left">'+escapeHtml(s.hwTitle)+'</div>'+
      '<div class="hw-note">'+escapeHtml(fmtDate(s.createdAt))+' — الدرجة التلقائية: '+escapeHtml(s.correct)+' / '+escapeHtml(s.total)+'</div>'+
      '<div class="hw-gb"><label class="hw-note" for="'+gid+'">الدرجة:</label><input class="hw-i" type="number" inputmode="decimal" min="0" max="'+escapeHtml(s.total)+'" step="0.5" id="'+gid+'" value="'+escapeHtml(s.score)+'"><span class="hw-note">من '+escapeHtml(s.total)+'</span>'+
      '<button class="hw-btn ok sm" type="button" data-hw="grade" data-id="'+escapeHtml(s.id)+'">'+(g?'تحديث الاعتماد':'اعتماد')+'</button></div>'+
      (g?'<div class="hw-note">النقاط الممنوحة: '+escapeHtml(s.earned)+'</div>':'')+
      '<details><summary>عرض إجابات الطالب</summary>'+det+'</details></div>';
  }).join('');
}
function gradeSub(id){
  if(!needAdmin())return;
  var s=adm.subs.filter(function(x){return x.id===id})[0],inp=$id('hwg_'+id);
  if(!s||!inp)return;
  var v=parseFloat(inp.value),total=Number(s.total)||0;
  if(isNaN(v)||v<0||v>total){msg('أدخل درجة بين 0 و '+total,true);return}
  var earned=total?Math.round((Number(s.reward)||0)*v/total):0;
  window.HWFB.grade(id,{score:v,earned:earned}).then(function(){
    msg('تم اعتماد الدرجة ✅');s.score=v;s.earned=earned;s.status='graded';renderAdmSubs();
  }).catch(function(e){msg(errText(e),true)});
}

/* ======================= الأحداث ======================= */
document.addEventListener('click',function(e){
  var el=e.target.closest&&e.target.closest('[data-hw]');if(!el)return;
  var a=el.getAttribute('data-hw');
  if(a==='close')closeModal();
  else if(a==='open')openOne(parseInt(el.getAttribute('data-i'),10));
  else if(a==='back')loadMine().then(function(){renderList()});
  else if(a==='trial')publishTrial();
  else if(a==='toggle')toggleHw(el.getAttribute('data-id'),el.getAttribute('data-on')==='1');
  else if(a==='grade')gradeSub(el.getAttribute('data-id'));
  else if(a==='login'){try{doAdminLogin()}catch(err){}}
  else if(a==='toggleCreate'){var b=$id('hwCreateBox');if(b){b.style.display=b.style.display==='none'?'flex':'none';renderDraftQs()}}
  else if(a==='addMcq'){draftQs.push({type:'mcq',q:'',qAr:'',options:['','','',''],answer:''});renderDraftQs()}
  else if(a==='addShort'){draftQs.push({type:'short',q:'',qAr:'',answer:''});renderDraftQs()}
  else if(a==='delDraft'){draftQs.splice(parseInt(el.getAttribute('data-i'),10),1);renderDraftQs()}
  else if(a==='publishNew'){publishNewHw()}
});

var draftQs=[];
function renderDraftQs(){
  var box=$id('hwDraftQs');if(!box)return;
  if(!draftQs.length){box.innerHTML='<p class="hw-note">أضف سؤالاً واحداً على الأقل بالأسفل 👇</p>';return}
  box.innerHTML=draftQs.map(function(q,i){
    if(q.type==='mcq'){
      return '<div class="hw-qdraft" data-qi="'+i+'">'+
        '<div class="hw-row"><strong style="flex:1">سؤال '+(i+1)+' (اختياري)</strong><button class="hw-btn line sm" type="button" data-hw="delDraft" data-i="'+i+'">حذف</button></div>'+
        '<input class="hw-i en" data-df="q" data-i="'+i+'" placeholder="Question in English" value="'+escapeHtml(q.q)+'">'+
        '<input class="hw-i" data-df="qAr" data-i="'+i+'" placeholder="تعليمات بالعربي (اختياري)" value="'+escapeHtml(q.qAr)+'">'+
        '<div class="hw-qdraft-grid">'+q.options.map(function(o,oi){
          return '<input class="hw-i en" data-df="opt" data-i="'+i+'" data-oi="'+oi+'" placeholder="Option '+(oi+1)+'" value="'+escapeHtml(o)+'">';
        }).join('')+'</div>'+
        '<input class="hw-i en" data-df="answer" data-i="'+i+'" placeholder="الإجابة الصحيحة (تطابق أحد الاختيارات)" value="'+escapeHtml(q.answer)+'">'+
      '</div>';
    }
    return '<div class="hw-qdraft" data-qi="'+i+'">'+
      '<div class="hw-row"><strong style="flex:1">سؤال '+(i+1)+' (إجابة قصيرة)</strong><button class="hw-btn line sm" type="button" data-hw="delDraft" data-i="'+i+'">حذف</button></div>'+
      '<input class="hw-i en" data-df="q" data-i="'+i+'" placeholder="Question in English" value="'+escapeHtml(q.q)+'">'+
      '<input class="hw-i" data-df="qAr" data-i="'+i+'" placeholder="تعليمات بالعربي (اختياري)" value="'+escapeHtml(q.qAr)+'">'+
      '<input class="hw-i en" data-df="answer" data-i="'+i+'" placeholder="الإجابة النموذجية (مثال: morning)" value="'+escapeHtml(q.answer)+'">'+
    '</div>';
  }).join('');
}
document.addEventListener('input',function(e){
  var t=e.target;if(!t||!t.getAttribute)return;
  var df=t.getAttribute('data-df');if(!df)return;
  var i=parseInt(t.getAttribute('data-i'),10);if(!draftQs[i])return;
  if(df==='opt'){var oi=parseInt(t.getAttribute('data-oi'),10);draftQs[i].options[oi]=t.value}
  else draftQs[i][df]=t.value;
});
function publishNewHw(){
  if(!needAdmin()||!fbReady())return;
  var title=($id('hwNewTitle').value||'').trim();
  var unit=($id('hwNewUnit').value||'').trim()||'General';
  var grade=$id('hwNewGrade').value;
  var term=$id('hwNewTerm').value;
  var reward=Math.max(0,parseInt($id('hwNewReward').value,10)||0);
  var isFinalReview=!!($id('hwNewRev')&&$id('hwNewRev').checked);
  if(!title){msg('اكتب عنوان الواجب أولاً',true);return}
  if(!draftQs.length){msg('أضف سؤالاً واحداً على الأقل',true);return}
  var cleanQs=draftQs.map(function(q){
    if(q.type==='mcq'){
      var opts=q.options.map(function(o){return String(o||'').trim()}).filter(Boolean);
      var ans=String(q.answer||'').trim()||(opts[0]||'');
      return {type:'mcq',q:String(q.q||'').trim(),qAr:String(q.qAr||'').trim(),options:opts,answer:ans};
    }
    return {type:'short',q:String(q.q||'').trim(),qAr:String(q.qAr||'').trim(),answer:String(q.answer||'').trim()};
  }).filter(function(q){return q.q&&q.answer});
  if(!cleanQs.length){msg('تأكد من كتابة نص السؤال والإجابة النموذجية',true);return}
  var newId=grade+'_'+term+'_'+Date.now();
  window.HWFB.publish(newId,{title:title,grade:grade,term:term,unit:unit,reward:reward,isFinalReview:isFinalReview,active:true,questions:cleanQs}).then(function(){
    draftQs=[];renderDraftQs();
    $id('hwNewTitle').value='';$id('hwNewUnit').value='';
    var b=$id('hwCreateBox');if(b)b.style.display='none';
    msg('تم نشر الواجب بنجاح ✅');loadAdmHws();
  }).catch(function(e){msg(errText(e),true)});
}

window.hwOpen=hwOpen;
window.hwManage=hwManage;

/* ======================= الربط بالمنصة (بدون تعديل أي كود قائم) ======================= */
/* ١) زر «الواجبات الأونلاين» في أول قائمة تبويبي «الشرح» و«اختبر نفسك» */
try{
  var _tab0=homeTabHtml;
  homeTabHtml=function(k){
    var h=_tab0.apply(this,arguments);
    try{
      var kk=(typeof homeKey==='function')?homeKey(k):k;
      if(kk==='learn'||kk==='test'){
        h=h.replace('<div class="it-list">','<div class="it-list">'+hmRow('hwOpen()','📝','الواجبات الأونلاين','حلّ واجبات مستر عبدالرحمن واعرف نتيجتك فوراً','جديد'));
      }
    }catch(err){}
    return h;
  };
}catch(err){console.warn('hw: homeTabHtml',err)}

/* ٢) زر «إدارة الواجبات» في لوحة المستر عند توثيق الأدمن بحساب Google */
function syncAdmTile(){
  try{
    var grid=app.querySelector('.adm-grid');if(!grid)return;
    var tile=$id('hwAdmTile'),show=(typeof T_AUTH!=='undefined'&&T_AUTH)&&isAdmin();
    if(show&&!tile)grid.insertAdjacentHTML('beforeend','<button id="hwAdmTile" class="adm-tile" onclick="hwManage()"><span class="ic">📝</span><b>إدارة الواجبات</b><small>الواجبات الأونلاين وتصحيحها</small></button>');
    else if(!show&&tile)tile.parentNode.removeChild(tile);
  }catch(err){}
}
try{
  var _panel0=tPanelScr;
  tPanelScr=function(){_panel0.apply(this,arguments);syncAdmTile()};
  var _auth0=window.onAdminAuthChange;
  window.onAdminAuthChange=function(){
    if(_auth0)_auth0.apply(this,arguments);
    syncAdmTile();
    var gate=$id('hwOv');if(gate&&isAdmin()&&gate.querySelector('[data-hw="login"]'))hwManage();
  };
}catch(err){console.warn('hw: tPanelScr',err)}
})();
