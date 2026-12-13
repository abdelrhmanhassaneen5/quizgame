var TT={sb:"رتّب الكلمات لتكوين جملة",syn:"المرادف والمضاد في السياق 🎭",er:"اكتشف الخطأ وصحّحه 🔍",tf:"صح أم خطأ",v:"اختار الكلمة الصح",g:"اكمل الجملة",w:"أي جملة غلط؟",lm:"اسمع واختار المعنى",lw:"اسمع واختار الكلمة",lp:"اسمع واختار الإملاء الصح",ck:"اقرا الساعة",tr:"اختار المعنى الصح",ar:"اختار الكلمة بالإنجليزي",sp:"اختار الإملاء الصح",mc:"امتحان الوحدة",st:"أسئلة القصة"};
var tr=true,G=null,S={},DB=0,app=document.getElementById('app');
function $(s){return document.querySelector(s)}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function shuffle(a){return a.map(function(x){return[Math.random(),x]}).sort(function(a,b){return a[0]-b[0]}).map(function(x){return x[1]})}
function load(){try{S=JSON.parse(localStorage.getItem('qd_v2'))||{}}catch(e){S={}}S.coins=S.coins||0;S.survBest=S.survBest||0;S.gifts=S.gifts||[];S.bdg=S.bdg||[];S.eqBdg=S.eqBdg||'';S.role=S.role||'police';S.city=(S.city&&typeof S.city==='object')?S.city:{house:1};S.cTax=S.cTax||0;S.ver=S.ver||'';S.sbOk=S.sbOk||0;S.spkOk=S.spkOk||0;S.psgOk=S.psgOk||0;S.raidsOk=S.raidsOk||0;S.rLogT=S.rLogT||0;S.max=S.max||1;S.stars=S.stars||{};
if(S.max===20&&S.stars[20]>0)S.max=21;
['prog_p','prog_m','prog_s'].forEach(function(pk){if(S[pk]&&S[pk].max===20&&S[pk].stars&&S[pk].stars[20]>0)S[pk].max=21});S.streak=S.streak||0;S.dark=S.dark||false;S.last=S.last||'';S.dhp=(S.dhp===undefined||S.dhp===null)?3:S.dhp;S.seen=S.seen||[];S.inv=S.inv||{fifty:0,time:0,sc:0};S.own=S.own||{ch:['blob'],col:['c0'],th:['t0'],pet:['owl']};S.own.pet=S.own.pet||['owl'];S.eq=S.eq||{ch:'blob',col:'c0',th:'t0',pet:'owl'};if(!S.eq.pet)S.eq.pet='owl';S.petFed=S.petFed||0;S.cgrps=Array.isArray(S.cgrps)?S.cgrps:[];S.clsCodes=Array.isArray(S.clsCodes)?S.clsCodes:[];S.hpWaitUntil=Number(S.hpWaitUntil)||0;S.lastRevHeartAt=Number(S.lastRevHeartAt)||0;['statsHelp','statsPet','statsRevFixed','statsOk','statsOkHelp'].forEach(function(k){S[k]=Number(S[k])||0});S.vault=Array.isArray(S.vault)?S.vault:[];S.uid=S.uid||(Math.random().toString(36).slice(2)+Date.now().toString(36))}
function save(){try{localStorage.setItem('qd_v2',JSON.stringify(S))}catch(e){}}
function daily(){var t=new Date().toDateString();if(S.last!==t){S.last=t;var b=10+5*Math.min(skAlive(),5);S.coins+=b;S.dhp=3;save();return b}return 0}
var DN=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
function egOff(){var n=new Date(),y=n.getUTCFullYear(),d=new Date(Date.UTC(y,3,30)),e=new Date(Date.UTC(y,9,31));while(d.getUTCDay()!==5)d.setUTCDate(d.getUTCDate()-1);while(e.getUTCDay()!==4)e.setUTCDate(e.getUTCDate()-1);var st=Date.UTC(y,3,d.getUTCDate(),0)-2*36e5,en=Date.UTC(y,9,e.getUTCDate()+1,0)-3*36e5,t=n.getTime();return(t>=st&&t<en)?3:2}
function cairo(){var p={};try{new Intl.DateTimeFormat('en-GB',{timeZone:'Africa/Cairo',year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric',second:'numeric',hourCycle:'h23'}).formatToParts(new Date()).forEach(function(x){p[x.type]=+x.value})}catch(e){}
  if(!p.year){var t=new Date(Date.now()+egOff()*36e5);p={year:t.getUTCFullYear(),month:t.getUTCMonth()+1,day:t.getUTCDate(),hour:t.getUTCHours(),minute:t.getUTCMinutes(),second:t.getUTCSeconds()}}return p}
function cDay(){var p=cairo();return Math.floor(Date.UTC(p.year,p.month-1,p.day)/864e5)}
function wkKey(){return Math.floor((cDay()-2)/7)}
function dTxt(dn){var t=new Date(dn*864e5);return DN[t.getUTCDay()]+' '+t.getUTCDate()+'/'+(t.getUTCMonth()+1)}
function wkRange(k){return'من '+dTxt(7*k+2)+' إلى '+dTxt(7*k+8)}
function wkPts(){return(S.wk&&S.wk.k===wkKey())?S.wk.p:0}
var SYNC_TMR=0;
function effNick(){return (S.nick&&S.nick.trim())?S.nick.trim():('بطل '+String(S.uid||'').slice(0,4))}
function updTopPts(delta){
  var el=document.getElementById('topPtsVal'),btn=document.getElementById('topPtsBtn');
  if(el)el.textContent=wkPts();
  if(btn&&delta>0){btn.classList.remove('cn-pop');void btn.offsetWidth;btn.classList.add('cn-pop')}
}
function scheduleCloudSync(){
  clearTimeout(SYNC_TMR);
  SYNC_TMR=setTimeout(function(){
    if(typeof isOnline==='function'&&!isOnline()){S.pendSync=1;save();return}
    submitP();
  },3000);
}
function addPts(n){
  n=Math.round(Number(n)||0);
  if(!n)return;
  var k=wkKey();
  if(!S.wk||S.wk.k!==k){
    if(S.wk&&S.wk.p>0)S.prevWk={k:S.wk.k,p:S.wk.p};
    S.wk={k:k,p:0};
  }
  S.wk.p=Math.max(0,(S.wk.p||0)+n);
  LBD=null;LLB=0;
  save();
  updTopPts(n);
  scheduleCloudSync();
}
var GP=['الأول الابتدائي','الثاني الابتدائي','الثالث الابتدائي','الرابع الابتدائي','الخامس الابتدائي','السادس الابتدائي'],GM=['الأول الإعدادي','الثاني الإعدادي','الثالث الإعدادي'],GS=['الأول الثانوي (بكالوريا)','الثاني الثانوي (بكالوريا)','الثالث الثانوي (بكالوريا)'];
function stgArr(st){st=st||S.stage;return st==='p'?GP:(st==='s'?GS:GM)}
function stgLbl(st){st=st||S.stage;return st==='p'?'ابتدائي':(st==='s'?'ثانوي (بكالوريا)':'إعدادي')}
function stgFullLbl(st){st=st||S.stage;return st==='p'?'المرحلة الابتدائية':(st==='s'?'المرحلة الثانوية (البكالوريا)':'المرحلة الإعدادية')}
function gName(g,st){g=g||S.grade;return stgArr(st)[g-1]||''}
function gId(k,g){return wkId(k)+'g'+(g||S.grade)}
function logDelta(){
  if(!window.FB||!FB.log||!S.uid)return;
  var nk=effNick(),k=wkId(wkKey()),pt=wkPts(),now=Date.now();
  if(!S.ls||S.ls.w!==k){S.ls={w:k,p:pt,t:now};save();return}
  var d=pt-S.ls.p;if(d===0)return;
  var sec=Math.min(7200,Math.round((now-S.ls.t)/1000)),r=Math.min(1000,S.nr||0);
  S.ls.p=pt;S.ls.t=now;S.nr=0;save();
  while(d!==0){var c=Math.max(-5000,Math.min(5000,d));d-=c;try{FB.log({u:S.uid,n:nk,w:k,g:c,sec:sec,r:r}).catch(function(){})}catch(e){}sec=0;r=0}
}
function adjP(){
  if(!window.FB||!FB.adjGet||!S.uid)return Promise.resolve();
  return FB.adjGet(S.uid).then(function(d){
    var t=d&&d.t&&d.t.toMillis?d.t.toMillis():0;
    if(!d||d.w!==wkId(wkKey())||t<=(S.adjT||0))return;
    S.adjT=t;
    if(d.forceReset===true&&wkPts()>d.p){S.wk.p=d.p;S.ls={w:d.w,p:d.p,t:Date.now()}}
    else if(d.bonusPts>0){addPts(d.bonusPts)}
    save();
  }).catch(function(){});
}
function dcId(d){return 'dc_'+(d||cDay())+(S.stage==='p'?'p':(S.stage==='s'?'s':''))}
function svId(k){return 'sv_'+wkId(k||wkKey())}
function dcPts(){return (S.dc&&S.dc.d===cDay())?(S.dc.pts||0):0}
function submitP(){
  if(!window.FB||!S.uid)return Promise.resolve();
  var nk=effNick();
  LBD=null;LLB=0;
  return adjP().then(function(){
    logDelta();
    var w=wkKey(),pt=wkPts(),a=[];
    try{
      var mta={role:pubRole(),cLv:cityTotalLv(),pLv:bldLv('police')};
      a.push(FB.submit(wkId(w),S.uid,nk,pt,mta));
      if(S.grade)a.push(FB.submit(gId(w),S.uid,nk,pt,mta));
      if(S.survBest>0)a.push(FB.submit(svId(w),S.uid,nk,S.survBest));
      if(dcPts()>0)a.push(FB.submit(dcId(cDay()),S.uid,nk,dcPts()));
    }catch(e){}
    return Promise.all(a.map(function(x){return x.catch(function(){})}));
  });
}
function submit(){submitP();cloudSave()}
function heart(o){return'<svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-8-5.5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.5-8 11-8 11z" fill="'+(o?'#B23A3A':'#CDB88A')+'" stroke="#6B4A3A" stroke-width="1.5"/></svg>'}
function star(o,s){s=s||16;return'<svg width="'+s+'" height="'+s+'" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l3 6.5 7 .8-5.2 4.8 1.5 7L12 17.5 5.7 21l1.5-7L2 9.3l7-.8z" fill="'+(o?'#C9973F':'#E3C98F')+'" stroke="#6B4A3A" stroke-width="1.2"/></svg>'}
function coin(){return'<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#E3B03F" stroke="#8A6A4A" stroke-width="2"/><circle cx="12" cy="12" r="5" fill="none" stroke="#8A6A4A" stroke-width="1.5"/></svg>'}
function stars(n,s){var r='';for(var i=1;i<=3;i++)r+=star(i<=n,s);return r}
function canChange(){return true;}
function totStarsCount(){var s=0;Object.keys(S.stars||{}).forEach(function(k){s+=(S.stars[k]||0)});return s}
function mapDone(){return !!(S.stars&&(S.stars[20]>0||S.stars[40]>0))}
function mapDone40(){return !!(S.stars&&S.stars[40]>0)}
function bnav(active){
  var hasCert = !!(S.cert || mapDone());
  var canTax = (S.cTax !== cDay()) && (cityDailyInc() > 0);
  var tabs=[
    ['home','🏠','الرئيسية','home()',0],
    ['les','🎥','الشرح','lessonHubScr()',0],
    ['city','🏙️','جمهوريتي','cityScr()',canTax],
    ['rep','📊','مستوايا','reportScr()',hasCert],
    ['lb','🏆','الترتيب','board()',0],
    ['shop','🛒','المتجر','store()',0]
  ];
  return '<div class="bnav-spacer"></div><nav class="bnav" aria-label="التنقل الرئيسي">'+tabs.map(function(t){
    return '<button class="'+(active===t[0]?'act':'')+'" onclick="'+t[3]+'">'+(t[4]?'<span class="bdot"></span>':'')+'<span class="ni">'+t[1]+'</span><span>'+t[2]+'</span></button>';
  }).join('')+'</nav>';
}
/* === نظام رسائل التحديثات التلقائي (عدّل الرقم والعناصر مع كل تحديث جديد) === */
var APP_UPDATE={
  ver:'v9.6',
  title:'هدية وتعويض ملكي لكل أبطال المنصة! 🎁🏆',
  sub:'الإصدار التاسع المطور (v9.6) — إصلاح شامل للترتيب + ركن الشرح',
  gift:1000,
  giftPts:1500,
  intro:'تقديراً لكل بطل بيلعب ويجتهد في «تحدّي الأصحاب»، جهزنا لك هدية تعويض ملكية ضخمة وإصلاحاً جذرياً لرفع نقاط الترتيب على السحابة:',
  items:[
    {ic:'🎁',t:'هدية تعويض فورية للجميع: +1500 نقطة ترتيب و+1000 عملة!',d:'بمجرد ضغطك على زر الاستلام بالأسفل، هيزيد رصيدك فوراً +1500 نقطة في الترتيب الأسبوعي و+1000 عملة ذهبية وشحن كامل للقلوب (3/3 ❤️)!'},
    {ic:'☁️',t:'إصلاح شامل لرفع النقاط في لوحة الترتيب (Firestore Sync)',d:'تم إصلاح توافق البيانات مع قاعدة البيانات السحابية لترتفع نقاطك وترتيبك في الترتيب العام وصفك فور كل إجابة أو هدية!'},
    {ic:'🎥',t:'ركن الشرح وقراءة الكلمات بصوت مستر عبدالرحمن',d:'اسمع نطق كلمات كل وحدة بصوت المستر، راجع برشامة القاعدة، واضغط على أي كلمة في القصص والقطع لتنطق وتترجم فوراً!'},
    {ic:'🔑',t:'أكواد تعويض إضافية في صندوق الهدايا (HERO2000 و GIFT1000)',d:'افتح صندوق الهدايا واكتب كود HERO2000 لتحصل على +2000 نقطة ترتيب إضافية و+1500 عملة، أو كود GIFT1000 لـ +1000 نقطة!'}
  ]
};
function checkWhatsNew(){
  if(S.ver===APP_UPDATE.ver)return;
  /* v14.1: الطالب الجديد لا يرى «ما الجديد» ولا هدية التعويض (لم يكن عنده شيء يتعوّض عنه) */
  if(S.fresh&&!S.ver){S.ver=APP_UPDATE.ver;save();return}
  showWhatsNew(false);
}
function showWhatsNew(manual){
  if(document.getElementById('wnModal'))return;
  var isNew=(S.ver!==APP_UPDATE.ver);
  var itemsHtml=APP_UPDATE.items.map(function(it){
    return '<div class="wn-item">'+
      '<div class="wn-ic">'+it.ic+'</div>'+
      '<div class="sp">'+
        '<div class="wn-t" style="font-weight:900;font-size:14px;color:#7A3B3B">'+it.t+'</div>'+
        '<div style="font-size:12px;line-height:1.5;font-weight:700;margin-top:2px">'+it.d+'</div>'+
      '</div>'+
    '</div>';
  }).join('');
  var ov=document.createElement('div');
  ov.id='wnModal';
  ov.className='wn-ov';
  ov.innerHTML='<div class="wn-box">'+
    '<div class="hd" style="background:linear-gradient(135deg,#2F5F5A,#1B3B38);border-color:#FFD700;padding:12px">'+
      '<h1 style="font-size:20px">'+APP_UPDATE.title+'</h1>'+
      '<div style="color:#FFD700;font-weight:700">'+APP_UPDATE.sub+'</div>'+
    '</div>'+
    '<div class="row" style="align-items:center;padding:0 4px">'+
      misterImg('c',48)+
      '<div class="sp" style="font-size:13px;font-weight:700;line-height:1.6">'+APP_UPDATE.intro+'</div>'+
    '</div>'+
    itemsHtml+
    (isNew&&APP_UPDATE.gift>0?'<div class="card" style="background:#E3B03F;text-align:center;font-weight:900;font-size:14px;padding:10px;line-height:1.7">🎁 هدية وتعويض هذا التحديث:<br>🪙 <b>+'+APP_UPDATE.gift+' عملة ذهبية</b> + 🏆 <b>+'+(APP_UPDATE.giftPts||0)+' نقطة ترتيب أسبوعي</b>!</div>':'')+
    '<button class="btn" style="width:100%;font-size:17px;background:linear-gradient(135deg,#2F6B4A,#1B432C);border-color:#FFD700" onclick="closeWhatsNew(1)">'+(isNew&&APP_UPDATE.gift>0?'🎉 استلم +1500 نقطة و+1000 عملة الآن!':'🚀 تمام، يلا نلعب!')+'</button>'+
  '</div>';
  document.body.appendChild(ov);
}
function closeWhatsNew(goCity){
  var isNew=(S.ver!==APP_UPDATE.ver);
  if(isNew){
    S.ver=APP_UPDATE.ver;
    if(APP_UPDATE.gift>0){S.coins+=(APP_UPDATE.gift||0)}
    if(APP_UPDATE.giftPts>0){addPts(APP_UPDATE.giftPts||0)}
    S.dhp=3;S.hpWaitUntil=0;
    save();submit();
    try{sfxChest()}catch(e){}
    if(APP_UPDATE.gift>0)rmsg('🎉 استلمت +'+(APP_UPDATE.giftPts||0)+' نقطة ترتيب و+'+APP_UPDATE.gift+' عملة ذهبية!');
  }
  var el=document.getElementById('wnModal');
  if(el&&el.parentNode)el.parentNode.removeChild(el);
  if(isNew&&goCity){home()}
}
/* === الصفحة الرئيسية (v6): بطاقة ملخص + تبويبات منظمة بدل تكديس كل البطاقات === */
var HOME_TAB='play';
function profCardHtml(){
  return '<div class="prof-card'+(vaultHas(3)?' vip':'')+'">'+
    '<div class="row">'+
      misterImg('c',48)+
      '<div class="sp">'+
        '<div style="font-family:Lemonada,sans-serif;font-size:15px;font-weight:700;color:#FFD700;line-height:1.3">منصة تحدّي الأصحاب</div>'+
        '<div style="font-size:13px;font-weight:900;margin-top:2px">البطل: '+(vaultHas(3)?'👑 ':'')+esc(S.nick||'بطل التحدي')+' <span onclick="cityScr(\'roles\')" style="cursor:pointer;background:rgba(255,215,0,0.22);border:1px solid #FFD700;color:#FFE9B8;padding:1px 6px;border-radius:8px;font-size:11px">'+roleInfo().ic+' '+roleInfo().n+'</span></div>'+
        '<div style="font-size:11px;font-weight:700;color:#CFE3D4;margin-top:2px">'+stgLbl()+' ('+gName()+')'+(eqBdgTitle()?' • '+eqBdgTitle():' • 🏙️ '+cityRankName())+'</div>'+
      '</div>'+
      '<div style="display:flex;flex-direction:column;gap:4px">'+
        '<button class="btn" style="font-size:11px;padding:3px 8px;min-height:26px;border-width:2px;background:linear-gradient(135deg,#C9973F,#8A5A1E)" onclick="showWhatsNew(true)">✨ الجديد</button>'+
        '<button class="btn" style="font-size:11px;padding:3px 8px;min-height:26px;border-width:2px" onclick="accountScr()">⚙️ إعدادات</button>'+
      '</div>'+
    '</div>'+
  '</div>';
}
function statStripHtml(){
  S.dhp=3;S.hpWaitUntil=0;
  var bst=Number(S.boostRounds)||0;
  return '<div class="stat-strip">'+
    '<div class="stat-pill" onclick="store()" style="cursor:pointer"><span class="lbl">رصيد العملات</span><div class="val">'+coin()+'<span>'+S.coins+'</span></div></div>'+
    '<div class="stat-pill" onclick="foundationScr()" style="cursor:pointer"><span class="lbl">'+(bst>0?'⚡ مضاعف الطاقة ×2':'♾️ طاقة اللعب')+'</span><div class="val" style="gap:3px;font-size:13.5px;color:#2F6B4A">'+(bst>0?'🔥 '+bst+' جولات':'لعب مفتوح ♾️')+'</div></div>'+
    '<div class="stat-pill"><span class="lbl">سلسلة الأيام</span><div class="val">'+flame(18)+'<span>'+skAlive()+' يوم</span></div></div>'+
  '</div>';
}
function accStats(){
  var ts=S.ts||{},ok=0,all=0;
  SKILL_META.forEach(function(m){var a=ts[m.k]||[0,0];ok+=(a[0]||0);all+=(a[1]||0)});
  return {ok:ok,all:all,pct:all>0?Math.round(ok/all*100):0};
}
function homeSummaryCard(){
  var a=accStats();
  function cell(v,l){return '<div class="sum-cell"><b>'+v+'</b><span>'+l+'</span></div>'}
  return '<div class="card sum-card">'+
    '<div class="tag g">ملخص سريع للطالب وولي الأمر</div>'+
    '<div class="sum-grid">'+
      cell(a.all>0?a.pct+'%':'—','دقة الإجابات')+
      cell(totStarsCount()+'/120','نجوم الخريطة')+
      cell((S.bdg||[]).length+'/'+BADGES.length,'الأوسمة')+
      cell(wkPts(),'نقاط الأسبوع')+
    '</div>'+
    '<button class="btn parent-btn" onclick="parentScr()">👨‍👩‍👧 بوابة ولي الأمر — تقرير المستوى</button>'+
  '</div>';
}
function homeTile(cls,fn,ic,tt,sb,isNew){
  return '<button class="mode-tile'+(cls?' '+cls:'')+'" onclick="'+fn+'">'+
    (isNew?'<span class="m-new">جديد</span>':'')+
    '<span class="m-ic">'+ic+'</span>'+
    '<span class="m-tt">'+tt+'</span>'+
    '<span class="m-sb">'+sb+'</span>'+
  '</button>';
}
/* === الرئيسية (v10): زر «العب الآن» واحد + ٣ أقسام واضحة: الشرح / الألعاب / اختبر نفسك === */
var HOME_SECS=[
  {k:'learn',ic:'📘',n:'الشرح',d:'اسمع وافهم الأول'},
  {k:'games',ic:'🎮',n:'الألعاب',d:'العب واكسب نقاط'},
  {k:'test',ic:'📝',n:'اختبر نفسك',d:'امتحانات ومستواك'}
];
function homeKey(k){
  if(k==='play'||k==='rep')return 'games';
  if(k==='lab')return 'learn';
  if(k==='center')return 'more';
  return (k==='learn'||k==='games'||k==='test'||k==='more')?k:'games';
}
function hmRow(fn,ic,tt,sb,bdg,cls){
  return '<button class="it-row'+(cls?' '+cls:'')+'" onclick="'+fn+'">'+
    '<span class="it-ic">'+ic+'</span>'+
    '<span class="it-tx"><b>'+tt+'</b><small>'+sb+'</small></span>'+
    (bdg?'<span class="it-bdg'+(bdg.charAt(0)==='!'?' r':'')+'">'+(bdg.charAt(0)==='!'?bdg.slice(1):bdg)+'</span>':'')+
    '<span class="it-go">‹</span>'+
  '</button>';
}
function homeTabHtml(k){
  k=homeKey(k);
  var misCnt=(S.mis||[]).length,h='';
  if(k==='learn'){
    var nW=(S.watchedVocab||[]).length,nG=(S.studiedUnits||[]).length,nF=(S.fndDone||[]).length;
    return '<div class="sec-head">📘 قسم الشرح والتأسيس — افهم وتأسس صح<i></i></div>'+
      '<div class="it-list">'+
        hmRow('sarahDiariesScr()','🎬','يوميات سارة (فيديوهات وحكايات)','تعلّم الإنجليزي من مواقف سارة اليومية بالصوت والصورة!','جديد 💖','main')+
        hmRow('foundationScr()','🧱','أكاديمية التأسيس والبرجراف التفاعلي',(nF?'أنجزت '+nF+' مهارات تأسيسية 🌟':'صوتيات ونطق • تكوين الجملة • الأفعال • كتابة البرجراف'),'جديد 🔥','main')+
        hmRow('lessonHubScr()','🎥','كلمات الوحدة بصوت المستر',(nW?'خلّصت '+nW+' وحدة • كمّل الباقي':'اسمع الكلمة وردّدها • +30 عملة لكل وحدة'),(nW?'':'ابدأ هنا'),'main')+
        hmRow('lessonHubScr()','📘','برشامات القواعد',(nG?'ذاكرت '+nG+' برشامة':'القاعدة + الكلمات الدالة + خدع الامتحان'),'')+
        hmRow('foundationScr(\'para\')','✍️','ورشة كتابة البرجراف خطوة بخطوة','كوّن برجراف كامل بالصوت والترجمة واكسب +50 عملة','+50 🪙')+
        hmRow('startVocabCards()','🃏','بطاقات الكلمات الذكية','اقلب البطاقة واسمع النطق والمعنى','')+
        hmRow('askScr()','💬','اسأل مستر عبدالرحمن','ابعت سؤالك والمستر يرد عليك',(askNew()?'!رد جديد':''))+
      '</div>';
  }
  if(k==='test'){
    var dcDone=S.dc&&S.dc.d===cDay();
    return '<div class="sec-head">📝 اختبر نفسك — قِس مستواك (لعب مفتوح بلا حدود ♾️)<i></i></div>'+
      '<div class="it-list">'+
        hmRow('curriculum()','📚','امتحانات وتدريبات المنهج','وحدات وقصة '+gName()+' سؤال بسؤال (بدون قفل قلوب)','','main')+
        hmRow('dailyIntro()','🎯','اختبار اليوم (الحلبة اليومية)',(dcDone?'نتيجتك اليوم: '+S.dc.ok+'/5 • '+S.dc.pts+' نقطة':'5 أسئلة موحدة لكل الطلاب • جوائز ×2'),(dcDone?'':'جديد اليوم'))+
        hmRow('psgIntro()','🕵️‍♂️','اختبار القطعة (محقق القطعة)',(S.psgOk?'حلّيت '+S.psgOk+' قطعة':'اقرأ القطعة واستنتج الإجابة'),'')+
        (misCnt>0?hmRow('startReview()','🛠️','مختبر تصحيح الأخطاء','عندك '+misCnt+' سؤال للمراجعة • صحّحها واكسب ضعف العملات ×2','!'+misCnt):'')+
        hmRow('reportScr()','📊','مستوايا وتقريري','نقاط قوتك وضعفك في كل مهارة','')+
      '</div>'+
      homeSummaryCard();
  }
  if(k==='more'){
    return '<div class="sec-head">🏫 السنتر والمهام والهدايا<i></i></div>'+
    '<div class="h-cols">'+
      '<div class="card" style="background:linear-gradient(135deg,#FFF8E7,#FFE8B5);border:2px solid #7A3B3B;box-shadow:0 4px 0 #4A1C1C;padding:11px 12px">'+
        '<div class="row">'+
          '<div style="font-size:32px;line-height:1">🏫</div>'+
          '<div class="sp">'+
            '<div style="font-weight:900;font-size:15px;color:#7A3B3B">بطولة الحصة وأبطال السنتر 🏆</div>'+
            '<div style="font-size:12px;font-weight:700;color:#4A2F22;margin-top:2px">نقاطك في حصة السنتر بتتسجل بالتاريخ وبتتضاف لترتيبك العام!</div>'+
          '</div>'+
        '</div>'+
        '<div class="row" style="margin-top:8px;gap:6px">'+
          '<button class="btn" style="flex:2;font-size:13px;min-height:38px;padding:6px;background:linear-gradient(135deg,#2F6B4A,#1B432C);border-color:#FFD700" onclick="board(\'cls\')">📊 نتائج وترتيب مجموعات السنتر</button>'+
          '<button class="btn t" style="flex:1;font-size:12px;min-height:38px;padding:6px;background:#4A2F22" onclick="tPinScr()">🔐 لوحة المستر</button>'+
        '</div>'+
      '</div>'+
      missionCard()+
      misterCard()+
      eventCard()+
    '</div>'+
    '<div class="row" style="gap:6px">'+
      '<button class="btn" style="flex:1;background:linear-gradient(135deg,#2F5F5A,#1B3B38);border-color:#FFD700;font-size:13px;padding:8px 4px;min-height:42px" onclick="badgesScr()">🏅 الأوسمة ('+(S.bdg||[]).length+'/'+BADGES.length+')</button>'+
      '<button class="btn" style="flex:1;background:linear-gradient(135deg,#C9973F,#8A5A1E);border-color:#FFE9B8;font-size:13px;padding:8px 4px;min-height:42px" onclick="giftScr()">🎁 كود هدية</button>'+
      '<button class="btn t" style="flex:1;font-size:13px;padding:8px 4px;min-height:42px" onclick="board()">🏆 لوحة الشرف</button>'+
    '</div>'+
    '<details class="card rep-det" style="padding:10px 12px;border-color:#C9973F;background:linear-gradient(135deg,#FFFDF5,#FCE8B2)">'+
      '<summary style="color:#7A3B3B;display:flex;align-items:center;justify-content:space-between;gap:8px">'+
        '<span>🔑 خزنة الأكواد الملكية ('+(S.gifts||[]).length+') وخطة الصدارة الذهبية</span>'+
        '<span class="sm" style="background:#7A3B3B;color:#FFE9B8;padding:1px 8px;border-radius:8px;font-size:11px">اضغط للعرض ▾</span>'+
      '</summary>'+
      '<div style="display:flex;flex-direction:column;gap:8px;margin-top:8px">'+vaultHtml(true)+goldRuleHtml()+'</div>'+
    '</details>';
  }
  /* games */
  var canTax=(S.cTax!==cDay())&&(cityDailyInc()>0);
  return '<div class="sec-head">🎮 قسم الألعاب — العب واجمع عملات ونقاط<i></i></div>'+
    '<div class="it-list">'+
      hmRow('map()','🗺️','خريطة المغامرات','وصلت للجولة '+S.max+' من 40 • اهزم الوحوش والزعماء','','main')+
      hmRow('survIntro()','⏱️','تحدي النجاة (60 ثانية)',(S.survBest?'أعلى رقم ليك: '+S.survBest+' إجابة صح 🔥':'جاوب أسرع ما تقدر • بدون خصم قلوب'),'')+
      hmRow('spkIntro()','🎙️','انطق واضرب الوحش',(S.spkOk?'نطقت '+S.spkOk+' جملة صح':'انطق الجملة في المايك صح'),'')+
      hmRow('sbIntro()','🧩','تركيب الجمل',(S.sbOk?'ركّبت '+S.sbOk+' جملة صح':'رتّب الكلمات وكوّن الجملة'),'')+
      hmRow('roomScr()','⚔️','تحدّي صاحبك (1 ضد 1)',(S.rm?'عندك تحدي شغال دلوقتي':'ابعت كود لصاحبك واتحدّاه'),(S.rm?'!شغال':''))+
      hmRow('cityScr()','🏙️','جمهوريتي ومدينتي',cityRankName()+' • ابنِ ووظّف واحكم مدينتك',(canTax?'!استلم العائد':''))+
    '</div>'+
    '<div class="only-m">'+homePetCard()+'</div>';
}
function homeTab(k){
  k=homeKey(k);HOME_TAB=k;
  var p=document.getElementById('hPanel');
  if(!p){home();return}
  p.className='h-panel sk-'+k;
  p.innerHTML=homeTabHtml(k);
  p.style.animation='none';void p.offsetWidth;p.style.animation='';
  document.querySelectorAll('.sec-card,.sec-more').forEach(function(b){var on=(b.getAttribute('data-k')===k);b.classList.toggle('act',on);b.setAttribute('aria-selected',on?'true':'false')});
}
function homeGuideHtml(){
  function st(n,c,k,t,d){return '<button class="hm-step" style="--c:'+c+'" onclick="homeGuideDone(\''+k+'\')"><span class="n">'+n+'</span><span><b>'+t+'</b><small>'+d+'</small></span></button>'}
  return '<div class="hm-guide" id="hmGuide">'+
    '<h3>👋 أهلاً بيك في منصة مستر عبدالرحمن حسنين!</h3>'+
    '<p>المنصة ٣ أقسام بس — اختار اللي عايزه:</p>'+
    st('١','#2A5298','learn','📘 الشرح','اسمع كلمات الوحدة وذاكر القاعدة الأول')+
    st('٢','#C2571A','games','🎮 الألعاب','العب بالأسئلة واجمع عملات ونقاط ترتيب')+
    st('٣','#6B3FA0','test','📝 اختبر نفسك','امتحانات المنهج وتقرير مستواك لولي الأمر')+
    '<button class="btn" style="font-size:15px;min-height:42px;font-family:\'Cairo\',sans-serif;font-weight:900" onclick="homeGuideDone()">تمام، فهمت ✅</button>'+
  '</div>';
}
function homeGuideDone(k){
  S.hmGuide=1;save();
  var g=document.getElementById('hmGuide');if(g&&g.parentNode)g.parentNode.removeChild(g);
  if(k){homeTab(k);var p=document.getElementById('hPanel');try{if(p&&p.scrollIntoView)p.scrollIntoView({behavior:'smooth',block:'start'})}catch(e){}}
}
function homeGuideShow(){S.hmGuide=0;save();home();try{window.scrollTo({top:0,behavior:'smooth'})}catch(e){}}
function home(){app.classList.remove('fade-in');void app.offsetWidth;app.classList.add('fade-in');
  var VM=vaultCheck();if(VM.length)setTimeout(function(){try{sfxChest()}catch(e){}showToast(VM[VM.length-1])},1300);
  var bMsg=bdgCheck();if(bMsg)setTimeout(function(){rmsg(bMsg)},200);
  setTimeout(function(){ensureReg();claimPrev();askSync();checkWhatsNew()},50);
  HOME_TAB=homeKey(HOME_TAB);
  var D=dm(),misLeft=D.list.length-D.done.length,misCnt=(S.mis||[]).length,canTax=(S.cTax!==cDay())&&(cityDailyInc()>0);
  var dots={learn:askNew(),games:canTax,test:misCnt>0};
  var secs=HOME_SECS.map(function(s,i){
    var on=(HOME_TAB===s.k);
    return '<button class="sec-card k-'+s.k+(on?' act':'')+'" role="tab" aria-selected="'+(on?'true':'false')+'" data-k="'+s.k+'" onclick="homeTab(\''+s.k+'\')">'+
      (dots[s.k]?'<span class="bdot"></span>':'')+'<span class="s-n">'+(i+1)+'</span>'+
      '<span class="s-ic">'+s.ic+'</span><span><b>'+s.n+'</b><small>'+s.d+'</small></span></button>';
  }).join('');
  app.innerHTML=
  /* الملف الشخصي والأرصدة (للموبايل فقط — على الشاشات الكبيرة في القائمة الجانبية) */
  '<div class="only-m">'+profCardHtml()+statStripHtml()+'</div>'+

  /* تنبيهات (إن وجدت) */
  (S.cm?'<div class="card" style="background:#E3B03F;text-align:center;font-weight:900;line-height:1.8">'+esc(S.cm)+'<br><div class="row" style="justify-content:center;margin-top:6px">'+(S.cert?'<button class="btn" style="font-size:14px;min-height:36px;padding:6px 14px" onclick="certScr()">🎓 استلم شهادتك</button>':'')+'<button class="btn t" style="font-size:14px;min-height:36px;padding:6px 14px" onclick="S.cm=null;save();home()">تمام</button></div></div>':'')+
  (askNew()?'<div class="card" style="background:#E3B03F;text-align:center;font-weight:900;line-height:1.8">💬 مستر عبدالرحمن رد على سؤالك!<br><button class="btn t" style="font-size:14px;margin-top:6px;min-height:36px" onclick="askScr()">شوف الرد دلوقتي</button></div>':'')+
  (DB?'<div class="card" style="text-align:center;font-weight:900;background:#CFE3D4;border-color:#2F6B4A">🎉 مكافأة دخولك النهاردة: +'+DB+' عملة'+(skAlive()?' (سلسلة '+skAlive()+' يوم 🔥)':'')+'</div>':'')+

  /* دليل أول زيارة */
  (S.hmGuide?'':homeGuideHtml())+

  /* زر اللعب الرئيسي */
  (S.dhp>0
    ? '<button class="hero-play" onclick="map()">'+
        '<div>'+
          '<div style="font-family:Lemonada,sans-serif;font-size:clamp(16px,4.3vw,19px);font-weight:900;color:#FFD700">▶ العب الآن — الجولة '+S.max+' من 40</div>'+
          '<div style="font-size:13px;font-weight:700;margin-top:3px">🗺️ خريطة المغامرات • اجمع النجوم واهزم الزعماء!</div>'+
        '</div>'+
        '<div style="background:#FFD700;color:#4A2F22;font-weight:900;padding:8px 14px;border-radius:12px;font-size:15px;white-space:nowrap">يلا ▶</div>'+
      '</button>'
    : hpLockCardHtml())+

  /* الأقسام الثلاثة */
  '<div class="hm-q">هتعمل إيه النهاردة يا '+esc(S.nick||'بطل')+'؟<small>اختار قسم من التلاتة 👇</small></div>'+
  '<div class="sec-grid" role="tablist" aria-label="أقسام المنصة">'+secs+'</div>'+
  '<button class="sec-more'+(HOME_TAB==='more'?' act':'')+'" role="tab" aria-selected="'+(HOME_TAB==='more'?'true':'false')+'" data-k="more" onclick="homeTab(\'more\')">'+((misLeft>0)?'<span class="bdot"></span>':'')+'🏫 السنتر والمهام اليومية والهدايا</button>'+
  '<div id="hPanel" class="h-panel sk-'+HOME_TAB+'" role="tabpanel">'+homeTabHtml(HOME_TAB)+'</div>'+
  '<button class="sarah-banner" onclick="sarahDiariesScr()">'+
    '<img class="sarah-av" src="sarah.png" alt="سارة" onerror="this.style.display=\'none\'">'+
    '<div class="sp">'+
      '<div style="font-weight:900;font-size:15.5px;color:#A61E4D">🎬 يوميات سارة — حكايات بالإنجليزي! <span class="it-bdg" style="background:#E64980;color:#fff;margin-right:4px">جديد ✨</span></div>'+
      '<div style="font-size:12px;font-weight:700;color:#4A2F22;margin-top:2px">شاهد حلقات سارة الممتعة وتعلّم كلمات وجُمل حياتية يومية مع مستر عبدالرحمن!</div>'+
    '</div>'+
    '<span style="font-size:22px;font-weight:900;color:#A61E4D">‹</span>'+
  '</button>'+
  '<div class="hm-lb" id="homeLbBox">'+
    '<div class="hm-lb-hd">'+
      '<div class="hm-lb-ttl"><b>👑 قاعة أبطال تحدي الأصحاب</b><small id="homeLbSub">🛡️ ترتيب تراكمي دائم • كل نقطة محفوظة للأبد</small></div>'+
      '<button class="hm-lb-all" onclick="board(\'all\')">قاعة الشرف 🏆</button>'+
    '</div>'+
    '<div id="homeLbList"><div style="text-align:center;padding:10px;font-size:12.5px;color:#CFE3D4;font-weight:700">جاري تجهيز منصة تتويج الأبطال... ✨</div></div>'+
  '</div>'+
  (S.hmGuide?'<button class="hm-help" onclick="homeGuideShow()">❓ إزاي أستخدم المنصة؟</button>':'')+
  bnav('home');
  setTimeout(loadHomeLbWidget,80);
}

function accountScr(){
  app.classList.remove('fade-in');void app.offsetWidth;app.classList.add('fade-in');
  setTimeout(function(){fillStats();refreshStats()},0);
  app.innerHTML=
  '<div class="hd"><h1>حسابي والإعدادات ⚙️</h1><div>تحكّم في بياناتك، الصوت، وحفظ تقدمك</div></div>'+
  '<div class="card row">'+
    misterImg('a',52)+
    '<div class="sp">'+
      '<div style="font-weight:900;font-size:16px">'+esc(S.nick||'بطل التحدي')+'</div>'+
      '<div class="sm">'+stgFullLbl()+' • الصف '+gName()+'</div>'+
    '</div>'+
    '<button class="btn t" style="font-size:13px;padding:6px 12px;min-height:36px" onclick="nick()">تعديل الاسم</button>'+
  '</div>'+
  '<div class="card row"><div class="sp"><div style="font-weight:900">المرحلة والصف الدراسي</div><div class="sm">تغيير المرحلة يحفظ تقدمك في كل مرحلة لوحدها</div></div><button class="btn t" style="font-size:13px;padding:6px 12px;min-height:36px" onclick="stageScr()">تغيير الصف</button></div>'+
  '<div class="card row" style="border-color:#7A3B3B;background:linear-gradient(135deg,#FFF8E7,#FFE8B5)"><div class="sp"><div style="font-weight:900;color:#7A3B3B">لوحة تحكم مستر عبدالرحمن 🔐🏫</div><div class="sm">إدارة مجموعات السنتر وإطلاق بطولة الحصة الحية</div></div><button class="btn" style="font-size:13px;padding:6px 12px;min-height:36px" onclick="tPinScr()">دخول المستر</button></div>'+
  '<div class="card row"><div class="sp"><div style="font-weight:900">حفظ واسترجاع التقدم ☁️</div><div class="sm">'+(S.rc&&S.rcOk?'كودك: '+fmtRC(S.rc):'احفظ تقدمك عشان لو غيّرت الموبايل')+'</div></div><button class="btn" style="font-size:13px;padding:6px 12px;min-height:36px" onclick="saveScr()">كود الاسترجاع</button></div>'+
  '<div class="card row"><div class="sp"><div style="font-weight:900">الترجمة بالعربي</div><div class="sm">إظهار ترجمة السؤال تحت الإنجليزي</div></div><button class="sw'+(tr?' on':'')+'" aria-label="الترجمة" onclick="tr=!tr;accountScr()"><i></i></button></div>'+
  '<div class="card row"><div class="sp"><div style="font-weight:900">الأصوات والتشجيع الصوتى</div><div class="sm">صوت مستر عبدالرحمن والمؤثرات الصوتية</div></div><button class="sw'+(S.mute?'':' on')+'" aria-label="الأصوات" onclick="S.mute=!S.mute;save();accountScr()"><i></i></button></div>'+
  '<div class="card row"><div class="sp"><div style="font-weight:900">الوضع الليلي (Dark Mode) 🌙</div><div class="sm">مريح للعين وقت اللعب بالليل (مع الثيم الكلاسيكي — ثيم الفضاء الليلي داكن دائماً)</div></div><button class="sw'+(S.dark?' on':'')+'" aria-label="الوضع الليلي" onclick="S.dark=!S.dark;save();applyTheme();accountScr()"><i></i></button></div>'+
  uiThemeCard()+installCard()+
  '<div class="card row"><div class="sp"><div style="font-weight:900">👨‍👩‍👧 بوابة ولي الأمر</div><div class="sm">تقرير رسمي بالمستوى والدقة والمهارات قابل للطباعة والمشاركة</div></div><button class="btn t" style="font-size:13px;padding:6px 12px;min-height:36px" onclick="parentScr()">فتح التقرير</button></div>'+
  dayCard()+
  '<div class="card" id="st" style="display:none"></div>'+
  '<div class="card"><div class="tag">إزاي تلعب وتتصدر؟</div><div style="font-size:13px;margin-top:8px;line-height:1.7">جاوب صح علشان تضرب الزعيم. 3 إجابات صح ورا بعض = كومبو وضربة مضاعفة! اجمع النقاط طوال الأسبوع لحد يوم الجمعة الساعة 12 بالليل عشان تكسب شهادة تقدير رسمية من مستر عبدالرحمن.</div></div>'+
  bnav('acc');
}

function curriculum(){app.classList.remove('fade-in');void app.offsetWidth;app.classList.add('fade-in');
  if(typeof CURRICULUM==='undefined'){app.innerHTML='<div class="hd"><h1>تدريبات المنهج</h1></div><div class="card">جاري تحديث المنهج، يرجى التأكد من رفع ملف curriculum.js</div><button class="btn t" onclick="home()">رجوع</button>';return;}
  var gData=getStageCurr()||{};var gUnits=gData[S.grade]||{units:[],story:[]};
  var html='<div class="hd"><h1>تدريبات المنهج والبطاقات الذكية 📚</h1><div>'+stgLbl()+' • الصف '+gName()+'</div></div>'+
    '<div class="row"><div class="chip">'+coin()+'<span>'+S.coins+'</span></div><div class="sp"></div><div class="chip">القلوب: '+S.dhp+'/3 ❤️</div></div>'+
    '<div class="card row" style="align-items:center">'+misterImg('c',50)+'<div class="sp" style="font-size:13px;font-weight:700;line-height:1.6">اختار أي وحدة أو فصل من القصة عشان تراجع أهم الكلمات والقواعد <b>بالبطاقات الذكية الناطقة 🃏</b> قبل ما تبدأ المعركة!</div></div>';
  html+='<div class="tag g">الوحدات الدراسية (Units)</div><div class="grid" style="grid-template-columns:1fr 1fr 1fr">';
  for(var i=1;i<=6;i++){var hasU=gUnits.units[i-1]&&gUnits.units[i-1].length>0;html+='<button class="lv" '+(hasU?'onclick="unitPrep(\'u\','+(i-1)+')"':'disabled')+'><b>Unit '+i+'</b><span>'+(hasU?'بطاقات + تدريب':'قريباً')+'</span></button>';}
  html+='</div><div class="tag" style="margin-top:6px">القصة المقررة (Story)</div><div class="grid" style="grid-template-columns:1fr 1fr 1fr">';
  for(var j=1;j<=3;j++){var hasS=gUnits.story[j-1]&&gUnits.story[j-1].length>0;html+='<button class="lv" style="border-color:#C9973F" '+(hasS?'onclick="unitPrep(\'s\','+(j-1)+')"':'disabled')+'><b>Ch '+j+'</b><span>'+(hasS?'بطاقات + تدريب':'قريباً')+'</span></button>';}
  html+='</div>'+
    '<button class="btn" style="background:linear-gradient(135deg,#C9973F,#8A5A1E);border-color:#FFE9B8;font-size:16px" onclick="startVocabCards()">🃏 بطاقات مراجعة أهم الكلمات (Flashcards)</button>'+
    '<button class="btn t" onclick="home()">الرئيسية</button>';
  app.innerHTML=html;
}
var FC=null;
function unitPrep(type,idx){
  app.classList.remove('fade-in');void app.offsetWidth;app.classList.add('fade-in');
  var gData=(getStageCurr()||{})[S.grade]||{units:[],story:[]};
  var rawQs=type==='u'?gData.units[idx]:gData.story[idx];
  if(!rawQs||!rawQs.length)return;
  var title=(type==='u'?'Unit '+(idx+1):'Story Chapter '+(idx+1));
  var fcKey='fc_'+S.stage+'_'+S.grade+'_'+type+'_'+idx;
  var revDone=S.fcDone&&S.fcDone.indexOf(fcKey)>=0;
  app.innerHTML='<div class="hd"><h1>استعداد '+title+' 🎯</h1><div>'+stgLbl()+' • الصف '+gName()+'</div></div>'+
    '<div class="card row" style="align-items:flex-start">'+misterImg('c',58)+
      '<div class="sp" style="font-size:14px;line-height:1.7;font-weight:700">نصيحة مستر عبدالرحمن: راجع <b>البطاقات الذكية (Flashcards) 🃏</b> الأول في دقيقة واحدة عشان تثبت الإجابات وتسمع النطق الصح وتكسب <b>+15 عملة هدية</b> قبل المعركة!</div>'+
    '</div>'+
    '<div class="card" style="background:linear-gradient(135deg,#FFF8E7,#FFE8B5);border:2px solid #C9973F;text-align:center">'+
      '<div style="font-size:34px;line-height:1">🃏✨</div>'+
      '<div style="font-weight:900;font-size:18px;color:#7A3B3B;margin-top:4px">البطاقات الذكية السريعة ('+Math.min(8,rawQs.length)+' بطاقات)</div>'+
      '<div class="sm" style="margin:4px 0 10px">'+(revDone?'✅ راجعت بطاقات هذا الدرس من قبل • تقدر تراجعها تاني في أي وقت!':'🎁 راجع البطاقات كلها وخد +15 عملة ذهبية مجانية!')+'</div>'+
      '<button class="btn" style="width:100%;background:linear-gradient(135deg,#2F6B4A,#1B432C);border-color:#FFD700;font-size:18px" onclick="startUnitCards(\''+type+'\','+idx+')">🃏 ابدأ المراجعة بالبطاقات الذكية</button>'+
    '</div>'+
    (S.dhp>0
      ? '<button class="btn" style="font-size:19px" onclick="startCurriculum(\''+type+'\','+idx+')">⚔️ ادخل معركة الأسئلة مباشرة ('+Math.min(10,rawQs.length)+' أسئلة)</button>'
      : '<div class="card" style="text-align:center;font-weight:900;background:#E3B03F">قلوبك اليومية خلصت للمعركة، لكن تقدر تذاكر وتراجع <b>بالبطاقات الذكية</b> مجاناً من غير قلوب!</div>')+
    '<div class="sp"></div>'+
    '<button class="btn t" onclick="curriculum()">رجوع لقائمة المنهج</button>';
}
function startUnitCards(type,idx){
  var gData=(getStageCurr()||{})[S.grade]||{units:[],story:[]};
  var rawQs=type==='u'?gData.units[idx]:gData.story[idx];
  if(!rawQs||!rawQs.length)return;
  var pick=shuffle(rawQs.slice()).slice(0,8);
  var cards=pick.map(function(q){
    var ans=q.o[q.a];
    var fullEn=q.q.indexOf('____')>=0?q.q.replace(/____+/g,ans):q.q;
    var spkTxt=q.q.indexOf('____')>=0?fullEn:(ans+' . '+q.q);
    return {
      tag:type==='u'?'Unit '+(idx+1):'Story Ch '+(idx+1),
      frontMain:q.q,
      frontSub:q.ar||'اضغط على البطاقة لقلبها ومعرفة الإجابة والشرح',
      backMain:ans,
      backSentence:fullEn,
      backHint:q.hint||(q.ar||'احفظ الكلمة والجملة كويس يا بطل!'),
      speakTxt:spkTxt
    };
  });
  FC={mode:'curr',type:type,idx:idx,title:(type==='u'?'بطاقات Unit '+(idx+1):'بطاقات Story Ch '+(idx+1)),cards:cards,i:0,flipped:false,key:'fc_'+S.stage+'_'+S.grade+'_'+type+'_'+idx};
  renderFlashcard();
}
function startVocabCards(){
  if(typeof WORDS==='undefined'){rmsg('ملف الكلمات غير متاح');return}
  var L=getStageWords();
  if(!L.length)return;
  var pick=shuffle(L.slice()).slice(0,10);
  var cards=pick.map(function(w){
    return {
      tag:'أهم مفردات المرحلة',
      frontMain:w[0],
      frontSub:'خمن معنى الكلمة بالعربي ثم اضغط لقلب البطاقة 🔄',
      backMain:w[1],
      backSentence:w[0]+' = '+w[1],
      backHint:'انطق الكلمة بصوت عالي مرتين لتثبيت إملائها ('+w[0].split('').join('-')+').',
      speakTxt:w[0]
    };
  });
  FC={mode:'voc',title:'بطاقات الكلمات الذكية 🃏',cards:cards,i:0,flipped:false,key:'fc_voc_'+cDay()};
  renderFlashcard();
}
function renderFlashcard(){
  if(!FC||!FC.cards.length)return;
  var c=FC.cards[FC.i],tot=FC.cards.length,cur=FC.i+1;
  var pct=Math.round(cur/tot*100);
  app.innerHTML='<div class="hd" style="background:linear-gradient(135deg,#2F5F5A,#1B3B38);border-color:#FFD700"><h1>'+FC.title+'</h1><div>بطاقة '+cur+' من '+tot+' • اضغط على البطاقة لقلبها 🔄</div></div>'+
    '<div class="row"><span class="sm">التقدم: '+cur+' / '+tot+'</span><div class="bar"><i style="width:'+pct+'%;background:#2F6B4A"></i></div><button class="pwb" style="flex:none;min-height:36px;padding:4px 10px" onclick="fcSpeak()">🔊 اسمع النطق</button></div>'+
    '<div class="fc-scene" onclick="flipCard()">'+
      '<div id="fcBox" class="fc-card'+(FC.flipped?' flipped':'')+'">'+
        '<div class="fc-face fc-front">'+
          '<div class="tag" style="width:100%;box-sizing:border-box">'+esc(c.tag)+' • وجه السؤال</div>'+
          '<div style="direction:ltr;font-size:23px;font-weight:900;line-height:1.4;padding:6px;color:#7A3B3B">'+esc(c.frontMain)+'</div>'+
          '<div style="font-size:14px;font-weight:700;color:#2F5F5A;border-top:2px dashed #C9973F;padding-top:8px;width:100%">💡 '+esc(c.frontSub)+'<br><span style="font-size:12px;color:#6B4A3A">(اضغط هنا لقلب البطاقة ورؤية الإجابة 🔄)</span></div>'+
        '</div>'+
        '<div class="fc-face fc-back">'+
          '<div class="tag" style="background:#FFD700;color:#4A2F22;width:100%;box-sizing:border-box">✅ الإجابة الصحيحة والشرح</div>'+
          '<div style="direction:ltr;font-size:28px;font-weight:900;color:#FFD700;margin-top:4px">'+esc(c.backMain)+'</div>'+
          '<div style="direction:ltr;font-size:15px;font-weight:700;color:#CFE3D4;line-height:1.4">'+esc(c.backSentence)+'</div>'+
          '<div style="font-size:13px;font-weight:700;background:rgba(0,0,0,0.28);padding:8px;border-radius:10px;width:100%;box-sizing:border-box;line-height:1.5">📌 <b>الشرح:</b> '+esc(c.backHint)+'</div>'+
        '</div>'+
      '</div>'+
    '</div>'+
    '<div class="row" style="gap:8px">'+
      '<button class="btn t" style="flex:1;font-size:16px" onclick="prevCard()" '+(FC.i===0?'disabled style="opacity:0.45;flex:1;font-size:16px"':'')+'>➡️ السابقة</button>'+
      '<button class="btn" style="flex:1;font-size:16px;background:linear-gradient(135deg,#C9973F,#8A5A1E)" onclick="flipCard()">🔄 اقلب البطاقة</button>'+
      '<button class="btn t" style="flex:1;font-size:16px;background:#2F6B4A" onclick="nextCard()">'+(FC.i===tot-1?'إنهاء المراجعة ✅':'التالية ⬅️')+'</button>'+
    '</div>'+
    (FC.mode==='curr'&&S.dhp>0?'<button class="btn" style="font-size:17px;margin-top:4px" onclick="startCurriculum(\''+FC.type+'\','+FC.idx+')">⚔️ جاهز! ابدأ معركة الأسئلة الآن</button>':'')+
    '<button class="btn t" style="font-size:14px;min-height:40px" onclick="'+(FC.mode==='curr'?'unitPrep(\''+FC.type+'\','+FC.idx+')':'curriculum()')+'">رجوع</button>';
}
function flipCard(){
  if(!FC)return;
  FC.flipped=!FC.flipped;
  var box=$('#fcBox');
  if(box)box.classList.toggle('flipped',FC.flipped);
  if(FC.flipped){
    sfxFlip();
    if(!S.mute)setTimeout(fcSpeak,180);
  }
}
function fcSpeak(){
  if(!FC||!FC.cards[FC.i])return;
  speak(FC.cards[FC.i].speakTxt);
}
function prevCard(){
  if(!FC||FC.i<=0)return;
  FC.i--;FC.flipped=false;renderFlashcard();
}
function nextCard(){
  if(!FC)return;
  if(FC.i<FC.cards.length-1){
    FC.i++;FC.flipped=false;renderFlashcard();return;
  }
  finishFlashcards();
}
function finishFlashcards(){
  app.classList.remove('fade-in');void app.offsetWidth;app.classList.add('fade-in');
  S.fcDone=S.fcDone||[];
  var bonus=0;
  if(FC.key&&S.fcDone.indexOf(FC.key)<0){
    S.fcDone.push(FC.key);
    if(S.fcDone.length>60)S.fcDone=S.fcDone.slice(-60);
    bonus=15;S.coins+=bonus;addPts(15);save();submit();
  }
  sfxCardsDone();
  app.innerHTML='<div class="hd" style="background:linear-gradient(135deg,#2F6B4A,#1B432C);border-color:#FFD700"><h1>عاش يا بطل! راجعت كل البطاقات 🃏🎉</h1><div>'+FC.title+'</div></div>'+
    '<div class="card row">'+misterImg('c',56)+
      '<div class="sp" style="font-size:14px;line-height:1.7;font-weight:700">ممتاز! المراجعة بالبطاقات الذكية قبل اللعب بتثبت المعلومة في ذاكرتك ١٠ أضعاف. دلوقتي إنت جاهز تدخل المعركة وتقفل كل الأسئلة صح!</div>'+
    '</div>'+
    (bonus>0?'<div class="card" style="background:#E3B03F;text-align:center;font-weight:900;font-size:16px">🎁 مكافأة المراجعة: +'+bonus+' عملة ذهبية و+15 نقطة ترتيب!</div>':'')+
    (FC.mode==='curr'&&S.dhp>0?'<button class="btn" style="font-size:20px" onclick="startCurriculum(\''+FC.type+'\','+FC.idx+')">⚔️ ابدأ معركة الأسئلة الآن!</button>':'')+
    '<button class="btn t" onclick="FC.i=0;FC.flipped=false;renderFlashcard()">🔄 راجع البطاقات مرة تانية</button>'+
    '<button class="btn t" onclick="curriculum()">📚 العودة لتدريبات المنهج</button>'+
    '<button class="btn t" onclick="home()">🏠 الرئيسية</button>';
}
function startCurriculum(type,idx){
  if(S.dhp<=0){home();rmsg('⏳ قلوبك خلصت! قلب مجاني بعد '+hpCdTxt()+' — راجع بالبطاقات أو اشحن بكود هدية 🎁');return}
  var gData=(getStageCurr()||{})[S.grade]||{units:[],story:[]};
  var rawQs=type==='u'?gData.units[idx]:gData.story[idx];
  if(!rawQs||!rawQs.length)return;
  var qs=shuffle(rawQs.slice()).slice(0,10);
  var formattedQs = qs.map(function(q){
    return [q.q, q.ar||'', q.o, q.a, q.hint||'', type==='u'?'mc':'st', S.stage];
  });
  var n=formattedQs.length, mx=Math.ceil(n*0.7);
  G={lv:(type==='u'?idx+1:idx+1),tier:0,n:n,T:15,qs:formattedQs,i:0,h:S.dhp,mx:mx,mhp:mx,earned:0,combo:0,ok:0,bad:[],left:15,done:false,currType:type};show();
}

var MAP_W=0;
function map(w){app.classList.remove('fade-in');void app.offsetWidth;app.classList.add('fade-in');
  if(S.max===20&&S.stars&&S.stars[20]>0){S.max=21;save()}
  if(w)MAP_W=w;
  else if(!MAP_W)MAP_W=(S.max>20?2:1);
  var startLv=(MAP_W===2?21:1),endLv=(MAP_W===2?40:20);
  var g='';for(var i=startLv;i<=endLv;i++){var u=i<=S.max,b=i%5===0;
    g+='<button class="lv'+(b?' boss':'')+'" '+(u?'onclick="start('+i+')"':'disabled')+'><b>'+i+'</b><span>'+(b?(i>20?'زعيم أسطوري':'زعيم'):'جولة')+'</span><div>'+(u?stars(S.stars[i]||0,12):'<span>مقفولة</span>')+'</div></button>'}
  if(S.dhp<=0){home();rmsg('⏳ قلوبك خلصت! قلب مجاني بعد '+hpCdTxt()+' أو اشحن فوراً بكود هدية 🎁');return}
  var wTabs='<div class="row" style="gap:8px">'+
    '<button class="w-tab'+(MAP_W===1?' act':'')+'" onclick="map(1)">🗺️ العالم ١: البداية (1–20)</button>'+
    '<button class="w-tab'+(MAP_W===2?' act':'')+'" onclick="map(2)">⚡ العالم ٢: الأساطير (21–40) '+(S.max>20?'🔥':'🔒')+'</button>'+
  '</div>';
  var mapCertBtn=mapDone()?'<div class="card" style="background:linear-gradient(135deg,#FFE8B5,#E3B03F);text-align:center;font-weight:900">👑 مبروك! '+(mapDone40()?'ختمت الـ ٤٠ جولة كاملة وأراضي الأساطير!':'ختمت العالم الأول (٢٠ جولة) وفتحت العالم الثاني!')+' ('+totStarsCount()+' / 120 نجمة)<br><button class="btn" style="width:100%;margin-top:8px;font-size:15px;min-height:40px" onclick="certMap()">🎓 استلم شهادة ختم الخريطة وحمّلها</button></div>':'';
  app.innerHTML='<div class="hd" style="'+(MAP_W===2?'background:linear-gradient(135deg,#4A1C1C,#1E1035);border-color:#FFD700':'')+'"><h1>'+(MAP_W===2?'أراضي الأساطير (جولات 21–40) ⚡':'خريطة المغامرات (جولات 1–20) 🗺️')+'</h1><div>'+(MAP_W===2?'زعماء بدرع طاقة وسؤال الغضب الناري ومكافآت مضاعفة!':'اهزم وحش كل جولة علشان تفتح اللي بعدها')+'</div></div>'+
  '<div class="row"><div class="chip">'+coin()+'<span>'+S.coins+'</span></div><div class="sp"></div><div class="sm">النجوم: '+totStarsCount()+' / 120 ⭐</div></div>'+wTabs+mapCertBtn+'<div class="grid">'+g+'</div><div class="sp"></div><button class="btn t" onclick="home()">الرئيسية</button>';
}
function others(L,i,k){var a=[];shuffle(L.map(function(_,j){return j})).forEach(function(j){if(a.length<k&&j!==i&&L[j][0]!==L[i][0]&&L[j][1]!==L[i][1])a.push(j)});return a}
function misspell(w){
  var set=[],tries=0,i;
  while(set.length<3&&tries++<60){
    var r=Math.floor(Math.random()*4),x;
    if(r===0){i=1+Math.floor(Math.random()*(w.length-2));x=w.slice(0,i)+w[i+1]+w[i]+w.slice(i+2)}
    else if(r===1){i=1+Math.floor(Math.random()*(w.length-1));x=w.slice(0,i)+w.slice(i+1)}
    else if(r===2){i=1+Math.floor(Math.random()*(w.length-1));x=w.slice(0,i)+w[i]+w.slice(i)}
    else{var vs='aeiou',idx=[],c;for(i=0;i<w.length;i++)if(vs.indexOf(w[i])>=0)idx.push(i);if(!idx.length)continue;i=idx[Math.floor(Math.random()*idx.length)];do{c=vs[Math.floor(Math.random()*5)]}while(c===w[i]);x=w.slice(0,i)+c+w.slice(i+1)}
    if(x!==w&&set.indexOf(x)<0)set.push(x);
  }
  return set.length===3?set:null;
}
function mkWord(L,i,force){
  var en=L[i][0],ar=L[i][1],ok5=en.length>=5&&/^[a-z]+$/.test(en),canL=HASV&&!S.mute;
  if(force&&force.charAt(0)==='l'&&!canL)force='tr';
  var r=Math.random(),wantL=force?force.charAt(0)==='l':(canL&&Math.random()<0.4),o,t,q;
  if(wantL){
    var m2=ok5?misspell(en):null,v=force||(function(){var z=Math.random();return(z<0.45||(z>=0.75&&!m2))?'lm':(z<0.75?'lw':'lp')})();
    if(v==='lp'&&!m2)v='lm';
    if(v==='lm'){o=[ar].concat(others(L,i,3).map(function(j){return L[j][1]}));q=['Listen: '+en,'اسمع الكلمة واختار معناها']}
    else if(v==='lw'){o=[en].concat(others(L,i,3).map(function(j){return L[j][0]}));q=['Listen: '+en,'اسمع الكلمة واختار الكلمة اللي سمعتها']}
    else{o=[en].concat(m2);q=['Listen: '+en,'اسمع الكلمة واختار إملاءها الصح']}
    var c0=o[0];o=shuffle(o);return[q[0],q[1],o,o.indexOf(c0),en+' = '+ar,v,S.stage,en];
  }
  // --- نمط صح أو خطأ الجديد ---
  if(!force && r > 0.85){
     var isTrue = Math.random() < 0.5;
     var fakeIdx = others(L, i, 1)[0];
     var fakeAr = L[fakeIdx][1]; 
     var disp = isTrue ? ar : fakeAr;
     o = ['صح', 'خطأ'];
     return ['هل معنى كلمة (' + en + ') هو: ' + disp + '؟', '', o, isTrue ? 0 : 1, en + ' = ' + ar, 'tf', S.stage];
  }
  // -------------------------
  var ms=(force?force==='sp':(r>0.8&&ok5))?misspell(en):null;
  if(ms){o=[en].concat(ms);t='sp';q=['Choose the correct spelling:','اختار الإملاء الصح لكلمة: '+ar]}
  else if(force?force==='tr':r<0.55){o=[ar].concat(others(L,i,3).map(function(j){return L[j][1]}));t='tr';q=['What does "'+en+'" mean?','ايه معنى كلمة '+en+'؟']}
  else{o=[en].concat(others(L,i,3).map(function(j){return L[j][0]}));t='ar';q=['Choose the English word for: '+ar,'اختار الكلمة بالإنجليزي اللي معناها: '+ar]}
  var correct=o[0];o=shuffle(o);
  return[q[0],q[1],o,o.indexOf(correct),en+' = '+ar,t,S.stage];
}
function genQs(g){
  if(typeof WORDS==='undefined'||g<=0)return[];
  var rawL=getStageWords();if(!rawL||rawL.length<8)return[];
  var L=rawL;
  if(S.stage==='p'&&(S.grade===1||S.grade===2)){
    var maxWLen=(S.grade===1?5:6);
    var easyL=rawL.filter(function(w){return w[0]&&w[0].length<=maxWLen});
    if(easyL.length>=12)L=easyL;
  }
  S.wrec=S.wrec||[];var out=[],used=[],tries=0;
  while(out.length<g&&tries++<80){
    var i=Math.floor(Math.random()*L.length);
    if(S.wrec.indexOf(i)>=0||used.indexOf(i)>=0)continue;
    used.push(i);var wq=mkWord(L,i);wq[8]='w:'+i+':'+wq[5];out.push(wq);S.wrec.push(i);
  }
  var keep=Math.floor(L.length*0.6);if(S.wrec.length>keep)S.wrec=S.wrec.slice(-keep);
  return out;
}
function revTxt(q){return q[0].indexOf('____')>=0?q[0].replace('____',q[2][q[3]]):q[0]+' → '+q[2][q[3]]}
/* === بنك الأسئلة التأسيسي التدريجي للصفوف الأولى (أولى وتانية وتالتة ابتدائي) === */
var GRADE_FOUNDATION_Q={
  p1:[
    ['I ____ a boy.','أنا ولد.',['am','is','are','be'],0,'مع الضمير I نستخدم الفعل am.','g','p'],
    ['She ____ my mother.','هي أمي.',['is','am','are','were'],0,'مع She للمفرد نستخدم is.','g','p'],
    ['He ____ a cat.','هو عنده قطة.',['has','have','am','are'],0,'مع He و She و It نستخدم has بمعنى يملك.','g','p'],
    ['It is ____ apple.','إنها تفاحة.',['an','a','two','three'],0,'نضع an قبل الكلمة المفردة التي تبدأ بصوت متحرك (a).','g','p'],
    ['I can ____ a bird.','أنا أستطيع أن أرى طائراً.',['see','sees','seeing','saw'],0,'بعد can يأتي الفعل في المصدر (see).','g','p'],
    ['How old ____ you?','كم عمرك؟',['are','is','am','has'],0,'مع الضمير you نستخدم are.','g','p'],
    ['This ____ my book.','هذا كتابي.',['is','are','am','have'],0,'مع This للمفرد نستخدم is.','g','p'],
    ['What color is the sun? — It is ____.','ما لون الشمس؟ — إنها صفراء.',['yellow','blue','green','black'],0,'لون الشمس أصفر (yellow).','v','p'],
    ['One, two, ____, four.','واحد، اثنان، ثلاثة، أربعة.',['three','six','ten','nine'],0,'الرقم بعد two هو three (ثلاثة).','v','p'],
    ['A dog has ____ legs.','الكلب له أربع أرجل.',['four','two','one','six'],0,'الكلب له 4 أرجل (four).','v','p'],
    ['I see with my ____.','أنا أرى بعيني.',['eyes','ears','nose','hand'],0,'نرى بالعينين (eyes).','v','p'],
    ['The fish lives in the ____.','السمكة تعيش في الماء.',['water','tree','sky','bag'],0,'السمك يعيش في الماء (water).','v','p']
  ],
  p2:[
    ['They ____ my friends.','هم أصدقائي.',['are','is','am','has'],0,'مع الضمير They للجمع نستخدم are.','g','p'],
    ['There ____ one pen on the desk.','يوجد قلم واحد على المكتب.',['is','are','am','were'],0,'مع المفرد (one pen) نستخدم There is.','g','p'],
    ['There ____ five birds in the tree.','يوجد خمسة طيور على الشجرة.',['are','is','am','was'],0,'مع الجمع (five birds) نستخدم There are.','g','p'],
    ['____ you like bananas? — Yes, I do.','هل تحب الموز؟ — نعم.',['Do','Does','Is','Are'],0,'نسأل بـ Do مع الضمير you.','g','p'],
    ['He ____ football every day.','هو يلعب كرة القدم كل يوم.',['plays','play','playing','played'],0,'مع He في المضارع البسيط نضيف s للفعل.','g','p'],
    ['Look! She ____ swimming now.','انظر! هي تسبح الآن.',['is','are','am','do'],0,'مع She في المضارع المستمر نستخدم is + v-ing.','g','p'],
    ['A doctor works in a ____.','الطبيب يعمل في المستشفى.',['hospital','school','park','zoo'],0,'الطبيب يعمل في المستشفى (hospital).','v','p'],
    ['A teacher works in a ____.','المعلم يعمل في المدرسة.',['school','hospital','farm','bank'],0,'المعلم يعمل في المدرسة (school).','v','p'],
    ['The elephant is big, but the mouse is ____.','الفيل كبير، لكن الفأر صغير.',['small','tall','huge','fat'],0,'عكس big (كبير) هو small (صغير).','syn','p'],
    ['We go to school ____ the morning.','نحن نذهب للمدرسة في الصباح.',['in','on','at','under'],0,'نقول in the morning (في الصباح).','g','p']
  ],
  p3:[
    ['Yesterday, I ____ my grandmother.','أمس، أنا زرت جدتي.',['visited','visit','visits','visiting'],0,'مع yesterday (الماضي) نستخدم الفعل الماضي: visited.','g','p'],
    ['She ____ not go to school on Friday.','هي لا تذهب إلى المدرسة يوم الجمعة.',['does','do','is','are'],0,'في النفي مع She نستخدم does not + المصدر.','g','p'],
    ['A giraffe is ____ than a horse.','الزرافة أطول من الحصان.',['taller','tall','tallest','short'],0,'في المقارنة مع وجود than نضيف er للصفة: taller.','g','p'],
    ['How ____ books do you have?','كم عدد الكتب لديك؟',['many','much','old','tall'],0,'نسأل عن العدد بـ How many مع الاسم الجمع.','g','p'],
    ['Where ____ you go last summer?','أين ذهبت الصيف الماضي؟',['did','do','does','are'],0,'مع last summer (الماضي) نسأل بـ did.','g','p'],
    ['We buy bread at the ____.','نحن نشتري الخبز من المخبز.',['bakery','library','museum','cinema'],0,'المخبز هو bakery.','v','p']
  ]
};
function isQSuitableForGrade(q,st,gr){
  if(!q||q[6]!==st)return false;
  var txt=String(q[0]||'');
  if(st==='p'){
    if(gr===1)return txt.length<=44 && !/yesterday|ago|since|already|passive|would|should|could|while|although/i.test(txt);
    if(gr===2)return txt.length<=55 && !/since|already|passive|would|although|unless|used to/i.test(txt);
    if(gr===3)return txt.length<=68 && !/since|already|passive|although|unless/i.test(txt);
  }
  if(st==='m'){
    if(gr===1)return !/had been|by the time|reported|neither|second conditional|third conditional/i.test(txt);
  }
  return true;
}
function getGradeCurrQs(st,gr){
  var stgC=(st==='s'?SEC_CURR:(typeof CURRICULUM!=='undefined'?CURRICULUM[st]:null));
  if(!stgC)return [];
  var out=[];
  for(var g=1;g<=gr;g++){
    var cData=stgC[g];
    if(!cData)continue;
    var weight=(g===gr)?2:1;
    for(var w=0;w<weight;w++){
      (cData.units||[]).forEach(function(u){
        (u||[]).forEach(function(q){
          out.push([q.q,q.ar||'',q.o,q.a,q.hint||'','mc',st]);
        });
      });
      if(g===gr){
        (cData.story||[]).forEach(function(ch){
          (ch||[]).forEach(function(q){
            out.push([q.q,q.ar||'',q.o,q.a,q.hint||'','st',st]);
          });
        });
      }
    }
  }
  if(st==='p'){
    if(gr>=1)out=out.concat(GRADE_FOUNDATION_Q.p1,GRADE_FOUNDATION_Q.p1);
    if(gr>=2)out=out.concat(GRADE_FOUNDATION_Q.p2,GRADE_FOUNDATION_Q.p2);
    if(gr>=3)out=out.concat(GRADE_FOUNDATION_Q.p3);
  }
  return out;
}
function getStagePool(st,gr){
  st=st||S.stage||'m';
  gr=gr||S.grade||1;
  var filtered=Q.map(function(_,i){return i}).filter(function(i){return isQSuitableForGrade(Q[i],st,gr)});
  if(filtered.length<10)filtered=Q.map(function(_,i){return i}).filter(function(i){return Q[i][6]===st});
  return filtered;
}
function pickQs(n){
  var st=S.stage||'m',gr=S.grade||1;
  var currPool=getGradeCurrQs(st,gr);
  var nCurr=currPool.length?Math.min(currPool.length,Math.ceil(n*0.45)):0;
  var pickedCurr=shuffle(currPool).slice(0,nCurr);
  var rem=n-pickedCurr.length;
  var g=(typeof WORDS==='undefined'&&st!=='s')?0:Math.max(1,Math.round(rem*0.35)),m=Math.max(0,rem-g);
  var all=getStagePool(st,gr),out=shuffle(all.filter(function(i){return S.seen.indexOf(i)<0})).slice(0,m);
  if(out.length<m){S.seen=[];out=out.concat(shuffle(all.filter(function(i){return out.indexOf(i)<0})).slice(0,m-out.length))}
  S.seen=S.seen.concat(out);save();
  var ne=(evtOn()&&st!=='s')?(n>=8?2:1):0,nsb=(n>=5&&(st!=='p'||gr>=3)?1:0),gen=genQs(Math.max(0,g-ne-nsb));
  for(var ci=0;ci<ne;ci++)gen.push(mkClock());
  for(var si=0;si<nsb;si++){var sbq=mkSentQ();if(sbq)gen.push(sbq)}
  return shuffle(pickedCurr.concat(out.map(function(i){return Q[i]})).concat(gen));
}
function start(lv){
  var b=lv%5===0,t=Math.floor((lv-1)/5);
  var bossNs=[7,8,9,10,10,11,11,12],normNs=lv>30?8:(lv>20?7:(lv>10?6:5));
  var n=b?(bossNs[t]||10):normNs;
  var base=Math.max(7,14-Math.floor(lv/4));
  if(S.stage==='s')base+=2;
  var T=b?Math.max(7,base-2):base;
  var ratios=[.6,.7,.8,.85,.85,.85,.9,.9];
  var mx=Math.ceil(n*(ratios[t]||.85));
  var shld=b?(lv>=25?2:1):0;
  G={lv:lv,tier:t,n:n,T:T,qs:pickQs(n),i:0,h:S.dhp,mx:mx,mhp:mx,shld:shld,maxShld:shld,rage:false,earned:0,combo:0,ok:0,bad:[],left:T,done:false};
  show();
}
function hearts(){var s=Math.max(1,Math.min(3,G.h||3));return '<span class="chip" style="background:linear-gradient(135deg,#FFFDF5,#FCE8B2);border-color:#C9973F;color:#4A2F22;font-size:13px;padding:3px 10px" title="درع الإتقان: كلما قلت أخطاؤك زادت نجومك ومكافأتك!">درع الإتقان: '+stars(s,16)+'</span>'}
function show(){app.classList.remove('fade-in');void app.offsetWidth;app.classList.add('fade-in');
  var q=G.qs[G.i],isSB=(q[5]==='sb'),isBoss=(G.lv%5===0&&!G.rev&&!G.currType);
  if(isBoss&&G.mhp===1&&G.shld<=0&&!G.rage){G.rage=true;setTimeout(sfxRage,180)}
  G.left=G.T+(q[7]?3:(isSB?6:0));G.done=false;G.f50=false;G.usedHelpThisQ=false;DCH=0;
  var o='';
  if(isSB){
    G.ci=0;
    G.sbTarget=q[10]||q[2][0].split(' ');
    G.sbPool=shuffle(G.sbTarget.map(function(w,idx){return {w:w,id:idx}}));
    if(G.sbPool.map(function(x){return x.w}).join(' ')===G.sbTarget.join(' ')&&G.sbPool.length>1){var tmp=G.sbPool[0];G.sbPool[0]=G.sbPool[1];G.sbPool[1]=tmp}
    G.sbSel=[];
    o=sbPlayBoxHtml();
  }else{
    G.ord=shuffle(q[2].map(function(x,k){return k}));G.ci=G.ord.indexOf(q[3]);
    o=G.ord.map(function(x,k){return'<button class="opt"'+(/[\u0600-\u06FF]/.test(q[2][x])?' style="direction:rtl"':'')+' onclick="pick('+k+')">'+q[2][x]+'</button>'}).join('');
  }
  var bossBadge='';
  if(G.shld>0){
    bossBadge='<div style="text-align:center;margin-top:4px"><span class="boss-shld">🛡️ درع الزعيم الفعال ('+G.shld+'/'+G.maxShld+') — جاوب صح لكسر الدرع!</span></div>';
  }else if(G.rage){
    bossBadge='<div style="text-align:center;margin-top:4px"><span class="boss-rage">🔥 سؤال الغضب الأخير للزعيم! (مكافأة عملات مضاعفة ×2)</span></div>';
  }
  app.innerHTML='<div class="row"><div id="hr" class="row" style="gap:2px">'+hearts()+'</div><div class="sp"></div><button id="mb" class="pwb" style="flex:none;min-height:36px;padding:4px 10px" aria-label="الصوت" onclick="toggleSnd(1)">'+spk()+'</button><div class="chip">'+coin()+'<span id="cn">'+S.coins+'</span></div></div>'+
  '<div class="card" style="padding:8px;'+(G.rage?'border-color:#FF4500;background:linear-gradient(135deg,#FFF3E0,#FFCCBC)':(G.shld>0?'border-color:#74B9FF':''))+'"><div class="row"><span class="sm">'+(G.rev?'وحش الأخطاء':mName(G.lv)+(isBoss?' ⚠️ (زعيم قوي)':''))+'</span><div class="bar m"><i id="mh" style="width:'+(G.mhp/G.mx*100)+'%;background:'+(G.shld>0?'#2A5298':'#B23A3A')+'"></i></div></div>'+
  bossBadge+
  '<div id="mon" style="text-align:center;filter:hue-rotate('+((S.eq.ch==='ghost'||S.eq.ch==='robot')?hueOf():0)+'deg)"><div id="ms" style="display:inline-block;transform:scale(.85)">'+monster(G.lv,S.eq.ch)+'</div></div></div>'+
  '<div class="row"><span class="sm">'+(G.rev?'جولة تصحيح':'جولة '+G.lv+(isBoss?' (زعيم)':''))+' • سؤال '+(G.i+1)+' من '+G.n+'</span><div class="bar"><i id="bf"></i></div><div class="tm" id="tm">'+Math.ceil(G.left)+'</div></div>'+
  '<div class="row" id="pw">'+pwHtml()+'</div>'+'<div class="card"><div class="tag g">'+(TT[q[5]]||'اختار الإجابة الصح')+'</div>'+(isSB?'<div style="font-size:16px;font-weight:900;margin-top:8px;color:#7A3B3B">🧩 رتّب الكلمات لتكوين هذه الجملة بالإنجليزي:</div><div style="font-size:18px;font-weight:900;margin-top:4px;color:#2F5F5A">« '+esc(q[1])+' »</div>':(q[7]?lsBtn():(q[9]?clockSvg(q[9]):'')+'<div class="en">'+q[0]+'</div>')+(tr&&q[1]?'<div class="ar"><div class="sm">الترجمة</div>'+q[1]+'</div>':''))+'</div>'+o+'<div id="fb"></div>';
  if(q[7]&&!S.mute)setTimeout(speakQ,350);
  clearInterval(G.t);
  var totT=G.left;
  var drain = isBoss ? (G.rage?0.16:0.14) : 0.1; G.t=setInterval(function(){G.left-=drain;if(G.left<=0){pick(-1);return}$('#bf').style.width=Math.min(100,G.left/totT*100)+'%';$('#tm').textContent=Math.ceil(G.left);$('#ms').style.transform='scale('+(0.85+Math.max(0,1-G.left/totT)*0.4)+')'},100);
}
function anim(c){var m=$('#mon');m.className='';void m.offsetWidth;m.className=c}
function pick(k){
  if(G.done)return;G.done=true;clearInterval(G.t);
  var q=G.qs[G.i],good=k===G.ci,msg;
  if(good){
    var gain=5+Math.floor(G.left/3)+G.tier*2,dmg=1,cm=(G.rev||G.rage)?2:1,helped=!!G.usedHelpThisQ;
    G.combo++;G.ok++;
    var isCombo=(G.combo%3===0);
    if(S.role==='thief'){var stB=Math.max(2,Math.round(gain*0.3));gain+=stB}
    if(isCombo){gain+=(S.role==='thief'?15:10);dmg=2}
    /* v8: سؤال بمساعدة (حذف إجابتين / +5ث / المرافق) = نصف العملات ونقاط الترتيب */
    if(helped)gain=Math.ceil(gain*0.5);
    statSolved(helped);if(G.rev)S.statsRevFixed=(S.statsRevFixed||0)+1;
    if(q[5]==='sb'){S.sbOk=(S.sbOk||0)+1;if(!S.mute)speakAfterCheer(q[2][0])}
    else if((q[5]==='lm'||q[5]==='lw'||q[5]==='lp')&&q[7]&&!S.mute){speakAfterCheer(q[7])}
    misDel(q);tsAdd(q,1);mTick('a');if(G.rev)mTick('rv');if(q[5].charAt(0)==='l')mTick('ls');
    msg='إجابة صح! +'+(gain*cm)+' عملة'+(helped?' (نصف الدرجة لاستخدام مساعدة 💡)':'')+(G.rage?' (مكافأة سؤال الغضب ×2 🔥)':'')+(S.role==='thief'?' (مهارة السارق 🦹‍♂️)':'')+(G.rev?' (مراجعة ×2)':'');
    if(isCombo){msg+=' • كومبو! ضربة مضاعفة';mTick('k')}
    if((S.role==='doctor'||S.role==='nurse')&&G.ok===4&&!G.medUsed&&G.h<3){G.medUsed=1;G.h++;if(!G.rev&&S.dhp<3)S.dhp++;msg+=' • '+(S.role==='doctor'?'👨‍⚕️ إسعاف الطبيب':'👩‍⚕️ عناية الممرضة')+' رجّعت لك قلب ❤️!'}
    if(G.shld>0){
      var shDmg=Math.min(G.shld,dmg);
      G.shld-=shDmg;
      var remDmg=dmg-shDmg;
      if(G.shld<=0){
        msg+=' • 🛡️ حطّمت درع الزعيم بالكامل!';
        setTimeout(sfxShieldBreak,120);
        if(remDmg>0)G.mhp=Math.max(0,G.mhp-remDmg);
      }else{
        msg+=' • 🛡️ أصبت درع الزعيم (متبقي '+G.shld+')!';
      }
    }else{
      G.mhp=Math.max(0,G.mhp-dmg);
    }
    S.coins+=gain*cm;G.earned+=gain*cm;var cr=creditPts(gain*cm);if(cr!==gain*cm)msg+=' • +'+cr+' نقطة ترتيب';if(DCH){msg+=' • 🎁 الصندوق الذهبي اليومي! +'+(DCHEST*DCH)+' عملة و+'+(DCHEST_PTS*DCH)+' نقطة ترتيب';DCH=0;setTimeout(sfxChest,350)}var mm=mCheck();if(mm)msg+=' • '+mm;if(q[5]==='ck'){var em=evTick();if(em)msg+=' • '+em}roomAdd(gain);anim('hit');sfxOk(G.combo%3===0);if(G.mhp<=0){changeBossExpression('win')}else{changeBossExpression('hit');bossExprTimer=setTimeout(function(){changeBossExpression('normal')},1200)}
  }else{
    S.dhp=3;S.hpWaitUntil=0;
    if((S.role==='police'||S.role==='general')&&!G.polShield&&G.lv%5===0){G.polShield=1;G.combo=0;G.bad.push(q);misAdd(q);tsAdd(q,0);msg='👮‍♂️ درع القائد صدّ أول هجمة للزعيم وحمى نجوم إتقانك!';anim('atk');sfxBad();changeBossExpression('angry')}
    else if((S.role==='doctor'||S.role==='nurse')&&!G.medShield){G.medShield=1;G.combo=0;G.bad.push(q);misAdd(q);tsAdd(q,0);msg=(S.role==='doctor'?'👨‍⚕️ مهارة الطبيب':'👩‍⚕️ مهارة الممرضة')+' حمت نجوم إتقانك من أول خطأ في الجولة!';anim('atk');sfxBad();changeBossExpression('angry')}
    else{
      G.wrong=(G.wrong||0)+1;
      /* يبقى للطالب دائماً نجمة إتقان واحدة على الأقل (G.h >= 1) ولا يُطرد من الجولة أبداً */
      G.h=Math.max(1,3-Math.floor(G.wrong/2));
      if(G.h<3&&S.inv.sc>0&&!G.sc){S.inv.sc--;G.sc=1;G.h=Math.min(3,G.h+1);msg='🛡️ درع الفرصة التانية استعاد لك نجمة إتقان!'}
      else msg=(k<0?'الوقت خلص! ':'إجابة غير صحيحة! ')+'اقرأ الشرح بالأسفل وكمل الجولة للنهاية لتتعلم وتفوز 💪';
      G.combo=0;G.bad.push(q);misAdd(q);tsAdd(q,0);anim('atk');sfxBad();changeBossExpression('angry');
    }
  }
  $('#cn').textContent=S.coins;$('#hr').innerHTML=hearts();updPw();$('#mh').style.width=(G.mhp/G.mx*100)+'%';save();
  document.querySelectorAll('.opt').forEach(function(b,j){b.disabled=true;if(j===G.ci)b.classList.add('ok');else if(j===k)b.classList.add('bad')});
  var win=G.mhp<=0,last=win||G.i>=G.n-1;
  if(win){msg+=' • الزعيم اتهزم!';setTimeout(sfxWin,1650)}
  $('#fb').innerHTML='<div class="card row" style="align-items:flex-start">'+misterImg(good?'c':'h',46)+'<div class="sp"><div style="font-weight:900">'+msg+'</div><div class="sm">'+(good?cheer()+' • '+q[4]:'افتكر: '+q[4])+'</div></div></div>'+(win?'<div class="sm" style="text-align:center;margin-top:12px;font-weight:900;font-size:14px">⚡ الوحش بينهار...</div>':'<button class="btn t" style="width:100%;margin-top:12px" onclick="'+(last?'endRound()':'next()')+'">'+(last?'شوف النتيجة':'التالي')+'</button>');
  /* v8: مشهد سحق الوحش (≈2.5 ثانية) ثم شاشة النتيجة تلقائياً */
  if(win){var g0=G;bossDefeatFx(function(){if(G===g0&&!g0.endDone&&document.getElementById('mon'))endRound()})}
}
function next(){G.i++;show()}
function share(){var t='أنا جبت '+wkPts()+' نقطة الأسبوع ده في تحدّي الأصحاب! تقدر تكسرني؟ '+location.href.split('?')[0];window.open('https://wa.me/?text='+encodeURIComponent(t),'_blank')}
var CUR_CERT=null;
var ARABIC_ORD=['الأول','الثاني','الثالث','الرابع','الخامس','السادس','السابع','الثامن','التاسع','العاشر','الحادي عشر','الثاني عشر','الثالث عشر','الرابع عشر','الخامس عشر','السادس عشر','السابع عشر','الثامن عشر','التاسع عشر','العشرون'];
function rankArName(rk){
  rk=Math.max(1,Number(rk)||1);
  return ARABIC_ORD[rk-1]?('المركز '+ARABIC_ORD[rk-1]+' (#'+rk+')'):('المركز #'+rk);
}
function clsRankTitle(rk){
  rk=Math.max(1,Number(rk)||1);
  if(rk===1)return '👑 بطل الصدارة الذهبي';
  if(rk===2)return '🥈 وصيف الأبطال المتألق';
  if(rk===3)return '🥉 فارس المركز الثالث';
  if(rk<=5)return '⚡ نخبة أبطال الحصة';
  if(rk<=10)return '🌟 نجم التحدي المتفوق';
  return '🦁 بطل الحصة المشارك';
}
function openClsCert(gid,rk,stName,pts,ok,ans,lastPts,sesDate){
  var g=(S.cgrps||[]).filter(function(x){return x.id===gid})[0]|| (CLS_GAME&&CLS_GAME.grp) || {};
  certScr({
    mode:'cls',
    gid:gid||g.id||'',
    grpName:g.name||'أبطال السنتر',
    grpCode:g.code||'',
    rk:rk||1,
    totalSt:(g.students&&g.students.length)||0,
    pts:pts||0,
    ok:ok||0,
    ans:ans||0,
    lastPts:lastPts||0,
    date:sesDate||g.lastDate||dTxt(cDay()),
    name:stName||S.nick||'بطل السنتر',
    st:g.stage||S.stage||'m',
    gr:g.grade||S.grade||1
  });
}
function certMap(){certScr({mode:'map',stars:totStarsCount(),pts:wkPts(),name:S.nick})}
function certScr(custom){
  app.classList.remove('fade-in');void app.offsetWidth;app.classList.add('fade-in');
  var c=custom||S.cert||(mapDone()?{mode:'map',stars:totStarsCount(),pts:wkPts(),name:S.nick||'بطل التحدي',st:S.stage,gr:S.grade}:{rk:1,pts:wkPts(),wk:wkKey(),name:S.nick||'بطل التحدي',st:S.stage,gr:S.grade});
  CUR_CERT=c;
  var isMap=(c.mode==='map'),isCls=(c.mode==='cls');
  var hdTitle=isCls?'شهادة وسام بطولة السنتر 🏫👑':(isMap?'شهادة ختم الخريطة 👑':'شهادة تقدير الأبطال 🎓');
  var hdSub=isCls?(esc(c.grpName)+' • '+rankArName(c.rk)+' • '+clsRankTitle(c.rk)):(isMap?'اجتياز جولات الخريطة بنجاح في تحدّي الأصحاب':rankArName(c.rk)+' في تحدّي الأصحاب');
  var backFn=isCls?'board(\'cls\')':(isMap?'map()':'board()');
  var backLbl=isCls?'🏫 العودة للوحة شرف السنتر':(isMap?'🗺️ العودة للخريطة':'🏆 العودة للترتيب');
  app.innerHTML='<div class="hd" style="'+(isCls?'background:linear-gradient(135deg,#0F2042,#1E3C72);border-color:#FFD700':'')+'"><h1>'+hdTitle+'</h1><div>'+hdSub+'</div></div>'+
    '<div class="card" style="text-align:center;padding:10px">'+
      '<div class="sm" style="margin-bottom:6px">✨ تقدر تعدّل اسمك الثلاثي كما تحب أن يظهر في الشهادة قبل التحميل:</div>'+
      '<input id="certNameInp" class="inp" maxlength="26" value="'+esc(c.name||S.nick||'')+'" placeholder="اكتب اسمك الثلاثي أو لقبك" oninput="CUR_CERT.name=this.value;drawCertCanvas()" style="margin-bottom:10px;font-size:17px">'+
      '<canvas id="certCv" width="1200" height="850" style="width:100%;height:auto;border-radius:14px;border:3px solid #FFD700;box-shadow:0 8px 24px rgba(0,0,0,0.45);background:#0B172E"></canvas>'+
    '</div>'+
    '<button class="btn" style="font-size:18px;background:linear-gradient(135deg,#C9973F,#8A5A1E);border-color:#FFD700;display:flex;align-items:center;justify-content:center;gap:8px" onclick="certDownload()">📥 تحميل الشهادة بجودة عالية (PNG)</button>'+
    '<button class="btn t" style="font-size:17px;background:#1E7E48;box-shadow:0 5px 0 #114B2A;display:flex;align-items:center;justify-content:center;gap:8px" onclick="certShareWA()">📲 مشاركة الشهادة على واتساب</button>'+
    '<button class="btn t" onclick="'+backFn+'">'+backLbl+'</button>'+
    '<button class="btn t" onclick="home()">🏠 الرئيسية</button>';
  setTimeout(drawCertCanvas, 50);
  if(document.fonts&&document.fonts.ready){document.fonts.ready.then(function(){setTimeout(drawCertCanvas, 150)})}
}

/* رسم نجمة خماسية ذهبية للزخرفة في الشهادة */
function drawStarShape(ctx,cx,cy,spikes,outerR,innerR,fillCol,strokeCol){
  var rot=Math.PI/2*3,x=cx,y=cy,step=Math.PI/spikes;
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(cx,cy-outerR);
  for(var i=0;i<spikes;i++){
    x=cx+Math.cos(rot)*outerR;y=cy+Math.sin(rot)*outerR;ctx.lineTo(x,y);rot+=step;
    x=cx+Math.cos(rot)*innerR;y=cy+Math.sin(rot)*innerR;ctx.lineTo(x,y);rot+=step;
  }
  ctx.lineTo(cx,cy-outerR);
  ctx.closePath();
  if(fillCol){ctx.fillStyle=fillCol;ctx.fill()}
  if(strokeCol){ctx.strokeStyle=strokeCol;ctx.lineWidth=2;ctx.stroke()}
  ctx.restore();
}

/* تصميم خاص وفخم ومختلف كلياً لشهادة «بطولة حصة السنتر» (Royal Midnight Navy & Gold Championship Design) */
function drawCenterCertCanvas(cv,c){
  var ctx=cv.getContext('2d');
  var W=cv.width,H=cv.height;
  ctx.direction='rtl';

  /* ١. الخلفية الملكية الداكنة (Royal Midnight Blue & Deep Emerald Radial) */
  var bg=ctx.createRadialGradient(W/2,H*0.38,60,W/2,H/2,W*0.75);
  bg.addColorStop(0,'#1B3564');
  bg.addColorStop(0.55,'#0F2143');
  bg.addColorStop(1,'#081226');
  ctx.fillStyle=bg;
  ctx.fillRect(0,0,W,H);

  /* ٢. أشعة خلفية ذهبية ناعمة حول المنتصف */
  ctx.save();
  ctx.translate(W/2,H*0.42);
  for(var r=0;r<24;r++){
    ctx.rotate(Math.PI/12);
    ctx.fillStyle='rgba(255,215,0,0.025)';
    ctx.beginPath();
    ctx.moveTo(0,0);
    ctx.lineTo(-28,-W);
    ctx.lineTo(28,-W);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();

  /* ٣. الإطارات الذهبية الملكية المتعددة */
  var goldGrad=ctx.createLinearGradient(0,0,W,H);
  goldGrad.addColorStop(0,'#FFE484');
  goldGrad.addColorStop(0.3,'#C9973F');
  goldGrad.addColorStop(0.5,'#FFF3B0');
  goldGrad.addColorStop(0.7,'#B8860B');
  goldGrad.addColorStop(1,'#FFD700');

  ctx.strokeStyle=goldGrad;
  ctx.lineWidth=14;
  ctx.strokeRect(24,24,W-48,H-48);

  ctx.strokeStyle='rgba(255,233,184,0.35)';
  ctx.lineWidth=2;
  ctx.strokeRect(38,38,W-76,H-76);

  ctx.strokeStyle=goldGrad;
  ctx.lineWidth=4;
  ctx.strokeRect(48,48,W-96,H-96);

  /* ٤. زخارف الأركان الهندسية الذهبية */
  var corners=[[48,48,1,1],[W-48,48,-1,1],[48,H-48,1,-1],[W-48,H-48,-1,-1]];
  corners.forEach(function(p){
    ctx.save();
    ctx.translate(p[0],p[1]);
    ctx.scale(p[2],p[3]);
    ctx.fillStyle=goldGrad;
    ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(75,0);ctx.lineTo(0,75);ctx.closePath();ctx.fill();
    ctx.fillStyle='#0F2143';
    ctx.beginPath();ctx.moveTo(10,10);ctx.lineTo(48,10);ctx.lineTo(10,48);ctx.closePath();ctx.fill();
    drawStarShape(ctx,24,24,5,10,4.5,'#FFD700');
    ctx.restore();
  });

  /* ٥. نجوم ذهبية لامعة موزعة بأناقة */
  [[140,115,12],[W-140,115,12],[110,390,9],[W-110,390,9],[170,290,7],[W-170,290,7]].forEach(function(st){
    drawStarShape(ctx,st[0],st[1],5,st[2],st[2]*0.45,'#FFD700');
  });

  /* ٦. الترويسة العلوية الفخمة */
  ctx.fillStyle=goldGrad;
  ctx.beginPath();
  ctx.roundRect ? ctx.roundRect(W/2-380, 62, 760, 78, 39) : ctx.rect(W/2-380, 62, 760, 78);
  ctx.fill();

  ctx.fillStyle='#0A162E';
  ctx.beginPath();
  ctx.roundRect ? ctx.roundRect(W/2-372, 68, 744, 66, 33) : ctx.rect(W/2-372, 68, 744, 66);
  ctx.fill();

  ctx.textAlign='center';
  ctx.fillStyle='#FFD700';
  ctx.font='900 34px "Lemonada", "Cairo", sans-serif';
  ctx.fillText('🏆 وسام وشهادة أبطال حصة السنتر 🏆', W/2, 114);

  /* الشريط الفرعي لاسم المنصة والمجموعة */
  var stgTxt = stgFullLbl(c.st||S.stage);
  var grdTxt = gName(c.gr||S.grade, c.st||S.stage);
  ctx.fillStyle='#CFE3D4';
  ctx.font='700 22px "Cairo", sans-serif';
  ctx.fillText('أكاديمية Grammora & EngliFocus • مجموعة: '+(c.grpName||'أبطال السنتر')+' ('+stgTxt+(grdTxt?' - الصف '+grdTxt:'')+')', W/2, 175);

  /* ٧. شارة المركز واللقب التشجيعي لكل طالب شارك */
  var rk=Math.max(1,Number(c.rk)||1);
  var rkBadgeBg = rk===1 ? ['#FFD700','#9A6F0A','#0A162E']
                : (rk===2 ? ['#E2E8F0','#64748B','#0F172A']
                : (rk===3 ? ['#F6AD55','#9C4221','#FFF']
                : ['#1E7E48','#114B2A','#FFE9B8']));
  var rkTxt = rankArName(rk) + '  •  ' + clsRankTitle(rk);

  ctx.fillStyle=rkBadgeBg[1];
  ctx.beginPath();
  ctx.roundRect ? ctx.roundRect(W/2-340, 196, 680, 58, 29) : ctx.rect(W/2-340, 196, 680, 58);
  ctx.fill();
  ctx.strokeStyle='#FFD700';
  ctx.lineWidth=3;
  ctx.stroke();

  ctx.fillStyle='#FFFFFF';
  ctx.font='900 26px "Cairo", sans-serif';
  ctx.fillText(rkTxt, W/2, 234);

  /* ٨. سطر التكريم من مستر عبدالرحمن */
  ctx.fillStyle='#FFE9B8';
  ctx.font='900 26px "Cairo", sans-serif';
  ctx.fillText('يتشرف مستر / عبدالرحمن حسنين بمنح هذا الوسام الشرفي للبطل(ة):', W/2, 298);

  /* ٩. اللوحة الذهبية المضيئة لاسم الطالب */
  var nameBoxGrad=ctx.createLinearGradient(W/2-410,318,W/2+410,418);
  nameBoxGrad.addColorStop(0,'#FFFDF7');
  nameBoxGrad.addColorStop(0.5,'#FFF5D6');
  nameBoxGrad.addColorStop(1,'#FCE8B2');
  ctx.fillStyle=nameBoxGrad;
  ctx.beginPath();
  ctx.roundRect ? ctx.roundRect(W/2-410, 318, 820, 96, 22) : ctx.rect(W/2-410, 318, 820, 96);
  ctx.fill();
  ctx.strokeStyle='#FFD700';
  ctx.lineWidth=4.5;
  ctx.stroke();

  var stName=(c.name||S.nick||'بطل السنتر').trim();
  ctx.fillStyle='#7A1C1C';
  ctx.font='900 50px "Cairo", sans-serif';
  ctx.fillText(stName, W/2, 383);

  /* ١٠. نص الإشادة بمشاركة الطالب في الحصة */
  ctx.fillStyle='#FFFFFF';
  ctx.font='700 24px "Cairo", sans-serif';
  ctx.fillText('تقديراً لحضوره المتميز، شجاعته التفاعلية، ومشاركته الفعالة في منافسات بطولة الحصة المباشرة', W/2, 456);

  /* ١١. بطاقات الإحصائيات الأربع داخل الشهادة (المركز / إجمالي النقاط / الإجابات الصحيحة / تاريخ الحصة) */
  var boxes=[
    {lbl:'الترتيب في البطولة',val:'#'+rk+(c.totalSt?' من '+c.totalSt:''),col:'#FFD700'},
    {lbl:'إجمالي نقاط البطل',val:(c.pts||0)+' نقطة ⭐',col:'#6EE7A8'},
    {lbl:'التفاعل والإجابات',val:(c.ok||0)+' صح ✅'+(c.lastPts?' (اليوم +'+c.lastPts+')':''),col:'#74B9FF'},
    {lbl:'تاريخ الحصة',val:String(c.date||dTxt(cDay())),col:'#FFE9B8'}
  ];
  var bw=245,bh=92,gap=18;
  var totalW=boxes.length*bw+(boxes.length-1)*gap;
  var startX=(W-totalW)/2;
  boxes.forEach(function(b,idx){
    var bx=startX+idx*(bw+gap),by=482;
    ctx.fillStyle='rgba(255,255,255,0.08)';
    ctx.beginPath();
    ctx.roundRect ? ctx.roundRect(bx,by,bw,bh,16) : ctx.rect(bx,by,bw,bh);
    ctx.fill();
    ctx.strokeStyle='rgba(255,215,0,0.55)';
    ctx.lineWidth=2;
    ctx.stroke();

    ctx.fillStyle='#CBD5E1';
    ctx.font='700 18px "Cairo", sans-serif';
    ctx.fillText(b.lbl, bx+bw/2, by+32);

    ctx.fillStyle=b.col;
    ctx.font='900 24px "Cairo", sans-serif';
    ctx.fillText(b.val, bx+bw/2, by+70);
  });

  /* رسالة تحفيزية من المستر */
  ctx.fillStyle='#FFD700';
  ctx.font='700 21px "Cairo", sans-serif';
  ctx.fillText('« فخور بمشاركتك واجتهادك في الحصة يا بطل.. كل خطوة بتقربك للقمة! »', W/2, 616);

  /* خط فاصل ذهبي */
  ctx.strokeStyle='rgba(255,215,0,0.35)';
  ctx.lineWidth=2;
  ctx.beginPath();ctx.moveTo(110, 640);ctx.lineTo(W-110, 640);ctx.stroke();

  /* ١٢. التوقيع الرسمي لمستر عبدالرحمن على اليمين */
  ctx.textAlign='right';
  ctx.fillStyle='#94A3B8';
  ctx.font='900 22px "Cairo", sans-serif';
  ctx.fillText('إشراف وتكريم:', W-105, 686);
  ctx.fillStyle='#FFD700';
  ctx.font='900 34px "Lemonada", "Cairo", sans-serif';
  ctx.fillText('مستر عبدالرحمن حسنين', W-105, 735);
  ctx.fillStyle='#E2E8F0';
  ctx.font='700 20px "Cairo", sans-serif';
  ctx.fillText('معلم اللغة الإنجليزية • مؤسس منصة Grammora & EngliFocus', W-105, 772);

  /* ١٣. وسام بطولة السنتر الذهبي على اليسار */
  var sx=195, sy=725;
  ctx.save();
  /* شريطا الوسام السفليان */
  ctx.fillStyle='#B23A3A';
  ctx.beginPath();ctx.moveTo(sx-28,sy+35);ctx.lineTo(sx-48,sy+92);ctx.lineTo(sx-22,sy+78);ctx.lineTo(sx-6,sy+94);ctx.closePath();ctx.fill();
  ctx.beginPath();ctx.moveTo(sx+28,sy+35);ctx.lineTo(sx+48,sy+92);ctx.lineTo(sx+22,sy+78);ctx.lineTo(sx+6,sy+94);ctx.closePath();ctx.fill();

  ctx.fillStyle=goldGrad;
  ctx.beginPath();ctx.arc(sx, sy, 60, 0, Math.PI*2);ctx.fill();
  ctx.strokeStyle='#0F2143';ctx.lineWidth=4;
  ctx.beginPath();ctx.arc(sx, sy, 51, 0, Math.PI*2);ctx.stroke();
  ctx.textAlign='center';
  ctx.fillStyle='#0F2143';
  ctx.font='900 20px "Cairo", sans-serif';
  ctx.fillText('وسام أبطال', sx, sy-8);
  ctx.font='900 22px "Cairo", sans-serif';
  ctx.fillText('السنتر 🏆', sx, sy+20);
  if(c.grpCode){
    ctx.font='900 13px Arial, sans-serif';
    ctx.fillText(c.grpCode, sx, sy+40);
  }
  ctx.restore();

  /* ١٤. صورة مستر عبدالرحمن في إطار ذهبي مزدوج */
  var mrImg = new Image();
  mrImg.onload = function(){
    ctx.save();
    ctx.beginPath();
    ctx.arc(365, 725, 54, 0, Math.PI*2);
    ctx.closePath();
    ctx.clip();
    ctx.fillStyle='#1E3C72';
    ctx.fillRect(311, 671, 108, 108);
    ctx.drawImage(mrImg, 311, 671, 108, 108);
    ctx.restore();
    ctx.strokeStyle='#FFD700';
    ctx.lineWidth=4;
    ctx.beginPath();
    ctx.arc(365, 725, 54, 0, Math.PI*2);
    ctx.stroke();
  };
  mrImg.src = 'mister-cheer.png';
}

function drawCertCanvas(){
  var cv=document.getElementById('certCv');if(!cv||!CUR_CERT)return;
  var c=CUR_CERT;
  if(c.mode==='cls'){
    cv.width=1200;cv.height=850;
    drawCenterCertCanvas(cv,c);
    return;
  }
  cv.width=1080;cv.height=760;
  var ctx=cv.getContext('2d'),isMap=c.mode==='map';
  var W=cv.width,H=cv.height;
  ctx.direction='rtl';
  // Background gradient
  var bg=ctx.createLinearGradient(0,0,W,H);
  bg.addColorStop(0,'#FFFDF7');
  bg.addColorStop(0.5,isMap?'#EAF3FA':'#FBE7B5');
  bg.addColorStop(1,isMap?'#D6E8F5':'#F5D78E');
  ctx.fillStyle=bg;
  ctx.fillRect(0,0,W,H);

  // Decorative corners & borders
  ctx.strokeStyle=isMap?'#7A3B3B':'#2F5F5A';
  ctx.lineWidth=16;
  ctx.strokeRect(24,24,W-48,H-48);

  ctx.strokeStyle='#C9973F';
  ctx.lineWidth=5;
  ctx.strokeRect(42,42,W-84,H-84);

  // Corner ornaments
  var corners=[[42,42,1,1],[W-42,42,-1,1],[42,H-42,1,-1],[W-42,H-42,-1,-1]];
  corners.forEach(function(p){
    ctx.save();
    ctx.translate(p[0],p[1]);
    ctx.scale(p[2],p[3]);
    ctx.fillStyle=isMap?'#7A3B3B':'#2F5F5A';
    ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(55,0);ctx.lineTo(0,55);ctx.closePath();ctx.fill();
    ctx.fillStyle='#C9973F';
    ctx.beginPath();ctx.arc(24,24,8,0,Math.PI*2);ctx.fill();
    ctx.restore();
  });

  // Top Header Banner
  ctx.fillStyle=isMap?'#7A3B3B':'#2F5F5A';
  ctx.beginPath();
  ctx.roundRect ? ctx.roundRect(W/2-330, 62, 660, 74, 20) : ctx.rect(W/2-330, 62, 660, 74);
  ctx.fill();
  ctx.strokeStyle='#C9973F';
  ctx.lineWidth=4;
  ctx.stroke();

  ctx.textAlign='center';
  ctx.fillStyle='#FFE9B8';
  ctx.font='900 36px "Lemonada", "Cairo", sans-serif';
  ctx.fillText(isMap?'شهادة ختم خريطة الأبطال':'شهادة تقدير وتفوق', W/2, 112);

  // Subtitle
  ctx.fillStyle='#6B4A3A';
  ctx.font='700 24px "Cairo", sans-serif';
  ctx.fillText('منصة Grammora التعليمية • لعبة تحدّي الأصحاب في اللغة الإنجليزية', W/2, 178);

  // Rank or Map Medal Badge
  var rk=c.rk||1;
  var medalColors=[['#FFD700','#B8860B','المركز الأول 🥇'],['#E0E6ED','#7A8B99','المركز الثاني 🥈'],['#E6A15C','#8C4A27','المركز الثالث 🥉']][rk-1]||['#2F6B4A','#1B432C',rankArName(rk)+' 🌟'];
  var badgeText = isMap ? (mapDone40()?'إمبراطور الأساطير — ختم ٤٠ جولة كاملة 👑⚡':'قاهر الزعماء — اجتياز ٢٠ جولة كاملة 👑') : ('بطل الأسبوع — ' + medalColors[2]);
  ctx.fillStyle=isMap?'#2F5F5A':medalColors[1];
  ctx.beginPath();
  ctx.roundRect ? ctx.roundRect(W/2-250, 200, 500, 56, 28) : ctx.rect(W/2-250, 200, 500, 56);
  ctx.fill();
  ctx.fillStyle='#FFF';
  ctx.font='900 28px "Cairo", sans-serif';
  ctx.fillText(badgeText, W/2, 238);

  // Presenter Line (Mr. Abdelrahman's name)
  ctx.fillStyle='#2F5F5A';
  ctx.font='900 28px "Cairo", sans-serif';
  ctx.fillText('يتشرف مستر / عبدالرحمن حسنين بتكريم الطالب(ة) المتفوق(ة):', W/2, 305);

  // Student Name Box
  ctx.fillStyle='rgba(255, 255, 255, 0.82)';
  ctx.beginPath();
  ctx.roundRect ? ctx.roundRect(W/2-360, 326, 720, 88, 18) : ctx.rect(W/2-360, 326, 720, 88);
  ctx.fill();
  ctx.strokeStyle='#C9973F';
  ctx.lineWidth=3;
  ctx.stroke();

  var stName=(c.name||S.nick||'بطل التحدي').trim();
  ctx.fillStyle='#7A3B3B';
  ctx.font='900 48px "Cairo", sans-serif';
  ctx.fillText(stName, W/2, 386);

  // Stage & Score info
  var stgTxt = stgFullLbl(c.st||S.stage);
  var grdTxt = gName(c.gr||S.grade, c.st||S.stage);
  ctx.fillStyle='#4A2F22';
  ctx.font='700 25px "Cairo", sans-serif';
  if(isMap){
    ctx.fillText('وذلك لختم جميع جولات الخريطة بنجاح وهزيمة كل الزعماء (' + stgTxt + (grdTxt?' - الصف '+grdTxt:'') + ')', W/2, 462);
    ctx.fillStyle='#2F6B4A';
    ctx.font='900 28px "Cairo", sans-serif';
    var stCnt = c.stars || totStarsCount();
    ctx.fillText('بإجمالي نجوم: ' + stCnt + ' من ' + (mapDone40()?120:60) + ' نجمة ⭐ • والوصول للجولة ' + (mapDone40()?40:20) + ' بنجاح!', W/2, 506);
  }else{
    ctx.fillText('وذلك لحصوله على ' + medalColors[2] + ' في منافسات اللغة الإنجليزية (' + stgTxt + (grdTxt?' - الصف '+grdTxt:'') + ')', W/2, 462);
    ctx.fillStyle='#2F6B4A';
    ctx.font='900 28px "Cairo", sans-serif';
    ctx.fillText('بإجمالي رصيد نقاط: ' + (c.pts||0) + ' نقطة • (' + wkRange(c.wk!=null?c.wk:wkKey()) + ')', W/2, 506);
  }

  ctx.fillStyle='#6B4A3A';
  ctx.font='700 22px "Cairo", sans-serif';
  ctx.fillText('مع أطيب التمنيات بدوام التفوق والنجاح والتميز الدراسي!', W/2, 548);

  // Divider line
  ctx.strokeStyle='rgba(138, 106, 74, 0.4)';
  ctx.lineWidth=2;
  ctx.beginPath();ctx.moveTo(120, 575);ctx.lineTo(W-120, 575);ctx.stroke();

  // Footer Right: Teacher Signature
  ctx.textAlign='right';
  ctx.fillStyle='#2F5F5A';
  ctx.font='900 24px "Cairo", sans-serif';
  ctx.fillText('إشراف وتقديم:', W-95, 625);
  ctx.fillStyle='#7A3B3B';
  ctx.font='900 32px "Lemonada", "Cairo", sans-serif';
  ctx.fillText('مستر عبدالرحمن حسنين', W-95, 672);
  ctx.fillStyle='#6B4A3A';
  ctx.font='700 20px "Cairo", sans-serif';
  ctx.fillText('معلم اللغة الإنجليزية • Grammora & EngliFocus', W-95, 705);

  // Footer Left: Golden Seal
  var sx=200, sy=650;
  ctx.save();
  ctx.fillStyle='#C9973F';
  ctx.beginPath();ctx.arc(sx, sy, 54, 0, Math.PI*2);ctx.fill();
  ctx.strokeStyle='#FFFDF7';ctx.lineWidth=3;
  ctx.beginPath();ctx.arc(sx, sy, 46, 0, Math.PI*2);ctx.stroke();
  ctx.textAlign='center';
  ctx.fillStyle='#FFFDF7';
  ctx.font='900 20px "Cairo", sans-serif';
  ctx.fillText('ختم التفوق', sx, sy-6);
  ctx.font='900 18px "Cairo", sans-serif';
  ctx.fillText('Grammora', sx, sy+20);
  ctx.restore();

  // Draw teacher avatar in center-left if available
  var mrImg = new Image();
  mrImg.onload = function(){
    ctx.save();
    ctx.beginPath();
    ctx.arc(355, 650, 48, 0, Math.PI*2);
    ctx.closePath();
    ctx.clip();
    ctx.fillStyle='#EAF3FA';
    ctx.fillRect(307, 602, 96, 96);
    ctx.drawImage(mrImg, 307, 602, 96, 96);
    ctx.restore();
    ctx.strokeStyle='#2F5F5A';
    ctx.lineWidth=3.5;
    ctx.beginPath();
    ctx.arc(355, 650, 48, 0, Math.PI*2);
    ctx.stroke();
  };
  mrImg.src = 'mister-cheer.png';
}
function certDownload(){
  var cv=document.getElementById('certCv');if(!cv)return;
  try{
    var a=document.createElement('a');
    var nm=(CUR_CERT&&CUR_CERT.name?CUR_CERT.name:S.nick||'hero').replace(/\s+/g,'-');
    var prefix=(CUR_CERT&&CUR_CERT.mode==='cls')?'وسام-بطولة-السنتر-':((CUR_CERT&&CUR_CERT.mode==='map')?'شهادة-ختم-الخريطة-':'شهادة-تقدير-مستر-عبدالرحمن-');
    a.download=prefix+nm+'.png';
    a.href=cv.toDataURL('image/png');
    document.body.appendChild(a);a.click();document.body.removeChild(a);
    rmsg('تم تحميل الشهادة بجودة عالية بنجاح! 🎓');
  }catch(e){rmsg('اضغط مطولاً على صورة الشهادة لحفظها')}
}
function certShareWA(){
  var cv=document.getElementById('certCv');
  var c=CUR_CERT||{rk:1,pts:wkPts(),name:S.nick};
  var isMap=(c.mode==='map'),isCls=(c.mode==='cls');
  var txt=isCls
    ? ('الحمد لله! حصلت على «وسام وشهادة بطولة حصة السنتر 🏆» ('+rankArName(c.rk)+' - '+clsRankTitle(c.rk)+') برصيد '+(c.pts||0)+' نقطة مع مستر عبدالرحمن حسنين في مجموعة ('+(c.grpName||'أبطال السنتر')+')! 🎓🔥\nادخل المنصة من هنا: '+location.href.split('?')[0])
    : (isMap
      ? ('الحمد لله! ختمت جولات خريطة لعبة "تحدّي الأصحاب" للغة الإنجليزية وهزمت كل الزعماء مع مستر عبدالرحمن حسنين! 👑🎓🔥\nتقدر تدخل التحدي من هنا: '+location.href.split('?')[0])
      : ('الحمد لله! حصلت على شهادة تقدير ('+rankArName(c.rk)+') برصيد '+c.pts+' نقطة في لعبة "تحدّي الأصحاب" للغة الإنجليزية مع مستر عبدالرحمن حسنين! 🎓🔥\nتقدر تدخل التحدي من هنا: '+location.href.split('?')[0]));
  if(cv&&cv.toBlob&&navigator.canShare){
    cv.toBlob(function(blob){
      if(!blob){window.open('https://wa.me/?text='+encodeURIComponent(txt),'_blank');return}
      var file=new File([blob],'certificate.png',{type:'image/png'});
      if(navigator.canShare({files:[file]})){
        navigator.share({files:[file],title:'شهادة تقدير تحدّي الأصحاب',text:txt}).catch(function(){});
      }else{
        certDownload();
        setTimeout(function(){window.open('https://wa.me/?text='+encodeURIComponent(txt),'_blank')},600);
      }
    },'image/png');
  }else{
    certDownload();
    setTimeout(function(){window.open('https://wa.me/?text='+encodeURIComponent(txt),'_blank')},600);
  }
}
function endRound(){if(!G||G.endDone)return;G.endDone=true;app.classList.remove('fade-in');void app.offsetWidth;app.classList.add('fade-in');
  S.dhp=3;S.hpWaitUntil=0;
  var win=(G.mhp<=0||G.ok>=Math.ceil(G.n*0.5)||G.rev),lv=G.lv,bonus=0,revMsg='';S.nr=(S.nr||0)+1;mTick('r');if(win)mTick('w');
  var isCurr=!!G.currType,stEarned=Math.max(1,Math.min(3,G.h||3));
  if(win){
    bonus=20+12*stEarned+(stEarned===3?25:0)+(lv>20?25:0);
    if(isCurr)bonus+=30;
    if((S.boostRounds||0)>0){S.boostRounds--;bonus*=2;revMsg='⚡ مضاعف الطاقة الذهبية ضاعف مكافأة الجولة (×2)! (متبقي '+S.boostRounds+' جولة)'}
    S.coins+=bonus;creditPts(bonus);roomAdd(bonus);
    if(G.rev){revMsg=(revMsg?revMsg+' • ':'')+'🛠️ عاش! صحّحت أخطاءك واكتسبت خبرة مضاعفة!'}
    else if(!isCurr){S.stars[lv]=Math.max(S.stars[lv]||0,stEarned);if(lv===S.max&&lv<40)S.max++}
    save();
  }
  dayRoundDone();submit();var mmsg=[mCheck(),STMSG,revMsg].filter(function(x){return x}).join(' • ');STMSG='';
  var rv=G.bad.length?'<div class="card" style="display:flex;flex-direction:column;gap:8px"><div class="tag">أخطاء الجولة — صحّحها الآن لترفع إتقانك لـ ٣ نجوم ⭐</div>'+G.bad.map(function(q){return'<div><b style="direction:ltr;display:block;text-align:left">'+revTxt(q)+'</b><span class="sm">'+q[4]+'</span></div>'}).join('')+(S.mis&&S.mis.length&&!G.rev?'<button class="btn" style="font-size:15px;min-height:42px;background:linear-gradient(135deg,#2F6B4A,#1B432C)" onclick="startReview()">🛠️ ادخل مختبر التصحيح الآن ('+S.mis.length+' سؤال) واكسب ضعف النقاط!</button>':'')+'</div>':'';
  app.innerHTML='<div class="hd"><h1>'+(win?(G.rev?'ممتاز! صحّحت أخطاءك 🌟':(isCurr?'عاش! أتممت تدريب الدرس ('+stEarned+'/3 ⭐)':'انتصار! عدّيت الجولة '+lv+' ('+stEarned+'/3 ⭐)')):'جولة تدريبية جيدة! جربها تاني لتهزم الزعيم 💪')+'</h1><div>'+(win?(stEarned===3?'إتقان تام ٣ نجوم ذهبية! مكافأة إتقان إضافية 👑':'العب بحرية بلا حدود أو صحّح أخطاءك لتحصد الـ ٣ نجوم كاملة!'):'اللعب مفتوح بلا حدود ♾️ — راجع الشرح بالأسفل وادخل تاني فوراً!')+'</div></div>'+
  (win?'<div class="card" style="text-align:center">'+stars(G.h,36)+'</div>':'')+
  '<div class="card row">'+misterImg(win?'c':'h',50)+'<div class="sp" style="font-weight:700;font-size:14px;line-height:1.7">'+(G.rev?(win?'برافو! صحّحت أخطاءك وده أحسن طريقة للحفظ.':'ولا يهمك، الغلط بيعلّمك. جرّب جولة التصحيح تاني.'):(win?'شطور! هزمت الوحش بإجاباتك.':'ولا يهمك! راجع أخطاءك وجرّب تاني، هتهزمه.'))+'</div></div>'+(mmsg?'<div class="card" style="background:#E3B03F;text-align:center;font-weight:900;line-height:1.7">'+mmsg+'</div>':'')+'<div class="card row" style="justify-content:space-around"><div style="text-align:center"><div class="sm">عملات الجولة</div><div class="big">+'+(G.earned+bonus)+'</div></div><div style="text-align:center"><div class="sm">رصيدك</div><div class="big">'+S.coins+'</div></div></div>'+rv+
  '<div class="sp"></div>'+(G.rev?((S.mis&&S.mis.length)?'<button class="btn" style="font-size:20px" onclick="startReview()">جولة تصحيح تانية</button>':'')+'<button class="btn t" onclick="home()">الرئيسية</button>':(isCurr?'<button class="btn" style="font-size:20px" onclick="curriculum()">تدريبات أكتر</button>':(win&&lv<40?'<button class="btn" style="font-size:20px" onclick="start('+(lv+1)+')">الجولة التالية ('+(lv+1)+') ⬅️</button>':'')+(win&&(lv===20||lv===40)&&!isCurr?'<button class="btn" style="font-size:17px;background:linear-gradient(135deg,#C9973F,#8A5A1E)" onclick="certMap()">👑 استلم شهادة ختم الخريطة ('+lv+' جولة)!</button>':''))+
  '<button class="btn'+(win&&lv<40&&!isCurr?' t':'')+'" onclick="'+(isCurr?'startCurriculum(\''+G.currType+'\','+(lv-1)+')':'start('+lv+')')+'">العب الجولة تاني</button><div class="row"><button class="btn t sp" onclick="share()">تحدّى صاحبك</button><button class="btn t sp" onclick="board()">الترتيب</button></div><button class="btn t" onclick="'+(isCurr?'curriculum()':'map()')+'">رجوع</button>');
}
function nick(){
  app.innerHTML='<div class="hd"><h1>اختار اسمك المستعار</h1><div>هيظهر في الترتيب. ماتكتبش اسمك الحقيقي</div></div><div class="card"><input id="nk" class="inp" maxlength="14" placeholder="مثلًا: نمر الإعدادي" value="'+esc(S.nick||'')+'"></div><div class="sp"></div><button class="btn" onclick="saveNick()">حفظ</button><button class="btn t" onclick="home()">رجوع</button>';
}
function saveNick(){var v=$('#nk').value.trim().replace(/\s+/g,' ').slice(0,14);if(nickErr(v))return;S.nick=v;save();submit();if(NEXT){var f=NEXT;NEXT=null;f()}else board()}
function leftTxt(){var p=cairo(),d=Math.floor(Date.UTC(p.year,p.month-1,p.day)/864e5),ms=(7-((d-2)%7))*864e5-((p.hour*60+p.minute)*60+p.second)*1000,dd=Math.floor(ms/864e5),h=Math.floor(ms%864e5/36e5);return(dd===0&&h===0)?'باقي أقل من ساعة على التصفير':'باقي '+dd+' يوم و '+h+' ساعة على التصفير'}
var PR=[200,100,50];
function rows(r){return r.map(function(x,i){return'<div class="row'+(x.id===S.uid?' me':(i===0?' gold':''))+'"><b>'+(i+1)+'</b><span class="sp">'+esc(x.name)+'</span><b>'+x.pts+'</b></div>'}).join('')}
var LG=[{n:'برونزي',lo:0,c:'#B07A4A'},{n:'فضي',lo:1000,c:'#9AA3AA'},{n:'ذهبي',lo:3000,c:'#C9973F'},{n:'ماسي',lo:8000,c:'#4FA3C7'}],BT='all',BN=200;
function lgIdx(p){var r=0;LG.forEach(function(x,i){if(p>=x.lo)r=i});return r}
function lgIcon(i,z){return'<svg width="'+z+'" height="'+z+'" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2L4 5v6c0 5 3.4 9 8 11 4.6-2 8-6 8-11V5z" fill="'+LG[i].c+'" stroke="#4A2F22" stroke-width="1.5"/><path d="M12 7l1.6 3.3 3.6.5-2.6 2.5.6 3.6L12 15l-3.2 1.9.6-3.6-2.6-2.5 3.6-.5z" fill="#FFE9B8"/></svg>'}
function rrow(x,rk,me,unit){return'<div class="row'+(me?' me':(rk===1?' gold':''))+'"><b style="min-width:28px">'+rk+'</b><span class="sp">'+esc(x.name)+'</span><b>'+x.pts+(unit?' '+unit:'')+'</b></div>'}
function board(t){app.classList.remove('fade-in');void app.offsetWidth;app.classList.add('fade-in');
  if(t)BT=t;
  if(!S.nick&&BT!=='cls'){nick();return}
  var pts=wkPts(),li=lgIdx(pts),lo=BT==='lg'?LG[li].lo:0,hi=BT==='lg'&&li+1<LG.length?LG[li+1].lo:1e12,prog='';
  if(li<LG.length-1){var nx=LG[li+1];prog='<div class="bar" style="margin-top:8px"><i style="width:'+Math.min(100,(pts-LG[li].lo)/(nx.lo-LG[li].lo)*100)+'%"></i></div><div class="sm">باقي '+(nx.lo-pts)+' نقطة للدوري ال'+nx.n+'</div>'}
  var tab=function(k,l){return'<button class="pwb" style="flex:1 1 28%;font-size:12px;'+(BT===k?'background:#2F5F5A;color:#FFE9B8;border-color:#FFD700':'')+'" onclick="board(\''+k+'\')">'+l+'</button>'};
  var isDC=(BT==='dc'),isSV=(BT==='sv'),isCLS=(BT==='cls');
  var topInfoCard='';
  if(isCLS){
    topInfoCard='<div class="card" style="background:linear-gradient(135deg,#FFF8E7,#FFE8B5);border-color:#7A3B3B;line-height:1.8;font-size:14px">'+
      '<div class="tag" style="background:#7A3B3B">🏫 لوحة شرف أبطال الحصة والسنتر (للطالب وولي الأمر)</div>'+
      '<div style="margin-top:6px">هنا بتظهر نتائج ونقاط الطلاب اللي شاركوا وجاوبوا مع <b>مستر عبدالرحمن حسنين</b> داخل حصة السنتر! اختار مجموعتك وشوف ترتيبك وتفوقك:</div>'+
      '<button class="btn t" style="width:100%;margin-top:8px;font-size:13px;min-height:36px;padding:6px" onclick="tPinScr()">🔐 دخول مستر عبدالرحمن (إدارة البطولة والمجموعات)</button>'+
    '</div>';
  }else if(isDC){
    var myDC=dcPts();
    topInfoCard='<div class="card" style="background:linear-gradient(135deg,#FFF8E7,#FFE8B5);border-color:#C9973F;line-height:1.8;font-size:14px"><div class="tag" style="background:#7A3B3B">🎯 ترتيب حلبة التحدي اليومية ('+dTxt(cDay())+')</div><div style="margin-top:6px">نفس الـ 5 أسئلة لكل الطلاب النهاردة! الترتيب بيتحدد حسب <b>الدقة وسرعة الحل</b>.<br>نقاطك في حلبة النهاردة: <b>'+(myDC>0?myDC+' نقطة':'لسه مدخلتش حلبة النهاردة!')+'</b></div>'+(myDC>0?'':'<button class="btn" style="width:100%;margin-top:8px;font-size:15px;min-height:40px" onclick="dailyIntro()">⚔️ ادخل حلبة التحدي اليومية الآن!</button>')+'</div>';
  }else if(isSV){
    var mySV=S.survBest||0;
    topInfoCard='<div class="card" style="background:linear-gradient(135deg,#FFF3E0,#FFE0B2);border-color:#D9742B;line-height:1.8;font-size:14px"><div class="tag" style="background:#B23A3A">⏱️ ترتيب أبطال النجاة (60 ثانية)</div><div style="margin-top:6px">أقوى وأسرع أبطال جاوبوا أكبر عدد من الأسئلة الصح في تحدي النجاة هذا الأسبوع!<br>أعلى رقم قياسي ليك: <b>'+mySV+' إجابة صح 🔥</b></div><button class="btn" style="width:100%;margin-top:8px;font-size:15px;min-height:40px;background:linear-gradient(135deg,#B23A3A,#6B1D1D)" onclick="survIntro()">🚀 العب تحدي النجاة واكسر رقمك!</button></div>';
  }else{
    topInfoCard='<div class="card" style="line-height:1.9;font-size:14px"><div class="tag g">مواعيد الأسبوع</div><b>الأسبوع الحالي:</b> '+wkRange(wkKey())+' • <b>'+leftTxt()+'</b><br><span class="sm">🛡️ <b>نقاطك تراكمية ومحفوظة للأبد بدون تصفير!</b> كل نقطة تجمعها تظل في رصيدك دائماً، ويتم تكريم الأوائل بشهادات التقدير كل أسبوع!</span></div>'+
    '<div class="card"><div class="tag">جايزة أبطال الأسبوع (أول 3 مراكز)</div><div style="font-size:14px;margin-top:8px;line-height:1.7">الأول: 200 عملة + لقب البطل 🥇 • التاني: 100 🥈 • التالت: 50 🥉<br><b>+ شهادة تقدير رسمية من مستر عبدالرحمن لأول 3 أوائل للتحميل والمشاركة على واتساب!</b></div>'+(S.cert?'<button class="btn" style="width:100%;margin-top:8px;font-size:15px" onclick="certScr()">🎓 عرض وتحميل شهادة التقدير</button>':'')+'</div>'+
    '<div class="card"><div style="text-align:center;margin-bottom:8px"><span class="lg-badge" style="background:'+LG[li].c+'">'+lgIcon(li,20)+' دوريك الحالي: الدوري ال'+LG[li].n+'</span></div><div class="row">'+lgIcon(li,44)+'<div class="sp"><div class="sm">اسمك: '+esc(S.nick)+(S.crowns?' • ألقاب: '+S.crowns:'')+'</div><div style="font-weight:900">نقاطك: '+pts+' • دوري '+LG[li].n+'</div></div><button class="btn t" style="font-size:14px;padding:6px 12px;min-height:36px" onclick="nick()">غيّر الاسم</button></div><div id="mr" style="margin-top:8px;font-weight:700">ترتيبك: ...</div>'+prog+'</div>'+
    '<div class="card" style="background:linear-gradient(135deg,#E6F4F1,#FFE8B5);border-color:#2F5F5A;font-size:13.5px;font-weight:700;line-height:1.9"><b>🚀 كل نشاط بيضيف 100% من نقاطه لترتيبك الأسبوعي!</b><br>جولات الخريطة 🗺️ • تحدي النجاة ⏱️ • الحلبة اليومية 🎯 • انطق واضرب الوحش 🎙️ • محقق القطعة 🕵️ • بناء المدينة 🏙️<br><span class="sm">والشراء من المتجر مش بينقص ولا نقطة من ترتيبك.</span></div>';
  }
  app.innerHTML='<div class="hd"><h1>لوحة الشرف والترتيب 🏆</h1><div>'+stgFullLbl()+' • النهاردة '+dTxt(cDay())+'</div></div>'+
  '<div class="row" style="flex-wrap:wrap;gap:6px">'+
    tab('all','🏆 العام')+
    tab('cls','🏫 أبطال السنتر')+
    tab('dc','🎯 حلبة اليوم')+
    tab('sv','⏱️ النجاة')+
    tab('lg','🛡️ دوري '+LG[li].n)+
    tab('gr','📚 صفّي')+
  '</div>'+
  topInfoCard+
  ((isDC||isSV)?'<div class="card" id="mr" style="font-weight:700;text-align:center">ترتيبك: ...</div>':'')+
  '<div class="card" id="lb" style="display:flex;flex-direction:column;gap:8px">بنحمّل الترتيب...</div>'+
  (isDC||isSV||isCLS?'':'<div class="card" id="pv" style="display:flex;flex-direction:column;gap:8px"></div>')+
  '<div class="sp"></div><button class="btn" onclick="'+(isCLS?'shareClsBoard()':(isSV?'shareSurv()':(isDC?'shareDaily()':'share()')))+'">📲 مشاركة الترتيب على واتساب</button>'+bnav('lb');
  var lb=$('#lb'),pv=$('#pv');
  if(isCLS){
    renderClsPublicBoard(lb);
    return;
  }
  if(!window.FB){lb.textContent='الترتيب لسه متفعّلش.';if(pv)pv.style.display='none';if($('#mr'))$('#mr').style.display='none';return}
  var p=(pts>0||S.survBest>0||dcPts()>0)?submitP():Promise.resolve();
  if(BT==='gs'){
    if($('#mr'))$('#mr').style.display='none';
    p.then(function(){return FB.grades(wkId(wkKey()),S.stage==='p'?6:3)}).then(function(r){
      if(!r){lb.textContent='ترتيب الصفوف مش متاح دلوقتي.';return}
      r=r.map(function(x){x.avg=x.n?Math.round(x.s/x.n):0;return x}).sort(function(a,b){return b.avg-a.avg});
      lb.innerHTML='<div class="sm" style="text-align:center">الترتيب بمتوسط نقاط اللاعب في كل صف</div>'+r.map(function(x,i){return'<div class="row'+(x.g===S.grade?' me':(i===0?' gold':''))+'"><b style="min-width:28px">'+(i+1)+'</b><span class="sp">'+gName(x.g)+'</span><span class="sm" style="color:inherit">'+x.n+' لاعب</span><b>'+x.avg+'</b></div>'}).join('');
    }).catch(function(){lb.textContent='مقدرناش نحمّل الترتيب، جرّب تاني.'});
  }else if(isDC||isSV){
    var bKey=isDC?dcId(cDay()):svId(wkKey());
    var myVal=isDC?dcPts():(S.survBest||0);
    var unitLbl=isDC?'نقطة':'صح 🔥';
    p.then(function(){return FB.board(bKey,0,1e12,myVal,30)}).then(function(d){
      var h=d.rows.length?d.rows.map(function(x,i){return rrow(x,i+1,x.id===S.uid,unitLbl)}).join(''):(isDC?'مفيش حد دخل حلبة النهاردة لسه.. ادخل دلوقتي وكن الأول!':'مفيش حد سجل رقم في تحدي النجاة لسه.. كن الأول!');
      lb.innerHTML=h;
      var mrEl=$('#mr');
      if(mrEl){
        if(myVal<=0)mrEl.textContent=isDC?'العب حلبة النهاردة علشان يظهر ترتيبك!':'العب تحدي النجاة علشان يظهر ترتيبك!';
        else mrEl.innerHTML='ترتيبك في '+(isDC?'حلبة النهاردة':'تحدي النجاة')+': <b>#'+d.rank+'</b> من '+d.total+' لاعب ('+myVal+' '+unitLbl+')';
      }
    }).catch(function(){lb.textContent='مقدرناش نحمّل الترتيب، جرّب تاني.'});
  }else{
    p.then(function(){return FB.board(BT==='gr'?gId(wkKey()):wkId(wkKey()),lo,hi,pts,BN)}).then(function(d){
      var rowsList=(d.rows||[]).slice();
      var myIdx=-1;
      for(var z=0;z<rowsList.length;z++){if(rowsList[z].id===S.uid){myIdx=z;break}}
      if(myIdx>=0){
        rowsList[myIdx].pts=Math.max(rowsList[myIdx].pts||0,pts);
        rowsList[myIdx].name=effNick();
      }else if(pts>0&&pts>=lo&&pts<hi){
        rowsList.push({id:S.uid,name:effNick(),pts:pts});
      }
      rowsList.sort(function(a,b){return (b.pts||0)-(a.pts||0)});
      var h=rowsList.length?rowsList.map(function(x,i){return rrow(x,i+1,x.id===S.uid)}).join(''):'مفيش حد لسه. كن أول واحد!';
      var myI=rowsList.map(function(x){return x.id}).indexOf(S.uid),rk=(myI>=0?myI+1:d.rank),tot=Math.max(d.total||0,rowsList.length),gap='';
      d.rows=rowsList;d.total=tot;
      if(pts>0&&myI<0&&rk>BN){
        var ab=d.above.slice().reverse();
        h+='<div class="sm" style="text-align:center">• • •</div>'+ab.map(function(x,i){return rrow(x,rk-ab.length+i,false)}).join('')+rrow({name:S.nick,pts:pts},rk,true)+d.below.map(function(x,i){return rrow(x,rk+1+i,false)}).join('');
      }
      lb.innerHTML=h;
      if(pts<=0){$('#mr').textContent='العب جولة علشان تدخل الترتيب'}
      else{
        var nxt=myI>0?d.rows[myI-1]:(myI<0?(d.above[0]||null):null);
        gap=nxt?'<div class="lb-chase">🎯 باقي '+(nxt.pts-pts+1)+' نقطة بس وتعدّي «'+esc(nxt.name)+'» اللي قدامك مباشرة!</div>':(rk===1?'<div class="lb-chase">👑 إنت الأول! حافظ على الصدارة</div>':'');
        var certLiveBtn = (pts>0) ? '<br><button class="btn" style="width:100%;margin-top:8px;font-size:14px;min-height:38px" onclick="certScr({rk:'+rk+',pts:'+pts+',wk:wkKey(),name:S.nick,live:1})">🎓 استلم شهادة تفوقك (المركز #'+rk+') وحمّلها</button>' : '';
        $('#mr').innerHTML='ترتيبك: <b>#'+rk+'</b> من '+d.total+(BT==='lg'?' في دوريك':(BT==='gr'?' في صفّك':''))+gap+certLiveBtn;
      }
    }).catch(function(){lb.textContent='مقدرناش نحمّل الترتيب، جرّب تاني.'});
    FB.top(wkId(wkKey()-1),3).then(function(r){
      var h='<div class="tag">أبطال الأسبوع اللي فات</div><div class="sm" style="text-align:center">'+wkRange(wkKey()-1)+'</div>'+(r.length?rows(r):'مفيش نتايج لسه');
      var i=r.map(function(x){return x.id}).indexOf(S.uid);
      if(i>=0&&r[i].pts>0){
        S.cert={wk:wkKey()-1,rk:i+1,pts:r[i].pts,name:r[i].name||S.nick,st:S.stage,gr:S.grade};
        if(S.claim!==wkKey()-1){S.claim=wkKey()-1;S.coins+=PR[i];if(i===0)S.crowns=(S.crowns||0)+1;}
        save();
        h+='<div class="card" style="text-align:center;font-weight:900;background:#E3B03F">مبروك! إنت في المركز '+['الأول 🥇','الثاني 🥈','الثالث 🥉'][i]+' وكسبت '+PR[i]+' عملة وشهادة تقدير من مستر عبدالرحمن!<br><button class="btn t" style="margin-top:8px;font-size:14px;min-height:36px" onclick="certScr()">🎓 افتح الشهادة وحمّلها</button></div>';
      }
      if(pv)pv.innerHTML=h;
    }).catch(function(){if(pv)pv.style.display='none'});
  }
}
var TAB='pw';
var TABS=[['pet','🐾 المرافقون'],['pw','المساعدات'],['ch','الزعماء'],['col','الألوان'],['th','الخلفيات']];
var ITEMS=[
{id:'fifty',k:'pw',n:'حذف إجابتين',d:'بيشيل إجابتين غلط من السؤال الحالي',p:400},
{id:'time',k:'pw',n:'+5 ثواني',d:'بيزوّد 5 ثواني للسؤال الحالي',p:350},
{id:'sc',k:'pw',n:'الفرصة التانية',d:'لما قلوبك تخلص بيرجّع لك قلب مرة في الجولة',p:600},
{id:'ghost',k:'ch',n:'الشبح',p:300},{id:'robot',k:'ch',n:'الروبوت',p:300},
{id:'c1',k:'col',n:'أزرق',h:120,p:200},{id:'c2',k:'col',n:'بنفسجي',h:180,p:200},{id:'c3',k:'col',n:'أحمر',h:260,p:200},{id:'c4',k:'col',n:'برتقالي',h:310,p:200},
{id:'t1',k:'th',n:'نعناع',c:'#CFE3D4',p:250},{id:'t2',k:'th',n:'لافندر',c:'#DAD3F2',p:250},{id:'t3',k:'th',n:'وردي',c:'#F6CFC6',p:250},{id:'t4',k:'th',n:'شتوي (هدية الأسبوع)',c:'#D6E8F5',p:0,ev:1},
{id:'cat',k:'pet',ic:'🐱',n:'القط السريع (Speedy Cat)',d:'يمنحك +6 ثواني إضافية مجاناً مرة في كل جولة + ينبّهك قبل انتهاء الوقت!',p:900},
{id:'fox',k:'pet',ic:'🦊',n:'ثعلب القواعد (Grammar Fox)',d:'يكشف لك تلميح القاعدة أو الكلمة الأولى من الجملة مجاناً مرة في كل جولة!',p:1400},
{id:'dragon',k:'pet',ic:'🐉',n:'التنين الذهبي (Golden Dragon)',d:'ينفث ناراً تنقص نقطة صحة كاملة من الوحش + يمنحك +25 عملة ذهبية في كل جولة!',p:2500}
];
var DEF={pet:[{k:'pet',id:'owl',ic:'🦉',n:'بومة الحكمة (Wise Owl)',d:'رفيقتك المجانية! تستبعد لك إجابة خاطئة وتنطق السؤال بصوت واضح مرة في كل جولة!'}],ch:[{k:'ch',id:'blob',n:'وحوش الخريطة الأسطورية 🐉'}],col:[{k:'col',id:'c0',n:'حسب الجولة',h:0}],th:[{k:'th',id:'t0',n:'ورق كلاسيك',c:'#FBE7B5'}]};
function item(id){return ITEMS.filter(function(x){return x.id===id})[0]}
function mName(lv){var t=Math.floor((lv-1)/5);return lv%5===0?(['زعيم الغابة 👹','زعيم الكهف 🦇','عملاق البركان 🌋','تنين الجليد 🐉','زعيم الرعد ⚡','فارس الظلام 🌑','وحش الفضاء 👾','إمبراطور الوحوش 👑'][t]||'زعيم أسطوري'):(['وحش الغابة 👹','وحش الكهف 🦇','وحش البركان 🌋','وحش الجليد ❄️','حارس الرعد ⚡','محارب الظلام 🌑','مخلوق الفضاء 👾','فارس الأساطير 👑'][t]||'وحش أسطوري')}
var bossExprTimer=null;
function monster(lv,ch,w){
  if(ch==='ghost'||ch==='robot')return svgMonster(lv,ch,w);
  /* v8: وحوش خيالية SVG متحركة حسب مستوى الجولة — صورة مستر عبدالرحمن تظهر كمدرب ومستشار فقط، لا كوحش */
  var isBoss=((Number(lv)||1)%5===0)||(ch===true),sz=w?w:(isBoss?150:132);
  return '<div class="monster-wrap st-normal'+(isBoss?' boss-glow':'')+'" id="monFx">'+fantasyMonster(lv,isBoss,sz)+'</div>';
}
function changeBossExpression(state){
  var el=document.getElementById('monFx');
  clearTimeout(bossExprTimer);
  if(!el)return;
  if(['normal','hit','angry','win'].indexOf(state)<0)state='normal';
  el.className=el.className.replace(/\bst-[a-z]+\b/,'st-'+state);
}
function svgMonster(lv,ch,w){
  var b=lv%5===0,t=Math.floor((lv-1)/5),body,ex='',eye=t>=3?'#B23A3A':'#4A2F22',m='<path d="M40 82Q60 98 80 82" fill="none" stroke="#4A2F22" stroke-width="3"/>';
  if(ch==='ghost')body='<path d="M20 98V52C20 32 40 22 60 22S100 32 100 52V98L88 88L74 98L60 88L46 98L32 88Z" fill="#B9A7E0" stroke="#4A2F22" stroke-width="3"/>';
  else if(ch==='robot'){body='<rect x="22" y="34" width="76" height="64" rx="12" fill="#7FA3B5" stroke="#4A2F22" stroke-width="3"/><path d="M60 34V20" stroke="#4A2F22" stroke-width="3"/><circle cx="60" cy="16" r="6" fill="#C9973F" stroke="#4A2F22" stroke-width="2"/>';m='<path d="M44 84H76" stroke="#4A2F22" stroke-width="4"/>'}
  else body='<path d="M15 98C5 58 30 24 60 24S115 58 105 98Z" fill="#7B9E6B" stroke="#4A2F22" stroke-width="3"/>';
  if(b)ex+='<path d="M28 34L34 8L50 30zM92 34L86 8L70 30z" fill="#6B4A3A" stroke="#4A2F22" stroke-width="2"/>';
  else if(t>=1)ex+='<path d="M28 42L22 22L42 34zM54 28L60 6L68 28zM92 42L98 22L78 34z" fill="#6B4A3A" stroke="#4A2F22" stroke-width="2"/>';
  if(b&&t>=3)ex+='<path d="M40 28L46 12L54 24L60 8L66 24L74 12L80 28Z" fill="#C9973F" stroke="#4A2F22" stroke-width="2"/>';
  var brow=t>=2?'<path d="M32 44L56 54M88 44L64 54" stroke="#4A2F22" stroke-width="4"/>':'';
  var fang=t>=1?'<path d="M50 87L54 97L58 89M62 89L66 97L70 87" fill="#fff" stroke="#4A2F22" stroke-width="1.5"/>':'';
  return'<svg viewBox="0 0 120 110" width="'+(w||(b?110+t*6:94+t*4))+'" aria-hidden="true">'+ex+body+'<circle cx="45" cy="60" r="11" fill="#fff" stroke="#4A2F22" stroke-width="2"/><circle cx="75" cy="60" r="11" fill="#fff" stroke="#4A2F22" stroke-width="2"/><circle cx="47" cy="62" r="5" fill="'+eye+'"/><circle cx="73" cy="62" r="5" fill="'+eye+'"/>'+brow+m+fang+'</svg>';
}
function shopIcon(s){
  var st='',sc='',i,f;
  for(i=0;i<5;i++){f=(i%2?'#FFE9B8':'#7A3B3B');
    st+='<path d="M'+(10+8.8*i)+' 11L'+(6+10.4*i)+' 26H'+(6+10.4*(i+1))+'L'+(10+8.8*(i+1))+' 11Z" fill="'+f+'"/>';
    sc+='<circle cx="'+(11.2+10.4*i)+'" cy="26" r="5.2" fill="'+f+'"/>';}
  return'<svg width="'+s+'" height="'+s+'" viewBox="0 0 64 64" aria-hidden="true"><rect x="8" y="5" width="48" height="6" rx="3" fill="#4A2F22"/>'+st+sc+'<rect x="10" y="32" width="44" height="26" rx="2" fill="#FFE8B5" stroke="#4A2F22" stroke-width="2.5"/><rect x="25" y="38" width="12" height="20" fill="#6B4A3A" stroke="#4A2F22" stroke-width="2"/><rect x="13" y="38" width="9" height="9" fill="#2F5F5A" stroke="#4A2F22" stroke-width="1.5"/><circle cx="46" cy="42" r="5" fill="#E3B03F" stroke="#8A6A4A" stroke-width="2"/></svg>';
}
function applyTheme(){var it=item(S.eq.th);if(S.dark){document.body.classList.add('dark');document.documentElement.style.setProperty('--paper','')}else{document.body.classList.remove('dark');document.documentElement.style.setProperty('--paper',it?it.c:'#FBE7B5')}}
function hueOf(){var c=S.eq.col;if(c==='c0')return G?G.lv*40:0;var it=item(c);return it?it.h:0}
function pwHtml(){
  var no=G.done,pt=petInfo(),awk=isPetAwake();
  var petB='<button class="pwb" style="background:linear-gradient(135deg,#FFFDF5,#FCE8B2);border-color:#C9973F;color:#7A3B3B" onclick="usePetSkill()" '+((!awk||G.petUsed||no)?'disabled':'')+'>'+pt.ic+' '+(awk?(G.petUsed?'تم التدخل ✅':pt.shortBtn):'نائم 💤')+'</button>';
  return petB+'<button class="pwb" onclick="useFifty()" '+((S.inv.fifty<1||G.f50||no)?'disabled':'')+'>حذف ٢ ×'+S.inv.fifty+'</button><button class="pwb" onclick="useTime()" '+((S.inv.time<1||no)?'disabled':'')+'>+5ث ×'+S.inv.time+'</button>';
}
function updPw(){var e=$('#pw');if(e)e.innerHTML=pwHtml()}
function useFifty(){
  if(G.done||G.f50||S.inv.fifty<1)return;
  var q=G.qs[G.i];
  if(q[5]==='sb'){
    G.sbSel=[];
    for(var k=0;k<Math.min(2,G.sbTarget.length);k++){
      var w=G.sbTarget[k];
      for(var pi=0;pi<G.sbPool.length;pi++){
        if(G.sbPool[pi].w===w&&G.sbSel.indexOf(pi)<0){G.sbSel.push(pi);break;}
      }
    }
    G.f50=true;markHelp();S.inv.fifty--;save();updPw();sbRefreshUI();return;
  }
  var w=[];q[2].forEach(function(_,j){if(j!==G.ci)w.push(j)});
  shuffle(w).slice(0,2).forEach(function(j){var b=document.querySelectorAll('.opt')[j];b.disabled=true;b.style.opacity='.3'});
  G.f50=true;markHelp();S.inv.fifty--;save();updPw();
}
function useTime(){if(G.done||S.inv.time<1)return;G.left+=5;markHelp();S.inv.time--;save();updPw()}
function prev(it){
  if(it.k==='pet')return'<div style="font-size:36px;line-height:1">'+(it.ic||'🦉')+'</div>';
  if(it.k==='ch')return monster(1,it.id,52);
  if(it.k==='col')return'<div style="width:40px;height:40px;border-radius:50%;background:'+(it.id==='c0'?'conic-gradient(#7B9E6B,#C9973F,#7B9E6B)':'#7B9E6B')+';filter:hue-rotate('+(it.h||0)+'deg);border:2px solid #4A2F22"></div>';
  if(it.k==='th')return'<div style="width:40px;height:40px;border-radius:8px;background:'+it.c+';border:2px solid #4A2F22"></div>';
  return'<div style="width:44px;height:44px;border-radius:10px;background:#2F5F5A;border:2px solid #C9973F;color:#FFE9B8;font-weight:900;font-size:18px;display:flex;align-items:center;justify-content:center">'+(it.id==='fifty'?'−2':it.id==='time'?'+5':heart(true))+'</div>';
}
function store(t,m){app.classList.remove('fade-in');void app.offsetWidth;app.classList.add('fade-in');
  if(t)TAB=t;
  var list=(TAB==='pw'?[]:DEF[TAB]).concat(ITEMS.filter(function(x){return x.k===TAB&&(!x.ev||evtOn()||S.own[x.k].indexOf(x.id)>=0)}));
  var small='font-size:14px;padding:6px 12px;min-height:40px';
  var cards=list.map(function(it){
    var btn;
    if(it.k==='pw'||(S.own[it.k].indexOf(it.id)<0))btn='<button class="btn" style="'+small+'" onclick="'+(it.p===0?'doBuy':'ask')+'(\''+it.id+'\')">'+(it.p===0?'خدها مجانًا':it.p+' عملة')+'</button>';
    else btn=S.eq[it.k]===it.id?'<span class="sm">مستخدم</span>':'<button class="btn t" style="'+small+'" onclick="eq(\''+it.k+'\',\''+it.id+'\')">استخدم</button>';
    return'<div class="card row"><div style="width:56px;display:flex;justify-content:center">'+prev(it)+'</div><div class="sp"><div style="font-weight:900">'+it.n+(it.k==='pw'?' (عندك '+S.inv[it.id]+')':'')+'</div>'+(it.d?'<div class="sm">'+it.d+'</div>':'')+'</div>'+btn+'</div>';
  }).join('');
  var tabs=TABS.map(function(x){return'<button class="pwb" style="'+(x[0]===TAB?'background:#2F5F5A;color:#FFE9B8':'')+'" onclick="store(\''+x[0]+'\')">'+x[1]+'</button>'}).join('');
  app.innerHTML='<div class="hd"><div style="display:flex;justify-content:center">'+shopIcon(54)+'</div><h1>المتجر</h1><div>اصرف عملاتك بحكمة</div></div>'+
  '<div class="row"><div class="chip">'+coin()+'<span>'+S.coins+'</span></div><div class="chip"><span class="sm">نقاط الأسبوع:</span><span>'+wkPts()+'</span></div></div>'+
  '<div class="card" style="background:linear-gradient(135deg,#E6F4F1,#CFE3D4);border-color:#2F6B4A"><div class="tag g">خبر حلو قبل ما تصرف 🎉</div><div style="font-size:14px;margin-top:8px;line-height:1.8"><b>✨ اصرف عملاتك براحتك! الشراء من المتجر أو تطوير مدينتك بيخصم من العملات الذهبية فقط، ومش بينقص ولا نقطة من ترتيبك الأسبوعي!</b><br>• المساعدات بتخلص بعد الاستخدام، والسؤال اللي تستخدم فيه مساعدة أو المرافق بياخد نص العملات والنقاط ⚖️<br>• خلّي جزء من رصيدك لتطوير مدينتك: كل مبنى أو موظف جديد بيزوّد نقاط ترتيبك 🏙️</div></div>'+
  vaultHtml(true)+
  '<button class="btn" style="background:linear-gradient(135deg,#C9973F,#8A5A1E);font-size:15px;min-height:42px;padding:8px" onclick="giftScr()">🎁 معاك كود هدية سري من المستر؟ افتح صندوقك!</button>'+
  (m?'<div class="card" style="text-align:center;font-weight:900">'+m+'</div>':'')+
  '<div class="row">'+tabs+'</div>'+cards+bnav('shop');
}
function eq(k,id){S.eq[k]=id;save();applyTheme();store()}
function ask(id){
  var it=item(id),ok=S.coins>=it.p;
  app.innerHTML='<div class="hd"><h1>تأكيد الشراء</h1><div>الشراء بالعملات الذهبية فقط</div></div>'+
  '<div class="card" style="text-align:center"><div style="font-weight:900;font-size:22px">'+it.n+'</div>'+(it.d?'<div class="sm">'+it.d+'</div>':'')+'</div>'+
  '<div class="card" style="background:#E3B03F;line-height:1.9;font-size:15px"><b>هتدفع:</b> '+it.p+' عملة (رصيدك هيبقى '+(S.coins-it.p)+')<br><b>ترتيبك الأسبوعي:</b> زي ما هو ('+wkPts()+' نقطة) ✅<br>الشراء ده مش بيترجع.</div>'+
  '<div class="card" style="background:linear-gradient(135deg,#E6F4F1,#CFE3D4);border-color:#2F6B4A;font-weight:900;font-size:13.5px;line-height:1.9;text-align:center">✨ اصرف عملاتك براحتك! الشراء من المتجر أو تطوير مدينتك بيخصم من العملات الذهبية فقط، ومش بينقص ولا نقطة من ترتيبك الأسبوعي!</div>'+
  (ok?'':'<div class="card" style="text-align:center;font-weight:900">رصيدك مش كفاية</div>')+
  '<div class="sp"></div>'+(ok?'<button class="btn" onclick="doBuy(\''+id+'\')">أكّد الشراء</button>':'')+'<button class="btn t" onclick="store()">رجوع</button>';
}
function doBuy(id){
  var it=item(id);if(!it||S.coins<it.p)return;
  S.coins-=it.p; /* v8: الشراء يخصم من العملات فقط ولا يمس نقاط الترتيب الأسبوعي S.wk.p */
  if(it.k==='pw')S.inv[id]++;else{S.own[it.k].push(id);S.eq[it.k]=id;applyTheme()}
  sfxCoins();save();submit();TAB=it.k;store(TAB,'اشتريت: '+it.n);
}

function stageScr(){app.innerHTML='<div class="hd"><h1>اختار مرحلتك الدراسية 🎓</h1><div>الأسئلة والمنهج والترتيب بيتحددوا حسب مرحلتك (تقدمك محفوظ في كل مرحلة)</div></div><div class="sp"></div><button class="btn" style="font-size:20px" onclick="setStage(\'p\')">🏫 المرحلة الابتدائية</button><button class="btn t" style="font-size:20px" onclick="setStage(\'m\')">📚 المرحلة الإعدادية</button><button class="btn" style="font-size:20px;background:linear-gradient(135deg,#C9973F,#7A4E12);border-color:#FFD700" onclick="setStage(\'s\')">🎓 الثانوي (نظام البكالوريا) 🔥</button>'+(S.stage?'<button class="btn t" onclick="home()">رجوع</button>':'<button class="btn t" style="font-size:14px" onclick="saveScr()">عندي كود استرجاع</button>')}
function gradeScr(){
  var G6=stgArr();
  app.innerHTML='<div class="hd"><h1>اختار صفّك الدراسي</h1><div>'+stgFullLbl()+' • هتتنافس مع أبطال صفّك</div></div><div class="sp"></div>'+G6.map(function(n,i){return'<button class="btn'+(S.grade===i+1?'':' t')+'" onclick="setGrade('+(i+1)+')">'+n+'</button>'}).join('')+'<button class="btn t" onclick="stageScr()" style="font-size:14px">رجوع</button>';
}
function setGrade(g){S.grade=g;save();if(!S.nick)nickReq();else{submit();home()}}
function setStage(x){if(S.stage===x){gradeScr();return;}if(S.stage){S['prog_'+S.stage]={grade:S.grade,max:S.max,stars:S.stars,mis:S.mis,ts:S.ts,seen:S.seen,wk:S.wk,ls:S.ls,adjT:S.adjT,nr:S.nr,survBest:S.survBest||0,dc:S.dc||null};}S.stage=x;var p=S['prog_'+x]||{};S.grade=p.grade||0;S.max=p.max||1;S.stars=p.stars||{};S.mis=p.mis||[];S.ts=p.ts||{};S.seen=p.seen||[];S.wk=p.wk||null;S.ls=p.ls||null;S.adjT=p.adjT||0;S.nr=p.nr||0;S.survBest=p.survBest||0;S.dc=p.dc||null;save();gradeScr();}
function wkId(k){return String(k)+(S.stage==='p'?'p':(S.stage==='s'?'s':''))}
var QM=['جاهز للتحدّي؟','يلا نلعب!','شد حيلك','برافو عليك','جولة حلوة!','هكسبك المرة دي','تحدّي تاني؟'],RT=0,RMD=null,NEXT=null,LSAY=0,RTRY=0;
var RQ=(function(){try{return new URLSearchParams(location.search).get('room')}catch(e){return null}})();
var RCAP=10000,RMIN=1000,RDAY=1,PW=1000,PL=100,PT=500;
function genCode(){var a='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',c='';for(var i=0;i<5;i++)c+=a[Math.floor(Math.random()*a.length)];return c}
var toastT=null;
function showToast(m,b){var t=$('#toast');if(!t)return;t.textContent=m;t.style.background=b?'var(--bad)':'var(--ok)';t.classList.add('show');clearTimeout(toastT);toastT=setTimeout(function(){t.classList.remove('show')},3000)}
function rmsg(t){var isErr = /غلط|مقدرناش|تالف|ماتكتبش|لازم|خلصت|تنبيه/.test(t); showToast(t, isErr);}
function roomAdd(n){
  var r=S.rm;if(!r||!window.FB)return;
  if(!r.live||Date.now()>=r.end){if(Date.now()-(r.ls||0)>20000)roomSync();return}
  r.p=Math.min(RCAP,(r.p||0)+n);save();FB.roomPts(r.code,r.side,r.p).catch(function(){});
}
function roomSync(cb){
  var r=S.rm;if(!r||!window.FB)return;
  r.ls=Date.now();
  FB.roomGet(r.code).then(function(d){
    if(!d){S.rm=null;save();if(cb)cb();return}
    RMD=d;var mp=r.side===1?d.p1:d.p2;
    if((r.p||0)>mp&&d.end>0&&Date.now()<d.end)FB.roomPts(r.code,r.side,r.p).catch(function(){});
    r.p=Math.max(r.p||0,mp);r.live=!!d.u2&&d.end>0;r.end=d.end;
    if(d.end>0&&Date.now()>=d.end)roomFinish(d);
    else if(!d.u2&&Date.now()-d.t0>864e5){S.rm=null;S.rres={code:r.code,mp:0,op:0,res:'الروم اتقفلت لأن محدّش دخلها في 24 ساعة',on:''}}
    save();if(cb)cb(d);
  }).catch(function(){if(cb)cb(RMD)});
}
function roomFinish(d){
  var r=S.rm,me=r.side,mp=Math.max(r.p||0,me===1?d.p1:d.p2),op=me===1?d.p2:d.p1,day=cDay(),res;
  if(!S.rday||S.rday.d!==day)S.rday={d:day,n:0};
  if(mp<RMIN||op<RMIN)res='الروم اتلغت: لازم الاتنين يجمعوا '+RMIN+' نقطة على الأقل علشان تتحسب الجايزة';
  else if(S.rday.n>=RDAY)res='وصلت للحد اليومي للجوايز ('+RDAY+' رومات)، وده علشان الترتيب يفضل عادل';
  else{S.rday.n++;
    if(mp>op){S.coins+=PW;addPts(PW);S.rw=(S.rw||0)+1;res='كسبت! +'+PW+' عملة و+'+PW+' نقطة في الترتيب'}
    else if(mp<op){S.coins+=PL;res='خسرت المرة دي.. +'+PL+' عملة تشجيعية'}
    else{S.coins+=PT;addPts(PT);res='تعادل! +'+PT+' عملة و+'+PT+' نقطة'}}
  S.rres={code:r.code,mp:mp,op:op,res:res,on:me===1?d.n2:d.n1};S.rm=null;save();submit();
}
function roomScr(pre){app.classList.remove('fade-in');void app.offsetWidth;app.classList.add('fade-in');
  if(!S.nick){NEXT=function(){roomScr(pre)};nick();return}
  clearInterval(RT);
  var hd='<div class="hd"><h1>تحدّي صاحب</h1><div>روم 1 ضد 1 • 24 ساعة</div></div>';
  if(!window.FB){
    if(window.FIREBASE_CONFIG&&++RTRY<8){app.innerHTML=hd+'<div class="card">بنحمّل...</div>';setTimeout(function(){roomScr(pre)},600);return}
    app.innerHTML=hd+'<div class="card">الرومات لسه متفعّلتش.</div><div class="sp"></div><button class="btn t" onclick="home()">الرئيسية</button>';return}
  if(S.rm){
    app.innerHTML=hd+'<div id="rm">بنحمّل...</div><div class="sp"></div><button class="btn t" onclick="home()">الرئيسية</button>';
    if(RMD)drawRoom(RMD);roomSync(drawRoom);
    RT=setInterval(function(){if(!$('#rm')){clearInterval(RT);return}roomSync(drawRoom)},15000);return}
  var rr=S.rres;
  app.innerHTML=hd+(rr?'<div class="card"><div class="tag g">نتيجة آخر روم ('+rr.code+')</div><div style="margin-top:8px;line-height:1.8">'+esc(rr.on||'الخصم')+': '+rr.op+' • إنت: '+rr.mp+'<br><b>'+rr.res+'</b></div><button class="btn t" style="margin-top:8px;font-size:14px;min-height:36px" onclick="S.rres=null;save();roomScr()">تمام</button></div>':'')+
  '<div class="card" style="line-height:1.8;font-size:14px"><div class="tag">قواعد الروم</div>• اعمل روم وابعت الكود لصاحبك (لازم يكون في نفس مرحلتك).<br>• بعد ما يدخل بتبدأ 24 ساعة، وكل واحد بيلعب في وقته.<br>• نقاط الروم من الجولات بس، وأقصى نقاط للواحد '+RCAP+'.<br>• الأعلى نقاط بياخد '+PW+' عملة و'+PW+' نقطة في الترتيب.<br>• لازم الاتنين يجمعوا '+RMIN+' نقطة على الأقل، والجايزة لحد '+RDAY+' رومات في اليوم.</div>'+
  (S.rw?'<div class="sm" style="text-align:center">انتصاراتك في الرومات: '+S.rw+'</div>':'')+
  '<button class="btn" onclick="roomMake()">اعمل روم جديدة</button><div class="card"><input id="rc" class="inp" maxlength="5" placeholder="كود الروم" value="'+esc(pre||'')+'" style="direction:ltr;text-transform:uppercase"><div style="margin-top:8px"><button class="btn t" style="width:100%" onclick="roomJoinUi()">ادخل الروم</button></div></div><div id="rmsg" class="sm" style="text-align:center;font-weight:900"></div><div class="sp"></div><button class="btn t" onclick="home()">الرئيسية</button>';
}
function drawRoom(d){
  var r=S.rm,el=$('#rm');
  if(!r){roomScr();return}
  if(!el)return;
  d=d||RMD;if(!d){el.textContent='بنحمّل...';return}
  var me=r.side,mn=me===1?d.n1:d.n2,on=me===1?d.n2:d.n1,mp=Math.max(r.p||0,me===1?d.p1:d.p2),op=me===1?d.p2:d.p1,om=me===1?d.m2:d.m1,mm=me===1?d.m1:d.m2,live=r.live&&Date.now()<r.end,ms=r.end-Date.now();
  var st=!d.u2?'مستني صاحبك يدخل بالكود':(live?'الروم شغالة • باقي '+Math.floor(ms/36e5)+' ساعة و '+Math.floor(ms%36e5/6e4)+' دقيقة':'الروم خلصت');
  function pl(n,p,mine){return'<div class="'+(mine?'me':'')+'" style="padding:6px 8px;border-radius:8px"><div class="row"><b class="sp">'+esc(n)+(mine?' (إنت)':'')+'</b><b>'+p+' / '+RCAP+'</b></div><div class="bar"><i style="width:'+Math.min(100,p/RCAP*100)+'%"></i></div></div>'}
  el.innerHTML='<div class="card" style="text-align:center"><div class="sm">كود الروم</div><div class="big" style="letter-spacing:6px">'+r.code+'</div><div style="font-weight:700">'+st+'</div></div>'+
  '<div class="card" style="display:flex;flex-direction:column;gap:10px">'+pl(mn,mp,true)+(d.u2?pl(on,op,false):'<div class="sm" style="text-align:center">مستني اللاعب التاني...</div>')+'</div>'+
  (d.u2?'<div class="card"><div class="tag">رسايل سريعة</div>'+(om?'<div style="margin:8px 0;font-weight:700">'+esc(on)+': '+QM[om-1]+'</div>':'')+(mm?'<div class="sm">رسالتك: '+QM[mm-1]+'</div>':'')+'<div class="row" style="flex-wrap:wrap;margin-top:8px">'+QM.map(function(q,i){return'<button class="pwb" style="flex:1 1 40%" onclick="roomSay('+(i+1)+')">'+q+'</button>'}).join('')+'</div></div>':'')+
  '<button class="btn" onclick="map()">العب وجمّع نقاط</button><button class="btn t" onclick="roomShare()">ابعت الكود لصاحبك</button>'+(!d.u2?'<button class="btn t" onclick="roomLeave()" style="font-size:14px">اقفل الروم</button>':'');
}
function roomMake(){
  var c=genCode(),d={stage:S.stage,u1:S.uid,n1:S.nick,p1:0,u2:'',n2:'',p2:0,end:0,m1:0,m2:0,t0:Date.now()};
  FB.roomCreate(c,d).then(function(){RMD=null;S.rm={code:c,side:1,live:false,end:0,p:0,ls:0};S.rres=null;save();roomScr()}).catch(function(){rmsg('مقدرناش نعمل الروم، جرّب تاني')});
}
function roomJoinUi(){
  var c=$('#rc').value.trim().toUpperCase();if(c.length<5){rmsg('اكتب كود الروم (5 حروف)');return}
  rmsg('بندخّلك...');
  FB.roomJoin(c,S.uid,S.nick,S.stage).then(function(r){
    if(r.err){rmsg(r.err);return}
    RMD=r.d;S.rm={code:c,side:2,live:true,end:r.d.end,p:0,ls:Date.now()};S.rres=null;save();roomScr();
  }).catch(function(){rmsg('مقدرناش ندخّلك، جرّب تاني')});
}
function roomSay(i){if(!S.rm||Date.now()-LSAY<3000)return;LSAY=Date.now();FB.roomMsg(S.rm.code,S.rm.side,i).then(function(){roomSync(drawRoom)}).catch(function(){})}
function roomShare(){var c=S.rm.code,t='تعالى نتحدّى بعض في تحدّي الأصحاب! كود الروم: '+c+' '+location.href.split('?')[0].split('#')[0]+'?room='+c;window.open('https://wa.me/?text='+encodeURIComponent(t),'_blank')}
function roomLeave(){S.rm=null;RMD=null;save();roomScr()}
/* === محرك المؤثرات الصوتية البرمجي + قوالب الملفات الصوتية بصوت مستر عبدالرحمن ===
   الملفات الصوتية المدعومة تلقائياً (ضع أي ملف منها في فولدر اللعبة وسيعمل فوراً في موضعه):
   - ok.mp3      : إجابة صحيحة في المعركة
   - combo.mp3   : تحقيق كومبو (3 إجابات صح متتالية)
   - bad.mp3     : إجابة خاطئة في المعركة
   - win.mp3     : الفوز بالجولة وهزيمة الزعيم
   - report.mp3  : فتح صفحة تقرير مستوايا
   - welcome.mp3 : الترحيب عند فتح اللعبة
   - gift.mp3    : فتح صندوق هدية سري أو وسام جديد
   - build.mp3   : بناء أو تطوير مبنى في المدينة
   -tax.mp3      : استلام عوائد الخزينة اليومية
   - shield.mp3  : تحطيم درع الزعيم
   - rage.mp3    : دخول الزعيم طور الغضب الأخير
   - pet.mp3     : تدخل المرافق الذكي لمساعدة الطالب
   - police.mp3  : بدء مطاردة الشرطة في رادار اللاعبين
   - cards.mp3   : إنهاء مراجعة البطاقات الذكية (Flashcards)
   - class.mp3   : حفظ ورفع نتائج بطولة الحصة الحية
*/
var AC=null,VP=0.35,VOS={},VOKS={},LAST_VO=0;
var VOICE_SLOTS=['ok','bad','win','report','combo','welcome','gift','build','tax','shield','rage','pet','police','cards','class'];
VOICE_SLOTS.forEach(function(k){
  try{
    var a=new Audio(k+'.mp3');a.preload='auto';a.volume=0.88;
    VOKS[k]=false;
    a.addEventListener('canplaythrough',function(){VOKS[k]=true},{once:true});
    a.onerror=function(){VOKS[k]=false};
    VOS[k]=a;
  }catch(e){VOKS[k]=false}
});
function ac(){if(S.mute)return null;try{if(!AC){var C=window.AudioContext||window.webkitAudioContext;if(!C)return null;AC=new C()}if(AC.state==='suspended')AC.resume();return AC}catch(e){return null}}
function tone(f,t0,d,type,v,f2){var c=ac();if(!c)return;var o=c.createOscillator(),g=c.createGain(),t=c.currentTime+t0;o.type=type||'sine';o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(v||0.2,t+0.02);g.gain.exponentialRampToValueAtTime(0.0001,t+d);o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+d+0.05)}
function noise(t0,d,v,f,q){var c=ac();if(!c)return;var n=Math.floor(c.sampleRate*d),b=c.createBuffer(1,n,c.sampleRate),a=b.getChannelData(0),i;for(i=0;i<n;i++)a[i]=Math.random()*2-1;var s=c.createBufferSource(),fl=c.createBiquadFilter(),g=c.createGain(),t=c.currentTime+t0;s.buffer=b;fl.type='bandpass';fl.frequency.value=f||2000;fl.Q.value=q||0.7;g.gain.setValueAtTime(v||0.2,t);g.gain.exponentialRampToValueAtTime(0.0001,t+d);s.connect(fl);fl.connect(g);g.connect(c.destination);s.start(t)}
function clap(dur){for(var i=0;i<24;i++){var t=Math.random()*dur;noise(t,0.05+Math.random()*0.04,0.14*(1-t/dur*0.7),1400+Math.random()*2200,0.8)}}
function roar(){
  var c=ac();if(!c)return;var t=c.currentTime,o=c.createOscillator(),l=c.createOscillator(),lg=c.createGain(),f=c.createBiquadFilter(),g=c.createGain();
  o.type='sawtooth';o.frequency.setValueAtTime(120,t);o.frequency.exponentialRampToValueAtTime(55,t+0.65);
  l.frequency.value=22;lg.gain.value=14;l.connect(lg);lg.connect(o.frequency);
  f.type='lowpass';f.frequency.setValueAtTime(900,t);f.frequency.exponentialRampToValueAtTime(250,t+0.65);
  g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(0.3,t+0.06);g.gain.exponentialRampToValueAtTime(0.0001,t+0.7);
  o.connect(f);f.connect(g);g.connect(c.destination);o.start(t);l.start(t);o.stop(t+0.75);l.stop(t+0.75);noise(0,0.4,0.1,300,0.6);
}
function playVoice(k,force){
  if(S.mute)return false;
  var now=Date.now();
  if(!force&&now-LAST_VO<2200)return false;
  var key=null;
  if(VOS[k])key=k;
  if(!key||!VOS[key])return false;
  try{
    Object.keys(VOS).forEach(function(x){if(VOS[x]&&!VOS[x].paused){VOS[x].pause();VOS[x].currentTime=0}});
    VOS[key].currentTime=0;
    var p=VOS[key].play();
    if(p&&p.then){p.then(function(){LAST_VO=Date.now()}).catch(function(){VOKS[key]=false})}
    else LAST_VO=now;
    return true;
  }catch(e){return false}
}
/* 1. رنة خفيفة للأزرار والإجابات السريعة */
function ding(){tone(880,0,0.12,'triangle',0.16);tone(1320,0.09,0.18,'triangle',0.14)}
/* 2. صوت إجابة صحيحة في المعركة (أو كومبو) */
function sfxOk(combo){
  if(S.mute)return;
  if(combo){
    tone(587,0,0.1,'triangle',0.18);tone(880,0.08,0.12,'triangle',0.18);tone(1175,0.16,0.22,'triangle',0.2);
    if(!playVoice('combo',true))playVoice('ok',true);
    return;
  }
  ding();
  if(Math.random()<VP)playVoice('ok',false);
}
/* 3. صوت إجابة خاطئة في المعركة (مع منع تكرار الصوت في الأخطاء السريعة) */
function sfxBad(quiet){
  if(S.mute)return;
  if(quiet){tone(240,0,0.14,'sawtooth',0.14,160);tone(170,0.12,0.2,'sawtooth',0.14,120);return}
  roar();
  playVoice('bad',false);
}
/* 4. صوت الفوز النهائي بالجولة وهزيمة الزعيم فقط */
function sfxWin(){
  if(S.mute)return;
  clap(1.6);
  [523,659,784,1047].forEach(function(f,i){tone(f,i*0.11,0.24,'triangle',0.17)});
  playVoice('win',true);
}
/* 5. صوت رنين العملات الذهبية والخزينة (بدون تصفيق أو صوت معركة) */
function sfxCoins(){
  if(S.mute)return;
  [1047,1319,1568,2093].forEach(function(f,i){tone(f,i*0.065,0.16,'sine',0.16)});
  playVoice('tax',false);
}
/* 6. صوت بناء وتطوير المباني في المدينة (طرقات تعمير متصاعدة) */
function sfxBuild(){
  if(S.mute)return;
  noise(0,0.06,0.16,900,1.2);
  noise(0.12,0.06,0.16,1200,1.2);
  [330,440,554,659,880].forEach(function(f,i){tone(f,0.18+i*0.07,0.15,'triangle',0.17)});
  playVoice('build',true);
}
/* 7. صوت فتح صندوق هدية سري أو وسام جديد (نغمة الكنز السحري) */
function sfxChest(){
  if(S.mute)return;
  [523,659,784,988,1175,1568].forEach(function(f,i){tone(f,i*0.075,0.22,'triangle',0.16)});
  playVoice('gift',true);
}
/* 8. صوت تحطيم درع الزعيم (انكسار البلور والطاقة) */
function sfxShieldBreak(){
  if(S.mute)return;
  noise(0,0.28,0.25,2600,0.9);
  tone(920,0,0.15,'sawtooth',0.18,320);
  tone(1240,0.06,0.2,'triangle',0.16,440);
  playVoice('shield',true);
}
/* 9. صوت إنذار دخول الزعيم طور الغضب الأخير (Rage Mode) */
function sfxRage(){
  if(S.mute)return;
  tone(160,0,0.28,'sawtooth',0.22,290);
  tone(160,0.3,0.32,'sawtooth',0.22,330);
  playVoice('rage',true);
}
/* 10. صوت المرافق الذكي (زقزقة/قفزة لطيفة) */
function sfxPet(){
  if(S.mute)return;
  tone(740,0,0.09,'sine',0.16,1100);
  tone(1100,0.09,0.14,'triangle',0.16,1480);
  playVoice('pet',false);
}
/* 11. صوت قلب البطاقة الذكية (حركة ورق خفيفة) */
function sfxFlip(){
  if(S.mute)return;
  noise(0,0.05,0.1,1800,1.4);
  tone(660,0.02,0.08,'sine',0.1,880);
}
/* 12. صوت إنهاء مراجعة البطاقات الذكية */
function sfxCardsDone(){
  if(S.mute)return;
  [587,740,880,1175].forEach(function(f,i){tone(f,i*0.09,0.2,'triangle',0.16)});
  playVoice('cards',true);
}
/* 13. صوت صفارة الشرطة وبدء المطاردة في الرادار */
function sfxSiren(){
  if(S.mute)return;
  tone(650,0,0.18,'sine',0.16,960);
  tone(960,0.18,0.18,'sine',0.16,650);
  tone(650,0.36,0.18,'sine',0.16,960);
  playVoice('police',false);
}
/* 14. صوت حفظ ورفع بطولة الحصة الحية */
function sfxClassEnd(){
  if(S.mute)return;
  clap(1.2);
  [440,554,659,880].forEach(function(f,i){tone(f,i*0.1,0.22,'triangle',0.17)});
  if(!playVoice('class',true))playVoice('win',true);
}
function sfxReport(){if(S.mute)return;tone(523,0,0.12,'triangle',0.14);tone(659,0.1,0.16,'triangle',0.14);playVoice('report',true)}
function spk(){return S.mute?'<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z" fill="#6B4A3A"/><path d="M16 9l5 6M21 9l-5 6" stroke="#7A3B3B" stroke-width="2" stroke-linecap="round"/></svg>':'<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z" fill="#2F5F5A"/><path d="M16 9c1.6 1.6 1.6 4.4 0 6M18.5 6.5c3 3 3 8 0 11" fill="none" stroke="#2F5F5A" stroke-width="2" stroke-linecap="round"/></svg>'}
function toggleSnd(r){S.mute=!S.mute;save();if(r){var b=$('#mb');if(b)b.innerHTML=spk()}else home()}
var CSAVE_AT=0;
function genRC(){var a='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',c='',b=new Uint8Array(10),i;try{crypto.getRandomValues(b)}catch(e){for(i=0;i<10;i++)b[i]=Math.floor(Math.random()*256)}for(i=0;i<10;i++)c+=a[b[i]%32];return c}
function fmtRC(c){return c?c.slice(0,5)+'-'+c.slice(5):''}
function snap(){return JSON.stringify({v:1,u:S.uid,nick:S.nick,stage:S.stage,grade:S.grade,coins:S.coins,max:S.max,stars:S.stars,inv:S.inv,own:S.own,eq:S.eq,rw:S.rw||0,crowns:S.crowns||0,streak:S.streak,last:S.last,wk:S.wk,seen:S.seen,mute:!!S.mute,claim:S.claim||0,dp:S.dp||null,ev:S.ev||null,bdg:(S.bdg||[]).slice(0,30),eqBdg:S.eqBdg||'',role:S.role||'police',city:S.city||{house:1},cTax:S.cTax||0,ver:S.ver||'',clsCodes:(S.clsCodes||[]).slice(0,20),sbOk:S.sbOk||0,spkOk:S.spkOk||0,psgOk:S.psgOk||0,raidsOk:S.raidsOk||0,petFed:S.petFed||0,aq:(S.aq||[]).slice(0,10).map(function(x){return{id:x.id,q:String(x.q).slice(0,60)}}),dm:S.dm||null,sk:S.sk||null,t0:S.t0||0,mis:(S.mis||[]).slice(0,40),ts:S.ts||{},gifts:(S.gifts||[]).slice(0,50),dc:S.dc||null,survBest:S.survBest||0,cert:S.cert||null,dhp:Math.max(0,Math.min(3,Number(S.dhp)||0)),hpWaitUntil:S.hpWaitUntil||0,lastRevHeartAt:S.lastRevHeartAt||0,statsHelp:S.statsHelp||0,statsPet:S.statsPet||0,statsRevFixed:S.statsRevFixed||0,statsOk:S.statsOk||0,statsOkHelp:S.statsOkHelp||0,vault:(S.vault||[]).slice(0,5),cityTutDone:S.cityTutDone?1:0,hmGuide:S.hmGuide?1:0,clsMe:S.clsMe||null,clsCr:S.clsCr||null,watchedVocab:(S.watchedVocab||[]).slice(0,120),studiedUnits:(S.studiedUnits||[]).slice(0,120),saidW:S.saidW||null,prog_p:S.prog_p||null,prog_m:S.prog_m||null,prog_s:S.prog_s||null})}
function cloudSave(force){
  if(!window.FB||!FB.saveSet||!S.uid)return Promise.resolve();
  var now=Date.now();if(!force&&now-CSAVE_AT<60000)return Promise.resolve();
  CSAVE_AT=now;if(!S.rc)S.rc=genRC();
  return FB.saveSet(S.rc,{d:snap(),u:S.uid}).then(function(){S.rcOk=1;S.rcAt=Date.now();save()}).catch(function(){if(!S.rcOk)S.rc=null;save()});
}
function rcCopy(){try{navigator.clipboard.writeText(fmtRC(S.rc)).then(function(){rmsg('اتنسخ')}).catch(function(){rmsg('انسخه يدويًا')})}catch(e){rmsg('انسخه يدويًا')}}
function rcWA(){window.open('https://wa.me/?text='+encodeURIComponent('كود استرجاع تقدمي في تحدّي الأصحاب: '+fmtRC(S.rc)),'_blank')}
function saveScr(){
  S.rcSeen=1;save();
  var back=S.stage?'home()':'stageScr()',hd='<div class="hd"><h1>حفظ التقدم</h1><div>ارجّع تقدمك لو غيّرت الموبايل</div></div>';
  if(!window.FB){app.innerHTML=hd+'<div class="card">الميزة دي لسه متفعّلتش.</div><div class="sp"></div><button class="btn t" onclick="'+back+'">رجوع</button>';return}
  var mine=S.rc&&S.rcOk?'<div class="card" style="text-align:center"><div class="sm">كود الاسترجاع بتاعك</div><div class="big" style="font-size:30px;letter-spacing:3px;direction:ltr">'+fmtRC(S.rc)+'</div><div class="sm">آخر حفظ: '+(S.rcAt?new Date(S.rcAt).toLocaleString('ar-EG',{hour:'numeric',minute:'2-digit',day:'numeric',month:'numeric'}):'-')+'</div><div style="font-size:13px;line-height:1.7;margin-top:6px">اكتبه أو صوّره، ومتبعتوش لحد. أي حد معاه الكود يقدر يدخل بتقدمك.</div><div class="row" style="margin-top:8px"><button class="btn t sp" onclick="rcCopy()">نسخ الكود</button><button class="btn t sp" onclick="rcWA()">ابعته لنفسك</button></div><button class="btn" style="width:100%;margin-top:8px;font-size:15px" onclick="cloudSave(true).then(saveScr)">احفظ دلوقتي</button></div>':'<div class="card" style="text-align:center"><div style="font-size:14px;line-height:1.7">لسه محفوظش تقدمك على النت.</div><button class="btn" style="margin-top:8px" onclick="cloudSave(true).then(saveScr)">احفظ تقدمي واعمل كود</button></div>';
  app.innerHTML=hd+mine+'<div class="card"><div class="tag">عندك كود استرجاع؟</div><input id="rcin" class="inp" maxlength="12" placeholder="XXXXX-XXXXX" style="direction:ltr;margin-top:8px;text-transform:uppercase"><button class="btn t" style="width:100%;margin-top:8px" onclick="rcRestore()">استرجع تقدمي</button><div style="font-size:12px;margin-top:6px">الاسترجاع بيستبدل التقدم اللي على الجهاز ده.</div></div><div id="rmsg" class="sm" style="text-align:center;font-weight:900"></div><div class="sp"></div><button class="btn t" onclick="'+back+'">رجوع</button>';
}
function rcRestore(){
  var c=$('#rcin').value.toUpperCase().replace(/[^A-Z0-9]/g,'');
  if(c.length!==10){rmsg('اكتب الكود كامل (10 حروف وأرقام)');return}
  rmsg('بندوّر...');
  FB.saveGet(c).then(function(r){
    if(!r){rmsg('الكود غلط أو مش موجود');return}
    var o;try{o=JSON.parse(r.d)}catch(e){rmsg('الكود تالف');return}
    if(!o||o.v!==1||!o.u){rmsg('الكود تالف');return}
    if(!confirm('هيستبدل تقدمك على الجهاز ده بالتقدم المحفوظ. تكمل؟'))return;
    var n=function(x){return Number(x)||0},iv=o.inv||{};
    S={coins:n(o.coins),max:Math.max(1,Math.min(40,n(o.max))),stars:o.stars&&typeof o.stars==='object'?o.stars:{},inv:{fifty:n(iv.fifty),time:n(iv.time),sc:n(iv.sc)},own:o.own&&o.own.ch&&o.own.col&&o.own.th?(function(){o.own.pet=o.own.pet||['owl'];return o.own})():{ch:['blob'],col:['c0'],th:['t0'],pet:['owl']},eq:o.eq&&o.eq.ch?(function(){o.eq.pet=o.eq.pet||'owl';return o.eq})():{ch:'blob',col:'c0',th:'t0',pet:'owl'},rw:n(o.rw),crowns:n(o.crowns),streak:n(o.streak),last:String(o.last||''),wk:o.wk&&typeof o.wk==='object'?{k:n(o.wk.k),p:n(o.wk.p)}:undefined,seen:Array.isArray(o.seen)?o.seen:[],mute:!!o.mute,claim:n(o.claim),ev:(o.ev&&typeof o.ev==='object')?{ck:n(o.ev.ck),b:o.ev.b?1:0}:undefined,bdg:Array.isArray(o.bdg)?o.bdg.filter(function(x){return typeof x==='string'&&x.length<20}).slice(0,30):[],eqBdg:o.eqBdg?String(o.eqBdg).slice(0,20):'',role:o.role?String(o.role).slice(0,15):'police',city:(o.city&&typeof o.city==='object')?o.city:{house:1},cTax:n(o.cTax),ver:o.ver?String(o.ver).slice(0,20):'',clsCodes:Array.isArray(o.clsCodes)?o.clsCodes.slice(0,20):[],sbOk:n(o.sbOk),spkOk:n(o.spkOk),psgOk:n(o.psgOk),raidsOk:n(o.raidsOk),petFed:n(o.petFed),aq:Array.isArray(o.aq)?o.aq.filter(function(x){return x&&typeof x.id==='string'&&x.id.length<40}).slice(0,10).map(function(x){return{id:x.id,q:String(x.q||'').slice(0,60),a:'',nw:false}}):[],dm:(o.dm&&typeof o.dm==='object'&&Array.isArray(o.dm.list)&&o.dm.c)?o.dm:undefined,sk:(o.sk&&typeof o.sk==='object')?{n:n(o.sk.n),last:n(o.sk.last),m:Array.isArray(o.sk.m)?o.sk.m:[]}:undefined,t0:n(o.t0),dp:(o.dp&&typeof o.dp==='object')?{d:n(o.dp.d),raw:n(o.dp.raw),rounds:n(o.dp.rounds),cr:n(o.dp.cr),chest:n(o.dp.chest)}:undefined,mis:Array.isArray(o.mis)?o.mis.filter(function(x){return typeof x==='string'&&x.length<20}).slice(0,40):[],ts:(o.ts&&typeof o.ts==='object')?o.ts:{},nick:o.nick?String(o.nick).slice(0,14):undefined,stage:o.stage==='p'?'p':(o.stage==='s'?'s':(o.stage==='m'?'m':undefined)),grade:n(o.grade),uid:String(o.u).slice(0,40),rc:c,rcOk:1,rcAt:Date.now(),rcSeen:1,reg:1,gifts:Array.isArray(o.gifts)?o.gifts.filter(function(x){return typeof x==='string'&&x.length<30}).slice(0,50):[],dc:(o.dc&&typeof o.dc==='object')?o.dc:null,survBest:n(o.survBest),cert:(o.cert&&typeof o.cert==='object')?o.cert:null,dhp:(o.dhp===undefined||o.dhp===null)?3:Math.max(0,Math.min(3,n(o.dhp))),hpWaitUntil:n(o.hpWaitUntil),lastRevHeartAt:n(o.lastRevHeartAt),statsHelp:n(o.statsHelp),statsPet:n(o.statsPet),statsRevFixed:n(o.statsRevFixed),statsOk:n(o.statsOk),statsOkHelp:n(o.statsOkHelp),vault:Array.isArray(o.vault)?o.vault.filter(function(x){return x===1||x===3||x===5}):[],cityTutDone:o.cityTutDone?1:0,hmGuide:o.hmGuide?1:0,clsMe:(o.clsMe&&typeof o.clsMe==='object')?o.clsMe:{},clsCr:(o.clsCr&&typeof o.clsCr==='object')?o.clsCr:{},watchedVocab:Array.isArray(o.watchedVocab)?o.watchedVocab.slice(0,120).map(String):[],studiedUnits:Array.isArray(o.studiedUnits)?o.studiedUnits.slice(0,120).map(String):[],saidW:(o.saidW&&typeof o.saidW==='object')?o.saidW:{},ytLinks:(S.ytLinks&&typeof S.ytLinks==='object')?S.ytLinks:{},prog_p:o.prog_p||null,prog_m:o.prog_m||null,prog_s:o.prog_s||null};
    save();applyTheme();CSAVE_AT=Date.now();
    if(!S.stage)stageScr();else if(!S.grade)gradeScr();else if(!S.nick)nickReq();else home();
  }).catch(function(){rmsg('مقدرناش نوصل للكود، جرّب تاني')});
}
/* v8: كل النقاط بكامل قيمتها ١٠٠٪ طوال اليوم (DRATE = 1 دائماً، بلا حد 3000/6000).
   تبقى مضاعفة أول 10 جولات (×2)، والصندوق الذهبي يُفتح عند كل 2500 نقطة لعب يومية. */
var DCAP=[3000,6000],DRATE=[1,1,1],DEARLY=10,DMULT=2,DCHEST=200,DCHEST_PTS=200,DCHEST_EVERY=2500,DCH=0;
function dayState(){var d=cDay();if(!S.dp||S.dp.d!==d)S.dp={d:d,raw:0,rounds:0,cr:0,chest:0};return S.dp}
function creditPts(raw){
  raw=Math.max(0,Number(raw)||0);
  var D=dayState(),m=D.rounds<DEARLY?DMULT:1,cred=Math.round(raw*DRATE[0]*m);
  D.raw+=raw;D.cr+=cred;addPts(cred);
  var n=Math.floor(D.raw/DCHEST_EVERY),had=Number(D.chest)||0;
  if(n>had){
    var k=n-had;D.chest=n;S.coins+=DCHEST*k;addPts(DCHEST_PTS*k);D.cr+=DCHEST_PTS*k;DCH=k;save();
    /* في المعركة الرئيسية الرسالة تظهر داخل نتيجة السؤال (pick يصفّر DCH)، وفي باقي الأنماط تظهر كإشعار */
    setTimeout(function(){if(!DCH)return;var z=DCH;DCH=0;try{sfxChest()}catch(e){}showToast('🎁 الصندوق الذهبي اليومي! +'+(DCHEST*z)+' عملة و+'+(DCHEST_PTS*z)+' نقطة ترتيب')},60);
  }
  return cred;
}
function dayRoundDone(){var D=dayState();if(D.rounds===0)streakTouch();D.rounds++;if(S.fresh)S.fresh=0;save()}
function dayCard(){
  var D=dayState(),left=DEARLY-D.rounds,n=Number(D.chest)||0,into=Math.max(0,Math.min(DCHEST_EVERY,D.raw-n*DCHEST_EVERY)),rem=Math.max(0,DCHEST_EVERY-into);
  return'<div class="card"><div class="tag g">هدف اليوم 🎯</div>'+
  '<div style="background:linear-gradient(135deg,#2F6B4A,#1B432C);color:#FFE9B8;border:2px solid #FFD700;border-radius:12px;padding:8px 10px;margin-top:8px;font-weight:900;font-size:13.5px;line-height:1.8;text-align:center">🎉 كل نقاطك وعملاتك تتحسب بكامل قوتها ١٠٠٪ طوال اليوم بدون أي خصم!</div>'+
  '<div class="row" style="margin-top:8px"><span class="sm">🎁 الصندوق الذهبي</span><div class="bar"><i style="width:'+Math.min(100,into/DCHEST_EVERY*100)+'%"></i></div><span class="sm">'+into+' / '+DCHEST_EVERY+'</span></div>'+
  '<div style="font-size:14px;line-height:1.8;margin-top:6px">نقاط ترتيبك النهاردة: <b>'+D.cr+'</b> • قيمة نقاطك دلوقتي: <b>١٠٠٪ كاملة</b>'+
  (left>0?'<br><span class="sm">🔥 أول '+left+' جولة النهاردة نقاطها ×'+DMULT+'</span>':'')+
  '<br><span class="sm">باقي '+rem+' نقطة للصندوق الذهبي اليومي (+'+DCHEST+' عملة و+'+DCHEST_PTS+' نقطة ترتيب)</span>'+
  (n>0?'<br><span class="sm">✅ فتحت '+n+' صندوق ذهبي النهاردة — وكل '+DCHEST_EVERY+' نقطة بتفتح صندوق جديد!</span>':'')+
  '</div></div>';
}
var VOICE=null,HASV=false;
function loadVoices(){try{var v=speechSynthesis.getVoices()||[],en=v.filter(function(x){return/^en/i.test(x.lang)});HASV=en.length>0;VOICE=en.filter(function(x){return/en[-_]US/i.test(x.lang)})[0]||en.filter(function(x){return/en[-_]GB/i.test(x.lang)})[0]||en[0]||null}catch(e){HASV=false}}
try{if('speechSynthesis' in window){loadVoices();speechSynthesis.onvoiceschanged=loadVoices}}catch(e){}
function speak(t){
  if(!('speechSynthesis' in window))return false;
  try{speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(t);u.lang=VOICE?VOICE.lang:'en-US';if(VOICE)u.voice=VOICE;u.rate=0.8;u.pitch=1;u.volume=1;speechSynthesis.speak(u);return true}catch(e){return false}
}
function speakQ(){var q=G&&G.qs[G.i];if(q&&q[7])speak(q[7])}
function lsBtn(){return'<div style="text-align:center;margin:10px 0"><button class="btn" style="display:inline-flex;gap:10px;align-items:center;font-size:20px" onclick="speakQ()"><svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z" fill="#FFE9B8"/><path d="M16 9c1.6 1.6 1.6 4.4 0 6M18.5 6.5c3 3 3 8 0 11" fill="none" stroke="#FFE9B8" stroke-width="2" stroke-linecap="round"/></svg><span>اسمع الكلمة</span></button></div>'}
var CATS={sb:'gram',syn:'voc',er:'fix',tf:'voc',ck:'clock',v:'voc',tr:'voc',ar:'voc',g:'gram',w:'fix',sp:'spell',lm:'listen',lw:'listen',lp:'listen',mc:'gram',st:'voc'};
function misRef(q){if(q[8])return q[8];var i=Q.indexOf(q);return i>=0?'q:'+i:null}
function misAdd(q){var r=misRef(q);if(!r)return;S.mis=(S.mis||[]).filter(function(x){return x!==r});S.mis.unshift(r);if(S.mis.length>40)S.mis.length=40}
function misDel(q){var r=misRef(q);if(!r||!S.mis)return;S.mis=S.mis.filter(function(x){return x!==r})}
function tsAdd(q,ok){var c=CATS[q[5]];if(!c)return;S.ts=S.ts||{};var a=S.ts[c]||(S.ts[c]=[0,0]);a[1]++;if(ok)a[0]++;if(a[1]>300){a[0]=Math.round(a[0]/2);a[1]=150}}
function resolveRef(r){
  var p=String(r).split(':');
  if(p[0]==='sb')return mkSentQ(+p[1]);
  if(p[0]==='q'){var q=Q[+p[1]];return q&&q[6]===(S.stage||'m')?q:null}
  if(p[0]==='w'&&typeof WORDS!=='undefined'){var L=getStageWords(),i=+p[1];if(!L||!L[i])return null;var w=mkWord(L,i,p[2]);w[8]='w:'+i+':'+w[5];return w}
  return null;
}
function startReview(){
  var pick6=shuffle((S.mis||[]).slice(0,12)).slice(0,6),qs=[];
  pick6.forEach(function(r){var q=resolveRef(r);if(q)qs.push(q);else S.mis=S.mis.filter(function(x){return x!==r})});
  if(!qs.length){save();home();return}
  var n=qs.length,mx=Math.max(1,Math.ceil(n*0.6));
  G={lv:1,tier:0,n:n,T:13,qs:qs,i:0,h:S.dhp>0?S.dhp:1,mx:mx,mhp:mx,earned:0,combo:0,ok:0,bad:[],left:13,done:false,rev:true};show();
}
var SKILL_META=[
  {k:'voc',n:'الكلمات والمفردات (Vocabulary)',tip:'راجع كلمات الوحدات والعب جولات أكتر لتثبيت المعاني.'},
  {k:'gram',n:'القواعد والجرامر (Grammar)',tip:'ركّز في تلميحات مستر عبدالرحمن بعد كل سؤال قواعد.'},
  {k:'spell',n:'الإملاء والكتابة (Spelling)',tip:'اقرأ الكلمة بالحروف بصوت عالي قبل ما تختار الإملاء الصح.'},
  {k:'listen',n:'الاستماع والنطق (Listening)',tip:'شغّل الصوت واسمع الكلمة مرتين قبل الاختيار.'},
  {k:'fix',n:'اكتشاف الأخطاء (Find Mistake)',tip:'اقرأ الجملة كاملة وركّز في الفاعل وزمن الفعل.'},
  {k:'clock',n:'قراءة الساعة (Telling Time)',tip:'تذكّر: العقرب الصغير للساعات والكبير للدقائق.'}
];
function reportScr(){
  app.classList.remove('fade-in');void app.offsetWidth;app.classList.add('fade-in');
  sfxReport();
  var ts=S.ts||{},totOk=0,totAll=0,best=null,weak=null;
  var skillRows=SKILL_META.map(function(m){
    var a=ts[m.k]||[0,0],ok=a[0]||0,all=a[1]||0;
    totOk+=ok;totAll+=all;
    var pct=all>0?Math.round(ok/all*100):0;
    if(all>=3){
      if(!best||pct>best.pct)best={n:m.n,pct:pct};
      if(!weak||pct<weak.pct)weak={n:m.n,pct:pct,tip:m.tip};
    }
    var col=all===0?'#9A8566':(pct>=80?'#2F6B4A':(pct>=55?'#C9973F':'#B23A3A'));
    var badge=all===0?'لسه مجربتش':(pct>=80?'ممتاز 🌟':(pct>=55?'جيد 👍':'محتاج تركيز 💪'));
    return '<div style="margin-top:10px">'+
      '<div class="row"><span class="sp" style="font-weight:900;font-size:14px">'+m.n+'</span>'+
      '<span class="sm" style="color:'+col+'">'+badge+(all>0?' ('+pct+'%)':'')+'</span></div>'+
      '<div class="bar" style="margin-top:4px"><i style="width:'+(all>0?pct:0)+'%;background:'+col+'"></i></div>'+
      '<div class="sm" style="margin-top:2px;font-size:11px">'+(all>0?'جاوبت صح '+ok+' من '+all+' سؤال':'العب جولات عشان نقيس مستواك في المهارة دي')+'</div>'+
    '</div>';
  }).join('');
  var ovPct=totAll>0?Math.round(totOk/totAll*100):0;
  var totStars=0;Object.keys(S.stars||{}).forEach(function(k){totStars+=(S.stars[k]||0)});
  var misCnt=(S.mis||[]).length;
  var mrMsg='';
  if(totAll<5){
    mrMsg='أهلاً يا بطل! العب كام جولة الأول في الخريطة أو تدريبات المنهج عشان أقدر أحلل مستواك وأقولك نقاط قوتك والمهارات اللي محتاجة تركيز.';
  }else{
    mrMsg='دقتك العامة <b>'+ovPct+'%</b> ('+totOk+' صح من '+totAll+'). ';
    if(best)mrMsg+='أقوى مهارة عندك هي <b>'+best.n+'</b>! ';
    if(weak&&weak.pct<75)mrMsg+='<br>نصيحتي ليك: ركّز شوية على <b>'+weak.n+'</b> — '+weak.tip;
    else mrMsg+='<br>مستواك متوازن ورائع في كل المهارات، استمر يا بطل!';
  }
  function statBox(lbl,val,sub){
    return '<div class="card" style="text-align:center;padding:10px 6px"><div class="sm">'+lbl+'</div><div class="big" style="font-size:24px;margin:2px 0">'+val+'</div><div class="sm" style="font-size:11px">'+sub+'</div></div>';
  }
  app.innerHTML='<div class="hd"><h1>تقرير مستوايا 📊</h1><div>تحليل شامل لنقاط قوتك وأدائك في الإنجليزي</div></div>'+
    '<div class="card row" style="align-items:flex-start">'+misterImg(ovPct>=70?'c':'h',58)+
      '<div class="sp"><div class="tag g" style="margin-bottom:6px">تقييم مستر عبدالرحمن</div><div style="font-size:14px;line-height:1.7;font-weight:700">'+mrMsg+'</div></div>'+
    '</div>'+
    '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">'+
      statBox('دقة الإجابات',ovPct+'%','صح '+totOk+' من '+totAll)+
      statBox('نجوم الخريطة',totStars+' / 120','وصلت للجولة '+S.max+' من 40')+
      statBox('سلسلة الالتزام',skAlive()+' يوم','اللعب اليومي المتواصل')+
      statBox('أخطاء للمراجعة',misCnt+' سؤال',misCnt>0?'ادخل جولة التصحيح':'سجلك خالي من الأخطاء!')+
    '</div>'+
    '<div class="card"><div class="tag">إتقان المهارات</div>'+skillRows+'</div>'+
    transCardHtml()+
    '<button class="btn" style="background:linear-gradient(135deg,#7A3B3B,#4A1C1C);border-color:#FFD700" onclick="badgesScr()">🏅 قاعة الأوسمة والإنجازات ('+(S.bdg||[]).length+' / '+BADGES.length+' وسام)</button>'+
    (S.cert?'<button class="btn" style="background:linear-gradient(135deg,#C9973F,#8A5A1E);border-color:#FFE9B8" onclick="certScr()">🎓 شهادة تقدير الأسبوع (المركز '+['الأول 🥇','الثاني 🥈','الثالث 🥉'][(S.cert.rk||1)-1]+')</button>':'')+
    (mapDone()?'<button class="btn" style="background:linear-gradient(135deg,#2F5F5A,#1B3B38);border-color:#C9973F" onclick="certMap()">👑 شهادة ختم الخريطة (٢٠ جولة)</button>':'')+
    (misCnt>0?'<button class="btn" onclick="startReview()">🛠️ صلّح أخطاءك دلوقتي ('+misCnt+' سؤال)</button>':'')+
    bnav('rep');
}
var BADGES=[
  {id:'b_boss1',ic:'⚔️',n:'صائد الوحوش',d:'اهزم أول زعيم في الخريطة (الجولة 5)',r:100,prog:function(){return [Math.min(5,S.max>5?5:(S.stars&&S.stars[5]?5:Math.max(0,S.max-1))),5]}},
  {id:'b_voc50',ic:'🦉',n:'دحيح الكلمات',d:'جاوب 50 سؤال كلمات ومفردات صح',r:120,prog:function(){var v=(S.ts&&S.ts.voc)?S.ts.voc[0]:0;return [Math.min(50,v),50]}},
  {id:'b_gram40',ic:'📐',n:'ملك الجرامر',d:'جاوب 40 سؤال قواعد وجرامر صح',r:120,prog:function(){var v=(S.ts&&S.ts.gram)?S.ts.gram[0]:0;return [Math.min(40,v),40]}},
  {id:'b_lis25',ic:'🎧',n:'أذن ذهبية',d:'جاوب 25 سؤال استماع ونطق صح',r:100,prog:function(){var v=(S.ts&&S.ts.listen)?S.ts.listen[0]:0;return [Math.min(25,v),25]}},
  {id:'b_sp25',ic:'✍️',n:'عبقري الإملاء',d:'جاوب 25 سؤال إملاء (Spelling) صح',r:100,prog:function(){var v=(S.ts&&S.ts.spell)?S.ts.spell[0]:0;return [Math.min(25,v),25]}},
  {id:'b_surv15',ic:'⚡',n:'برق النجاة',d:'حقق 15 إجابة صح في جولة تحدي النجاة (60ث)',r:150,prog:function(){var v=S.survBest||0;return [Math.min(15,v),15]}},
  {id:'b_dc5',ic:'🎯',n:'قناص الحلبة',d:'اقفل حلبة التحدي اليومية بالعلامة الكاملة (5/5)',r:150,prog:function(){var v=(S.dc&&S.dc.ok===5)?5:((S.dc&&S.dc.ok)||0);return [Math.min(5,v),5]}},
  {id:'b_sk7',ic:'🔥',n:'بطل الالتزام',d:'حافظ على سلسلة اللعب 7 أيام متتالية',r:200,prog:function(){var v=Math.max(skAlive(),(S.sk&&S.sk.m&&S.sk.m.indexOf(7)>=0)?7:0);return [Math.min(7,v),7]}},
  {id:'b_stars30',ic:'🌟',n:'جامع النجوم',d:'اجمع 30 نجمة في خريطة المغامرات',r:150,prog:function(){var v=totStarsCount();return [Math.min(30,v),30]}},
  {id:'b_room1',ic:'🤝',n:'المتحدي الشجاع',d:'اكسب تحدي روم (1 ضد 1) أمام صاحبك',r:150,prog:function(){var v=S.rw||0;return [Math.min(1,v),1]}},
  {id:'b_gold',ic:'🛡️',n:'فارس الدوري الذهبي',d:'اوصل لـ 3000 نقطة أسبوعية (الدوري الذهبي)',r:200,prog:function(){var v=wkPts();return [Math.min(3000,v),3000]}},
  {id:'b_sb20',ic:'🧩',n:'مهندس الجمل',d:'ركّب 20 جملة إنجليزية صحيحة في تحدي تركيب الجمل',r:150,prog:function(){var v=S.sbOk||0;return [Math.min(20,v),20]}},
  {id:'b_king20',ic:'👑',n:'قاهر العالم الأول',d:'اختم أول 20 جولة في خريطة المغامرات',r:300,prog:function(){var v=mapDone()?20:Math.min(19,S.max||1);return [v,20]}},
  {id:'b_emp40',ic:'⚡',n:'إمبراطور الأساطير',d:'اختم جميع الـ 40 جولة في العالم الثاني وأراضي الأساطير',r:500,prog:function(){var v=mapDone40()?40:Math.min(39,S.max||1);return [v,40]}},
  {id:'b_spk15',ic:'🎙️',n:'المتحدث الفصيح',d:'انطق 15 كلمة أو جملة إنجليزية نطقاً صحيحاً بالمايك',r:180,prog:function(){var v=S.spkOk||0;return [Math.min(15,v),15]}},
  {id:'b_psg5',ic:'🕵️‍♂️',n:'محقق القطعة الذكي',d:'اقفل 5 قطع قراءة تفاعلية في نمط محقق القطعة',r:180,prog:function(){var v=S.psgOk||0;return [Math.min(5,v),5]}},
  {id:'b_code3',ic:'🔑',n:'صائد الأكواد',d:'افتح 3 أكواد هدايا سرية من مستر عبدالرحمن',r:500,prog:function(){var v=(S.gifts||[]).length;return [Math.min(3,v),3]}}
];
function bdgCheck(){
  S.bdg=S.bdg||[];
  var unlocked=[];
  BADGES.forEach(function(b){
    if(S.bdg.indexOf(b.id)>=0)return;
    var p=b.prog();
    if(p[0]>=p[1]){
      S.bdg.push(b.id);
      S.coins+=b.r;
      addPts(Math.round(b.r/2));
      if(!S.eqBdg)S.eqBdg=b.id;
      unlocked.push('🏅 فتحت وسام «'+b.n+'» (+'+b.r+' عملة!)');
    }
  });
  if(unlocked.length){save();setTimeout(sfxChest,250)}
  return unlocked.join(' • ');
}
function eqBdgTitle(){
  if(!S.eqBdg)return '';
  var b=BADGES.filter(function(x){return x.id===S.eqBdg})[0];
  return b?(b.ic+' '+b.n):'';
}
function setEqBdg(id){
  S.bdg=S.bdg||[];
  if(S.bdg.indexOf(id)<0)return;
  S.eqBdg=(S.eqBdg===id)?'':id;
  save();badgesScr();
  if(S.eqBdg)rmsg('تم تفعيل اللقب جنب اسمك! 🏅');
}
function badgesScr(){
  app.classList.remove('fade-in');void app.offsetWidth;app.classList.add('fade-in');
  var newMsg=bdgCheck();
  S.bdg=S.bdg||[];
  var cnt=S.bdg.length,tot=BADGES.length,pct=Math.round(cnt/tot*100);
  var cards=BADGES.map(function(b){
    var has=S.bdg.indexOf(b.id)>=0;
    var p=b.prog(),cur=has?p[1]:p[0],mx=p[1],bpct=Math.min(100,Math.round(cur/mx*100));
    var isEq=(S.eqBdg===b.id);
    return '<div class="bdg-card '+(has?'unlocked':'locked')+'">'+
      '<div class="bdg-ic">'+(has?b.ic:'🔒')+'</div>'+
      '<div style="font-weight:900;font-size:15px;color:'+(has?'#7A3B3B':'var(--ink)')+'">'+b.n+'</div>'+
      '<div style="font-size:11px;line-height:1.4;font-weight:700;min-height:30px">'+b.d+'</div>'+
      '<div class="bar" style="width:100%;height:10px;margin-top:2px"><i style="width:'+bpct+'%;background:'+(has?'#2F6B4A':'#C9973F')+'"></i></div>'+
      '<div class="sm" style="font-size:11px">'+(has?'✅ مكتمل (+'+b.r+' عملة)':cur+' / '+mx+' • الجائزة: +'+b.r+' 🪙')+'</div>'+
      (has?'<button class="btn'+(isEq?'':' t')+'" style="width:100%;font-size:12px;min-height:32px;padding:4px;margin-top:4px" onclick="setEqBdg(\''+b.id+'\')">'+(isEq?'✨ لقبك الحالي':'اعرضه جنب اسمي')+'</button>':'')+
    '</div>';
  }).join('');
  app.innerHTML='<div class="hd" style="background:linear-gradient(135deg,#2F5F5A,#1B3B38);border-color:#FFD700"><h1>قاعة الأوسمة والإنجازات 🏅</h1><div>اجمع الأوسمة واكسب عملات وألقاب مميزة!</div></div>'+
    (newMsg?'<div class="card" style="background:#E3B03F;text-align:center;font-weight:900;line-height:1.8">'+newMsg+'</div>':'')+
    '<div class="card row" style="align-items:center">'+
      misterImg(cnt>=4?'c':'a',56)+
      '<div class="sp">'+
        '<div style="font-weight:900;font-size:15px">فتحت '+cnt+' من '+tot+' وسام ('+pct+'%)</div>'+
        '<div class="bar" style="margin:6px 0"><i style="width:'+pct+'%;background:#2F6B4A"></i></div>'+
        '<div class="sm">أي وسام تفتحه بيديك عملات مجانية وتقدر تختاره كلقب يظهر جنب اسمك!</div>'+
      '</div>'+
    '</div>'+
    '<div class="bdg-grid">'+cards+'</div>'+
    '<button class="btn" style="margin-top:6px" onclick="shareBadges()">📲 شارك أوسمتك على واتساب</button>'+
    '<button class="btn t" onclick="reportScr()">📊 العودة لتقرير مستوايا</button>'+
    bnav('rep');
}
function shareBadges(){
  var cnt=(S.bdg||[]).length;
  var eq=eqBdgTitle();
  var t='فتحت '+cnt+' من '+BADGES.length+' وسام في قاعة الإنجازات'+(eq?' وحصلت على لقب ('+eq+')':'')+' في لعبة تحدّي الأصحاب مع مستر عبدالرحمن! 🏅🔥 تقدر تفتح أوسمة أكتر مني؟ '+location.href.split('?')[0];
  window.open('https://wa.me/?text='+encodeURIComponent(t),'_blank');
}
function survIntro(){
  app.classList.remove('fade-in');void app.offsetWidth;app.classList.add('fade-in');
  clearInterval(G&&G.t);
  var best=S.survBest||0;
  app.innerHTML='<div class="hd" style="background:linear-gradient(135deg,#7A3B3B,#4A1C1C)"><h1>تحدي النجاة ⏱️🔥</h1><div>اكسر رقمك القياسي قبل ما الوقت يخلص!</div></div>'+
    '<div class="card row" style="align-items:flex-start">'+misterImg('c',58)+
      '<div class="sp" style="font-size:14px;line-height:1.7;font-weight:700">جاهز لأسرع تحدي في اللعبة يا بطل؟ في النمط ده مفيش نهاية للأسئلة.. سرعتك وتركيزك هما سلاحك الوحيد عشان تصمد أطول وقت ممكن!</div>'+
    '</div>'+
    '<div class="card" style="line-height:1.9;font-size:14px">'+
      '<div class="tag g" style="margin-bottom:8px">قواعد تحدي النجاة (اقرأ قبل ما تبدأ)</div>'+
      '⏱️ <b>البداية:</b> بتبدأ التحدي ومعاك <b>60 ثانية</b> على العداد.<br>'+
      '✅ <b>الإجابة الصح:</b> بتزوّد وقتك <b>+3 ثواني</b> فوراً وتضرب الزعيم!<br>'+
      '❌ <b>الإجابة الغلط:</b> بتنقص من وقتك <b>5 ثواني</b>، فركّز وبلاش تسرع!<br>'+
      '🔥 <b>الكومبو (3 صح ورا بعض):</b> بيديك <b>+5 ثواني</b> هدية ومكافأة عملات ونقاط مضاعفة!<br>'+
      '❤️ <b>ميزة إضافية:</b> التحدي ده <b>مش بيخصم من قلوبك اليومية</b>، وتقدر تلعبه في أي وقت!<br>'+
      '🏆 <b>الهدف:</b> جاوب أكبر عدد ممكن من الأسئلة الصح قبل ما العداد يوصل لصفر!'+
    '</div>'+
    '<div class="card row" style="justify-content:space-around;background:#FFE8B5">'+
      '<div style="text-align:center"><div class="sm">أعلى رقم قياسي ليك</div><div class="big" style="font-size:30px;color:#7A3B3B">'+best+' <span style="font-size:15px">إجابة صح</span></div></div>'+
      '<div style="text-align:center"><div class="sm">رصيد عملاتك</div><div class="big" style="font-size:30px;color:#2F5F5A">'+S.coins+'</div></div>'+
    '</div>'+
    '<div class="sp"></div>'+
    '<button class="btn" style="font-size:20px;background:linear-gradient(135deg,#2F6B4A,#1B432C);border-color:#FFD700" onclick="startSurv()">🚀 ابدأ تحدي النجاة الآن!</button>'+
    '<button class="btn t" onclick="board(\'sv\')">🏆 ترتيب أبطال النجاة</button>'+
    '<button class="btn t" onclick="home()">رجوع للرئيسية</button>';
}
function startSurv(){
  clearInterval(G&&G.t);
  var qs=pickQs(25);
  G={surv:true,lv:5,tier:1,T:60,left:60,qs:qs,i:0,ok:0,wrong:0,combo:0,maxCombo:0,earned:0,ptsEarned:0,bad:[],done:false,startT:Date.now()};
  showSurv();
  G.t=setInterval(function(){
    if(!G||!G.surv||G.done)return;
    G.left-=0.1;
    if(G.left<=0){G.left=0;endSurv();return}
    var bf=$('#bf'),tm=$('#tm');
    if(bf){
      var pct=Math.min(100,G.left/60*100);
      bf.style.width=pct+'%';
      bf.style.background=G.left<=10?'#B23A3A':(G.left<=25?'#C9973F':'#2F6B4A');
    }
    if(tm){
      tm.textContent=Math.ceil(G.left)+'ث';
      tm.style.background=G.left<=10?'#B23A3A':'var(--brown)';
    }
  },100);
}
function showSurv(){
  if(!G||!G.surv||G.done)return;
  if(G.i>=G.qs.length-3){G.qs=G.qs.concat(pickQs(20))}
  var q=G.qs[G.i];G. busy=false;
  G.ord=shuffle(q[2].map(function(x,k){return k}));G.ci=G.ord.indexOf(q[3]);
  var o=G.ord.map(function(x,k){return'<button class="opt"'+(/[؀-ۿ]/.test(q[2][x])?' style="direction:rtl"':'')+' onclick="pickSurv('+k+')">'+q[2][x]+'</button>'}).join('');
  var useHue=(S.eq.ch==='ghost'||S.eq.ch==='robot')?hueOf():0;
  var pct=Math.min(100,G.left/60*100);
  var barCol=G.left<=10?'#B23A3A':(G.left<=25?'#C9973F':'#2F6B4A');
  app.innerHTML='<div class="row">'+
      '<div class="chip" style="background:#7A3B3B;color:#FFE9B8;border-color:#FFD700">🔥 صح: <span id="sok">'+G.ok+'</span></div>'+
      '<div class="chip">🏆 رقمك: '+(S.survBest||0)+'</div>'+
      '<div class="sp"></div>'+
      '<button id="mb" class="pwb" style="flex:none;min-height:36px;padding:4px 10px" aria-label="الصوت" onclick="toggleSnd(1)">'+spk()+'</button>'+
      '<div class="chip">'+coin()+'<span id="cn">'+S.coins+'</span></div>'+
    '</div>'+
    '<div class="card" style="padding:8px">'+
      '<div class="row"><span class="sm">⏱️ تحدي النجاة • الكومبو الحالي: <b id="scomb">'+G.combo+'</b></span><span id="tdelta" style="font-weight:900;font-size:14px"></span></div>'+
      '<div id="mon" style="text-align:center;filter:hue-rotate('+useHue+'deg)"><div id="ms" style="display:inline-block;transform:scale(.85)">'+monster(5*(1+Math.min(7,Math.floor(G.ok/3))),S.eq.ch)+'</div></div>'+
    '</div>'+
    '<div class="row"><span class="sm">الوقت المتبقي:</span><div class="bar"><i id="bf" style="width:'+pct+'%;background:'+barCol+'"></i></div><div class="tm" id="tm" style="min-width:48px;background:'+(G.left<=10?'#B23A3A':'var(--brown)')+'">'+Math.ceil(G.left)+'ث</div></div>'+
    '<div class="card"><div class="tag g">'+TT[q[5]]+'</div>'+(q[7]?lsBtn():(q[9]?clockSvg(q[9]):'')+'<div class="en">'+q[0]+'</div>')+(tr?'<div class="ar"><div class="sm">الترجمة</div>'+q[1]+'</div>':'')+'</div>'+
    o+
    '<button class="btn t" style="font-size:14px;min-height:38px;padding:6px" onclick="endSurv()">إنهاء التحدي وحفظ النتيجة</button>';
  if(q[7]&&!S.mute)setTimeout(speakQ,250);
}
function pickSurv(k){
  if(!G||!G.surv||G.done||G.busy)return;
  G.busy=true;
  var q=G.qs[G.i],good=k===G.ci,dl=$('#tdelta');
  document.querySelectorAll('.opt').forEach(function(b,j){b.disabled=true;if(j===G.ci)b.classList.add('ok');else if(j===k)b.classList.add('bad')});
  if(good){
    G.ok++;G.combo++;if(G.combo>G.maxCombo)G.maxCombo=G.combo;
    var addT=G.combo%3===0?5:((S.role==='nurse'||S.role==='doctor')?4:3);
    G.left=Math.min(90,G.left+addT);
    var gain=4+(S.role==='thief'?2:0)+(G.combo%3===0?8:0);
    S.coins+=gain;G.earned+=gain;
    var cr=creditPts(gain);G.ptsEarned+=cr;roomAdd(gain);
    statSolved(false);misDel(q);tsAdd(q,1);mTick('a');if(G.combo%3===0)mTick('k');
    if(q[5].charAt(0)==='l')mTick('ls');
    if(q[5]==='ck')evTick();
    mCheck();
    if(dl){dl.textContent='+'+addT+' ثواني ⚡'+(G.combo%3===0?' (كومبو!)':'');dl.style.color='#2F6B4A'}
    anim('hit');sfxOk(G.combo%3===0);changeBossExpression('hit');
  }else{
    G.wrong++;G.combo=0;
    var pen=((S.role==='police'||S.role==='general')&&G.wrong===1)?0:5;
    G.left=Math.max(0,G.left-pen);
    if(G.bad.length<8)G.bad.push(q);
    misAdd(q);tsAdd(q,0);
    if(dl){dl.textContent=(pen===0?'👮‍♂️ درع الشرطة حمى وقتك!':'-5 ثواني ⚠️');dl.style.color=pen===0?'#2F5F5A':'#B23A3A'}
    anim('atk');sfxBad(true);changeBossExpression('angry');
  }
  if($('#sok'))$('#sok').textContent=G.ok;
  if($('#scomb'))$('#scomb').textContent=G.combo;
  if($('#cn'))$('#cn').textContent=S.coins;
  save();
  if(G.left<=0){setTimeout(endSurv,350);return}
  setTimeout(function(){
    if(!G||!G.surv||G.done)return;
    G.i++;showSurv();
  },420);
}
function endSurv(){
  if(!G||G.done)return;
  G.done=true;clearInterval(G.t);
  app.classList.remove('fade-in');void app.offsetWidth;app.classList.add('fade-in');
  var isNew=G.ok>(S.survBest||0);
  if(isNew)S.survBest=G.ok;
  var bonus=G.ok>=15?40:(G.ok>=8?20:0);
  if(bonus>0){S.coins+=bonus;G.earned+=bonus;G.ptsEarned+=creditPts(bonus);roomAdd(bonus)}
  if(G.ok>=5){S.nr=(S.nr||0)+1;mTick('r');if(G.ok>=10)mTick('w');dayRoundDone()}
  var mmsg=[mCheck(),STMSG].filter(function(x){return x}).join(' • ');STMSG='';
  save();submit();
  if(G.ok>=10)sfxWin();
  var rv=G.bad.length?'<div class="card" style="display:flex;flex-direction:column;gap:8px"><div class="tag">أخطاء سريعة للمراجعة</div>'+G.bad.map(function(q){return'<div><b style="direction:ltr;display:block;text-align:left">'+revTxt(q)+'</b><span class="sm">'+q[4]+'</span></div>'}).join('')+'</div>':'';
  app.innerHTML='<div class="hd" style="background:linear-gradient(135deg,#7A3B3B,#4A1C1C)"><h1>انتهى وقت النجاة! ⏱️</h1><div>'+(isNew?'🎉 رقم قياسي جديد يا بطل!':'عاش جداً! محاولة قوية')+'</div></div>'+
    '<div class="card row">'+misterImg(G.ok>=8?'c':'h',54)+
      '<div class="sp" style="font-weight:700;font-size:14px;line-height:1.7">'+(isNew?'إيه السرعة والجمال ده! كسرت رقمك القياسي وحققت <b>'+G.ok+' إجابة صح</b> في تحدي النجاة!':(G.ok>=8?'أداء ممتاز وسريع جداً! جبت <b>'+G.ok+' صح</b>، جرب تاني واكسر رقمك القياسي ('+S.survBest+')!':'بداية كويسة! في نمط النجاة أهم حاجة تجاوب صح عشان تزود وقتك ومتنقصش 5 ثواني. جرب تاني!'))+'</div>'+
    '</div>'+
    (mmsg?'<div class="card" style="background:#E3B03F;text-align:center;font-weight:900;line-height:1.7">'+mmsg+'</div>':'')+
    '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">'+
      '<div class="card" style="text-align:center"><div class="sm">إجاباتك الصحيحة</div><div class="big" style="font-size:30px;color:#2F6B4A">'+G.ok+'</div></div>'+
      '<div class="card" style="text-align:center"><div class="sm">أعلى رقم قياسي</div><div class="big" style="font-size:30px;color:#7A3B3B">'+S.survBest+'</div></div>'+
      '<div class="card" style="text-align:center"><div class="sm">أطول كومبو</div><div class="big" style="font-size:26px">'+G.maxCombo+' 🔥</div></div>'+
      '<div class="card" style="text-align:center"><div class="sm">العملات المكتسبة</div><div class="big" style="font-size:26px">+'+G.earned+'</div></div>'+
    '</div>'+
    rv+
    '<button class="btn" style="font-size:20px;background:linear-gradient(135deg,#2F6B4A,#1B432C)" onclick="startSurv()">🔄 العب تحدي النجاة تاني</button>'+
    '<div class="row"><button class="btn t sp" onclick="board(\'sv\')">🏆 ترتيب النجاة</button><button class="btn t sp" onclick="shareSurv()">📲 اتحدّى صحابك</button></div>'+
    '<button class="btn t" onclick="home()">الرئيسية</button>';
}
function shareSurv(){
  var best=Math.max(G?G.ok:0,S.survBest||0);
  var t='حققت '+best+' إجابة صحيحة في "تحدي النجاة (60 ثانية)" في لعبة تحدّي الأصحاب مع مستر عبدالرحمن! ⏱️🔥 تقدر تكسر رقمي القياسي؟ '+location.href.split('?')[0];
  window.open('https://wa.me/?text='+encodeURIComponent(t),'_blank');
}
function dailyArenaCard(){
  var done=S.dc&&S.dc.d===cDay();
  return '<div class="card" style="background:linear-gradient(135deg,#FFF8E7,#F6D788);border:2px solid #C9973F;box-shadow:0 4px 0 #8A6A4A;padding:12px">'+
    '<div class="row">'+
      '<div style="font-size:32px;line-height:1">🎯</div>'+
      '<div class="sp">'+
        '<div style="font-weight:900;font-size:16px;color:#7A3B3B">حلبة التحدي اليومية ('+dTxt(cDay())+')</div>'+
        '<div style="font-size:12px;font-weight:700;color:#4A2F22;margin-top:2px">'+(done?'أنهيت تحدي اليوم! نتيجتك: <b>'+S.dc.ok+'/5</b> • نقاطك: <b>'+S.dc.pts+'</b>':'5 أسئلة موحدة لكل الطلاب اليوم • جوائز مضاعفة ×2!')+'</div>'+
      '</div>'+
    '</div>'+
    '<div class="row" style="margin-top:8px;gap:8px">'+
      '<button class="btn" style="flex:1;font-size:14px;min-height:38px;padding:6px;background:linear-gradient(135deg,'+(done?'#2F5F5A,#1B3B38':'#7A3B3B,#4A1C1C')+')" onclick="dailyIntro()">'+(done?'📊 نتيجتي في الحلبة':'⚔️ ادخل الحلبة الآن!')+'</button>'+
      '<button class="btn t" style="flex:1;font-size:14px;min-height:38px;padding:6px" onclick="board(\'dc\')">🏆 ترتيب حلبة اليوم</button>'+
    '</div>'+
  '</div>';
}
function genDailyQs(){
  var d=cDay(),st=S.stage||'m';
  var pool=Q.filter(function(q){return q[6]===st});
  if(!pool.length)pool=Q;
  var out=[],used={},seed=d*1337+(st==='p'?7:31);
  for(var k=0;k<5;k++){
    seed=(seed*9301+49297)%233280;
    var idx=seed%pool.length,tries=0;
    while(used[idx]&&tries++<pool.length){idx=(idx+1)%pool.length}
    used[idx]=1;
    out.push(pool[idx]);
  }
  return out;
}
function dailyIntro(){
  app.classList.remove('fade-in');void app.offsetWidth;app.classList.add('fade-in');
  clearInterval(G&&G.t);
  var done=S.dc&&S.dc.d===cDay();
  if(done){
    app.innerHTML='<div class="hd" style="background:linear-gradient(135deg,#C9973F,#7A4E12)"><h1>حلبة التحدي اليومية 🎯</h1><div>تحدي يوم '+dTxt(cDay())+'</div></div>'+
      '<div class="card row">'+misterImg(S.dc.ok>=4?'c':'h',56)+
        '<div class="sp" style="font-size:14px;line-height:1.7;font-weight:700">أنت خضت معركة الحلبة النهاردة يا بطل! حليت <b>'+S.dc.ok+' من 5 أسئلة صح</b> وجمعت <b>'+S.dc.pts+' نقطة</b>. الحلبة بتفتح محاولة واحدة في اليوم عشان المنافسة تفضل عادلة بين كل الأبطال!</div>'+
      '</div>'+
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">'+
        '<div class="card" style="text-align:center"><div class="sm">إجاباتك الصحيحة</div><div class="big" style="font-size:30px;color:#2F6B4A">'+S.dc.ok+' / 5</div></div>'+
        '<div class="card" style="text-align:center"><div class="sm">نقاط سرعة ودقة الحلبة</div><div class="big" style="font-size:30px;color:#7A3B3B">'+S.dc.pts+'</div></div>'+
      '</div>'+
      '<button class="btn" style="font-size:18px" onclick="board(\'dc\')">🏆 شوف ترتيبك في حلبة اليوم</button>'+
      '<button class="btn t" onclick="shareDaily()">📲 شارك نتيجتك واتحدى صحابك</button>'+
      '<button class="btn t" onclick="home()">رجوع للرئيسية</button>';
    return;
  }
  app.innerHTML='<div class="hd" style="background:linear-gradient(135deg,#C9973F,#7A4E12)"><h1>حلبة التحدي اليومية 🎯</h1><div>تحدي يوم '+dTxt(cDay())+'</div></div>'+
    '<div class="card row" style="align-items:flex-start">'+misterImg('c',58)+
      '<div class="sp" style="font-size:14px;line-height:1.7;font-weight:700">أهلاً بيك في حلبة التحدي اليومية! هنا كل طلاب مرحلتك بيمتحنوا في <b>نفس الـ 5 أسئلة بالضبط</b> النهاردة، والترتيب بيتحدد بالدرجة والسرعة!</div>'+
    '</div>'+
    '<div class="card" style="line-height:1.9;font-size:14px">'+
      '<div class="tag g" style="margin-bottom:8px">قواعد حلبة اليوم (اقرأ بتركيز)</div>'+
      '1️⃣ <b>محاولة واحدة فقط يومياً:</b> ليك دخول واحد بس كل يوم، فركّز جداً في كل سؤال.<br>'+
      '2️⃣ <b>5 أسئلة موحدة:</b> كل سؤال ليه <b>12 ثانية</b>.<br>'+
      '3️⃣ <b>حساب النقاط والترتيب:</b> كل إجابة صح = <b>100 نقطة أساسية + 5 نقاط عن كل ثانية متبقية</b> (السرعة بتفرق في الترتيب!).<br>'+
      '4️⃣ <b>الجائزة الكبرى:</b> لو جبت 5 من 5 (العلامة الكاملة) بتكسب <b>+100 عملة ذهبية هدية إضافية</b>!<br>'+
      '❤️ <b>بدون خصم قلوب:</b> الحلبة مجانية ومش بتخصم من قلوبك اليومية.'+
    '</div>'+
    '<div class="sp"></div>'+
    '<button class="btn" style="font-size:20px;background:linear-gradient(135deg,#2F6B4A,#1B432C);border-color:#FFD700" onclick="startDaily()">⚔️ ابدأ تحدي الحلبة الآن!</button>'+
    '<button class="btn t" onclick="board(\'dc\')">🏆 شوف ترتيب أبطال النهاردة</button>'+
    '<button class="btn t" onclick="home()">رجوع للرئيسية</button>';
}
function startDaily(){
  if(S.dc&&S.dc.d===cDay()){dailyIntro();return}
  clearInterval(G&&G.t);
  var qs=genDailyQs();
  G={dc:true,lv:10,tier:2,n:5,T:12,left:12,qs:qs,i:0,ok:0,dcPts:0,earned:0,bad:[],done:false};
  showDaily();
}
function showDaily(){
  app.classList.remove('fade-in');void app.offsetWidth;app.classList.add('fade-in');
  var q=G.qs[G.i];G.left=G.T;G.done=false;
  G.ord=q[2].map(function(_,k){return k});G.ci=q[3];
  var o=G.ord.map(function(x,k){return'<button class="opt"'+(/[؀-ۿ]/.test(q[2][x])?' style="direction:rtl"':'')+' onclick="pickDaily('+k+')">'+q[2][x]+'</button>'}).join('');
  app.innerHTML='<div class="row">'+
      '<div class="chip" style="background:#7A3B3B;color:#FFE9B8;border-color:#FFD700">🎯 سؤال '+(G.i+1)+' / 5</div>'+
      '<div class="chip">⚡ نقاط الحلبة: <span id="dcp">'+G.dcPts+'</span></div>'+
      '<div class="sp"></div>'+
      '<button id="mb" class="pwb" style="flex:none;min-height:36px;padding:4px 10px" aria-label="الصوت" onclick="toggleSnd(1)">'+spk()+'</button>'+
    '</div>'+
    '<div class="card" style="padding:8px">'+
      '<div class="row"><span class="sm">🎯 حلبة التحدي اليومية • أسرع إجابة = نقاط أعلى!</span></div>'+
      '<div id="mon" style="text-align:center"><div id="ms" style="display:inline-block;transform:scale(.85)">'+monster(10,S.eq.ch)+'</div></div>'+
    '</div>'+
    '<div class="row"><span class="sm">الوقت:</span><div class="bar"><i id="bf" style="width:100%"></i></div><div class="tm" id="tm">'+G.T+'</div></div>'+
    '<div class="card"><div class="tag g">'+TT[q[5]]+'</div><div class="en">'+q[0]+'</div>'+(tr?'<div class="ar"><div class="sm">الترجمة</div>'+q[1]+'</div>':'')+'</div>'+
    o+'<div id="fb"></div>';
  clearInterval(G.t);
  G.t=setInterval(function(){
    G.left-=0.1;
    if(G.left<=0){G.left=0;pickDaily(-1);return}
    if($('#bf'))$('#bf').style.width=Math.min(100,G.left/G.T*100)+'%';
    if($('#tm'))$('#tm').textContent=Math.ceil(G.left);
  },100);
}
function pickDaily(k){
  if(G.done)return;G.done=true;clearInterval(G.t);
  var q=G.qs[G.i],good=k===G.ci,msg='';
  document.querySelectorAll('.opt').forEach(function(b,j){b.disabled=true;if(j===G.ci)b.classList.add('ok');else if(j===k)b.classList.add('bad')});
  if(good){
    G.ok++;
    var spd=Math.round(G.left*5),pGain=100+spd,cGain=20+Math.floor(G.left);
    G.dcPts+=pGain;G.earned+=cGain;
    S.coins+=cGain;creditPts(cGain);roomAdd(cGain);
    statSolved(false);misDel(q);tsAdd(q,1);mTick('a');
    msg='إجابة صحيحة! +'+pGain+' نقطة حلبة (منها +'+spd+' سرعة ⚡) و+'+cGain+' عملة!';
    anim('hit');sfxOk(G.ok>=3);changeBossExpression('hit');
  }else{
    G.bad.push(q);misAdd(q);tsAdd(q,0);
    msg=(k<0?'انتهى الوقت!':'إجابة خاطئة!')+' ضاعت نقاط هذا السؤال.';
    anim('atk');sfxBad();changeBossExpression('angry');
  }
  if($('#dcp'))$('#dcp').textContent=G.dcPts;
  var last=(G.i>=G.n-1);
  if(last){
    var fullBonus=(G.ok===5)?100:0;
    if(fullBonus>0){S.coins+=fullBonus;G.earned+=fullBonus;G.dcPts+=100;creditPts(fullBonus)}
    S.dc={d:cDay(),ok:G.ok,pts:G.dcPts,c:G.earned};
    var dbm=bdgCheck();if(dbm)setTimeout(function(){rmsg(dbm)},400);
    S.nr=(S.nr||0)+1;mTick('r');if(G.ok>=3)mTick('w');dayRoundDone();
    save();submit();
  }else{
    save();
  }
  $('#fb').innerHTML='<div class="card row" style="align-items:flex-start">'+misterImg(good?'c':'h',46)+'<div class="sp"><div style="font-weight:900">'+msg+'</div><div class="sm">'+(good?cheer()+' • '+q[4]:'افتكر: '+q[4])+'</div></div></div><button class="btn t" style="width:100%;margin-top:12px" onclick="'+(last?'endDaily()':'nextDaily()')+'">'+(last?'شوف نتيجتك وترتيبك في الحلبة 🏆':'السؤال التالي ⬅️')+'</button>';
}
function nextDaily(){G.i++;showDaily()}
function endDaily(){
  app.classList.remove('fade-in');void app.offsetWidth;app.classList.add('fade-in');
  var full=(G.ok===5);
  if(G.ok>=3)sfxWin();
  var rv=G.bad.length?'<div class="card" style="display:flex;flex-direction:column;gap:8px"><div class="tag">مراجعة أسئلة الحلبة</div>'+G.bad.map(function(q){return'<div><b style="direction:ltr;display:block;text-align:left">'+revTxt(q)+'</b><span class="sm">'+q[4]+'</span></div>'}).join('')+'</div>':'';
  app.innerHTML='<div class="hd" style="background:linear-gradient(135deg,#C9973F,#7A4E12)"><h1>'+(full?'علامة كاملة في الحلبة! 👑🎯':(G.ok>=3?'أداء قوي في الحلبة! 🎯':'انتهى تحدي الحلبة اليومي'))+'</h1><div>نتيجتك يوم '+dTxt(cDay())+'</div></div>'+
    '<div class="card row">'+misterImg(G.ok>=3?'c':'h',54)+
      '<div class="sp" style="font-weight:700;font-size:14px;line-height:1.7">'+(full?'ممتاز يا بطل! قفّلت الـ 5 أسئلة كلهم صح وخدت مكافأة العلامة الكاملة (+100 عملة و+100 نقطة حلبة)! شوف ترتيبك دلوقتي!':(G.ok>=3?'عاش يا بطل! جبت '+G.ok+' من 5 صح وجمعت '+G.dcPts+' نقطة في حلبة النهاردة. استعد لحلبة بكرة عشان تقفلها!':'ولا يهمك يا بطل! راجع الأخطاء دي كويس واستعد لحلبة بكرة عشان تعوضها وتتصدر!'))+'</div>'+
    '</div>'+
    '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">'+
      '<div class="card" style="text-align:center"><div class="sm">إجاباتك الصحيحة</div><div class="big" style="font-size:30px;color:#2F6B4A">'+G.ok+' / 5</div></div>'+
      '<div class="card" style="text-align:center"><div class="sm">نقاط الحلبة (بالسرعة)</div><div class="big" style="font-size:30px;color:#7A3B3B">'+G.dcPts+'</div></div>'+
    '</div>'+
    '<div class="card" style="text-align:center"><div class="sm">إجمالي العملات المكتسبة</div><div class="big" style="font-size:28px;color:#2F5F5A">+'+G.earned+' عملة 🪙</div></div>'+
    rv+
    '<button class="btn" style="font-size:18px" onclick="board(\'dc\')">🏆 شوف ترتيب أبطال حلبة اليوم</button>'+
    '<button class="btn t" onclick="shareDaily()">📲 شارك نتيجتك واتحدى صحابك</button>'+
    '<button class="btn t" onclick="home()">الرئيسية</button>';
}
function shareDaily(){
  var ok=(S.dc&&S.dc.d===cDay())?S.dc.ok:(G?G.ok:0);
  var pts=(S.dc&&S.dc.d===cDay())?S.dc.pts:(G?G.dcPts:0);
  var t='حققت '+ok+'/5 صح برصيد '+pts+' نقطة في "حلبة التحدي اليومية 🎯" في لعبة تحدّي الأصحاب مع مستر عبدالرحمن! تقدر تجيب أعلى مني في أسئلة النهاردة؟ '+location.href.split('?')[0];
  window.open('https://wa.me/?text='+encodeURIComponent(t),'_blank');
}
var PROMO_CODES={
  'GRAMMORA':{t:'هدية منصة Grammora التعليمية 🌟',c:150,p:100,h:1,pw:{fifty:1},m:'عاش يا بطل! استمر في متابعة فيديوهات الشرح والمراجعة على Grammora.'},
  'ENGLIFOCUS':{t:'هدية قناة EngliFocus 🎥',c:150,p:100,h:0,pw:{time:1},m:'ممتاز! متابعتك لـ EngliFocus هتخليك دايماً سابق بخطوة في الإنجليزي.'},
  'ALEXHERO':{t:'بطل حصة السنتر 🏫',c:200,p:150,h:3,pw:{fifty:1},m:'نورت الحصة النهاردة يا بطل! شد حيلك وعاوز أشوف اسمك في أوائل الأسبوع.'},
  'HEART3':{t:'شحن القلوب اليومية ❤️',c:50,p:0,h:3,pw:{},m:'قلوبك اتشحنت بالكامل (3 قلوب)! يلا ارجع للخريطة واهزم الزعماء.'},
  'QUIZ100':{t:'مكافأة التحدي السريع ⚡',c:120,p:100,h:0,pw:{time:1},m:'برافو عليك! 120 عملة و100 نقطة و+5 ثواني إضافية عشان تكسر الدنيا.'},
  'SUPERSTAR':{t:'صندوق التميز الذهبي 👑',c:250,p:200,h:2,pw:{sc:1},m:'أنت نجم حقيقي! خدت الفرصة التانية + 250 عملة + 200 نقطة ترتيب.'},
  'FRIDAY':{t:'هدية جمعة الأبطال المسائية 🔥',c:180,p:150,h:1,pw:{fifty:1,time:1},ws:1,m:'فرصتك الأخيرة قبل التصفير الأسبوعي! انطلق دلوقتي للمراكز التلاتة الأولى.'},
  'CHAMPION':{t:'كنز أبطال مستر عبدالرحمن 🏆',c:300,p:250,h:3,pw:{fifty:1,time:1,sc:1},m:'مفاجأة كبرى! خدت الباقة الكاملة (300 عملة + 250 نقطة + 3 قلوب + كل المساعدات)!'},
  'HERO2000':{t:'التعويض الملكي الكبير للأبطال 👑🔥',c:1500,p:2000,h:3,pw:{fifty:2,time:2,sc:1},m:'هدية خاصة من مستر عبدالرحمن لتعويض الأبطال: +2000 نقطة في ترتيب الأسبوع و+1500 عملة ذهبية و3 قلوب وكل المساعدات!'},
  'GIFT1000':{t:'صندوق الألف نقطة الذهبي 🎁⚡',c:1000,p:1000,h:3,pw:{fifty:1,time:1},m:'ألف مبروك يا بطل! +1000 نقطة ترتيب أسبوعي و+1000 عملة ذهبية وشحن كامل للقلوب!'}
};
var GIFT_HISTORY_NAMES={
  'GRAMMORA':'هدية منصة Grammora 🌟',
  'ENGLIFOCUS':'هدية قناة EngliFocus 🎥',
  'ALEXHERO':'بطل حصة السنتر 🏫',
  'HEART3':'شحن القلوب اليومية ❤️',
  'QUIZ100':'مكافأة التحدي السريع ⚡',
  'SUPERSTAR':'صندوق التميز الذهبي 👑',
  'FRIDAY':'هدية جمعة الأبطال 🔥',
  'CHAMPION':'كنز أبطال المستر 🏆',
  'HERO2000':'التعويض الملكي (+2000 نقطة) 👑',
  'GIFT1000':'صندوق الألف نقطة الذهبي 🎁'
};
function giftKey(code,obj){
  return obj&&obj.ws ? (code+'_w'+wkKey()) : code;
}
function giftScr(rewardHtml){
  app.classList.remove('fade-in');void app.offsetWidth;app.classList.add('fade-in');
  S.gifts=S.gifts||[];
  var usedList=S.gifts.slice().reverse().slice(0,8).map(function(k){
    var base=k.split('_w')[0];
    var lbl=GIFT_HISTORY_NAMES[base]||('كود هدية ('+base+')');
    return '<div class="row" style="padding:4px 8px;background:rgba(47,95,90,0.1);border-radius:8px;font-size:13px"><span class="sp">✅ <b>'+esc(lbl)+'</b></span><span class="sm" style="direction:ltr">'+esc(base)+'</span></div>';
  }).join('');
  app.innerHTML='<div class="hd" style="background:linear-gradient(135deg,#C9973F,#7A4E12);border-color:#FFE9B8"><h1>صندوق الهدايا السرية 🎁</h1><div>أكواد جوائز مستر عبدالرحمن حسنين</div></div>'+
    '<div class="card row" style="align-items:flex-start">'+misterImg('c',58)+
      '<div class="sp" style="font-size:14px;line-height:1.7;font-weight:700">معاك كود سري من حصة السنتر أو من فيديوهات <b>Grammora & EngliFocus</b> أو جروب الواتساب؟ اكتبه هنا وافتح صندوق هديتك فوراً! 🎉</div>'+
    '</div>'+
    (rewardHtml?rewardHtml:'')+
    vaultHtml()+
    '<div class="card" style="text-align:center;background:linear-gradient(135deg,#FFFDF7,#FFE8B5);border:2px solid #C9973F">'+
      '<div class="tag" style="background:#7A3B3B;margin-bottom:10px">🔑 اكتب كود الهدية السري</div>'+
      '<input id="gcin" class="inp" maxlength="18" placeholder="مثلًا: GRAMMORA" style="direction:ltr;text-transform:uppercase;letter-spacing:2px;font-size:22px;border-color:#C9973F">'+
      '<button class="btn" style="width:100%;margin-top:10px;font-size:19px;background:linear-gradient(135deg,#2F6B4A,#1B432C)" onclick="redeemGift()">🔓 افتح صندوق الهدية!</button>'+
    '</div>'+
    '<div class="card" style="line-height:1.8;font-size:13px">'+
      '<div class="tag g" style="margin-bottom:6px">إزاي تجيب الأكواد السرية؟ 💡</div>'+
      '• <b>في حصة السنتر:</b> مستر عبدالرحمن بيوزع كود خاص لأبطال الحصة بيشحن قلوبك ويزود نقاطك.<br>'+
      '• <b>على اليوتيوب وفيسبوك:</b> تابع فيديوهات <b>Grammora</b> و<b>EngliFocus</b> وركز في الكود اللي بيظهر جوه الفيديو!<br>'+
      '• <b>يوم الجمعة:</b> كود خاص بينزل على جروب الواتساب لمساعدتك قبل التصفير الأسبوعي!<br>'+
      '• <b>هدية الترحيب:</b> لو لسه مجربتش، اكتب كود <b style="color:#7A3B3B;direction:ltr;display:inline-block">GRAMMORA</b> وخد أول هدية مجانية!'+
    '</div>'+
    (usedList?'<div class="card" style="display:flex;flex-direction:column;gap:6px"><div class="tag">الهدايا اللي استلمتها ('+S.gifts.length+')</div>'+usedList+'</div>':'')+
    '<div class="sp"></div>'+
    '<button class="btn t" onclick="store()">الذهاب للمتجر</button>'+
    '<button class="btn t" onclick="home()">الرئيسية</button>';
}
function applyGiftObj(code,g){
  var gk=giftKey(code,g);
  S.gifts=S.gifts||[];
  if(S.gifts.indexOf(gk)>=0){rmsg('استخدمت الكود ده قبل كده يا بطل!');return}
  S.gifts.push(gk);
  var cGain=Number(g.c)||0,pGain=Number(g.p)||0,hGain=Number(g.h)||0,pw=g.pw||{};
  var rewards=[];
  if(cGain>0){S.coins+=cGain;rewards.push('🪙 +'+cGain+' عملة ذهبية')}
  if(pGain>0){addPts(pGain);rewards.push('🏆 +'+pGain+' نقطة في ترتيب الأسبوع')}
  if(hGain>0){S.dhp=Math.max(S.dhp||0,Math.min(3,(S.dhp||0)+hGain));rewards.push('❤️ شحن القلوب اليومية ('+S.dhp+'/3)')}
  if(pw.fifty){S.inv.fifty=(S.inv.fifty||0)+pw.fifty;rewards.push('✂️ مساعدة حذف إجابتين ×'+pw.fifty)}
  if(pw.time){S.inv.time=(S.inv.time||0)+pw.time;rewards.push('⏱️ مساعدة +5 ثواني ×'+pw.time)}
  if(pw.sc){S.inv.sc=(S.inv.sc||0)+pw.sc;rewards.push('🛡️ مساعدة الفرصة التانية ×'+pw.sc)}
  var vm=vaultCheck();if(vm.length)rewards.push('<span style="color:#FFD700">'+vm.join('<br>')+'</span>');
  save();submit();sfxChest();
  var boxHtml='<div class="card" style="background:linear-gradient(135deg,#2F6B4A,#1B432C);color:#FFE9B8;border:3px solid #FFD700;text-align:center;animation:fadeIn 0.4s ease-out">'+
    '<div style="font-size:22px;font-weight:900;color:#FFD700;margin-bottom:6px">🎉 مبروك! فتحت '+esc(g.t||'صندوق الهدية')+'</div>'+
    '<div style="background:rgba(0,0,0,0.25);border-radius:10px;padding:10px;margin:8px 0;font-weight:900;font-size:16px;line-height:1.9">'+rewards.join('<br>')+'</div>'+
    (g.m?'<div style="font-size:14px;line-height:1.6;color:#fff">💬 <b>رسالة المستر:</b> '+esc(g.m)+'</div>':'')+
  '</div>';
  giftScr(boxHtml);
}
function redeemGift(){
  var inp=$('#gcin');if(!inp)return;
  var code=inp.value.trim().toUpperCase().replace(/[^A-Z0-9]/g,'');
  if(code.length<3){rmsg('اكتب الكود الأول يا بطل!');return}
  var local=PROMO_CODES[code];
  if(local){applyGiftObj(code,local);return}
  if(window.FB&&FB.giftGet){
    rmsg('بنتأكد من الكود...');
    FB.giftGet(code).then(function(d){
      if(d&&d.active!==false){applyGiftObj(code,d)}
      else{sfxBad(true);rmsg('الكود ده غلط أو انتهت صلاحيته! تأكد من حروف الكود')}
    }).catch(function(){sfxBad(true);rmsg('الكود ده غلط! تأكد من كتابته صح')});
  }else{
    sfxBad(true);rmsg('الكود ده غلط! تأكد من حروف الكود من مستر عبدالرحمن');
  }
}
/* === نظام تركيب الجمل التفاعلي (Sentence Builder) === */
var SENTENCES={
  p:[
    ['She plays football every Friday','هي تلعب كرة القدم كل يوم جمعة','مع She نضيف s للفعل في المضارع البسيط.'],
    ['I go to school by bus','أنا أذهب إلى المدرسة بالأتوبيس','نستخدم by قبل وسائل المواصلات.'],
    ['He can swim very fast','هو يستطيع السباحة بسرعة جداً','بعد can يأتي الفعل في المصدر بدون إضافات.'],
    ['There are three apples on the table','يوجد ثلاث تفاحات على المنضدة','نستخدم There are مع الأسماء الجمع.'],
    ['My father is a clever doctor','أبي طبيب ماهر','نستخدم a قبل الصفة التي يتبعها اسم مفرد يعد.'],
    ['We visited the zoo yesterday','نحن زرنا حديقة الحيوان أمس','مع yesterday نستخدم التصريف الثاني للفعل (الماضي البسيط).'],
    ['She does not like fish','هي لا تحب السمك','في النفي مع She نستخدم does not ثم الفعل في المصدر.'],
    ['What time do you get up','في أي وقت تستيقظ؟','تكوين السؤال في المضارع البسيط: أداة استفهام + do/does + فاعل + مصدر.'],
    ['They are watching television now','هم يشاهدون التلفاز الآن','مع now نستخدم المضارع المستمر (am/is/are + فعل + ing).'],
    ['I want to eat an orange','أنا أريد أن آكل برتقالة','بعد want نستخدم to + المصدر، وan قبل الصوت المتحرك.'],
    ['How many brothers do you have','كم عدد الإخوة لديك؟','نسأل عن العدد بـ How many متبوعة باسم جمع.'],
    ['The cat is sleeping under the chair','القطة نائمة تحت الكرسي','under حرف جر بمعنى تحت.'],
    ['He went to Alexandria last summer','هو ذهب إلى الإسكندرية الصيف الماضي','الماضي من go هو went مع الكلمات الدالة مثل last.'],
    ['She is taller than her sister','هي أطول من أختها','في المقارنة بين اثنين نضيف er للصفة القصيرة ثم than.'],
    ['We must keep our school clean','يجب أن نحافظ على مدرستنا نظيفة','بعد must يأتي الفعل في المصدر.'],
    ['Where did you go yesterday','أين ذهبت أمس؟','في سؤال الماضي البسيط نستخدم did ثم الفاعل ثم المصدر.']
  ],
  m:[
    ['He has lived in Cairo for three years','هو يعيش في القاهرة منذ ثلاث سنوات','نستخدم المضارع التام (has/have + P.P) مع for قبل المدة الزمنية.'],
    ['If you study hard you will succeed','إذا ذاكرت بجد سوف تنجح','الحالة الأولى من If: مضارع بسيط، والجملة الثانية will + المصدر.'],
    ['While I was walking I saw my friend','بينما كنت أمشي رأيت صديقي','بعد While يأتي ماضي مستمر (was/were + ing) والحدث القاطع ماضي بسيط.'],
    ['English is spoken all over the world','اللغة الإنجليزية يُتحدث بها في كل أنحاء العالم','المبني للمجهول في المضارع البسيط: المفعول + is/are + التصريف الثالث.'],
    ['She enjoys reading adventure stories','هي تستمتع بقراءة قصص المغامرات','الفعل enjoy يتبعه دائماً فعل مضاف له ing.'],
    ['This is the boy who won the prize','هذا هو الولد الذي فاز بالجائزة','نستخدم ضمير الوصل who للإشارة إلى الفاعل العاقل.'],
    ['You should not waste your time','لا ينبغي أن تضيع وقتك','للنصيحة نستخدم should أو should not متبوعة بالمصدر.'],
    ['Have you ever travelled by plane','هل سافرت من قبل بالطائرة؟','نستخدم ever في سؤال المضارع التام للحديث عن الخبرات السابقة.'],
    ['The exam was more difficult than we expected','الامتحان كان أصعب مما توقعنا','في مقارنة الصفات الطويلة نستخدم more + الصفة + than.'],
    ['He used to play tennis when he was young','هو اعتاد أن يلعب التنس عندما كان صغيراً','للتعبير عن عادة في الماضي نستخدم used to + المصدر.'],
    ['I have not finished my homework yet','أنا لم أنتهِ من واجبي بعد','تأتي yet في نهاية الجملة المنفية والسؤال في زمن المضارع التام.'],
    ['Although he was tired he finished his work','بالرغم من أنه كان متعباً فإنه أنهى عمله','تستخدم Although للتعبير عن التناقض ويتبعها جملة كاملة.'],
    ['She asked me where I lived','هي سألتني أين أعيش','في السؤال غير المباشر نرتب الجملة (فاعل ثم فعل في الماضي) بدون علامة استفهام.'],
    ['By the time the police arrived the thief had escaped','بحلول وقت وصول الشرطة كان اللص قد هرب','بعد By the time ماضي بسيط، والحدث الأقدم ماضي تام (had + P.P).'],
    ['We are going to build a new house','نحن ننوي بناء منزل جديد','للتعبير عن النية والتخطيط المسبق نستخدم am/is/are + going to + المصدر.'],
    ['Neither Ahmed nor his friends were late','لا أحمد ولا أصدقاؤه كانوا متأخرين','مع Neither.. nor يتبع الفعل الفاعل الأقرب له (friends جمع فاخترنا were).']
  ],
  s:[
    ['Hardly had he arrived when the train left','بالكاد وصل حتى غادر القطار','مع Hardly في بداية الجملة نستخدم صيغة الإبدال (Inversion): had + فاعل + P.P ثم when.'],
    ['No sooner had she finished than she slept','لم يكد ينتهي عملها حتى نامت','مع No sooner نستخدم had + الفاعل + التصريف الثالث ثم الرابط than.'],
    ['Had you studied harder you would have succeeded','لو كنت ذاكرت بجدية أكبر لكنت نجحت','حذف If في الحالة الثالثة: نبدأ بـ Had + الفاعل + التصريف الثالث.'],
    ['I had my car repaired yesterday','قمت بإصلاح سيارتي أمس (بواسطة فني)','صيغة السببية (Causative): الفاعل + had + المفعول غير العاقل + التصريف الثالث.'],
    ['She must have forgotten her keys at home','لا بد أنها نسيت مفاتيحها في المنزل','استنتاج مؤكد في الماضي: must have + التصريف الثالث للفعل.'],
    ['I wish I had listened to my father','أتمنى لو كنت قد استمعت إلى كلام أبي','التمني والندم في الماضي بعد I wish يأخذ زمن الماضي التام (had + P.P).'],
    ['Not only did he win but he also broke the record','لم يفز فحسب، بل حطم الرقم القياسي أيضاً','عند البدء بـ Not only نقدم الفعل المساعد (did) على الفاعل.'],
    ['It is high time you started revising for exams','لقد حان الوقت بالفعل لتبدأ المراجعة للامتحانات','بعد It is high time + فاعل نستخدم الفعل في الماضي البسيط للتعبير عن الضرورة.'],
    ['The project is believed to be very successful','يُعتقد أن المشروع ناجح جداً','المبني للمجهول مع أفعال الاعتقاد: المفعول + is believed + to + المصدر.'],
    ['Despite being exhausted he continued working','على الرغم من كونه منهكاً، استمر في العمل','بعد Despite يأتي اسم أو فعل مضاف له ing (Gerund).'],
    ['She suggested that he apply for the job','اقترحت عليه أن يتقدم للوظيفة','بعد suggest that + فاعل يأتي الفعل في المصدر (Subjunctive) مع جميع الضمائر.'],
    ['The more you read the more knowledge you gain','كلما قرأت أكثر، اكتسبت معرفة أكثر','قاعدة كلما.. كلما: The + صيغة مقارنة + جملة، The + صيغة مقارنة + جملة.']
  ]
};

/* === بنك الأسئلة المتقدمة (البكالوريا 1 و 2 و 3 ثانوي + أنماط المرادفات وتصحيح الخطأ للإعدادي والابتدائي) === */
var EXTRA_Q=[
  /* --- المرحلة الثانوية (البكالوريا - 's') --- */
  ['Hardly ____ the station when the train departed.','بالكاد وصلنا المحطة حتى غادر القطار.',['had we reached','we had reached','did we reach','have we reached'],0,'مع Hardly في أول الجملة نستخدم Inversion: had + الفاعل + P.P.','g','s'],
  ['No sooner had he seen the police ____ he ran away.','لم يكد يرى الشرطة حتى هرب.',['than','when','then','that'],0,'No sooner تأخذ الرابط than، بينما Hardly/Scarcely تأخذ when.','g','s'],
  ['____ she studied well, she would have passed the exam.','لو كانت ذاكرت جيداً لاجتازت الامتحان.',['Had','If','Should','Were'],0,'تحل Had محل If في الحالة الثالثة: Had + فاعل + P.P.','g','s'],
  ['I ____ my teeth checked by the dentist yesterday.','فحصت أسناني عند طبيب الأسنان أمس.',['had','made','did','let'],0,'صيغة السببية (Causative): had + المفعول + P.P.','g','s'],
  ['The streets are wet. It ____ rained heavily last night.','الشوارع مبللة، لا بد أنها أمطرت بغزارة الليلة الماضية.',['must have','can\'t have','should have','may'],0,'استنتاج مثبت شبه مؤكد في الماضي: must have + P.P.','g','s'],
  ['You ____ have shouted at your friend; it was a mistake.','لم يكن ينبغي أن تصرخ في وجه صديقك؛ كان ذلك خطأ.',['shouldn\'t','mustn\'t','can\'t','needn\'t'],0,'اللوم والعتاب في الماضي: shouldn\'t have + P.P.','g','s'],
  ['I regret wasting my time. I wish I ____ harder last year.','أندم على تضييع وقتي، أتمنى لو كنت عملت بجد العام الماضي.',['had worked','worked','have worked','would work'],0,'التمني في الماضي بعد I wish يأخذ ماضي تام (had + P.P).','g','s'],
  ['It\'s high time we ____ action to protect the environment.','لقد آن الأوان لنتخذ إجراءً لحماية البيئة.',['took','take','have taken','will take'],0,'بعد It\'s high time + فاعل نستخدم الماضي البسيط.','g','s'],
  ['She avoids ____ late at night to stay healthy.','هي تتجنب الأكل في وقت متأخر ليلاً للحفاظ على صحتها.',['eating','to eat','eat','eaten'],0,'الفعل avoid يتبعه دائماً Gerund (فعل + ing).','g','s'],
  [' He stopped ____ a cup of coffee because he was driving for hours.','توقف لكي يشرب فنجان قهوة لأنه كان يقود لساعات.',['to drink','drinking','drink','drank'],0,'stop + to + inf تعني يتوقف عن شيء لكي يفعل شيئاً آخر.','g','s'],
  ['I remember ____ the door before leaving; I\'m sure it\'s locked.','أتذكر أنني أغلقت الباب قبل المغادرة؛ أنا متأكد أنه مغلق.',['locking','to lock','lock','locked'],0,'remember + v-ing تعني يتذكر حدثاً قام به بالفعل في الماضي.','g','s'],
  ['Not only ____ the match, but they also scored four goals.','لم يفوزوا بالمباراة فحسب، بل سجلوا أربعة أهداف أيضاً.',['did they win','they won','they did win','had they win'],0,'عند البدء بـ Not only نقدم الفعل المساعد على الفاعل.','g','s'],
  ['By the end of next year, the government ____ the new bridge.','بحلول نهاية العام القادم، ستكون الحكومة قد بنت الكوبري الجديد.',['will have built','will build','is building','has built'],0,'مع By + زمن في المستقبل نستخدم المستقبل التام (will have + P.P).','g','s'],
  ['This time tomorrow, I ____ on the beach in Alexandria.','في مثل هذا الوقت غداً، سأكون مسترخياً على الشاطئ في الإسكندرية.',['will be relaxing','will relax','am relaxing','have relaxed'],0,'حدث سيستمر في وقت محدد بالمستقبل: مستقبل مستمر (will be + v-ing).','g','s'],
  ['She ____ for three hours before her friend finally arrived.','كانت تنتظر لمدة ثلاث ساعات قبل أن تصل صديقتها أخيراً.',['had been waiting','has been waiting','was waiting','waited'],0,'حدث استمر لفترة قبل حدث آخر في الماضي: ماضي تام مستمر (had been + v-ing).','g','s'],
  ['My manager suggested that Ali ____ the conference.','اقترح مديري أن يحضر علي المؤتمر.',['attend','attends','attended','attending'],0,'بعد suggest that + فاعل نستخدم الفعل في المصدر بدون إضافات (Subjunctive).','g','s'],
  ['The criminal is reported ____ the country last week.','أُفيد أن المجرم قد غادر البلاد الأسبوع الماضي.',['to have left','to leave','leaving','that left'],0,'عندما يكون الحدث في الماضي مع المبني للمجهول نستخدم to have + P.P.','g','s'],
  ['____ his illness, he managed to finish the project on time.','على الرغم من مرضه، تمكن من إنهاء المشروع في الموعد.',['Despite','Although','However','Because'],0,'Despite يتبعها اسم أو شبه جملة، بينما Although يتبعها جملة كاملة.','g','s'],
  ['He worked hard ____ he could support his family.','عمل بجد لكي يتمكن من إعالة أسرته.',['so that','in order to','because','so as to'],0,'so that يتبعها فاعل + can/could + المصدر.','g','s'],
  ['She is ____ an intelligent student that she solved the puzzle in seconds.','إنها طالبة ذكية لدرجة أنها حلت اللغز في ثوانٍ.',['such','so','too','enough'],0,'نستخدم such قبل (a/an + صفة + اسم مفرد يعد) متبوعة بـ that.','g','s'],
  ['Artificial Intelligence has made a huge ____ in modern medicine.','حقق الذكاء الاصطناعي طفرة هائلة في الطب الحديث.',['breakthrough','breakdown','breakout','breakup'],0,'كلمة breakthrough تعني طفرة علمية أو إنجاز كبير.','v','s'],
  ['Successful students always ____ their time эффективно between study and rest.','الطلاب الناجحون يديرون وقتهم دائماً بفعالية بين المذاكرة والراحة.',['manage','waste','ignore','destroy'],0,'manage time تعني يدير أو ينظم الوقت.','v','s'],
  ['The company decided to ____ 50 new engineers this month.','قررت الشركة توظيف 50 مهندساً جديداً هذا الشهر.',['employ','apply','imply','rely'],0,'employ تعني يوظف.','v','s'],
  ['Reading literature helps ____ your awareness of different cultures.','قراءة الأدب تساعد في توسيع وعيك بالثقافات المختلفة.',['broaden','shorten','weaken','frighten'],0,'broaden awareness تعني يوسع الوعي والمدارك.','v','s'],
  /* نمط المرادف والمضاد في السياق (syn) للثانوي */
  ['The ancient temple is "colossal". The synonym of "colossal" is ____.','المعبد القديم ضخم للغاية. مرادف كلمة colossal هو:',['massive','tiny','ordinary','fragile'],0,'colossal و massive كلاهما بمعنى ضخم أو هائل الحجم.','syn','s'],
  ['Strict laws are "mandatory" for road safety. The antonym of "mandatory" is ____.','القوانين الصارمة إلزامية لسلامة الطرق. مضاد كلمة mandatory هو:',['optional','compulsory','necessary','vital'],0,'mandatory تعني إلزامي، ومضادها optional (اختياري).','syn','s'],
  ['His explanation was "ambiguous", so nobody understood. "Ambiguous" means ____.','كان شرحه غامضاً لذلك لم يفهم أحد. معنى ambiguous هو:',['vague','clear','obvious','bright'],0,'ambiguous تعني غامض غير واضح، ومرادفها vague.','syn','s'],
  ['Water is "indispensable" for all living beings. The synonym of "indispensable" is ____.','الماء لا غنى عنه لكل الكائنات الحية. مرادف indispensable هو:',['essential','useless','minor','secondary'],0,'indispensable تعني ضروري لا غنى عنه = essential.','syn','s'],
  ['The medicine had an "adverse" effect on the patient. The antonym of "adverse" is ____.','كان للدواء تأثير سلبي على المريض. مضاد كلمة adverse هو:',['beneficial','harmful','negative','dangerous'],0,'adverse تعني سلبي أو ضار، ومضادها beneficial (مفيد/إيجابي).','syn','s'],
  ['She is very "optimistic" about her exam results. The antonym of "optimistic" is ____.','هي متفائلة جداً بشأن نتائج امتحاناتها. مضاد optimistic هو:',['pessimistic','hopeful','confident','cheerful'],0,'optimistic (متفائل) عكسها pessimistic (متشائم).','syn','s'],
  /* نمط اكتشف الخطأ وصححه (er) للثانوي */
  ['Spot the correction: "If he [studied] harder last term, he would have got full marks."','صحح الكلمة بين القوسين في الجملة الشرطية الثالثة:',['had studied','studies','has studied','would study'],0,'في الحالة الثالثة لـ If (وجود would have + P.P) نستخدم الماضي التام: had studied.','er','s'],
  ['Spot the correction: "I look forward to [see] you at the university conference."','صحح الخطأ بين القوسين:',['seeing','saw','seen','be seen'],0,'التعبير look forward to يتبعه دائماً اسم أو فعل مضاف له ing (seeing).','er','s'],
  ['Spot the correction: "The luggage [are] too heavy to carry alone."','صحح الخطأ بين القوسين:',['is','were','have been','aren\'t'],0,'كلمة luggage اسم لا يعد (Uncountable) ويعامل معاملة المفرد فنقول is.','er','s'],
  ['Spot the correction: "Scarcely had I closed my eyes [than] the phone rang."','صحح الرابط الخاطئ بين القوسين:',['when','then','that','so'],0,'مع Scarcely و Hardly نستخدم الرابط when وليس than.','er','s'],
  ['Spot the correction: "He denied [to steal] the confidential documents."','صحح الخطأ بين القوسين:',['stealing','stole','stolen','to stealing'],0,'الفعل deny يتبعه فعل مضاف له ing (stealing).','er','s'],
  ['Spot the correction: "She [must] have taken the train; I saw her driving her own car."','صحح فعل الاستنتاج الخاطئ بين القوسين:',['can\'t','mustn\'t','should','may'],0,'في الاستنتاج المنفي المتأكد منه في الماضي نستخدم can\'t have + P.P.','er','s'],

  /* --- أنماط جديدة (syn & er) للمرحلة الإعدادية ('m') --- */
  ['The exam was very "simple". The antonym of "simple" is ____.','الامتحان كان بسيطاً جداً. مضاد كلمة simple هو:',['complicated','easy','clear','short'],0,'simple (بسيط/سهل) مضادها complicated (معقد/صعب).','syn','m'],
  ['This museum is "ancient". The synonym of "ancient" is ____.','هذا المتحف قديم وعريق. مرادف كلمة ancient هو:',['very old','modern','new','recent'],0,'ancient تعني قديم جداً = very old.','syn','m'],
  ['Spot the correction: "While I [walked] to school, it started to rain."','صحح الفعل بين القوسين بعد While:',['was walking','walk','have walked','am walking'],0,'بعد While نستخدم الماضي المستمر (was/were + ing).','er','m'],
  ['Spot the correction: "He has lived in Alexandria [since] five years."','صحح الكلمة الخاطئة بين القوسين:',['for','ago','yet','just'],0,'قبل المدة الزمنية المحددة بالعدد (five years) نستخدم for وليس since.','er','m'],
  ['Spot the correction: "Gold is [expensive] than silver."','صحح صيغة المقارنة بين القوسين:',['more expensive','most expensive','as expensive','expensiver'],0,'الصفات الطويلة في المقارنة يسبقها more ثم than.','er','m'],

  /* --- أنماط جديدة (syn & er) للمرحلة الابتدائية ('p') --- */
  ['The elephant is "huge". The synonym of "huge" is ____.','الفيل ضخم. الكلمة التي تعطي نفس معنى huge هي:',['very big','small','fast','thin'],0,'huge تعني ضخم جداً = very big.','syn','p'],
  ['The turtle is "slow". The opposite of "slow" is ____.','السلحفاة بطيئة. عكس كلمة slow هو:',['fast','lazy','late','quiet'],0,'عكس slow (بطيء) هو fast (سريع).','syn','p'],
  ['Spot the correction: "She [play] tennis every Friday."','صحح الفعل بين القوسين:',['plays','playing','played','to play'],0,'مع She في المضارع البسيط نضيف s للفعل: plays.','er','p'],
  ['Spot the correction: "There [is] four books in my bag."','صحح الكلمة بين القوسين مع الاسم الجمع:',['are','am','was','be'],0,'مع الجمع (four books) نستخدم There are.','er','p']
];
if(typeof Q!=='undefined'&&Array.isArray(Q)){Q=Q.concat(EXTRA_Q)}

var SEC_WORDS=[
  ['sustainable','مستدام'],['innovation','ابتكار'],['consequence','نتيجة / عاقبة'],['inevitable','حتمي / لا مفر منه'],
  ['prosperity','ازدهار / رخاء'],['perseverance','مثابرة / إصرار'],['ambitious','طموح'],['overcome','يتغلب على'],
  ['contribute','يساهم'],['productivity','إنتاجية'],['phenomenon','ظاهرة'],['controversial','مثير للجدل'],
  ['significant','هام / ملحوظ'],['implement','ينفذ / يطبق'],['obstacle','عقبة / عائق'],['accompany','يرافق / يصاحب'],
  ['enthusiasm','حماس'],['determination','عزيمة / تصميم'],['artificial','اصطناعي'],['confidential','سري للغاية'],
  ['accurate','دقيق'],['diversity','تنوع'],['heritage','تراث'],['investigate','يحقق في'],['preserve','يحفظ / يصون'],
  ['elaborate','مفصل / متقن'],['reluctant','متردد / غير راغب'],['prestigious','مرموق / ذو مكانة'],['resilience','مرونة / صمود'],['flourish','يزدهر']
];
function getStageWords(){
  if(S.stage==='s')return SEC_WORDS;
  if(typeof WORDS!=='undefined'&&WORDS[S.stage==='p'?'p':'m'])return WORDS[S.stage==='p'?'p':'m'];
  return SEC_WORDS;
}

var SEC_CURR={
  1:{
    units:[
      [
        {q:'Eco-tourism aims to ____ the natural environment while supporting local communities.',ar:'تهدف السياحة البيئية إلى الحفاظ على البيئة الطبيعية مع دعم المجتمعات المحلية.',o:['preserve','destroy','pollute','neglect'],a:0,hint:'preserve تعني يحافظ على أو يصون.'},
        {q:'While I ____ my essay, the electricity suddenly went out.',ar:'بينما كنت أكتب مقالي، انقطعت الكهرباء فجأة.',o:['was writing','wrote','had written','am writing'],a:0,hint:'حدث كان مستمراً في الماضي وقطعه حدث آخر.'},
        {q:'Blood donors are ____ heroes who save lives every day.',ar:'المتبرعون بالدم أبطال كرماء ينقذون الأرواح كل يوم.',o:['generous','selfish','greedy','cruel'],a:0,hint:'generous تعني كريم ومعطاء.'}
      ],
      [
        {q:'My grandfather ____ walk five kilometers to school when he was young.',ar:'اعتاد جدي أن يمشي 5 كيلومترات للمدرسة عندما كان صغيراً.',o:['used to','is used to','uses to','was used'],a:0,hint:'لعادة في الماضي انتهت نستخدم used to + المصدر.'},
        {q:' Dr. Magdi Yacoub is a ____ heart surgeon known worldwide.',ar:'د. مجدي يعقوب جراح قلب رائد ومعروف عالمياً.',o:['pioneering','minor','unknown','lazy'],a:0,hint:'pioneering تعني رائد في مجاله.'},
        {q:'Have you finished ____ the report for the manager yet?',ar:'هل انتهيت من كتابة التقرير للمدير بعد؟',o:['writing','to write','wrote','written'],a:0,hint:'الفعل finish يتبعه دائماً فعل + ing.'}
      ],
      [
        {q:'Never share your password to avoid online ____ and scams.',ar:'لا تشارك كلمة مرورك أبداً لتجنب الاحتيال الإلكتروني.',o:['fraud','honesty','charity','loyalty'],a:0,hint:'fraud تعني احتيال أو نصب.'},
        {q:'She has been learning English ____ she was six years old.',ar:'هي تتعلم الإنجليزية منذ أن كانت في السادسة من عمرها.',o:['since','for','ago','during'],a:0,hint:'since يأتي بعدها جملة في الماضي البسيط كمرجع لبداية الحدث.'}
      ],
      [
        {q:'Good communication skills help you ____ well with your colleagues.',ar:'مهارات التواصل الجيدة تساعدك على التفاعل بشكل جيد مع زملائك.',o:['interact','isolate','quarrel','ignore'],a:0,hint:'interact with تعني يتفاعل ويتواصل مع.'},
        {q:'____ advice you gave me yesterday was davvero invaluable!',ar:'النصيحة التي قدمتها لي أمس كانت لا تقدر بثمن!',o:['The','An','A','No article'],a:0,hint:'نستخدم The لأن كلمة advice هنا محددة ومخصصة بالجملة التي بعدها.'}
      ],
      [
        {q:'Smartphones are connected to the internet via wireless ____.',ar:'تتصل الهواتف الذكية بالإنترنت عبر شبكات لاسلكية.',o:['networks','bricks','cables','mirrors'],a:0,hint:'networks تعني شبكات.'},
        {q:'Look at those dark clouds! It ____ heavily soon.',ar:'انظر إلى تلك السحب المظلمة! سوف تمطر بغزارة قريباً.',o:['is going to rain','rains','rained','will be rained'],a:0,hint:'تنبؤ في المستقبل مبني على دليل مرئي: am/is/are going to + المصدر.'}
      ],
      [
        {q:'Poets use ____ language and metaphors to express deep emotions.',ar:'يستخدم الشعراء لغة تصويرية واستعارات للتعبير عن المشاعر العميقة.',o:['figurative','literal','boring','mechanical'],a:0,hint:'figurative language تعني اللغة المجازية والتصويرية.'},
        {q:'The coach made the players ____ for two extra hours.',ar:'جعل المدرب اللاعبين يتدربون لساعتين إضافيتين.',o:['train','to train','training','trained'],a:0,hint:'في المبني للمعلوم: make + مفعول + مصدر بدون to.'}
      ]
    ],
    story:[
      [
        {q:'In Treasure Island, why did Billy Bones hide at the Admiral Benbow Inn?',ar:'في جزيرة الكنز، لماذا اختبأ القبطان بيلي بونز في نزل أدميرال بينبو؟',o:['To hide his sea chest and treasure map from other pirates','To open a restaurant','To build a new ship','To meet the king'],a:0,hint:'كان يختبئ بصندوقه البحري وخريطة الكنز من القراصنة الآخرين.'},
        {q:'What did the "Black Spot" mean among pirates?',ar:'ماذا كانت تعني "العلامة السوداء" بين القراصنة؟',o:['A official pirate warning of guilt or death','A ticket to a party','A gold coin','A map of London'],a:0,hint:'العلامة السوداء كانت بمثابة إنذار خطير أو حكم بالإقالة/الموت لدى القراصنة.'}
      ],
      [
        {q:'What role did Long John Silver pretend to have on the Hispaniola ship?',ar:'ما الدور الذي تظاهر به لونج جون سيلفر على متن سفينة هيسبانيولا؟',o:['The ship\'s friendly cook','The ship\'s doctor','The island governor','A British soldier'],a:0,hint:'تظاهر بأنه طباخ السفينة الودود ليخفي خطته للتمرد.'}
      ],
      [
        {q:'Where did Jim Hawkins hide when he overheard Silver\'s mutiny plan?',ar:'أين اختبأ جيم هوكينز عندما سمع خطة تمرد سيلفر بالصدفة؟',o:['Inside the apple barrel','Under the captain\'s bed','On top of the mast','In a small boat'],a:0,hint:'كان جيم داخل برميل التفاح وسمع المؤامرة كاملة.'}
      ]
    ]
  }
};
SEC_CURR[2]=SEC_CURR[1];
SEC_CURR[3]=SEC_CURR[1];

function getStageCurr(){
  if(S.stage==='s')return SEC_CURR;
  if(typeof CURRICULUM!=='undefined')return CURRICULUM[S.stage==='p'?'p':'m']||{};
  return {};
}

function mkSentQ(forceIdx){
  var L=SENTENCES[S.stage||'m']||SENTENCES.m;
  var i=(forceIdx!==undefined)?forceIdx:Math.floor(Math.random()*L.length);
  var item=L[i];if(!item)return null;
  var en=item[0],ar=item[1],hint=item[2];
  var words=en.split(' ');
  var q=[en,ar,[en,'ترتيب خاطئ'],0,en+' — '+hint,'sb',S.stage];
  q[8]='sb:'+i;
  q[10]=words;
  return q;
}
function sbPlayBoxHtml(){
  return '<div id="sbArea">'+
    '<div class="sm" style="margin-bottom:4px">الجملة التي كوّنتها (اضغط على أي كلمة لإرجاعها):</div>'+
    '<div id="sbSlot" class="sb-slot"><span class="sm" style="width:100%;text-align:center;opacity:0.7">اضغط على الكلمات بالأسفل بالترتيب الصحيح 👇</span></div>'+
    '<div class="sm" style="margin:6px 0 4px">الكلمات المبعثرة المتاحة:</div>'+
    '<div id="sbBank" class="sb-bank">'+
      G.sbPool.map(function(obj,pi){
        return '<button class="w-chip" id="wcp_'+pi+'" onclick="sbTapPool('+pi+')">'+esc(obj.w)+'</button>';
      }).join('')+
    '</div>'+
    '<div class="row" style="margin-top:8px;gap:8px">'+
      '<button id="sbSubBtn" class="btn" style="flex:2;font-size:16px;min-height:42px;padding:8px;background:linear-gradient(135deg,#2F6B4A,#1B432C);opacity:0.5" onclick="sbSubmit()" disabled>✅ تأكيد الجملة</button>'+
      '<button id="sbClrBtn" class="btn t" style="flex:1;font-size:14px;min-height:42px;padding:8px" onclick="sbClear()">🔄 مسح</button>'+
    '</div>'+
  '</div>';
}
function sbTapPool(pi){
  if(!G||G.done)return;
  if(G.sbSel.indexOf(pi)>=0)return;
  G.sbSel.push(pi);
  tone(600+G.sbSel.length*45,0,0.07,'triangle',0.12);
  sbRefreshUI();
}
function sbTapSlot(si){
  if(!G||G.done)return;
  G.sbSel.splice(si,1);
  tone(420,0,0.07,'sine',0.1);
  sbRefreshUI();
}
function sbClear(){
  if(!G||G.done)return;
  G.sbSel=[];
  sbRefreshUI();
}
function sbRefreshUI(){
  var slot=$('#sbSlot'),subBtn=$('#sbSubBtn');
  if(!slot)return;
  if(!G.sbSel.length){
    slot.innerHTML='<span class="sm" style="width:100%;text-align:center;opacity:0.7">اضغط على الكلمات بالأسفل بالترتيب الصحيح 👇</span>';
  }else{
    slot.innerHTML=G.sbSel.map(function(pi,si){
      return '<button class="w-chip in-slot" onclick="sbTapSlot('+si+')">'+esc(G.sbPool[pi].w)+'</button>';
    }).join('');
  }
  G.sbPool.forEach(function(_,pi){
    var b=document.getElementById('wcp_'+pi);
    if(b)b.classList.toggle('used',G.sbSel.indexOf(pi)>=0);
  });
  if(subBtn){
    var ready=(G.sbSel.length===G.sbTarget.length);
    subBtn.disabled=!ready;
    subBtn.style.opacity=ready?'1':'0.5';
  }
}
function sbSubmit(){
  if(!G||G.done||G.sbSel.length!==G.sbTarget.length)return;
  var built=G.sbSel.map(function(pi){return G.sbPool[pi].w}).join(' ');
  var target=G.sbTarget.join(' ');
  var isOk=(built.toLowerCase()===target.toLowerCase());
  var slot=$('#sbSlot'),subBtn=$('#sbSubBtn'),clrBtn=$('#sbClrBtn');
  if(slot)slot.classList.add(isOk?'ok':'bad');
  if(subBtn)subBtn.style.display='none';
  if(clrBtn)clrBtn.style.display='none';
  if(G.sbOnly){
    pickSBOnly(isOk,built,target);
  }else{
    pick(isOk?0:1);
  }
}
function sbIntro(){
  app.classList.remove('fade-in');void app.offsetWidth;app.classList.add('fade-in');
  clearInterval(G&&G.t);
  var cnt=S.sbOk||0;
  app.innerHTML='<div class="hd" style="background:linear-gradient(135deg,#2F5F5A,#1B3B38);border-color:#FFD700"><h1>تحدي تركيب الجمل التفاعلي 🧩</h1><div>رتّب الكلمات المبعثرة وابنِ جملاً إنجليزية سليمة!</div></div>'+
    '<div class="card row" style="align-items:flex-start">'+misterImg('c',58)+
      '<div class="sp" style="font-size:14px;line-height:1.7;font-weight:700">أهلاً بيك يا مهندس الجمل! في التحدي ده مفيش اختيارات جاهزة للتخمين.. هتظهرلك الترجمة بالعربي وكلمات مبعثرة، ومهمتك تضغط على الكلمات بالترتيب الصح عشان تركّب جملة إنجليزية سليمة ١٠٠٪!</div>'+
    '</div>'+
    '<div class="card" style="line-height:1.9;font-size:14px">'+
      '<div class="tag g" style="margin-bottom:8px">مميزات وقواعد تحدي تركيب الجمل</div>'+
      '🧩 <b>5 جمل في كل جولة:</b> مناسبة لمرحلتك الدراسية ('+stgFullLbl()+').<br>'+
      '🔊 <b>نطق صوتي تلقائي:</b> بمجرد تركيب الجملة صح، هتسمع نطقها الإنجليزي الصحيح فوراً!<br>'+
      '💡 <b>مساعدة أول كلمتين:</b> تقدر تستخدم زر <b>«💡 تلميح أول كلمتين»</b> مرة مجاناً في كل جولة لو جملة وقفت معاك!<br>'+
      '❤️ <b>بدون خصم قلوب:</b> التحدي ده مخصص لتقوية التأسيس والكتابة ومش بيخصم من قلوبك اليومية!<br>'+
      '🏅 <b>وسام مهندس الجمل:</b> ركّب 20 جملة صح وافتح وسام ولقب <b>«🧩 مهندس الجمل» (+150 عملة)</b>!'+
    '</div>'+
    '<div class="card row" style="justify-content:space-around;background:#FFE8B5">'+
      '<div style="text-align:center"><div class="sm">إجمالي الجمل اللي ركبتها</div><div class="big" style="font-size:28px;color:#2F6B4A">'+cnt+' <span style="font-size:14px">جملة 🌟</span></div></div>'+
      '<div style="text-align:center"><div class="sm">رصيد عملاتك</div><div class="big" style="font-size:28px;color:#7A3B3B">'+S.coins+' 🪙</div></div>'+
    '</div>'+
    '<div class="sp"></div>'+
    '<button class="btn" style="font-size:20px;background:linear-gradient(135deg,#2F6B4A,#1B432C);border-color:#FFD700" onclick="startSBMode()">🚀 ابدأ تحدي تركيب الجمل الآن!</button>'+
    '<button class="btn t" onclick="home()">رجوع للرئيسية</button>';
}
function startSBMode(){
  clearInterval(G&&G.t);
  var L=SENTENCES[S.stage||'m']||SENTENCES.m;
  var idxs=shuffle(L.map(function(_,i){return i})).slice(0,5);
  var qs=idxs.map(function(i){return mkSentQ(i)});
  G={sbOnly:true,lv:6,tier:1,n:qs.length,T:22,left:22,qs:qs,i:0,ok:0,combo:0,earned:0,bad:[],done:false,freeHint:1};
  showSBMode();
}
function showSBMode(){
  app.classList.remove('fade-in');void app.offsetWidth;app.classList.add('fade-in');
  var q=G.qs[G.i];G.left=G.T;G.done=false;G.usedHelpThisQ=false;
  G.sbTarget=q[10];
  G.sbPool=shuffle(G.sbTarget.map(function(w,idx){return {w:w,id:idx}}));
  if(G.sbPool.map(function(x){return x.w}).join(' ')===G.sbTarget.join(' ')&&G.sbPool.length>1){var tmp=G.sbPool[0];G.sbPool[0]=G.sbPool[1];G.sbPool[1]=tmp}
  G.sbSel=[];
  app.innerHTML='<div class="row">'+
      '<div class="chip" style="background:#2F5F5A;color:#FFE9B8;border-color:#FFD700">🧩 جملة '+(G.i+1)+' / '+G.n+'</div>'+
      '<div class="chip">✅ صح: '+G.ok+'</div>'+
      '<div class="sp"></div>'+
      '<button id="mb" class="pwb" style="flex:none;min-height:36px;padding:4px 10px" aria-label="الصوت" onclick="toggleSnd(1)">'+spk()+'</button>'+
      '<div class="chip">'+coin()+'<span id="cn">'+S.coins+'</span></div>'+
    '</div>'+
    '<div class="row"><span class="sm">الوقت:</span><div class="bar"><i id="bf" style="width:100%"></i></div><div class="tm" id="tm">'+G.T+'</div></div>'+
    '<div class="row">'+
      '<button id="sbHintB" class="pwb" onclick="useSBFreeHint()" '+(G.freeHint<1?'disabled':'')+'>💡 تلميح أول كلمتين (مجاناً ×'+G.freeHint+')</button>'+
      '<button class="pwb" onclick="speak(G.qs[G.i][0])">🔊 اسمع الجملة</button>'+
    '</div>'+
    '<div class="card" style="text-align:center">'+
      '<div class="tag g">رتّب الكلمات لتكوين هذه الجملة بالإنجليزي</div>'+
      '<div style="font-size:19px;font-weight:900;color:#7A3B3B;margin-top:8px">« '+esc(q[1])+' »</div>'+
    '</div>'+
    sbPlayBoxHtml()+
    '<div id="fb"></div>';
  clearInterval(G.t);
  G.t=setInterval(function(){
    G.left-=0.1;
    if(G.left<=0){G.left=0;pickSBOnly(false,'(انتهى الوقت)',G.sbTarget.join(' '));return}
    if($('#bf'))$('#bf').style.width=Math.min(100,G.left/G.T*100)+'%';
    if($('#tm'))$('#tm').textContent=Math.ceil(G.left);
  },100);
}
function useSBFreeHint(){
  if(!G||G.done||G.freeHint<1)return;
  G.freeHint--;markHelp();
  G.sbSel=[];
  for(var k=0;k<Math.min(2,G.sbTarget.length);k++){
    var w=G.sbTarget[k];
    for(var pi=0;pi<G.sbPool.length;pi++){
      if(G.sbPool[pi].w===w&&G.sbSel.indexOf(pi)<0){G.sbSel.push(pi);break;}
    }
  }
  ding();
  var hb=$('#sbHintB');if(hb){hb.disabled=true;hb.textContent='💡 استخدمت التلميح'}
  sbRefreshUI();
}
function pickSBOnly(good,built,target){
  if(G.done)return;G.done=true;clearInterval(G.t);
  var q=G.qs[G.i],msg='';
  var subBtn=$('#sbSubBtn'),clrBtn=$('#sbClrBtn');
  if(subBtn)subBtn.style.display='none';
  if(clrBtn)clrBtn.style.display='none';
  if(good){
    G.ok++;G.combo++;
    S.sbOk=(S.sbOk||0)+1;
    var gain=15+Math.floor(G.left/2)+(S.role==='thief'?5:0);
    if(G.combo%3===0)gain+=12;
    var helped=!!G.usedHelpThisQ;if(helped)gain=Math.ceil(gain*0.5);
    statSolved(helped);
    S.coins+=gain;G.earned+=gain;
    creditPts(gain);roomAdd(gain);
    tsAdd(q,1);mTick('a');
    var bm=bdgCheck();
    msg='تركيب ممتاز! +'+gain+' عملة'+(helped?' (نصف الدرجة لاستخدام مساعدة 💡)':'')+(bm?' • '+bm:'');
    sfxOk(G.combo%3===0);
    if(!S.mute)speakAfterCheer(target);
  }else{
    G.combo=0;
    G.bad.push(q);
    tsAdd(q,0);
    msg='ترتيب غير صحيح! الجملة الصحيحة هي:';
    sfxBad();
  }
  if($('#cn'))$('#cn').textContent=S.coins;
  save();
  var last=(G.i>=G.n-1);
  $('#fb').innerHTML='<div class="card" style="border-color:'+(good?'#2F6B4A':'#8B2E2E')+'">'+
    '<div class="row" style="align-items:flex-start">'+misterImg(good?'c':'h',46)+
      '<div class="sp">'+
        '<div style="font-weight:900;color:'+(good?'#2F6B4A':'#8B2E2E')+'">'+msg+'</div>'+
        '<div style="direction:ltr;text-align:left;font-size:18px;font-weight:900;color:#2F5F5A;margin:4px 0">'+esc(target)+'</div>'+
        '<div class="sm">'+esc(q[4].split(' — ')[1]||q[4])+'</div>'+
      '</div>'+
    '</div>'+
  '</div>'+
  '<button class="btn t" style="width:100%;margin-top:8px" onclick="'+(last?'endSBMode()':'G.i++;showSBMode()')+'">'+(last?'شوف نتيجتك النهائية 🏆':'الجملة التالية ⬅️')+'</button>';
}
function endSBMode(){
  app.classList.remove('fade-in');void app.offsetWidth;app.classList.add('fade-in');
  var full=(G.ok===G.n),bonus=full?40:(G.ok>=3?15:0);
  if(bonus>0){S.coins+=bonus;G.earned+=bonus;creditPts(bonus);roomAdd(bonus)}
  if(G.ok>=3){S.nr=(S.nr||0)+1;mTick('r');dayRoundDone()}
  var bm=bdgCheck();
  save();submit();
  if(G.ok>=3)sfxWin();
  var rv=G.bad.length?'<div class="card" style="display:flex;flex-direction:column;gap:8px"><div class="tag">مراجعة الجمل</div>'+G.bad.map(function(q){return'<div><b style="direction:ltr;display:block;text-align:left;color:#2F5F5A">'+esc(q[0])+'</b><span class="sm">'+esc(q[1])+' • '+esc(q[4].split(' — ')[1]||'')+'</span></div>'}).join('')+'</div>':'';
  app.innerHTML='<div class="hd" style="background:linear-gradient(135deg,#2F5F5A,#1B3B38);border-color:#FFD700"><h1>'+(full?'مهندس جمل عبقري! 🧩👑':'أنهيت جولة تركيب الجمل! 🧩')+'</h1><div>ركّبت '+G.ok+' من '+G.n+' جمل صحيحة</div></div>'+
    '<div class="card row">'+misterImg(G.ok>=3?'c':'h',54)+
      '<div class="sp" style="font-weight:700;font-size:14px;line-height:1.7">'+(full?'علامة كاملة يا بطل! ركبت كل الجمل صح بدون ولا غلطة وخدت +40 عملة مكافأة إضافية!':(G.ok>=3?'عاش يا بطل! تركيبك للجمل ممتاز، راجع الجمل اللي وقفت معاك وجرب جولة كمان.':'ولا يهمك! تركيب الجمل بيعلمك ترتيب الفاعل والفعل صح في الإنجليزي، راجع الشرح تحت وجرب تاني!'))+'</div>'+
    '</div>'+
    (bm?'<div class="card" style="background:#E3B03F;text-align:center;font-weight:900">'+bm+'</div>':'')+
    '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">'+
      '<div class="card" style="text-align:center"><div class="sm">جمل صحيحة</div><div class="big" style="font-size:28px;color:#2F6B4A">'+G.ok+' / '+G.n+'</div></div>'+
      '<div class="card" style="text-align:center"><div class="sm">العملات المكتسبة</div><div class="big" style="font-size:28px;color:#7A3B3B">+'+G.earned+' 🪙</div></div>'+
    '</div>'+
    rv+
    '<button class="btn" style="font-size:19px;background:linear-gradient(135deg,#2F6B4A,#1B432C)" onclick="startSBMode()">🔄 العب جولة تركيب جمل جديدة</button>'+
    '<button class="btn t" onclick="home()">🏠 الرئيسية</button>';
}
/* === ١. نمط التحدي الصوتي والميكروفون: انطق واضرب الوحش (Speak to Attack 🎙️🗣️) === */
var SPK_BANK={
  p12:[
    ['Apple','تفاحة 🍎','انطق كلمة Apple بوضوح.'],
    ['School','مدرسة 🏫','انطق كلمة School بوضوح.'],
    ['Happy','سعيد 😊','انطق كلمة Happy بوضوح.'],
    ['Water','ماء 💧','انطق كلمة Water بوضوح.'],
    ['I am a clever boy','أنا ولد شاطر 🌟','انطق الجملة كلمة كلمة بهدوء.'],
    ['She is my mother','هي أمي ❤️','انطق الجملة بوضوح.'],
    ['I can swim fast','أنا أستطيع السباحة بسرعة 🏊‍♂️','انطق الجملة بوضوح.'],
    ['This is a big cat','هذه قطة كبيرة 🐱','انطق الجملة بوضوح.'],
    ['Yellow','أصفر 💛','انطق اللون Yellow بوضوح.'],
    ['Thank you very much','شكراً جزيلاً لك 🙏','انطق التحية بوضوح.']
  ],
  p36:[
    ['We go to school every day','نحن نذهب إلى المدرسة كل يوم 🎒','انطق الجملة كاملة بوضوح.'],
    ['She plays tennis on Friday','هي تلعب التنس يوم الجمعة 🎾','لا تنسَ صوت الـ s في plays.'],
    ['Yesterday I visited the zoo','أمس زرت حديقة الحيوان 🦁','انطق الفعل الماضي visited بوضوح.'],
    ['Alexandria is a beautiful city','الإسكندرية مدينة جميلة 🌊','انطق اسم الإسكندرية والصفة بوضوح.'],
    ['My father works in a hospital','أبي يعمل في مستشفى 🏥','انطق الجملة بهدوء ووضوح.'],
    ['What time do you get up','في أي وقت تستيقظ؟ ⏰','انطق السؤال بنبرة واضحة.'],
    ['Reading books is very useful','قراءة الكتب مفيدة جداً 📚','انطق الجملة بوضوح.'],
    ['The giraffe is taller than the horse','الزرافة أطول من الحصان 🦒','انطق صيغة المقارنة taller than بوضوح.']
  ],
  m:[
    ['If you study hard you will succeed','إذا ذاكرت بجد سوف تنجح 🎓','انطق جملة الشرط بوضوح وثقة.'],
    ['He has lived in Egypt for ten years','هو يعيش في مصر منذ عشر سنوات 🇪🇬','انطق المضارع التام بوضوح.'],
    ['While I was walking I met my friend','بينما كنت أمشي قابلت صديقي 🤝','انطق الجملة المركبة بهدوء.'],
    ['English is spoken all over the world','اللغة الإنجليزية يُتحدث بها حول العالم 🌍','انطق الجملة بوضوح.'],
    ['You should always help your parents','ينبغي دائماً أن تساعد والديك ❤️','انطق الجملة بوضوح.'],
    ['Have you ever travelled by plane','هل سافرت من قبل بالطائرة؟ ✈️','انطق السؤال بوضوح.'],
    ['Practice makes perfect','الممارسة تصنع الإتقان 🔥','انطق الحكمة الإنجليزية الشهيرة.'],
    ['Knowledge is power','المعرفة قوة 💡','انطق العبارة بوضوح.']
  ],
  s:[
    ['Artificial intelligence is changing the future','الذكاء الاصطناعي يغير المستقبل 🤖','انطق المصطلح العلمي بوضوح.'],
    ['Hard work and perseverance lead to success','العمل الجاد والمثابرة يقودان إلى النجاح 🏆','انطق الكلمات المتقدمة بثقة.'],
    ['We must protect our natural environment','يجب أن نحمي بيئتنا الطبيعية 🌱','انطق الجملة بوضوح.'],
    ['Education is the key to prosperity','التعليم هو مفتاح الازدهار والرخاء 🎓','انطق الجملة بطلاقة.'],
    ['Never give up on your dreams','لا تتخلَّ أبداً عن أحلامك ⭐','انطق الجملة بحماس ووضوح.'],
    ['Time management is essential for students','إدارة الوقت ضرورية للطلاب ⏱️','انطق الجملة بوضوح.']
  ]
};
var SR_INST=null,SPK_REC=false;
function hasSpeechRec(){
  return !!(window.SpeechRecognition || window.webkitSpeechRecognition);
}
function getSpkPool(){
  var st=S.stage||'m',gr=S.grade||1;
  if(st==='p')return (gr<=2)?SPK_BANK.p12:SPK_BANK.p36;
  if(st==='s')return SPK_BANK.s;
  return SPK_BANK.m;
}
function normSpkStr(s){
  return String(s||'').toLowerCase().replace(/[^a-z0-9\s]/g,'').replace(/\s+/g,' ').trim();
}
function calcSpkMatch(target,said){
  var t=normSpkStr(target),s=normSpkStr(said);
  if(!s)return 0;
  if(t===s || s.indexOf(t)>=0)return 100;
  var tw=t.split(' '),sw=s.split(' ');
  var matched=0;
  tw.forEach(function(w){
    if(sw.indexOf(w)>=0)matched++;
    else{
      for(var i=0;i<sw.length;i++){
        if(w.length>=4 && sw[i].length>=4 && (w.slice(0,3)===sw[i].slice(0,3))) {matched+=0.75;break;}
      }
    }
  });
  return Math.min(100,Math.round((matched/tw.length)*100));
}
function spkIntro(){
  app.classList.remove('fade-in');void app.offsetWidth;app.classList.add('fade-in');
  clearInterval(G&&G.t);
  var cnt=S.spkOk||0,sup=hasSpeechRec();
  app.innerHTML='<div class="hd" style="background:linear-gradient(135deg,#7A3B3B,#4A1C1C);border-color:#FFD700"><h1>انطق واضرب الوحش 🎙️🗣️</h1><div>تحدي الميكروفون والنطق الصحيح (Speak to Attack)</div></div>'+
    '<div class="card row" style="align-items:flex-start">'+misterImg('c',58)+
      '<div class="sp" style="font-size:14px;line-height:1.7;font-weight:700">أهلاً بيك في تحدي الأبطال الصوتى! هنا سلاحك هو <b>صوتك ونطقك السليم للإنجليزي</b>. اسمع الجملة الأول، وبعدين اضغط على المايك وانطقها بصوت واضح عشان تضرب الوحش!</div>'+
    '</div>'+
    '<div class="card" style="line-height:1.9;font-size:14px">'+
      '<div class="tag g" style="margin-bottom:8px">إزاي تلعب وتكسب في تحدي المايك؟</div>'+
      '🔊 <b>١. اسمع الأول:</b> اضغط على <b>«اسمع النطق الصحيح»</b> وركّز في مخارج الحروف.<br>'+
      '🎙️ <b>٢. انطق بثقة:</b> اضغط على زر المايك الدائري وانطق الكلمة أو الجملة بصوت مسموع وواضح.<br>'+
      '⚔️ <b>٣. اضرب الوحش:</b> لو نطقك سليم بنسبة <b>65% فأكثر</b> هتضرب الوحش وتكسب عملات ونقاط فورية!<br>'+
      '🤫 <b>وضع المكان الهادئ:</b> لو مفيش مايك متاح في متصفحك أو قاعد في مكان هادئ، تقدر تستخدم <b>«التدريب الصوتي البديل»</b> في نفس الشاشة!<br>'+
      '🏅 <b>وسام المتحدث الفصيح:</b> انطق 15 جملة صح وافتح وسام ولقب <b>«🎙️ المتحدث الفصيح» (+180 عملة)</b>!'+
    '</div>'+
    (!sup?'<div class="card" style="background:#FFF3E0;border-color:#D9742B;font-size:13px;font-weight:700;text-align:center">💡 متصفحك الحالي لا يدعم المايك المباشر (يفضل فتح اللعبة من Google Chrome)، ولكن فعّلنا لك <b>نمط التدريب السمعي والنطقي الذكي</b> لتلعب وتتدرب فوراً!</div>':'')+
    '<div class="card row" style="justify-content:space-around;background:#FFE8B5">'+
      '<div style="text-align:center"><div class="sm">جمل نطقتها صح</div><div class="big" style="font-size:28px;color:#2F6B4A">'+cnt+' <span style="font-size:14px">جملة 🎙️</span></div></div>'+
      '<div style="text-align:center"><div class="sm">رصيد عملاتك</div><div class="big" style="font-size:28px;color:#7A3B3B">'+S.coins+' 🪙</div></div>'+
    '</div>'+
    '<div class="sp"></div>'+
    '<button class="btn" style="font-size:20px;background:linear-gradient(135deg,#2F6B4A,#1B432C);border-color:#FFD700" onclick="startSpkMode()">🎙️ ابدأ تحدي النطق الآن!</button>'+
    '<button class="btn t" onclick="home()">رجوع للرئيسية</button>';
}
function startSpkMode(){
  clearInterval(G&&G.t);
  var pool=shuffle(getSpkPool().slice()).slice(0,5);
  G={spkMode:true,lv:10,tier:1,n:pool.length,qs:pool,i:0,ok:0,mhp:pool.length,mx:pool.length,earned:0,done:false,heard:'',score:0};
  showSpkQ();
}
function showSpkQ(){
  app.classList.remove('fade-in');void app.offsetWidth;app.classList.add('fade-in');
  var item=G.qs[G.i];
  G.done=false;G.heard='';G.score=0;SPK_REC=false;
  var sup=hasSpeechRec();
  app.innerHTML='<div class="row">'+
      '<div class="chip" style="background:#7A3B3B;color:#FFE9B8;border-color:#FFD700">🎙️ تحدي '+(G.i+1)+' / '+G.n+'</div>'+
      '<div class="chip">✅ صح: '+G.ok+'</div>'+
      '<div class="sp"></div>'+
      '<div class="chip">'+coin()+'<span id="cn">'+S.coins+'</span></div>'+
    '</div>'+
    '<div class="card" style="padding:8px">'+
      '<div class="row"><span class="sm">وحش الصمت • انطق بالإنجليزي لهزيمته!</span><div class="bar m"><i id="mh" style="width:'+(G.mhp/G.mx*100)+'%"></i></div></div>'+
      '<div id="mon" style="text-align:center"><div id="ms" style="display:inline-block;transform:scale(.82)">'+monster(10,S.eq.ch)+'</div></div>'+
    '</div>'+
    '<div class="card" style="text-align:center;background:linear-gradient(135deg,#FFFDF7,#FFE8B5);border:2.5px solid #2F5F5A">'+
      '<div class="tag g">اسمع الجملة ثم انطقها بصوتك</div>'+
      '<div style="direction:ltr;font-size:25px;font-weight:900;color:#7A3B3B;margin:10px 0;line-height:1.4">'+esc(item[0])+'</div>'+
      '<div style="font-size:16px;font-weight:700;color:#2F5F5A;border-top:2px dashed #C9973F;padding-top:6px">'+esc(item[1])+'</div>'+
      '<button class="btn t" style="margin-top:10px;font-size:15px;min-height:40px;padding:6px 18px;display:inline-flex;align-items:center;gap:8px" onclick="speak(G.qs[G.i][0])">🔊 اسمع النطق الصحيح أولاً</button>'+
    '</div>'+
    '<div class="card" style="text-align:center;padding:16px" id="spkCtrl">'+
      (sup
        ? '<button id="micBtn" class="mic-btn" onclick="toggleMicRec()">🎙️</button>'+
          '<div id="micStatus" style="font-weight:900;font-size:15px;margin-top:8px;color:#2F5F5A">اضغط على المايك وانطق الجملة بالإنجليزي 👆</div>'+
          '<div id="micHeard" class="sm" style="margin-top:4px;min-height:20px;direction:ltr"></div>'+
          '<div style="margin-top:10px;border-top:1px dashed rgba(138,106,74,0.35);padding-top:8px">'+
            '<button class="pwb" style="font-size:12px;min-height:34px;padding:4px 10px" onclick="spkFallbackCheck()">🤫 لا يوجد مايك حاليًا؟ تدرب صوتياً واختبر نفسك</button>'+
          '</div>'
        : '<div style="font-weight:900;font-size:15px;color:#7A3B3B;margin-bottom:8px">🎧 التدريب النطقي الذكي (متصفحك بدون مايك مباشر)</div>'+
          '<div class="sm" style="margin-bottom:10px">١. اضغط على «🔊 اسمع النطق الصحيح» فوق.<br>٢. انطق الجملة بصوت عالي ٣ مرات ثم اضغط تحت لتأكيد نطقك:</div>'+
          '<button class="btn" style="width:100%;background:linear-gradient(135deg,#2F6B4A,#1B432C);font-size:17px" onclick="evalSpkResult(100,G.qs[G.i][0])">✅ سمعتها ونطقتها بصوت واضح!</button>'
      )+
    '</div>'+
    '<div id="fb"></div>'+
    '<button class="btn t" style="font-size:13px;min-height:38px" onclick="home()">العودة للرئيسية</button>';
  if(!S.mute)setTimeout(function(){if(G&&G.spkMode)speak(item[0])},350);
}
function spkFallbackCheck(){
  if(!G||G.done)return;
  speak(G.qs[G.i][0]);
  var ctrl=$('#spkCtrl');
  if(ctrl){
    ctrl.innerHTML='<div style="font-weight:900;font-size:15px;color:#2F5F5A;margin-bottom:8px">🗣️ انطق الجملة بصوتك الآن بعد سماعها:</div>'+
      '<div style="direction:ltr;font-weight:900;font-size:20px;color:#7A3B3B;margin-bottom:10px">'+esc(G.qs[G.i][0])+'</div>'+
      '<div class="row" style="gap:8px">'+
        '<button class="btn" style="flex:2;background:linear-gradient(135deg,#2F6B4A,#1B432C);font-size:15px" onclick="evalSpkResult(95,G.qs[G.i][0])">✅ نطقتها صح وواضح!</button>'+
        '<button class="btn t" style="flex:1;font-size:14px" onclick="speak(G.qs[G.i][0])">🔊 اسمع تاني</button>'+
      '</div>';
  }
}
function toggleMicRec(){
  if(!G||G.done)return;
  var SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!SR){spkFallbackCheck();return}
  if(SPK_REC && SR_INST){
    try{SR_INST.stop()}catch(e){}
    SPK_REC=false;
    return;
  }
  try{
    if('speechSynthesis' in window)speechSynthesis.cancel();
    var rec=new SR();
    SR_INST=rec;
    rec.lang='en-US';
    rec.interimResults=false;
    rec.maxAlternatives=3;
    SPK_REC=true;
    var mb=$('#micBtn'),st=$('#micStatus');
    if(mb)mb.classList.add('rec');
    if(st){st.textContent='🔴 جاري الاستماع.. انطق الجملة الآن!';st.style.color='#B23A3A'}
    tone(660,0,0.08,'sine',0.12);
    rec.onresult=function(ev){
      SPK_REC=false;
      if($('#micBtn'))$('#micBtn').classList.remove('rec');
      var bestPct=0,bestTxt='';
      var target=G.qs[G.i][0];
      var resList=ev.results[0];
      for(var a=0;a<resList.length;a++){
        var trTxt=resList[a].transcript||'';
        var p=calcSpkMatch(target,trTxt);
        if(p>=bestPct){bestPct=p;bestTxt=trTxt}
      }
      evalSpkResult(bestPct,bestTxt);
    };
    rec.onerror=function(err){
      SPK_REC=false;
      if($('#micBtn'))$('#micBtn').classList.remove('rec');
      var stEl=$('#micStatus');
      if(stEl){
        stEl.innerHTML='لم نتمكن من سماع الصوت بوضوح ('+(err.error||'تأكد من إذن المايك')+'). جرّب الضغط مرة أخرى أو استخدم زر التدريب بالأسفل 👇';
        stEl.style.color='#8B2E2E';
      }
    };
    rec.onend=function(){
      if(SPK_REC){
        SPK_REC=false;
        if($('#micBtn'))$('#micBtn').classList.remove('rec');
      }
    };
    rec.start();
  }catch(e){
    spkFallbackCheck();
  }
}
function evalSpkResult(pct,heardTxt){
  if(!G||G.done)return;
  var item=G.qs[G.i];
  var good=(pct>=65);
  var mh=$('#micHeard'),st=$('#micStatus');
  if(mh&&heardTxt)mh.innerHTML='ما سمعه المايك: <b>"'+esc(heardTxt)+'"</b> (دقة النطق: <b>'+pct+'%</b>)';
  if(!good){
    sfxBad(true);
    anim('atk');changeBossExpression('angry');
    if(st){
      st.innerHTML='⚠️ دقة النطق '+pct+'% — اسمع الجملة مرة تانية وحاول تنطقها بوضوح أكتر!';
      st.style.color='#8B2E2E';
    }
    $('#fb').innerHTML='<div class="card row" style="border-color:#8B2E2E">'+misterImg('h',46)+
      '<div class="sp"><div style="font-weight:900;color:#8B2E2E">قربت جداً يا بطل! اضغط على المايك وجرّب تنطقها كمان مرة، أو تخطَّ للجملة التالية.</div><div class="sm">'+esc(item[2])+'</div></div>'+
    '</div>'+
    '<button class="btn t" style="width:100%;margin-top:8px" onclick="'+(G.i>=G.n-1?'endSpkMode()':'G.i++;showSpkQ()')+'">تخطي للجملة التالية ⬅️</button>';
    return;
  }
  G.done=true;
  G.ok++;
  G.mhp=Math.max(0,G.mhp-1);
  S.spkOk=(S.spkOk||0)+1;statSolved(false);
  var gain=20+(pct>=90?10:0);
  S.coins+=gain;G.earned+=gain;
  creditPts(gain);roomAdd(gain);
  if(S.ts){var a=S.ts.listen||(S.ts.listen=[0,0]);a[0]++;a[1]++}
  mTick('a');mTick('ls');
  var bm=bdgCheck();
  if($('#cn'))$('#cn').textContent=S.coins;
  if($('#mh'))$('#mh').style.width=(G.mhp/G.mx*100)+'%';
  var ctrl=$('#spkCtrl');
  if(ctrl)ctrl.innerHTML='<div style="font-size:32px">🎙️✅</div><div style="font-weight:900;font-size:17px;color:#2F6B4A">نطق ممتاز يا بطل! (دقة النطق: '+pct+'%)</div>'+(heardTxt?'<div class="sm" style="direction:ltr;margin-top:4px">"'+esc(heardTxt)+'"</div>':'');
  anim('hit');sfxOk(true);changeBossExpression(G.mhp<=0?'win':'hit');
  save();
  var last=(G.i>=G.n-1);
  $('#fb').innerHTML='<div class="card row" style="border-color:#2F6B4A">'+misterImg('c',48)+
    '<div class="sp"><div style="font-weight:900;color:#2F6B4A">🎉 عاش على نطقك الجميل! +'+gain+' عملة ذهبية'+(bm?' • '+bm:'')+'</div><div class="sm">'+esc(item[2])+'</div></div>'+
  '</div>'+
  '<button class="btn" style="width:100%;margin-top:8px;font-size:18px;background:linear-gradient(135deg,#2F6B4A,#1B432C)" onclick="'+(last?'endSpkMode()':'G.i++;showSpkQ()')+'">'+(last?'شوف نتيجتك النهائية 🏆':'الجملة التالية ⬅️')+'</button>';
}
function endSpkMode(){
  app.classList.remove('fade-in');void app.offsetWidth;app.classList.add('fade-in');
  var bonus=(G.ok===G.n)?40:(G.ok>=3?20:0);
  if(bonus>0){S.coins+=bonus;G.earned+=bonus;creditPts(bonus);roomAdd(bonus)}
  if(G.ok>=3){S.nr=(S.nr||0)+1;mTick('r');mTick('w');dayRoundDone()}
  var bm=bdgCheck();
  save();submit();
  if(G.ok>=3)sfxWin();
  app.innerHTML='<div class="hd" style="background:linear-gradient(135deg,#2F6B4A,#1B432C);border-color:#FFD700"><h1>أنهيت تحدي النطق الصوتي! 🎙️🏆</h1><div>نطقت '+G.ok+' من '+G.n+' جمل بنجاح</div></div>'+
    '<div class="card row">'+misterImg(G.ok>=3?'c':'h',56)+
      '<div class="sp" style="font-size:14px;line-height:1.7;font-weight:700">'+(G.ok>=4?'الله عليك يا بطل! نطقك للإنجليزي واضح وممتاز وهزمت الوحش بصوتك! استمر كل يوم عشان لسانك يتعود على الطلاقة.':(G.ok>=2?'بداية رائعة! كل ما تسمع وتكرر بصوتك هتلاقي نطقك بقى أسرع وأوضح.':'ولا يهمك! أهم خطوة هي إنك تحاول تنطق بصوت مسموع، جرب جولة كمان واسمع الجملة الأول!'))+'</div>'+
    '</div>'+
    (bm?'<div class="card" style="background:#E3B03F;text-align:center;font-weight:900">'+bm+'</div>':'')+
    '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">'+
      '<div class="card" style="text-align:center"><div class="sm">جمل صحيحة بالصوت</div><div class="big" style="font-size:28px;color:#2F6B4A">'+G.ok+' / '+G.n+'</div></div>'+
      '<div class="card" style="text-align:center"><div class="sm">العملات المكتسبة</div><div class="big" style="font-size:28px;color:#7A3B3B">+'+G.earned+' 🪙</div></div>'+
    '</div>'+
    '<button class="btn" style="font-size:19px;background:linear-gradient(135deg,#2F6B4A,#1B432C)" onclick="startSpkMode()">🎙️ العب جولة نطق جديدة</button>'+
    '<button class="btn t" onclick="home()">🏠 الرئيسية</button>';
}

/* === ٢. نمط محقق القطعة الذكية (Mini-Passage Detective 🕵️‍♂️📖) === */
var PASSAGES_BANK={
  p13:[
    {
      title:'Omar and the Little Cat 🐱',
      arTitle:'عمر والقطة الصغيرة',
      text:'Omar is seven years old. <span id="ev_0">He has a small white cat.</span> Every morning, <span id="ev_1">the cat drinks warm milk.</span> Omar loves his cat very much and <span id="ev_2">plays with it in the garden.</span>',
      qs:[
        {q:'What color is Omar\'s cat?',ar:'ما هو لون قطة عمر؟',o:['White','Black','Yellow','Blue'],a:0,ev:0,hint:'مذكور في القطعة: He has a small white cat (قطة بيضاء).'},
        {q:'What does the cat drink every morning?',ar:'ماذا تشرب القطة كل صباح؟',o:['Warm milk','Orange juice','Tea','Coffee'],a:0,ev:1,hint:'مذكور في القطعة: the cat drinks warm milk (حليب دافئ).'},
        {q:'Where does Omar play with his cat?',ar:'أين يلعب عمر مع قطته؟',o:['In the garden','At school','In the street','At the zoo'],a:0,ev:2,hint:'مذكور في القطعة: plays with it in the garden (في الحديقة).'}
      ]
    },
    {
      title:'A Trip to the Zoo 🦁',
      arTitle:'رحلة إلى حديقة الحيوان',
      text:'Last Friday, <span id="ev_0">Salma went to the zoo with her family.</span> She saw a big elephant and <span id="ev_1">a tall giraffe eating green leaves.</span> Salma was very <span id="ev_2">happy and took nice photos.</span>',
      qs:[
        {q:'Who did Salma go to the zoo with?',ar:'مع من ذهبت سلمى إلى حديقة الحيوان؟',o:['Her family','Her teacher','Alone','Her doctor'],a:0,ev:0,hint:'مذكور في السطر الأول: with her family (مع عائلتها).'},
        {q:'What was the tall giraffe eating?',ar:'ماذا كانت تأكل الزرافة الطويلة؟',o:['Green leaves','Meat','Fish','Bread'],a:0,ev:1,hint:'مذكور في القطعة: eating green leaves (أوراق الشجر الخضراء).'},
        {q:'How did Salma feel at the zoo?',ar:'كيف شعرت سلمى في حديقة الحيوان؟',o:['Very happy','Sad','Angry','Tired'],a:0,ev:2,hint:'مذكور في نهاية القطعة: Salma was very happy.'}
      ]
    }
  ],
  p46:[
    {
      title:'The Secret of the Library Map 🗺️',
      arTitle:'سر خريطة المكتبة',
      text:'Ali loves reading adventure books in the school library. Yesterday, <span id="ev_0">he found an old paper inside a history book.</span> It was a riddle from Mr. Hassan, the librarian! The note said: "Look behind the globe to find the prize." <span id="ev_1">Ali looked behind the big globe and found a golden bookmark</span> because <span id="ev_2">he was the most active reader of the month.</span>',
      qs:[
        {q:'Where did Ali find the old paper?',ar:'أين وجد علي الورقة القديمة؟',o:['Inside a history book','Under the table','In the playground','In his bag'],a:0,ev:0,hint:'الدليل في القطعة: he found an old paper inside a history book.'},
        {q:'What prize did Ali find behind the globe?',ar:'ما الجائزة التي وجدها علي خلف الكرة الأرضية؟',o:['A golden bookmark','A football','A new bike','A sandwich'],a:0,ev:1,hint:'الدليل في القطعة: found a golden bookmark (فاصل كتب ذهبي).'},
        {q:'Why did Ali win this prize?',ar:'لماذا فاز علي بهذه الجائزة؟',o:['He was the most active reader','He ran the fastest','He cleaned the room','He drew a picture'],a:0,ev:2,hint:'الدليل في آخر سطر: because he was the most active reader of the month.'}
      ]
    },
    {
      title:'A Sunny Day in Alexandria 🌊',
      arTitle:'يوم مشمس في الإسكندرية',
      text:'Last summer, <span id="ev_0">Youssef travelled to Alexandria by train with his cousins.</span> In the morning, they swam in the sea and built a huge sandcastle. In the evening, <span id="ev_1">they visited Qaitbay Citadel and took amazing photos.</span> Before going home, <span id="ev_2">they ate delicious fresh fish by the beach.</span>',
      qs:[
        {q:'How did Youssef travel to Alexandria?',ar:'كيف سافر يوسف إلى الإسكندرية؟',o:['By train','By plane','By boat','On foot'],a:0,ev:0,hint:'الدليل في القطعة: travelled to Alexandria by train (بالقطار).'},
        {q:'What historical place did they visit in the evening?',ar:'ما المكان التاريخي الذي زاروه في المساء؟',o:['Qaitbay Citadel','The Pyramids','Luxor Temple','Cairo Tower'],a:0,ev:1,hint:'الدليل في القطعة: they visited Qaitbay Citadel (قلعة قايتباي).'},
        {q:'What did they eat before going home?',ar:'ماذا أكلوا قبل العودة للمنزل؟',o:['Fresh fish','Pizza','Chicken','Pasta'],a:0,ev:2,hint:'الدليل في نهاية القطعة: they ate delicious fresh fish.'}
      ]
    }
  ],
  m:[
    {
      title:'The Missing Lab Key 🕵️‍♂️🔬',
      arTitle:'لغز مفتاح المعمل المفقود',
      text:'At 8:00 AM, Mr. Adel noticed that the science lab key was missing from his desk. <span id="ev_0">The window was open, and there were shiny wet footprints leading to the garden.</span> Detective Karim examined the clues carefully. He remembered that <span id="ev_1">the school gardener was watering the plants near the window at 7:45 AM.</span> When Karim asked him, the gardener smiled and said <span id="ev_2">he took the key to lock the door safely after a bird flew inside!</span>',
      qs:[
        {q:'What clue did Detective Karim find near the desk?',ar:'ما الدليل الذي وجده المحقق كريم بالقرب من المكتب؟',o:['Wet footprints leading to the garden','A broken glass','A lost notebook','A red hat'],a:0,ev:0,hint:'الدليل المضيء في القطعة: shiny wet footprints leading to the garden.'},
        {q:'Who was near the window at 7:45 AM?',ar:'مَن كان بالقرب من النافذة الساعة 7:45 صباحاً؟',o:['The school gardener','The bus driver','The math teacher','A new student'],a:0,ev:1,hint:'الدليل في القطعة: the school gardener was watering the plants.'},
        {q:'Why did the gardener take the key?',ar:'لماذا أخذ الجنايني المفتاح؟',o:['To lock the door safely after a bird flew in','To hide it from students','Because he lost his own key','To clean the desk'],a:0,ev:2,hint:'الدليل في آخر القطعة: to lock the door safely after a bird flew inside.'}
      ]
    },
    {
      title:'Solar Power in the Desert ☀️⚡',
      arTitle:'الطاقة الشمسية في الصحراء',
      text:'Egypt is blessed with sunny weather almost all year round. In Aswan, <span id="ev_0">engineers built Benban Solar Park, one of the largest solar projects in the world.</span> Unlike fossil fuels such as coal and oil, <span id="ev_1">solar energy is "renewable" and does not pollute the air.</span> Thousands of young Egyptians <span id="ev_2">work there to produce clean electricity for millions of homes.</span>',
      qs:[
        {q:'Where is Benban Solar Park located?',ar:'أين يقع مجمع بنبان للطاقة الشمسية؟',o:['In Aswan','In Sinai','In Matrouh','In Port Said'],a:0,ev:0,hint:'الدليل في السطر الثاني: In Aswan, engineers built Benban Solar Park.'},
        {q:'What does the word "renewable" mean in the passage?',ar:'ما معنى أن الطاقة الشمسية "متجددة" ونظيفة حسب القطعة؟',o:['Natural energy that never runs out or pollutes','Expensive fuel that burns fast','Energy that works only in winter','Dangerous chemical power'],a:0,ev:1,hint:'الدليل في القطعة: solar energy is renewable and does not pollute the air.'},
        {q:'What is the main purpose of this project?',ar:'ما الهدف الرئيسي من هذا المشروع العملاق؟',o:['Producing clean electricity for millions of homes','Building a tourist hotel','Growing desert trees','Mining gold'],a:0,ev:2,hint:'الدليل في نهاية القطعة: to produce clean electricity for millions of homes.'}
      ]
    }
  ],
  s:[
    {
      title:'The AI Medical Breakthrough 🧠🩺',
      arTitle:'الطفرة الطبية للذكاء الاصطناعي',
      text:'Recent studies show that Artificial Intelligence (AI) is transforming modern healthcare. Last month, <span id="ev_0">a team of researchers developed a smart algorithm capable of detecting early signs of heart disease years before symptoms appear.</span> However, medical experts emphasize that <span id="ev_1">AI is not meant to replace human doctors, as empathy and clinical judgment remain "indispensable".</span> Instead, <span id="ev_2">combining AI speed with human wisdom reduces diagnostic errors by 40%.</span>',
      qs:[
        {q:'What is the main achievement of the new smart algorithm?',ar:'ما الإنجاز الرئيسي للخوارزمية الذكية الجديدة؟',o:['Detecting heart disease early before symptoms appear','Performing surgery without doctors','Manufacturing cheaper medicines','Building hospital robots'],a:0,ev:0,hint:'الدليل في القطعة: detecting early signs of heart disease years before symptoms appear.'},
        {q:'In the passage, the word "indispensable" is closest in meaning to ____.',ar:'كلمة "indispensable" (لا غنى عنه) في القطعة أقرب في المعنى إلى:',o:['Essential and necessary','Optional and minor','Outdated and slow','Artificial and fake'],a:0,ev:1,hint:'الدليل في السياق: empathy and clinical judgment remain indispensable (ضرورية ولا غنى عنها).'},
        {q:'According to the passage, what is the best approach for future healthcare?',ar:'وفقاً للقطعة، ما هو أفضل نهج للرعاية الصحية مستقبلاً؟',o:['Combining AI speed with human doctors\' wisdom','Replacing all doctors with computers','Ignoring AI technology completely','Relying only on traditional tools'],a:0,ev:2,hint:'الدليل في السطر الأخير: combining AI speed with human wisdom reduces diagnostic errors by 40%.'}
      ]
    }
  ]
};
function getPsgPool(){
  var st=S.stage||'m',gr=S.grade||1;
  if(st==='p')return (gr<=3)?PASSAGES_BANK.p13:PASSAGES_BANK.p46;
  if(st==='s')return PASSAGES_BANK.s.concat(PASSAGES_BANK.m);
  return PASSAGES_BANK.m;
}
function psgIntro(){
  app.classList.remove('fade-in');void app.offsetWidth;app.classList.add('fade-in');
  clearInterval(G&&G.t);
  var cnt=S.psgOk||0;
  app.innerHTML='<div class="hd" style="background:linear-gradient(135deg,#2F5F5A,#1B3B38);border-color:#FFD700"><h1>محقق القطعة الذكية 🕵️‍♂️📖</h1><div>افهم القصة واستخرج الدليل المضيء (Reading Detective)</div></div>'+
    '<div class="card row" style="align-items:flex-start">'+misterImg('c',58)+
      '<div class="sp" style="font-size:14px;line-height:1.7;font-weight:700">سؤال القطعة (Reading Comprehension) بقى لعبة ممتعة! اقرأ القصة القصيرة بتركيز، واستخرج منها إجابات الـ ٣ أسئلة.. ومع كل إجابة هينور لك <b>الدليل باللون الأصفر جوه القطعة</b> عشان تتعلم إزاي تطلع الحل بنفسك في الامتحان!</div>'+
    '</div>'+
    '<div class="card" style="line-height:1.9;font-size:14px">'+
      '<div class="tag g" style="margin-bottom:8px">مميزات نمط محقق القطعة</div>'+
      '📖 <b>قصص وألغاز على مقاس صفك:</b> قطع قصيرة ومشوقة تناسب مستواك الدراسي ('+stgLbl()+' - '+gName()+').<br>'+
      '🔦 <b>كشاف الدليل الذكي:</b> تقدر تضغط على زر <b>«🔦 أضئ مكان الدليل في القطعة»</b> مرة مجاناً لو سؤال وقف معاك!<br>'+
      '🔊 <b>قراءة صوتية للقطعة:</b> تقدر تسمع القطعة كاملة بالنطق الإنجليزي الصحيح.<br>'+
      '🏅 <b>وسام محقق القطعة:</b> حل 5 قطع بنجاح وافتح وسام ولقب <b>«🕵️‍♂️ محقق القطعة الذكي» (+180 عملة)</b>!'+
    '</div>'+
    '<div class="card row" style="justify-content:space-around;background:#FFE8B5">'+
      '<div style="text-align:center"><div class="sm">قطع حلّيتها بنجاح</div><div class="big" style="font-size:28px;color:#2F6B4A">'+cnt+' <span style="font-size:14px">قطعة 🕵️‍♂️</span></div></div>'+
      '<div style="text-align:center"><div class="sm">رصيد عملاتك</div><div class="big" style="font-size:28px;color:#7A3B3B">'+S.coins+' 🪙</div></div>'+
    '</div>'+
    '<div class="sp"></div>'+
    '<button class="btn" style="font-size:20px;background:linear-gradient(135deg,#2F6B4A,#1B432C);border-color:#FFD700" onclick="startPsgMode()">🕵️‍♂️ ابدأ تحقيق القطعة الآن!</button>'+
    '<button class="btn t" onclick="home()">رجوع للرئيسية</button>';
}
function startPsgMode(){
  clearInterval(G&&G.t);
  var pool=getPsgPool();
  var p=shuffle(pool.slice())[0];
  G={psgMode:true,psg:p,qi:0,n:p.qs.length,ok:0,earned:0,done:false,torch:1,hlEv:-1};
  showPsgQ();
}
function highlightPsgEv(evIdx){
  for(var i=0;i<4;i++){
    var el=document.getElementById('ev_'+i);
    if(el)el.className=(i===evIdx?'psg-hl':'');
  }
}
function usePsgTorch(){
  if(!G||G.done||G.torch<1)return;
  G.torch--;markHelp();
  var q=G.psg.qs[G.qi];
  highlightPsgEv(q.ev);
  ding();
  var tb=$('#torchBtn');
  if(tb){tb.disabled=true;tb.textContent='🔦 تم إضاءة الدليل في القطعة باللون الأصفر!'}
}
function speakCleanPsg(){
  if(!G||!G.psg)return;
  var clean=G.psg.text.replace(/<[^>]+>/g,'');
  speak(clean);
}
function showPsgQ(){
  app.classList.remove('fade-in');void app.offsetWidth;app.classList.add('fade-in');
  var p=G.psg,q=p.qs[G.qi];
  G.done=false;G.usedHelpThisQ=false;
  G.ord=shuffle(q.o.map(function(_,k){return k}));
  G.ci=G.ord.indexOf(q.a);
  var optsHtml=G.ord.map(function(x,k){
    return '<button class="opt" onclick="pickPsgOpt('+k+')">'+esc(q.o[x])+'</button>';
  }).join('');
  app.innerHTML='<div class="row">'+
      '<div class="chip" style="background:#2F5F5A;color:#FFE9B8;border-color:#FFD700">🕵️‍♂️ سؤال '+(G.qi+1)+' من '+G.n+'</div>'+
      '<div class="chip">✅ صح: '+G.ok+'</div>'+
      '<div class="sp"></div>'+
      '<div class="chip">'+coin()+'<span id="cn">'+S.coins+'</span></div>'+
    '</div>'+
    '<div class="card" style="padding:10px">'+
      '<div class="row" style="margin-bottom:6px">'+
        '<span class="tag g" style="flex:1">📖 '+esc(p.title)+' ('+esc(p.arTitle)+')</span>'+
        '<button class="pwb" style="flex:none;min-height:32px;padding:4px 10px;font-size:12px" onclick="speakCleanPsg()">🔊 اسمع القطعة</button>'+
      '</div>'+
      '<div class="psg-box">'+p.text+'</div>'+
      '<button id="torchBtn" class="pwb" style="width:100%;margin-top:8px;min-height:36px;background:linear-gradient(135deg,#FFFDF5,#FCE8B2);border-color:#C9973F;color:#7A3B3B" onclick="usePsgTorch()" '+(G.torch<1?'disabled':'')+'>'+(G.torch>0?'🔦 كشاف المحقق: أضئ مكان الإجابة في القطعة (مجاناً ×1)':'🔦 تم استخدام الكشاف المساعد')+'</button>'+
    '</div>'+
    '<div class="card">'+
      '<div class="tag">السؤال '+(G.qi+1)+' على القطعة</div>'+
      '<div class="en" style="font-size:20px">'+esc(q.q)+'</div>'+
      (tr&&q.ar?'<div class="ar" style="font-size:15px">'+esc(q.ar)+'</div>':'')+
    '</div>'+
    optsHtml+
    '<div id="fb"></div>';
}
function pickPsgOpt(k){
  if(!G||G.done)return;
  G.done=true;
  var p=G.psg,q=p.qs[G.qi],good=(k===G.ci),msg='';
  document.querySelectorAll('.opt').forEach(function(b,j){
    b.disabled=true;
    if(j===G.ci)b.classList.add('ok');
    else if(j===k)b.classList.add('bad');
  });
  highlightPsgEv(q.ev);
  if(good){
    G.ok++;
    var helped=!!G.usedHelpThisQ,gain=helped?10:20;
    statSolved(helped);
    S.coins+=gain;G.earned+=gain;
    creditPts(gain);roomAdd(gain);
    if(S.ts){var a=S.ts.voc||(S.ts.voc=[0,0]);a[0]++;a[1]++}
    mTick('a');
    sfxOk(G.ok===3);
    msg='استنتاج عبقري يا سيادة المحقق! +'+gain+' عملة 🕵️‍♂️✨'+(helped?' (نصف الدرجة لاستخدام مساعدة 💡)':'');
  }else{
    if(S.ts){var b=S.ts.voc||(S.ts.voc=[0,0]);b[1]++}
    sfxBad();
    msg='إجابة غير دقيقة! انظر للجملة المضيئة باللون الأصفر في القطعة فوق 👆';
  }
  if($('#cn'))$('#cn').textContent=S.coins;
  save();
  var last=(G.qi>=G.n-1);
  $('#fb').innerHTML='<div class="card row" style="border-color:'+(good?'#2F6B4A':'#8B2E2E')+'">'+misterImg(good?'c':'h',48)+
    '<div class="sp"><div style="font-weight:900;color:'+(good?'#2F6B4A':'#8B2E2E')+'">'+msg+'</div><div class="sm">🔦 '+esc(q.hint)+'</div></div>'+
  '</div>'+
  '<button class="btn" style="width:100%;margin-top:8px;font-size:18px;background:linear-gradient(135deg,#2F6B4A,#1B432C)" onclick="'+(last?'endPsgMode()':'G.qi++;showPsgQ()')+'">'+(last?'إنهاء التحقيق واستلام المكافأة 🏆':'السؤال التالي على القطعة ⬅️')+'</button>';
}
function endPsgMode(){
  app.classList.remove('fade-in');void app.offsetWidth;app.classList.add('fade-in');
  if(G.ok>=2){S.psgOk=(S.psgOk||0)+1}
  var full=(G.ok===G.n),bonus=full?35:(G.ok>=2?15:0);
  if(bonus>0){S.coins+=bonus;G.earned+=bonus;creditPts(bonus);roomAdd(bonus)}
  if(G.ok>=2){S.nr=(S.nr||0)+1;mTick('r');mTick('w');dayRoundDone()}
  var bm=bdgCheck();
  save();submit();
  if(G.ok>=2)sfxWin();
  app.innerHTML='<div class="hd" style="background:linear-gradient(135deg,#2F5F5A,#1B3B38);border-color:#FFD700"><h1>'+(full?'محقق عبقري! كشفت كل الأسرار 🕵️‍♂️👑':'أنهيت تحقيق القطعة الذكية! 📖')+'</h1><div>جاوبت '+G.ok+' من '+G.n+' أسئلة صحيحة</div></div>'+
    '<div class="card row">'+misterImg(G.ok>=2?'c':'h',56)+
      '<div class="sp" style="font-size:14px;line-height:1.7;font-weight:700">'+(full?'علامة كاملة يا محقق الأبطال! قدرت تطلع كل الأدلة من القطعة وتجاوب 3 من 3 صح وخدت +35 عملة مكافأة إضافية!':(G.ok>=2?'ممتاز يا بطل! فهمك للقطعة جميل جداً، جرب قطعة جديدة واكشف كل أسرارها.':'ولا يهمك! في سؤال القطعة دايماً دور على الكلمات المفتاحية اللي نورت بالأصفر، جرب قطعة تانية دلوقتي!'))+'</div>'+
    '</div>'+
    (bm?'<div class="card" style="background:#E3B03F;text-align:center;font-weight:900">'+bm+'</div>':'')+
    '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">'+
      '<div class="card" style="text-align:center"><div class="sm">النتيجة في القطعة</div><div class="big" style="font-size:28px;color:#2F6B4A">'+G.ok+' / '+G.n+'</div></div>'+
      '<div class="card" style="text-align:center"><div class="sm">العملات المكتسبة</div><div class="big" style="font-size:28px;color:#7A3B3B">+'+G.earned+' 🪙</div></div>'+
    '</div>'+
    '<button class="btn" style="font-size:19px;background:linear-gradient(135deg,#2F6B4A,#1B432C)" onclick="startPsgMode()">🕵️‍♂️ العب قطعة ذكية جديدة</button>'+
    '<button class="btn t" onclick="home()">🏠 الرئيسية</button>';
}
/* === نظام المرافق الذكي الناطق (Smart Pets) === */
var PETS_DATA={
  owl:{id:'owl',ic:'🦉',n:'بومة الحكمة',shortBtn:'مساعدة البومة',p:'تستبعد إجابة خاطئة وتنطق الكلمة/الجملة مجاناً مرة في كل جولة!',cheer:'بومة الحكمة تهمس لك: ركّز واسمع النطق واختار بثقة! 🦉✨'},
  cat:{id:'cat',ic:'🐱',n:'القط السريع',shortBtn:'+6ث القط',p:'يمنحك +6 ثواني إضافية مجاناً مرة في كل جولة لتفكر بهدوء!',cheer:'القط السريع قفز وزوّد لك +6 ثواني إضافية على العداد! 🐱⚡'},
  fox:{id:'fox',ic:'🦊',n:'ثعلب القواعد',shortBtn:'تلميح الثعلب',p:'يكشف لك شرح القاعدة النحوية أو أول كلمة من الجملة قبل الحل مجاناً في كل جولة!',cheer:'ثعلب القواعد كشف لك سر السؤال! اقرأ التلميح الذكي تحت السؤال 🦊💡'},
  dragon:{id:'dragon',ic:'🐉',n:'التنين الذهبي',shortBtn:'نار التنين 🔥',p:'ينفث كرة لهب تنقص نقطة صحة من الوحش فوراً وتمنحك +25 عملة ذهبية في كل جولة!',cheer:'التنين الذهبي أطلق كرة لهب على الوحش (-1 صحة للوحش و+25 عملة ليك)! 🐉🔥'}
};
function petInfo(id){
  id=id||(S.eq&&S.eq.pet)||'owl';
  return PETS_DATA[id]||PETS_DATA.owl;
}
function isPetAwake(){
  return skAlive()>0 || S.petFed===cDay() || (dayState().rounds>0);
}
function feedPet(){
  if(isPetAwake()){rmsg('مرافقك الذكي نشيط وصاحي بالفعل! 🌟');return}
  var cost=30;
  if(S.coins<cost){sfxBad(true);rmsg('محتاج 30 عملة لإطعام مرافقك، أو العب جولة واحدة وهيصحى مجاناً!');return}
  S.coins-=cost;
  S.petFed=cDay();
  save();sfxPet();
  var pt=petInfo();
  rmsg(pt.ic+' صحيت '+pt.n+'! جاهزة لمساعدتك في كل الجولات النهاردة 🌟');
  home();
}
function homePetCard(){
  var pt=petInfo(),awk=isPetAwake(),sk=skAlive();
  return '<div class="pet-box">'+
    '<div class="pet-ic'+(awk?'':' slp')+'" onclick="store(\'pet\')" style="cursor:pointer">'+pt.ic+(awk?'':'💤')+'</div>'+
    '<div class="sp">'+
      '<div style="font-weight:900;font-size:14px;color:#7A3B3B">مرافقي الذكي: '+pt.n+' <span style="font-size:11px;padding:1px 6px;border-radius:6px;background:'+(awk?'#2F6B4A':'#8B2E2E')+';color:#FFE9B8">'+(awk?'نشيط ومتحمس ⚡ (سلسلة '+sk+' يوم)':'نائم 💤')+'</span></div>'+
      '<div style="font-size:11px;font-weight:700;color:#4A2F22;margin-top:2px">'+(awk?pt.p:'المرافق بيتغذى على التزامك اليومي! العب جولة أو أطعمه ليصحى ويساعدك.')+'</div>'+
    '</div>'+
    (awk
      ? '<button class="pet-btn" onclick="TAB=\'pet\';store(\'pet\')">🐾 المرافقون</button>'
      : '<button class="pet-btn" style="background:linear-gradient(135deg,#C9973F,#8A5A1E)" onclick="feedPet()">🍎 أطعمه (30🪙)</button>')+
  '</div>';
}
function usePetSkill(){
  if(!G||G.done||G.petUsed||!isPetAwake())return;
  var pt=petInfo(),q=G.qs[G.i],isSB=(q[5]==='sb');
  G.petUsed=true;markHelp(1);
  sfxPet();
  if(pt.id==='owl'){
    if(!S.mute)speak(q[7]||q[0]);
    if(isSB){
      if(G.sbSel.length===0&&G.sbTarget&&G.sbTarget.length){
        var w0=G.sbTarget[0];
        for(var pi=0;pi<G.sbPool.length;pi++){if(G.sbPool[pi].w===w0){G.sbSel.push(pi);break;}}
        sbRefreshUI();
      }
    }else{
      var wrong=[];
      q[2].forEach(function(_,j){if(j!==G.ci)wrong.push(j)});
      var pickW=shuffle(wrong)[0];
      var btns=document.querySelectorAll('.opt');
      if(btns[pickW]){btns[pickW].disabled=true;btns[pickW].style.opacity='.3'}
    }
    rmsg('🦉 بومة الحكمة استبعدت إجابة خاطئة ونطقت لك السؤال!');
  }else if(pt.id==='cat'){
    G.left+=6;
    if($('#tm'))$('#tm').textContent=Math.ceil(G.left);
    rmsg('🐱 القط السريع منحك +6 ثواني إضافية مجاناً!');
  }else if(pt.id==='fox'){
    if(isSB){
      if(G.sbSel.length===0&&G.sbTarget&&G.sbTarget.length){
        var w1=G.sbTarget[0];
        for(var pj=0;pj<G.sbPool.length;pj++){if(G.sbPool[pj].w===w1){G.sbSel.push(pj);break;}}
        sbRefreshUI();
      }
    }
    var fb=$('#fb');
    if(fb)fb.innerHTML='<div class="card" style="background:#FFF8E7;border-color:#C9973F;font-size:13px;font-weight:900;color:#7A3B3B">🦊 <b>تلميح ثعلب القواعد:</b> '+esc(q[4])+'</div>';
    rmsg('🦊 ثعلب القواعد كشف لك تلميح السؤال!');
  }else if(pt.id==='dragon'){
    if(G.mhp>1){
      G.mhp--;
      if($('#mh'))$('#mh').style.width=(G.mhp/G.mx*100)+'%';
      anim('hit');changeBossExpression('hit');
    }
    S.coins+=25;G.earned+=25;
    if($('#cn'))$('#cn').textContent=S.coins;
    save();
    rmsg('🐉 التنين الذهبي أحرق الوحش (-1 صحة) ومنحك +25 عملة ذهبية!');
  }
  updPw();
}
/* === نظام بطولة الحصة الحية وأبطال السنتر (دخول المستر بحساب Google) + خصوصية الكود + دفعة الأبطال العادلة === */
var T_AUTH=false,CLS_CUR_GRP='',CLS_GAME=null,CLS_SQUAD_SZ=3;
function makeGrpCode(st,gr){
  var prefix=(st==='p'?'P':(st==='s'?'S':'M'))+(gr||1)+'-';
  var chars='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',s='';
  for(var i=0;i<4;i++)s+=chars[Math.floor(Math.random()*chars.length)];
  return prefix+s;
}
function ensureGrpCodes(list){
  var changed=false;
  (list||[]).forEach(function(g){
    if(!g.code){g.code=makeGrpCode(g.stage||'m',g.grade||1);changed=true}
  });
  if(changed)save();
}
function syncGrpsFromCloud(cb){
  if(window.FB&&FB.grpList){
    FB.grpList().then(function(list){
      if(list&&list.length){
        ensureGrpCodes(list);
        S.cgrps=list;
        save();
      }
      if(cb)cb(S.cgrps||[]);
    }).catch(function(){ensureGrpCodes(S.cgrps||[]);if(cb)cb(S.cgrps||[])});
  }else{
    ensureGrpCodes(S.cgrps||[]);
    if(cb)cb(S.cgrps||[]);
  }
}
function saveGrpToCloud(grp){
  if(!grp.code)grp.code=makeGrpCode(grp.stage||'m',grp.grade||1);
  S.cgrps=S.cgrps||[];
  var idx=-1;
  S.cgrps.forEach(function(g,i){if(g.id===grp.id)idx=i});
  if(idx>=0)S.cgrps[idx]=grp;else S.cgrps.push(grp);
  save();
  if(window.FB&&FB.grpSet){
    return FB.grpSet(grp.id,grp).catch(function(){});
  }
  return Promise.resolve();
}
function unlockClsGroup(){
  var inp=$('#clsCodeInp');if(!inp)return;
  var c=inp.value.trim().toUpperCase();
  if(c.length<3){sfxBad(true);rmsg('اكتب كود المجموعة الأول يا بطل!');return}
  var grps=S.cgrps||[];
  var found=grps.filter(function(g){
    return (g.code&&g.code.toUpperCase()===c) || (g.code&&g.code.replace(/[^A-Z0-9]/g,'')===c.replace(/[^A-Z0-9]/g,''));
  })[0];
  if(!found){
    sfxBad(true);
    rmsg('كود المجموعة غير صحيح! تأكد من الكود من مستر عبدالرحمن 🔒');
    return;
  }
  S.clsCodes=S.clsCodes||[];
  if(S.clsCodes.indexOf(found.code.toUpperCase())<0)S.clsCodes.push(found.code.toUpperCase());
  CLS_CUR_GRP=found.id;
  save();sfxChest();
  rmsg('🔓 تم فتح لوحة شرف «'+found.name+'» بنجاح!');
  renderClsPublicBoard($('#lb'));
}
function copyGrpCode(code){
  try{navigator.clipboard.writeText(code).then(function(){ding();rmsg('تم نسخ كود المجموعة: '+code)})}catch(e){rmsg('الكود: '+code)}
}
function renderClsPublicBoard(lbEl){
  if(!lbEl)return;
  lbEl.innerHTML='بنحمّل نتائج مجموعات السنتر...';
  syncGrpsFromCloud(function(grps){
    if(!grps||!grps.length){
      lbEl.innerHTML='<div style="text-align:center;padding:12px;font-weight:700">لسه مفيش مجموعات مسجلة حالياً.<br><span class="sm">مستر عبدالرحمن بيضيف المجموعات ونتائج الحصص من لوحة التحكم الخاصة به.</span></div>';
      return;
    }
    S.clsCodes=S.clsCodes||[];
    var visibleGrps=T_AUTH?grps:grps.filter(function(g){
      return g.code && S.clsCodes.indexOf(g.code.toUpperCase())>=0;
    });

    var codeEntryBox='<div class="card" style="background:linear-gradient(135deg,#FFFDF7,#FFE8B5);border:2px solid #C9973F;text-align:center;margin-bottom:8px">'+
      '<div style="font-weight:900;font-size:15px;color:#7A3B3B">🔑 '+(visibleGrps.length?'معاك كود مجموعة تانية؟':'ادخل كود مجموعتك في السنتر لعرض الترتيب')+'</div>'+
      '<div class="sm" style="margin:4px 0 8px">كل مرحلة ومجموعة ليها كود خاص بيوزعه مستر عبدالرحمن في الحصة للحفاظ على خصوصية كل مرحلة:</div>'+
      '<div class="row" style="gap:6px">'+
        '<input id="clsCodeInp" class="inp" maxlength="14" placeholder="مثال: M2-HERO" style="direction:ltr;text-transform:uppercase;font-size:17px;padding:8px;flex:2">'+
        '<button class="btn" style="flex:1;font-size:14px;min-height:42px;padding:6px;background:linear-gradient(135deg,#2F6B4A,#1B432C)" onclick="unlockClsGroup()">🔓 فتح المجموعة</button>'+
      '</div>'+
    '</div>';

    if(!visibleGrps.length){
      lbEl.innerHTML=codeEntryBox+
        '<div style="text-align:center;padding:14px;font-weight:700;color:#6B4A3A">🔒 لوحة الترتيب محمية بكود المرحلة.<br><span class="sm">اكتب الكود اللي استلمته من مستر عبدالرحمن فوق عشان يظهرلك ترتيب أبطال مجموعتك وشهادات التقدير!</span></div>';
      return;
    }

    if(!CLS_CUR_GRP||!visibleGrps.some(function(g){return g.id===CLS_CUR_GRP}))CLS_CUR_GRP=visibleGrps[0].id;
    var curG=visibleGrps.filter(function(g){return g.id===CLS_CUR_GRP})[0]||visibleGrps[0];

    var grpTabs=visibleGrps.length>1?'<div class="row" style="flex-wrap:wrap;gap:6px;margin-bottom:8px">'+visibleGrps.map(function(g){
      var act=(g.id===curG.id);
      return '<button class="pwb" style="flex:1 1 42%;font-size:12px;'+(act?'background:#7A3B3B;color:#FFE9B8;border-color:#FFD700':'')+'" onclick="CLS_CUR_GRP=\''+g.id+'\';renderClsPublicBoard($(\'#lb\'))">🏫 '+esc(g.name)+'</button>';
    }).join('')+'</div>':'';

    var stList=(curG.students||[]).slice().sort(function(a,b){
      var d=(b.pts||0)-(a.pts||0);
      if(d!==0)return d;
      var d2=(b.ok||0)-(a.ok||0);
      if(d2!==0)return d2;
      return (b.ans||0)-(a.ans||0);
    });
    var stRows=stList.map(function(st,i){
      var rk=i+1;
      var medal=rk===1?'🥇':(rk===2?'🥈':(rk===3?'🥉':(rk<=10?'🏅 #'+rk:'⭐ #'+rk)));
      var isMe=clsIsMe(curG,st.name);
      var participated=((st.pts||0)>0||(st.ans||0)>0||(st.ok||0)>0||(st.lastPts||0)>0||(st.roundTurns||0)>0);
      var certBtn=participated
        ? '<button class="btn" style="font-size:11.5px;min-height:30px;padding:3px 10px;margin-right:6px;background:linear-gradient(135deg,#C9973F,#8A5A1E);border-color:#FFD700;white-space:nowrap" onclick="openClsCert(\''+curG.id+'\','+rk+',\''+esc(st.name).replace(/'/g,"\\'")+'\','+(st.pts||0)+','+(st.ok||0)+','+(st.ans||0)+','+(st.lastPts||0)+')">🎓 شهادة البطل</button>'
        : '<button class="pwb" style="flex:none;width:auto;font-size:10.5px;min-height:26px;padding:2px 8px;margin-right:6px" onclick="openClsCert(\''+curG.id+'\','+rk+',\''+esc(st.name).replace(/'/g,"\\'")+'\','+(st.pts||0)+','+(st.ok||0)+','+(st.ans||0)+','+(st.lastPts||0)+')">🎓 شهادة</button>';
      return '<div class="row'+(isMe?' me':(rk===1?' gold':''))+'" style="padding:7px 9px;border-radius:12px;border-bottom:1px dashed rgba(138,106,74,0.28);flex-wrap:wrap;gap:6px">'+
        '<b style="min-width:42px;font-size:15px;text-align:center">'+medal+'</b>'+
        '<div class="sp" style="min-width:130px"><div style="font-weight:900;font-size:15px">'+esc(st.name)+' <span style="font-size:11px;font-weight:800;color:#2F5F5A;background:rgba(47,95,90,0.12);padding:1px 6px;border-radius:6px">'+clsRankTitle(rk)+'</span></div><div class="sm" style="font-size:11px;color:inherit">صح: '+(st.ok||0)+' ✅ • مشاركات: '+(st.ans||0)+' '+(st.lastPts?'• آخر حصة: +'+st.lastPts+' نقطة':'')+'</div></div>'+
        certBtn+clsMeBtn(curG,st,isMe)+
        '<b style="font-size:15px;min-width:66px;text-align:left">'+(st.pts||0)+' نقطة</b>'+
      '</div>';
    }).join('');

    var stgName=gName(curG.grade||1,curG.stage);
    lbEl.innerHTML=grpTabs+
      '<div style="background:rgba(47,95,90,0.12);padding:10px;border-radius:12px;text-align:center;margin-bottom:8px;border:1.5px solid #2F5F5A">'+
        '<div style="font-weight:900;font-size:16px;color:#2F5F5A">🏫 '+esc(curG.name)+' ('+stgName+')</div>'+
        '<div class="sm">🔑 كود المجموعة: <b style="direction:ltr;display:inline-block;color:#7A3B3B">'+esc(curG.code||'')+'</b> • آخر تحديث: '+(curG.lastDate||'لم تبدأ بعد')+' • الأبطال: '+stList.length+'</div>'+
      '</div>'+
      (stRows||'لا يوجد طلاب في هذه المجموعة بعد.')+
      clsHistBlock(curG)+
      '<div style="margin-top:10px">'+codeEntryBox+'</div>';
  });
}
function shareClsBoard(){
  var grps=S.cgrps||[];
  var curG=grps.filter(function(g){return g.id===CLS_CUR_GRP})[0]||grps[0];
  if(!curG){share();return}
  var stList=(curG.students||[]).slice().sort(function(a,b){return (b.pts||0)-(a.pts||0)});
  var allTxt=stList.map(function(s,i){
    var rk=i+1;
    var m=rk===1?'🥇':(rk===2?'🥈':(rk===3?'🥉':(rk<=10?'🏅 '+rk+'-':'⭐ '+rk+'-')));
    return m+' '+s.name+' ('+(s.pts||0)+' نقطة - '+(s.ok||0)+' صح ✅'+(s.lastPts?' • اليوم +'+s.lastPts:'')+')';
  }).join('\n');
  var txt='🏆 *لوحة شرف وترتيب أبطال حصة السنتر - مستر عبدالرحمن حسنين* 🏫\n'+
    '📌 المجموعة: *'+curG.name+'* ('+gName(curG.grade||1,curG.stage)+')\n'+
    '📅 آخر حصة: *'+(curG.lastDate||dTxt(cDay()))+'*\n'+
    '🔑 كود الدخول للمجموعة: *'+(curG.code||'')+'*\n\n'+
    allTxt+'\n\n🎓 *مفاجأة لكل الأبطال:* كل طالب شارك معانا في الحصة ليه *شهادة تقدير ملكية خاصة باسمه ومركزه* جاهزة للتحميل فوراً!\nادخل المنصة واكتب كود المجموعة (*'+(curG.code||'')+'*) وحمّل شهادتك: '+location.href.split('?')[0];
  window.open('https://wa.me/?text='+encodeURIComponent(txt),'_blank');
}
function tPinScr(){
  if(T_AUTH){tPanelScr();return}
  app.classList.remove('fade-in');void app.offsetWidth;app.classList.add('fade-in');
  app.innerHTML='<div class="hd" style="background:linear-gradient(135deg,#2F5F5A,#1B3B38);border-color:#FFD700"><h1>لوحة تحكم المستر 🔐🏫</h1><div>خاصة بمستر عبدالرحمن حسنين لإدارة بطولات الحصة</div></div>'+
    '<div class="card" style="text-align:center;padding:16px">'+
      misterImg('c',64)+
      '<div style="font-weight:900;font-size:16px;margin:8px 0">أدخل الرقم السري الخاص بالمستر:</div>'+
      '<input id="tpin" type="password" inputmode="numeric" class="inp" maxlength="8" placeholder="••••" style="letter-spacing:6px;font-size:24px;max-width:220px;direction:ltr">'+
      '<button class="btn" style="width:100%;margin-top:12px;font-size:18px" onclick="checkTPin()">🔓 فتح لوحة إدارة الحصة</button>'+
    '</div>'+
    '<div class="sp"></div>'+
    '<button class="btn t" onclick="home()">رجوع للرئيسية</button>';
}
function checkTPin(){
  var v=($('#tpin')&&$('#tpin').value.trim())||'';
  if(isCloudAdmin()){
    T_AUTH=true;
    ding();
    rmsg('أهلاً بك يا مستر عبدالرحمن! 🎓🌟');
    syncGrpsFromCloud(function(){tPanelScr()});
  }else{
    sfxBad(true);
    rmsg('الرقم السري غير صحيح! 🔒');
  }
}
function tPanelScr(){
  if(!T_AUTH){tPinScr();return}
  app.classList.remove('fade-in');void app.offsetWidth;app.classList.add('fade-in');
  var grps=S.cgrps||[];
  ensureGrpCodes(grps);
  var grpCards=grps.map(function(g){
    var stgName=gName(g.grade||1,g.stage);
    var cnt=(g.students||[]).length;
    return '<div class="card" style="border-color:#2F5F5A">'+
      '<div class="row">'+
        '<div style="font-size:28px">🏫</div>'+
        '<div class="sp">'+
          '<div style="font-weight:900;font-size:16px;color:#7A3B3B">'+esc(g.name)+'</div>'+
          '<div class="sm">'+stgLbl(g.stage)+' • الصف '+stgName+' • <b>'+cnt+' طالب</b></div>'+
          '<div class="sm" style="margin-top:2px">🔑 كود طلاب المجموعة: <b style="direction:ltr;display:inline-block;background:#FFE8B5;padding:1px 8px;border-radius:6px;border:1px solid #C9973F;color:#7A3B3B">'+esc(g.code||'')+'</b> <button class="pwb" style="display:inline-block;min-height:22px;padding:1px 6px;font-size:11px;width:auto" onclick="copyGrpCode(\''+esc(g.code||'')+'\')">نسخ الكود</button></div>'+
        '</div>'+
      '</div>'+
      '<div class="row" style="margin-top:10px;gap:6px;flex-wrap:wrap">'+
        '<button class="btn" style="flex:2;font-size:14px;min-height:40px;padding:6px;background:linear-gradient(135deg,#2F6B4A,#1B432C);border-color:#FFD700" onclick="clsSetupArena(\''+g.id+'\')">⚡ ابدأ بطولة الحصة الآن</button>'+
        '<button class="btn t" style="flex:1;font-size:12px;min-height:40px;padding:6px" onclick="tEditGrpScr(\''+g.id+'\')">✏️ تعديل / الكود</button>'+
        '<button class="btn t" style="font-size:12px;min-height:40px;padding:6px;background:#8B2E2E" onclick="tResetGrpPts(\''+g.id+'\')">🔄 تصفير</button>'+
        '<button class="btn t" style="flex:1 1 100%;font-size:13px;min-height:38px;padding:6px;background:#2A5298" onclick="tClsHistScr(\''+g.id+'\')">📅 سجل الحصص بالتاريخ ('+((g.hist||[]).length)+')</button>'+
      '</div>'+
    '</div>';
  }).join('');

  app.innerHTML='<div class="hd" style="background:linear-gradient(135deg,#2F5F5A,#1B3B38);border-color:#FFD700"><h1>إدارة مجموعات السنتر 🏫⚡</h1><div>خصوصية كاملة لكل مرحلة بكود مستقل + نظام دفعة الأبطال السريع</div></div>'+
    '<button class="btn" style="font-size:17px;background:linear-gradient(135deg,#C9973F,#8A5A1E);border-color:#FFE9B8" onclick="tEditGrpScr()">➕ إضافة مجموعة سنتر جديدة</button>'+
    (grpCards||'<div class="card" style="text-align:center;font-weight:700;padding:18px">مفيش مجموعات لسه يا مستر! اضغط على «➕ إضافة مجموعة سنتر جديدة» فوق واكتب أسماء طلاب المجموعة مرة واحدة.</div>')+
    '<div class="sp"></div>'+
    '<button class="btn t" onclick="board(\'cls\')">🏆 معاينة لوحة شرف السنتر للطلاب</button>'+
    '<button class="btn t" onclick="home()">🏠 الرئيسية</button>';
}
var EDIT_GRP_STG='m',EDIT_GRP_GRD=1;
function tEditGrpScr(gid){
  if(!T_AUTH){tPinScr();return}
  var g=gid?(S.cgrps||[]).filter(function(x){return x.id===gid})[0]:null;
  EDIT_GRP_STG=g?g.stage:(S.stage||'m');
  EDIT_GRP_GRD=g?g.grade:(S.grade||1);
  var namesTxt=g?(g.students||[]).map(function(s){return s.name}).join('\n'):'';
  var gcode=g&&g.code?g.code:makeGrpCode(EDIT_GRP_STG,EDIT_GRP_GRD);
  renderTEditForm(gid||'',g?g.name:'',namesTxt,gcode);
}
function renderTEditForm(gid,gname,namesTxt,gcode){
  var GList=stgArr(EDIT_GRP_STG);
  if(EDIT_GRP_GRD>GList.length)EDIT_GRP_GRD=1;
  if(!gcode)gcode=makeGrpCode(EDIT_GRP_STG,EDIT_GRP_GRD);
  app.innerHTML='<div class="hd"><h1>'+(gid?'تعديل المجموعة ✏️':'مجموعة سنتر جديدة ➕')+'</h1><div>حدد المرحلة والصف وكود الخصوصية وأسماء الطلاب</div></div>'+
    '<div class="card" style="display:flex;flex-direction:column;gap:8px">'+
      '<div class="sm">اسم المجموعة (مثال: مجموعة السبت والثلاثاء الساعة 4):</div>'+
      '<input id="egName" class="inp" maxlength="40" placeholder="مثال: أبطال تانية إعدادي - سنتر الإسكندرية" value="'+esc(gname)+'" style="font-size:16px">'+
      '<div class="sm" style="margin-top:4px">🔑 كود الدخول الخاص بطلاب هذه المجموعة (تقدر تعدله لأي كود سهل):</div>'+
      '<input id="egCode" class="inp" maxlength="14" placeholder="مثال: M2-ALEX" value="'+esc(gcode)+'" style="font-size:18px;direction:ltr;text-transform:uppercase;letter-spacing:2px;border-color:#C9973F">'+
      '<div class="sm" style="margin-top:4px">المرحلة الدراسية:</div>'+
      '<div class="row">'+
        '<button class="pwb" style="'+(EDIT_GRP_STG==='p'?'background:#2F5F5A;color:#FFE9B8;border-color:#FFD700':'')+'" onclick="preserveAndSwitchStg(\'p\',\''+gid+'\')">ابتدائي</button>'+
        '<button class="pwb" style="'+(EDIT_GRP_STG==='m'?'background:#2F5F5A;color:#FFE9B8;border-color:#FFD700':'')+'" onclick="preserveAndSwitchStg(\'m\',\''+gid+'\')">إعدادي</button>'+
        '<button class="pwb" style="'+(EDIT_GRP_STG==='s'?'background:#C9973F;color:#FFE9B8;border-color:#FFD700':'')+'" onclick="preserveAndSwitchStg(\'s\',\''+gid+'\')">ثانوي (بكالوريا)</button>'+
      '</div>'+
      '<div class="sm" style="margin-top:4px">الصف الدراسي (تتحدد صعوبة الأسئلة تلقائياً حسب هذا الصف):</div>'+
      '<div class="row" style="flex-wrap:wrap;gap:6px">'+
        GList.map(function(n,i){
          var act=(EDIT_GRP_GRD===i+1);
          return '<button class="pwb" style="flex:1 1 30%;font-size:12px;'+(act?'background:#7A3B3B;color:#FFE9B8;border-color:#FFD700':'')+'" onclick="preserveAndSwitchGrd('+(i+1)+',\''+gid+'\')">'+n+'</button>';
        }).join('')+
      '</div>'+
      '<div class="sm" style="margin-top:6px">أسماء طلاب المجموعة (اكتب أو الصق كل اسم في سطر مستقل):</div>'+
      '<textarea id="egStudents" class="inp" rows="8" placeholder="أحمد محمد&#10;مريم علي&#10;يوسف حسن&#10;سارة إبراهيم" style="font-size:16px;text-align:right;line-height:1.6">'+esc(namesTxt)+'</textarea>'+
    '</div>'+
    '<button class="btn" style="font-size:18px;background:linear-gradient(135deg,#2F6B4A,#1B432C)" onclick="tSaveGrp(\''+gid+'\')">💾 حفظ المجموعة والكود والأسماء</button>'+
    (gid?'<button class="btn" style="background:#8B2E2E;font-size:14px;min-height:38px" onclick="tDeleteGrp(\''+gid+'\')">🗑️ حذف المجموعة</button>':'')+
    '<button class="btn t" onclick="tPanelScr()">رجوع للوحة المستر</button>';
}
function preserveAndSwitchStg(st,gid){
  var nm=$('#egName')?$('#egName').value:'';
  var tx=$('#egStudents')?$('#egStudents').value:'';
  EDIT_GRP_STG=st;EDIT_GRP_GRD=1;
  renderTEditForm(gid,nm,tx,makeGrpCode(st,1));
}
function preserveAndSwitchGrd(gr,gid){
  var nm=$('#egName')?$('#egName').value:'';
  var tx=$('#egStudents')?$('#egStudents').value:'';
  EDIT_GRP_GRD=gr;
  renderTEditForm(gid,nm,tx,makeGrpCode(EDIT_GRP_STG,gr));
}
function tSaveGrp(gid){
  var nm=($('#egName')&&$('#egName').value.trim())||'';
  var cd=($('#egCode')&&$('#egCode').value.trim().toUpperCase())||makeGrpCode(EDIT_GRP_STG,EDIT_GRP_GRD);
  var raw=($('#egStudents')&&$('#egStudents').value)||'';
  if(nm.length<2){rmsg('اكتب اسم المجموعة الأول يا مستر!');return}
  var lines=raw.split(/\r?\n/).map(function(x){return x.trim()}).filter(function(x){return x.length>0});
  if(!lines.length){rmsg('اكتب اسم طالب واحد على الأقل!');return}
  var oldG=gid?(S.cgrps||[]).filter(function(x){return x.id===gid})[0]:null;
  var oldMap={};
  if(oldG&&oldG.students){oldG.students.forEach(function(s){oldMap[s.name]=s})}
  var stArr=[];
  var seen={};
  lines.forEach(function(n){
    if(seen[n])return;
    seen[n]=1;
    var prev=oldMap[n];
    stArr.push({
      name:n,
      pts:prev?(prev.pts||0):0,
      ok:prev?(prev.ok||0):0,
      ans:prev?(prev.ans||0):0,
      lastPts:prev?(prev.lastPts||0):0
    });
  });
  var grp={
    id:gid||('grp_'+Date.now().toString(36)),
    name:nm,
    code:cd,
    stage:EDIT_GRP_STG,
    grade:EDIT_GRP_GRD,
    students:stArr,
    lastDate:oldG?(oldG.lastDate||''):'',
    hist:(oldG&&Array.isArray(oldG.hist))?oldG.hist:[],
    sesId:oldG?(oldG.sesId||null):null
  };
  S.clsCodes=S.clsCodes||[];
  if(S.clsCodes.indexOf(cd)<0)S.clsCodes.push(cd);
  rmsg('جاري حفظ المجموعة على السحابة...');
  saveGrpToCloud(grp).then(function(){
    ding();
    rmsg('تم حفظ المجموعة ('+stArr.length+' طالب) بالكود '+cd+'! 🏫✅');
    tPanelScr();
  });
}
function tDeleteGrp(gid){
  if(!confirm('هل أنت متأكد من حذف هذه المجموعة بالكامل؟'))return;
  S.cgrps=(S.cgrps||[]).filter(function(x){return x.id!==gid});
  save();
  if(window.FB&&FB.grpDel)FB.grpDel(gid).catch(function(){});
  tPanelScr();
}
function tResetGrpPts(gid){
  var g=(S.cgrps||[]).filter(function(x){return x.id===gid})[0];
  if(!g)return;
  if(!confirm('تصفير نقاط جميع طلاب «'+g.name+'» لبدء شهر/أسبوع جديد؟'))return;
  (g.students||[]).forEach(function(s){s.pts=0;s.ok=0;s.ans=0;s.lastPts=0});
  g.lastDate=dTxt(cDay());
  saveGrpToCloud(g).then(function(){
    rmsg('تم تصفير نقاط المجموعة بنجاح! 🔄');
    tPanelScr();
  });
}
var CLS_SRC='all',CLS_MODE='squad';
function clsSetupArena(gid){
  var g=(S.cgrps||[]).filter(function(x){return x.id===gid})[0];
  if(!g||!g.students||!g.students.length){rmsg('أضف طلاباً للمجموعة أولاً!');return}
  var stgName=gName(g.grade||1,g.stage);
  var srcBtn=function(k,lbl){
    return '<button class="pwb" style="flex:1 1 30%;font-size:12px;'+(CLS_SRC===k?'background:#2F5F5A;color:#FFE9B8;border-color:#FFD700':'')+'" onclick="CLS_SRC=\''+k+'\';clsSetupArena(\''+gid+'\')">'+lbl+'</button>';
  };
  var modeBtn=function(k,lbl,sub){
    return '<button class="card" style="flex:1 1 30%;cursor:pointer;text-align:center;padding:10px 6px;border-width:2.5px;'+(CLS_MODE===k?'background:linear-gradient(135deg,#FFFDF5,#FCE8B2);border-color:#2F6B4A':'')+'" onclick="CLS_MODE=\''+k+'\';clsSetupArena(\''+gid+'\')">'+
      '<div style="font-weight:900;font-size:14px;color:#7A3B3B">'+lbl+'</div>'+
      '<div class="sm" style="font-size:11px;margin-top:3px">'+sub+'</div>'+
    '</button>';
  };
  var szBtn=function(num){
    return '<button class="pwb" style="'+(CLS_SQUAD_SZ===num?'background:#7A3B3B;color:#FFE9B8;border-color:#FFD700':'')+'" onclick="CLS_SQUAD_SZ='+num+';clsSetupArena(\''+gid+'\')">'+num+' طلاب في كل سؤال</button>';
  };
  app.innerHTML='<div class="hd" style="background:linear-gradient(135deg,#7A3B3B,#4A1C1C);border-color:#FFD700"><h1>إعداد بطولة الحصة 🏫⚡</h1><div>'+esc(g.name)+' • الصف '+stgName+' ('+g.students.length+' طالب)</div></div>'+
    '<div class="card">'+
      '<div class="tag g" style="margin-bottom:8px">١. مصدر الأسئلة (مصممة لمستوى '+stgName+' وما سبقه)</div>'+
      '<div class="row" style="flex-wrap:wrap;gap:6px">'+
        srcBtn('all','🌟 شامل (منهج '+stgName+' + مراجعة تراكمية)')+
        srcBtn('u0','📘 Unit 1')+
        srcBtn('u1','📘 Unit 2')+
        srcBtn('u2','📘 Unit 3')+
        srcBtn('u3','📘 Unit 4')+
        srcBtn('u4','📘 Unit 5')+
        srcBtn('u5','📘 Unit 6')+
        srcBtn('s0','📖 Story Ch 1')+
        srcBtn('s1','📖 Story Ch 2')+
        srcBtn('s2','📖 Story Ch 3')+
      '</div>'+
    '</div>'+
    '<div class="card">'+
      '<div class="tag" style="margin-bottom:8px">٢. نظام مشاركة الطلاب (لمنع الانتظار الطويل)</div>'+
      '<div class="row" style="gap:6px;flex-wrap:wrap">'+
        modeBtn('squad','⚡ دفعة الأبطال (موصى به)','يسأل '+CLS_SQUAD_SZ+' طلاب معاً في نفس السؤال بالتساوي فيشارك الجميع عدة مرات!')+
        modeBtn('turn','🎯 طالب واحد + خطف','يسأل طالباً واحداً من الأقل مشاركة، ولو أخطأ يُخطف السؤال!')+
        modeBtn('buzz','✋ نظام السرعة الحر','تختار بنفسك أول طالب يرفع يده للإجابة')+
      '</div>'+
      (CLS_MODE==='squad'?'<div style="margin-top:8px"><div class="sm" style="margin-bottom:4px">عدد الطلاب في كل سؤال:</div><div class="row" style="gap:6px">'+szBtn(2)+szBtn(3)+szBtn(4)+'</div></div>':'')+
    '</div>'+
    '<div class="sp"></div>'+
    '<button class="btn" style="font-size:20px;background:linear-gradient(135deg,#2F6B4A,#1B432C);border-color:#FFD700" onclick="startClsLive(\''+gid+'\')">🚀 انطلاق بطولة الحصة الآن!</button>'+
    '<button class="btn t" onclick="tPanelScr()">رجوع للمجموعات</button>';
}
function genClsQuestions(g,src,count){
  count=count||35;
  var st=g.stage||'m',gr=g.grade||1,pool=[];
  var stgC=(st==='s'?SEC_CURR:(typeof CURRICULUM!=='undefined'?CURRICULUM[st]:null));
  if(src!=='all'&&stgC&&stgC[gr]){
    var cData=stgC[gr];
    var raw=src.charAt(0)==='u'?cData.units[+src.slice(1)]:cData.story[+src.slice(1)];
    if(raw&&raw.length){
      pool=raw.map(function(q){return [q.q,q.ar||'',q.o,q.a,q.hint||'',src.charAt(0)==='u'?'mc':'st',st]});
    }
  }
  if(!pool.length){
    var gradeCurr=getGradeCurrQs(st,gr);
    var genIdx=getStagePool(st,gr);
    var genFiltered=shuffle(genIdx.map(function(i){return Q[i]})).slice(0,Math.max(15,gradeCurr.length));
    pool=gradeCurr.concat(genFiltered);
    if(!pool.length)pool=Q.filter(function(q){return q[6]===st});
  }
  var out=[];
  while(out.length<count){
    out=out.concat(shuffle(pool.slice()));
  }
  return out.slice(0,count);
}
function pickBalancedSquad(g,sz){
  var N=(g.students||[]).length;
  if(!N)return [0];
  sz=Math.min(sz||1,N);
  var idxs=g.students.map(function(_,i){return i});
  idxs=shuffle(idxs);
  idxs.sort(function(a,b){
    var ta=g.students[a].roundTurns||0,tb=g.students[b].roundTurns||0;
    return ta-tb;
  });
  return idxs.slice(0,sz);
}
function startClsLive(gid){
  var g=(S.cgrps||[]).filter(function(x){return x.id===gid})[0];
  if(!g)return;
  (g.students||[]).forEach(function(s){s.lastPts=0;s.roundTurns=0});
  var qs=genClsQuestions(g,CLS_SRC,45);
  var initSz=(CLS_MODE==='squad'?CLS_SQUAD_SZ:1);
  var sq=pickBalancedSquad(g,initSz);
  var sqStatus={};sq.forEach(function(idx){sqStatus[idx]=true});
  CLS_GAME={
    grp:g,
    qs:qs,
    qi:0,
    mode:CLS_MODE,
    squadSz:CLS_SQUAD_SZ,
    squad:sq,
    sqStatus:sqStatus,
    curStIdx:sq[0]||0,
    done:false,
    stealMode:false,
    ansCount:0
  };
  showClsLiveQ();
}
function nextClsTurnStudents(){
  var cg=CLS_GAME;if(!cg)return;
  var sz=(cg.mode==='squad'?cg.squadSz:1);
  cg.squad=pickBalancedSquad(cg.grp,sz);
  cg.sqStatus={};
  cg.squad.forEach(function(idx){cg.sqStatus[idx]=true});
  cg.curStIdx=cg.squad[0]||0;
  cg.stealMode=false;
}
function toggleSquadSt(idx){
  var cg=CLS_GAME;if(!cg||cg.done)return;
  cg.sqStatus[idx]=!cg.sqStatus[idx];
  tone(cg.sqStatus[idx]?780:340,0,0.08,'triangle',0.14);
  showClsLiveQ();
}
function showClsLiveQ(){
  app.classList.remove('fade-in');void app.offsetWidth;app.classList.add('fade-in');
  var cg=CLS_GAME;if(!cg)return;
  if(cg.qi>=cg.qs.length){cg.qs=cg.qs.concat(genClsQuestions(cg.grp,CLS_SRC,30))}
  var q=cg.qs[cg.qi];
  if(!cg.ordQuestionIdx||cg.ordQuestionIdx!==cg.qi+1){
    cg.ordQuestionIdx=cg.qi+1;
    cg.done=false;
    cg.ord=shuffle(q[2].map(function(_,k){return k}));
    cg.ci=cg.ord.indexOf(q[3]);
  }

  var curSt=cg.grp.students[cg.curStIdx]||cg.grp.students[0];
  var optsHtml=cg.ord.map(function(x,k){
    var letters=['A','B','C','D'];
    return '<button class="opt cls-o" style="display:flex;align-items:center;justify-content:space-between;font-size:21px;padding:12px 16px" onclick="pickClsLiveOpt('+k+')">'+
      '<span style="background:#2F5F5A;color:#FFE9B8;border-radius:8px;padding:2px 10px;font-size:15px">'+letters[k]+'</span>'+
      '<span style="flex:1;text-align:center"'+(/[\u0600-\u06FF]/.test(q[2][x])?' dir="rtl"':'')+'>'+esc(q[2][x])+'</span>'+
    '</button>';
  }).join('');

  var studentSelectorHtml='';
  if(cg.mode==='squad'){
    var sqCards=cg.squad.map(function(idx){
      var st=cg.grp.students[idx];
      var isOk=!!cg.sqStatus[idx];
      return '<button onclick="toggleSquadSt('+idx+')" style="flex:1 1 44%;background:'+(isOk?'linear-gradient(135deg,#2F6B4A,#1B432C)':'linear-gradient(135deg,#8B2E2E,#521818)')+';color:#FFE9B8;border:2.5px solid '+(isOk?'#FFD700':'#FF9999')+';border-radius:14px;padding:8px 6px;cursor:pointer;font-family:\'Cairo\',sans-serif;text-align:center;box-shadow:0 3px 0 rgba(0,0,0,0.3)">'+
        '<div style="font-size:17px;font-weight:900;color:#FFF">'+(isOk?'✅ ':'❌ ')+esc(st.name)+'</div>'+
        '<div style="font-size:11px;color:#FFE9B8;margin-top:2px">شارك: '+(st.roundTurns||0)+' مرة • اليوم: +'+(st.lastPts||0)+'</div>'+
      '</button>';
    }).join('');
    studentSelectorHtml='<div class="cls-spotlight" style="padding:10px">'+
      '<div style="font-size:13px;color:#FFD700;font-weight:700">⚡ دفعة الأبطال في هذا السؤال (اضغط على اسم من أخطأ لتحويله لـ ❌ قبل اختيار الإجابة):</div>'+
      '<div class="row" style="flex-wrap:wrap;gap:8px;margin:8px 0">'+sqCards+'</div>'+
      '<div class="row" style="justify-content:center;gap:6px">'+
        '<button class="btn t" style="font-size:11px;min-height:30px;padding:3px 10px" onclick="nextClsTurnStudents();ding();showClsLiveQ()">🎲 دفعة أخرى</button>'+
        '<button class="btn t" style="font-size:11px;min-height:30px;padding:3px 10px" onclick="CLS_GAME.mode=\'turn\';nextClsTurnStudents();showClsLiveQ()">🎯 فردي</button>'+
        '<button class="btn t" style="font-size:11px;min-height:30px;padding:3px 10px" onclick="CLS_GAME.mode=\'buzz\';showClsLiveQ()">✋ رفع اليد</button>'+
      '</div>'+
    '</div>';
  }else if(cg.mode==='turn'){
    studentSelectorHtml='<div class="cls-spotlight">'+
      '<div style="font-size:13px;color:#FFD700;font-weight:700">'+(cg.stealMode?'⚡ فرصة خطف السؤال (+50 نقطة) للبطل(ة):':'🎯 الدور العادل في هذا السؤال على البطل(ة):')+'</div>'+
      '<div style="font-size:28px;font-weight:900;margin:4px 0;color:#FFF">'+esc(curSt.name)+'</div>'+
      '<div style="font-size:12px;color:#CFE3D4">مشاركاته اليوم: <b>'+(curSt.roundTurns||0)+'</b> • نقاط حصة اليوم: <b>+'+(curSt.lastPts||0)+'</b> • الإجمالي: <b>'+(curSt.pts||0)+'</b></div>'+
      '<div class="row" style="justify-content:center;margin-top:8px;gap:6px;flex-wrap:wrap">'+
        '<button class="btn t" style="font-size:11px;min-height:30px;padding:4px 8px" onclick="skipClsStudent()">🎲 طالب آخر</button>'+
        '<button class="btn t" style="font-size:11px;min-height:30px;padding:4px 8px" onclick="CLS_GAME.mode=\'squad\';nextClsTurnStudents();showClsLiveQ()">⚡ نظام دفعة ('+cg.squadSz+' طلاب)</button>'+
        '<button class="btn t" style="font-size:11px;min-height:30px;padding:4px 8px" onclick="CLS_GAME.mode=\'buzz\';showClsLiveQ()">✋ رفع اليد</button>'+
      '</div>'+
    '</div>';
  }else{
    studentSelectorHtml='<div class="card" style="border-color:#7A3B3B">'+
      '<div class="row" style="margin-bottom:6px"><span class="tag" style="background:#7A3B3B;flex:1">✋ اختار الطالب اللي جاوب: <b>'+esc(curSt.name)+'</b></span><button class="pwb" style="flex:none;font-size:11px;min-height:28px;padding:2px 8px" onclick="CLS_GAME.mode=\'squad\';nextClsTurnStudents();showClsLiveQ()">⚡ نظام الدفعة</button></div>'+
      '<div class="st-grid">'+cg.grp.students.map(function(s,idx){
        var isSel=(idx===cg.curStIdx);
        return '<button class="st-pill'+(isSel?' picked':'')+'" onclick="CLS_GAME.curStIdx='+idx+';showClsLiveQ()"><span>'+esc(s.name)+'</span><span style="font-size:11px;opacity:0.8">('+(s.roundTurns||0)+') '+(s.pts||0)+'</span></button>';
      }).join('')+'</div>'+
    '</div>';
  }

  app.innerHTML='<div class="row">'+
      '<div class="chip" style="background:#2F5F5A;color:#FFE9B8;border-color:#FFD700">🏫 سؤال '+(cg.qi+1)+'</div>'+
      '<div class="chip">👥 '+esc(cg.grp.name)+' ('+gName(cg.grp.grade||1,cg.grp.stage)+')</div>'+
      '<div class="sp"></div>'+
      '<button class="pwb" style="flex:none;min-height:36px;padding:4px 10px" onclick="speak(CLS_GAME.qs[CLS_GAME.qi][0])">🔊 انطق</button>'+
      '<button class="pwb" style="flex:none;min-height:36px;padding:4px 10px" onclick="toggleFS()" title="عرض على السبورة الذكية / البروجيكتور">⛶ ملء الشاشة</button>'+
    '</div>'+
    studentSelectorHtml+
    '<div class="cls-qbox">'+
      '<div class="tag g">'+(TT[q[5]]||'سؤال البطولة')+'</div>'+
      '<div class="cls-qtxt">'+esc(q[0])+'</div>'+
      (q[1]?'<div class="cls-ar" style="font-size:16px;font-weight:700;color:#2F5F5A;border-top:2px dashed #C9973F;padding-top:6px">'+esc(q[1])+'</div>':'')+
    '</div>'+
    '<div class="cls-opts">'+optsHtml+'</div>'+
    '<div id="clsFb"></div>'+
    '<div class="row" style="margin-top:6px;gap:8px">'+
      '<button class="btn" style="flex:2;font-size:15px;min-height:42px;background:linear-gradient(135deg,#C9973F,#8A5A1E)" onclick="finishClsSession()">🏁 إنهاء البطولة وحفظ الترتيب ☁️</button>'+
      '<button class="btn t" style="flex:1;font-size:13px;min-height:42px" onclick="CLS_GAME.qi++;nextClsTurnStudents();showClsLiveQ()">تخطي السؤال ⬅️</button>'+
    '</div>';
}
function skipClsStudent(){
  nextClsTurnStudents();
  ding();
  showClsLiveQ();
}
function stealClsQuestion(){
  var cg=CLS_GAME;if(!cg)return;
  var cur=cg.curStIdx;
  var others=cg.grp.students.map(function(_,i){return i}).filter(function(i){return i!==cur});
  if(!others.length)return;
  others=shuffle(others);
  others.sort(function(a,b){return (cg.grp.students[a].roundTurns||0)-(cg.grp.students[b].roundTurns||0)});
  cg.curStIdx=others[0];
  cg.stealMode=true;
  cg.done=false;
  ding();
  showClsLiveQ();
}
function pickClsLiveOpt(k){
  var cg=CLS_GAME;if(!cg||cg.done)return;
  cg.done=true;
  var q=cg.qs[cg.qi],good=(k===cg.ci),msg='',stealBtnHtml='';

  if(cg.mode==='squad'){
    document.querySelectorAll('.opt').forEach(function(b,j){
      b.disabled=true;
      if(j===cg.ci)b.classList.add('ok');
      else if(j===k)b.classList.add('bad');
    });
    var winners=[],losers=[];
    cg.squad.forEach(function(idx){
      var st=cg.grp.students[idx];
      st.ans=(st.ans||0)+1;
      st.roundTurns=(st.roundTurns||0)+1;
      if(good && cg.sqStatus[idx]){
        st.ok=(st.ok||0)+1;
        st.pts=(st.pts||0)+100;
        st.lastPts=(st.lastPts||0)+100;
        winners.push(st.name);
      }else{
        losers.push(st.name);
      }
    });
    if(winners.length){
      cg.ansCount+=winners.length;
      sfxOk(true);
      msg='🎉 عاش للأبطال ('+esc(winners.join(' ، '))+')! +100 نقطة لكل بطل جاوب صح ✅';
    }else{
      sfxBad();
      msg='❌ لم يجب أحد إجابة صحيحة في هذه الدفعة! الإجابة الصحيحة موضحة باللون الأخضر.';
    }
  }else{
    var st=cg.grp.students[cg.curStIdx];
    st.ans=(st.ans||0)+1;
    st.roundTurns=(st.roundTurns||0)+1;
    if(good){
      document.querySelectorAll('.opt').forEach(function(b,j){
        b.disabled=true;
        if(j===cg.ci)b.classList.add('ok');
      });
      var ptsGain=cg.stealMode?50:100;
      st.ok=(st.ok||0)+1;
      st.pts=(st.pts||0)+ptsGain;
      st.lastPts=(st.lastPts||0)+ptsGain;
      cg.ansCount++;
      sfxOk(true);
      msg='🎉 إجابة صحيحة للبطل «'+esc(st.name)+'»! (+'+ptsGain+' نقطة في لوحة شرف السنتر)';
    }else{
      sfxBad();
      if(!cg.stealMode && cg.grp.students.length>1){
        var clickedBtn=document.querySelectorAll('.opt')[k];
        if(clickedBtn){clickedBtn.disabled=true;clickedBtn.classList.add('bad')}
        msg='❌ إجابة خاطئة من «'+esc(st.name)+'»! هل تريد تحويل السؤال لطالب آخر لخطف +50 نقطة؟';
        stealBtnHtml='<button class="btn" style="width:100%;margin-top:8px;font-size:17px;background:linear-gradient(135deg,#C9973F,#8A5A1E);border-color:#FFD700" onclick="stealClsQuestion()">⚡ خطف السؤال لطالب آخر (+50 نقطة)!</button>';
      }else{
        document.querySelectorAll('.opt').forEach(function(b,j){
          b.disabled=true;
          if(j===cg.ci)b.classList.add('ok');
          else if(j===k)b.classList.add('bad');
        });
        msg='❌ إجابة غير صحيحة! الإجابة الصحيحة موضحة باللون الأخضر.';
      }
    }
  }

  cg.grp.lastDate=dTxt(cDay());
  save();
  $('#clsFb').innerHTML='<div class="card row" style="border-color:'+(good?'#2F6B4A':'#8B2E2E')+'">'+
    misterImg(good?'c':'h',48)+
    '<div class="sp"><div style="font-weight:900;font-size:15px;color:'+(good?'#2F6B4A':'#8B2E2E')+'">'+msg+'</div>'+(good||cg.stealMode||cg.mode==='squad'?'<div class="sm">'+esc(q[4]||'')+'</div>':'')+'</div>'+
  '</div>'+
  stealBtnHtml+
  '<button class="btn" style="width:100%;margin-top:8px;font-size:19px;background:linear-gradient(135deg,#2F6B4A,#1B432C)" onclick="nextClsLiveQ()">السؤال والدفعة التالية ⬅️</button>';
}
function nextClsLiveQ(){
  var cg=CLS_GAME;if(!cg)return;
  cg.qi++;
  nextClsTurnStudents();
  showClsLiveQ();
}
function finishClsSession(){
  var cg=CLS_GAME;if(!cg)return;
  app.classList.remove('fade-in');void app.offsetWidth;app.classList.add('fade-in');
  var g=cg.grp;
  g.lastDate=dTxt(cDay());
  if(!g.code)g.code=makeGrpCode(g.stage||'m',g.grade||1);
  S.clsCodes=S.clsCodes||[];
  if(S.clsCodes.indexOf(g.code.toUpperCase())<0)S.clsCodes.push(g.code.toUpperCase());
  CLS_CUR_GRP=g.id;
  rmsg('جاري رفع الترتيب النهائي على السحابة...');
  saveGrpToCloud(g).then(function(){
    sfxClassEnd();
    rmsg('تم رفع نتائج الحصة بالكود ('+g.code+') بنجاح! ☁️🏆');
  });
  var sorted=(g.students||[]).slice().sort(function(a,b){return (b.pts||0)-(a.pts||0)});
  var rowsHtml=sorted.map(function(s,i){
    var rk=i+1,m=rk===1?'🥇':(rk===2?'🥈':(rk===3?'🥉':(rk<=10?'🏅 #'+rk:'⭐ #'+rk)));
    return '<div class="row'+(rk===1?' gold':'')+'" style="padding:6px 8px;border-radius:8px;border-bottom:1px dashed rgba(138,106,74,0.25);flex-wrap:wrap;gap:6px">'+
      '<b style="min-width:38px">'+m+'</b>'+
      '<span class="sp" style="font-weight:900">'+esc(s.name)+' <span class="sm">(اليوم: +'+(s.lastPts||0)+' • صح: '+(s.ok||0)+' • مشاركة: '+(s.roundTurns||s.ans||0)+')</span></span>'+
      '<button class="btn" style="font-size:11px;min-height:28px;padding:2px 9px;background:linear-gradient(135deg,#C9973F,#8A5A1E)" onclick="openClsCert(\''+g.id+'\','+rk+',\''+esc(s.name).replace(/'/g,"\\'")+'\','+(s.pts||0)+','+(s.ok||0)+','+(s.ans||0)+','+(s.lastPts||0)+')">🎓 شهادة</button>'+
      '<b>'+(s.pts||0)+' نقطة</b>'+
    '</div>';
  }).join('');

  app.innerHTML='<div class="hd" style="background:linear-gradient(135deg,#2F6B4A,#1B432C);border-color:#FFD700"><h1>تم حفظ ورفع نتائج الحصة! 🏆☁️</h1><div>'+esc(g.name)+' • كود المجموعة: '+esc(g.code)+'</div></div>'+
    '<div class="card row">'+misterImg('c',54)+
      '<div class="sp" style="font-size:14px;line-height:1.7;font-weight:700">عاش يا أبطال! تم حفظ الترتيب. كود الخصوصية لهذه المجموعة هو <b style="color:#7A3B3B;direction:ltr;display:inline-block">'+esc(g.code)+'</b> — أرسله على جروب واتساب المجموعة ليدخل به الطلاب وأولياء الأمور!</div>'+
    '</div>'+
    '<div class="card" style="display:flex;flex-direction:column;gap:6px"><div class="tag">الترتيب النهائي للمجموعة</div>'+rowsHtml+'</div>'+
    '<button class="btn" style="font-size:18px;background:#1E7E48" onclick="shareClsBoard()">📲 إرسال التقرير وكود المجموعة على واتساب</button>'+
    '<button class="btn t" onclick="board(\'cls\')">📊 عرض لوحة شرف السنتر</button>'+
    '<button class="btn t" onclick="tPanelScr()">🔐 العودة للوحة تحكم المستر</button>';
}
var ROLES=[
  {id:'police',ic:'👮‍♂️',n:'ضابط شرطة',p:'درع الشرطة: يحمي وقتك من أول خطأ في النجاة ويصد أول ضربة للزعيم!',actName:'🚨 دورية القبض على اللصوص',actDesc:'حل 3 أسئلة سريعة للقبض على عصابة اللصوص وحماية خزينة المدينة!'},
  {id:'doctor',ic:'👨‍⚕️',n:'طبيب ماهر',p:'الإسعاف الفوري: يرجّع لك قلب تلقائياً بعد 4 إجابات صحيحة في أي جولة + ثانية إضافية في النجاة!',actName:'🚑 مهمة إسعاف طارئة',actDesc:'حل 3 أسئلة طبية سريعة لإنقاذ المصابين وشحن قلوبك اليومية وعملاتك!'},
  {id:'nurse',ic:'👩‍⚕️',n:'ممرضة البطولة',p:'العناية المركزة: تزيد الوقت المكتسب +4 ثواني في النجاة وترجع لك قلب بعد 4 إجابات صح!',actName:'💉 جولة الرعاية الصحية',actDesc:'حل 3 أسئلة سريعة لمساعدة المستشفى وكسب عملات وقلب إضافي!'},
  {id:'thief',ic:'🦹‍♂️',n:'اللص الذكي',p:'خفة اليد: يسرق +30% عملات ذهب إضافية من الوحش مع كل إجابة صح وفي الكومبو!',actName:'💎 غارة الخزنة السرية',actDesc:'تسلل وحل 3 أسئلة صعبة بدون ولا غلطة لفتح الخزنة الذهبية وخطف الجائزة!'},
  {id:'eng',ic:'👷‍♂️',n:'المهندس المعماري',p:'عبقري التعمير: يمنحك خصم 25% على تكلفة بناء وتطوير كل مباني ومنشآت مدينتك!',actName:'🏗️ مشروع البناء السريع',actDesc:'حل 3 أسئلة هندسية سريعة للحصول على منحة عملات لتطوير مدينتك!'},
  {id:'general',ic:'🎖️',lock:5,n:'الجنرال الملكي',p:'شخصية سرية (تُفتح بـ 5 أكواد هدايا): درع يصد أول ضربة للزعيم ويحمي وقتك في النجاة + 10 لقوة دفاع مدينتك دائماً!',actName:'🎖️ حملة الحرس الملكي',actDesc:'قُد حملة من 3 أسئلة سريعة لتأمين المدن وكسب مكافأة الهيبة!'}
];
var BUILDINGS=[
  {id:'house',ic:'🏠',ic3:'🏰',n:'المنزل الكبير (الفيلا)',n3:'القصر الملكي الفخم',d:'مقر سكنك في المدينة، كل تطوير يكبّره لحد ما يبقى قصر ملكي!',cost:[0,2000,6000],inc:[15,40,100],pts:[25,60,140]},
  {id:'police',ic:'🚓',ic3:'🛡️',n:'قسم الشرطة',n3:'مقر قيادة الأمن',d:'يحمي المدينة من السرقات ويزود نقاطك الأمنية كل يوم.',cost:[3500,8000,15000],inc:[30,75,160],pts:[40,90,180]},
  {id:'hosp',ic:'🏥',ic3:'🏨',n:'المستشفى العام',n3:'المدينة الطبية الكبرى',d:'يرعى صحة الأبطال ويشحن قلوبك اليومية مع عائد عملات.',cost:[5000,11000,22000],inc:[45,110,230],pts:[55,120,240]},
  {id:'school',ic:'🏫',ic3:'🎓',n:'أكاديمية مستر عبدالرحمن',n3:'جامعة Grammora العالمية',d:'منارة العلم في مدينتك! تمنحك أعلى نقاط ترتيب يومية.',cost:[8000,17000,32000],inc:[70,160,320],pts:[80,170,340]},
  {id:'bank',ic:'🏦',ic3:'💰',n:'البنك المركزي',n3:'الخزينة الذهبية العظمى',d:'يضاعف أرباحك واستثماراتك من العملات الذهبية كل يوم.',cost:[12000,25000,45000],inc:[100,220,450],pts:[100,210,420]},
  {id:'tower',ic:'🗼',ic3:'👑',n:'برج الأبطال الذهبي',n3:'أعجوبة عالم الإنجليزي',d:'أغلى وأفخم معلم في المدينة! يثبت سيطرتك كحاكم للمدينة.',cost:[20000,40000,70000],inc:[160,350,750],pts:[160,340,700]}
];
function roleInfo(id){
  id=id||S.role||'police';
  return ROLES.filter(function(r){return r.id===id})[0]||ROLES[0];
}
function bldLv(id){return (S.city&&S.city[id])||0}
function bldCost(b,lv){
  var raw=b.cost[lv]||0;
  return S.role==='eng'?Math.round(raw*0.75):raw;
}
function cityTotalLv(){
  var s=0;BUILDINGS.forEach(function(b){s+=bldLv(b.id)});return s;
}
function cityDailyInc(){
  var c=0;BUILDINGS.forEach(function(b){var lv=bldLv(b.id);if(lv>0)c+=b.inc[lv-1]});return c;
}
function cityDailyPts(){
  var p=0;BUILDINGS.forEach(function(b){var lv=bldLv(b.id);if(lv>0)p+=b.pts[lv-1]});return p;
}
function cityRankName(){
  var lv=cityTotalLv();
  if(lv>=18)return 'إمبراطورية الأبطال العظمى 👑';
  if(lv>=12)return 'مدينة عالمية كبرى 🌆';
  if(lv>=7)return 'مدينة متطورة 🏙️';
  if(lv>=3)return 'بلدة صاعدة 🏘️';
  return 'بداية التعمير 🏡';
}
function homeCityCard(){
  var r=roleInfo(),lv=cityTotalLv(),inc=cityDailyInc(),canTax=(S.cTax!==cDay());
  return '<div class="card" style="background:linear-gradient(135deg,#E6F4F1,#FFE8B5);border:2px solid #2F5F5A;box-shadow:0 4px 0 #1B3B38;padding:12px">'+
    '<div class="row">'+
      '<div style="font-size:34px;line-height:1">'+r.ic+'</div>'+
      '<div class="sp">'+
        '<div style="font-weight:900;font-size:15px;color:#1B3B38">🏙️ مدينتي وشخصيتي: <span style="color:#7A3B3B">'+r.n+'</span></div>'+
        '<div style="font-size:12px;font-weight:700;color:#4A2F22;margin-top:2px">'+cityRankName()+' (مستوى '+lv+'/18) • دخل يومي: <b>+'+inc+' 🪙</b></div>'+
      '</div>'+
    '</div>'+
    '<div class="row" style="margin-top:8px;gap:8px">'+
      '<button class="btn" style="flex:1;font-size:14px;min-height:38px;padding:6px;background:linear-gradient(135deg,#2F5F5A,#1B3B38);border-color:#FFD700" onclick="cityScr()">🏗️ ابنِ وطوّر مدينتك'+(canTax?' 🔴':'')+'</button>'+
      '<button class="btn t" style="flex:1;font-size:13px;min-height:38px;padding:6px;background:linear-gradient(135deg,#7A3B3B,#4A1C1C);border-color:#FFD700" onclick="cityScr(\'pvp\')">🚨 رادار المطاردات والغارات</button>'+
    '</div>'+
  '</div>';
}
var CITY_TAB='build',PVP_FILTER='rec',PVP_LIST=null,PVP_LOGS=[],PVP_LOADING=false;
var FALLBACK_PLAYERS=[
  {id:'bot_1',name:'سيف القناص',pts:2450,role:'thief',cLv:9,pLv:1},
  {id:'bot_2',name:'مريم الدكتورة',pts:3120,role:'doctor',cLv:12,pLv:2},
  {id:'bot_3',name:'عمر الشبح',pts:1890,role:'thief',cLv:7,pLv:0},
  {id:'bot_4',name:'نور البطلة',pts:2750,role:'nurse',cLv:10,pLv:2},
  {id:'bot_5',name:'يوسف المعماري',pts:3400,role:'eng',cLv:14,pLv:3},
  {id:'bot_6',name:'كريم الصقر',pts:1620,role:'police',cLv:8,pLv:2},
  {id:'bot_7',name:'جنى المتفوقة',pts:2980,role:'thief',cLv:11,pLv:1},
  {id:'bot_8',name:'أدهم الكينج',pts:2100,role:'police',cLv:6,pLv:1}
];
function deterministicRole(uid){
  var roles=['thief','police','doctor','nurse','eng'];
  var s=0,str=String(uid||'');
  for(var i=0;i<str.length;i++)s=(s*31+str.charCodeAt(i))%1000;
  return roles[s%roles.length];
}
function loadPvpPlayers(){
  if(PVP_LOADING)return;
  PVP_LOADING=true;
  var p1=(window.FB&&FB.top)?FB.top(wkId(wkKey()),50).catch(function(){return []}):Promise.resolve([]);
  var p2=(window.FB&&FB.raidsGet&&S.uid)?FB.raidsGet(S.uid).catch(function(){return []}):Promise.resolve([]);
  Promise.all([p1,p2]).then(function(res){
    PVP_LOADING=false;
    var rows=res[0]||[];
    PVP_LOGS=res[1]||[];
    try{repPvpDefense()}catch(e){}
    var list=[];
    rows.forEach(function(x){
      if(!x||x.id===S.uid||!x.name)return;
      var ro=x.role||deterministicRole(x.id);
      var cLv=x.cLv||Math.max(2,Math.min(18,Math.round((x.pts||500)/350)));
      var pLv=(x.pLv!==undefined)?x.pLv:(ro==='police'?2:(cLv>=8?1:0));
      list.push({id:x.id,name:x.name,pts:x.pts||0,role:ro,cLv:cLv,pLv:pLv});
    });
    FALLBACK_PLAYERS.forEach(function(fb){
      if(list.length<12&&!list.some(function(z){return z.name===fb.name}))list.push(fb);
    });
    PVP_LIST=list;
    if(CITY_TAB==='pvp')cityScr('pvp');
  });
}
function pvpActionMeta(myRole,targetRole){
  if(myRole==='police'){
    if(targetRole==='thief')return {btn:'🚨 اقبض على اللص!',title:'مطاردة القبض على اللص 🚓',bonus:1.4,tag:'هدف مطلوب للعدالة 🔥'};
    return {btn:'🛡️ تفتيش وتأمين',title:'دورية تأمين مدينة اللاعب 🚓',bonus:1.0,tag:'تأمين ودي'};
  }
  if(myRole==='thief'){
    if(targetRole==='police')return {btn:'💎 غارة مخاطرة (×1.5)!',title:'غارة جريئة على مدينة ضابط 🦹‍♂️',bonus:1.5,tag:'مخاطرة عالية ⚠️'};
    return {btn:'🦹‍♂️ اسرق الخزنة!',title:'غارة سرية على خزنة المدينة 💎',bonus:1.25,tag:'خزنة مغرية 💰'};
  }
  if(myRole==='doctor'||myRole==='nurse'){
    return {btn:'🚑 قافلة إسعاف (+قلب)',title:'إسعاف ودعم طبي لمدينة اللاعب 🏥',bonus:1.2,tag:'إنقاذ طبي ❤️'};
  }
  if(myRole==='general')return {btn:'🎖️ حملة تأمين (×1.3)',title:'حملة الحرس الملكي على المدينة 🎖️',bonus:1.3,tag:'هيبة الجنرال 🎖️'};
  return {btn:'🏗️ شراكة هندسية',title:'تطوير هندسي مشترك مع المدينة 👷‍♂️',bonus:1.2,tag:'تعاون عمراني 🌟'};
}
function jumpToBld(id){CITY_TAB='build';cityScr();setTimeout(function(){var el=document.getElementById('bld_'+id);if(el)el.scrollIntoView({behavior:'smooth'})},80)}
function cityScr(tab){
  app.classList.remove('fade-in');void app.offsetWidth;app.classList.add('fade-in');
  if(tab)CITY_TAB=tab;
  S.city=S.city||{house:1};
  var r=roleInfo(),totLv=cityTotalLv(),inc=cityDailyInc(),dPts=cityDailyPts(),canTax=(S.cTax!==cDay());
  var plotsHtml=BUILDINGS.map(function(b){
    var lv=bldLv(b.id);
    var ic=lv===0?'🚧':(lv===3?b.ic3:b.ic);
    var nm=lv===3?b.n3:b.n;
    return '<div class="c-plot '+(lv===0?'empty':'')+'" onclick="jumpToBld(\''+b.id+'\')">'+
      '<div class="b-ic">'+ic+'</div>'+
      '<div class="b-nm">'+nm+'</div>'+
      '<div class="b-lv">'+(lv===0?'أرض فاضية':'مستوى '+lv+'/3 '+('⭐'.repeat(lv)))+'</div>'+
    '</div>';
  }).join('');

  var tabBtns='<div class="row" style="gap:6px">'+
    '<button class="pwb" style="font-size:12px;'+(CITY_TAB==='build'?'background:#2F5F5A;color:#FFE9B8;border-color:#FFD700':'')+'" onclick="cityScr(\'build\')">🏗️ المباني ('+totLv+'/18)</button>'+
    '<button class="pwb" style="font-size:12px;'+(CITY_TAB==='pvp'?'background:#7A3B3B;color:#FFE9B8;border-color:#FFD700':'')+'" onclick="cityScr(\'pvp\')">🚨 رادار اللاعبين</button>'+
    '<button class="pwb" style="font-size:12px;'+(CITY_TAB==='roles'?'background:#2F5F5A;color:#FFE9B8;border-color:#FFD700':'')+'" onclick="cityScr(\'roles\')">'+r.ic+' وظيفتي</button>'+
  '</div>';

  var bodyHtml='';
  if(CITY_TAB==='roles'){
    bodyHtml='<div class="card row" style="align-items:center">'+misterImg('c',52)+'<div class="sp" style="font-size:13px;font-weight:700;line-height:1.6">اختار وظيفتك في المدينة! وظيفتك بتظهر جنب اسمك لكل اللاعبين وبتديك <b>قدرة خارقة في الأسئلة</b> وتحدد دورك في <b>رادار المطاردات والغارات 🚨</b>!</div></div>'+
    '<div class="role-grid">'+ROLES.map(function(ro){
      var isMe=(S.role===ro.id);
      return '<div class="role-card '+(isMe?'act':'')+'" onclick="selectRole(\''+ro.id+'\')">'+
        '<div style="font-size:36px;line-height:1.1">'+ro.ic+'</div>'+
        '<div style="font-weight:900;font-size:15px;color:'+(isMe?'#2F6B4A':'#7A3B3B')+'">'+ro.n+'</div>'+
        '<div style="font-size:11px;line-height:1.4;font-weight:700;min-height:46px">'+ro.p+'</div>'+
        '<button class="btn'+(isMe?'':' t')+'" style="width:100%;font-size:12px;min-height:32px;padding:4px;margin-top:4px">'+(isMe?'✅ شخصيتك الحالية':((ro.lock&&!vaultHas(ro.lock))?'🔒 تُفتح بـ '+ro.lock+' أكواد هدايا':'اختار الشخصية'))+'</button>'+
      '</div>';
    }).join('')+'</div>';
  }else if(CITY_TAB==='pvp'){
    if(!PVP_LIST)setTimeout(loadPvpPlayers,20);
    var myR=S.role||'police';
    var roleGuide=myR==='police'
      ? 'أنت <b>👮‍♂️ ضابط شرطة</b>! ابحث في الرادار عن اللاعبين اللي وظيفتهم <b>«🦹‍♂️ لص ذكي»</b> واقبض عليهم لتحصل على <b>مكافأة العدالة الكبرى (×1.4 ذهب ونقاط)</b>، أو أمّن مدن باقي اللاعبين!'
      : (myR==='thief'
        ? 'أنت <b>🦹‍♂️ اللص الذكي</b>! اختار أي لاعب من القائمة وادخل غارة سرية على خزنته.. ولو اخترت تتحدى مدينة <b>«👮‍♂️ ضابط شرطة»</b> وجاوبت 3/3 صح هتكسب <b>مكافأة المخاطرة المضاعفة (×1.5)</b>!'
        : (myR==='doctor'||myR==='nurse'
          ? 'أنت في <b>الفريق الطبي ('+r.ic+' '+r.n+')</b>! اختار أي لاعب من أصدقائك وأرسل له قافلة إسعاف لتحصل على <b>ذهب للمدينة + شحن قلب يومي مجاني ❤️</b>!'
          : (myR==='general'?'أنت <b>🎖️ الجنرال الملكي</b>! قُد حملات الحرس الملكي على مدن اللاعبين لتكسب <b>مكافأة الهيبة (×1.3 ذهب ونقاط)</b>، ودفاع مدينتك أقوى +10 دائماً!':'أنت <b>👷‍♂️ المهندس المعماري</b>! اختار مدينة أي لاعب وادخل مشروع تطوير مشترك لكسب منحة عملات مع خصم 25% على كل مبانيك!')));

    var fBtn=function(k,lbl){
      return '<button class="pwb" style="font-size:11px;padding:4px;min-height:32px;'+(PVP_FILTER===k?'background:#2F5F5A;color:#FFE9B8;border-color:#FFD700':'')+'" onclick="PVP_FILTER=\''+k+'\';cityScr(\'pvp\')">'+lbl+'</button>';
    };
    var fltBar='<div class="row" style="gap:4px;flex-wrap:wrap">'+
      fBtn('rec',myR==='police'?'🎯 المطلوبون (اللصوص)':'🎯 الكل')+
      fBtn('thief','🦹‍♂️ اللصوص')+
      fBtn('police','👮‍♂️ الشرطة')+
      fBtn('med','👨‍⚕️ الأطباء والتمريض')+
      fBtn('eng','👷‍♂️ المهندسون')+
    '</div>';

    var rawList=PVP_LIST||FALLBACK_PLAYERS;
    var filtered=rawList.filter(function(p){
      if(PVP_FILTER==='thief')return p.role==='thief';
      if(PVP_FILTER==='police')return p.role==='police';
      if(PVP_FILTER==='med')return p.role==='doctor'||p.role==='nurse';
      if(PVP_FILTER==='eng')return p.role==='eng';
      if(PVP_FILTER==='rec'&&myR==='police')return p.role==='thief';
      return true;
    });
    if(!filtered.length)filtered=rawList;

    var pCards=filtered.slice(0,15).map(function(p,idx){
      var pr=roleInfo(p.role);
      var act=pvpActionMeta(myR,p.role);
      var isTarget=(myR==='police'&&p.role==='thief')||(myR==='thief'&&p.role!=='police');
      return '<div class="card row" style="align-items:center;padding:10px;'+(isTarget?'border-color:#C9973F;background:linear-gradient(135deg,#FFFDF5,#FFE8B5)':'')+'">'+
        '<div style="width:46px;height:46px;border-radius:50%;background:#2F5F5A;color:#FFE9B8;border:2px solid #C9973F;display:flex;align-items:center;justify-content:center;font-size:24px;flex:none">'+pr.ic+'</div>'+
        '<div class="sp">'+
          '<div style="font-weight:900;font-size:14px">'+esc(p.name)+' <span style="font-size:11px;background:rgba(47,95,90,0.15);padding:1px 6px;border-radius:6px;color:#2F5F5A">'+pr.n+'</span></div>'+
          '<div class="sm" style="font-size:11px;margin-top:2px">🏙️ مدينة مستوى '+p.cLv+'/18 • 🏆 '+p.pts+' نقطة • <span style="color:#7A3B3B">'+act.tag+'</span></div>'+
        '</div>'+
        '<button class="btn" style="font-size:12px;padding:6px 10px;min-height:38px;white-space:nowrap;background:linear-gradient(135deg,'+(myR==='police'&&p.role==='thief'?'#2F6B4A,#1B432C':'#7A3B3B,#4A1C1C')+')" onclick="startPvpRaid('+idx+')">'+act.btn+'</button>'+
      '</div>';
    }).join('');
    window.CUR_PVP_FILTERED=filtered.slice(0,15);

    var logsHtml='';
    if(PVP_LOGS&&PVP_LOGS.length){
      logsHtml='<div class="card" style="background:#FFF8E7;border-color:#7A3B3B">'+
        '<div class="tag" style="background:#7A3B3B;margin-bottom:6px">🔔 سجل أحداث مدينتك ومطاردات اللاعبين</div>'+
        PVP_LOGS.slice(0,5).map(function(lg){
          var ago=lg.rRole?roleInfo(lg.rRole):{ic:'⚔️',n:'لاعب'};
          var txt=lg.rRole==='police'
            ? (lg.win?'قام الضابط <b>'+esc(lg.by)+'</b> بدورية أمنية في مدينتك!':'حاول الضابط <b>'+esc(lg.by)+'</b> تفتيش مدينتك!')
            : (lg.rRole==='thief'
              ? (lg.win?'تسلل اللص <b>'+esc(lg.by)+'</b> لمدينتك! (حارس قسم شرطتك حمى عملاتك 🛡️)':'فشل اللص <b>'+esc(lg.by)+'</b> في اختراق خزنة مدينتك وتم القبض عليه! 🎉')
              : 'زار <b>'+esc(lg.by)+'</b> ('+ago.ic+' '+ago.n+') مدينتك في مهمة تفاعلية!');
          return '<div class="row" style="font-size:12px;padding:4px 0;border-bottom:1px dashed rgba(138,106,74,0.3)"><span style="font-size:18px">'+ago.ic+'</span><span class="sp">'+txt+'</span><button class="btn t" style="font-size:11px;min-height:26px;padding:2px 8px" onclick="startPvpRevenge(\''+esc(lg.byUid||'')+'\',\''+esc(lg.by||'بطل')+'\',\''+esc(lg.rRole||'thief')+'\')">رد التحدي ⚔️</button></div>';
        }).join('')+
      '</div>';
    }

    bodyHtml='<div class="card row" style="align-items:flex-start;background:linear-gradient(135deg,#FFFDF5,#E6F4F1);border-color:#2F5F5A">'+
      '<div style="font-size:34px">'+r.ic+'</div>'+
      '<div class="sp" style="font-size:13px;line-height:1.6;font-weight:700">'+roleGuide+'</div>'+
    '</div>'+
    logsHtml+
    fltBar+
    '<div style="display:flex;flex-direction:column;gap:8px">'+pCards+'</div>';
  }else{
    bodyHtml=BUILDINGS.map(function(b){
      var lv=bldLv(b.id),maxed=(lv>=3);
      var nxtCost=maxed?0:bldCost(b,lv);
      var curInc=lv>0?b.inc[lv-1]:0,nxtInc=maxed?curInc:b.inc[lv];
      var ic=lv>=3?b.ic3:b.ic;
      var nm=lv>=3?b.n3:b.n;
      return '<div id="bld_'+b.id+'" class="card row" style="align-items:center;'+(lv===3?'border-color:#C9973F;background:linear-gradient(135deg,#FFFDF5,#FCE8B2)':'')+'">'+
        '<div style="width:54px;height:54px;border-radius:14px;background:rgba(47,95,90,0.12);display:flex;align-items:center;justify-content:center;font-size:32px;flex:none">'+ic+'</div>'+
        '<div class="sp">'+
          '<div style="font-weight:900;font-size:15px">'+nm+' <span class="sm">('+(lv===0?'غير مبني':'مستوى '+lv+'/3')+')</span></div>'+
          '<div style="font-size:11px;line-height:1.4;font-weight:700;margin:2px 0">'+b.d+'</div>'+
          '<div class="sm" style="color:#2F6B4A">العائد اليومي: '+(lv>0?'+'+curInc+' 🪙':'0')+(maxed?' (الحد الأقصى 🌟)':' ⬅️ بعد التطوير: +'+nxtInc+' 🪙')+'</div>'+
        '</div>'+
        (maxed
          ? '<span class="sm" style="font-weight:900;color:#C9973F">مكتمل 👑</span>'
          : '<button class="btn" style="font-size:13px;padding:6px 10px;min-height:40px;white-space:nowrap" onclick="buyBld(\''+b.id+'\')">'+(lv===0?'ابنِ الآن':'طوّر '+(lv+1)+'/3')+'<br><span style="font-size:11px">🪙 '+nxtCost+'</span></button>')+
      '</div>';
    }).join('');
  }

  app.innerHTML='<div class="hd" style="background:linear-gradient(135deg,#2F5F5A,#1B3B38);border-color:#FFD700"><h1>مدينتي والمطاردات 🏙️🚨</h1><div>'+cityRankName()+' • بشخصية '+r.ic+' '+r.n+'</div></div>'+
    '<div class="row">'+
      '<div class="chip">'+coin()+'<span>'+S.coins+'</span></div>'+
      '<div class="chip" onclick="cityScr(\'roles\')" style="cursor:pointer">'+r.ic+' <span>'+r.n+' (غيّر)</span></div>'+
      '<div class="sp"></div>'+
      '<div class="sm">المستوى: '+totLv+'/18</div>'+
    '</div>'+
    '<div class="city-view">'+
      '<div class="row" style="background:rgba(0,0,0,0.45);color:#FFE9B8;padding:4px 10px;border-radius:10px;font-size:12px;font-weight:900">'+
        '<span>🏙️ خريطة أراضي المدينة (اضغط على أي مبنى)</span>'+
        '<span class="sp"></span>'+
        '<span style="color:#FFD700">+'+inc+' 🪙/يوم</span>'+
      '</div>'+
      '<div class="city-plots">'+plotsHtml+'</div>'+
    '</div>'+
    '<div class="card" style="background:linear-gradient(135deg,#FFF8E7,#FFE8B5);border:2px solid #C9973F">'+
      '<div class="row">'+
        '<div class="sp">'+
          '<div style="font-weight:900;font-size:14px;color:#7A3B3B">💰 خزينة عوائد المدينة اليومية</div>'+
          '<div class="sm">مبانيك بتنتج كل يوم: <b>+'+inc+' عملة</b> و<b>+'+dPts+' نقطة ترتيب</b>!</div>'+
        '</div>'+
        '<button class="btn'+(canTax?'':' t')+'" style="font-size:13px;padding:6px 12px;min-height:38px" '+(canTax?'onclick="claimCityTax()"':'disabled')+'>'+(canTax?'استلم العائد 🪙':'استلمتها اليوم ✅')+'</button>'+
      '</div>'+
    '</div>'+
    tabBtns+
    bodyHtml+
    '<button class="btn" style="margin-top:4px" onclick="shareCity()">📲 شارك مدينتك وشخصيتك مع صحابك</button>'+
    bnav('city');
}
function selectRole(id){
  var ro0=ROLES.filter(function(x){return x.id===id})[0];
  if(ro0&&ro0.lock&&!vaultHas(ro0.lock)){sfxBad(true);rmsg('🔒 شخصية «الجنرال الملكي» سرية! لازم تفتح '+ro0.lock+' أكواد هدايا من مستر عبدالرحمن');return}
  S.role=id;
  if(id==='police')PVP_FILTER='rec';
  else PVP_FILTER='all';
  save();submit();
  var r=roleInfo(id);
  ding();
  rmsg('بقيت الآن: '+r.ic+' '+r.n+'! جاهز للمطاردات 🚨');
  cityScr('pvp');
}
function buyBld(id){
  var b=BUILDINGS.filter(function(x){return x.id===id})[0];
  if(!b)return;
  S.city=S.city||{house:1};
  var lv=bldLv(id);
  if(lv>=3){rmsg('المبنى ده وصل لأعلى مستوى بالفعل!');return}
  var cost=bldCost(b,lv);
  if(S.coins<cost){
    sfxBad(true);
    rmsg('عملاتك مش كفاية! محتاج '+cost+' عملة — العب جولات أو مطاردات واجمع ذهب!');
    return;
  }
  S.coins-=cost;
  S.city[id]=lv+1;
  var ptBonus=b.pts[lv];
  addPts(ptBonus);
  save();submit();sfxBuild();
  var nm=(lv+1===3)?b.n3:b.n;
  rmsg('🎉 مبروك! بنيت/طورت «'+nm+'» للمستوى '+(lv+1)+' (+'+ptBonus+' نقطة ترتيب)!');
  cityScr('build');
}
function claimCityTax(){
  if(S.cTax===cDay()){rmsg('استلمت عوائد المدينة النهاردة خلاص!');return}
  var inc=cityDailyInc(),pts=cityDailyPts();
  S.cTax=cDay();
  S.coins+=inc;
  addPts(pts);
  save();submit();sfxCoins();
  rmsg('💰 استلمت عوائد مدينتك: +'+inc+' عملة و+'+pts+' نقطة ترتيب!');
  cityScr();
}
function startRoleMission(){
  cityScr('pvp');
}
function startPvpRevenge(uid,name,role){
  var target={id:uid||'bot_rev',name:name||'خصم متسلل',pts:2200,role:role||'thief',cLv:8,pLv:1};
  launchPvpMatch(target);
}
function startPvpRaid(idx){
  var list=window.CUR_PVP_FILTERED||PVP_LIST||FALLBACK_PLAYERS;
  var target=list[idx]||FALLBACK_PLAYERS[0];
  launchPvpMatch(target);
}
function launchPvpMatch(target){
  clearInterval(G&&G.t);
  var r=roleInfo();
  var trObj=roleInfo(target.role);
  var act=pvpActionMeta(S.role||'police',target.role);
  var qs=pickQs(3);
  if(S.role==='police')sfxSiren();else ding();
  G={roleM:true,rObj:r,target:target,trObj:trObj,act:act,lv:8,tier:1,n:3,T:12,left:12,qs:qs,i:0,ok:0,earned:0,bad:[],done:false};
  showRoleMission();
}
function showRoleMission(){
  app.classList.remove('fade-in');void app.offsetWidth;app.classList.add('fade-in');
  var q=G.qs[G.i],r=G.rObj,tg=G.target,trO=G.trObj,act=G.act;
  G.left=G.T;G.done=false;
  G.ord=shuffle(q[2].map(function(x,k){return k}));G.ci=G.ord.indexOf(q[3]);
  var o=G.ord.map(function(x,k){return'<button class="opt"'+(/[؀-ۿ]/.test(q[2][x])?' style="direction:rtl"':'')+' onclick="pickRoleMission('+k+')">'+q[2][x]+'</button>'}).join('');
  app.innerHTML='<div class="hd" style="background:linear-gradient(135deg,#7A3B3B,#4A1C1C);border-color:#FFD700">'+
      '<h1 style="font-size:19px">'+act.title+'</h1>'+
      '<div>'+r.ic+' '+esc(S.nick||'أنت')+' 🆚 '+trO.ic+' '+esc(tg.name)+' ('+trO.n+')</div>'+
    '</div>'+
    '<div class="row"><span class="sm">الخطوة '+(G.i+1)+' من 3 • الوقت:</span><div class="bar"><i id="bf" style="width:100%"></i></div><div class="tm" id="tm">'+G.T+'</div></div>'+
    '<div class="card"><div class="tag g">'+TT[q[5]]+'</div><div class="en">'+q[0]+'</div>'+(tr?'<div class="ar"><div class="sm">الترجمة</div>'+q[1]+'</div>':'')+'</div>'+
    o+'<div id="fb"></div>';
  clearInterval(G.t);
  G.t=setInterval(function(){
    G.left-=0.1;
    if(G.left<=0){G.left=0;pickRoleMission(-1);return}
    if($('#bf'))$('#bf').style.width=Math.min(100,G.left/G.T*100)+'%';
    if($('#tm'))$('#tm').textContent=Math.ceil(G.left);
  },100);
}
function pickRoleMission(k){
  if(G.done)return;G.done=true;clearInterval(G.t);
  var q=G.qs[G.i],good=k===G.ci,r=G.rObj;
  document.querySelectorAll('.opt').forEach(function(b,j){b.disabled=true;if(j===G.ci)b.classList.add('ok');else if(j===k)b.classList.add('bad')});
  if(good){G.ok++;sfxOk(false);statSolved(false);misDel(q);tsAdd(q,1)}
  else{G.bad.push(q);sfxBad();misAdd(q);tsAdd(q,0)}
  var last=(G.i>=2);
  $('#fb').innerHTML='<div class="card row">'+misterImg(good?'c':'h',44)+'<div class="sp"><b>'+(good?'ضربة موفقة ضد الهدف! '+cheer():'غلطة! الهدف بيحاول يهرب.. ركز!')+'</b><div class="sm">'+q[4]+'</div></div></div>'+
    '<button class="btn t" style="width:100%;margin-top:8px" onclick="'+(last?'endRoleMission()':'G.i++;showRoleMission()')+'">'+(last?'شوف نتيجة المطاردة 🏆':'الخطوة التالية ⬅️')+'</button>';
}
function endRoleMission(){
  app.classList.remove('fade-in');void app.offsetWidth;app.classList.add('fade-in');
  var r=G.rObj,tg=G.target,trO=G.trObj,act=G.act;
  var win=(G.ok>=2),firstToday=(S.cAct!==cDay());
  var mult=act.bonus||1;
  var cReward=0,pReward=0,extraMsg='',storyTxt='';
  if(win){
    var baseC=firstToday?(G.ok===3?90:60):(G.ok*15);
    var baseP=firstToday?70:25;
    cReward=Math.round(baseC*mult);
    pReward=Math.round(baseP*mult);
    S.cAct=cDay();
    S.raidsOk=(S.raidsOk||0)+1;
    S.coins+=cReward;addPts(pReward);
    if(S.role==='police'&&tg.role==='thief'){
      storyTxt='🚨 نجحت في مطاردة اللص <b>«'+esc(tg.name)+'»</b> والقبض عليه متلبساً واسترداد الذهب المسروق لخزينة المدينة!';
    }else if(S.role==='thief'){
      storyTxt='🦹‍♂️ تسللت بنجاح إلى مدينة <b>«'+esc(tg.name)+'» ('+trO.n+')</b> وفتحت الخزنة الذهبية قبل انطلاق صفارات الإنذار!';
      if(G.ok===3){S.coins+=30;cReward+=30;extraMsg='<br>💎 بونص فتح الخزنة السرية بالعلامة الكاملة (3/3): <b>+30 عملة إضافية</b>!'}
    }else if(S.role==='doctor'||S.role==='nurse'){
      storyTxt='🚑 وصلت قافلتك الطبية لمدينة <b>«'+esc(tg.name)+'»</b> وتم إسعاف الأبطال بنجاح!';
      if(S.dhp<3&&!hpLocked()){S.dhp++;extraMsg='<br>❤️ مكافأة الفريق الطبي: <b>+1 قلب يومي مجاني</b>!'}
    }else{
      storyTxt='🏗️ أنجزت المهمة التفاعلية مع مدينة <b>«'+esc(tg.name)+'» ('+trO.n+')</b> بنجاح باهر!';
    }
    if(window.FB&&FB.raidAdd&&tg.id&&tg.id.indexOf('bot_')!==0){
      FB.raidAdd(tg.id,{by:S.nick||'بطل',byUid:S.uid,rRole:pubRole(),win:true,ok:G.ok}).catch(function(){});
    }
    save();submit();sfxWin();
  }else{
    storyTxt=S.role==='police'
      ? 'تمكّن <b>«'+esc(tg.name)+'»</b> من الهرب هذه المرة! راجع الأسئلة وطوّر قسم الشرطة في مدينتك ثم طارده من جديد.'
      : 'انطلقت صفارات الإنذار في مدينة <b>«'+esc(tg.name)+'»</b> واضطررت للانسحاب! لازم تجاوب سؤالين صح على الأقل.';
    if(window.FB&&FB.raidAdd&&tg.id&&tg.id.indexOf('bot_')!==0){
      FB.raidAdd(tg.id,{by:S.nick||'بطل',byUid:S.uid,rRole:pubRole(),win:false,ok:G.ok}).catch(function(){});
    }
  }
  app.innerHTML='<div class="hd" style="background:linear-gradient(135deg,'+(win?'#2F6B4A,#1B432C':'#7A3B3B,#4A1C1C')+')"><h1>'+(win?'نجحت العملية التفاعلية! 🎉':'فشلت العملية هذه المرة!')+'</h1><div>'+r.ic+' '+esc(S.nick||'أنت')+' 🆚 '+trO.ic+' '+esc(tg.name)+'</div></div>'+
    '<div class="card" style="text-align:center;line-height:1.8">'+
      '<div style="font-size:38px">'+r.ic+' ⚡ '+trO.ic+'</div>'+
      '<div style="font-weight:900;font-size:15px;margin-top:4px">'+storyTxt+'</div>'+
      '<div style="font-weight:900;font-size:17px;margin-top:6px">النتيجة: '+G.ok+' من 3 أسئلة صحيحة</div>'+
      (win?'<div style="color:#2F6B4A;font-weight:900;font-size:16px;margin-top:6px">الغنائم: +'+cReward+' عملة ذهبية 🪙 و+'+pReward+' نقطة ترتيب 🏆!'+extraMsg+'</div>':'')+
    '</div>'+
    '<button class="btn" style="font-size:18px" onclick="cityScr(\'pvp\')">🚨 العودة لرادار اللاعبين والمطاردات</button>'+
    '<button class="btn t" onclick="cityScr(\'build\')">🏗️ العودة لتعمير مدينتي</button>'+
    '<button class="btn t" onclick="home()">🏠 الرئيسية</button>';
}
function shareCity(){
  var r=roleInfo(),lv=cityTotalLv();
  var t='أنا بلعب بشخصية ('+r.ic+' '+r.n+') وبنيت مدينتي لمستوى ('+lv+'/18 - '+cityRankName()+') في لعبة تحدّي الأصحاب مع مستر عبدالرحمن! 🏙️🔥 ادخل اختار شخصيتك وابنِ مدينتك: '+location.href.split('?')[0];
  window.open('https://wa.me/?text='+encodeURIComponent(t),'_blank');
}
var MP={
  a15:{t:'جاوب 15 سؤال صح',k:'a',n:15,r:60},a30:{t:'جاوب 30 سؤال صح',k:'a',n:30,r:90},
  r3:{t:'خلّص 3 جولات',k:'r',n:3,r:40},w1:{t:'اهزم وحش',k:'w',n:1,r:40},w2:{t:'اهزم وحشين',k:'w',n:2,r:70},
  c1:{t:'اعمل كومبو (3 صح ورا بعض)',k:'k',n:1,r:40},rv3:{t:'صحّح 3 أسئلة من أخطائك',k:'rv',n:3,r:60},ls5:{t:'جاوب 5 أسئلة استماع صح',k:'ls',n:5,r:60}
},STMSG='',LBD=null,LLB=0,SKM={3:50,7:150,14:300,30:600};
function genList(){
  var d=cDay(),l=[['r3','a15','w1'][d%3],['c1','w2','a30'][(d+1)%3]],sk=[];
  if(S.mis&&S.mis.length>=3)sk.push('rv3');
  if(HASV&&!S.mute)sk.push('ls5');
  sk.push('a30','a15');
  var third=sk[d%Math.min(sk.length,2)];
  if(l.indexOf(third)>=0)third=sk.filter(function(x){return l.indexOf(x)<0})[0]||'w1';
  l.push(third);return l;
}
function dm(){var d=cDay();if(!S.dm||S.dm.d!==d||!S.dm.c)S.dm={d:d,list:genList(),c:{a:0,r:0,w:0,k:0,rv:0,ls:0},done:[],all:0};return S.dm}
function mTick(k,n){var D=dm();D.c[k]=(D.c[k]||0)+(n||1)}
function mCheck(){
  var D=dm(),msg=[];
  D.list.forEach(function(id){var m=MP[id];if(m&&D.done.indexOf(id)<0&&(D.c[m.k]||0)>=m.n){D.done.push(id);S.coins+=m.r;msg.push('أنجزت مهمة: '+m.t+' (+'+m.r+' عملة)')}});
  if(D.list.length&&D.done.length===D.list.length&&!D.all){D.all=1;S.coins+=100;msg.push('خلّصت كل مهام اليوم! +100 عملة')}
  var bm=bdgCheck();if(bm)msg.push(bm);
  if(msg.length)save();return msg.join(' • ');
}
function skAlive(){var k=S.sk;if(!k)return 0;var d=cDay();return(k.last===d||k.last===d-1)?k.n:0}
function streakTouch(){
  var d=cDay(),k=S.sk||(S.sk={n:0,last:0,m:[]});if(k.last===d)return;
  if(k.last===d-1)k.n++;else{k.n=1;k.m=[]}
  k.last=d;STMSG='';
  if(SKM[k.n]&&k.m.indexOf(k.n)<0){k.m.push(k.n);S.coins+=SKM[k.n];STMSG='سلسلة '+k.n+' يوم! +'+SKM[k.n]+' عملة'}
  save();
}
function flame(z){return'<svg width="'+z+'" height="'+z+'" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2c1 4 5 6 5 11a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 1-3 0-6 1-10z" fill="#D9742B" stroke="#6B4A3A" stroke-width="1.2"/></svg>'}
function missionCard(){
  var D=dm(),n=skAlive(),nxt=0;[3,7,14,30].forEach(function(x){if(!nxt&&x>n)nxt=x});
  var rows=D.list.map(function(id){
    var m=MP[id],v=Math.min(D.c[m.k]||0,m.n),ok=D.done.indexOf(id)>=0;
    return'<div style="margin-top:8px"><div class="row"><span class="sp" style="font-weight:700;font-size:14px">'+m.t+'</span><span class="sm">'+(ok?'تمت':v+'/'+m.n)+' • +'+m.r+' عملة</span></div><div class="bar" style="margin-top:3px"><i style="width:'+(v/m.n*100)+'%;background:'+(ok?'#2F6B4A':'#C9973F')+'"></i></div></div>';
  }).join('');
  return'<div class="card"><div class="tag">مهام النهاردة</div>'+rows+
  '<div class="row" style="margin-top:10px">'+flame(26)+'<div class="sp" style="font-size:14px;line-height:1.6"><b>سلسلة اللعب: '+n+' يوم</b><br><span class="sm">'+(nxt?'باقي '+(nxt-n)+' يوم لمكافأة '+SKM[nxt]+' عملة':'وصلت لأعلى مكافأة!')+(n===0?' • العب النهاردة وابدأ سلسلتك':'')+'</span></div></div>'+
  (D.done.length===D.list.length?'<div class="sm" style="text-align:center;margin-top:6px">خلّصت كل مهام النهاردة!</div>':'<div class="sm" style="text-align:center;margin-top:6px">خلّص المهام التلاتة وخد 100 عملة زيادة</div>')+'</div>';
}
function nickErr(v){
  if(v.length<2)return'اكتب اسم من حرفين على الأقل';
  if(/\d{6,}/.test(v)||/@|http|www\./i.test(v))return'ماتكتبش رقم تليفون أو رابط';
  return'';
}
function nickReq(){
  app.innerHTML='<div class="hd"><h1>اكتب اسمك</h1><div>هيظهر في الترتيب قدام كل اللاعبين</div></div><div class="card"><input id="nk" class="inp" maxlength="14" placeholder="مثلًا: نمر الإعدادي"><div class="sm" style="margin-top:8px;line-height:1.7">اكتب اسمك الأول أو لقب. ماتكتبش اسمك كامل ولا رقم تليفونك.</div></div><div id="rmsg" class="sm" style="text-align:center;font-weight:900;color:#8B2E2E"></div><div class="sp"></div><button class="btn" style="font-size:20px" onclick="saveNickReq()">تمام</button>';
}
function saveNickReq(){
  var v=$('#nk').value.trim().replace(/\s+/g,' ').slice(0,14),e=nickErr(v);
  if(e){rmsg(e);return}
  S.nick=v;if(!S.t0){S.t0=Date.now();S.fresh=1}S.regW=wkId(wkKey());save();submit();home();
}
function ensureReg(){if(!window.FB||!S.nick||!S.stage)return;var k=wkId(wkKey());if(S.regW===k)return;S.regW=k;save();submitP()}
function claimPrev(){
  if(!window.FB||!S.uid)return;var k=wkKey()-1;if(S.claim===k)return;
  FB.top(wkId(k),3).then(function(r){
    if(S.claim===k)return;
    var i=r.map(function(x){return x.id}).indexOf(S.uid);
    S.claim=k;
    if(i>=0&&r[i].pts>0){S.coins+=PR[i];if(i===0)S.crowns=(S.crowns||0)+1;S.cert={wk:k,rk:i+1,pts:r[i].pts,name:r[i].name||S.nick,st:S.stage,gr:S.grade};S.cm='مبروك! طلعت المركز '+['الأول 🥇','الثاني 🥈','الثالث 🥉'][i]+' الأسبوع اللي فات وكسبت '+PR[i]+' عملة وشهادة تقدير من مستر عبدالرحمن!';save();home()}else save();
  }).catch(function(){});
}
function refreshLb(f){
  if(!window.FB||!$('#lbh'))return;
  if(!f&&LBD&&Date.now()-LLB<120000)return;LLB=Date.now();
  FB.top(wkId(wkKey()),100).then(function(r){LBD=r;fillLb()}).catch(function(){});
}
function fillLb(){
  var e=$('#lbh');if(!e)return;
  if(!window.FB){e.style.display='none';return}
  var head='<div class="tag">ترتيب الأسبوع ('+stgLbl()+')</div><div class="sm" style="text-align:center;margin-top:6px">'+leftTxt()+'</div>';
  e.style.display='';
  if(!LBD){e.innerHTML=head+'<div class="sm" style="text-align:center;margin-top:8px">بنحمّل الترتيب...</div>';return}
  var pt=wkPts(),list=LBD.map(function(x){return{id:x.id,name:x.name,pts:x.pts||0}}),mi=-1,i;
  for(i=0;i<list.length;i++)if(list[i].id===S.uid)mi=i;
  if(mi>=0){list[mi].pts=Math.max(list[mi].pts,pt);list[mi].name=S.nick||list[mi].name}else if(S.nick)list.push({id:S.uid,name:S.nick,pts:pt});
  list.sort(function(a,b){return b.pts-a.pts});
  var rk=[];for(i=0;i<list.length;i++){rk.push(i>0&&list[i].pts===list[i-1].pts?rk[i-1]:i+1);if(list[i].id===S.uid)mi=i}
  var more=LBD.length>=100;
  var sum=mi>=0?'<div class="row" style="margin:8px 0"><b>ترتيبك #'+rk[mi]+' من '+list.length+(more?'+':'')+'</b><span class="sp"></span><b>'+list[mi].pts+' نقطة</b></div>':'';
  var rows=list.map(function(x,j){return'<div class="row'+(x.id===S.uid?' me':(rk[j]===1&&x.pts>0?' gold':''))+'" style="padding:2px 6px"><b style="min-width:30px">'+rk[j]+'</b><span class="sp">'+esc(x.name)+'</span><b>'+x.pts+'</b></div>'}).join('');
  var top3Btn=(mi>=0&&rk[mi]>=1&&rk[mi]<=3&&list[mi].pts>0)?'<button class="btn" style="width:100%;margin-top:8px;font-size:14px;min-height:38px" onclick="certScr({rk:'+rk[mi]+',pts:'+list[mi].pts+',wk:wkKey(),name:S.nick,live:1})">🎓 استلم شهادة المركز '+['الأول 🥇','الثاني 🥈','الثالث 🥉'][rk[mi]-1]+' الآن!</button>':'';
  e.innerHTML=head+sum+'<div id="lbs" style="max-height:340px;overflow:auto;display:flex;flex-direction:column;gap:4px;padding:2px">'+rows+'</div>'+top3Btn+'<button class="btn t" style="width:100%;margin-top:8px;font-size:14px;min-height:38px" onclick="board()">تفاصيل الترتيب (دوريات وصفوف)</button>';
  var box=$('#lbs'),me=box&&box.querySelector('.me');if(me)box.scrollTop=Math.max(0,me.offsetTop-110);
}
var TIPS=['مع he وshe وit بنزوّد s للفعل: She plays.','قبل الكلمة اللي بتبدأ بحرف متحرك (a e i o u) بنقول an: an apple.','بعد can بنكتب الفعل من غير s ومن غير to: He can swim.','yesterday معناها الماضي: I went وI ate وI saw.','many مع الحاجات اللي بتتعد (apples)، وmuch مع اللي ما بتتعدش (water).','في النفي مع he وshe وit بنقول doesn\'t وبعدها الفعل من غير s.','for مع المدة (for 3 years)، وsince مع بداية الوقت (since 2020).','المقارنة: كلمة قصيرة + er (taller)، وكلمة طويلة: more + الكلمة (more interesting).','الأفضل: the + est (the tallest).','in مع الشهور والسنين، on مع الأيام، at مع الساعة.','there is مع المفرد، وthere are مع الجمع.','بعد want بنستخدم to + فعل: I want to play.','بعد enjoy بنضيف ing: I enjoy reading.','will للمستقبل: I will study tomorrow.','was وwere للماضي: I was وthey were.','any في النفي والأسئلة، وsome في الإيجاب والعرض.','has مع he وshe وit، وhave مع الباقي.','اللي بيحصل دلوقتي: am أو is أو are + ing.','الجمع الشاذ: man ← men، child ← children، tooth ← teeth.','مع I بنقول am، ومع you وwe وthey بنقول are.','say وtell: tell لازم بعدها شخص: tell me.','نطق th: حط لسانك بين سنانك: think وthree.','ابدأ الجملة بحرف كبير وخلّصها بنقطة.','لو مش متأكد من إملاء كلمة، اقراها بصوت عالي بالحروف.','راجع 5 كلمات كل يوم أحسن من 50 كلمة مرة واحدة.','الغلط بيعلّمك: ارجع للأسئلة اللي غلطت فيها في جولة التصحيح.','لما تسمع كلمة جديدة، اكتبها في جملة من عندك.','before معناها قبل، وafter معناها بعد.','how many للعدد، وhow much للسعر والكمية.'],
CHEERS=['شطور!','برافو عليك!','ممتاز!','كمّل كده!','إجابة جامدة!','عاش!'],MQ=[];
function misterSvg(z){return'<svg width="'+z+'" height="'+z+'" viewBox="0 0 64 64" aria-hidden="true" style="flex:none"><circle cx="32" cy="34" r="20" fill="#F2C9A0" stroke="#4A2F22" stroke-width="2"/><path d="M12 30c0-14 10-20 20-20s20 6 20 20c-4-8-10-11-20-11s-16 3-20 11z" fill="#3B2A22"/><rect x="17" y="30" width="13" height="9" rx="3" fill="none" stroke="#4A2F22" stroke-width="2"/><rect x="34" y="30" width="13" height="9" rx="3" fill="none" stroke="#4A2F22" stroke-width="2"/><path d="M30 34h4" stroke="#4A2F22" stroke-width="2"/><circle cx="23.5" cy="34.5" r="1.8" fill="#4A2F22"/><circle cx="40.5" cy="34.5" r="1.8" fill="#4A2F22"/><path d="M25 45q7 6 14 0" fill="none" stroke="#4A2F22" stroke-width="2.2" stroke-linecap="round"/><path d="M14 62c2-9 9-12 18-12s16 3 18 12z" fill="#2F5F5A" stroke="#4A2F22" stroke-width="2"/></svg>'}
function mFall(el){var s=el.getAttribute('data-s');if(s){el.setAttribute('data-s','');el.src=s}else{var w=el.width||48;el.outerHTML=misterSvg(w)}}
function misterImg(kind,z){var src=kind==='c'?'mister-cheer.png':(kind==='h'?'mister-hint.png':'mister.png');return'<img src="'+src+'" data-s="'+(kind==='a'?'':'mister.png')+'" width="'+z+'" height="'+z+'" alt="مستر" style="border-radius:12px;object-fit:contain;flex:none" onerror="mFall(this)">'}
function cheer(){return CHEERS[Math.floor(Math.random()*CHEERS.length)]}
function askNew(){return(S.aq||[]).some(function(x){return x.nw})}
function misterCard(){
  return'<div class="card"><div class="tag g">نصيحة مستر عبدالرحمن النهاردة</div><div class="row" style="margin-top:8px;align-items:flex-start">'+misterImg('a',58)+'<div class="sp" style="font-size:14px;line-height:1.7;font-weight:700">'+TIPS[cDay()%TIPS.length]+'</div></div><button class="btn t" style="width:100%;margin-top:8px;font-size:14px;min-height:38px" onclick="askScr()">عندك سؤال؟ اسأل مستر عبدالرحمن</button></div>';
}
function qErr(v){
  if(v.length<3)return'اكتب سؤالك (3 حروف على الأقل)';
  if(/\d{6,}/.test(v)||/@|http|www\./i.test(v))return'ماتكتبش رقم تليفون أو رابط في السؤال';
  return'';
}
function askScr(){app.classList.remove('fade-in');void app.offsetWidth;app.classList.add('fade-in');
  var list=S.aq||[],today=cDay(),left=3-((S.ad&&S.ad.d===today)?S.ad.n:0);
  var rows=list.slice(0,10).map(function(x){return'<div class="card" style="display:flex;flex-direction:column;gap:6px"><div style="font-weight:700;font-size:14px">'+esc(x.q)+'</div>'+(x.a?'<div class="card" style="background:#E3B03F;font-size:14px;line-height:1.7"><b>رد مستر عبدالرحمن:</b> '+esc(x.a)+'</div>':'<div class="sm">مستني رد مستر عبدالرحمن...</div>')+'</div>'}).join('');
  list.forEach(function(x){x.nw=false});save();
  app.innerHTML='<div class="hd"><h1>اسأل مستر عبدالرحمن</h1><div>اكتب سؤالك عن أي كلمة أو قاعدة</div></div>'+
  '<div class="card row" style="align-items:flex-start">'+misterImg('a',64)+'<div class="sp" style="font-size:14px;line-height:1.8;font-weight:700">أنا مستر عبدالرحمن! اسألني عن أي كلمة أو قاعدة. هقرا سؤالك وأرد عليك هنا في اللعبة.</div></div>'+
  (window.FB?'<div class="card"><textarea id="aq" class="inp" maxlength="240" rows="3" placeholder="مثلًا: إيه الفرق بين much وmany؟" style="resize:none"></textarea><div class="sm" style="margin-top:6px">باقي لك '+Math.max(0,left)+' سؤال النهاردة • ماتكتبش رقم تليفون أو اسمك كامل</div><button class="btn" style="width:100%;margin-top:8px" onclick="askSend()">ابعت السؤال</button></div>':'<div class="card">الميزة دي لسه متفعّلتش.</div>')+
  '<div id="rmsg" class="sm" style="text-align:center;font-weight:900"></div>'+(rows?'<div class="tag">أسئلتي</div>'+rows:'')+'<div class="sp"></div><button class="btn t" onclick="home()">الرئيسية</button>';
}
function askSend(){
  var v=$('#aq').value.trim().replace(/\s+/g,' '),e=qErr(v),d=cDay();
  if(e){rmsg(e);return}
  if(S.ad&&S.ad.d===d&&S.ad.n>=3){rmsg('خلّصت أسئلة النهاردة (3). كمّل بكرة');return}
  if(!S.nick||!S.stage){rmsg('لازم تكتب اسمك الأول');return}
  rmsg('بنبعت...');
  FB.askAdd({u:S.uid,n:S.nick,s:S.stage,g:S.grade||0,q:v}).then(function(id){
    S.aq=S.aq||[];S.aq.unshift({id:id,q:v,a:'',nw:false});if(S.aq.length>20)S.aq.length=20;
    S.ad={d:d,n:((S.ad&&S.ad.d===d)?S.ad.n:0)+1};save();askScr();rmsg('اتبعت! هرد عليك هنا');
  }).catch(function(){rmsg('مقدرناش نبعت السؤال، جرّب تاني')});
}
var ASKLAST=0;
function askSync(f){
  if(!window.FB||!FB.askGet||!S.aq)return;
  if(!f&&Date.now()-ASKLAST<180000)return;ASKLAST=Date.now();
  var pend=S.aq.filter(function(x){return!x.a}).slice(0,6);
  pend.forEach(function(x){FB.askGet(x.id).then(function(d){if(d&&d.a){x.a=String(d.a).slice(0,600);x.nw=true;save();if($('#lbh'))home()}}).catch(function(){})});
}
var EVA=Math.floor(Date.UTC(2026,9,29)/864e5),EVB=Math.floor(Date.UTC(2026,10,6)/864e5);
function evtOn(){var d=cDay();return d>=EVA&&d<=EVB}
var NW=['','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve'],MW={5:'five',10:'ten',20:'twenty',25:'twenty-five'};
function timeEn(h,m){
  var h2=h%12+1;
  if(m===0)return"It's "+NW[h]+" o'clock";
  if(m===30)return"It's half past "+NW[h];
  if(m===15)return"It's quarter past "+NW[h];
  if(m===45)return"It's quarter to "+NW[h2];
  if(m<30)return"It's "+MW[m]+" past "+NW[h];
  return"It's "+MW[60-m]+" to "+NW[h2];
}
function timeAr(h,m){
  var h2=h%12+1;
  if(m===0)return'الساعة '+h;
  if(m===30)return'الساعة '+h+' ونص';
  if(m===15)return'الساعة '+h+' وربع';
  if(m===45)return'الساعة '+h2+' إلا ربع';
  if(m<30)return'الساعة '+h+' و'+m+' دقيقة';
  return'الساعة '+h2+' إلا '+(60-m)+' دقيقة';
}
function clockSvg(t,z){
  z=z||150;var h=t[0],m=t[1],ha=(h%12)*30+m*0.5,ma=m*6,i,a,s='';
  for(i=0;i<12;i++){a=i*30*Math.PI/180;s+='<line x1="'+(75+62*Math.sin(a)).toFixed(1)+'" y1="'+(75-62*Math.cos(a)).toFixed(1)+'" x2="'+(75+67*Math.sin(a)).toFixed(1)+'" y2="'+(75-67*Math.cos(a)).toFixed(1)+'" stroke="#4A2F22" stroke-width="2"/>'}
  for(i=1;i<=12;i++){a=i*30*Math.PI/180;s+='<text x="'+(75+50*Math.sin(a)).toFixed(1)+'" y="'+(80-50*Math.cos(a)).toFixed(1)+'" text-anchor="middle" font-size="14" font-weight="700" font-family="Cairo,sans-serif" fill="#4A2F22">'+i+'</text>'}
  function hand(deg,len,w,c){var r=deg*Math.PI/180;return'<line x1="75" y1="75" x2="'+(75+len*Math.sin(r)).toFixed(1)+'" y2="'+(75-len*Math.cos(r)).toFixed(1)+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round"/>'}
  return'<div style="text-align:center"><svg width="'+z+'" height="'+z+'" viewBox="0 0 150 150" role="img" aria-label="ساعة"><circle cx="75" cy="75" r="71" fill="#FFF6DD" stroke="#6B4A3A" stroke-width="4"/>'+s+hand(ha,34,5,'#6B4A3A')+hand(ma,52,3.5,'#2F5F5A')+'<circle cx="75" cy="75" r="4.5" fill="#C9973F" stroke="#4A2F22" stroke-width="1.5"/></svg></div>';
}
function mkClock(){
  var P=S.stage==='p',mins=P?[0,30]:[0,5,10,15,20,25,30,35,40,45,50,55],R=function(a){return a[Math.floor(Math.random()*a.length)]},h=1+Math.floor(Math.random()*12),m=R(mins),c=timeEn(h,m),o=[c],tries=0;
  while(o.length<4&&tries++<80){var hh=Math.random()<0.5?h:1+Math.floor(Math.random()*12),mm=Math.random()<0.5?R(mins):m;if(Math.random()<0.25){hh=h%12+1;mm=m}var t=timeEn(hh,mm);if(o.indexOf(t)<0)o.push(t)}
  o=shuffle(o);
  var q=['What time is it?','الساعة كام دلوقتي؟',o,o.indexOf(c),c+' = '+timeAr(h,m),'ck',S.stage];q[9]=[h,m];return q;
}
function evTick(){
  if(!evtOn())return'';
  var E=S.ev||(S.ev={ck:0,b:0});E.ck++;save();
  if(E.ck>=10&&!E.b){E.b=1;S.coins+=150;S.bdg=S.bdg||[];if(S.bdg.indexOf('clock26')<0)S.bdg.push('clock26');save();return'خدت شارة أسبوع الساعة! +150 عملة'}
  return'';
}
function eventCard(){
  if(!evtOn())return'';
  var E=S.ev||{ck:0,b:0},v=Math.min(E.ck,10);
  return'<div class="card" style="background:linear-gradient(#EAF3FA,#FFE8B5)"><div class="tag">أسبوع الساعة (لحد '+dTxt(EVB)+')</div><div class="row" style="margin-top:8px;align-items:flex-start">'+clockSvg([10,10],64)+'<div class="sp" style="font-size:14px;line-height:1.7">الساعة اتغيّرت للتوقيت الشتوي! فيه أسئلة ساعة في كل جولة.<br><b>جاوب 10 أسئلة ساعة صح وخد شارة + 150 عملة</b></div></div><div class="bar" style="margin-top:8px"><i style="width:'+(v*10)+'%;background:'+(E.b?'#2F6B4A':'#C9973F')+'"></i></div><div class="sm" style="text-align:center;margin-top:4px">'+(E.b?'خدت الشارة! ':v+'/10 • ')+'وفي المتجر (الخلفيات) خلفية شتوية مجانية</div></div>';
}
var ST=null;
function num(n){return Number(n).toLocaleString('en')}
function statsHtml(r){
  function cell(l,n){return'<div style="text-align:center"><div class="big" style="font-size:26px">'+num(n)+'</div><div class="sm">'+l+'</div></div>'}
  return'<div class="tag g">اللعبة دلوقتي</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:8px">'+cell('<span class="dot"></span>أونلاين دلوقتي',r.online)+cell('لعبوا النهاردة',r.today)+cell('إجمالي اللاعبين',r.total)+(r.visits!=null?cell('مرات الدخول',r.visits):'')+'</div>';
}
function fillStats(){var e=$('#st');if(!e||!ST)return;e.style.display='';e.innerHTML=statsHtml(ST)}
var MK=null,LASTR=0;
function fillMk(){var e=$('#mk');if(!e||!MK||wkPts()<=0)return;var i=lgIdx(wkPts());e.style.display='';e.innerHTML='<div class="row">'+lgIcon(i,36)+'<div class="sp"><div style="font-weight:900">ترتيبك: #'+MK.rank+' من '+MK.total+'</div><div class="sm">دوري '+LG[i].n+' • '+wkPts()+' نقطة</div></div><button class="btn t" style="font-size:13px;padding:4px 12px;min-height:34px" onclick="board()">الترتيب</button></div>'}
function refreshStats(f){
  if(!window.FB||!$('#st'))return;
  if(!f&&Date.now()-LASTR<20000)return;LASTR=Date.now();if(S.rm)roomSync();
  var p=cairo();
  FB.stats(Date.now()-((p.hour*60+p.minute)*60+p.second)*1000).then(function(r){ST=r;fillStats()}).catch(function(){});
  
}
window.onFB=function(){
  var first=!S.reg;FB.ping(S.uid,first).catch(function(){});if(first){S.reg=1;save()}
  setInterval(function(){if(document.visibilityState==='visible')FB.beat(S.uid).catch(function(){})},60000);
  setInterval(function(){refreshStats(true);refreshLb();ensureReg();claimPrev();askSync()},60000);refreshStats(true);ensureReg();claimPrev();refreshLb(true);
};
/* ==========================================================================
   v6 PLATFORM LAYER — sidebar dashboard, themes, parent portal, keyboard,
   offline queue, PWA install, confetti & ripple. Everything below is additive:
   it wraps the original functions (save / submit / applyTheme / bnav / sfx*)
   without changing their logic.
   ========================================================================== */
var NAV_ACT='',SIDE_H='',SIDE_T=0,SIDE_MQ=(window.matchMedia?window.matchMedia('(min-width:768px)'):{matches:false});
var _bnav0=bnav;
bnav=function(active){NAV_ACT=active;return _bnav0(active)};
function sideNavHtml(){
  var hasCert=!!(S.cert||mapDone()),canTax=(S.cTax!==cDay())&&(cityDailyInc()>0);
  var tabs=[
    ['home','🏠','الرئيسية','home()',0],
    ['les','🎥','ركن الشرح وكلمات المستر','lessonHubScr()',0],
    ['city','🏙️','جمهوريتي ومدينتي','cityScr()',canTax],
    ['rep','📊','مستوايا وتقريري','reportScr()',hasCert],
    ['lb','🏆','لوحة الشرف والترتيب','board()',0],
    ['shop','🛒','المتجر','store()',0],
    ['acc','⚙️','حسابي والإعدادات','accountScr()',0]
  ];
  return '<nav class="snav" aria-label="القائمة الجانبية">'+tabs.map(function(t){
    return '<button class="'+(NAV_ACT===t[0]?'act':'')+'" onclick="'+t[3]+'">'+(t[4]?'<span class="bdot"></span>':'')+'<span class="ni">'+t[1]+'</span><span>'+t[2]+'</span></button>';
  }).join('')+'</nav>';
}
function renderSide(){
  var el=document.getElementById('side');if(!el||!SIDE_MQ.matches)return;
  var h='';
  try{
    if(S.stage&&S.grade&&S.nick){
      h=profCardHtml()+statStripHtml()+
        '<div class="side-lock">⏳ أنهِ الجولة الحالية أولاً ثم تنقّل بين الأقسام</div>'+
        sideNavHtml()+homePetCard()+
        '<button class="btn parent-btn" style="font-size:14px;min-height:42px" onclick="parentScr()">👨‍👩‍👧 بوابة ولي الأمر</button>'+
        '<div class="side-hint">⌨️ اختصارات اللعب: <b>1–4</b> أو <b>A–D</b> للاختيار • <b>Enter / Space</b> للتالي • <b>S</b> للنطق</div>';
    }else{
      h='<div class="prof-card" style="text-align:center"><div style="font-family:Lemonada,sans-serif;font-size:17px;font-weight:700;color:#FFD700">منصة تحدّي الأصحاب</div><div style="font-size:12px;font-weight:700;margin-top:6px;line-height:1.8">مستر عبدالرحمن حسنين<br>Grammora &amp; EngliFocus</div></div>'+
        '<div class="card" style="font-size:13px;font-weight:700;line-height:1.8;text-align:center">اختر مرحلتك وصفّك واسمك لتبدأ المغامرة 🚀</div>';
    }
  }catch(e){h=''}
  if(h!==SIDE_H){SIDE_H=h;el.innerHTML=h}
}
function schedSide(){clearTimeout(SIDE_T);SIDE_T=setTimeout(renderSide,60)}
function syncMode(){
  var hasNav=!!app.querySelector('.bnav'),b=document.body;
  if(!hasNav)NAV_ACT='';
  var proj=!!app.querySelector('.cls-qbox');
  var play=!hasNav&&!proj&&!!app.querySelector('.opt,#sbSlot,#spkCtrl');
  b.classList.toggle('scr-focus',!hasNav);
  b.classList.toggle('scr-play',play);
  b.classList.toggle('scr-proj',proj);
  schedSide();
}
try{new MutationObserver(syncMode).observe(app,{childList:true})}catch(e){}
try{if(SIDE_MQ.addEventListener)SIDE_MQ.addEventListener('change',function(){SIDE_H='';renderSide()});else if(SIDE_MQ.addListener)SIDE_MQ.addListener(function(){SIDE_H='';renderSide()})}catch(e){}
var _save0=save;
save=function(){_save0();schedSide()};

/* ---------- Dynamic visual theme engine (S.uiTheme, saved in qd_v2) ---------- */
var UI_THEMES=[['classic','📜','الكلاسيكي الدافئ','#2F5F5A'],['modern','🚀','العصري المضيء','#4F46E5'],['galaxy','🌌','الفضاء الليلي','#0F172A']];
function uiThemeInfo(id){return UI_THEMES.filter(function(t){return t[0]===id})[0]||UI_THEMES[0]}
var _applyTheme0=applyTheme;
applyTheme=function(){
  _applyTheme0();
  if(!S.uiTheme||!UI_THEMES.some(function(t){return t[0]===S.uiTheme})){var m=null;try{m=localStorage.getItem('qd_ui')}catch(e){}S.uiTheme=(m&&UI_THEMES.some(function(t){return t[0]===m}))?m:'classic'}
  var b=document.body,t=S.uiTheme;
  UI_THEMES.forEach(function(x){b.classList.remove('th-'+x[0])});
  b.classList.add('th-'+t);
  if(t==='galaxy')b.classList.add('dark');
  if(t==='modern')b.classList.remove('dark');
  if(t!=='classic')document.documentElement.style.setProperty('--paper','');
  var info=uiThemeInfo(t),mc=document.getElementById('metaTheme'),lb=document.getElementById('thLbl');
  if(mc)mc.setAttribute('content',info[3]);
  if(lb)lb.textContent='المظهر: '+info[2];
  var tb=document.getElementById('thBtn');if(tb)tb.title='المظهر الحالي: '+info[1]+' '+info[2]+' — اضغط للتبديل';
};
function setUiTheme(t,quiet){
  S.uiTheme=uiThemeInfo(t)[0];
  try{localStorage.setItem('qd_ui',S.uiTheme)}catch(e){}
  save();applyTheme();
  var i=uiThemeInfo(S.uiTheme);
  if(!quiet){try{tone(660,0,0.08,'triangle',0.12);tone(990,0.07,0.12,'triangle',0.12)}catch(e){}showToast('🎨 تم تفعيل الثيم '+i[2]+' '+i[1])}
}
function cycleUiTheme(){
  var ids=UI_THEMES.map(function(t){return t[0]}),i=ids.indexOf(S.uiTheme||'classic');
  setUiTheme(ids[(i+1)%ids.length]);
  if(document.getElementById('uiThemeRow'))accountScr();
}
function uiThemeCard(){
  return '<div class="card" id="uiThemeRow"><div style="font-weight:900">🎨 مظهر المنصة</div><div class="sm">اختر الشكل اللي يريّحك — بيتحفظ على جهازك</div>'+
    '<div class="row" style="margin-top:8px;gap:6px;flex-wrap:wrap">'+UI_THEMES.map(function(t){
      var on=(S.uiTheme===t[0]);
      return '<button class="pwb" style="flex:1 1 30%;'+(on?'background:var(--teal);color:#FFE9B8;border-color:var(--gold)':'')+'" onclick="setUiTheme(\''+t[0]+'\');accountScr()">'+t[1]+' '+t[2]+(on?' ✅':'')+'</button>';
    }).join('')+'</div></div>';
}

/* ---------- Parent corner: formal, printable, shareable summary ---------- */
function parentCenterRank(){
  var nk=(S.nick||'').trim(),codes=S.clsCodes||[],res=null;
  (S.cgrps||[]).forEach(function(g){
    if(res||!g||!g.code||codes.indexOf(String(g.code).toUpperCase())<0)return;
    var l=(g.students||[]).slice().sort(function(a,b){return (b.pts||0)-(a.pts||0)});
    for(var i=0;i<l.length;i++){if(clsIsMe(g,l[i].name)){res={g:g.name,rk:i+1,tot:l.length,pts:l[i].pts||0,ok:l[i].ok||0,ans:l[i].ans||0,date:g.lastDate||''};break}}
  });
  return res;
}
function parentLevel(a){
  if(a.all<5)return {t:'في بداية الرحلة',c:'#64748B',n:'عدد الإجابات المسجلة ما زال قليلاً ('+a.all+')؛ يتضح المستوى بدقة بعد عدة جولات إضافية.'};
  if(a.pct>=85)return {t:'ممتاز',c:'#1E7E48',n:'أداء متميز وثابت. نوصي بالاستمرار على نفس الوتيرة مع زيادة التحديات تدريجياً.'};
  if(a.pct>=70)return {t:'جيد جداً',c:'#2563EB',n:'مستوى مطمئن مع فرص واضحة للوصول إلى الامتياز عبر مراجعة الأخطاء أولاً بأول.'};
  if(a.pct>=55)return {t:'جيد',c:'#C9973F',n:'أساس مقبول يحتاج إلى تدريب منتظم (١٠–١٥ دقيقة يومياً) لتثبيت المهارات الأضعف.'};
  return {t:'يحتاج إلى دعم',c:'#B23A3A',n:'نوصي بمتابعة يومية قصيرة والتركيز على المهارات المظللة بالأحمر، مع التواصل مع المعلم.'};
}
function parentData(){
  var ts=S.ts||{},a=accStats(),best=null,weak=null;
  var skills=SKILL_META.map(function(m){
    var x=ts[m.k]||[0,0],ok=x[0]||0,all=x[1]||0,pct=all>0?Math.round(ok/all*100):0;
    var o={n:m.n,ok:ok,all:all,pct:pct,tip:m.tip};
    if(all>=3){if(!best||pct>best.pct)best=o;if(!weak||pct<weak.pct)weak=o}
    return o;
  });
  return {a:a,lv:parentLevel(a),skills:skills,best:best,weak:weak,stars:totStarsCount(),max:S.max||1,sk:skAlive(),pts:wkPts(),lg:LG[lgIdx(wkPts())].n,mis:(S.mis||[]).length,bdg:(S.bdg||[]).length,ctr:parentCenterRank()};
}
function parentScr(){
  if(document.getElementById('parentModal'))return;
  var d=parentData(),today=dTxt(cDay());
  var skillRows=d.skills.map(function(s){
    var col=s.all===0?'#94A3B8':(s.pct>=80?'#1E7E48':(s.pct>=55?'#C9973F':'#B23A3A'));
    return '<div class="pr-skill"><span>'+s.n+'</span><div class="pr-bar"><i style="width:'+(s.all>0?s.pct:0)+'%;background:'+col+'"></i></div><b style="color:'+col+';min-width:92px;text-align:left">'+(s.all>0?s.pct+'% ('+s.ok+'/'+s.all+')':'لم تُقَس بعد')+'</b></div>';
  }).join('');
  var note='<b>قراءة المستوى:</b> '+d.lv.n;
  if(d.best&&d.a.all>=5)note+='<br><b>أقوى مهارة:</b> '+d.best.n+' ('+d.best.pct+'%).';
  if(d.weak&&d.a.all>=5&&d.weak.pct<75&&(!d.best||d.weak.n!==d.best.n))note+='<br><b>مهارة تحتاج إلى تركيز:</b> '+d.weak.n+' ('+d.weak.pct+'%) — '+d.weak.tip;
  if(d.mis>0)note+='<br><b>أسئلة في قائمة المراجعة:</b> '+d.mis+' سؤالاً يمكن تصحيحها من «جولة التصحيح».';
  var ctr=d.ctr
    ? '<div class="pr-row"><span style="font-size:22px">🏫</span><div class="sp"><b>'+esc(d.ctr.g)+'</b><br><span style="color:#64748B">الترتيب <b style="color:#1E3C72">'+d.ctr.rk+'</b> من '+d.ctr.tot+' طالباً • '+d.ctr.pts+' نقطة • إجابات صحيحة في الحصص: '+d.ctr.ok+' من '+d.ctr.ans+(d.ctr.date?' • آخر تحديث: '+esc(d.ctr.date):'')+'</span></div></div>'
    : '<div class="pr-row"><span style="font-size:22px">🏫</span><div class="sp">لم يُربط هذا الجهاز بمجموعة السنتر بعد. يظهر الترتيب هنا بعد إدخال كود المجموعة الذي يوزّعه المعلم، وبشرط تطابق اسم الطالب في المنصة مع اسمه في كشف المجموعة.</div><button class="pr-btn s no-print" onclick="closeParent();board(\'cls\')">إدخال الكود</button></div>';
  var certs='';
  if(S.cert)certs+='<div class="pr-row"><span style="font-size:22px">🎓</span><div class="sp"><b>شهادة تقدير أوائل الأسبوع</b><br><span style="color:#64748B">المركز '+(['الأول','الثاني','الثالث'][(S.cert.rk||1)-1]||'الأول')+' برصيد '+(S.cert.pts||0)+' نقطة</span></div><button class="pr-btn s no-print" onclick="closeParent();certScr()">عرض</button></div>';
  if(mapDone())certs+='<div class="pr-row"><span style="font-size:22px">👑</span><div class="sp"><b>شهادة ختم خريطة المغامرات</b><br><span style="color:#64748B">'+(mapDone40()?'إتمام ٤٠ جولة كاملة':'إتمام العالم الأول (٢٠ جولة)')+' • '+d.stars+' نجمة</span></div><button class="pr-btn s no-print" onclick="closeParent();certMap()">عرض</button></div>';
  var bNames=BADGES.filter(function(b){return (S.bdg||[]).indexOf(b.id)>=0}).map(function(b){return b.ic+' '+b.n});
  certs+='<div class="pr-row"><span style="font-size:22px">🏅</span><div class="sp"><b>الأوسمة المكتسبة: '+bNames.length+' من '+BADGES.length+'</b>'+(bNames.length?'<br><span style="color:#64748B">'+bNames.join(' • ')+'</span>':'<br><span style="color:#64748B">لم تُفتح أوسمة بعد.</span>')+'</div></div>';
  if(!S.cert&&!mapDone())certs='<div class="pr-row"><span style="font-size:22px">🎓</span><div class="sp">لا توجد شهادات بعد. تُمنح شهادة لأوائل الأسبوع الثلاثة، وأخرى عند ختم خريطة المغامرات.</div></div>'+certs;
  function kpi(v,l,c){return '<div class="pr-kpi"><b'+(c?' style="color:'+c+'"':'')+'>'+v+'</b><span>'+l+'</span></div>'}
  var ov=document.createElement('div');
  ov.id='parentModal';ov.className='wn-ov pr-ov';
  ov.setAttribute('role','dialog');ov.setAttribute('aria-label','بوابة ولي الأمر');
  ov.onclick=function(e){if(e.target===ov)closeParent()};
  ov.innerHTML='<div class="pr-box">'+
    '<div class="pr-head">'+misterImg('a',60)+'<div class="sp" style="flex:1"><h2>بوابة ولي الأمر — تقرير متابعة الطالب</h2><p>منصة تحدّي الأصحاب للغة الإنجليزية • مستر عبدالرحمن حسنين (Grammora &amp; EngliFocus)</p></div><button class="pr-btn l s no-print" onclick="closeParent()" aria-label="إغلاق">✕ إغلاق</button></div>'+
    '<div class="pr-id">'+
      '<div>اسم الطالب في المنصة<b>'+esc(S.nick||'—')+'</b></div>'+
      '<div>المرحلة والصف<b>'+stgLbl()+' — '+(gName()||'—')+'</b></div>'+
      '<div>تاريخ التقرير<b>'+today+'</b></div>'+
    '</div>'+
    '<div class="pr-sec">المستوى الحالي</div>'+
    '<div class="pr-kpis">'+
      kpi(d.lv.t,'التقدير العام',d.lv.c)+
      kpi(d.a.all>0?d.a.pct+'%':'—','دقة الإجابات ('+d.a.ok+' من '+d.a.all+')')+
      kpi(d.max+' / 40','الجولة الحالية في الخريطة')+
      kpi(d.stars+' / 120','النجوم')+
      kpi(d.sk+' يوم','سلسلة الالتزام اليومي')+
      kpi(d.pts,'نقاط الأسبوع • دوري '+d.lg)+
    '</div>'+
    '<div class="pr-sec">إتقان المهارات</div>'+
    skillRows+
    '<div class="pr-note">'+note+'</div>'+
    transParentHtml()+
    '<div class="pr-sec">ترتيب الطالب في مجموعة السنتر</div>'+ctr+
    '<div class="pr-sec">الشهادات والأوسمة</div>'+certs+
    '<div class="pr-act no-print">'+
      '<button class="pr-btn" onclick="window.print()">🖨️ طباعة / حفظ PDF</button>'+
      '<button class="pr-btn g" onclick="parentShareWA()">📲 مشاركة عبر واتساب</button>'+
      '<button class="pr-btn l" onclick="closeParent();reportScr()">📊 التقرير التفصيلي</button>'+
    '</div>'+
    '<div class="pr-foot">الأرقام محسوبة من إجابات الطالب المسجلة على هذا الجهاز داخل المنصة، والتقدير العام مؤشر استرشادي لا يغني عن تقييم المعلم.</div>'+
  '</div>';
  document.body.appendChild(ov);
  document.body.classList.add('pr-open');
}
function closeParent(){
  var el=document.getElementById('parentModal');
  if(el&&el.parentNode)el.parentNode.removeChild(el);
  document.body.classList.remove('pr-open');
}
function parentShareWA(){
  var d=parentData(),L=[];
  L.push('📋 *تقرير متابعة الطالب — منصة تحدّي الأصحاب*');
  L.push('👤 الطالب: '+(S.nick||'—')+' ('+stgLbl()+' — '+gName()+')');
  L.push('📅 التاريخ: '+dTxt(cDay()));
  L.push('');
  L.push('⭐ التقدير العام: '+d.lv.t);
  L.push('🎯 دقة الإجابات: '+(d.a.all>0?d.a.pct+'% ('+d.a.ok+' من '+d.a.all+')':'لم تُقَس بعد'));
  L.push('🗺️ الخريطة: الجولة '+d.max+' من 40 • '+d.stars+' نجمة');
  L.push('🔥 سلسلة الالتزام: '+d.sk+' يوم • نقاط الأسبوع: '+d.pts);
  d.skills.forEach(function(s){if(s.all>0)L.push('• '+s.n+': '+s.pct+'%')});
  if(d.ctr)L.push('🏫 ترتيب السنتر ('+d.ctr.g+'): '+d.ctr.rk+' من '+d.ctr.tot+' • '+d.ctr.pts+' نقطة');
  L.push('🏅 الأوسمة: '+d.bdg+' من '+BADGES.length+(S.cert?' • شهادة أوائل الأسبوع ✅':'')+(mapDone()?' • شهادة ختم الخريطة ✅':''));
  var T=transData();
  L.push('🔍 الاعتماد على النفس: '+(T.solo===null?'لم تُقَس بعد':T.solo+'%')+' • مساعدات: '+T.help+' • المرافق الذكي: '+T.pet);
  L.push('🛠️ صحّح '+T.fixed+' خطأ من أخطائه السابقة • متبقي '+T.left+' في قائمة المراجعة');
  L.push('');
  L.push('مع تحيات مستر عبدالرحمن حسنين — '+location.href.split('?')[0]);
  window.open('https://wa.me/?text='+encodeURIComponent(L.join('\n')),'_blank');
}

/* ---------- Desktop keyboard shortcuts during gameplay ---------- */
document.addEventListener('keydown',function(e){
  if(e.ctrlKey||e.metaKey||e.altKey||e.repeat)return;
  var t=e.target,tn=(t&&t.tagName)||'',c=e.code||'';
  if(c==='Escape'){if(document.getElementById('parentModal'))closeParent();else if(document.getElementById('wnModal'))closeWhatsNew(1);return}
  if(tn==='INPUT'||tn==='TEXTAREA'||tn==='SELECT'||(t&&t.isContentEditable))return;
  if(document.getElementById('wnModal')||document.getElementById('parentModal'))return;
  var opts=app.querySelectorAll('.opt'),idx=-1,m=/^(?:Digit|Numpad)([1-4])$/.exec(c);
  if(m)idx=+m[1]-1;else if(/^Key[A-D]$/.test(c))idx=c.charCodeAt(3)-65;
  if(idx>=0){if(opts[idx]&&!opts[idx].disabled){e.preventDefault();opts[idx].click()}return}
  var fc=!!document.getElementById('fcBox');
  if(c==='KeyS'){
    if(fc){fcSpeak();return}
    if(app.querySelector('.cls-qbox')&&CLS_GAME&&CLS_GAME.qs[CLS_GAME.qi]){speak(CLS_GAME.qs[CLS_GAME.qi][0]);return}
    if(G&&G.psgMode&&app.querySelector('.psg-box')){speakCleanPsg();return}
    if(G&&(G.spkMode||G.sbOnly)&&G.qs&&G.qs[G.i]&&(document.getElementById('spkCtrl')||document.getElementById('sbSlot'))){speak(G.qs[G.i][0]);return}
    if(G&&G.qs&&G.qs[G.i]&&opts.length){
      var q=G.qs[G.i];
      if(q[7])speak(q[7]);
      else if(q[5]!=='sb'&&/[A-Za-z]{2}/.test(String(q[0])))speak(String(q[0]).replace(/<[^>]+>/g,' ').replace(/_{2,}/g,' blank '));
    }
    return;
  }
  if(fc&&c==='ArrowLeft'){e.preventDefault();nextCard();return}
  if(fc&&c==='ArrowRight'){e.preventDefault();prevCard();return}
  if(c==='Enter'||c==='NumpadEnter'||c==='Space'){
    /* a focused button inside the screen handles Enter/Space natively; one in the top bar or sidebar must not swallow the shortcut */
    if(tn==='BUTTON'&&!t.disabled&&app.contains(t))return;
    var act=null,sub=document.getElementById('sbSubBtn'),fb=document.getElementById('fb')||document.getElementById('clsFb'),bs=fb?fb.querySelectorAll('button'):[];
    if(fc)act=(c==='Space')?flipCard:nextCard;
    else if(sub&&!sub.disabled&&sub.style.display!=='none')act=function(){sub.click()};
    else if(bs.length)act=function(){bs[bs.length-1].click()};
    if(act){e.preventDefault();if(t&&t.blur&&tn==='BUTTON')t.blur();act()}
  }
});
function toggleFS(){
  try{
    var d=document,el=d.documentElement;
    if(d.fullscreenElement||d.webkitFullscreenElement){(d.exitFullscreen||d.webkitExitFullscreen).call(d)}
    else{(el.requestFullscreen||el.webkitRequestFullscreen).call(el)}
  }catch(e){rmsg('وضع ملء الشاشة غير متاح في هذا المتصفح')}
}

/* ---------- Offline indicator + score sync queue ---------- */
function isOnline(){return navigator.onLine!==false}
function updNet(){
  var el=document.getElementById('netBadge');if(!el)return;
  var on=isOnline();
  el.className='net'+(on?'':' off');
  el.textContent=on?'🟢 متصل':'⚡ وضع بدون إنترنت - تقدمك محفوظ';
  el.title=on?'متصل بالإنترنت — الترتيب والحفظ السحابي يعملان':'تلعب الآن بدون إنترنت. كل تقدمك محفوظ على الجهاز وسيُرفع تلقائياً عند رجوع الاتصال.';
}
var _submit0=submit;
submit=function(){
  if(!isOnline()){if(!S.pendSync){S.pendSync=1;save()}return}
  _submit0();
};
function flushSync(){
  if(!S.pendSync||!isOnline()||!window.FB)return;
  S.pendSync=0;save();
  var p;try{p=submitP()}catch(e){p=null}
  if(p&&p.then)p.then(function(){showToast('☁️ رجع الإنترنت — تمت مزامنة نقاطك وتقدمك!')});
  try{cloudSave(true)}catch(e){}
}
window.addEventListener('online',function(){updNet();showToast('🟢 رجع الاتصال بالإنترنت');setTimeout(flushSync,800)});
window.addEventListener('offline',function(){updNet();showToast('⚡ وضع بدون إنترنت — كمّل لعب وتقدمك محفوظ')});
var _onFB0=window.onFB;
window.onFB=function(){if(_onFB0)_onFB0();setTimeout(flushSync,1500)};

/* ---------- Installable web app: inline manifest + install prompt ---------- */
var INS_EVT=null;
function isStandalone(){try{return (window.matchMedia&&window.matchMedia('(display-mode: standalone)').matches)||navigator.standalone===true}catch(e){return false}}
function isIOS(){return /iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1)}
function pwaIcon(sz,maskable){
  try{
    var cv=document.createElement('canvas');cv.width=cv.height=sz;var x=cv.getContext('2d');
    var g=x.createLinearGradient(0,0,sz,sz);g.addColorStop(0,'#2F5F5A');g.addColorStop(1,'#1B3B38');
    x.fillStyle=g;
    if(maskable||!x.roundRect){x.fillRect(0,0,sz,sz)}else{x.beginPath();x.roundRect(0,0,sz,sz,sz*0.2);x.fill()}
    var pad=maskable?sz*0.2:sz*0.09;
    x.strokeStyle='#C9973F';x.lineWidth=sz*0.035;
    x.beginPath();x.arc(sz/2,sz/2,sz/2-pad,0,Math.PI*2);x.stroke();
    x.fillStyle='#FFD700';x.textAlign='center';x.textBaseline='middle';
    x.font='900 '+Math.round(sz*(maskable?0.3:0.36))+'px Arial, sans-serif';
    x.fillText('ABC',sz/2,sz*0.47);
    x.fillStyle='#FFE9B8';x.font='900 '+Math.round(sz*(maskable?0.1:0.12))+'px Arial, sans-serif';
    x.fillText('★ ★ ★',sz/2,sz*0.7);
    return cv.toDataURL('image/png');
  }catch(e){return ''}
}
function setupManifest(){
  try{
    if(!/^https?:$/.test(location.protocol))return;
    var base=location.href.split('#')[0].split('?')[0],scope=base.slice(0,base.lastIndexOf('/')+1);
    var i192=pwaIcon(192),i512=pwaIcon(512),m512=pwaIcon(512,true),icons=[];
    if(i192)icons.push({src:i192,sizes:'192x192',type:'image/png',purpose:'any'});
    if(i512)icons.push({src:i512,sizes:'512x512',type:'image/png',purpose:'any'});
    if(m512)icons.push({src:m512,sizes:'512x512',type:'image/png',purpose:'maskable'});
    var man={name:'تحدّي الأصحاب — مستر عبدالرحمن حسنين',short_name:'تحدّي الأصحاب',description:'منصة ألعاب تعليمية للغة الإنجليزية (Grammora & EngliFocus)',lang:'ar',dir:'rtl',id:base,start_url:base,scope:scope,display:'standalone',orientation:'any',background_color:'#2B1B12',theme_color:'#2F5F5A',categories:['education','games'],icons:icons};
    var link=document.getElementById('manifestLink');
    if(!link){link=document.createElement('link');link.id='manifestLink';link.rel='manifest';document.head.appendChild(link)}
    link.href=URL.createObjectURL(new Blob([JSON.stringify(man)],{type:'application/manifest+json'}));
    if(i192){var at=document.createElement('link');at.rel='apple-touch-icon';at.href=i192;document.head.appendChild(at);var fv=document.createElement('link');fv.rel='icon';fv.type='image/png';fv.href=i192;document.head.appendChild(fv)}
  }catch(e){}
}
function updInstallBtn(){
  var b=document.getElementById('insBtn');if(!b)return;
  b.style.display=(!isStandalone()&&(INS_EVT||isIOS()))?'':'none';
}
window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();INS_EVT=e;updInstallBtn()});
window.addEventListener('appinstalled',function(){INS_EVT=null;updInstallBtn();showToast('📲 تم تثبيت المنصة على جهازك!')});
function installApp(){
  if(INS_EVT){
    var ev=INS_EVT;INS_EVT=null;
    try{ev.prompt();if(ev.userChoice&&ev.userChoice.then)ev.userChoice.then(function(){updInstallBtn()})}catch(e){}
    updInstallBtn();return;
  }
  if(isIOS()){showToast('على iPhone/iPad: اضغط زر المشاركة ⬆️ ثم «إضافة إلى الشاشة الرئيسية»');return}
  showToast('افتح قائمة المتصفح ⋮ واختر «تثبيت التطبيق»');
}
function installCard(){
  if(isStandalone())return '<div class="card row"><div class="sp"><div style="font-weight:900">📲 المنصة مثبّتة على جهازك</div><div class="sm">بتشتغل كتطبيق وبدون إنترنت بعد أول زيارة</div></div><span class="sm">✅</span></div>';
  return '<div class="card row"><div class="sp"><div style="font-weight:900">تثبيت المنصة على جهازك 📲</div><div class="sm">افتحها كتطبيق من الشاشة الرئيسية والعب بدون إنترنت</div></div><button class="btn t" style="font-size:13px;padding:6px 12px;min-height:36px" onclick="installApp()">تثبيت</button></div>';
}
function setupSW(){
  if(!('serviceWorker' in navigator)||!/^https?:$/.test(location.protocol))return;
  window.addEventListener('load',function(){
    navigator.serviceWorker.register('sw.js?v=14.0.2').then(function(reg){
      if(reg&&reg.update){reg.update().catch(function(){});setInterval(function(){if(isOnline())reg.update().catch(function(){})},36e5)}
    }).catch(function(){});
  });
}

/* ---------- Lightweight canvas confetti + ripple press feedback ---------- */
var CF=null;
function confetti(n){
  try{
    if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    var cv=document.getElementById('confetti');
    if(!cv){cv=document.createElement('canvas');cv.id='confetti';document.body.appendChild(cv)}
    var dpr=Math.min(2,window.devicePixelRatio||1),W=window.innerWidth,H=window.innerHeight;
    cv.width=W*dpr;cv.height=H*dpr;
    var x=cv.getContext('2d');x.setTransform(dpr,0,0,dpr,0,0);
    var cols=['#FFD700','#C9973F','#2F6B4A','#7C3AED','#22D3EE','#F87171','#FFFFFF','#4F46E5'];
    n=Math.min(n||(W<600?70:130),160);
    var P=(CF&&CF.P)||[];
    for(var i=0;i<n;i++){
      var left=i%2===0;
      P.push({x:left?-10:W+10,y:H*(0.35+Math.random()*0.35),vx:(left?1:-1)*(5+Math.random()*9),vy:-(7+Math.random()*9),w:6+Math.random()*7,h:4+Math.random()*5,r:Math.random()*6.28,vr:(Math.random()-0.5)*0.4,c:cols[i%cols.length],life:0});
    }
    if(CF){CF.P=P;return}
    CF={P:P};
    var last=performance.now();
    (function step(now){
      var dt=Math.min(2.2,(now-last)/16.67);last=now;
      x.clearRect(0,0,W,H);
      var alive=0;
      for(var j=0;j<P.length;j++){
        var p=P[j];
        p.life+=dt;p.vy+=0.32*dt;p.vx*=Math.pow(0.99,dt);
        p.x+=p.vx*dt;p.y+=p.vy*dt;p.r+=p.vr*dt;
        if(p.y>H+30||p.life>240)continue;
        alive++;
        x.save();x.translate(p.x,p.y);x.rotate(p.r);
        x.globalAlpha=Math.max(0,Math.min(1,(240-p.life)/50));
        x.fillStyle=p.c;x.fillRect(-p.w/2,-p.h/2,p.w,p.h*(0.5+Math.abs(Math.cos(p.life*0.15))*0.5));
        x.restore();
      }
      if(alive>0)requestAnimationFrame(step);
      else{x.clearRect(0,0,W,H);CF=null;if(cv.parentNode)cv.parentNode.removeChild(cv)}
    })(last);
  }catch(e){CF=null}
}
var _sfxWin0=sfxWin;sfxWin=function(){_sfxWin0();confetti()};
var _sfxChest0=sfxChest;sfxChest=function(){_sfxChest0();confetti(80)};
var _sfxCardsDone0=sfxCardsDone;sfxCardsDone=function(){_sfxCardsDone0();confetti(60)};
document.addEventListener('pointerdown',function(e){
  try{
    var b=e.target&&e.target.closest&&e.target.closest('.btn,.opt,.mode-tile,.hero-play,.lv,.pwb,.h-tab,.tb-pill,.snav button,.pr-btn');
    if(!b||b.disabled)return;
    var r=b.getBoundingClientRect(),d=Math.max(r.width,r.height),s=document.createElement('span');
    s.className='rpl';s.style.width=s.style.height=d+'px';
    s.style.left=(e.clientX-r.left-d/2)+'px';s.style.top=(e.clientY-r.top-d/2)+'px';
    b.appendChild(s);setTimeout(function(){if(s.parentNode)s.parentNode.removeChild(s)},600);
  }catch(err){}
},{passive:true});

/* ==========================================================================
   v7 — محاكي الجمهورية والمدينة الحية (Living City-State & Economy/Politics)
   طبقة إضافية: حالة الجمهورية كلها محفوظة داخل S.city.rep (فتدخل تلقائياً في
   الحفظ السحابي)، ومستويات المباني القديمة S.city[id] (1–3) تبقى كما هي
   لتوافق النسخ السابقة ورادار اللاعبين.
   ========================================================================== */
var REP_SECT=[
  {id:'agri',ic:'🌾',n:'القطاع الزراعي',bloc:'كتلة المزارعين',c:'#4E8742'},
  {id:'ind',ic:'🏭',n:'القطاع الصناعي',bloc:'كتلة الصناع والعمال',c:'#B7791F'},
  {id:'edu',ic:'🎓',n:'قطاع التعليم والبحث العلمي',bloc:'كتلة العلماء والمعلمين',c:'#2A5298'},
  {id:'srv',ic:'🏥',n:'قطاع الخدمات والأمن',c:'#2F6B4A'},
  {id:'gov',ic:'🏛️',n:'القطاع المالي والسياسي',bloc:'كتلة التجار والاقتصاديين',c:'#7A3B3B'},
  {id:'civ',ic:'🏠',n:'السكن والمعالم',c:'#6B4A3A'},
  {id:'def',ic:'🛡️',n:'قطاع الدفاع والجيش',c:'#4A5568'}
];
/* leg:1 = مبنى من النسخة القديمة (BUILDINGS) — slots = عدد الوظائف لكل مستوى */
var REP_B=[
  {id:'farm',s:'agri',ic:'🌾',ic5:'🚜',n:'مزارع القمح والخضروات',sn:'المزارع',d:'تنتج الغذاء اللازم لإطعام السكان، والمحاصيل الخام للمصانع.',role:'فلاح',rIc:'👨‍🌾',slots:2,cost:[1500,3000,6000,10000,16000],x:35,y:91},
  {id:'silo',s:'agri',ic:'🌽',ic5:'🏗️',n:'الصوب الزراعية وصوامع القمح',sn:'الصوامع',d:'صوب حديثة وصوامع تخزين تزيد إنتاج الغذاء والمحاصيل الخام.',role:'مهندس زراعي',rIc:'🧑‍🌾',slots:2,cost:[2500,5000,9000,14000,22000],x:65,y:91},
  {id:'power',s:'ind',ic:'⚡',ic5:'🔋',n:'محطة الطاقة',sn:'الطاقة',d:'تمد المصانع بالكهرباء؛ بدونها تعمل المصانع بنصف طاقتها.',role:'فني طاقة',rIc:'👷‍♂️',slots:2,cost:[5000,9000,15000,24000,36000],x:58.5,y:69.5},
  {id:'textile',s:'ind',ic:'🧵',ic5:'🏭',n:'مصنع النسيج',sn:'النسيج',d:'يحوّل المحاصيل الخام إلى منتجات صناعية قيمتها ٣ أضعاف عند التصدير.',role:'عامل',rIc:'👷‍♂️',slots:2,cost:[4000,8000,14000,22000,32000],x:71.5,y:69.5},
  {id:'elec',s:'ind',ic:'💻',ic5:'🤖',n:'مصنع الإلكترونيات',sn:'إلكترونيات',d:'أعلى المصانع إنتاجاً. موظفوه مهندسون يحتاجون مستوى تعليم 30 فأكثر.',role:'مهندس',rIc:'👨‍💻',slots:2,cost:[9000,16000,26000,38000,55000],x:88,y:69.5,need:30},
  {id:'school',s:'edu',leg:1,ic:'🏫',ic5:'🎓',n:'أكاديمية مستر عبدالرحمن',sn:'الأكاديمية',d:'ترفع مستوى تعليم المواطنين، وتزيد نقاط ترتيبك في كل اختبارات الإنجليزي.',role:'معلم',rIc:'👨‍🏫',slots:2,x:83,y:43.5},
  {id:'uni',s:'edu',ic:'🏛️',ic5:'🔬',n:'جامعة Grammora',sn:'الجامعة',d:'بحث علمي متقدم يرفع مستوى التعليم بقوة. تحتاج مستوى تعليم 20 لتوظيف الباحثين.',role:'باحث',rIc:'👩‍🔬',slots:2,cost:[10000,18000,30000,45000,65000],x:65,y:43.5,need:20},
  {id:'hosp',s:'srv',leg:1,ic:'🏥',ic5:'🏨',n:'المستشفى العام',sn:'المستشفى',d:'يحافظ على مؤشر الصحة ويرفع رضا الشعب.',role:'طبيب / ممرضة',rIc:'👨‍⚕️',slots:2,x:29,y:69.5},
  {id:'police',s:'srv',leg:1,ic:'🚓',ic5:'🛡️',n:'مقر قيادة الشرطة',sn:'الشرطة',d:'يحافظ على مؤشر الأمن ويحمي خزينة المدينة.',role:'ضابط',rIc:'👮‍♂️',slots:2,x:42,y:69.5},
  {id:'bank',s:'gov',leg:1,ic:'🏦',ic5:'💰',n:'البنك المركزي',sn:'البنك',d:'يمنح الخزينة فوائد يومية على رصيد عملاتك.',role:'اقتصادي',rIc:'💼',slots:2,x:13,y:43.5},
  {id:'parl',s:'gov',ic:'🏛️',ic5:'⚖️',n:'مجلس الشعب',sn:'البرلمان',d:'يفتح تشريع القوانين. كل مستوى يزيد مقاعد النواب وعدد القوانين السارية.',role:'نائب / مستشار',rIc:'🧑‍⚖️',slots:2,cost:[6000,12000,20000,32000,48000],x:30,y:43.5,need:10},
  {id:'house',s:'civ',leg:1,ic:'🏠',ic5:'🏰',n:'الحي السكني',sn:'السكن',d:'يزيد الحد الأقصى لعدد السكان. لا يحتاج موظفين.',slots:0,x:12,y:69.5},
  {id:'tower',s:'civ',leg:1,ic:'🗼',ic5:'👑',n:'برج الأبطال الذهبي',sn:'البرج',d:'معلم المدينة السياحي: يرفع رضا الشعب ويدر دخلاً يومياً. لا يحتاج موظفين.',slots:0,x:48,y:43.5},
  {id:'wall',s:'def',ic:'🧱',ic5:'🏯',n:'سور المدينة العظيم',sn:'السور',d:'سور يحيط بالمدينة ويظهر على الخريطة! كل مستوى يرفع «🛡️ قوة التحصين» ويصد غارات اللصوص عن الخزينة. لا يحتاج موظفين.',slots:0,cost:[2500,5000,9000,15000,24000],x:88,y:91},
  {id:'barracks',s:'def',ic:'⚔️',ic5:'🏰',n:'ثكنات الجيش والحرس الملكي',sn:'الثكنات',d:'وظّف حراساً وجنوداً 💂‍♂️ يتجولون على سور المدينة ويحمون الخزينة من الغارات.',role:'حارس / جندي',rIc:'💂‍♂️',slots:2,cost:[3000,6000,10000,16000,25000],x:12,y:91}
];
var REP_TAX={low:{n:'ضرائب منخفضة',r:5,ap:15,g:0.30,d:'الشعب سعيد جداً والسكان يزيدون بسرعة، ودخل الضرائب أقل.'},bal:{n:'ضرائب متوازنة',r:12,ap:0,g:0.20,d:'توازن بين دخل الخزينة ورضا الشعب.'},high:{n:'ضرائب مرتفعة',r:22,ap:-20,g:0.10,d:'دخل ضرائب كبير (×1.8)، لكن رضا الشعب ينخفض ما لم تعوّضه الخدمات.'}};
var REP_LAWS=[
  {id:'edu_free',ic:'🎓',n:'قانون مجانية التعليم المتقدم',bloc:'edu',cost:300,d:'+15 لمستوى التعليم و+5 لرضا الشعب.'},
  {id:'exp_ind',hi:1,ic:'📦',n:'قانون دعم الصادرات الصناعية',bloc:'ind',cost:400,d:'عائد تصدير المنتجات الصناعية ×1.5.'},
  {id:'agri_ex',ic:'🌾',n:'قانون الإعفاء الزراعي',bloc:'agri',cost:300,d:'إنتاج الغذاء ×1.3 و+4 لرضا الشعب.'},
  {id:'trade',hi:1,ic:'💼',n:'قانون تشجيع التجارة والاستثمار',bloc:'gov',cost:400,d:'فوائد البنك ×2 ودخل الضرائب +20%.'},
  {id:'health',ic:'❤️',n:'قانون التأمين الصحي الشامل',bloc:'edu',cost:350,d:'+25 لمؤشر الصحة و+6 لرضا الشعب.'},
  {id:'emerg',ic:'🚨',n:'إعلان حالة الطوارئ الأمنية',bloc:'gov',cost:250,d:'+30 لمؤشر الأمن، لكن -5 لرضا الشعب.'},
  {id:'natdef',ic:'🛡️',hi:1,n:'قانون الدفاع الوطني والتجنيد',bloc:'gov',cost:450,d:'+25 لقوة الدفاع والتحصين و+10 لمؤشر الأمن.'}
];
var REP_LAW_DAYS=3,REP_FREE_FOOD=40,REP_TAB='map',REP_PHASE='',REP_ACT=null,REP_SEQ=0,RQZ=null,REP_CACHE=null;
function repB(id){return REP_B.filter(function(b){return b.id===id})[0]}
function repLegB(id){return BUILDINGS.filter(function(b){return b.id===id})[0]}
function rep(){
  S.city=(S.city&&typeof S.city==='object')?S.city:{house:1};
  var R=S.city.rep,ch=false,d=cDay();
  if(!R||typeof R!=='object'||!R.lv){
    /* ترحيل آمن: مباني اللاعب القديمة تدخل الجمهورية بنفس مستواها وبطاقم موظفين كامل */
    R={v:1,lv:{},st:{},tax:'bal',pop:0,laws:{},day:d,born:d};
    var tot=0;
    REP_B.forEach(function(b){if(b.leg){var l=Math.min(3,Math.max(0,Number(S.city[b.id])||0));R.lv[b.id]=l;R.st[b.id]=l*b.slots;tot+=l}else{R.lv[b.id]=0;R.st[b.id]=0}});
    /* عدد السكان الابتدائي لا يتجاوز ما يكفيه الغذاء المتاح، حتى لا يبدأ لاعب قديم بمجاعة أو إضراب */
    R.pop=Math.min(40+tot*25,Math.round(REP_FREE_FOOD/0.5));
    S.city.rep=R;ch=true;
  }
  R.lv=R.lv||{};R.st=R.st||{};R.laws=(R.laws&&typeof R.laws==='object')?R.laws:{};
  R.tech=(R.tech&&typeof R.tech==='object')?R.tech:{};R.tr=Array.isArray(R.tr)?R.tr:[];
  if(!R.born){R.born=d-2;ch=true}if(!R.v8){R.v8=d;ch=true}
  if(!REP_TAX[R.tax]){R.tax='bal';ch=true}
  REP_B.forEach(function(b){
    var l=Math.max(0,Math.min(5,Math.floor(Number(R.lv[b.id])||0)));
    if(b.leg){var old=Math.min(3,Number(S.city[b.id])||0);if(old>l){R.st[b.id]=(Number(R.st[b.id])||0)+(old-l)*b.slots;l=old;ch=true}}
    if(R.lv[b.id]!==l){R.lv[b.id]=l;ch=true}
    var s=Math.max(0,Math.min(l*b.slots,Math.floor(Number(R.st[b.id])||0)));
    if(R.st[b.id]!==s){R.st[b.id]=s;ch=true}
  });
  R.pop=Math.max(20,Math.round(Number(R.pop)||40));
  if(R.day!==d){
    var days=Math.max(1,Math.min(5,d-(Number(R.day)||d)));
    R.day=d;
    Object.keys(R.laws).forEach(function(k){if(R.laws[k]<=d)delete R.laws[k]});
    R.tr=R.tr.filter(function(t){return t&&t.end>d});
    for(var i=0;i<days;i++){
      REP_CACHE=null;
      var c=repCalcRaw(R),t=REP_TAX[R.tax],target=Math.min(c.popCap,c.foodCap);
      if(target>R.pop)R.pop=Math.round(R.pop+(target-R.pop)*t.g*Math.max(0.4,Math.min(1.4,c.appr/60)));
      else R.pop=Math.round(R.pop-(R.pop-target)*0.15);
      R.pop=Math.max(20,R.pop);
    }
    ch=true;
  }
  if(ch){REP_CACHE=null;save()}
  return R;
}
function repLv(id){return rep().lv[id]||0}
function repSlots(id){var b=repB(id);return b?b.slots*repLv(id):0}
function repStaff(id){return rep().st[id]||0}
function repLawOn(id){var R=rep();return !!(R.laws[id]&&R.laws[id]>cDay())}
function repLawLeft(id){var R=rep();return R.laws[id]?Math.max(0,R.laws[id]-cDay()):0}
function repStaffTotal(R){var n=0;REP_B.forEach(function(b){n+=(R.st[b.id]||0)});return n}
function repCalcRaw(R){
  var d=cDay(),law=function(k){return !!(R.laws[k]&&R.laws[k]>d)};
  var tech=function(k){return !!(R.tech&&R.tech[k])};
  var lv=function(id){return R.lv[id]||0};
  var eff=function(id){var b=repB(id),l=lv(id);if(!l)return 0;if(!b.slots)return 1;return Math.min(1,(R.st[id]||0)/(b.slots*l))};
  var c={pop:R.pop,tax:REP_TAX[R.tax]||REP_TAX.bal};
  c.staff=repStaffTotal(R);
  c.farmOut=(40*lv('farm')*eff('farm')+30*lv('silo')*eff('silo'))*(law('agri_ex')?1.3:1)*(tech('irr')?1.4:1);
  c.food=Math.round(REP_FREE_FOOD+c.farmOut);
  c.foodNeed=Math.max(1,Math.round(R.pop*0.5));
  c.foodR=c.food/c.foodNeed;
  c.foodCap=Math.round(c.food/0.5);
  var others=0;REP_B.forEach(function(b){if(b.id!=='house')others+=lv(b.id)});
  c.popCap=80+lv('house')*70+others*12;
  c.health=Math.min(100,Math.round(20*lv('hosp')*eff('hosp')+(law('health')?25:0)));
  c.sec=Math.min(100,Math.round(20*lv('police')*eff('police')+(law('emerg')?30:0)+(law('natdef')?10:0)));
  /* v8: قوة الدفاع = السور + الحراس + الأمن + القوانين والمعاهدات */
  c.guards=lv('barracks')?(R.st.barracks||0):0;
  c.treaties=(R.tr||[]).filter(function(t){return t&&t.end>d}).length;
  c.def=Math.max(0,Math.min(100,Math.round(lv('wall')*12+c.guards*5+c.sec*0.15+(law('natdef')?25:0)+(S.role==='general'?10:0)+c.treaties*4)));
  c.edu=Math.min(100,Math.round(10*lv('school')*eff('school')+12*lv('uni')*eff('uni')+(law('edu_free')?15:0)));
  c.eduMult=c.edu/1000; /* حتى +10% على نقاط الترتيب */
  var ap=55+c.tax.ap;
  ap+=c.foodR>=1.1?10:(c.foodR>=0.9?4:(c.foodR>=0.7?-6:-18));
  ap+=(c.health-40)*0.15+c.edu*0.08+(c.sec-40)*0.1+lv('tower')*2;
  if(law('edu_free'))ap+=5;if(law('agri_ex'))ap+=4;if(law('health'))ap+=6;if(law('emerg'))ap-=5;
  c.appr=Math.max(0,Math.min(100,Math.round(ap)));
  c.golden=c.appr>80;c.strike=c.appr<35;
  /* الصناعة */
  var need=lv('textile')+lv('elec'),sup=3*lv('power')*eff('power');
  c.powerF=need?(sup>=need?1.2:Math.min(1,0.5+0.5*sup/need)):1;
  c.raw=Math.round(c.farmOut*0.5+10);
  c.facCap=30*lv('textile')*eff('textile')+50*lv('elec')*eff('elec');
  c.goods=c.strike?0:Math.round(Math.min(c.facCap,c.raw)*c.powerF);
  /* الموازنة اليومية */
  var legI=0,legP=0;
  REP_B.forEach(function(b){
    var l=lv(b.id);if(!l)return;
    if(b.leg){var L=repLegB(b.id),k=Math.min(3,l)-1,e=eff(b.id),m=1+0.3*Math.max(0,l-3);legI+=L.inc[k]*m*e;legP+=L.pts[k]*m*e}
    else legP+=l*12*eff(b.id);
  });
  c.bLegacy=Math.round(legI);
  c.bTax=Math.round(R.pop*c.tax.r/100*2*(law('trade')?1.2:1));
  c.bCrops=Math.round(Math.max(0,c.food-c.foodNeed));
  c.bGoods=Math.round(c.goods*3*(law('exp_ind')?1.5:1)*(tech('auto')?1.5:1));
  c.bInt=Math.round(Math.min(Number(S.coins)||0,10000)*0.003*lv('bank')*eff('bank')*(law('trade')?2:1));
  c.bWages=c.staff*2;
  c.bTrade=0;(R.tr||[]).forEach(function(t){if(t&&t.end>d)c.bTrade+=repTreatyGold(t)});
  c.bNew=Math.max(0,c.bTax+c.bCrops+c.bGoods+c.bInt+c.bTrade-c.bWages);
  c.raid=(R.raidHit===d);
  c.mult=(c.golden?1.5:1)*(c.strike?0.6:1)*(c.raid?0.7:1);
  c.coins=Math.round((c.bLegacy+c.bNew)*c.mult);
  c.pts=Math.round(legP*(c.golden?1.2:1)*(c.strike?0.6:1));
  c.work=Math.floor(R.pop*0.4);
  return c;
}
function repCalc(){
  var R=rep(),key=JSON.stringify([R.lv,R.st,R.tax,R.pop,R.laws,cDay(),Math.min(Number(S.coins)||0,10000),R.tech,R.tr,R.raidHit||0,S.role]);
  if(REP_CACHE&&REP_CACHE.k===key)return REP_CACHE.c;
  var c=repCalcRaw(R);REP_CACHE={k:key,c:c};return c;
}
/* دخل ونقاط الخزينة اليومية (تستخدمها الدوال الأصلية claimCityTax / bnav) أصبحت من اقتصاد الجمهورية */
var _cityDailyInc0=cityDailyInc,_cityDailyPts0=cityDailyPts;
cityDailyInc=function(){try{return repCalc().coins}catch(e){return _cityDailyInc0()}};
cityDailyPts=function(){try{return repCalc().pts}catch(e){return _cityDailyPts0()}};
/* مستوى التعليم يزيد نقاط الترتيب المكتسبة من كل الأسئلة */
var _creditPts0=creditPts;
creditPts=function(raw){
  var c=_creditPts0(raw),b=0;
  try{b=Math.round(c*repCalc().eduMult)}catch(e){b=0}
  if(b>0){addPts(b);var D=dayState();D.cr+=b;save()}
  return c+b;
};
function repCost(id){
  var b=repB(id),l=repLv(id);if(!b||l>=5)return 0;
  var raw;
  if(b.leg){var L=repLegB(id);raw=l<3?L.cost[l]:Math.round(L.cost[2]*(l===3?1.6:2.4))}
  else raw=b.cost[l];
  return S.role==='eng'?Math.round(raw*0.75):raw;
}
function repHireCost(id){return 60+40*repLv(id)}
function repHireBlock(id){
  var b=repB(id),c=repCalc();
  if(!b||!b.slots)return 'هذا المبنى لا يحتاج موظفين';
  if(!repLv(id))return 'ابنِ المنشأة أولاً';
  if(repStaff(id)>=repSlots(id))return 'كل الوظائف مشغولة — طوّر المبنى لفتح وظائف جديدة';
  if(b.need&&c.edu<b.need)return 'يحتاج مستوى تعليم '+b.need+' (الحالي '+c.edu+') — وظّف معلمين في الأكاديمية أولاً';
  if(c.staff>=c.work)return 'لا توجد أيدٍ عاملة كافية (القوة العاملة '+c.work+') — زوّد السكان بالسكن والغذاء';
  return '';
}
function repBldOut(id,c){
  var l=repLv(id),e=repEffOf(id);
  if(!l)return 'غير مبني';
  if(id==='farm')return 'ينتج +'+Math.round(40*l*e)+' غذاء/يوم';
  if(id==='silo')return 'ينتج +'+Math.round(30*l*e)+' غذاء/يوم';
  if(id==='power')return 'يغذي المصانع بكفاءة '+Math.round(c.powerF*100)+'%';
  if(id==='textile')return 'طاقة إنتاج '+Math.round(30*l*e)+' منتج/يوم';
  if(id==='elec')return 'طاقة إنتاج '+Math.round(50*l*e)+' منتج/يوم';
  if(id==='school')return '+'+Math.round(10*l*e)+' لمستوى التعليم';
  if(id==='uni')return '+'+Math.round(12*l*e)+' لمستوى التعليم';
  if(id==='hosp')return '+'+Math.round(20*l*e)+' لمؤشر الصحة';
  if(id==='police')return '+'+Math.round(20*l*e)+' لمؤشر الأمن';
  if(id==='bank')return 'فوائد +'+c.bInt+' عملة/يوم';
  if(id==='parl')return (24+l*8)+' مقعداً • حتى '+Math.min(3,l)+' قوانين سارية';
  if(id==='house')return 'يسع +'+(l*70)+' مواطن';
  if(id==='tower')return '+'+(l*2)+' لرضا الشعب';
  if(id==='wall')return '+'+(l*12)+' لقوة التحصين والدفاع';
  if(id==='barracks')return '+'+(repStaff(id)*5)+' لقوة الدفاع • '+repStaff(id)+' حارس';
  return '';
}
function repEffOf(id){var b=repB(id),l=repLv(id);if(!l)return 0;if(!b.slots)return 1;return Math.min(1,repStaff(id)/(b.slots*l))}
function repIcon(b,l){return l>=5?b.ic5:b.ic}

/* ---------- شريط المؤشرات والتبويبات ---------- */
function repBarHtml(c){
  function ind(ic,v,l,pct,cls,tip){return '<div class="rep-ind'+(cls?' '+cls:'')+'" title="'+tip+'"><b>'+ic+' '+v+'</b><span>'+l+'</span><i style="width:'+Math.max(0,Math.min(100,Math.round(pct)))+'%"></i></div>'}
  var fp=Math.round(c.foodR*100);
  return '<div class="rep-bar">'+
    ind('👥',c.pop,'السكان',c.pop/Math.max(1,Math.min(c.popCap,c.foodCap))*100,'','السكان الحاليون من حد أقصى '+Math.min(c.popCap,c.foodCap))+
    ind('🌾',Math.min(999,fp)+'%','الغذاء',fp,(fp<70?'bad':(fp<100?'warn':'')),'إنتاج الغذاء '+c.food+' مقابل احتياج '+c.foodNeed)+
    ind('⚡',c.goods,'الإنتاج',c.facCap?c.goods/Math.max(1,c.facCap*1.2)*100:0,(c.strike?'bad':''),'منتجات صناعية يومياً')+
    ind('🎓',c.edu,'التعليم',c.edu,'','مستوى التعليم: +'+(c.edu/10).toFixed(1)+'% نقاط ترتيب')+
    ind('😊',c.appr+'%','رضا الشعب',c.appr,(c.strike?'bad':(c.appr<55?'warn':'')),'رضا الشعب والشارع')+
    ind('🛡️',c.def,'الدفاع',c.def,(c.def<repRaidBase(rep())?'warn':''),'مؤشر الحماية والجيش (Defense Power)')+
  '</div>';
}
function repBanHtml(c){
  if(c.golden)return '<div class="rep-ban gold">🎉 عصر الازدهار! رضا الشعب فوق 80% — دخل الخزينة اليومي +50% ونقاط الترتيب +20%</div>';
  if(c.strike)return '<div class="rep-ban strike">✊ إضراب العمال! رضا الشعب أقل من 35% — المصانع متوقفة ودخل الخزينة -40%.<br>خفّض الضرائب أو حسّن الغذاء والصحة والتعليم لإنهاء الإضراب.</div>';
  return '';
}
function repTabsHtml(){
  var r=roleInfo();
  function t(k,l){return '<button class="pwb'+(REP_TAB===k?' act':'')+'" onclick="cityScr(\''+k+'\')">'+l+'</button>'}
  return '<div class="rep-tabs rep-tabs2" aria-label="أقسام المدينة">'+t('map','🗺️ الخريطة')+t('eco','📊 الاقتصاد')+t('res','🔬 الأبحاث')+t('def','🛡️ الدفاع')+t('parl','🏛️ المجلس')+t('pvp','🚨 الرادار')+t('roles',r.ic+' وظيفتي')+'</div>';
}
function repTreasuryHtml(c){
  var canTax=(S.cTax!==cDay());
  return '<div class="card" style="background:linear-gradient(135deg,#FFF8E7,#FFE8B5);border:2px solid #C9973F">'+
    '<div class="row">'+
      '<div class="sp">'+
        '<div style="font-weight:900;font-size:14px;color:#7A3B3B">💰 خزينة الجمهورية اليومية</div>'+
        '<div class="sm">صافي اليوم: <b>+'+c.coins+' عملة</b> و<b>+'+c.pts+' نقطة ترتيب</b></div>'+
      '</div>'+
      '<button class="btn'+(canTax?'':' t')+'" style="font-size:13px;padding:6px 12px;min-height:38px" '+(canTax?'onclick="claimCityTax()"':'disabled')+'>'+(canTax?'استلم العائد 🪙':'استلمتها اليوم ✅')+'</button>'+
    '</div>'+
  '</div>';
}

/* ---------- الخريطة الحية ---------- */
function repPhaseNow(){
  if(REP_PHASE)return REP_PHASE;
  var h=cairo().hour;
  return (h>=5&&h<16)?'day':((h>=16&&h<19)?'sun':'night');
}
function repPhaseCycle(){
  var o=['day','sun','night'],i=o.indexOf(repPhaseNow());
  REP_PHASE=o[(i+1)%3];
  var m=document.getElementById('repMap');
  if(m){o.forEach(function(p){m.classList.remove('ph-'+p)});m.classList.add('ph-'+REP_PHASE);var s=m.querySelector('.rm-sun');if(s)s.textContent=repSunIc(REP_PHASE)}
  try{tone(520,0,0.08,'sine',0.1)}catch(e){}
  showToast(REP_PHASE==='day'?'☀️ Good morning! نهار المدينة':(REP_PHASE==='sun'?'🌇 Sunset — وقت الغروب':'🌙 Good night! أنوار المدينة اشتغلت'));
}
function repSunIc(p){return p==='night'?'🌙':(p==='sun'?'🌇':'☀️')}
function repMapHtml(c){
  var ph=repPhaseNow(),rain=(cDay()%5===3);
  var h='<div id="repMap" class="rmap ph-'+ph+(rain?' rain':'')+'">'+
    '<div class="rm-sky"></div><div class="rm-sea"><span class="rm-boat">⛵</span></div><div class="rm-land"></div>'+
    '<button class="rm-sun" onclick="repPhaseCycle()" aria-label="تبديل الوقت" title="اضغط لمعاينة النهار / الغروب / الليل">'+repSunIc(ph)+'</button>'+
    '<span class="rm-cloud">☁️</span><span class="rm-cloud c2">☁️</span>'+
    '<span class="rm-clock">'+(rain?'🌧️ Rainy':'⛅ Fine')+' • '+(ph==='day'?'Day':(ph==='sun'?'Sunset':'Night'))+'</span>'+
    '<div class="rm-zone z-civ" style="left:4.5%;top:34.5%;width:52%;height:18.5%">الحي المدني والمالي</div>'+
    '<div class="rm-zone z-edu" style="left:57.5%;top:34.5%;width:35%;height:18.5%">حي التعليم</div>'+
    '<div class="rm-zone z-res" style="left:6%;top:60%;width:12%;height:19.5%">السكن</div>'+
    '<div class="rm-zone z-srv" style="left:22%;top:60%;width:26%;height:19.5%">الخدمات</div>'+
    '<div class="rm-zone z-ind" style="left:52%;top:60%;width:42%;height:19.5%">المنطقة الصناعية</div>'+
    '<div class="rm-zone z-agr" style="left:0;top:86.5%;width:100%;height:13.5%">الأراضي الزراعية</div>'+
    '<div class="rm-zone z-def" style="left:2%;top:86.5%;width:20.5%;height:13.5%">الثكنات</div>'+
    '<div class="rm-zone z-def" style="left:77.5%;top:86.5%;width:20.5%;height:13.5%">بوابة السور</div>'+
    '<div class="rm-road h" style="top:31%"></div><div class="rm-road h" style="top:56%"></div><div class="rm-road h" style="top:83%"></div>'+
    '<div class="rm-road v" style="left:4%;top:31%;height:52%"></div><div class="rm-road v" style="left:96%;top:31%;height:52%"></div>'+
    '<div class="rm-road v" style="left:20%;top:56%;height:27%"></div><div class="rm-road v" style="left:50%;top:56%;height:27%"></div><div class="rm-road v" style="left:80%;top:56%;height:27%"></div>'+
    '<div class="rm-lamps"></div>'+
    '<span class="rm-deco" style="left:90%;top:23.5%">🏖️</span><span class="rm-deco" style="left:10%;top:23.5%">🌴</span><span class="rm-deco" style="left:70%;top:24%">🌴</span>'+
    '<span class="rm-deco" style="left:26%;top:94.5%">🌳</span><span class="rm-deco" style="left:74%;top:94.5%">🌻</span><span class="rm-deco" style="left:50%;top:94%">🐄</span>';
  REP_B.forEach(function(b){
    var l=repLv(b.id),e=repEffOf(b.id),cls=!l?'off':(b.slots&&e<=0?'idle on':'on');
    var tag=!l?(repTechBlock(b.id,0)?'🔒 بحث':'ابنِ 🚧'):(b.slots?(repStaff(b.id)+'/'+repSlots(b.id)+' '+b.rIc):'م'+l);
    h+='<button class="rm-b '+cls+'" style="left:'+b.x+'%;top:'+b.y+'%" onclick="repBld(\''+b.id+'\')" aria-label="'+b.n+'">'+
      '<span class="ic">'+(l?repIcon(b,l):'🚧')+'</span><span class="nm">'+b.sn+(l?'<span class="stx"> '+'★'.repeat(l)+'</span>':'')+'</span><span class="tg">'+tag+'</span></button>';
  });
  /* v8: سور المدينة يظهر حول الأرض، والحراس يتجولون عليه */
  var wl=repLv('wall'),ng=Math.min(4,Math.ceil((repLv('barracks')?repStaff('barracks'):0)/2)),gi;
  if(wl)h+='<div class="rm-wall w'+wl+'"></div><span class="rm-tw" style="left:2.5%;top:28.5%">🏰</span><span class="rm-tw" style="left:97.5%;top:28.5%">🏰</span><span class="rm-tw" style="left:2.5%;top:97.5%">🏰</span><span class="rm-tw" style="left:97.5%;top:97.5%">🏰</span>';
  for(gi=0;gi<ng;gi++)h+='<span class="rm-guard'+(gi%2?' v':'')+'" style="'+(gi%2?('left:'+(gi===1?'0.4%':'95%')+';'):('top:'+(gi===0?'25.6%':'95.4%')+';'))+'animation-delay:-'+(gi*4)+'s">💂‍♂️</span>';
  return h+'<div id="repActors"></div><div class="rm-rain"></div></div>';
}
var REP_NODES={K:[4,31],M:[96,31],A:[4,56],B:[20,56],C:[50,56],D:[80,56],E:[96,56],F:[4,83],G:[20,83],H:[50,83],I:[80,83],J:[96,83]};
var REP_EDGES={K:['M','A'],M:['K','E'],A:['K','B','F'],B:['A','C','G'],C:['B','D','H'],D:['C','E','I'],E:['D','M','J'],F:['A','G'],G:['F','B','H'],H:['G','C','I'],I:['H','D','J'],J:['I','E']};
var REP_SAY={
  gen:['Good morning!','Hello!','Nice weather!','I love my city!','See you later!','Have a nice day!','Let\'s go to the park!'],
  farm:['Off to the farm!','Fresh wheat today!','The harvest is good!'],
  work:['Off to the factory!','Hard work pays off!','We make great products!'],
  doc:['Stay healthy!','The hospital is ready!','Drink more water!'],
  cop:['The city is safe!','Good evening, sir!','Drive carefully!'],
  stu:['Great schools!','I love English!','I have a quiz today!','Reading is fun!']
};
function repActorList(c){
  var R=rep(),secSt=function(ids){var n=0;ids.forEach(function(i){n+=(R.st[i]||0)});return n};
  var small=(window.innerWidth<600),cap=small?12:22,L=[];
  function add(e,k,n,car){for(var i=0;i<n;i++)L.push({e:e,k:k,car:!!car})}
  add('👨‍🌾','farm',Math.min(3,Math.ceil(secSt(['farm','silo'])/3)));
  add('👷‍♂️','work',Math.min(4,Math.ceil(secSt(['textile','elec','power'])/3)));
  add('👩‍⚕️','doc',Math.min(2,Math.ceil(secSt(['hosp'])/3)));
  add('👮‍♂️','cop',Math.min(2,Math.ceil(secSt(['police'])/3)));
  add('🎓','stu',Math.min(3,Math.ceil(secSt(['school','uni'])/2)));
  var gen=['🚶‍♂️','🚶‍♀️','🧍‍♂️','👩‍💼','🧑‍💼','🚴‍♂️'];
  var nGen=Math.max(2,Math.min(cap-L.length,Math.round(c.pop/45)));
  for(var g=0;g<nGen;g++)L.push({e:gen[g%gen.length],k:'gen'});
  L=L.slice(0,cap);
  if(R.lv.police)L.push({e:'🚓',k:'cop',car:1});
  if(R.lv.hosp)L.push({e:'🚑',k:'doc',car:1});
  if(R.lv.farm||R.lv.silo)L.push({e:'🚜',k:'farm',car:1});
  if(R.lv.textile||R.lv.elec)L.push({e:'🚛',k:'work',car:1});
  if(c.pop>=150)L.push({e:'🚌',k:'gen',car:1});
  return L;
}
function repStartActors(){
  var host=document.getElementById('repActors'),map=document.getElementById('repMap');
  if(!host||!map)return;
  var c=repCalc(),list=repActorList(c),keys=Object.keys(REP_NODES),my=++REP_SEQ,acts=[];
  REP_ACT=my;host.innerHTML='';
  list.forEach(function(a){
    var el=document.createElement('span');el.className='rm-a'+(a.car?' car':'');
    var em=document.createElement('span');em.className='e';em.textContent=a.e;el.appendChild(em);
    host.appendChild(el);
    var from=keys[Math.floor(Math.random()*keys.length)],nb=REP_EDGES[from],to=nb[Math.floor(Math.random()*nb.length)];
    acts.push({el:el,em:em,k:a.k,car:a.car,from:from,to:to,t:Math.random(),spd:(a.car?11+Math.random()*5:3.2+Math.random()*2.6),off:(a.car?0:(Math.random()*2.4-1.2)),bub:null});
  });
  var still=!!(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var last=performance.now(),nextSay=last+1500;
  function place(a,W,H){
    var p=REP_NODES[a.from],q=REP_NODES[a.to],x=p[0]+(q[0]-p[0])*a.t,y=p[1]+(q[1]-p[1])*a.t+a.off;
    a.el.style.transform='translate('+((x/100*W)-10).toFixed(1)+'px,'+((y/100*H)-(a.car?13:16)).toFixed(1)+'px)';
    /* الإيموجي متجه لليسار افتراضياً: نعكسه عند الحركة يميناً */
    a.em.style.transform=(q[0]>p[0])?'scaleX(-1)':'';
  }
  function step(now){
    if(REP_ACT!==my||!document.body.contains(map))return;
    var dt=Math.min(0.1,(now-last)/1000),W=map.clientWidth,H=map.clientHeight;last=now;
    for(var i=0;i<acts.length;i++){
      var a=acts[i],p=REP_NODES[a.from],q=REP_NODES[a.to],len=Math.max(1,Math.abs(q[0]-p[0])+Math.abs(q[1]-p[1]));
      a.t+=a.spd*dt/len;
      if(a.t>=1){
        var prev=a.from;a.from=a.to;a.t=0;
        var nb=REP_EDGES[a.from].filter(function(n){return n!==prev});
        if(!nb.length)nb=REP_EDGES[a.from];
        a.to=nb[Math.floor(Math.random()*nb.length)];
      }
      place(a,W,H);
    }
    if(now>=nextSay){
      nextSay=now+2400+Math.random()*1800;
      var walkers=acts.filter(function(a){return !a.car&&!a.bub});
      if(walkers.length){
        var w=walkers[Math.floor(Math.random()*walkers.length)],cc=repCalc(),pool=REP_SAY[w.k]||REP_SAY.gen,txt;
        if(cc.strike&&w.k==='work')txt='We are on strike!';
        else if(cc.golden&&Math.random()<0.35)txt='What a golden era!';
        else if(cc.foodR<0.9&&Math.random()<0.35)txt='We need more food!';
        else if(repPhaseNow()==='night'&&Math.random()<0.3)txt='Good evening!';
        else txt=pool[Math.floor(Math.random()*pool.length)];
        var b=document.createElement('span');b.className='bub';b.textContent=txt;w.el.appendChild(b);w.bub=b;
        setTimeout(function(){if(b.parentNode)b.parentNode.removeChild(b);w.bub=null},2600);
      }
    }
    if(!still)requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

/* ---------- شاشة الجمهورية (تستبدل واجهة cityScr وتحتفظ برادار اللاعبين والوظائف كما هي) ---------- */

/* v14.1 — شاشة المدينة المبسطة: صف حالة من 3 مؤشرات + سطر نصيحة واحد،
   والمؤشرات الستة كاملة في تبويب الاقتصاد، والمستشارون والدليل أسفل الخريطة */
function repStatusHtml(c){
  function ind(ic,v,l,pct,cls,tip){return '<div class="rep-ind'+(cls?' '+cls:'')+'" title="'+tip+'"><b>'+ic+' '+v+'</b><span>'+l+'</span><i style="width:'+Math.max(0,Math.min(100,Math.round(pct)))+'%"></i></div>'}
  var fp=Math.round(c.foodR*100);
  return '<div class="rep-bar rep-bar3">'+
    '<button class="rep-coin" onclick="store()" title="رصيد العملات — افتح المتجر"><b>'+coin()+S.coins+'</b><span>عملاتك</span></button>'+
    ind('👥',c.pop,'السكان',c.pop/Math.max(1,Math.min(c.popCap,c.foodCap))*100,'','السكان الحاليون من حد أقصى '+Math.min(c.popCap,c.foodCap))+
    ind('🌾',Math.min(999,fp)+'%','الغذاء',fp,(fp<70?'bad':(fp<100?'warn':'')),'إنتاج الغذاء '+c.food+' مقابل احتياج '+c.foodNeed)+
    ind('😊',c.appr+'%','رضا الشعب',c.appr,(c.strike?'bad':(c.appr<55?'warn':'')),'رضا الشعب والشارع')+
  '</div>';
}
function repAdvLineHtml(c){
  var r=repAdvice(c),a=r.A[r.top],m=REP_ADV[r.top];
  return '<div class="adv-bar adv-1" role="status">'+misterImg('h',34)+
      '<div class="tx"><b>💡 '+m.ic+' نصيحة الآن:</b> '+a.t+'</div>'+
      (a.a?'<button class="adv-go" onclick="'+a.a+'">'+a.b+'</button>':'')+
    '</div>';
}
function repMoreHtml(c){
  var r=repAdvice(c);
  return '<div class="rep-more">'+
    '<div class="h-sec">🧭 مجلس المستشارين</div>'+
    '<div class="adv-row" aria-label="مجلس المستشارين الأربعة">'+['eco','edu','res','def'].map(function(k){
      var x=REP_ADV[k];
      return '<button class="adv-chip'+(r.A[k].p>=70?' al':'')+'" onclick="repCouncil(\''+k+'\')"><span class="i">'+x.ic+'</span><span>مستشار ال'+x.s+'</span></button>';
    }).join('')+'</div>'+
    '<button class="btn adv-guide" onclick="repTutOpen()">❓ إزاي ألعب وأكسب من مدينتي؟ (دليل خطوة بخطوة)'+(S.cityTutDone?'':' 🎁')+'</button>'+
  '</div>';
}
function repHeadHtml(){
  var r=roleInfo();
  return '<div class="hd" style="background:linear-gradient(135deg,#2F5F5A,#1B3B38);border-color:#FFD700;padding:10px 12px"><h1>جمهوريتي ومدينتي 🏙️</h1><div>الحاكم: '+esc(S.nick||'بطل التحدي')+' ('+r.ic+' '+r.n+') • '+cityRankName()+'</div></div>';
}
var _cityScr0=cityScr;
cityScr=function(tab){
  if(tab==='build')tab='map';
  if(tab)REP_TAB=tab;
  if(['map','eco','res','def','parl','pvp','roles'].indexOf(REP_TAB)<0)REP_TAB='map';
  try{repRaidCheck()}catch(e){}
  var c=repCalc();
  if(REP_TAB==='pvp'||REP_TAB==='roles'){
    _cityScr0(REP_TAB);
    try{
      var cv=app.querySelector('.city-view'),tr=cv&&cv.nextElementSibling,tb=tr&&tr.nextElementSibling;
      if(tb&&tb.classList.contains('row'))tb.outerHTML=repTabsHtml();
      if(tr&&tr.parentNode)tr.parentNode.removeChild(tr);
      var rw=cv&&cv.previousElementSibling;if(rw&&rw.classList.contains('row')&&rw.querySelector('.chip'))rw.parentNode.removeChild(rw); /* صف العملات القديم مكرر في صف الحالة */
      if(cv)cv.outerHTML=repStatusHtml(c)+repBanHtml(c)+repRaidBanHtml()+repAdvLineHtml(c);
      var hd0=app.querySelector('.hd');if(hd0)hd0.outerHTML=repHeadHtml();
    }catch(e){}
    return;
  }
  CITY_TAB='build';
  app.classList.remove('fade-in');void app.offsetWidth;app.classList.add('fade-in');
  var r=roleInfo(),body='';
  if(REP_TAB==='eco')body=repBarHtml(c)+repEcoHtml(c); /* المؤشرات الستة كاملة هنا */
  else if(REP_TAB==='parl')body=repParlHtml(c);
  else if(REP_TAB==='res')body=repResHtml(c);
  else if(REP_TAB==='def')body=repDefHtml(c);
  else body=repMapHtml(c)+repTreasuryHtml(c)+repMoreHtml(c)+goldRuleHtml()+repSectorsHtml(c)+
    '<button class="btn" style="margin-top:4px" onclick="shareCity()">📲 شارك مدينتك وشخصيتك مع صحابك</button>';
  /* v14.1: العنوان ← 3 مؤشرات ← تنبيه عاجل (لو موجود) ← نصيحة واحدة ← الأقسام ← المحتوى (الخريطة أولاً) */
  app.innerHTML=repHeadHtml()+
    repStatusHtml(c)+repBanHtml(c)+repRaidBanHtml()+repAdvLineHtml(c)+repTabsHtml()+body+bnav('city');
  if(REP_TAB==='map'){
    setTimeout(repStartActors,30);
    /* أول زيارة: الدليل التفاعلي يفتح تلقائياً مرة واحدة (ويُعاد من زر «إزاي ألعب») */
    if(!S.cityTutDone&&!S.cityTutSeen){
      S.cityTutSeen=1;save();
      setTimeout(function(){if(NAV_ACT==='city'&&!document.getElementById('repModal')&&!document.getElementById('wnModal'))repTutOpen()},500);
    }
  }
};
function repSectorsHtml(c){
  var h='<details class="rep-det card"><summary>📋 قائمة المنشآت والموظفين حسب القطاع</summary><div style="display:flex;flex-direction:column;gap:10px;margin-top:8px">';
  REP_SECT.forEach(function(s){
    h+='<div class="rep-sec"><div class="tag" style="background:'+s.c+'">'+s.ic+' '+s.n+'</div>';
    REP_B.filter(function(b){return b.s===s.id}).forEach(function(b){
      var l=repLv(b.id),e=repEffOf(b.id);
      h+='<button class="rep-row" onclick="repBld(\''+b.id+'\')"><span class="ic">'+(l?repIcon(b,l):'🚧')+'</span><span class="sp"><span class="t">'+b.n+'</span><br><span class="s">'+(l?'مستوى '+l+'/5 • '+repBldOut(b.id,c):'غير مبني — '+repCost(b.id)+' 🪙')+(l&&b.slots?' • موظفون '+repStaff(b.id)+'/'+repSlots(b.id):'')+'</span>'+(l&&b.slots?'<div class="rep-effbar"><i style="width:'+Math.round(e*100)+'%;background:'+(e>=1?'#2F6B4A':(e>0?'#C9973F':'#B23A3A'))+'"></i></div>':'')+'</span><span class="sm">'+(l?(b.slots?Math.round(e*100)+'%':'✅'):'ابنِ')+'</span></button>';
    });
    h+='</div>';
  });
  return h+'</div></details>';
}

/* ---------- نافذة إدارة المبنى: تطوير + توظيف ---------- */
function repModalOpen(html){
  var ov=document.getElementById('repModal');
  if(!ov){
    ov=document.createElement('div');ov.id='repModal';ov.className='wn-ov';
    ov.setAttribute('role','dialog');
    ov.onclick=function(e){if(e.target===ov&&!(RQZ&&!RQZ.fin))repModalClose()};
    document.body.appendChild(ov);
  }
  ov.innerHTML='<div class="wn-box rep-box">'+html+'</div>';
}
function repModalClose(){
  RQZ=null;
  var el=document.getElementById('repModal');
  if(el&&el.parentNode)el.parentNode.removeChild(el);
}
function repBld(id){
  var b=repB(id);if(!b)return;
  var c=repCalc(),l=repLv(id),st=repStaff(id),sl=repSlots(id),e=repEffOf(id),cost=repCost(id),blk=repHireBlock(id),hc=repHireCost(id),sec=REP_SECT.filter(function(s){return s.id===b.s})[0];
  var slots='';
  for(var i=0;i<sl;i++)slots+='<span class="rep-slot'+(i<st?'':' e')+'">'+(i<st?b.rIc:'➕')+'</span>';
  var h='<button class="rep-x" onclick="repModalClose()">✕ إغلاق</button>'+
    '<div class="hd" style="background:linear-gradient(135deg,'+sec.c+',#1B3B38);border-color:#FFD700;padding:12px"><div style="font-size:44px;line-height:1.1">'+(l?repIcon(b,l):'🚧')+'</div><h1 style="font-size:19px">'+b.n+'</h1><div>'+sec.ic+' '+sec.n+' • '+(l?'مستوى '+l+' من 5 '+'★'.repeat(l):'لم يُبنَ بعد')+'</div></div>'+
    '<div class="card" style="font-size:13.5px;font-weight:700;line-height:1.7">'+b.d+(l?'<div class="sm" style="margin-top:4px">📈 الحالي: '+repBldOut(id,c)+'</div>':'')+'</div>';
  if(l&&b.slots){
    h+='<div class="card" style="text-align:center">'+
      '<div class="tag g">👥 الموظفون: '+st+' من '+sl+' • الكفاءة '+Math.round(e*100)+'%</div>'+
      '<div class="rep-slots">'+slots+'</div>'+
      '<div class="rep-effbar" style="height:10px;margin-top:8px"><i style="width:'+Math.round(e*100)+'%;background:'+(e>=1?'#2F6B4A':(e>0?'#C9973F':'#B23A3A'))+'"></i></div>'+
      (e<=0?'<div class="sm" style="color:#B23A3A;margin-top:6px">⚠️ المبنى بدون موظفين = إنتاجه صفر. وظّف '+b.role+' ليبدأ العمل!</div>':'')+
      (blk
        ? '<div class="sm" style="margin-top:8px">'+(st>=sl?'✅ ':'🔒 ')+blk+'</div>'
        : '<div class="row" style="margin-top:10px;gap:6px">'+
            '<button class="btn" style="flex:1;font-size:13px;min-height:44px;padding:6px;background:linear-gradient(135deg,#2F6B4A,#1B432C);border-color:#FFD700" onclick="repInterview(\''+id+'\')">🎤 مقابلة توظيف<br><span style="font-size:11px">سؤال إنجليزي = توظيف مجاني</span></button>'+
            '<button class="btn t" style="flex:1;font-size:13px;min-height:44px;padding:6px" onclick="repHire(\''+id+'\')">➕ توظيف '+b.role+'<br><span style="font-size:11px">🪙 '+hc+'</span></button>'+
          '</div>')+
    '</div>';
  }
  var tb=repTechBlock(id,l),TB=tb?repTech(tb):null;
  if(l>=5)h+='<div class="card" style="text-align:center;font-weight:900;color:#C9973F">👑 وصل لأعلى مستوى (5/5)</div>';
  else if(TB)h+='<div class="card" style="text-align:center;font-weight:900;line-height:1.9">🔒 '+(l?'التطوير للمستوى '+(l+1):'البناء')+' يحتاج «'+TB.ic+' '+TB.n+'» أولاً<br><button class="btn" style="font-size:14px;margin-top:6px" onclick="repModalClose();cityScr(\'res\')">🔬 افتح مركز الأبحاث</button></div>';
  else h+='<button class="btn" style="font-size:16px" onclick="repUpgrade(\''+id+'\')">'+(l?'⬆️ طوّر للمستوى '+(l+1):'🏗️ ابنِ الآن')+' — 🪙 '+cost+(S.role==='eng'?' (خصم المهندس 25%)':'')+'</button>'+
    '<div class="sm" style="text-align:center">رصيدك: '+S.coins+' عملة'+(b.slots?' • كل مستوى يفتح '+b.slots+' وظيفة جديدة':'')+' • 🏆 مكافأة البناء: +'+repBuildPts(id,l,cost)+' نقطة ترتيب'+'</div>';
  repModalOpen(h);
}
function repAfter(id){cityScr();repBld(id)}
function repUpgrade(id){
  var b=repB(id),R=rep(),l=R.lv[id]||0;if(!b||l>=5)return;
  var cost=repCost(id),tb=repTechBlock(id,l);
  if(tb){sfxBad(true);rmsg('🔬 لازم تنجز «'+repTech(tb).n+'» من مركز الأبحاث أولاً!');return}
  if(S.coins<cost){sfxBad(true);rmsg('عملاتك مش كفاية! محتاج '+cost+' عملة — جاوب أسئلة أكتر واجمع ذهب!');return}
  S.coins-=cost;R.lv[id]=l+1;
  if(b.leg)S.city[id]=Math.min(3,l+1);
  var pb=repBuildPts(id,l,cost); /* v8: مكافأة سخية لنقاط الترتيب عند الاستثمار في المدينة */
  addPts(pb);REP_CACHE=null;
  save();submit();sfxBuild();
  rmsg('🎉 '+(l?'طوّرت':'بنيت')+' «'+b.n+'» للمستوى '+(l+1)+' (+'+pb+' نقطة ترتيب)!');
  repAfter(id);
}
function repDoHire(id,free){
  var R=rep(),b=repB(id);
  R.st[id]=(R.st[id]||0)+1;addPts(REP_HIRE_PTS);REP_CACHE=null;save();
  sfxCoins();
  rmsg(b.rIc+' تم توظيف '+b.role+' جديد في «'+b.n+'»'+(free?' مجاناً بعد نجاح المقابلة':'')+' (+'+REP_HIRE_PTS+' نقطة ترتيب 🏆)!');
}
function repHire(id){
  var blk=repHireBlock(id);if(blk){sfxBad(true);rmsg(blk);return}
  var hc=repHireCost(id);
  if(S.coins<hc){sfxBad(true);rmsg('محتاج '+hc+' عملة للتوظيف — أو جرّب «مقابلة التوظيف» المجانية بسؤال إنجليزي!');return}
  S.coins-=hc;repDoHire(id,false);repAfter(id);
}
function repInterview(id){
  var blk=repHireBlock(id);if(blk){sfxBad(true);rmsg(blk);return}
  var b=repB(id);
  repQuiz({n:1,pass:1,ic:'🎤',title:'مقابلة توظيف: '+b.role,sub:'جاوب السؤال صح ليتم تعيين الموظف في «'+b.n+'» مجاناً',
    end:function(ok){
      if(ok>=1)repDoHire(id,true);else rmsg('لم ينجح المرشح في المقابلة.. جرّب مقابلة جديدة!');
      repAfter(id);
    }});
}

/* ---------- محرك أسئلة صغير داخل النافذة (المقابلات + مناظرة البرلمان) ---------- */
function repQuiz(o){
  var qs=[],guard=0;
  while(qs.length<o.n&&guard++<14){var l=pickQs(1)||[];for(var i=0;i<l.length&&qs.length<o.n;i++){if(l[i]&&l[i][5]!=='sb'&&l[i][2]&&l[i][2].length>=2)qs.push(l[i])}}
  if(qs.length<o.n&&typeof Q!=='undefined'){var pool=shuffle(Q.filter(function(q){return q[6]===(S.stage||'m')}));while(qs.length<o.n&&pool.length)qs.push(pool.pop())}
  if(!qs.length){rmsg('بنك الأسئلة غير متاح حالياً');return}
  RQZ={o:o,qs:qs,i:0,ok:0,done:false,fin:false};
  repQuizShow();
}
function repQuizShow(){
  var z=RQZ;if(!z)return;
  var q=z.qs[z.i];z.done=false;
  z.ord=shuffle(q[2].map(function(_,k){return k}));z.ci=z.ord.indexOf(q[3]);
  var opts=z.ord.map(function(x,k){return '<button class="opt"'+(/[؀-ۿ]/.test(q[2][x])?' style="direction:rtl"':'')+' onclick="repQuizPick('+k+')">'+q[2][x]+'</button>'}).join('');
  repModalOpen('<div class="hd" style="background:linear-gradient(135deg,#7A3B3B,#4A1C1C);border-color:#FFD700;padding:12px"><h1 style="font-size:18px">'+z.o.ic+' '+z.o.title+'</h1><div>'+z.o.sub+'</div></div>'+
    '<div class="row"><div class="chip">سؤال '+(z.i+1)+' من '+z.qs.length+'</div><div class="sp"></div><div class="chip">✅ '+z.ok+'</div></div>'+
    '<div class="card"><div class="tag g">'+(TT[q[5]]||'اختار الإجابة الصح')+'</div>'+
      (q[7]?'<div style="text-align:center;margin:10px 0"><button class="btn" style="font-size:17px" onclick="speak(RQZ.qs[RQZ.i][7])">🔊 اسمع الكلمة</button></div>':(q[9]?clockSvg(q[9]):'')+'<div class="en">'+q[0]+'</div>')+
      (tr&&q[1]?'<div class="ar"><div class="sm">الترجمة</div>'+q[1]+'</div>':'')+
    '</div>'+opts+'<div id="repFb"></div>');
  if(q[7]&&!S.mute)setTimeout(function(){if(RQZ===z)speak(q[7])},300);
}
function repQuizPick(k){
  var z=RQZ;if(!z||z.done)return;z.done=true;
  var q=z.qs[z.i],good=(k===z.ci),box=document.getElementById('repModal');
  if(box)box.querySelectorAll('.opt').forEach(function(b,j){b.disabled=true;if(j===z.ci)b.classList.add('ok');else if(j===k)b.classList.add('bad')});
  if(good){z.ok++;sfxOk(false);statSolved(false);misDel(q);tsAdd(q,1);mTick('a')}else{sfxBad(true);misAdd(q);tsAdd(q,0)}
  save();
  var last=(z.i>=z.qs.length-1),fb=document.getElementById('repFb');
  if(fb)fb.innerHTML='<div class="card row" style="align-items:flex-start;margin-top:8px;border-color:'+(good?'#2F6B4A':'#8B2E2E')+'">'+misterImg(good?'c':'h',44)+'<div class="sp"><div style="font-weight:900">'+(good?'إجابة صحيحة! '+cheer():'إجابة غير صحيحة')+'</div><div class="sm">'+(good?'':'افتكر: ')+q[4]+'</div></div></div>'+
    '<button class="btn t" style="width:100%;margin-top:8px" onclick="repQuizNext()">'+(last?'النتيجة ⬅️':'السؤال التالي ⬅️')+'</button>';
}
function repQuizNext(){
  var z=RQZ;if(!z||!z.done)return;
  if(z.i<z.qs.length-1){z.i++;repQuizShow();return}
  z.fin=true;var o=z.o,ok=z.ok;RQZ=null;
  o.end(ok);
}
document.addEventListener('keydown',function(e){
  var box=document.getElementById('repModal');if(!box||e.ctrlKey||e.metaKey||e.altKey||e.repeat)return;
  var c=e.code||'',tn=(e.target&&e.target.tagName)||'';
  if(c==='Escape'){if(!RQZ)repModalClose();return}
  var m=/^(?:Digit|Numpad)([1-4])$/.exec(c),idx=m?+m[1]-1:(/^Key[A-D]$/.test(c)?c.charCodeAt(3)-65:-1),opts=box.querySelectorAll('.opt');
  if(idx>=0){if(opts[idx]&&!opts[idx].disabled){e.preventDefault();opts[idx].click()}return}
  if(c==='KeyS'&&RQZ&&RQZ.qs[RQZ.i]&&RQZ.qs[RQZ.i][7]){speak(RQZ.qs[RQZ.i][7]);return}
  if((c==='Enter'||c==='NumpadEnter'||c==='Space')&&!(tn==='BUTTON'&&box.contains(e.target)&&!e.target.disabled)){
    var fb=document.getElementById('repFb'),bs=fb?fb.querySelectorAll('button'):[];
    if(bs.length){e.preventDefault();bs[bs.length-1].click()}
  }
});

/* ---------- الضرائب والاقتصاد ---------- */
function repSetTax(k){
  if(!REP_TAX[k])return;
  var R=rep();if(R.tax===k)return;
  R.tax=k;REP_CACHE=null;save();
  try{ding()}catch(e){}
  var c=repCalc();
  rmsg('⚖️ تم تطبيق '+REP_TAX[k].n+' ('+REP_TAX[k].r+'%) — رضا الشعب الآن '+c.appr+'%');
  cityScr('eco');
}
function repEcoHtml(c){
  var R=rep();
  function kv(l,v,cls){return '<div class="rep-kv'+(cls?' '+cls:'')+'"><span class="sp">'+l+'</span><b>'+v+'</b></div>'}
  function meter(ic,l,v,sub){var col=v>=70?'#2F6B4A':(v>=40?'#C9973F':'#B23A3A');return '<div style="margin-top:8px"><div class="row"><span class="sp" style="font-weight:900;font-size:13.5px">'+ic+' '+l+'</span><span class="sm" style="color:'+col+'">'+v+' / 100</span></div><div class="bar" style="margin-top:3px"><i style="width:'+v+'%;background:'+col+'"></i></div>'+(sub?'<div class="sm" style="font-size:11px;margin-top:2px">'+sub+'</div>':'')+'</div>'}
  var tax='<div class="rep-tax">'+['low','bal','high'].map(function(k){var t=REP_TAX[k];return '<button class="rep-tx'+(R.tax===k?' act':'')+'" onclick="repSetTax(\''+k+'\')"><b>'+t.r+'%</b><span>'+t.n+'</span><span>'+(t.ap>0?'+'+t.ap:(t.ap<0?t.ap:'±0'))+'% رضا</span></button>'}).join('')+'</div>';
  var fp=Math.round(c.foodR*100),pw=Math.round(c.powerF*100);
  return '<div class="rep-grid2"><div style="display:flex;flex-direction:column;gap:12px">'+
    '<div class="card"><div class="tag">⚖️ معدل الضرائب</div><div style="margin-top:8px">'+tax+'</div><div class="sm" style="margin-top:8px;line-height:1.7">'+c.tax.d+'</div></div>'+
    '<div class="card"><div class="tag g">📊 الموازنة العامة اليومية</div><div style="margin-top:6px">'+
      kv('🏙️ عوائد منشآت المدينة','+'+c.bLegacy)+
      kv('⚖️ حصيلة الضرائب ('+c.pop+' مواطن × '+c.tax.r+'%)','+'+c.bTax)+
      kv('🌾 تصدير فائض المحاصيل','+'+c.bCrops)+
      kv('📦 تصدير المنتجات الصناعية ('+c.goods+' × 3)','+'+c.bGoods)+
      kv('🏦 فوائد البنك المركزي','+'+c.bInt)+
      (c.bTrade?kv('🤝 عوائد المعاهدات التجارية ('+c.treaties+')','+'+c.bTrade):'')+
      kv('👥 رواتب الموظفين ('+c.staff+' × 2)','−'+c.bWages)+
      (c.golden?kv('🎉 مكافأة عصر الازدهار','×1.5'):'')+
      (c.strike?kv('✊ خصم إضراب العمال','×0.6'):'')+
      (c.raid?kv('🚨 خسائر غارة اللصوص اليوم','×0.7'):'')+
      kv('💰 صافي الخزينة اليوم','+'+c.coins+' 🪙','tot')+
      kv('🏆 نقاط الترتيب اليومية','+'+c.pts)+
    '</div><div class="sm" style="margin-top:6px;font-size:11px;line-height:1.7">الرواتب تُخصم من الضرائب والصادرات والفوائد فقط، ولا تمس عوائد المنشآت.</div></div>'+
    repTreasuryHtml(c)+
  '</div><div style="display:flex;flex-direction:column;gap:12px">'+
    '<div class="card"><div class="tag">🧭 ميزان العرض والطلب</div>'+
      meter('🌾','الغذاء (إنتاج '+c.food+' / احتياج '+c.foodNeed+')',Math.min(100,fp),fp<100?'الغذاء أقل من احتياج السكان — ابنِ مزارع ووظّف فلاحين':'فائض غذائي يُصدَّر للخزينة')+
      meter('⚡','كفاءة الطاقة للمصانع',Math.min(100,pw),c.facCap?('طاقة المصانع '+Math.round(c.facCap)+' • المحاصيل الخام المتاحة '+c.raw):'لا توجد مصانع عاملة بعد')+
      meter('👷','التشغيل (موظفون '+c.staff+' / قوة عاملة '+c.work+')',Math.min(100,Math.round(c.staff/Math.max(1,c.work)*100)),'')+
    '</div>'+
    '<div class="card"><div class="tag g">🛡️ مؤشرات الخدمات</div>'+
      meter('❤️','الصحة',c.health,'')+
      meter('🛡️','الأمن',c.sec,c.sec>=60?'خزينة المدينة مؤمَّنة':'')+
      meter('🎓','التعليم',c.edu,'مكافأة دائمة: +'+(c.edu/10).toFixed(1)+'% على نقاط الترتيب من كل أسئلة الإنجليزي')+
      meter('😊','رضا الشعب',c.appr,'فوق 80% = عصر الازدهار • أقل من 35% = إضراب العمال')+
    '</div>'+
    '<div class="card"><div class="tag">👥 السكان</div><div style="margin-top:6px">'+
      kv('عدد السكان الحالي',c.pop)+kv('طاقة السكن',c.popCap)+kv('أقصى عدد يكفيه الغذاء',c.foodCap)+
    '</div><div class="sm" style="margin-top:6px;font-size:11px;line-height:1.7">السكان يتغيرون مرة كل يوم حسب السكن والغذاء ومعدل الضرائب ورضا الشعب.</div></div>'+
  '</div></div>';
}

/* ---------- مجلس الشعب والنظام السياسي ---------- */
function repSeats(){
  var R=rep(),tot=24+(R.lv.parl||0)*8;
  var w={},sum=0,blocs=REP_SECT.filter(function(s){return s.bloc});
  blocs.forEach(function(s){var x=2;REP_B.forEach(function(b){if(b.s===s.id)x+=(R.lv[b.id]||0)+(R.st[b.id]||0)*1.5});w[s.id]=x;sum+=x});
  var out=[],used=0;
  blocs.forEach(function(s,i){var n=(i===blocs.length-1)?tot-used:Math.max(2,Math.round(tot*w[s.id]/sum));n=Math.max(1,Math.min(n,tot-used-(blocs.length-1-i)));used+=n;out.push({id:s.id,n:n,c:s.c,bloc:s.bloc,ic:s.ic})});
  return {tot:tot,blocs:out};
}
function repHallSvg(vote){
  var se=repSeats(),cols=[];
  se.blocs.forEach(function(b){for(var i=0;i<b.n;i++)cols.push({c:b.c,id:b.id})});
  var N=cols.length,rows=N>44?4:3,per=[],left=N,r0=58,dr=24,k,sumR=0;
  for(k=0;k<rows;k++)sumR+=r0+k*dr;
  for(k=0;k<rows;k++){var n=(k===rows-1)?left:Math.round(N*(r0+k*dr)/sumR);per.push(n);left-=n}
  var yes=null;
  if(vote){
    var order=cols.map(function(_,i){return i}).sort(function(a,b){return (cols[a].id===vote.bloc?0:1)-(cols[b].id===vote.bloc?0:1)});
    yes={};order.slice(0,Math.round(N*vote.pct)).forEach(function(i){yes[i]=1});
  }
  /* توزيع المقاعد على أقواس بحيث تتجاور مقاعد كل كتلة (ترتيب زاوي) */
  var pts=[];
  for(k=0;k<rows;k++){for(var j=0;j<per[k];j++){var a=Math.PI*(per[k]===1?0.5:j/(per[k]-1));pts.push({a:a,r:r0+k*dr})}}
  pts.sort(function(p,q){return p.a-q.a||p.r-q.r});
  var s='';
  pts.forEach(function(p,i){
    var fill=yes?(yes[i]?'#2F6B4A':'#B23A3A'):cols[i].c;
    s+='<circle cx="'+(160-p.r*Math.cos(p.a)).toFixed(1)+'" cy="'+(150-p.r*Math.sin(p.a)).toFixed(1)+'" r="'+(N>44?6.2:7.2)+'" fill="'+fill+'" stroke="#FFFDF7" stroke-width="1.2"/>';
  });
  return '<svg class="rep-hall" viewBox="0 0 320 172" role="img" aria-label="قاعة مجلس الشعب"><path d="M14 156 A146 146 0 0 1 306 156 Z" fill="rgba(138,106,74,.14)" stroke="#8A6A4A" stroke-width="1.5"/>'+s+'<rect x="138" y="140" width="44" height="18" rx="5" fill="#7A3B3B" stroke="#FFD700" stroke-width="1.5"/><text x="160" y="153" text-anchor="middle" font-size="10" font-weight="900" fill="#FFE9B8" font-family="Cairo,sans-serif">المنصة</text></svg>';
}
function repLawBlock(law){
  var R=rep();
  if(!(R.lv.parl>0))return 'ابنِ مجلس الشعب أولاً من الخريطة';
  if(!(R.st.parl>0))return 'عيّن نائباً واحداً على الأقل في مجلس الشعب';
  if(repLawOn(law.id))return 'القانون سارٍ حالياً';
  if(law.hi&&!repTechOn('law'))return 'يحتاج «📜 بحث الدستور المتقدم» من مركز الأبحاث';
  var act=REP_LAWS.filter(function(l){return repLawOn(l.id)}).length,mx=Math.min(3,R.lv.parl);
  if(act>=mx)return 'وصلت للحد الأقصى ('+mx+') من القوانين السارية — طوّر المجلس';
  return '';
}
function repParlHtml(c){
  var R=rep(),se=repSeats(),built=R.lv.parl>0;
  var leg='<div class="rep-leg">'+se.blocs.map(function(b){return '<span><i style="background:'+b.c+'"></i>'+b.bloc+' ('+b.n+')</span>'}).join('')+'</div>';
  var active=REP_LAWS.filter(function(l){return repLawOn(l.id)});
  var laws=REP_LAWS.map(function(l){
    var on=repLawOn(l.id),blk=repLawBlock(l),bl=REP_SECT.filter(function(s){return s.id===l.bloc})[0];
    return '<div class="card rep-law'+(on?' on':'')+'">'+
      '<div class="hdr"><span class="ic">'+l.ic+'</span><div class="sp" style="flex:1"><div style="font-weight:900;font-size:14.5px">'+l.n+'</div><div class="sm">'+l.d+'</div></div></div>'+
      '<div class="sm" style="font-size:11px">يدعمه: '+bl.bloc+' • المدة: '+REP_LAW_DAYS+' أيام • رسوم الجلسة: 🪙 '+l.cost+'</div>'+
      (on
        ? '<div class="tag g">✅ سارٍ — باقي '+repLawLeft(l.id)+' يوم</div>'
        : (blk?'<div class="sm" style="text-align:center">🔒 '+blk+'</div>':'<button class="btn" style="font-size:14px;min-height:40px;padding:6px" onclick="repPropose(\''+l.id+'\')">🗳️ اعرض القانون على المجلس (مناظرة 3 أسئلة)</button>'))+
    '</div>';
  }).join('');
  return '<div class="card" style="text-align:center">'+
      '<div class="tag" style="background:#7A3B3B">🏛️ مجلس النواب — '+se.tot+' مقعداً'+(built?' • مستوى '+R.lv.parl+'/5':'')+'</div>'+
      '<div style="margin-top:8px">'+repHallSvg(null)+'</div>'+leg+
      '<div class="sm" style="margin-top:8px;line-height:1.7">مقاعد كل كتلة تتحدد بحجم قطاعها في مدينتك (المباني والموظفون).'+(built?'':' <b>المجلس لم يُبنَ بعد.</b>')+'</div>'+
      (built?'':'<button class="btn" style="width:100%;margin-top:8px;font-size:15px" onclick="repBld(\'parl\')">🏗️ ابنِ مجلس الشعب</button>')+
    '</div>'+
    '<div class="card row" style="align-items:flex-start">'+misterImg('c',52)+'<div class="sp" style="font-size:13px;font-weight:700;line-height:1.7">أنت حاكم المدينة! اعرض قانوناً على النواب، ولإقناعهم بالتصويت بـ«موافقة» لازم تكسب <b>مناظرة البرلمان</b>: 3 أسئلة إنجليزي، وتحتاج إجابتين صحيحتين على الأقل (أغلبية). القانون الناجح يسري '+REP_LAW_DAYS+' أيام.</div></div>'+
    '<div class="h-sec">القوانين السارية: '+active.length+' من '+(built?Math.min(3,R.lv.parl):0)+'</div>'+
    '<div class="rep-laws">'+laws+'</div>';
}
function repPropose(id){
  var law=REP_LAWS.filter(function(l){return l.id===id})[0];if(!law)return;
  var blk=repLawBlock(law);if(blk){sfxBad(true);rmsg(blk);return}
  if(S.coins<law.cost){sfxBad(true);rmsg('محتاج '+law.cost+' عملة رسوم لعقد جلسة المجلس');return}
  S.coins-=law.cost;save();
  repQuiz({n:3,ic:'🗳️',title:'مناظرة البرلمان',sub:law.n+' — أقنع النواب بإجابتين صحيحتين على الأقل',
    end:function(ok){
      var pass=ok>=2,pct={3:0.88,2:0.64,1:0.38,0:0.15}[ok]||0.15,R=rep(),se=repSeats(),yes=Math.round(se.tot*pct);
      if(pass){R.laws[id]=cDay()+REP_LAW_DAYS;addPts(40)}
      else{var back=Math.round(law.cost/2);S.coins+=back}
      REP_CACHE=null;save();if(pass){submit();sfxWin()}else sfxBad(true);
      cityScr('parl');
      repModalOpen('<div class="hd" style="background:linear-gradient(135deg,'+(pass?'#2F6B4A,#1B432C':'#7A3B3B,#4A1C1C')+');border-color:#FFD700;padding:12px"><h1 style="font-size:19px">'+(pass?'موافقة البرلمان ✅':'رفض المجلس القانون ❌')+'</h1><div>'+law.ic+' '+law.n+'</div></div>'+
        '<div class="card" style="text-align:center">'+repHallSvg({pct:pct,bloc:law.bloc})+
          '<div style="font-weight:900;font-size:16px;margin-top:6px"><span style="color:#2F6B4A">موافق: '+yes+'</span> • <span style="color:#B23A3A">معارض: '+(se.tot-yes)+'</span></div>'+
          '<div class="sm" style="margin-top:4px">نتيجة مناظرتك: '+ok+' من 3 إجابات صحيحة</div></div>'+
        '<div class="card row">'+misterImg(pass?'c':'h',48)+'<div class="sp" style="font-size:13.5px;font-weight:700;line-height:1.7">'+(pass?'أقنعت النواب! القانون سارٍ لمدة '+REP_LAW_DAYS+' أيام: '+law.d+' (+40 نقطة ترتيب)':'لم تحصل على الأغلبية. استرجعت نصف الرسوم ('+Math.round(law.cost/2)+' عملة) — راجع الأسئلة وأعد عرض القانون.')+'</div></div>'+
        '<button class="btn" style="font-size:16px" onclick="repModalClose()">تمام</button>');
    }});
}

/* ---------- تبويب «جمهوريتي ومدينتي» في الرئيسية ---------- */
function repHomeTab(){
  try{repRaidCheck()}catch(e){}
  var c=repCalc(),canTax=(S.cTax!==cDay())&&c.coins>0,acts=REP_LAWS.filter(function(l){return repLawOn(l.id)}).length,r=roleInfo();
  return repBarHtml(c)+repBanHtml(c)+
    '<div class="mode-grid">'+
      homeTile('t-city','cityScr(\'map\')','🗺️','الخريطة الحية والمباني',cityRankName()+' • '+c.staff+' موظف')+
      homeTile('t-daily','cityScr(\'eco\')','📊','الضرائب والاقتصاد','ضرائب '+c.tax.r+'% • صافي اليوم +'+c.coins+' 🪙')+
      homeTile('t-room','cityScr(\'parl\')','🏛️','مجلس الشعب والقوانين',acts?acts+' قانون سارٍ':'اعرض قانوناً واكسب المناظرة')+
      homeTile('t-spk','cityScr(\'pvp\')','🚨','رادار المطاردات والغارات','بشخصية '+r.ic+' '+r.n)+
      homeTile('t-psg','cityScr(\'res\')','🔬','مركز الأبحاث',REP_TECH.filter(function(t){return repTechOn(t.id)}).length+' من '+REP_TECH.length+' أبحاث مكتملة',1)+
      homeTile('t-sb','cityScr(\'def\')','🛡️','الدفاع والدبلوماسية','قوة الدفاع '+c.def+' • '+c.treaties+' معاهدة',1)+
    '</div>'+
    (canTax?'<button class="btn" style="background:linear-gradient(135deg,#C9973F,#8A5A1E);border-color:#FFE9B8;font-size:15px" onclick="claimCityTax()">💰 استلم خزينة اليوم: +'+c.coins+' عملة و+'+c.pts+' نقطة</button>':'');
}

/* ==========================================================================
   v8 — طبقة إضافية: عدّاد شحن القلوب، عدالة الدرجات وتقرير الشفافية،
   صندوق الأكواد الملكي، وحوش SVG متحركة ومشهد سحق الزعيم، مجلس المستشارين
   الأربعة، دليل الجمهورية، مركز الأبحاث، سور المدينة والجيش والمعاهدات.
   حالة الجمهورية الجديدة (tech / tr / raid…) محفوظة داخل S.city.rep فتدخل
   تلقائياً في الحفظ السحابي دون تغيير بنية qd_v2.
   ========================================================================== */

/* ---------- ١) القلوب: عدّاد شحن ساعتين ---------- */
var HP_CD=2*3600*1000;
function fmtCd(ms){ms=Math.max(0,ms);var s=Math.ceil(ms/1000),h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;function z(n){return(n<10?'0':'')+n}return z(h)+':'+z(m)+':'+z(x)}
function hpCdTxt(){return fmtCd((S.hpWaitUntil||0)-Date.now())}
function hpLocked(){return !(S.dhp>0)&&Date.now()<(S.hpWaitUntil||0)}
function hpNorm(){if(!(S.dhp>0)){if(!(S.hpWaitUntil>0))S.hpWaitUntil=Date.now()+HP_CD}else if(S.hpWaitUntil)S.hpWaitUntil=0}
var _save8=save;
save=function(){try{hpNorm()}catch(e){}_save8()};
function hpTick(){
  try{
    if(!S||!S.stage)return;
    if(!(S.dhp>0)){
      if(!(S.hpWaitUntil>0))save();
      else if(Date.now()>=S.hpWaitUntil){
        S.dhp=1;S.hpWaitUntil=0;save();
        showToast('❤️ اتشحن لك قلب مجاني! ارجع كمّل المغامرة');
        try{ding()}catch(e){}
        if(app.querySelector('.hp-lock'))home();
        return;
      }
    }
    var t=hpCdTxt(),els=document.querySelectorAll('.hp-cd');
    for(var i=0;i<els.length;i++)els[i].textContent=t;
  }catch(e){}
}
setInterval(hpTick,1000);
function hpLockCardHtml(){
  return '<div class="card hp-lock">'+
    '<div>⏳ قلوبك خلصت! هيتم شحن قلب مجاني بعد: <span class="hp-cd">'+hpCdTxt()+'</span><br><span style="font-size:12.5px;font-weight:700">(أو اشحنهم فوراً بكود هدية من مستر عبدالرحمن 🎁)</span></div>'+
    '<button class="btn key-glow" onclick="giftScr()">🔑 معاك كود من مستر عبدالرحمن؟ اكسر وقت الانتظار واشحن قلوبك فوراً!</button>'+
    '<div style="font-size:11.5px;font-weight:700;opacity:.92">في الانتظار تقدر تلعب بدون قلوب: تحدي النجاة ⏱️ • الحلبة اليومية 🎯 • مختبر المهارات 🧠 • جمهوريتك 🏙️</div>'+
  '</div>';
}
/* جولة التصحيح ترجّع قلباً واحداً كحد أقصى كل ساعتين، ولا ترجّع شيئاً أثناء عدّاد الشحن */
function revHeartWait(){var w=(S.lastRevHeartAt||0)+HP_CD-Date.now();return w>0?w:0}
function revHeartGrant(){
  if(S.dhp>=3)return {ok:0,msg:'قلوبك كاملة ❤️❤️❤️ — عاش على مراجعة أخطائك!'};
  if(hpLocked())return {ok:0,msg:'⏳ قلوبك في فترة الشحن: القلب المجاني هيرجع بعد '+hpCdTxt()+' (أو اشحن فوراً بكود هدية 🎁)'};
  var w=revHeartWait();
  if(w>0)return {ok:0,msg:'⏳ جولة التصحيح بترجّع قلب مرة واحدة كل ساعتين — المرة الجاية بعد '+fmtCd(w)};
  S.dhp++;S.lastRevHeartAt=Date.now();
  return {ok:1,msg:'❤️ رجعت قلب لرصيدك اليومي!'};
}
function revHeartReady(){return S.dhp<3&&!hpLocked()&&!revHeartWait()}

/* ---------- ٢) عدالة الدرجات + عدادات الشفافية ---------- */
function statSolved(helped){S.statsOk=(S.statsOk||0)+1;if(helped)S.statsOkHelp=(S.statsOkHelp||0)+1}
function markHelp(pet){
  if(G)G.usedHelpThisQ=true;
  if(pet)S.statsPet=(S.statsPet||0)+1;else S.statsHelp=(S.statsHelp||0)+1;
  save();
}
function transData(){
  var ok=S.statsOk||0,hp=Math.min(ok,S.statsOkHelp||0);
  return {ok:ok,helped:hp,solo:ok>0?Math.round((ok-hp)/ok*100):null,help:S.statsHelp||0,pet:S.statsPet||0,fixed:S.statsRevFixed||0,left:(S.mis||[]).length};
}
function transParentHtml(){
  var t=transData();
  function cell(v,l,s){return '<div><b>'+v+'</b><span>'+l+'</span>'+s+'</div>'}
  return '<div class="pr-sec">🔍 تقرير الشفافية والاعتماد على النفس (لولي الأمر)</div>'+
    '<div class="pr-tr">'+
      cell(t.solo===null?'—':t.solo+'%','نسبة الحل بمجهوده الذاتي',t.ok?('أجاب '+(t.ok-t.helped)+' سؤالاً صحيحاً من '+t.ok+' دون أي مساعدة أو تلميح من المرافق.'):'تُحسب من الإجابات الصحيحة المسجلة بدءاً من هذا الإصدار.')+
      cell(t.help,'مرات استخدام المساعدات','حذف إجابتين / +5 ثوانٍ / تلميح تركيب الجمل / كشاف القطعة. السؤال المُجاب بمساعدة يُمنح 50% فقط من العملات والنقاط.')+
      cell(t.pet,'مرات الاستعانة بالمرافق الذكي','المرافق (🦉 / 🐱 / 🦊 / 🐉) يتدخل مرة واحدة على الأكثر في الجولة، وسؤاله يُحسب بنصف الدرجة.')+
      cell(t.fixed,'تفاعل تصحيح الأخطاء','✅ صحّح '+t.fixed+' خطأ من أخطائه السابقة • ومتبقي '+t.left+' خطأ في قائمة المراجعة')+
    '</div>';
}
function transCardHtml(){
  var t=transData();
  function kv(l,v){return '<div class="rep-kv"><span class="sp">'+l+'</span><b>'+v+'</b></div>'}
  return '<div class="card"><div class="tag" style="background:#1E3C72">🔍 تقرير الشفافية والاعتماد على النفس (لولي الأمر)</div><div style="margin-top:6px">'+
    kv('💪 نسبة الحل بمجهوده الذاتي',t.solo===null?'لسه بتتحسب':t.solo+'% ('+(t.ok-t.helped)+' من '+t.ok+')')+
    kv('💡 مرات استخدام المساعدات (حذف إجابتين / +5 ثواني / التلميح / كشاف القطعة)',t.help)+
    kv('🐾 مرات الاستعانة بالمرافق الذكي (🦉/🐱/🦊/🐉)',t.pet)+
    kv('🛠️ تفاعل تصحيح الأخطاء','صحّح '+t.fixed+' • متبقي '+t.left)+
  '</div><div class="sm" style="margin-top:6px;font-size:11px;line-height:1.7">السؤال اللي بتستخدم فيه مساعدة أو المرافق بياخد نص العملات والنقاط — حلّ بمجهودك تكسب الدرجة كاملة ١٠٠٪ ⚖️</div></div>';
}

/* ---------- ٣) صندوق الكنز الملكي ومضاعف الأكواد ---------- */
var VAULT_M=[
  {n:1,t:'شحن قلوب فوري ❤️ + 150 عملة'},
  {n:3,t:'إطار VIP ذهبي + وسام «صائد الأكواد 🔑» + 500 عملة'},
  {n:5,t:'شخصية «الجنرال الملكي 🎖️» السرية + 1000 عملة'}
];
function vaultHas(n){return Array.isArray(S.vault)&&S.vault.indexOf(n)>=0}
function vaultCheck(){
  S.vault=Array.isArray(S.vault)?S.vault:[];S.bdg=S.bdg||[];
  var cnt=(S.gifts||[]).length,out=[];
  VAULT_M.forEach(function(m){
    if(cnt<m.n||S.vault.indexOf(m.n)>=0)return;
    S.vault.push(m.n);
    if(m.n===1){S.dhp=3;S.coins+=150;out.push('🔓 كنز الكود الأول: شحن القلوب بالكامل ❤️❤️❤️ + 150 عملة')}
    else if(m.n===3){
      if(S.bdg.indexOf('b_code3')<0){S.bdg.push('b_code3');S.coins+=500;addPts(250);if(!S.eqBdg)S.eqBdg='b_code3'}
      out.push('🔓 كنز الـ 3 أكواد: إطار VIP ذهبي 👑 + وسام «صائد الأكواد 🔑» + 500 عملة');
    }else{S.coins+=1000;out.push('🔓 كنز الـ 5 أكواد: شخصية «الجنرال الملكي 🎖️» السرية (من «وظيفتي» في جمهوريتك) + 1000 عملة')}
  });
  if(out.length)save();
  return out;
}
function vaultHtml(compact){
  var cnt=(S.gifts||[]).length,nxt=null;
  VAULT_M.forEach(function(m){if(!nxt&&cnt<m.n)nxt=m});
  var cells=VAULT_M.map(function(m){var on=cnt>=m.n;return '<div class="vault-m'+(on?' on':'')+'"><b>'+(on?'✅':'🔒')+' '+m.n+' '+(m.n===1?'كود':'أكواد')+'</b>'+m.t+'</div>'}).join('');
  return '<div class="vault">'+
    '<div class="row"><div class="sp">'+
      '<div class="vault-t">🔥 صندوق الكنز الملكي ومضاعف الأكواد <span style="font-size:11px;opacity:.9">(VIP Code Vault)</span></div>'+
      '<div style="font-size:12px;font-weight:700;margin-top:2px">🎁 عداد جوائز الأكواد: <b style="color:#FFD700;font-size:15px">'+cnt+'</b> كود'+(nxt?' • باقي '+(nxt.n-cnt)+' للكنز الجاي!':' • فتحت كل كنوز الصندوق 👑')+'</div>'+
    '</div>'+(compact?'<button class="adv-go" onclick="giftScr()">🔑 اكتب كود</button>':'')+'</div>'+
    '<div class="vault-ms">'+cells+'</div>'+
    (compact?'':'<div style="font-size:11.5px;font-weight:700;margin-top:8px;line-height:1.7">اطلب الأكواد السرية من مستر عبدالرحمن في السنتر، أو دوّر عليها جوه فيديوهات Grammora و EngliFocus! كل كود جديد بيقرّبك من الكنز اللي بعده.</div>')+
  '</div>';
}
function goldRuleHtml(){
  return '<div class="gold-rule" onclick="lessonHubScr()">💡 إزاي تسيطر وتتصدر؟ ١. اسمع الكلمات والشرح 🎥 ⬅️ ٢. حل أسئلة واجمع عملات ونقاط 100% ⚔️ ⬅️ ٣. ارجع لمدينتك وطوّر مصانعك وجيشك 🏙️🛡️!</div>';
}
/* اسم الوظيفة المُرسل للسحابة: «الجنرال» يظهر لباقي اللاعبين (والنسخ الأقدم) كضابط */
function pubRole(){return S.role==='general'?'police':(S.role||'police')}

/* ---------- ٤) وحوش الخيال المتحركة (SVG متعدد الطبقات) ---------- */
var MON_SEQ=0;
var MON_DEF=[
  {c1:'#A5D66B',c2:'#2E6B1A',ol:'#16330C',gl:'#D4FF3A',fy:6},   /* وحش الغابة */
  {c1:'#B9A2EA',c2:'#3B2478',ol:'#1B0F3F',gl:'#FF3B5C',fy:8},   /* وحش الكهف */
  {c1:'#FF9A5C',c2:'#7A1C0C',ol:'#3A0A04',gl:'#FFC400',fy:10},  /* عملاق البركان */
  {c1:'#C9EEFF',c2:'#1B63C4',ol:'#0A2A5E',gl:'#3DF5FF',fy:0},   /* تنين الجليد */
  {c1:'#9FB3C0',c2:'#27343D',ol:'#0E151A',gl:'#FFEA00',fy:8},   /* زعيم الرعد */
  {c1:'#6A6282',c2:'#16111F',ol:'#05030A',gl:'#FF2D4A',fy:2,slit:1}, /* فارس الظلام */
  {c1:'#7DF7C0',c2:'#056B5C',ol:'#02332B',gl:'#F08CFF',fy:10},  /* وحش الفضاء */
  {c1:'#D9A0E8',c2:'#4B1591',ol:'#1E0638',gl:'#FFD700',fy:12}   /* إمبراطور الوحوش */
];
function fantasyMonster(lv,boss,w){
  var t=Math.max(0,Math.min(7,Math.floor(((Number(lv)||1)-1)/5))),d=MON_DEF[t],u='mg'+(++MON_SEQ),G1='url(#'+u+')',ol=d.ol,gl=d.gl;
  var st=' stroke="'+ol+'" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"',back='',body='';
  function mir(s){return s+'<g transform="translate(200 0) scale(-1 1)">'+s+'</g>'}
  if(t===0){
    back=mir('<path d="M56 66L40 22L76 52Z" fill="#F1E3B0"'+st+'/>')+mir('<ellipse cx="30" cy="104" rx="14" ry="20" fill="'+d.c2+'"'+st+'/>');
    body='<path d="M32 180C12 112 44 48 100 48S188 112 168 180Z" fill="'+G1+'"'+st+'/><ellipse cx="100" cy="162" rx="40" ry="15" fill="rgba(255,255,255,.2)"/>'+
      '<path d="M84 50C86 36 96 34 100 44C104 34 114 36 116 50Z" fill="#4CAF50"'+st+'/>'+
      '<circle cx="50" cy="150" r="6" fill="rgba(0,0,0,.14)"/><circle cx="152" cy="140" r="8" fill="rgba(0,0,0,.14)"/><circle cx="146" cy="164" r="4" fill="rgba(0,0,0,.14)"/>';
  }else if(t===1){
    back=mir('<path class="mon-wing" d="M60 100L6 58L18 96L2 110L22 120L10 142L62 130Z" fill="'+d.c2+'"'+st+'/>')+mir('<path d="M64 70L54 26L90 56Z" fill="'+d.c1+'"'+st+'/>');
    body='<ellipse cx="100" cy="118" rx="56" ry="60" fill="'+G1+'"'+st+'/><ellipse cx="100" cy="160" rx="28" ry="12" fill="rgba(255,255,255,.16)"/>'+mir('<path d="M76 174L70 190L88 184Z" fill="'+d.c2+'"'+st+'/>');
  }else if(t===2){
    back='<path class="mon-flame" d="M62 62C50 40 72 34 66 10C84 22 90 36 96 16C106 34 120 30 122 8C140 30 148 44 138 62Z" fill="#FFB300" stroke="#E65100" stroke-width="4" stroke-linejoin="round"/><path class="mon-flame" d="M80 62C76 46 90 42 92 30C100 42 110 44 112 30C122 44 124 52 120 62Z" fill="#FFF176"/>';
    body='<path d="M30 182L22 122L42 74L74 54H126L158 74L178 122L170 182Z" fill="'+G1+'"'+st+'/>'+
      '<g class="mon-glow" fill="none" stroke="'+gl+'" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M38 150L50 136L42 120"/><path d="M162 152L150 138L158 118"/><path d="M40 176L52 166"/><path d="M160 176L148 166"/></g>';
  }else if(t===3){
    back=mir('<path class="mon-wing" d="M56 110L4 70L20 104L6 122L28 128L20 150L60 138Z" fill="#E1F5FE"'+st+'/>')+mir('<path d="M66 64L52 14L88 52Z" fill="#E1F5FE"'+st+'/>')+'<path d="M90 54L100 16L110 54Z" fill="#E1F5FE"'+st+'/>';
    body='<path d="M38 180C20 128 40 60 100 54C160 60 180 128 162 180Z" fill="'+G1+'"'+st+'/><ellipse cx="100" cy="146" rx="42" ry="28" fill="#E1F5FE" stroke="'+ol+'" stroke-width="3"/>'+mir('<circle cx="90" cy="124" r="3" fill="'+ol+'"/>')+
      '<g class="mon-glow" fill="#fff"><path d="M36 56l3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/><path d="M168 40l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/><path d="M180 96l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/></g>';
  }else if(t===4){
    back=mir('<path class="mon-bolt" d="M26 146L40 164L32 166L46 190L20 170L30 168Z" fill="#FFEA00" stroke="#F57F17" stroke-width="2"/>')+mir('<path d="M70 66L62 28L78 46L84 20L92 62Z" fill="#FFEA00"'+st+'/>');
    body='<path d="M36 180C12 174 12 138 32 132C18 106 42 82 64 92C64 60 108 44 128 70C152 54 184 78 172 106C194 116 192 152 168 160C172 176 152 186 136 180Z" fill="'+G1+'"'+st+'/>'+
      '<path class="mon-bolt" style="animation-delay:.5s" d="M150 84L162 84L154 98L166 98L146 120L152 104L142 104Z" fill="#FFEA00" stroke="#F57F17" stroke-width="2"/>';
  }else if(t===5){
    back='<path d="M26 188L46 92H154L174 188Z" fill="#6D1020"'+st+'/>'+mir('<path d="M50 86C22 78 16 46 30 26C36 52 48 62 64 68Z" fill="#CFD8DC"'+st+'/>')+'<path class="mon-flame" d="M100 42C90 22 102 8 120 10C110 18 110 30 114 42Z" fill="#E53935"'+st+'/>';
    body='<path d="M44 180V98C44 62 70 42 100 42S156 62 156 98V180Z" fill="'+G1+'"'+st+'/><rect x="54" y="88" width="92" height="36" rx="12" fill="#05030A" stroke="'+d.c1+'" stroke-width="3"/>'+mir('<path d="M56 150V174M66 146V176" stroke="'+ol+'" stroke-width="4" stroke-linecap="round"/>');
  }else if(t===6){
    back=mir('<path d="M78 58Q66 32 54 24" fill="none"'+st+'/><circle class="mon-glow" cx="54" cy="22" r="8" fill="'+gl+'" stroke="'+ol+'" stroke-width="3"/>')+mir('<path d="M52 168Q40 182 46 194M72 176Q66 190 74 196" fill="none" stroke="'+d.c2+'" stroke-width="9" stroke-linecap="round"/>');
    body='<path d="M36 150C28 92 58 52 100 52S172 92 164 150C164 172 140 186 100 186S36 172 36 150Z" fill="'+G1+'"'+st+'/>'+
      '<circle class="mon-glow" cx="100" cy="76" r="14" fill="'+gl+'" opacity=".5"/><circle cx="100" cy="76" r="9" fill="#fff" stroke="'+ol+'" stroke-width="3"/><circle cx="100" cy="77" r="4" fill="'+ol+'"/>'+
      '<circle cx="48" cy="140" r="7" fill="rgba(255,255,255,.25)"/><circle cx="154" cy="150" r="5" fill="rgba(255,255,255,.25)"/><circle cx="148" cy="126" r="3" fill="rgba(255,255,255,.25)"/>';
  }else{
    back='<circle class="mon-aura" cx="100" cy="112" r="94" fill="none" stroke="#FFD700" stroke-width="3" stroke-dasharray="10 12" opacity=".85"/>'+
      '<path d="M12 192L40 98H160L188 192Z" fill="#8E1B3A"'+st+'/>'+mir('<path d="M14 190L41 100" fill="none" stroke="#FFD700" stroke-width="3" stroke-linecap="round"/>')+
      mir('<path d="M54 76C30 70 20 44 30 24C40 46 52 54 68 60Z" fill="#F1E3B0"'+st+'/>')+mir('<path d="M38 118L8 102L32 142Z" fill="'+d.c2+'"'+st+'/>');
    body='<path d="M36 186C20 122 44 56 100 56S180 122 164 186Z" fill="'+G1+'"'+st+'/>'+
      '<path d="M62 62L56 26L78 44L100 16L122 44L144 26L138 62Z" fill="#FFD700" stroke="#8A5A1E" stroke-width="4" stroke-linejoin="round"/><circle cx="100" cy="36" r="5" fill="#E53935"/><circle cx="72" cy="46" r="4" fill="#29B6F6"/><circle cx="128" cy="46" r="4" fill="#66BB6A"/>';
  }
  if(boss&&t<7)back='<circle class="mon-aura" cx="100" cy="112" r="95" fill="none" stroke="'+gl+'" stroke-width="2.5" stroke-dasharray="4 14" opacity=".8"/>'+back;
  /* الوجه: أربع حالات تتبدل بالـ CSS (normal / hit / angry / win) */
  var mf='#4A0D12',ms=d.slit?gl:ol,eyeN,eyeA;
  var sclera=mir('<ellipse cx="78" cy="100" rx="15" ry="16" fill="#fff" stroke="'+ol+'" stroke-width="3"/>');
  if(d.slit){
    eyeN=mir('<path class="mon-glow" d="M64 98L92 106L66 112Z" fill="'+gl+'"/>');
    eyeA=mir('<path d="M60 92L94 108L62 117Z" fill="#fff"/><path class="mon-glow" d="M63 95L91 108L65 114Z" fill="'+gl+'"/>');
  }else{
    eyeN=mir('<circle class="mon-glow" cx="78" cy="100" r="21" fill="'+gl+'" opacity=".45"/>')+sclera+
      mir('<circle cx="81" cy="103" r="8" fill="'+gl+'" stroke="'+ol+'" stroke-width="2"/><circle cx="82" cy="104" r="3.6" fill="'+ol+'"/><circle cx="78" cy="99" r="2" fill="#fff"/>')+
      mir('<path d="M60 82L94 90" stroke="'+ol+'" stroke-width="6" stroke-linecap="round"/>');
    eyeA=mir('<circle class="mon-glow" cx="78" cy="100" r="24" fill="#FF1744" opacity=".6"/>')+sclera+
      mir('<circle cx="82" cy="104" r="5" fill="#D50000"/><circle cx="82" cy="104" r="2" fill="'+ol+'"/>')+
      mir('<path d="M56 74L96 94" stroke="'+ol+'" stroke-width="8" stroke-linecap="round"/>');
  }
  var fN=eyeN+'<path d="M72 136Q100 154 128 136" fill="none" stroke="'+ms+'" stroke-width="5" stroke-linecap="round"/>'+
      mir('<path d="M80 141L84 153L90 144Z" fill="#fff" stroke="'+ol+'" stroke-width="2" stroke-linejoin="round"/>');
  var fH=mir('<path d="M64 92L90 101L64 110" fill="none" stroke="'+ms+'" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>')+
      '<ellipse cx="100" cy="142" rx="11" ry="13" fill="'+mf+'" stroke="'+ms+'" stroke-width="4"/>'+
      '<path d="M152 62l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="#FFF59D" stroke="'+ol+'" stroke-width="1"/>';
  var fA=eyeA+'<path d="M64 130Q100 120 136 130Q132 166 100 168Q68 166 64 130Z" fill="'+mf+'" stroke="'+ms+'" stroke-width="4" stroke-linejoin="round"/>'+
      '<path d="M70 130L78 142L86 131L94 143L102 131L110 143L118 131L126 142L131 130" fill="#fff" stroke="'+ol+'" stroke-width="1.5" stroke-linejoin="round"/>'+
      '<path d="M84 165L92 155L100 165L108 155L116 165" fill="#fff" stroke="'+ol+'" stroke-width="1.5" stroke-linejoin="round"/>';
  var fW=mir('<path d="M66 90L90 110M90 90L66 110" fill="none" stroke="'+ms+'" stroke-width="6" stroke-linecap="round"/>')+
      '<path d="M72 142Q82 132 92 142T112 142T132 142" fill="none" stroke="'+ms+'" stroke-width="5" stroke-linecap="round"/>'+
      '<path d="M104 144Q112 160 120 146Z" fill="#FF8A80" stroke="'+ol+'" stroke-width="2" stroke-linejoin="round"/>'+
      '<g class="mon-aura" fill="#FFF59D" stroke="'+ol+'" stroke-width="1"><path d="M60 50l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/><path d="M140 50l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/><path d="M100 30l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/></g>';
  return '<svg viewBox="0 0 200 200" width="'+w+'" height="'+w+'" aria-hidden="true"><defs><radialGradient id="'+u+'" cx="38%" cy="30%" r="80%"><stop offset="0" stop-color="'+d.c1+'"/><stop offset="1" stop-color="'+d.c2+'"/></radialGradient></defs>'+
    '<g class="mon-float">'+back+'<g class="mon-body">'+body+
      '<g transform="translate(0 '+d.fy+')"><g class="f-n">'+fN+'</g><g class="f-h">'+fH+'</g><g class="f-a">'+fA+'</g><g class="f-w">'+fW+'</g></g>'+
    '</g></g></svg>';
}
/* مشهد سحق الزعيم (حوالي 2.5 ثانية) ثم استدعاء done() لعرض شاشة النتيجة */
function bossDefeatFx(done){
  var mon=document.getElementById('mon'),ms=document.getElementById('ms'),cn=document.getElementById('cn'),fin=false,ban=null,cv=null;
  function end(){
    if(fin)return;fin=true;
    try{if(ban&&ban.parentNode)ban.parentNode.removeChild(ban);if(cv&&cv.parentNode)cv.parentNode.removeChild(cv)}catch(e){}
    done();
  }
  if(!mon||!ms){setTimeout(end,250);return}
  ban=document.createElement('div');ban.id='vicBan';ban.className='vic-ban';
  ban.textContent='💥 تم سحق الوحش بنجاح! Victory! 🏆';
  var reduce=false;
  try{reduce=!!(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)}catch(e){}
  if(reduce){document.body.appendChild(ban);setTimeout(end,1500);return}
  setTimeout(function(){if(!fin&&document.body.contains(mon))mon.className='mon-die'},380);
  setTimeout(function(){if(!fin)document.body.appendChild(ban)},1150);
  try{
    tone(95,0.4,1.1,'sawtooth',0.2,38);
    [0,0.22,0.44,0.66,0.88].forEach(function(t){noise(0.42+t,0.1,0.18,480+t*700,0.8)});
    setTimeout(function(){if(fin)return;noise(0,0.55,0.3,900,0.5);[1047,1319,1568,2093,2637].forEach(function(f,i){tone(f,0.2+i*0.07,0.2,'triangle',0.15)})},1600);
  }catch(e){}
  try{
    cv=document.createElement('canvas');cv.id='fxCv';document.body.appendChild(cv);
    var dpr=Math.min(2,window.devicePixelRatio||1),W=window.innerWidth,H=window.innerHeight;
    cv.width=W*dpr;cv.height=H*dpr;
    var x=cv.getContext('2d');x.setTransform(dpr,0,0,dpr,0,0);
    var r=ms.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2,R0=Math.max(44,r.width/2);
    var tr=cn?cn.getBoundingClientRect():null,tx=tr?tr.left+tr.width/2:W-40,ty=tr?tr.top+tr.height/2:30;
    var P=[],C=[],B=[],t0=performance.now(),boom=false,nextBolt=380,BOOM=1620;
    var frame=function(now){
      if(fin)return;
      var t=now-t0,i,k;
      x.clearRect(0,0,W,H);
      /* شروخ البرق والنار حول الوحش وهو بيتهز */
      if(t>=nextBolt&&t<BOOM){
        nextBolt=t+100+Math.random()*110;
        var a=Math.random()*6.283,len=R0*(0.9+Math.random()*0.9),pts=[[cx,cy]];
        for(k=1;k<=5;k++){var dd=len*k/5,j=(Math.random()-0.5)*R0*0.4;pts.push([cx+Math.cos(a)*dd-Math.sin(a)*j,cy+Math.sin(a)*dd+Math.cos(a)*j])}
        B.push({p:pts,t:t,c:Math.random()<0.5?'#FFF7C2':'#FF9F43'});
        for(k=0;k<4;k++)P.push({x:cx+(Math.random()-0.5)*R0,y:cy+(Math.random()-0.5)*R0,vx:(Math.random()-0.5)*5,vy:-2-Math.random()*4,r:2+Math.random()*2.5,c:(k%2?'#FFB347':'#FFE066'),b:t,l:420});
      }
      x.lineJoin='round';x.lineCap='round';
      for(i=B.length-1;i>=0;i--){
        var bo=B[i],ag=t-bo.t;if(ag>170){B.splice(i,1);continue}
        x.globalAlpha=1-ag/170;x.strokeStyle=bo.c;x.lineWidth=3.2;x.shadowColor='#FFD700';x.shadowBlur=14;
        x.beginPath();x.moveTo(bo.p[0][0],bo.p[0][1]);for(k=1;k<bo.p.length;k++)x.lineTo(bo.p[k][0],bo.p[k][1]);x.stroke();
      }
      x.shadowBlur=0;
      /* الانفجار: جزيئات ذهبية + عملات تطير لعدّاد العملات */
      if(!boom&&t>=BOOM){
        boom=true;
        var cols=['#FFD700','#FFE066','#FFF7C2','#FF9F43','#FFFFFF'];
        for(k=0;k<72;k++){var an=Math.random()*6.283,sp=3+Math.random()*9;P.push({x:cx,y:cy,vx:Math.cos(an)*sp,vy:Math.sin(an)*sp-2,r:2+Math.random()*4,c:cols[k%cols.length],b:t,l:620+Math.random()*320})}
        for(k=0;k<16;k++){var a2=Math.random()*6.283,s2=4+Math.random()*7;C.push({x:cx,y:cy,vx:Math.cos(a2)*s2,vy:Math.sin(a2)*s2-3,b:t,dl:k*22,hit:0})}
        x.globalAlpha=1;x.fillStyle='rgba(255,244,190,.55)';x.fillRect(0,0,W,H);
      }
      for(i=P.length-1;i>=0;i--){
        var p=P[i],pa=t-p.b;if(pa>p.l){P.splice(i,1);continue}
        p.x+=p.vx;p.y+=p.vy;p.vy+=0.22;p.vx*=0.985;
        x.globalAlpha=Math.max(0,1-pa/p.l);x.fillStyle=p.c;x.beginPath();x.arc(p.x,p.y,p.r,0,6.283);x.fill();
      }
      for(i=0;i<C.length;i++){
        var c=C[i],ca=t-c.b;if(c.hit)continue;
        if(ca<330+c.dl){c.x+=c.vx;c.y+=c.vy;c.vx*=0.93;c.vy*=0.93}
        else{
          if(c.sx===undefined){c.sx=c.x;c.sy=c.y}
          var q=Math.min(1,(ca-330-c.dl)/360),e=q*q;
          c.x=c.sx+(tx-c.sx)*e;c.y=c.sy+(ty-c.sy)*e-Math.sin(q*3.1416)*40;
          if(q>=1){c.hit=1;if(cn){cn.classList.remove('cn-pop');void cn.offsetWidth;cn.classList.add('cn-pop')}try{tone(1568+i*40,0,0.06,'sine',0.07)}catch(er){}continue}
        }
        x.globalAlpha=1;x.fillStyle='#E3B03F';x.strokeStyle='#8A6A4A';x.lineWidth=2;
        x.beginPath();x.arc(c.x,c.y,7.5,0,6.283);x.fill();x.stroke();
        x.beginPath();x.arc(c.x,c.y,3.6,0,6.283);x.stroke();
      }
      x.globalAlpha=1;
      if(t<2520)requestAnimationFrame(frame);else end();
    };
    requestAnimationFrame(frame);
  }catch(e){}
  setTimeout(end,2750); /* صمام أمان لو المتصفح أوقف الرسم (تبويب في الخلفية) */
}

/* ---------- ٥) الجمهورية: الأبحاث، الدفاع، المعاهدات، الغارات ---------- */
var REP_TECH=[
  {id:'irr',ic:'💧',n:'بحث الزراعة الذكية',en:'Smart Irrigation',cost:800,d:'يفتح تطوير المزارع والصوامع بعد المستوى 2، ويزيد إنتاج الغذاء +40%.'},
  {id:'auto',ic:'⚙️',n:'بحث الطاقة النظيفة والآلات',en:'Industrial Automation',cost:1500,d:'يفتح مصنع الإلكترونيات وتطوير مصنع النسيج ومحطة الطاقة بعد المستوى 1، ويزيد عائد تصدير المنتجات الصناعية +50%.'},
  {id:'mil',ic:'🏹',n:'بحث التحصينات العسكرية',en:'Military Engineering',cost:1200,d:'يفتح بناء «سور المدينة العظيم 🧱» و«ثكنات الجيش ⚔️».'},
  {id:'law',ic:'📜',n:'بحث الدستور المتقدم',en:'Constitutional Law',cost:1000,d:'يفتح قوانين مجلس الشعب المتقدمة: دعم الصادرات، تشجيع التجارة، والدفاع الوطني.'}
];
var REP_TR_DAYS=7,REP_TR_MAX=2,REP_HIRE_PTS=25,TUT_I=0,DEF_POLL=0;
function repTech(id){return REP_TECH.filter(function(t){return t.id===id})[0]||null}
function repTechOn(id){var R=rep();return !!(R.tech&&R.tech[id])}
/* يرجّع رمز البحث المطلوب قبل بناء/تطوير المبنى من المستوى l، أو '' لو مفيش قفل */
function repTechBlock(id,l){
  var need='';
  if((id==='farm'||id==='silo')&&l>=2)need='irr';
  else if((id==='textile'||id==='power')&&l>=1)need='auto';
  else if(id==='elec')need='auto';
  else if(id==='wall'||id==='barracks')need='mil';
  return (need&&!repTechOn(need))?need:'';
}
/* مكافأة نقاط الترتيب عند البناء/التطوير (سخية: الاستثمار في المدينة يرفع الترتيب) */
function repBuildPts(id,l,cost){
  var b=repB(id),leg=(b&&b.leg&&l<3)?(repLegB(id).pts[l]||0):0;
  return Math.max(leg,Math.min(1500,Math.round((Number(cost)||0)*0.06)+40));
}
function repTreatyGold(t){return 30+3*Math.max(1,Math.min(18,Number(t&&t.lv)||5))}
function repSumLv(R){var L=0;REP_B.forEach(function(b){L+=(R.lv[b.id]||0)});return L}
/* قوة عصابات اللصوص تكبر مع حجم المدينة */
function repRaidBase(R){return Math.round(18+Math.min(47,repSumLv(R)*1.4))}
function repCheapest(){
  var m=1e9;
  REP_B.forEach(function(b){var l=repLv(b.id);if(l<5&&!repTechBlock(b.id,l)){var c=repCost(b.id);if(c>0&&c<m)m=c}});
  return m===1e9?0:m;
}
/* غارة عصابات عشوائية: مرة واحدة يومياً على الأكثر، بعد فترة سماح لبناء الدفاعات */
function repRaidCheck(){
  var R=rep(),d=cDay();
  if(R.raidDay===d)return;
  R.raidDay=d;
  if(repSumLv(R)<5||d-(Number(R.born)||d)<1||d-(Number(R.v8)||d)<2){save();return}
  var h=0,u=String(S.uid||''),i;
  for(i=0;i<u.length;i++)h=(h*31+u.charCodeAt(i))%9973;
  if((h+d*37)%100>=55){save();return}
  REP_CACHE=null;
  var c=repCalcRaw(R),str=repRaidBase(R)+((h+d*13)%13)-6,ok=c.def>=str,hit=(!ok&&S.cTax!==d);
  if(ok){S.coins+=75;R.raidOk=(Number(R.raidOk)||0)+1}
  else if(hit)R.raidHit=d;
  R.raidLog=Array.isArray(R.raidLog)?R.raidLog:[];
  R.raidLog.unshift({d:d,ok:ok?1:0,s:str,f:c.def,hit:hit?1:0});
  if(R.raidLog.length>6)R.raidLog.length=6;
  REP_CACHE=null;save();
  setTimeout(function(){try{if(ok)sfxCoins();else sfxSiren()}catch(e){}},350);
}
function repRaidBanHtml(){
  var R=rep(),x=(R.raidLog||[])[0];
  if(!x||x.d!==cDay())return '';
  if(x.ok)return '<div class="rep-ban gold" style="animation:none">🛡️ '+(x.pvp?'تم صد غارة لاعب على مدينتك!':'تم صد هجوم عصابة اللصوص!')+' السور والجيش حموا 100% من الخزينة — مكافأة صد الهجوم: <b>+75 عملة</b> 🪙 (دفاعك '+x.f+' ضد قوة '+x.s+')</div>';
  return '<div class="rep-ban strike">🚨 غارة لصوص على المدينة! دفاعك ('+x.f+') أضعف من العصابة ('+x.s+')'+(x.hit?' — ضاع 30% من عائد خزينة اليوم.':' — لحسن الحظ كنت استلمت خزينة اليوم قبل الغارة.')+'<br>⚠️ طوّر سور المدينة أو وظّف حراساً لحماية خزينتك من اللصوص.</div>';
}
/* غارات اللاعبين (رادار PvP): لو الدفاع قوي تُصد الغارة وتُمنح مكافأة مرة يومياً */
function repPvpDefense(){
  var last=Number(S.rLogT)||0,mx=last,nw=0;
  (PVP_LOGS||[]).forEach(function(lg){
    var t=(lg&&lg.t&&lg.t.toMillis)?lg.t.toMillis():0;
    if(t>last){if(lg.rRole==='thief')nw++;if(t>mx)mx=t}
  });
  if(mx<=last)return;
  S.rLogT=mx;
  var R=rep(),d=cDay();
  if(nw&&R.pvpDef!==d){
    var c=repCalc(),str=repRaidBase(R);
    if(c.def>=str){
      R.pvpDef=d;S.coins+=75;R.raidOk=(Number(R.raidOk)||0)+1;
      R.raidLog=Array.isArray(R.raidLog)?R.raidLog:[];
      R.raidLog.unshift({d:d,ok:1,s:str,f:c.def,hit:0,pvp:1});
      if(R.raidLog.length>6)R.raidLog.length=6;
      showToast('🛡️ سورك وجيشك صدّوا غارة لاعب على مدينتك! +75 عملة مكافأة صد الهجوم');
    }
  }
  save();
}

/* ---------- مجلس المستشارين الأربعة ---------- */
var REP_ADV={
  eco:{ic:'💰',n:'المستشار الاقتصادي',s:'اقتصاد'},
  edu:{ic:'🎓',n:'مستشار التعليم (مستر عبدالرحمن)',s:'تعليم'},
  res:{ic:'🔬',n:'مستشار الأبحاث والتطوير',s:'أبحاث'},
  def:{ic:'🛡️',n:'المستشار الدبلوماسي والعسكري',s:'دفاع'}
};
function repAdvice(c){
  var R=rep(),d=cDay(),A={},lv=function(id){return R.lv[id]||0},stf=function(id){return R.st[id]||0};
  /* --- الاقتصادي --- */
  var idleB=null,openF=null;
  REP_B.forEach(function(b){if(!idleB&&b.slots&&b.s!=='def'&&lv(b.id)>0&&stf(b.id)<=0)idleB=b});
  ['textile','elec'].forEach(function(id){var b=repB(id);if(!openF&&lv(id)>0&&stf(id)<b.slots*lv(id)&&!repHireBlock(id))openF=b});
  var lawsOn=REP_LAWS.filter(function(l){return !!(R.laws[l.id]&&R.laws[l.id]>d)}).length,cheap=repCheapest();
  if(S.cTax!==d&&c.coins>0)A.eco={p:100,t:'خزينة مدينتك جاهزة! اضغط على «استلم العائد 🪙» لتحصل على عملاتك ونقاطك اليومية فوراً.',b:'استلم العائد 🪙',a:"claimCityTax()"};
  else if(idleB)A.eco={p:90,t:'عندك مبنى بدون موظفين («'+idleB.sn+'»)! اضغط عليه في الخريطة ووظّف عاملاً مجاناً بسؤال إنجليزي ليبدأ الإنتاج.',b:'وظّف الآن 🎤',a:"repBld('"+idleB.id+"')"};
  else if(c.foodR<1)A.eco={p:85,t:'السكان محتاجين غذاء 🌾! طوّر المزارع أو وظّف مزارعين لرفع رضا الشعب.',b:'المزارع 🌾',a:"repBld('farm')"};
  else if(c.strike)A.eco={p:84,t:'إضراب العمال شغال ✊! خفّض الضرائب إلى 5% أو حسّن الغذاء والخدمات ليرجع الإنتاج.',b:'الضرائب ⚖️',a:"cityScr('eco')"};
  else if(!lawsOn)A.eco={p:50,t:'ادخل «🏛️ مجلس الشعب» ومرّر قانوناً جديداً لمضاعفة أرباح ونقاط جمهوريتك!',b:'مجلس الشعب 🏛️',a:"cityScr('parl')"};
  else if(cheap&&S.coins<cheap)A.eco={p:40,t:'العب جولة في الخريطة أو رادار المطاردات لتجمع عملات وتطوّر مبنى جديد!',b:'العب جولة ▶',a:(S.dhp>0?"map()":"survIntro()")};
  else if(openF)A.eco={p:55,t:'وظّف عاملاً في «'+openF.sn+'» لزيادة أرباح التصدير (كل منتج صناعي = 3 عملات).',b:'وظّف عاملاً 👷‍♂️',a:"repBld('"+openF.id+"')"};
  else if(!lv('textile'))A.eco={p:45,t:'ابنِ «مصنع النسيج 🧵» ليحوّل محاصيلك إلى منتجات تُصدَّر بثلاثة أضعاف قيمتها.',b:'المصنع 🧵',a:"repBld('textile')"};
  else A.eco={p:10,t:'اقتصادك مستقر 👏 صافي اليوم +'+c.coins+' عملة. لو رضا الشعب فوق 70% جرّب ضرائب 22%، أو طوّر البنك لزيادة الفوائد.',b:'الاقتصاد 📊',a:"cityScr('eco')"};
  /* --- التعليم (مستر عبدالرحمن) --- */
  var eb='+'+(c.edu/10).toFixed(1)+'%';
  if(!lv('school'))A.edu={p:60,t:'ابنِ «أكاديمية مستر عبدالرحمن 🏫»: كل نقطة في 🧠 مستوى التعليم بتزوّد نقاط ترتيبك من كل أسئلة الإنجليزي!',b:'الأكاديمية 🏫',a:"repBld('school')"};
  else if(stf('school')<=0)A.edu={p:72,t:'الأكاديمية بدون معلمين! وظّف معلماً مجاناً بسؤال إنجليزي ليرتفع 🧠 مستوى التعليم.',b:'وظّف معلماً 👨‍🏫',a:"repBld('school')"};
  else if(c.edu<30)A.edu={p:46,t:'🧠 مستوى التعليم '+c.edu+' = '+eb+' على نقاط ترتيبك. طوّر الأكاديمية أو وظّف معلمين لتوصل 30 وتقدر توظّف مهندسي مصنع الإلكترونيات.',b:'الأكاديمية 🏫',a:"repBld('school')"};
  else if(!lv('uni'))A.edu={p:36,t:'🧠 مستوى التعليم '+c.edu+' = '+eb+' نقاط. ابنِ «جامعة Grammora 🏛️» لرفع التعليم بقوة.',b:'الجامعة 🏛️',a:"repBld('uni')"};
  else A.edu={p:9,t:'🧠 مستوى التعليم '+c.edu+' من 100 = مكافأة دائمة '+eb+' على نقاط الترتيب من كل أسئلة الإنجليزي. استمر يا بطل!',b:'الأكاديمية 🏫',a:"repBld('school')"};
  /* --- الأبحاث --- */
  var order=['mil','irr','auto','law'],nx=null;
  if(lv('farm')>=2||lv('silo')>=2)order=['irr','mil','auto','law'];
  order.forEach(function(k){if(!nx&&!R.tech[k])nx=repTech(k)});
  if(nx)A.res={p:(S.coins>=nx.cost?64:30),t:'ابحث «'+nx.ic+' '+nx.n+'» (🪙 '+nx.cost+' + سؤالان إنجليزي): '+nx.d,b:'مركز الأبحاث 🔬',a:"cityScr('res')"};
  else A.res={p:5,t:'كل الأبحاث الأربعة مكتملة 🎓 مدينتك في قمة التكنولوجيا!',b:'الأبحاث 🔬',a:"cityScr('res')"};
  /* --- الدبلوماسي والعسكري --- */
  var str=repRaidBase(R),openG=(lv('barracks')>0&&stf('barracks')<2*lv('barracks'));
  if(!R.tech.mil)A.def={p:52,t:'مدينتك بدون سور ولا جيش! أنجز «🏹 بحث التحصينات العسكرية» لتبني سور المدينة وتحمي خزينتك من اللصوص.',b:'الأبحاث 🔬',a:"cityScr('res')"};
  else if(!lv('wall'))A.def={p:76,t:'ابنِ «سور المدينة العظيم 🧱» ليصد غارات اللصوص عن خزينتك.',b:'ابنِ السور 🧱',a:"repBld('wall')"};
  else if(c.def<str)A.def={p:82,t:'⚠️ دفاعات المدينة ضعيفة! طوّر سور المدينة أو وظّف حراساً لحماية خزينتك من اللصوص. (الدفاع '+c.def+' والمطلوب '+str+')',b:(lv('barracks')?(openG?'وظّف حراساً 💂‍♂️':'طوّر السور 🧱'):'ابنِ الثكنات ⚔️'),a:(lv('barracks')?(openG?"repBld('barracks')":"repBld('wall')"):"repBld('barracks')")};
  else if(!c.treaties)A.def={p:38,t:'دفاعك قوي 💪 وقّع «🤝 معاهدة تجارة ودفاع مشترك» مع مدينة صديقة لتكسب ذهباً سلمياً كل يوم.',b:'الدبلوماسية 🤝',a:"cityScr('def')"};
  else A.def={p:8,t:'المدينة آمنة 🛡️ (قوة الدفاع '+c.def+') ومعاهداتك التجارية بتدخل +'+c.bTrade+' عملة يومياً.',b:'الدفاع 🛡️',a:"cityScr('def')"};
  var top='eco';
  ['eco','def','res','edu'].forEach(function(k){if(A[k].p>A[top].p)top=k});
  return {A:A,top:top};
}
function repAdvisorHtml(c){
  var r=repAdvice(c),a=r.A[r.top],m=REP_ADV[r.top];
  return '<button class="btn adv-guide" onclick="repTutOpen()">❓ إزاي ألعب وأكسب من مدينتي؟ (دليل الجمهورية خطوة بخطوة)'+(S.cityTutDone?'':' 🎁')+'</button>'+
    '<div class="adv-bar" role="status">'+misterImg('h',40)+
      '<div class="tx"><b>💡 نصيحة المستشار الآن — '+m.ic+' '+m.n+':</b> '+a.t+'</div>'+
      (a.a?'<button class="adv-go" onclick="'+a.a+'">'+a.b+'</button>':'')+
    '</div>'+
    '<div class="adv-row" aria-label="مجلس المستشارين الأربعة">'+['eco','edu','res','def'].map(function(k){
      var x=REP_ADV[k];
      return '<button class="adv-chip'+(r.A[k].p>=70?' al':'')+'" onclick="repCouncil(\''+k+'\')"><span class="i">'+x.ic+'</span><span>مستشار ال'+x.s+'</span></button>';
    }).join('')+'</div>';
}
function repCouncil(focus){
  var c=repCalc(),r=repAdvice(c),R=rep(),done=REP_TECH.filter(function(t){return R.tech[t.id]}).length;
  var info={
    eco:'يتابع الخزينة والضرائب (5% / 12% / 22%) وصادرات المصانع ورصيد العملات.<br>صافي اليوم: <b>+'+c.coins+' 🪙</b> • الضرائب الحالية: <b>'+c.tax.r+'%</b> • رضا الشعب: <b>'+c.appr+'%</b>',
    edu:'يتابع الأكاديمية والجامعة والمعلمين.<br>🧠 مستوى التعليم: <b>'+c.edu+' / 100</b> = مكافأة <b>+'+(c.edu/10).toFixed(1)+'%</b> على نقاط الترتيب من كل أسئلة الإنجليزي.',
    res:'يدير «🔬 مركز الأبحاث»: ادفع عملات وجاوب سؤالين إنجليزي لتفتح مباني وقوانين متقدمة.<br>أبحاث مكتملة: <b>'+done+' من '+REP_TECH.length+'</b>',
    def:'يدير سور المدينة والجيش والمعاهدات مع المدن الأخرى.<br>🛡️ قوة الدفاع: <b>'+c.def+'</b> (قوة أخطر عصابة: '+repRaidBase(R)+') • معاهدات سارية: <b>'+c.treaties+'</b>'
  };
  var keys=['eco','edu','res','def'];
  if(focus&&keys.indexOf(focus)>0){keys.splice(keys.indexOf(focus),1);keys.unshift(focus)}
  var h='<button class="rep-x" onclick="repModalClose()">✕ إغلاق</button>'+
    '<div class="hd" style="background:linear-gradient(135deg,#1E3C72,#2A5298);border-color:#FFD700;padding:12px"><h1 style="font-size:19px">🧭 مجلس المستشارين الأربعة</h1><div>كل مستشار بيقولك أحسن خطوة دلوقتي في تخصصه</div></div>';
  keys.forEach(function(k){
    var m=REP_ADV[k],a=r.A[k];
    h+='<div class="card" style="'+(k===r.top?'border-color:#C9973F;border-width:3px':'')+'">'+
      '<div class="row" style="align-items:flex-start">'+(k==='edu'?misterImg('c',44):'<div style="font-size:34px;line-height:1.1;flex:none">'+m.ic+'</div>')+
        '<div class="sp"><div style="font-weight:900;font-size:15px">'+m.ic+' '+m.n+(k===r.top?' <span class="sm">• الأولوية الآن</span>':'')+'</div>'+
        '<div class="sm" style="line-height:1.7;margin-top:2px">'+info[k]+'</div></div></div>'+
      '<div style="font-size:13.5px;font-weight:800;line-height:1.75;margin-top:8px">💡 '+a.t+'</div>'+
      (a.a?'<button class="btn t" style="width:100%;margin-top:8px;font-size:14px;min-height:40px;padding:6px" onclick="repModalClose();'+a.a+'">'+a.b+'</button>':'')+
    '</div>';
  });
  h+='<button class="btn" style="font-size:14px;font-family:\'Cairo\',sans-serif;font-weight:900" onclick="repTutOpen()">❓ دليل الجمهورية خطوة بخطوة</button>';
  repModalOpen(h);
}

/* ---------- دليل الجمهورية خطوة بخطوة ---------- */
var REP_TUT=[
  {ic:'🏗️🌾🏠',t:'الخطوة ١: ابنِ مبانيك على الخريطة 🏗️',d:'القاعدة الذهبية: <b>حل أسئلة إنجليزي ⬅️ اجمع عملات ⬅️ ابنِ مدينتك</b>.<br>اضغط على أي مبنى في الخريطة الحية يفتح لك لوحة التحكم بتاعته، ومنها تبنيه أو تطوّره. ابدأ بـ<b>المزرعة 🌾</b> عشان الغذاء و<b>الحي السكني 🏠</b> عشان عدد السكان.'},
  {ic:'👨‍🌾👷‍♂️👨‍🏫',t:'الخطوة ٢: وظّف الموظفين والعمال مجاناً بأسئلة الإنجليزي',d:'كل مبنى محتاج موظفين عشان يشتغل بكفاءة 100% (المبنى من غير موظفين إنتاجه صفر!).<br>🤫 <b>السر:</b> اضغط «🎤 مقابلة توظيف» وجاوب <b>سؤال إنجليزي واحد</b> صح = موظف جديد <b>مجاناً</b> ومعاه نقاط ترتيب!'},
  {ic:'💰😊',t:'الخطوة ٣: اجمع الضرائب وعوائد الخزينة كل يوم 💰',d:'زرار <b>«استلم العائد 🪙»</b> بيديك كل يوم عملات ونقاط ترتيب أسبوعية مجاناً.<br>ومن «📊 الضرائب والاقتصاد» اختار نسبة الضرائب (5% / 12% / 22%): ضرائب أعلى = ذهب أكتر لكن <b>رضا الشعب 😊</b> بيقل، وضرائب أقل = شعب سعيد وسكان بيزيدوا.'},
  {ic:'🏛️🚨',t:'الخطوة ٤: مجلس الشعب ورادار المطاردات 🏛️🚨',d:'في «🏛️ مجلس الشعب» اعرض قانوناً واكسب <b>مناظرة من 3 أسئلة</b> (إجابتين صح على الأقل)، والقانون يقوّي المدينة كلها 3 أيام.<br>وفي «🚨 رادار اللاعبين» طارد اللصوص أو نفّذ مهمة وظيفتك واكسب جوائز كبيرة!'},
  {ic:'🔬💧⚙️',t:'الخطوة ٥: مركز الأبحاث والتكنولوجيا 🔬',d:'من «🔬 مركز الأبحاث» ادفع عملات وجاوب <b>سؤالين إنجليزي</b> لتفتح تكنولوجيا جديدة: الزراعة الذكية (+40% غذاء)، الآلات (+50% أرباح المصانع)، التحصينات العسكرية، والدستور المتقدم.'},
  {ic:'🧱💂‍♂️🤝',t:'الخطوة ٦: السور والجيش والدبلوماسية 🛡️',d:'ابنِ <b>سور المدينة العظيم 🧱</b> ووظّف <b>حراساً 💂‍♂️</b> في الثكنات: لو «🛡️ قوة الدفاع» قوية الغارات بتتصد تلقائياً وتاخد <b>+75 عملة</b>!<br>ووقّع «🤝 معاهدة تجارة ودفاع مشترك» مع مدينة صديقة (3 أسئلة) لتكسب ذهباً كل يوم.'}
];
function repTutOpen(i){TUT_I=Math.max(0,Math.min(REP_TUT.length-1,Number(i)||0));repTutShow()}
function repTutNav(d){TUT_I=Math.max(0,Math.min(REP_TUT.length-1,TUT_I+d));try{tone(d>0?700:520,0,0.07,'triangle',0.1)}catch(e){}repTutShow()}
function repTutShow(){
  var s=REP_TUT[TUT_I],n=REP_TUT.length,last=(TUT_I===n-1),first=!S.cityTutDone,dots='',i;
  for(i=0;i<n;i++)dots+='<i'+(i===TUT_I?' class="on"':'')+'></i>';
  repModalOpen('<button class="rep-x" onclick="repModalClose()">✕ إغلاق</button>'+
    '<div class="hd" style="background:linear-gradient(135deg,#1E3C72,#2A5298);border-color:#FFD700;padding:12px"><h1 style="font-size:19px">🧭 دليل الجمهورية خطوة بخطوة</h1><div>مع مستشار الجمهورية — مستر عبدالرحمن</div></div>'+
    '<div class="tut-dots">'+dots+'</div>'+
    '<div class="tut-art">'+s.ic+'</div>'+
    '<div class="card"><div class="tag g">'+s.t+'</div><div class="row" style="align-items:flex-start;margin-top:8px">'+misterImg('c',48)+'<div class="sp tut-step">'+s.d+'</div></div></div>'+
    '<div class="row" style="gap:8px">'+
      (TUT_I>0?'<button class="btn t" style="flex:1;font-size:15px" onclick="repTutNav(-1)">➡️ السابق</button>':'')+
      (last
        ? '<button class="btn" style="flex:2;font-size:14px;font-family:\'Cairo\',sans-serif;font-weight:900;line-height:1.6;background:linear-gradient(135deg,#2F6B4A,#1B432C);border-color:#FFD700" onclick="repTutDone()">'+(first?'🎉 استلم +100 عملة ذهبية هدية تأسيس الجمهورية':'✅ تمام، يلا نبني!')+'</button>'
        : '<button class="btn" style="flex:2;font-size:15px" onclick="repTutNav(1)">التالي ⬅️ ('+(TUT_I+1)+'/'+n+')</button>')+
    '</div>');
}
function repTutDone(){
  var first=!S.cityTutDone;
  if(first){S.cityTutDone=1;S.coins+=100;save();try{sfxChest()}catch(e){}}
  repModalClose();
  if(first)showToast('🎉 +100 عملة ذهبية هدية تأسيس الجمهورية!');
  if(NAV_ACT==='city')cityScr();
}

/* ---------- مركز الأبحاث ---------- */
function repResHtml(c){
  var R=rep(),done=REP_TECH.filter(function(t){return R.tech[t.id]}).length;
  var cards=REP_TECH.map(function(t){
    var on=!!R.tech[t.id];
    return '<div class="card rep-law'+(on?' on':'')+'">'+
      '<div class="hdr"><span class="ic">'+t.ic+'</span><div class="sp" style="flex:1"><div style="font-weight:900;font-size:14.5px">'+t.n+' <span class="sm" style="direction:ltr;display:inline-block">('+t.en+')</span></div><div class="sm">'+t.d+'</div></div></div>'+
      (on
        ? '<div class="tag g">✅ تم البحث — التأثير مفعّل دائماً</div>'
        : '<div class="sm" style="font-size:11px">التكلفة: 🪙 '+t.cost+' + اختبار بحثي من سؤالين إنجليزي (مطلوب إجابتان صحيحتان)</div>'+
          '<button class="btn" style="font-size:14px;min-height:40px;padding:6px" onclick="repResearch(\''+t.id+'\')">🔬 ابدأ البحث</button>')+
    '</div>';
  }).join('');
  return '<div class="card row" style="align-items:flex-start"><div style="font-size:36px;line-height:1.1;flex:none">🔬</div><div class="sp" style="font-size:13px;font-weight:700;line-height:1.7"><b>مستشار الأبحاث والتطوير:</b> كل بحث بيفتح مباني أو قوانين متقدمة وبيدّي مدينتك قوة دائمة. موّل البحث بالعملات ثم اجتز <b>الاختبار البحثي (سؤالان إنجليزي)</b>. لو لم تنجح تسترجع نصف التكلفة وتعيد المحاولة.</div></div>'+
    '<div class="h-sec">الأبحاث المكتملة: '+done+' من '+REP_TECH.length+'</div>'+
    '<div class="rep-laws">'+cards+'</div>';
}
function repResearch(id){
  var T=repTech(id),R=rep();
  if(!T||R.tech[id])return;
  if(S.coins<T.cost){sfxBad(true);rmsg('محتاج '+T.cost+' عملة لتمويل البحث — جاوب أسئلة أكتر واجمع ذهب!');return}
  S.coins-=T.cost;save();
  repQuiz({n:2,ic:'🔬',title:'اختبار بحثي: '+T.n,sub:'جاوب السؤالين صح ليكتمل البحث',
    end:function(ok){
      var pass=ok>=2,R2=rep(),back=Math.round(T.cost/2);
      if(pass){R2.tech[id]=1;addPts(60)}else S.coins+=back;
      REP_CACHE=null;save();
      if(pass){submit();sfxWin()}else sfxBad(true);
      cityScr('res');
      repModalOpen('<div class="hd" style="background:linear-gradient(135deg,'+(pass?'#2F6B4A,#1B432C':'#7A3B3B,#4A1C1C')+');border-color:#FFD700;padding:12px"><div style="font-size:44px;line-height:1.1">'+T.ic+'</div><h1 style="font-size:19px">'+(pass?'اكتمل البحث ✅':'البحث لم يكتمل ❌')+'</h1><div>'+T.n+'</div></div>'+
        '<div class="card row">'+misterImg(pass?'c':'h',48)+'<div class="sp" style="font-size:13.5px;font-weight:700;line-height:1.7">'+(pass?'مبروك! '+T.d+' (+60 نقطة ترتيب 🏆)':'نتيجتك '+ok+' من 2. استرجعت نصف التكلفة ('+back+' عملة) — راجع الأسئلة وأعد المحاولة.')+'</div></div>'+
        '<button class="btn" style="font-size:16px" onclick="repModalClose()">تمام</button>');
    }});
}

/* ---------- الدفاع والدبلوماسية ---------- */
function repDefPoll(){
  if(DEF_POLL)return;
  var tries=0;
  DEF_POLL=setInterval(function(){
    tries++;
    if(PVP_LIST||tries>10){
      clearInterval(DEF_POLL);DEF_POLL=0;
      if(PVP_LIST&&REP_TAB==='def'&&document.getElementById('repDefBox')&&!document.getElementById('repModal'))cityScr('def');
    }
  },700);
}
function repDefHtml(c){
  var R=rep(),d=cDay(),str=repRaidBase(R),strong=c.def>=str,wl=R.lv.wall||0,bl=R.lv.barracks||0;
  function kv(l,v){return '<div class="rep-kv"><span class="sp">'+l+'</span><b>'+v+'</b></div>'}
  var col=strong?'#2F6B4A':(c.def>=str*0.6?'#C9973F':'#B23A3A');
  function brow(id){
    var b=repB(id),l=repLv(id),tb=repTechBlock(id,l);
    return '<button class="rep-row" onclick="repBld(\''+id+'\')"><span class="ic">'+(l?repIcon(b,l):'🚧')+'</span><span class="sp"><span class="t">'+b.n+'</span><br><span class="s">'+(l?'مستوى '+l+'/5 • '+repBldOut(id,c):(tb?'🔒 يحتاج بحث التحصينات العسكرية':'غير مبني — '+repCost(id)+' 🪙'))+'</span></span><span class="sm">'+(l?'⬆️':'ابنِ')+'</span></button>';
  }
  var log=(R.raidLog||[]).slice(0,4).map(function(x){
    return '<div class="rep-kv"><span class="sp">'+(x.ok?'🛡️ ':'🚨 ')+dTxt(x.d)+' — '+(x.pvp?'غارة لاعب':'عصابة لصوص')+' (قوتها '+x.s+' ضد دفاعك '+x.f+')</span><b style="color:'+(x.ok?'#2F6B4A':'#B23A3A')+'">'+(x.ok?'صُدّت +75 🪙':(x.hit?'−30% خزينة':'لم تُصد'))+'</b></div>';
  }).join('');
  var act=(R.tr||[]).filter(function(t){return t&&t.end>d});
  var trRows=act.map(function(t){return kv('🤝 معاهدة مع «'+esc(t.n)+'» • باقي '+(t.end-d)+' يوم','+'+repTreatyGold(t)+' 🪙/يوم')}).join('');
  var src=(PVP_LIST&&PVP_LIST.length)?PVP_LIST:FALLBACK_PLAYERS;
  var cand=src.filter(function(p){return p&&p.id&&p.name&&!act.some(function(t){return t.id===p.id})}).slice(0,5);
  window.CUR_TR_LIST=cand;
  if(!PVP_LIST){setTimeout(loadPvpPlayers,20);repDefPoll()}
  var canSign=act.length<REP_TR_MAX;
  var candRows=cand.map(function(p,i){
    var pr=roleInfo(p.role);
    return '<div class="rep-row" style="cursor:default"><span class="ic">'+pr.ic+'</span><span class="sp"><span class="t">'+esc(p.name)+'</span><br><span class="s">🏙️ مدينة مستوى '+(p.cLv||5)+' • ذهب المعاهدة: +'+repTreatyGold({lv:p.cLv})+' 🪙/يوم</span></span>'+
      (canSign?'<button class="btn" style="font-size:12px;min-height:36px;padding:4px 10px;white-space:nowrap" onclick="repTreaty('+i+')">🤝 وقّع معاهدة</button>':'')+'</div>';
  }).join('');
  return '<div id="repDefBox" class="rep-grid2"><div style="display:flex;flex-direction:column;gap:12px">'+
    '<div class="card"><div class="tag" style="background:#4A5568">🛡️ مؤشر الحماية والجيش (Defense Power)</div>'+
      '<div class="row" style="margin-top:8px"><div class="big" style="font-size:34px;color:'+col+'">'+c.def+'</div><div class="sp"><div class="bar"><i style="width:'+c.def+'%;background:'+col+'"></i></div><div class="sm" style="margin-top:3px">'+(strong?'✅ دفاعك أقوى من أخطر عصابة (قوتها حوالي '+str+'): الغارات تُصد تلقائياً وتكسب +75 عملة عن كل غارة.':'⚠️ دفاعات المدينة ضعيفة! أخطر عصابة قوتها حوالي '+str+' — طوّر السور أو وظّف حراساً لحماية خزينتك.')+'</div></div></div>'+
      '<div style="margin-top:6px">'+
        kv('🧱 سور المدينة (مستوى '+wl+' × 12)','+'+(wl*12))+
        kv('💂‍♂️ الحراس والجنود ('+c.guards+' × 5)','+'+(bl?c.guards*5:0))+
        kv('🚓 الشرطة ومؤشر الأمن ('+c.sec+')','+'+Math.round(c.sec*0.15))+
        (repLawOn('natdef')?kv('📜 قانون الدفاع الوطني','+25'):'')+
        (c.treaties?kv('🤝 معاهدات الدفاع المشترك ('+c.treaties+' × 4)','+'+(c.treaties*4)):'')+
        (S.role==='general'?kv('🎖️ هيبة الجنرال الملكي','+10'):'')+
      '</div></div>'+
    '<div class="rep-sec"><div class="tag" style="background:#4A5568">🧱⚔️ منشآت الدفاع</div>'+brow('wall')+brow('barracks')+'</div>'+
    '<div class="card"><div class="tag">📜 سجل الغارات</div><div style="margin-top:6px">'+(log||'<div class="sm" style="text-align:center;line-height:1.8">لا توجد غارات مسجلة بعد. عصابات اللصوص بتهاجم المدن الكبيرة من وقت للتاني — جهّز دفاعك!</div>')+'</div>'+
      '<div class="sm" style="margin-top:6px;font-size:11px;line-height:1.7">لو الغارة نجحت بيضيع 30% من عائد خزينة نفس اليوم فقط (رصيد عملاتك نفسه في أمان).</div></div>'+
  '</div><div style="display:flex;flex-direction:column;gap:12px">'+
    '<div class="card row" style="align-items:flex-start"><div style="font-size:34px;line-height:1.1;flex:none">🕊️</div><div class="sp" style="font-size:13px;font-weight:700;line-height:1.7"><b>المستشار الدبلوماسي:</b> وقّع «معاهدة تجارة ودفاع مشترك» مع مدينة لاعب آخر بحل <b>3 أسئلة دبلوماسية</b> (إجابتان صحيحتان على الأقل). المعاهدة تسري '+REP_TR_DAYS+' أيام، تدر ذهباً يومياً في الخزينة وتزيد دفاعك +4.</div></div>'+
    '<div class="card"><div class="tag g">🤝 المعاهدات السارية: '+act.length+' من '+REP_TR_MAX+'</div><div style="margin-top:6px">'+(trRows||'<div class="sm" style="text-align:center">لا توجد معاهدات سارية — اختر مدينة من القائمة ووقّع أول معاهدة.</div>')+'</div></div>'+
    '<div class="rep-sec"><div class="tag">🌍 مدن متاحة للتفاوض</div>'+(candRows||'<div class="sm" style="text-align:center">بنحمّل قائمة المدن...</div>')+
      (canSign?'':'<div class="sm" style="text-align:center">وصلت للحد الأقصى من المعاهدات السارية.</div>')+'</div>'+
  '</div></div>';
}
function repTreaty(idx){
  var R=rep(),d=cDay(),p=(window.CUR_TR_LIST||[])[idx];
  if(!p)return;
  var act=(R.tr||[]).filter(function(t){return t&&t.end>d});
  if(act.length>=REP_TR_MAX){sfxBad(true);rmsg('وصلت للحد الأقصى ('+REP_TR_MAX+') من المعاهدات السارية');return}
  if(act.some(function(t){return t.id===p.id})){rmsg('عندك معاهدة سارية مع المدينة دي بالفعل');return}
  var nm=String(p.name||'مدينة صديقة').slice(0,20);
  repQuiz({n:3,ic:'🤝',title:'مفاوضات المعاهدة',sub:'مع مدينة «'+esc(nm)+'» — تحتاج إجابتين صحيحتين على الأقل لتوقيع المعاهدة',
    end:function(ok){
      var pass=ok>=2,R2=rep(),gold=repTreatyGold({lv:p.cLv});
      if(pass){R2.tr=(R2.tr||[]).filter(function(t){return t&&t.end>cDay()});R2.tr.push({id:String(p.id).slice(0,40),n:nm,lv:Math.max(1,Math.min(18,Number(p.cLv)||5)),end:cDay()+REP_TR_DAYS});addPts(50)}
      REP_CACHE=null;save();
      if(pass){submit();sfxWin()}else sfxBad(true);
      cityScr('def');
      repModalOpen('<div class="hd" style="background:linear-gradient(135deg,'+(pass?'#2F6B4A,#1B432C':'#7A3B3B,#4A1C1C')+');border-color:#FFD700;padding:12px"><div style="font-size:44px;line-height:1.1">'+(pass?'🤝':'📄')+'</div><h1 style="font-size:19px">'+(pass?'تم توقيع المعاهدة ✅':'فشلت المفاوضات ❌')+'</h1><div>مدينة «'+esc(nm)+'»</div></div>'+
        '<div class="card row">'+misterImg(pass?'c':'h',48)+'<div class="sp" style="font-size:13.5px;font-weight:700;line-height:1.7">'+(pass?'معاهدة تجارة ودفاع مشترك لمدة '+REP_TR_DAYS+' أيام: +'+gold+' عملة يومياً في خزينتك و+4 لقوة الدفاع (+50 نقطة ترتيب 🏆).':'نتيجتك '+ok+' من 3. الدبلوماسية محتاجة إجابتين صح على الأقل — جرّب تاني!')+'</div></div>'+
        '<button class="btn" style="font-size:16px" onclick="repModalClose()">تمام</button>');
    }});
}


/* ==========================================================================
   v9 — ركن الشرح وقراءة الكلمات بصوت المستر (Learn ➔ Practice ➔ Play)
   • lessons.js (اختياري) يحمل كلمات وقواعد وفيديوهات كل وحدة: LESSONS_DATA[stage][grade]['u1'|'s1']
   • بدون lessons.js: تُستخرج كلمات الوحدة من أسئلتها (بمعاني words.js) أو من المحتوى العام المدمج بالأسفل
   • روابط اليوتيوب التي يضيفها المستر من لوحته تُحفظ في S.ytLinks وفي السحابة (cfg/yt)
   ========================================================================== */
window.LESSONS_DATA=window.LESSONS_DATA||{};
/* محتوى عام مدمج (ليس نص الكتاب المدرسي): 6 مجموعات لكل مرحلة — [الكلمة، نوعها، المعنى، المقاطع] */
var LES_DEFAULT={
p:[
 {title:'School & Classroom',ar:'المدرسة والفصل',w:[['classroom','n','فصل دراسي','class • room'],['teacher','n','معلّم','teach • er'],['pencil','n','قلم رصاص','pen • cil'],['ruler','n','مسطرة','rul • er'],['notebook','n','كراسة','note • book'],['listen','v','يستمع','lis • ten'],['write','v','يكتب','write'],['clever','adj','ذكي','clev • er']],
  g:{t:'المضارع البسيط (Present Simple)',rule:'نستخدمه للعادات والحقائق. مع <b>I / you / we / they</b> الفعل كما هو، ومع <b>he / she / it</b> نضيف <b>s</b> أو <b>es</b>. النفي بـ don\'t / doesn\'t والسؤال بـ Do / Does.',keys:['always','usually','often','sometimes','never','every day'],traps:['بعد <b>doesn\'t</b> و <b>Does</b> الفعل يرجع لأصله بدون s: She doesn\'t <u>play</u> (وليس plays).','الأفعال المنتهية بـ ch / sh / o / x / ss تأخذ <b>es</b>: watches, goes.'],ex:[['She goes to school every day.','هي تذهب إلى المدرسة كل يوم.'],['They play football on Fridays.','هم يلعبون كرة القدم أيام الجمعة.'],['He doesn\'t like milk.','هو لا يحب الحليب.']]}},
 {title:'Family & Home',ar:'الأسرة والبيت',w:[['family','n','عائلة','fam • i • ly'],['kitchen','n','مطبخ','kitch • en'],['bedroom','n','غرفة نوم','bed • room'],['garden','n','حديقة','gar • den'],['grandmother','n','جدة','grand • moth • er'],['visit','v','يزور','vis • it'],['clean','v','ينظف','clean'],['happy','adj','سعيد','hap • py']],
  g:{t:'المضارع المستمر (Present Continuous)',rule:'نستخدمه لحدث يحدث الآن. التكوين: <b>am / is / are + الفعل + ing</b>.',keys:['now','at the moment','Look!','Listen!','right now'],traps:['لا تنسَ فعل الكينونة: She <u>is</u> reading (وليس She reading).','الفعل المنتهي بـ e نحذفها قبل ing: write ← writing، وبعض الأفعال نضاعف آخرها: run ← running.'],ex:[['I am reading a story now.','أنا أقرأ قصة الآن.'],['Look! The boys are playing.','انظر! الأولاد يلعبون.'],['She is not sleeping.','هي ليست نائمة.']]}},
 {title:'Food & Health',ar:'الطعام والصحة',w:[['breakfast','n','فطور','break • fast'],['vegetables','n','خضروات','veg • e • ta • bles'],['water','n','ماء','wa • ter'],['healthy','adj','صحي','health • y'],['hungry','adj','جائع','hun • gry'],['drink','v','يشرب','drink'],['cook','v','يطبخ','cook'],['delicious','adj','لذيذ','de • li • cious']],
  g:{t:'الماضي البسيط (Past Simple)',rule:'نستخدمه لحدث انتهى في الماضي. الأفعال المنتظمة تأخذ <b>ed</b>، والشاذة تُحفظ (go ← went). النفي بـ <b>didn\'t</b> والسؤال بـ <b>Did</b> + أصل الفعل.',keys:['yesterday','last week','ago','in 2020','last night'],traps:['بعد <b>didn\'t</b> و <b>Did</b> الفعل يرجع لأصله: He didn\'t <u>go</u> (وليس went).','was مع I / he / she / it، و were مع you / we / they.'],ex:[['I visited my uncle yesterday.','زرت عمي أمس.'],['She went to the market last week.','ذهبت إلى السوق الأسبوع الماضي.'],['Did you watch the match?','هل شاهدت المباراة؟']]}},
 {title:'Animals & Nature',ar:'الحيوانات والطبيعة',w:[['elephant','n','فيل','el • e • phant'],['monkey','n','قرد','mon • key'],['river','n','نهر','riv • er'],['mountain','n','جبل','moun • tain'],['dangerous','adj','خطير','dan • ger • ous'],['beautiful','adj','جميل','beau • ti • ful'],['swim','v','يسبح','swim'],['climb','v','يتسلق','climb']],
  g:{t:'There is / There are + some / any',rule:'<b>There is</b> مع المفرد وغير المعدود، و<b>There are</b> مع الجمع. نستخدم <b>some</b> في الإثبات و<b>any</b> في النفي والسؤال.',keys:['There is','There are','some','any','a / an'],traps:['There <u>is</u> some water (water غير معدود فلا نقول are).','في النفي والسؤال نستخدم any: There aren\'t <u>any</u> apples.'],ex:[['There is a book on the desk.','يوجد كتاب على المكتب.'],['There are some birds in the tree.','توجد بعض الطيور على الشجرة.'],['Are there any eggs in the fridge?','هل يوجد بيض في الثلاجة؟']]}},
 {title:'Jobs & Places',ar:'المهن والأماكن',w:[['doctor','n','طبيب','doc • tor'],['farmer','n','فلاح','farm • er'],['engineer','n','مهندس','en • gi • neer'],['hospital','n','مستشفى','hos • pi • tal'],['market','n','سوق','mar • ket'],['help','v','يساعد','help'],['build','v','يبني','build'],['busy','adj','مشغول','bus • y']],
  g:{t:'المقارنة والتفضيل (Comparatives & Superlatives)',rule:'الصفة القصيرة: نضيف <b>er + than</b> للمقارنة و<b>the + est</b> للتفضيل. الصفة الطويلة: <b>more ... than</b> و <b>the most ...</b>.',keys:['than','the','more','the most','of all'],traps:['لا نجمع more مع er: bigger (وليس more bigger).','الصفات الشاذة: good ← better ← the best، bad ← worse ← the worst.'],ex:[['Ali is taller than Omar.','علي أطول من عمر.'],['This is the biggest room in the house.','هذه أكبر غرفة في البيت.'],['Maths is more difficult than Art.','الرياضيات أصعب من الرسم.']]}},
 {title:'Daily Routine',ar:'الروتين اليومي',w:[['morning','n','الصباح','morn • ing'],['weekend','n','عطلة نهاية الأسبوع','week • end'],['homework','n','واجب منزلي','home • work'],['early','adv','مبكراً','ear • ly'],['usually','adv','عادةً','u • su • al • ly'],['wake up','v','يستيقظ','wake up'],['study','v','يذاكر','stud • y'],['tired','adj','متعب','tired']],
  g:{t:'المستقبل بـ be going to',rule:'نستخدم <b>am / is / are + going to + أصل الفعل</b> للخطط والنوايا المستقبلية.',keys:['tomorrow','next week','tonight','soon','in the future'],traps:['بعد going to يأتي أصل الفعل: I am going to <u>visit</u> (وليس visiting).','لا تنسَ am / is / are قبل going to.'],ex:[['I am going to visit my grandfather tomorrow.','سأزور جدي غداً.'],['We are going to play a game.','سوف نلعب لعبة.'],['Is she going to travel next week?','هل ستسافر الأسبوع القادم؟']]}}
],
m:[
 {title:'Technology',ar:'التكنولوجيا',w:[['computer','n','حاسوب','com • pu • ter'],['internet','n','الإنترنت','in • ter • net'],['invention','n','اختراع','in • ven • tion'],['device','n','جهاز','de • vice'],['download','v','يحمّل','down • load'],['useful','adj','مفيد','use • ful'],['search','v','يبحث','search'],['information','n','معلومات','in • for • ma • tion']],
  g:{t:'المضارع التام (Present Perfect)',rule:'التكوين: <b>have / has + التصريف الثالث</b>. نستخدمه لحدث انتهى وله أثر الآن، أو لحدث بدأ في الماضي وما زال مستمراً، دون ذكر وقت محدد.',keys:['just','already','yet','ever','never','since','for'],traps:['<b>since</b> مع بداية المدة (since 2020) و<b>for</b> مع طول المدة (for two years).','إذا ذُكر وقت محدد في الماضي (yesterday / last year) نستخدم الماضي البسيط لا التام.'],ex:[['I have just finished my homework.','لقد أنهيت واجبي للتو.'],['She has lived here since 2015.','هي تعيش هنا منذ عام 2015.'],['Have you ever visited Luxor?','هل زرت الأقصر من قبل؟']]}},
 {title:'Travel & Tourism',ar:'السفر والسياحة',w:[['journey','n','رحلة','jour • ney'],['airport','n','مطار','air • port'],['passport','n','جواز سفر','pass • port'],['tourist','n','سائح','tour • ist'],['ancient','adj','قديم / أثري','an • cient'],['explore','v','يستكشف','ex • plore'],['arrive','v','يصل','ar • rive'],['abroad','adv','في الخارج','a • broad']],
  g:{t:'الماضي المستمر مع الماضي البسيط',rule:'الماضي المستمر (<b>was / were + ing</b>) لحدث كان مستمراً، والماضي البسيط لحدث قصير قطعه. نربط بينهما بـ <b>while</b> و <b>when</b>.',keys:['while','when','as','just as'],traps:['بعد <b>while</b> يأتي غالباً الماضي المستمر، وبعد <b>when</b> يأتي غالباً الماضي البسيط.','was مع المفرد و were مع الجمع و you.'],ex:[['While I was studying, the phone rang.','بينما كنت أذاكر، رن الهاتف.'],['They were playing when it started to rain.','كانوا يلعبون عندما بدأت تمطر.'],['What were you doing at 8 o\'clock?','ماذا كنت تفعل الساعة الثامنة؟']]}},
 {title:'Health & Sports',ar:'الصحة والرياضة',w:[['exercise','n','تمرين','ex • er • cise'],['energy','n','طاقة','en • er • gy'],['competition','n','مسابقة','com • pe • ti • tion'],['champion','n','بطل','cham • pi • on'],['injury','n','إصابة','in • ju • ry'],['train','v','يتدرب','train'],['avoid','v','يتجنب','a • void'],['active','adj','نشيط','ac • tive']],
  g:{t:'المبني للمجهول (Passive) — مضارع وماضٍ بسيط',rule:'نستخدمه عندما يكون الفعل أهم من فاعله. التكوين: <b>am / is / are</b> (مضارع) أو <b>was / were</b> (ماضٍ) <b>+ التصريف الثالث</b>، ونذكر الفاعل بعد <b>by</b> إن لزم.',keys:['by','is made','are grown','was built','were invented'],traps:['لا بد من التصريف الثالث بعد be: was <u>written</u> (وليس was wrote).','المفعول به في المعلوم يصبح فاعلاً في المجهول ويحدد is / are أو was / were.'],ex:[['English is spoken in many countries.','الإنجليزية تُتحدث في بلاد كثيرة.'],['The pyramids were built thousands of years ago.','بُنيت الأهرامات منذ آلاف السنين.'],['This book was written by Taha Hussein.','هذا الكتاب كتبه طه حسين.']]}},
 {title:'Environment',ar:'البيئة',w:[['environment','n','البيئة','en • vi • ron • ment'],['pollution','n','تلوث','pol • lu • tion'],['recycle','v','يعيد التدوير','re • cy • cle'],['protect','v','يحمي','pro • tect'],['waste','n','نفايات','waste'],['climate','n','المناخ','cli • mate'],['save','v','يوفّر / ينقذ','save'],['harmful','adj','ضار','harm • ful']],
  g:{t:'الجمل الشرطية: الحالة الصفرية والأولى',rule:'<b>الصفرية</b> للحقائق: If + مضارع بسيط، مضارع بسيط. <b>الأولى</b> لاحتمال في المستقبل: If + مضارع بسيط، will + أصل الفعل.',keys:['If','Unless','When','will','won\'t'],traps:['لا نضع will بعد If مباشرة: If it <u>rains</u> (وليس If it will rain).','<b>Unless</b> = If ... not، فلا نضع بعدها نفياً آخر.'],ex:[['If you heat ice, it melts.','إذا سخّنت الثلج فإنه يذوب.'],['If you study hard, you will succeed.','إذا ذاكرت بجد فسوف تنجح.'],['Unless we save water, we will have a problem.','ما لم نوفّر الماء فستكون لدينا مشكلة.']]}},
 {title:'Jobs & Interviews',ar:'الوظائف والمقابلات',w:[['interview','n','مقابلة','in • ter • view'],['career','n','مهنة','ca • reer'],['experience','n','خبرة','ex • pe • ri • ence'],['skill','n','مهارة','skill'],['apply','v','يتقدم لـ','ap • ply'],['salary','n','راتب','sal • a • ry'],['responsible','adj','مسؤول','re • spon • si • ble'],['succeed','v','ينجح','suc • ceed']],
  g:{t:'الكلام غير المباشر (Reported Speech) — الجمل الخبرية',rule:'عند نقل الكلام بفعل قول في الماضي (<b>said / told</b>) نرجع بالزمن خطوة: المضارع البسيط ← ماضٍ بسيط، will ← would، can ← could، ونغيّر الضمائر وكلمات الزمان.',keys:['said (that)','told + مفعول','the day before','the next day','then'],traps:['<b>told</b> يأتي بعدها مفعول (told me)، أما <b>said</b> فلا: He said (that) ...','now ← then، today ← that day، tomorrow ← the next day، yesterday ← the day before.'],ex:[['He said that he was tired.','قال إنه كان متعباً.'],['She told me that she would help.','أخبرتني أنها ستساعد.'],['They said they could come the next day.','قالوا إنهم يستطيعون الحضور في اليوم التالي.']]}},
 {title:'Media & Communication',ar:'الإعلام والتواصل',w:[['newspaper','n','جريدة','news • pa • per'],['article','n','مقال','ar • ti • cle'],['advertise','v','يعلن','ad • ver • tise'],['opinion','n','رأي','o • pin • ion'],['message','n','رسالة','mes • sage'],['communicate','v','يتواصل','com • mu • ni • cate'],['reliable','adj','موثوق','re • li • a • ble'],['share','v','يشارك','share']],
  g:{t:'ضمائر الوصل (Relative Clauses)',rule:'<b>who</b> للعاقل، <b>which</b> لغير العاقل، <b>that</b> للاثنين، <b>where</b> للمكان، <b>whose</b> للملكية.',keys:['who','which','that','where','whose'],traps:['بعد <b>where</b> تأتي جملة كاملة (فاعل + فعل): the city where <u>I live</u>.','لا نكرر الضمير بعد ضمير الوصل: the man who <s>he</s> lives here.'],ex:[['The man who lives next door is a doctor.','الرجل الذي يسكن بجوارنا طبيب.'],['This is the book which I bought yesterday.','هذا هو الكتاب الذي اشتريته أمس.'],['Alexandria is the city where I was born.','الإسكندرية هي المدينة التي وُلدت فيها.']]}}
],
s:[
 {title:'Science & Research',ar:'العلم والبحث',w:[['research','n','بحث','re • search'],['experiment','n','تجربة','ex • per • i • ment'],['discover','v','يكتشف','dis • cov • er'],['evidence','n','دليل','ev • i • dence'],['theory','n','نظرية','the • o • ry'],['scientist','n','عالِم','sci • en • tist'],['accurate','adj','دقيق','ac • cu • rate'],['analyse','v','يحلل','an • a • lyse']],
  g:{t:'الحالة الشرطية الثانية والثالثة',rule:'<b>الثانية</b> لموقف غير حقيقي في الحاضر: If + ماضٍ بسيط، would + أصل الفعل. <b>الثالثة</b> لموقف لم يحدث في الماضي: If + ماضٍ تام (had + p.p.)، would have + p.p.',keys:['If','would','would have','If I were you','Had ... (inversion)'],traps:['في الثانية نستخدم <b>were</b> مع كل الضمائر في الأسلوب الرسمي: If I <u>were</u> you.','لا نضع would في جملة If: If I <u>had known</u> (وليس If I would have known).'],ex:[['If I had more time, I would learn French.','لو كان لدي وقت أكثر لتعلمت الفرنسية.'],['If I were you, I would apologise.','لو كنت مكانك لاعتذرت.'],['If he had studied, he would have passed.','لو كان ذاكر لكان نجح.']]}},
 {title:'Society & Community',ar:'المجتمع',w:[['community','n','مجتمع','com • mu • ni • ty'],['volunteer','n','متطوع','vol • un • teer'],['charity','n','جمعية خيرية','char • i • ty'],['equality','n','مساواة','e • qual • i • ty'],['responsibility','n','مسؤولية','re • spon • si • bil • i • ty'],['support','v','يدعم','sup • port'],['generous','adj','كريم','gen • er • ous'],['tradition','n','تقليد','tra • di • tion']],
  g:{t:'الماضي التام (Past Perfect)',rule:'التكوين: <b>had + التصريف الثالث</b>. نستخدمه للحدث الأسبق بين حدثين في الماضي.',keys:['after','before','by the time','as soon as','when','already'],traps:['بعد <b>after</b> يأتي الماضي التام (الحدث الأول)، وبعد <b>before</b> يأتي الماضي البسيط (الحدث الثاني).','مع <b>by the time</b> + ماضٍ بسيط، تكون الجملة الأخرى ماضياً تاماً.'],ex:[['After he had finished work, he went home.','بعد أن أنهى عمله ذهب إلى البيت.'],['The train had left before we arrived.','كان القطار قد غادر قبل أن نصل.'],['By the time I got there, the film had started.','عندما وصلت كان الفيلم قد بدأ.']]}},
 {title:'Economy & Work',ar:'الاقتصاد والعمل',w:[['economy','n','اقتصاد','e • con • o • my'],['investment','n','استثمار','in • vest • ment'],['unemployment','n','بطالة','un • em • ploy • ment'],['profit','n','ربح','prof • it'],['industry','n','صناعة','in • dus • try'],['export','v','يصدّر','ex • port'],['efficient','adj','كفء','ef • fi • cient'],['develop','v','يطوّر','de • vel • op']],
  g:{t:'المبني للمجهول مع الأفعال الناقصة والأزمنة التامة',rule:'مع الناقصة: <b>modal + be + p.p.</b> (must be done). مع التام: <b>have / has / had + been + p.p.</b> (has been built).',keys:['must be','can be','should be','has been','had been','will be'],traps:['لا تنسَ <b>be</b> بعد الفعل الناقص: It must <u>be</u> finished.','في التام لا بد من <b>been</b>: The work has <u>been</u> done.'],ex:[['The report must be finished today.','يجب أن يُنهى التقرير اليوم.'],['A new bridge has been built.','تم بناء جسر جديد.'],['The problem can be solved easily.','يمكن حل المشكلة بسهولة.']]}},
 {title:'Space & the Future',ar:'الفضاء والمستقبل',w:[['astronaut','n','رائد فضاء','as • tro • naut'],['satellite','n','قمر صناعي','sat • el • lite'],['gravity','n','الجاذبية','grav • i • ty'],['planet','n','كوكب','plan • et'],['launch','v','يطلق','launch'],['artificial','adj','صناعي','ar • ti • fi • cial'],['predict','v','يتنبأ','pre • dict'],['mission','n','مهمة','mis • sion']],
  g:{t:'السؤال والأمر في الكلام غير المباشر',rule:'<b>السؤال</b>: asked + (if / whether أو أداة الاستفهام) + فاعل + فعل (بترتيب الجملة الخبرية وبدون علامة استفهام). <b>الأمر</b>: told / asked + مفعول + (not) to + أصل الفعل.',keys:['asked','wanted to know','if / whether','told ... to','not to'],traps:['لا نستخدم do / does / did في السؤال غير المباشر، وترتيب الكلمات خبري: He asked where I <u>lived</u>.','النهي: told me <u>not to</u> go (وليس to not go / don\'t go).'],ex:[['She asked me where I lived.','سألتني أين أسكن.'],['He asked if I had seen the film.','سألني إن كنت قد شاهدت الفيلم.'],['The teacher told us not to be late.','أمرنا المعلم ألا نتأخر.']]}},
 {title:'Literature & Culture',ar:'الأدب والثقافة',w:[['novel','n','رواية','nov • el'],['author','n','مؤلف','au • thor'],['character','n','شخصية','char • ac • ter'],['heritage','n','تراث','her • i • tage'],['translate','v','يترجم','trans • late'],['influence','n','تأثير','in • flu • ence'],['imagination','n','خيال','i • mag • i • na • tion'],['publish','v','ينشر','pub • lish']],
  g:{t:'التمني بـ wish / if only',rule:'تمني تغيير <b>الحاضر</b>: wish + ماضٍ بسيط. الندم على <b>الماضي</b>: wish + ماضٍ تام. تمني تغيير تصرف مزعج في <b>المستقبل</b>: wish + would + أصل الفعل.',keys:['wish','if only','were','had + p.p.','would'],traps:['الفعل بعد wish يرجع زمناً للخلف: I wish I <u>had</u> a car (الآن).','للندم على الماضي لا نستخدم الماضي البسيط: I wish I <u>had studied</u> (وليس studied).'],ex:[['I wish I had more free time.','أتمنى لو كان لدي وقت فراغ أكثر.'],['She wishes she had studied harder.','تتمنى لو كانت ذاكرت بجد أكبر.'],['If only it would stop raining.','ليت المطر يتوقف.']]}},
 {title:'Health & Lifestyle',ar:'الصحة وأسلوب الحياة',w:[['nutrition','n','تغذية','nu • tri • tion'],['disease','n','مرض','dis • ease'],['prevent','v','يمنع / يقي','pre • vent'],['balanced','adj','متوازن','bal • anced'],['stress','n','ضغط نفسي','stress'],['recover','v','يتعافى','re • cov • er'],['treatment','n','علاج','treat • ment'],['lifestyle','n','أسلوب حياة','life • style']],
  g:{t:'السببية (Causative: have / get something done)',rule:'نستخدمها عندما يقوم شخص آخر بالعمل لنا. التكوين: <b>have / get + المفعول + التصريف الثالث</b>.',keys:['have','get','had ... done','by'],traps:['المفعول يأتي <b>قبل</b> التصريف الثالث: I had my car <u>repaired</u> (وليس had repaired my car).','زمن الجملة يظهر في have / get فقط: I am having my hair cut.'],ex:[['I had my car repaired yesterday.','أصلحت سيارتي أمس (أصلحها لي شخص آخر).'],['She is getting her eyes tested.','هي تُجري فحصاً لعينيها.'],['We will have the house painted next month.','سنطلي البيت الشهر القادم (بواسطة عامل).']]}}
]};
var LES=null,LESG=null,LES_DICT=null,LES_YT_READY=false,LES_PULLED=false,LES_REC=null,LES_TIP_T=0,YT_STG='',YT_GRD=1,YT_UNIT='u0';
function lesKey(type,idx,st,gr){return (st||S.stage||'m')+'_'+(gr||S.grade||1)+'_'+type+'_'+idx}
function lesTeacher(type,idx){try{var d=window.LESSONS_DATA[S.stage];d=d&&d[S.grade];return (d&&d[type+(idx+1)])||null}catch(e){return null}}
function lesDefault(idx){var a=LES_DEFAULT[S.stage]||LES_DEFAULT.m;return a[((idx%a.length)+a.length)%a.length]}
function lesSyl(w){
  w=String(w||'');if(/\s/.test(w)||w.length<4)return w;
  var m=w.match(/[^aeiouy]*[aeiouy]+(?:[^aeiouy]*$|[^aeiouy](?=[^aeiouy]))?/gi);
  return (m&&m.length>1)?m.join(' • '):w;
}
function lesDict(){
  if(LES_DICT)return LES_DICT;
  var D={};
  function put(en,ar){en=String(en||'').toLowerCase().trim();if(en&&ar&&!D[en])D[en]=String(ar)}
  try{if(typeof WORDS!=='undefined')Object.keys(WORDS).forEach(function(k){(WORDS[k]||[]).forEach(function(x){if(x&&x[0])put(x[0],x[1])})})}catch(e){}
  try{Object.keys(window.LESSONS_DATA).forEach(function(st){var gs=window.LESSONS_DATA[st]||{};Object.keys(gs).forEach(function(g){var us=gs[g]||{};Object.keys(us).forEach(function(u){((us[u]||{}).words||[]).forEach(function(x){if(x&&x.w)put(x.w,x.ar)})})})})}catch(e){}
  Object.keys(LES_DEFAULT).forEach(function(st){LES_DEFAULT[st].forEach(function(u){u.w.forEach(function(x){put(x[0],x[2])})})});
  LES_DICT=D;return D;
}
function lesLookup(w){
  var D=lesDict(),x=String(w||'').toLowerCase().replace(/[’']s$/,'').replace(/[^a-z-]/g,'');
  if(!x)return '';
  var c=[x,x.replace(/ies$/,'y'),x.replace(/es$/,''),x.replace(/s$/,''),x.replace(/ed$/,''),x.replace(/d$/,''),x.replace(/ing$/,''),x.replace(/ing$/,'e'),x.replace(/ly$/,''),x.replace(/er$/,''),x.replace(/est$/,'')];
  for(var i=0;i<c.length;i++){if(c[i]&&D[c[i]])return D[c[i]]}
  return '';
}
function lesRawQs(type,idx){try{var g=(getStageCurr()||{})[S.grade]||{};var a=(type==='u'?g.units:g.story)||[];return a[idx]||[]}catch(e){return []}}
/* كلمات الوحدة: lessons.js ← ثم كلمات مستخرجة من أسئلة الوحدة نفسها ← ثم المحتوى العام المدمج */
function lesWords(type,idx){
  var t=lesTeacher(type,idx);
  if(t&&t.words&&t.words.length)return {src:'teacher',title:t.title||'',words:t.words.map(function(x){return {w:String(x.w||''),pos:x.pos||'',ar:x.ar||'',syl:x.syl||lesSyl(x.w),t:(x.t===0||x.t>0)?Number(x.t):null}}).filter(function(x){return x.w})};
  var D=lesDict(),seen={},out=[];
  lesRawQs(type,idx).forEach(function(q){
    var txt=String((q&&q.q)||'')+' '+String((q&&q.o&&q.o[q.a])||'');
    (txt.match(/[A-Za-z]{4,}/g)||[]).forEach(function(w){var k=w.toLowerCase();if(!seen[k]&&D[k]&&out.length<12){seen[k]=1;out.push({w:k,pos:'',ar:D[k],syl:lesSyl(k),t:null})}});
  });
  if(out.length>=6)return {src:'auto',title:'',words:out};
  var d=lesDefault(idx);
  return {src:'builtin',title:d.title+' — '+d.ar,words:d.w.map(function(x){return {w:x[0],pos:x[1],ar:x[2],syl:x[3],t:null}})};
}
function lesGrammar(type,idx){
  var t=lesTeacher(type,idx),g=t&&t.grammar;
  if(g&&(g.rule||g.title))return {src:'teacher',t:g.title||'برشامة القاعدة',rule:g.rule||'',keys:g.keys||[],traps:g.traps||[],ex:(g.ex||[]).map(function(e){return Array.isArray(e)?e:[e.en||'',e.ar||'']}),yt:g.yt||t.ytGrammar||''};
  if(type!=='u')return null;
  var d=lesDefault(idx).g;
  return {src:'builtin',t:d.t,rule:d.rule,keys:d.keys,traps:d.traps,ex:d.ex,yt:''};
}
function ytParse(s){
  s=String(s||'').trim();var v='',l='',m;
  if((m=/[?&]list=([A-Za-z0-9_-]{10,})/.exec(s)))l=m[1];
  if((m=/(?:youtu\.be\/|[?&]v=|\/embed\/|\/shorts\/|\/live\/)([A-Za-z0-9_-]{11})(?![A-Za-z0-9_-])/.exec(s)))v=m[1];
  else if(/^[A-Za-z0-9_-]{11}$/.test(s))v=s;
  else if(!l&&/^(PL|UU|OL|FL|LL)[A-Za-z0-9_-]{10,}$/.test(s))l=s;
  return (v||l)?{v:v,l:l}:null;
}
function lesYt(type,idx){
  var k=lesKey(type,idx),x=(S.ytLinks||{})[k];
  if(x&&(x.v||x.l))return x;
  var t=lesTeacher(type,idx);
  if(t){var p=ytParse(t.ytVocab||'')||{v:'',l:''};if(t.ytList){var q=ytParse(t.ytList)||{l:String(t.ytList)};p.l=p.l||q.l||''}if(p.v||p.l)return p}
  return null;
}
function ytEmbedUrl(y,start){
  var q='enablejsapi=1&rel=0&playsinline=1&modestbranding=1'+(start>0?'&start='+Math.floor(start)+'&autoplay=1':'');
  return y.v?('https://www.youtube-nocookie.com/embed/'+y.v+'?'+q+(y.l?'&list='+y.l:'')):('https://www.youtube-nocookie.com/embed/videoseries?list='+y.l+'&'+q);
}
function ytDockHtml(y,cap){
  if(!y)return '<div class="yt-none">🎥 لم يُربط فيديو مستر عبدالرحمن بهذه الوحدة بعد.<br><span style="font-size:12px;font-weight:700">تقدر تذاكر الكلمات دلوقتي بالنطق الآلي من الأزرار تحت 👇</span></div>';
  if(!isOnline())return '<div class="yt-none">⚡ أنت بدون إنترنت — فيديو المستر يحتاج اتصالاً.<br><span style="font-size:12px;font-weight:700">كمّل مذاكرة الكلمات بالنطق الآلي لحد ما النت يرجع.</span></div>';
  return '<div class="yt-dock" id="ytDock"><div class="yt-fr"><iframe id="ytFr" src="'+ytEmbedUrl(y,0)+'" title="فيديو مستر عبدالرحمن" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen loading="lazy" onload="ytHello()"></iframe></div>'+
    '<div class="yt-cap"><span>🎥 '+cap+'</span><span class="sp"></span><button onclick="ytMin()">⬍ تصغير / تكبير</button></div></div>';
}
function ytMin(){var d=document.getElementById('ytDock');if(d)d.classList.toggle('min')}
function ytPost(o){var f=document.getElementById('ytFr');try{if(f&&f.contentWindow)f.contentWindow.postMessage(JSON.stringify(o),'*')}catch(e){}}
function ytHello(){LES_YT_READY=false;ytPost({event:'listening',id:1,channel:'widget'})}
window.addEventListener('message',function(e){if(/youtube(-nocookie)?\.com$/.test(String(e.origin||'').replace(/^https?:\/\/(www\.)?/,'')))LES_YT_READY=true});
function ytSeek(sec){
  var f=document.getElementById('ytFr'),d=document.getElementById('ytDock');if(!f)return false;
  if(d)d.classList.remove('min');
  if(LES_YT_READY){ytPost({event:'command',func:'seekTo',args:[sec,true]});ytPost({event:'command',func:'playVideo',args:[]})}
  else if(LES&&LES.yt){LES_YT_READY=false;f.src=ytEmbedUrl(LES.yt,Math.max(1,sec))}
  return true;
}
function lesSpeak(t,rate,done){
  if(!('speechSynthesis' in window)){if(done)setTimeout(done,400);return false}
  try{
    speechSynthesis.cancel();
    var u=new SpeechSynthesisUtterance(t),fin=false,end=function(){if(fin)return;fin=true;if(done)done()};
    u.lang=VOICE?VOICE.lang:'en-US';if(VOICE)u.voice=VOICE;u.rate=rate||0.9;u.pitch=1;u.volume=1;
    u.onend=end;u.onerror=end;
    speechSynthesis.speak(u);
    if(done)setTimeout(end,Math.max(1800,String(t).length*(rate<0.7?260:150)+900));
    return true;
  }catch(e){if(done)setTimeout(done,400);return false}
}
function lesPull(force){
  if(LES_PULLED&&!force)return;
  if(!window.FB||!FB.ytGet||!isOnline())return;
  LES_PULLED=true;
  FB.ytGet().then(function(d){
    if(!d)return;
    S.ytLinks=(S.ytLinks&&typeof S.ytLinks==='object')?S.ytLinks:{};
    var ch=false;
    Object.keys(d).forEach(function(k){
      if(k==='t')return;
      var x=d[k];
      if(x&&(x.v||x.l)){if(!S.ytLinks[k]||S.ytLinks[k].v!==x.v||S.ytLinks[k].l!==x.l){S.ytLinks[k]={v:String(x.v||''),l:String(x.l||'')};ch=true}}
      else if(S.ytLinks[k]){delete S.ytLinks[k];ch=true}
    });
    if(ch){save();if(document.getElementById('lesHub'))lessonHubScr()}
  }).catch(function(){LES_PULLED=false});
}

/* ---------- فهرس ركن الشرح ---------- */
function lessonHubScr(){
  app.classList.remove('fade-in');void app.offsetWidth;app.classList.add('fade-in');
  try{if('speechSynthesis' in window)speechSynthesis.cancel()}catch(e){}
  LES=null;lesPull();
  var g=(function(){try{return (getStageCurr()||{})[S.grade]||{}}catch(e){return {}}})(),wv=S.watchedVocab||[],su=S.studiedUnits||[],rows='',i;
  function row(type,idx,name){
    var k=lesKey(type,idx),dv=wv.indexOf(k)>=0,dg=su.indexOf(k)>=0,gr=lesGrammar(type,idx),y=lesYt(type,idx);
    return '<div class="les-row"><span class="nm">'+name+'</span>'+
      '<button class="pwb'+(dv?' dn':'')+'" onclick="wordReaderScr(\''+type+'\','+idx+')">'+(y?'🎥':'🗣️')+' كلمات بصوت المستر'+(dv?' ✅':' (+30)')+'</button>'+
      (gr?'<button class="pwb'+(dg?' dn':'')+'" onclick="grammarScr(\''+type+'\','+idx+')">📘 برشامة القاعدة'+(dg?' ✅':' (+25)')+'</button>':'')+
    '</div>';
  }
  for(i=0;i<6;i++)rows+=row('u',i,'Unit '+(i+1));
  var st=(g.story||[]),sr='';
  for(i=0;i<3;i++){if(st[i]&&st[i].length)sr+=row('s',i,'Story Ch '+(i+1))}
  var nV=wv.filter(function(k){return k.indexOf(S.stage+'_'+S.grade+'_')===0}).length;
  app.innerHTML='<div id="lesHub" class="hd" style="background:linear-gradient(135deg,#7A3B3B,#4A1C1C);border-color:#FFD700"><h1>ركن الشرح وقراءة الكلمات 🎥🗣️</h1><div>بصوت مستر عبدالرحمن • '+stgLbl()+' — '+gName()+'</div></div>'+
    '<div class="card row" style="align-items:flex-start">'+misterImg('c',54)+'<div class="sp" style="font-size:13.5px;font-weight:700;line-height:1.75"><b>اتعلّم ⬅️ اتدرّب ⬅️ العب!</b> اسمع كلمات الوحدة وردّدها ورايا، وذاكر برشامة القاعدة، وبعدها ادخل المعركة وانت جاهز. كل وحدة تخلّصها = عملات ونقاط هدية 🎁</div></div>'+
    '<div class="row"><div class="chip">'+coin()+'<span>'+S.coins+'</span></div><div class="sp"></div><div class="sm">خلّصت كلمات '+nV+' وحدة في صفك</div></div>'+
    '<div class="tag g">الوحدات الدراسية (Units)</div>'+rows+
    (sr?'<div class="tag" style="margin-top:4px">القصة المقررة (Story)</div>'+sr:'')+
    '<button class="btn t" onclick="curriculum()">📚 تدريبات المنهج والمعارك</button>'+
    bnav('les');
}
function lesSrcNote(src,kind){
  if(src==='teacher')return '';
  if(src==='auto')return '<div class="les-src">📌 هذه الكلمات مأخوذة من أسئلة الوحدة نفسها ومعانيها من قاموس المنصة.</div>';
  return '<div class="les-src">📌 '+(kind==='g'?'قاعدة عامة للمراجعة':'كلمات عامة للمراجعة')+' — تُستبدل تلقائياً بمحتوى الوحدة عندما يرفعه مستر عبدالرحمن.</div>';
}

/* ---------- قارئ الكلمات بصوت المستر ---------- */
function wordReaderScr(type,idx){
  if(type===undefined||type===null){lessonHubScr();return}
  idx=Number(idx)||0;
  app.classList.remove('fade-in');void app.offsetWidth;app.classList.add('fade-in');
  lesRadioStop(true);lesPull();
  var W=lesWords(type,idx),y=lesYt(type,idx),k=lesKey(type,idx),done=(S.watchedVocab||[]).indexOf(k)>=0,name=(type==='u'?'Unit '+(idx+1):'Story Chapter '+(idx+1));
  LES={type:type,idx:idx,key:k,words:W.words,yt:y,heard:{},radio:false,ri:0,need:Math.max(1,Math.ceil(W.words.length/2))};
  LES_YT_READY=false;
  var said=((S.saidW||{})[k])||[],hasRaw=lesRawQs(type,idx).length>0,gr=lesGrammar(type,idx);
  var cards=W.words.map(function(w,i){
    return '<div class="lw'+(said.indexOf(i)>=0?' done':'')+'" id="lw'+i+'">'+
      '<div class="lw-top"><span class="lw-en">'+esc(w.w)+'</span>'+(w.pos?'<span class="lw-pos">'+esc(w.pos)+'</span>':'')+'<span class="lw-n">'+(i+1)+' / '+W.words.length+'</span></div>'+
      '<div class="lw-ar">'+esc(w.ar)+'</div>'+
      '<div class="lw-syl">'+esc(w.syl)+'</div>'+
      '<div class="lw-btns">'+
        (y&&w.t!==null?'<button class="pwb" onclick="lesSeek('+i+')">▶️ في الفيديو</button>':'')+
        '<button class="pwb" onclick="lesSay('+i+',0)">🔊 نطق عادي</button>'+
        '<button class="pwb" onclick="lesSay('+i+',1)">🐢 نطق بطيء</button>'+
        '<button class="pwb" id="lwm'+i+'" onclick="lesMic('+i+')">🎙️ انطقها بنفسك</button>'+
      '</div><div class="lw-fb" id="lwf'+i+'">'+(said.indexOf(i)>=0?'✅ نطقتها صح قبل كده':'')+'</div></div>';
  }).join('');
  app.innerHTML='<div class="hd" style="background:linear-gradient(135deg,#7A3B3B,#4A1C1C);border-color:#FFD700;padding:12px"><h1 style="font-size:19px">🎥🗣️ كلمات '+name+' بصوت المستر</h1><div>'+(W.title?esc(W.title)+' • ':'')+stgLbl()+' — '+gName()+'</div></div>'+
    ytDockHtml(y,'اسمع مستر عبدالرحمن وتابع الكلمات تحت')+
    lesSrcNote(W.src,'w')+
    '<div class="row" style="gap:6px"><button class="btn" id="lesRadioBtn" style="flex:2;font-size:14px;min-height:42px;padding:6px;font-family:\'Cairo\',sans-serif;font-weight:900;background:linear-gradient(135deg,#2F5F5A,#1B3B38);border-color:#FFD700" onclick="lesRadio()">📻 وضع الاستماع المتتالي (Radio Mode)</button>'+
      '<div class="chip" id="lesProg" style="flex:1;justify-content:center">👂 0 / '+W.words.length+'</div></div>'+
    '<div class="lw-list">'+cards+'</div>'+
    '<button class="btn" id="lesClaimBtn" style="font-size:14.5px;font-family:\'Cairo\',sans-serif;font-weight:900;line-height:1.6;background:linear-gradient(135deg,#C9973F,#8A5A1E);border-color:#FFE9B8" onclick="lesClaim()" '+(done?'disabled':'')+'>'+(done?'✅ استلمت مكافأة كلمات هذه الوحدة':'🎉 خلّصت سماع وقراءة كلمات الوحدة مع المستر (+30 عملة و+30 نقطة)')+'</button>'+
    (done?'':'<div class="sm" id="lesClaimHint" style="text-align:center">اسمع '+LES.need+' كلمات على الأقل (أو شغّل وضع الاستماع المتتالي) لتفتح المكافأة</div>')+
    '<div class="row" style="gap:6px;flex-wrap:wrap">'+
      (gr?'<button class="btn t" style="flex:1;font-size:14px" onclick="grammarScr(\''+type+'\','+idx+')">📘 برشامة القاعدة</button>':'')+
      (hasRaw?'<button class="btn t" style="flex:1;font-size:14px" onclick="unitPrep(\''+type+'\','+idx+')">⚔️ استعداد المعركة</button>':'')+
    '</div>'+
    '<button class="btn t" onclick="lessonHubScr()">رجوع لركن الشرح</button>';
}
function lesMark(i){
  if(!LES)return;
  LES.heard[i]=1;
  var n=Object.keys(LES.heard).length,p=document.getElementById('lesProg');
  if(p)p.textContent='👂 '+n+' / '+LES.words.length;
  if(n>=LES.need){var h=document.getElementById('lesClaimHint');if(h)h.textContent='✅ تمام! تقدر تستلم مكافأتك دلوقتي'}
}
function lesHi(i){
  var a=document.querySelectorAll('.lw.on');for(var j=0;j<a.length;j++)a[j].classList.remove('on');
  var el=document.getElementById('lw'+i);if(el)el.classList.add('on');return el;
}
function lesSay(i,slow){
  if(!LES||!LES.words[i])return;
  if(LES.radio)lesRadioStop();
  lesHi(i);lesSpeak(LES.words[i].w,slow?0.5:0.9);lesMark(i);
}
function lesSeek(i){
  if(!LES||!LES.words[i]||LES.words[i].t===null)return;
  if(LES.radio)lesRadioStop();
  try{if('speechSynthesis' in window)speechSynthesis.cancel()}catch(e){}
  lesHi(i);
  if(ytSeek(LES.words[i].t))lesMark(i);
}
function lesRadio(){
  if(!LES)return;
  if(LES.radio){lesRadioStop();return}
  LES.radio=true;LES.ri=0;
  var b=document.getElementById('lesRadioBtn');if(b)b.textContent='⏹️ إيقاف الاستماع المتتالي';
  lesRadioStep();
}
function lesRadioStep(){
  var L=LES;if(!L||!L.radio)return;
  if(!document.getElementById('lesRadioBtn')){L.radio=false;return}
  if(L.ri>=L.words.length){lesRadioStop();showToast('📻 خلصت كل كلمات الوحدة — عاش!');try{ding()}catch(e){}return}
  var i=L.ri,el=lesHi(i);
  try{if(el&&el.scrollIntoView)el.scrollIntoView({behavior:'smooth',block:'center'})}catch(e){}
  lesMark(i);
  lesSpeak(L.words[i].w,0.85,function(){
    if(LES!==L||!L.radio)return;
    setTimeout(function(){if(LES!==L||!L.radio)return;
      lesSpeak(L.words[i].w,0.6,function(){if(LES!==L||!L.radio)return;L.ri++;setTimeout(lesRadioStep,650)});
    },350);
  });
}
function lesRadioStop(quiet){
  try{if('speechSynthesis' in window)speechSynthesis.cancel()}catch(e){}
  try{if(LES_REC){LES_REC.onresult=null;LES_REC.onerror=null;LES_REC.onend=null;LES_REC.abort();LES_REC=null}}catch(e){LES_REC=null}
  if(LES)LES.radio=false;
  if(quiet)return;
  var b=document.getElementById('lesRadioBtn');if(b)b.textContent='📻 وضع الاستماع المتتالي (Radio Mode)';
  var a=document.querySelectorAll('.lw.on');for(var j=0;j<a.length;j++)a[j].classList.remove('on');
}
function lesMicResult(i,ok,heard){
  var L=LES;if(!L)return;
  var fb=document.getElementById('lwf'+i),card=document.getElementById('lw'+i),mb=document.getElementById('lwm'+i);
  if(mb){mb.classList.remove('rec');mb.textContent='🎙️ انطقها بنفسك'}
  if(!fb)return;
  if(ok){
    S.saidW=(S.saidW&&typeof S.saidW==='object')?S.saidW:{};
    var a=S.saidW[L.key]=Array.isArray(S.saidW[L.key])?S.saidW[L.key]:[],first=a.indexOf(i)<0;
    if(first){a.push(i);S.coins+=5}
    save();sfxOk(false);
    fb.className='lw-fb ok';fb.textContent=first?'✅ نطق سليم! (+5 عملات)':'✅ نطق سليم! (أخذت مكافأة هذه الكلمة من قبل)';
    if(card)card.classList.add('done');
    lesMark(i);
  }else{
    try{tone(220,0,0.12,'sine',0.1)}catch(e){}
    fb.className='lw-fb bad';
    fb.textContent=heard?('سمعتك تقول: "'+heard+'" — اسمع 🐢 النطق البطيء وجرّب تاني'):'ماسمعتش الكلمة بوضوح — قرّب من المايك وجرّب تاني';
  }
}
function lesMic(i){
  var L=LES;if(!L||!L.words[i])return;
  var SR=window.SpeechRecognition||window.webkitSpeechRecognition,fb=document.getElementById('lwf'+i),mb=document.getElementById('lwm'+i);
  if(!SR){if(fb){fb.className='lw-fb bad';fb.textContent='المتصفح ده مش بيدعم التعرف على الصوت — افتح المنصة من Google Chrome، أو ردّد الكلمة بعد النطق البطيء 🐢'}return}
  if(L.radio)lesRadioStop();
  if(LES_REC){try{LES_REC.abort()}catch(e){}LES_REC=null}
  try{
    if('speechSynthesis' in window)speechSynthesis.cancel();
    var rec=new SR(),got=false,target=L.words[i].w;
    LES_REC=rec;rec.lang='en-US';rec.interimResults=false;rec.maxAlternatives=5;
    lesHi(i);
    if(mb){mb.classList.add('rec');mb.textContent='🔴 بسمعك... انطق الآن'}
    if(fb){fb.className='lw-fb';fb.textContent=''}
    try{tone(660,0,0.08,'sine',0.12)}catch(e){}
    rec.onresult=function(ev){
      got=true;
      var res=ev.results[0],best=0,txt='',norm=function(s){return String(s||'').toLowerCase().replace(/[^a-z ]/g,'').trim()},tg=norm(target);
      for(var a=0;a<res.length;a++){
        var t=norm(res[a].transcript),p=0;
        if(t===tg||(' '+t+' ').indexOf(' '+tg+' ')>=0)p=100;else{try{p=calcSpkMatch(target,res[a].transcript)}catch(e){p=0}}
        if(p>=best){best=p;txt=res[a].transcript||''}
      }
      if(LES===L)lesMicResult(i,best>=80,txt);
    };
    rec.onerror=function(er){got=true;if(LES!==L)return;var m=document.getElementById('lwm'+i),f=document.getElementById('lwf'+i);if(m){m.classList.remove('rec');m.textContent='🎙️ انطقها بنفسك'}if(f){f.className='lw-fb bad';f.textContent=(er&&er.error==='not-allowed')?'لازم تسمح للمنصة باستخدام المايك من إعدادات المتصفح':'مقدرناش نسمع الصوت — جرّب تاني'}};
    rec.onend=function(){if(LES_REC===rec)LES_REC=null;if(!got&&LES===L)lesMicResult(i,false,'')};
    rec.start();
  }catch(e){if(mb){mb.classList.remove('rec');mb.textContent='🎙️ انطقها بنفسك'}}
}
function lesClaim(){
  var L=LES;if(!L)return;
  S.watchedVocab=Array.isArray(S.watchedVocab)?S.watchedVocab:[];
  if(S.watchedVocab.indexOf(L.key)>=0)return;
  if(Object.keys(L.heard).length<L.need){sfxBad(true);rmsg('لازم تسمع '+L.need+' كلمات على الأقل الأول — اضغط 🔊 أو شغّل وضع الاستماع المتتالي 📻');return}
  S.watchedVocab.push(L.key);S.coins+=30;addPts(30);save();submit();
  try{sfxChest()}catch(e){}
  showToast('🎉 عاش! +30 عملة و+30 نقطة ترتيب على مذاكرة كلمات الوحدة');
  var b=document.getElementById('lesClaimBtn'),h=document.getElementById('lesClaimHint');
  if(b){b.disabled=true;b.textContent='✅ استلمت مكافأة كلمات هذه الوحدة'}
  if(h&&h.parentNode)h.parentNode.removeChild(h);
}

/* ---------- برشامة القاعدة ---------- */
function grammarScr(type,idx){
  idx=Number(idx)||0;
  var g=lesGrammar(type,idx);if(!g){rmsg('لازم مستر عبدالرحمن يضيف برشامة هذا الدرس أولاً');return}
  app.classList.remove('fade-in');void app.offsetWidth;app.classList.add('fade-in');
  lesRadioStop(true);LES=null;
  var k=lesKey(type,idx),done=(S.studiedUnits||[]).indexOf(k)>=0,name=(type==='u'?'Unit '+(idx+1):'Story Chapter '+(idx+1)),y=g.yt?ytParse(g.yt):null,need=Math.min(2,g.ex.length);
  LESG={key:k,g:g,heard:{},need:need,type:type,idx:idx};
  app.innerHTML='<div class="hd" style="background:linear-gradient(135deg,#1E3C72,#2A5298);border-color:#FFD700;padding:12px"><h1 style="font-size:19px">📘 برشامة القاعدة — '+name+'</h1><div>'+g.t+'</div></div>'+
    (y?ytDockHtml(y,'شرح القاعدة بصوت مستر عبدالرحمن'):'')+
    lesSrcNote(g.src,'g')+
    '<div class="card"><div class="tag g">📌 القاعدة</div><div class="cap-sec cap-rule" style="margin-top:8px">'+g.rule+'</div></div>'+
    (g.keys.length?'<div class="card"><div class="tag">🔑 الكلمات الدالة</div><div class="cap-keys" style="margin-top:8px">'+g.keys.map(function(x){return '<span>'+esc(x)+'</span>'}).join('')+'</div></div>':'')+
    (g.traps.length?'<div class="card"><div class="tag" style="background:#8B2E2E">⚠️ أشهر خدع الامتحان</div>'+g.traps.map(function(x){return '<div class="cap-sec cap-trap" style="margin-top:8px">'+x+'</div>'}).join('')+'</div>':'')+
    (g.ex.length?'<div class="card"><div class="tag g">🔊 أمثلة ناطقة (اضغط على المثال لتسمعه، أو على أي كلمة لمعناها)</div><div style="display:flex;flex-direction:column;gap:8px;margin-top:8px">'+g.ex.map(function(e,i){
      return '<div class="cap-ex" id="cex'+i+'"><button class="pwb" style="flex:none;width:44px;min-height:40px;padding:0;font-size:18px" onclick="capSay('+i+')" aria-label="اسمع المثال">🔊</button><div class="sp"><div class="e les-tap">'+esc(e[0])+'</div><div class="a">'+esc(e[1])+'</div></div></div>';
    }).join('')+'</div></div>':'')+
    '<button class="btn" id="capClaimBtn" style="font-size:15px;font-family:\'Cairo\',sans-serif;font-weight:900;background:linear-gradient(135deg,#C9973F,#8A5A1E);border-color:#FFE9B8" onclick="capClaim()" '+(done?'disabled':'')+'>'+(done?'✅ ذاكرت هذه البرشامة واستلمت مكافأتها':'✅ ذاكرت البرشامة وفهمتها (+25 عملة)')+'</button>'+
    (done||!need?'':'<div class="sm" id="capHint" style="text-align:center">اسمع مثالين على الأقل لتفتح المكافأة</div>')+
    '<div class="row" style="gap:6px;flex-wrap:wrap">'+
      '<button class="btn t" style="flex:1;font-size:14px" onclick="wordReaderScr(\''+type+'\','+idx+')">🎥 كلمات الوحدة</button>'+
      (lesRawQs(type,idx).length?'<button class="btn t" style="flex:1;font-size:14px" onclick="unitPrep(\''+type+'\','+idx+')">⚔️ استعداد المعركة</button>':'')+
    '</div>'+
    '<button class="btn t" onclick="lessonHubScr()">رجوع لركن الشرح</button>';
}
function capSay(i){
  var G0=LESG;if(!G0||!G0.g.ex[i])return;
  lesSpeak(G0.g.ex[i][0],0.85);
  G0.heard[i]=1;
  var el=document.getElementById('cex'+i);if(el)el.classList.add('done');
  if(Object.keys(G0.heard).length>=G0.need){var h=document.getElementById('capHint');if(h)h.textContent='✅ تمام! تقدر تستلم مكافأتك دلوقتي'}
}
function capClaim(){
  var G0=LESG;if(!G0)return;
  S.studiedUnits=Array.isArray(S.studiedUnits)?S.studiedUnits:[];
  if(S.studiedUnits.indexOf(G0.key)>=0)return;
  if(Object.keys(G0.heard).length<G0.need){sfxBad(true);rmsg('لازم تسمع مثالين على الأقل الأول — اضغط 🔊 جنب المثال');return}
  S.studiedUnits.push(G0.key);S.coins+=25;save();
  try{sfxCoins()}catch(e){}
  showToast('📘 برافو! +25 عملة على مذاكرة برشامة القاعدة');
  var b=document.getElementById('capClaimBtn'),h=document.getElementById('capHint');
  if(b){b.disabled=true;b.textContent='✅ ذاكرت هذه البرشامة واستلمت مكافأتها'}
  if(h&&h.parentNode)h.parentNode.removeChild(h);
}

/* ---------- داخل شاشة استعداد الوحدة: بطاقة الشرح + برشامة القاعدة ---------- */
var _unitPrep9=unitPrep;
unitPrep=function(type,idx){
  _unitPrep9(type,idx);
  try{
    var first=app.querySelector('.card');if(!first||!app.querySelector('.hd'))return;
    var k=lesKey(type,idx),dv=(S.watchedVocab||[]).indexOf(k)>=0,dg=(S.studiedUnits||[]).indexOf(k)>=0,g=lesGrammar(type,idx),y=lesYt(type,idx);
    var h='<div class="card" style="border-color:#7A3B3B;border-width:3px">'+
      '<div class="tag" style="background:#7A3B3B">🎥 الخطوة ١: اسمع واتعلّم قبل المعركة</div>'+
      '<button class="btn" style="width:100%;margin-top:8px;font-size:15px;font-family:\'Cairo\',sans-serif;font-weight:900;line-height:1.6;background:linear-gradient(135deg,#7A3B3B,#4A1C1C);border-color:#FFD700" onclick="wordReaderScr(\''+type+'\','+idx+')">'+(y?'🎥':'🗣️')+' كلمات الوحدة بصوت مستر عبدالرحمن'+(dv?' ✅':' (+30 عملة)')+'</button>';
    if(g){
      h+='<div style="margin-top:10px"><div class="tag g">📘 برشامة القاعدة: '+g.t+'</div>'+
        '<div class="cap-sec cap-rule" style="margin-top:8px">'+g.rule+'</div>'+
        (g.keys.length?'<div class="cap-keys" style="margin-top:8px">'+g.keys.slice(0,6).map(function(x){return '<span>'+esc(x)+'</span>'}).join('')+'</div>':'')+
        (g.traps.length?'<div class="cap-sec cap-trap" style="margin-top:8px">⚠️ '+g.traps[0]+'</div>':'')+
        '<button class="btn t" style="width:100%;margin-top:8px;font-size:14px" onclick="grammarScr(\''+type+'\','+idx+')">📘 افتح البرشامة كاملة بالأمثلة الناطقة'+(dg?' ✅':' (+25 عملة)')+'</button></div>';
    }
    first.insertAdjacentHTML('afterend',h+'</div>');
  }catch(e){}
};

/* ---------- اضغط على أي كلمة إنجليزية: نطق + معنى ---------- */
function lesWordAt(x,y,box){
  var node=null,off=0,r;
  try{
    if(document.caretRangeFromPoint){r=document.caretRangeFromPoint(x,y);if(r){node=r.startContainer;off=r.startOffset}}
    else if(document.caretPositionFromPoint){r=document.caretPositionFromPoint(x,y);if(r){node=r.offsetNode;off=r.offset}}
  }catch(e){}
  if(!node||node.nodeType!==3||!box.contains(node))return '';
  var t=node.textContent||'',s=off,e=off,re=/[A-Za-z’'-]/;
  if(s>=t.length||!re.test(t.charAt(s))){if(s>0&&re.test(t.charAt(s-1)))s--;else return ''}
  e=s;
  while(s>0&&re.test(t.charAt(s-1)))s--;
  while(e<t.length&&re.test(t.charAt(e)))e++;
  return t.slice(s,e).replace(/^[’'-]+|[’'-]+$/g,'');
}
function lesTip(x,y,word,ar){
  var el=document.getElementById('wtip');
  if(!el){el=document.createElement('div');el.id='wtip';document.body.appendChild(el)}
  el.innerHTML='<b>🔊 '+esc(word)+'</b>'+(ar?esc(ar):'<small>المعنى غير موجود في قاموس المنصة</small>');
  el.style.left=Math.max(70,Math.min(window.innerWidth-70,x))+'px';
  el.style.top=Math.max(64,y-14)+'px';
  el.style.animation='none';void el.offsetWidth;el.style.animation='';
  clearTimeout(LES_TIP_T);
  LES_TIP_T=setTimeout(function(){if(el.parentNode)el.parentNode.removeChild(el)},2800);
}
document.addEventListener('click',function(e){
  try{
    var t=e.target;if(!t||!t.closest||t.closest('button'))return;
    var box=t.closest('.psg-box,.les-tap');
    if(!box){var en=t.closest('.en');if(en&&app.contains(en)&&G&&G.qs&&G.qs[G.i]&&G.qs[G.i][5]==='st')box=en}
    if(!box)return;
    var w=lesWordAt(e.clientX,e.clientY,box);
    if(!w||!/[A-Za-z]{2}/.test(w))return;
    lesSpeak(w,0.85);
    lesTip(e.clientX,e.clientY,w,lesLookup(w));
  }catch(err){}
});

/* ---------- لوحة المستر: ربط فيديوهات اليوتيوب بالوحدات ---------- */
var YT_GRADES={p:6,m:3,s:3};
function tYtScr(){
  if(!T_AUTH){tPinScr();return}
  app.classList.remove('fade-in');void app.offsetWidth;app.classList.add('fade-in');
  S.ytLinks=(S.ytLinks&&typeof S.ytLinks==='object')?S.ytLinks:{};
  if(!YT_STG)YT_STG=S.stage||'m';
  if(YT_GRD>YT_GRADES[YT_STG])YT_GRD=1;
  var type=YT_UNIT.charAt(0),idx=Number(YT_UNIT.slice(1))||0,k=lesKey(type,idx,YT_STG,YT_GRD),cur=S.ytLinks[k],i;
  function pick(on,lbl,fn){return '<button class="pwb" style="flex:1 1 auto;min-height:36px;font-size:12.5px;'+(on?'background:var(--teal);color:#FFE9B8;border-color:#FFD700':'')+'" onclick="'+fn+'">'+lbl+'</button>'}
  var stg=['p','m','s'].map(function(s){return pick(YT_STG===s,stgLbl(s),'YT_STG=\''+s+'\';tYtScr()')}).join(''),grd='',uni='';
  for(i=1;i<=YT_GRADES[YT_STG];i++)grd+=pick(YT_GRD===i,gName(i,YT_STG),'YT_GRD='+i+';tYtScr()');
  for(i=0;i<6;i++)uni+=pick(YT_UNIT==='u'+i,'Unit '+(i+1),'YT_UNIT=\'u'+i+'\';tYtScr()');
  for(i=0;i<3;i++)uni+=pick(YT_UNIT==='s'+i,'Story '+(i+1),'YT_UNIT=\'s'+i+'\';tYtScr()');
  var keys=Object.keys(S.ytLinks).filter(function(x){return S.ytLinks[x]&&(S.ytLinks[x].v||S.ytLinks[x].l)}).sort();
  var list=keys.map(function(x){
    var p=x.split('_'),v=S.ytLinks[x];
    return '<div class="rep-kv"><span class="sp">'+stgLbl(p[0])+' • '+gName(Number(p[1]),p[0])+' • '+(p[2]==='u'?'Unit ':'Story ')+(Number(p[3])+1)+'<br><span class="sm" style="direction:ltr;display:inline-block">'+(v.v?'video: '+esc(v.v):'')+(v.l?' list: '+esc(v.l.slice(0,18))+'…':'')+'</span></span><button class="pwb" style="flex:none;width:auto;min-height:30px;padding:2px 10px;font-size:12px" onclick="tYtDel(\''+x+'\')">🗑️ حذف</button></div>';
  }).join('');
  app.innerHTML='<div class="hd" style="background:linear-gradient(135deg,#7A3B3B,#4A1C1C);border-color:#FFD700"><h1>🎥 ربط فيديوهات اليوتيوب بالوحدات</h1><div>اختر المرحلة والصف والوحدة ثم الصق رابط الفيديو أو قائمة التشغيل</div></div>'+
    '<div class="card"><div class="tag">١) المرحلة</div><div class="row" style="gap:6px;margin-top:8px;flex-wrap:wrap">'+stg+'</div>'+
      '<div class="tag" style="margin-top:10px">٢) الصف</div><div class="row" style="gap:6px;margin-top:8px;flex-wrap:wrap">'+grd+'</div>'+
      '<div class="tag" style="margin-top:10px">٣) الوحدة أو فصل القصة</div><div class="row" style="gap:6px;margin-top:8px;flex-wrap:wrap">'+uni+'</div></div>'+
    '<div class="card"><div class="tag g">٤) رابط اليوتيوب</div>'+
      '<div class="sm" style="margin:6px 0">'+(cur?'الرابط الحالي: <b style="direction:ltr;display:inline-block">'+(cur.v?esc(cur.v):'')+(cur.l?' (playlist)':'')+'</b> — الصق رابطاً جديداً لاستبداله':'لا يوجد فيديو مربوط بهذه الوحدة بعد')+'</div>'+
      '<input class="inp" id="ytIn" dir="ltr" inputmode="url" autocomplete="off" placeholder="https://youtu.be/... أو رابط playlist" style="width:100%;box-sizing:border-box;text-align:left">'+
      '<button class="btn" style="width:100%;margin-top:8px;font-size:16px" onclick="tYtSave()">💾 حفظ وربط الفيديو</button>'+
      '<div class="sm" style="margin-top:6px;font-size:11px;line-height:1.7">يُقبل: رابط فيديو عادي أو مختصر (youtu.be) أو Shorts أو بث مباشر أو قائمة تشغيل. يُستخرج رقم الفيديو تلقائياً ويُحفظ على هذا الجهاز وفي السحابة ليظهر لكل الطلاب.</div></div>'+
    (cur&&isOnline()?'<div class="card" style="padding:8px"><div class="tag g">معاينة</div><div style="margin-top:8px;position:relative;aspect-ratio:16/9;border-radius:12px;overflow:hidden;background:#000"><iframe src="'+ytEmbedUrl(cur,0)+'" style="position:absolute;inset:0;width:100%;height:100%;border:0" allowfullscreen loading="lazy" title="معاينة"></iframe></div></div>':'')+
    '<div class="card"><div class="tag">📋 الفيديوهات المربوطة ('+keys.length+')</div><div style="margin-top:6px">'+(list||'<div class="sm" style="text-align:center">لم تربط أي فيديو بعد</div>')+'</div></div>'+
    '<button class="btn t" onclick="tPanelScr()">رجوع للوحة المستر</button>';
}
function tYtCloud(k,val){
  if(!window.FB||!FB.ytSet||!isOnline()){showToast('💾 اتحفظ على جهازك فقط — السحابة غير متصلة',true);return}
  FB.ytSet(k,val).then(function(){showToast('☁️ تم الحفظ في السحابة — الفيديو هيظهر لكل الطلاب')}).catch(function(){showToast('اتحفظ على جهازك، والحفظ السحابي فشل (صلاحيات cfg)',true)});
}
function tYtSave(){
  if(!T_AUTH)return;
  var el=document.getElementById('ytIn'),p=ytParse(el?el.value:'');
  if(!p){sfxBad(true);rmsg('الرابط غلط — الصق رابط يوتيوب كامل');return}
  var k=lesKey(YT_UNIT.charAt(0),Number(YT_UNIT.slice(1))||0,YT_STG,YT_GRD);
  S.ytLinks=(S.ytLinks&&typeof S.ytLinks==='object')?S.ytLinks:{};
  S.ytLinks[k]={v:p.v,l:p.l};save();
  try{ding()}catch(e){}
  tYtScr();tYtCloud(k,{v:p.v,l:p.l});
}
function tYtDel(k){
  if(!T_AUTH||!S.ytLinks||!S.ytLinks[k])return;
  delete S.ytLinks[k];save();tYtScr();tYtCloud(k,null);
}
function tGiftBroadcastScr(){
  if(!T_AUTH){tPinScr();return}
  app.classList.remove('fade-in');void app.offsetWidth;app.classList.add('fade-in');
  var gid='g_'+wkKey()+'_'+(cDay()%7);
  app.innerHTML='<div class="hd" style="background:linear-gradient(135deg,#C9973F,#7A4E12);border-color:#FFD700"><h1>إرسال هدية نقاط جماعية للطلاب 🎁🏆</h1><div>عوّض طلابك أو كافئهم برابط مباشر يزود نقاطهم وعملاتهم فوراً!</div></div>'+
    '<div class="card" style="display:flex;flex-direction:column;gap:8px">'+
      '<div class="tag g">١. إعداد رابط الهدية المباشر</div>'+
      '<div class="sm">عدد نقاط الترتيب الأسبوعي في الهدية:</div>'+
      '<input id="gbPts" type="number" class="inp" value="1500" style="font-size:20px;direction:ltr">'+
      '<div class="sm">عدد العملات الذهبية في الهدية:</div>'+
      '<input id="gbCoins" type="number" class="inp" value="1000" style="font-size:20px;direction:ltr">'+
      '<div class="sm">كود تعريف الهدية (لمنع تكرار استلام نفس الرابط مرتين):</div>'+
      '<input id="gbId" class="inp" value="'+gid+'" style="font-size:16px;direction:ltr">'+
      '<button class="btn" style="font-size:17px;background:#1E7E48;margin-top:6px" onclick="sendGiftBroadcastWA()">📲 إرسال رابط الهدية على جروب واتساب</button>'+
      '<button class="btn t" style="font-size:15px" onclick="copyGiftBroadcastLink()">📋 نسخ رابط الهدية المباشر</button>'+
    '</div>'+
    '<div class="card" style="line-height:1.8;font-size:13.5px">'+
      '<div class="tag">٢. أكواد التعويض الجاهزة في صندوق الهدايا 🔑</div>'+
      'يقدر أي طالب يفتح <b>«🎁 كود هدية»</b> ويكتب أحد هذه الأكواد:<br>'+
      '• الكود <b style="color:#7A3B3B;direction:ltr;display:inline-block">HERO2000</b> ⬅️ يمنح <b>+2000 نقطة ترتيب و+1500 عملة و3 قلوب</b>!<br>'+
      '• الكود <b style="color:#7A3B3B;direction:ltr;display:inline-block">GIFT1000</b> ⬅️ يمنح <b>+1000 نقطة ترتيب و+1000 عملة و3 قلوب</b>!'+
    '</div>'+
    '<button class="btn t" onclick="tPanelScr()">رجوع للوحة المستر</button>';
}
function makeGiftBroadcastUrl(){
  var pts=Math.max(50,Math.min(10000,Number(document.getElementById('gbPts')&&document.getElementById('gbPts').value)||1500));
  var cns=Math.max(50,Math.min(10000,Number(document.getElementById('gbCoins')&&document.getElementById('gbCoins').value)||1000));
  var gid=String((document.getElementById('gbId')&&document.getElementById('gbId').value)||('g_'+cDay())).replace(/[^a-zA-Z0-9_-]/g,'').slice(0,20)||'g1';
  var base=location.href.split('?')[0].split('#')[0];
  return {url:base+'?giftpts='+pts+'&giftcoins='+cns+'&gid='+gid,pts:pts,cns:cns,gid:gid};
}
function sendGiftBroadcastWA(){
  var o=makeGiftBroadcastUrl();
  var txt='🎁 *هدية ومكافأة خاصة من مستر عبدالرحمن حسنين لكل أبطال تحدّي الأصحاب!* 🏆\n\n'+
    'اضغط على الرابط التالي لاستلام *+'+o.pts+' نقطة في الترتيب الأسبوعي* و*+'+o.cns+' عملة ذهبية* وشحن كامل للقلوب فوراً:\n'+o.url+'\n\n'+
    '🔑 أو افتح (صندوق الهدايا 🎁) داخل المنصة واكتب الكود: *HERO2000*';
  window.open('https://wa.me/?text='+encodeURIComponent(txt),'_blank');
}
function copyGiftBroadcastLink(){
  var o=makeGiftBroadcastUrl();
  try{navigator.clipboard.writeText(o.url).then(function(){ding();rmsg('تم نسخ رابط الهدية المباشر! 🎁')})}catch(e){rmsg(o.url)}
}
function checkUrlGiftLink(){
  try{
    var sp=new URLSearchParams(location.search);
    var gp=Number(sp.get('giftpts'))||0,gc=Number(sp.get('giftcoins'))||0,gid=sp.get('gid')||'';
    if(gp<=0&&gc<=0)return;
    var key='urlgift_'+(gid||(gp+'_'+gc+'_'+wkKey()));
    S.gifts=S.gifts||[];
    if(S.gifts.indexOf(key)>=0)return;
    S.gifts.push(key);
    var pts=Math.min(10000,Math.max(0,gp)),cns=Math.min(10000,Math.max(0,gc));
    if(cns>0)S.coins+=cns;
    if(pts>0)addPts(pts);
    S.dhp=3;S.hpWaitUntil=0;
    save();submit();
    setTimeout(function(){
      try{sfxChest()}catch(e){}
      showToast('🎉 هدية مستر عبدالرحمن وصلت! +'+pts+' نقطة ترتيب و+'+cns+' عملة ذهبية!');
    },600);
  }catch(e){}
}
var _tPanelScr9=tPanelScr;
tPanelScr=function(){
  _tPanelScr9();
  try{
    if(!T_AUTH)return;
    var sp=null,ch=app.children,ci;
    for(ci=0;ci<ch.length;ci++){if(ch[ci].classList&&ch[ci].classList.contains('sp')){sp=ch[ci];break}}
    var h='<button class="btn" style="font-size:15px;font-family:\'Cairo\',sans-serif;font-weight:900;background:linear-gradient(135deg,#7A3B3B,#4A1C1C);border-color:#FFD700" onclick="tYtScr()">🎥 ربط فيديوهات اليوتيوب بالوحدات</button>'+
          '<button class="btn" style="font-size:15px;font-family:\'Cairo\',sans-serif;font-weight:900;background:linear-gradient(135deg,#2F6B4A,#1B432C);border-color:#FFD700" onclick="tGiftBroadcastScr()">🎁 إرسال هدية نقاط جماعية للطلاب (تعويض ومكافأة)</button>';
    if(sp)sp.insertAdjacentHTML('beforebegin',h);else app.insertAdjacentHTML('beforeend',h);
    lesPull(true);
  }catch(e){}
};
var _onFB9=window.onFB;
window.onFB=function(){if(_onFB9)_onFB9();setTimeout(function(){lesPull()},2500)};


/* ==========================================================================
   v11.5 — إلغاء القلوب وقفل اللعب نهائياً + أكاديمية التأسيس التفاعلي الصحيح
   (بدون كتابة نطق إنجليزي بحروف عربية + سرعة السلحفاة + التهجئة والدمج + ٣ ألعاب تأسيس)
   ========================================================================== */
S.dhp=3;S.hpWaitUntil=0;
hpLocked=function(){return false};
hpNorm=function(){S.dhp=3;S.hpWaitUntil=0};
revHeartReady=function(){return false};
revHeartGrant=function(){S.coins+=25;addPts(25);return {ok:1,msg:'🌟 مكافأة إتقان المراجعة: +25 عملة و+25 نقطة ترتيب!'}};

/* تحويل أي مكافأة قلوب في الأكواد السرية إلى جولات طاقة مضاعفة (×2) + عملات */
var _applyGiftObj10=applyGiftObj;
applyGiftObj=function(code,g){
  if(g&&g.h>0){
    S.boostRounds=(Number(S.boostRounds)||0)+(g.h*2);
  }
  _applyGiftObj10(code,g);
};

/* تحديث رسالة التحديث للإصدار الحادي عشر المطور v11.5 */
APP_UPDATE={
  ver:'v11.5',
  title:'التحديث الكبير (v11.5): لعب مفتوح بلا قلوب + معمل الصوتيات والبرجراف التفاعلي! 🚀🧱',
  sub:'الإصدار الحادي عشر المطور (v11.5) — تأسيس علمي سليم + لعب بلا حدود ♾️',
  gift:1000,
  giftPts:1500,
  intro:'أهلاً بيك يا بطل في النقلة الأكبر لمنصة «تحدّي الأصحاب» مع مستر عبدالرحمن حسنين! لغينا قفل القلوب نهائياً، وطورنا أكاديمية التأسيس لتعمل بالنطق التفاعلي المبطّأ والألعاب:',
  items:[
    {ic:'🐢',t:'نطق تأسيسي بـ ٣ سرعات (السلحفاة 🐢 • التهجئة والدمج 🧩 • الطبيعي 🐇)',d:'اضغط على أي كلمة في قسم التأسيس لتسمعها ببطء شديد ووضوح تام، أو اضغط (تهجئة ودمج) لتسمع كل مقطع صوتي يضيء بمفرده ثم تندمج الكلمة!'},
    {ic:'🎮',t:'٣ ألعاب صوتيات تفاعلية داخل التأسيس!',d:'العب (🎧 صائد الأصوات)، و(🔨 كاسر الحروف الصامتة بالليزر)، و(🪄 عصا الـ Magic E السحرية) لتتقن القراءة بدون حفظ ممل!'},
    {ic:'♾️',t:'وداعاً لانتهاء القلوب — لعب مفتوح بلا حدود!',d:'مفيش قفل للعبة بعد النهاردة لو غلطت! كمل جولتك للنهاية وتعلم من الشرح واجمع الـ ٣ نجوم الذهبية.'},
    {ic:'✍️',t:'ورشة كتابة البرجراف الذكية خطوة بخطوة',d:'كوّن برجراف كامل في أهم موضوعات منهجك واسمعه بصوت واضح واكسب +50 عملة و+50 نقطة ترتيب!'}
  ]
};

/* ---------------- محرك الصوتيات المعجمي الاحترافي (Lexical Native Audio + Sub-Audio Slicing v12.0) ----------------
   قاعدة الجودة الصارمة لمنصة مستر عبدالرحمن حسنين:
   ١) يُمنع منعاً باتاً إرسال مقاطع مصطنعة مثل "shush" أو "chug" أو "muh" أو ضوضاء صناعية لمحرك الصوت!
   ٢) الأولوية الأولى: تشغيل الملف الصوتي الحقيقي المسجل من القاموس العالمي (Dictionary Native MP3) أو من ملفات المنصة،
      حيث ينطق متحدث أصلي الكلمة الحقيقية بنقاء استوديو 100%.
   ٣) كيف يعمل «🧩 الدمج التدريجي» (Successive Lexical Blending) بدون أي صوت خاطئ؟
      بدلاً من نطق أصوات مشوهة خارج الكلمة، يقوم المحرك بتشغيل التسجيل الأصلي للكلمة نفسها على ٣ مراحل تدريجية:
      • المرحلة ١ (المقطع الأول): ينطق بداية الكلمة الحقيقية فقط (يقطع الصوت برمجياً عند نهاية المقطع الأول!).
      • المرحلة ٢ (دمج المقطعين الأول والثاني): ينطق من بداية الكلمة حتى نهاية المقطع الثاني!
      • المرحلة ٣ (الكلمة كاملة): ينطق الكلمة كاملة بوضوح تام!
      وبذلك يسمع الطالب صوت (sh) الحقيقي المأخوذ من كلمة (ship) نفسها، وصوت (th) المأخوذ من (three) أو (this) نفسها 100%!
-------------------------------------------------------------------------------------------------------------------- */
var PH_TMR=[],PH_AUD=null,PH_AUD_CACHE={};

function clearPhTmr(){
  while(PH_TMR.length)clearTimeout(PH_TMR.pop());
  if(PH_AUD){try{PH_AUD.pause();PH_AUD.currentTime=0}catch(e){}PH_AUD=null}
}

/* اختيار أنقى صوت إنجليزي طبيعي متاح على جهاز الطالب (Natural / Google US / Microsoft Aria/Guy) */
function pickBestNativeVoice(){
  try{
    if(!('speechSynthesis' in window))return;
    var v=speechSynthesis.getVoices()||[];
    var en=v.filter(function(x){return /^en[-_](US|GB)/i.test(x.lang)});
    if(!en.length)en=v.filter(function(x){return /^en/i.test(x.lang)});
    if(!en.length)return;
    var best=en.filter(function(x){return /Natural|Online|Neural|Google US English|Siri|Samantha|Guy|Aria/i.test(x.name)})[0]
          || en.filter(function(x){return /en[-_]US/i.test(x.lang)})[0]
          || en[0];
    if(best){VOICE=best;HASV=true}
  }catch(e){}
}
try{if('speechSynthesis' in window){pickBestNativeVoice();speechSynthesis.onvoiceschanged=pickBestNativeVoice}}catch(e){}

/* جلب رابط الصوت البشري الأصلي للكلمة من قاموس أكسفورد/ويكيميديا أو القاموس الحر (مع كاش فوري) */
var DICT_AUDIO_URLS={
  'ship':'https://api.dictionaryapi.dev/media/pronunciations/en/ship-us.mp3',
  'fish':'https://api.dictionaryapi.dev/media/pronunciations/en/fish-us.mp3',
  'shop':'https://api.dictionaryapi.dev/media/pronunciations/en/shop-us.mp3',
  'brush':'https://api.dictionaryapi.dev/media/pronunciations/en/brush-us.mp3',
  'chair':'https://api.dictionaryapi.dev/media/pronunciations/en/chair-us.mp3',
  'cheese':'https://api.dictionaryapi.dev/media/pronunciations/en/cheese-us.mp3',
  'teacher':'https://api.dictionaryapi.dev/media/pronunciations/en/teacher-us.mp3',
  'lunch':'https://api.dictionaryapi.dev/media/pronunciations/en/lunch-us.mp3',
  'three':'https://api.dictionaryapi.dev/media/pronunciations/en/three-us.mp3',
  'think':'https://api.dictionaryapi.dev/media/pronunciations/en/think-us.mp3',
  'bath':'https://api.dictionaryapi.dev/media/pronunciations/en/bath-us.mp3',
  'teeth':'https://api.dictionaryapi.dev/media/pronunciations/en/teeth-us.mp3',
  'this':'https://api.dictionaryapi.dev/media/pronunciations/en/this-us.mp3',
  'mother':'https://api.dictionaryapi.dev/media/pronunciations/en/mother-us.mp3',
  'father':'https://api.dictionaryapi.dev/media/pronunciations/en/father-us.mp3',
  'brother':'https://api.dictionaryapi.dev/media/pronunciations/en/brother-us.mp3',
  'phone':'https://api.dictionaryapi.dev/media/pronunciations/en/phone-us.mp3',
  'photo':'https://api.dictionaryapi.dev/media/pronunciations/en/photo-us.mp3',
  'elephant':'https://api.dictionaryapi.dev/media/pronunciations/en/elephant-us.mp3',
  'dolphin':'https://api.dictionaryapi.dev/media/pronunciations/en/dolphin-us.mp3',
  'station':'https://api.dictionaryapi.dev/media/pronunciations/en/station-us.mp3',
  'education':'https://api.dictionaryapi.dev/media/pronunciations/en/education-us.mp3',
  'picture':'https://api.dictionaryapi.dev/media/pronunciations/en/picture-us.mp3',
  'nature':'https://api.dictionaryapi.dev/media/pronunciations/en/nature-us.mp3',
  'know':'https://api.dictionaryapi.dev/media/pronunciations/en/know-us.mp3',
  'write':'https://api.dictionaryapi.dev/media/pronunciations/en/write-us.mp3',
  'climb':'https://api.dictionaryapi.dev/media/pronunciations/en/climb-us.mp3',
  'knee':'https://api.dictionaryapi.dev/media/pronunciations/en/knee-us.mp3',
  'lamb':'https://api.dictionaryapi.dev/media/pronunciations/en/lamb-us.mp3',
  'wrist':'https://api.dictionaryapi.dev/media/pronunciations/en/wrist-us.mp3',
  'hat':'https://api.dictionaryapi.dev/media/pronunciations/en/hat-us.mp3',
  'hate':'https://api.dictionaryapi.dev/media/pronunciations/en/hate-us.mp3',
  'kit':'https://api.dictionaryapi.dev/media/pronunciations/en/kit-us.mp3',
  'kite':'https://api.dictionaryapi.dev/media/pronunciations/en/kite-us.mp3',
  'hop':'https://api.dictionaryapi.dev/media/pronunciations/en/hop-us.mp3',
  'hope':'https://api.dictionaryapi.dev/media/pronunciations/en/hope-us.mp3',
  'cub':'https://api.dictionaryapi.dev/media/pronunciations/en/cub-us.mp3',
  'cube':'https://api.dictionaryapi.dev/media/pronunciations/en/cube-us.mp3',
  'tap':'https://api.dictionaryapi.dev/media/pronunciations/en/tap-us.mp3',
  'tape':'https://api.dictionaryapi.dev/media/pronunciations/en/tape-us.mp3'
};

/* تشغيل نطق بشري أصلي (أو نطق المتصفح الطبيعي الصافي للكلمات الكاملة فقط بدون أي تشويه)
   مع إمكانية تحديد نسبة القطع الزمني (sliceRatio من 0.35 إلى 1.0) لسماع أول جزء من الكلمة الحقيقية أثناء الدمج! */
function playAuthenticWord(word,rate,sliceRatio,keepTimers){
  if(!keepTimers)clearPhTmr();
  if(S.mute)return;
  var cleanW=String(word||'').trim().toLowerCase();
  var playbackRate=rate?(rate<0.6?0.74:(rate<0.75?0.85:1.0)):1.0;
  var url=DICT_AUDIO_URLS[cleanW];

  function fallbackCleanTTS(){
    if(!('speechSynthesis' in window))return;
    try{
      speechSynthesis.cancel();
      pickBestNativeVoice();
      /* لا نرسل لمحرك النطق إلا كلمة إنجليزية حقيقية كاملة، وبسرعة لا تقل عن 0.72 حتى لا يتشوه الصوت آلياً */
      var u=new SpeechSynthesisUtterance(String(word||'').trim());
      u.lang=VOICE?VOICE.lang:'en-US';
      if(VOICE)u.voice=VOICE;
      u.rate=Math.max(0.72,Math.min(1.0,playbackRate));
      u.pitch=1.0;
      u.volume=1.0;
      speechSynthesis.speak(u);
      if(sliceRatio&&sliceRatio<0.95){
        var cutMs=Math.round((sliceRatio*620)/u.rate);
        PH_TMR.push(setTimeout(function(){try{speechSynthesis.cancel()}catch(e){}},Math.max(220,cutMs)));
      }
    }catch(e){}
  }

  if(!url||!navigator.onLine){
    fallbackCleanTTS();
    return;
  }

  try{
    if('speechSynthesis' in window)speechSynthesis.cancel();
    var aud=PH_AUD_CACHE[cleanW];
    if(!aud){
      aud=new Audio(url);
      aud.preload='auto';
      PH_AUD_CACHE[cleanW]=aud;
    }
    if(PH_AUD&&PH_AUD!==aud){try{PH_AUD.pause();PH_AUD.currentTime=0}catch(e){}}
    PH_AUD=aud;
    aud.currentTime=0;
    /* الحفاظ على طبقة الصوت الطبيعية تماماً عند التبطيء (بدون تشوه صوت الروبوت) */
    if('preservesPitch' in aud)aud.preservesPitch=true;
    if('webkitPreservesPitch' in aud)aud.webkitPreservesPitch=true;
    aud.playbackRate=Math.max(0.72,Math.min(1.0,playbackRate));
    var pr=aud.play();
    if(pr&&pr.then){
      pr.then(function(){
        if(sliceRatio&&sliceRatio<0.98){
          var dur=(aud.duration&&isFinite(aud.duration)&&aud.duration>0.15)?aud.duration:0.75;
          var playMs=Math.round((dur*sliceRatio*1000)/aud.playbackRate);
          PH_TMR.push(setTimeout(function(){
            try{if(PH_AUD===aud){aud.pause();aud.currentTime=0}}catch(e){}
          },Math.max(210,playMs)));
        }
      }).catch(function(){fallbackCleanTTS()});
    }
  }catch(e){fallbackCleanTTS()}
}

/* تحميل مسبق صامت لأصوات القاموس فور فتح قسم الصوتيات ليعمل الزر في جزء من الثانية */
function preloadPhonicsAudio(){
  if(!navigator.onLine)return;
  try{
    Object.keys(DICT_AUDIO_URLS).slice(0,24).forEach(function(w){
      if(!PH_AUD_CACHE[w]){
        var a=new Audio();
        a.preload='metadata';
        a.src=DICT_AUDIO_URLS[w];
        PH_AUD_CACHE[w]=a;
      }
    });
  }catch(e){}
}

function speakRate(txt,rate,keepTimers){
  if(!keepTimers)clearPhTmr();
  var clean=String(txt||'').trim();
  /* إذا كانت كلمة مفردة موجودة في قاموس التسجيلات البشرية، نشغل التسجيل البشري الأصلي فوراً */
  if(/^[a-zA-Z]+$/.test(clean)&&DICT_AUDIO_URLS[clean.toLowerCase()]){
    playAuthenticWord(clean,rate||0.85,1.0,keepTimers);
    return true;
  }
  if(!('speechSynthesis' in window))return false;
  try{
    speechSynthesis.cancel();
    pickBestNativeVoice();
    var u=new SpeechSynthesisUtterance(clean);
    u.lang=VOICE?VOICE.lang:'en-US';
    if(VOICE)u.voice=VOICE;
    /* منع السرعات المنخفضة جداً (مثل 0.4) التي تسبب تكسير الصوت الآلي؛ 0.74 يعطي بطئاً واضحاً ونقياً جداً */
    u.rate=Math.max(0.74,Math.min(1.0,rate||0.85));
    u.pitch=1.0;
    u.volume=1.0;
    speechSynthesis.speak(u);
    return true;
  }catch(e){return false}
}

/* عند الضغط على شارة المقطع في أعلى البطاقة (مثل sh أو ch أو th):
   تقرأ المنصة الكلمات الأربع للمقطع بهدوء ووضوح تام من التسجيل البشري الأصلي حتى يسمع الطالب المقطع في سياقه الصحيح 100% */
function playPatternSound(pi){
  clearPhTmr();
  var p=FND_PHONICS[pi]||FND_PHONICS[0];
  if(!p||!p.words)return;
  p.words.forEach(function(wObj,wi){
    var wId=pi+'_'+wi;
    PH_TMR.push(setTimeout(function(){
      document.querySelectorAll('.ph-wbox.playing').forEach(function(x){x.classList.remove('playing')});
      var box=document.getElementById('pw_'+wId);
      if(box)box.classList.add('playing');
      playAuthenticWord(wObj.w,0.82,1.0,true);
    },wi*1250));
  });
  PH_TMR.push(setTimeout(function(){
    document.querySelectorAll('.ph-wbox.playing').forEach(function(x){x.classList.remove('playing')});
  },p.words.length*1250+200));
}

/* الدمج التدريجي الاحترافي (Successive Lexical Blending):
   يضيء المقطع الأول ويسمع الطالب بداية التسجيل الحقيقي للكلمة ⬅️ ثم يضيء المقطعان الأول والثاني معاً ويسمع الطالب الكلمة ببطء ⬅️ ثم تضيء الكلمة كاملة وتُنطق بنطقها الطبيعي السليم!
   بذلك لا يسمع الطالب أي حرف خارج الكلمة أو أي صوت غير صحيح على الإطلاق! */
function blendWord(pi,wi){
  clearPhTmr();
  var p=FND_PHONICS[pi];
  var wObj=p&&p.words&&p.words[wi];
  if(!wObj)return;
  var wId=pi+'_'+wi;
  var word=wObj.w;
  var parts=(wObj.s&&wObj.s.length)?wObj.s:[word];
  var box=document.getElementById('pw_'+wId);
  document.querySelectorAll('.ph-wbox.playing').forEach(function(x){x.classList.remove('playing')});
  document.querySelectorAll('.ph-seg.hi').forEach(function(x){el_rm(x)});
  function el_rm(x){x.classList.remove('hi')}
  if(box)box.classList.add('playing');

  /* المرحلة ١: إضاءة المقطع الأول وسماع مطلع الكلمة الحقيقية (أول 48% من التسجيل البشري الأصلي للكلمة) */
  document.querySelectorAll('#pw_'+wId+' .ph-seg').forEach(function(el,j){el.classList.toggle('hi',j===0)});
  playAuthenticWord(word,0.76,0.48,true);

  /* المرحلة ٢: إضاءة مقاطع الكلمة تدريجياً مع سماع النطق التأسيسي المبطّأ النقي للكلمة */
  PH_TMR.push(setTimeout(function(){
    document.querySelectorAll('#pw_'+wId+' .ph-seg').forEach(function(el,j){el.classList.toggle('hi',j<=Math.min(1,parts.length-1))});
    playAuthenticWord(word,0.74,0.78,true);
  },1050));

  /* المرحلة ٣: إضاءة جميع المقاطع معاً وسماع الكلمة كاملة بنطق متحدث أصلي طبيعي ١٠٠٪ */
  PH_TMR.push(setTimeout(function(){
    document.querySelectorAll('#pw_'+wId+' .ph-seg').forEach(function(el){el.classList.add('hi')});
    playAuthenticWord(word,0.96,1.0,true);
  },2250));

  PH_TMR.push(setTimeout(function(){
    if(box)box.classList.remove('playing');
    document.querySelectorAll('#pw_'+wId+' .ph-seg').forEach(function(el){el.classList.remove('hi')});
  },3450));
}

function slowWord(wId,word,rate){
  clearPhTmr();
  document.querySelectorAll('.ph-wbox.playing').forEach(function(x){x.classList.remove('playing')});
  var box=document.getElementById('pw_'+wId);
  if(box){
    box.classList.add('playing');
    PH_TMR.push(setTimeout(function(){box.classList.remove('playing')},1150));
  }
  playAuthenticWord(word,rate||0.74,1.0,true);
}

function speakSegOnly(pi,wi,si){
  clearPhTmr();
  var p=FND_PHONICS[pi],wObj=p&&p.words&&p.words[wi];
  if(!wObj)return;
  var wId=pi+'_'+wi;
  var parts=wObj.s||[wObj.w];
  document.querySelectorAll('#pw_'+wId+' .ph-seg').forEach(function(el,j){el.classList.toggle('hi',j<=si)});
  /* عند الضغط على المقطع الأول نسمع مطلع الكلمة الأصلي، وعند الضغط على الأخير نسمع الكلمة كاملة */
  var ratio=(si===0&&parts.length>1)?0.52:((si<parts.length-1)?0.78:1.0);
  playAuthenticWord(wObj.w,0.76,ratio,true);
  PH_TMR.push(setTimeout(function(){
    document.querySelectorAll('#pw_'+wId+' .ph-seg').forEach(function(el){el.classList.remove('hi')});
  },950));
}

/* ---------------- بيانات مختبر الصوتيات العلمي (معتمدة على تسجيلات القاموس الأصلية 100%) ---------------- */
var FND_TAB='phonics',PH_SUB='cards',FND_PARA_IDX=0,FND_PARA_STEP=0,FND_PARA_DONE=false;
var PH_HUNT_I=0,PH_SIL_I=0,PH_ME_I=0,PH_ME_ON=false;

var FND_PHONICS=[
  {
    pat:'sh',patKey:'sh',ipa:'/ʃ/',ic:'🤫',
    cue:'صوت الهسيس والهدوء: ضع إصبعك أمام فمك وأخرج الهواء بهدوء من بين الأسنان بدون اهتزاز الحنجرة.',
    words:[
      {w:'ship',h:'<u>sh</u>ip',ic:'🚢',ar:'سفينة',s:['sh','i','p']},
      {w:'fish',h:'fi<u>sh</u>',ic:'🐟',ar:'سمكة',s:['f','i','sh']},
      {w:'shop',h:'<u>sh</u>op',ic:'🏪',ar:'متجر',s:['sh','o','p']},
      {w:'brush',h:'bru<u>sh</u>',ic:'🖌️',ar:'فرشاة',s:['br','u','sh']}
    ],
    ex:'She saw a big ship and a fish.',exAr:'هي رأت سفينة كبيرة وسمكة.'
  },
  {
    pat:'ch',patKey:'ch',ipa:'/tʃ/',ic:'🚂',
    cue:'صوت القطار السريع: يبدأ بلمس طرف اللسان لسقف الفم ثم يخرج الهواء بقوة في دفعة واحدة قصيرة.',
    words:[
      {w:'chair',h:'<u>ch</u>air',ic:'🪑',ar:'كرسي',s:['ch','air']},
      {w:'cheese',h:'<u>ch</u>eese',ic:'🧀',ar:'جبنة',s:['ch','ee','se']},
      {w:'teacher',h:'tea<u>ch</u>er',ic:'👨‍🏫',ar:'معلم',s:['tea','ch','er']},
      {w:'lunch',h:'lun<u>ch</u>',ic:'🍱',ar:'غداء',s:['l','u','n','ch']}
    ],
    ex:'The teacher sat on the chair.',exAr:'جلس المعلم على الكرسي.'
  },
  {
    pat:'th (Unvoiced)',patKey:'th_u',ipa:'/θ/',ic:'👅',
    cue:'صوت الهواء الرقيق (مثل صوت الثاء): أخرج طرف لسانك قليلاً بين أسنانك العلوية والسفلية وانفخ الهواء برفق.',
    words:[
      {w:'three',h:'<u>th</u>ree',ic:'3️⃣',ar:'ثلاثة',s:['th','r','ee']},
      {w:'think',h:'<u>th</u>ink',ic:'🤔',ar:'يفكر',s:['th','i','nk']},
      {w:'bath',h:'ba<u>th</u>',ic:'🛁',ar:'حمام',s:['b','a','th']},
      {w:'teeth',h:'tee<u>th</u>',ic:'🦷',ar:'أسنان',s:['t','ee','th']}
    ],
    ex:'Brush your teeth three times.',exAr:'اغسل أسنانك ثلاث مرات.'
  },
  {
    pat:'th (Voiced)',patKey:'th_v',ipa:'/ð/',ic:'🐝',
    cue:'صوت اهتزاز الأحبال الصوتية (مثل صوت الذال): نفس موضع طرف اللسان بين الأسنان ولكن مع اهتزاز الحنجرة.',
    words:[
      {w:'this',h:'<u>th</u>is',ic:'👇',ar:'هذا / هذه',s:['th','i','s']},
      {w:'mother',h:'mo<u>th</u>er',ic:'👩',ar:'أم',s:['m','o','th','er']},
      {w:'father',h:'fa<u>th</u>er',ic:'👨',ar:'أب',s:['f','a','th','er']},
      {w:'brother',h:'bro<u>th</u>er',ic:'👦',ar:'أخ',s:['br','o','th','er']}
    ],
    ex:'This is my mother and my brother.',exAr:'هذه أمي وهذا أخي.'
  },
  {
    pat:'ph',patKey:'ph',ipa:'/f/',ic:'📷',
    cue:'الحرفان p+h معاً ينطقان تماماً مثل صوت حرف F (الشفة السفلية تلامس الأسنان العلوية مع خروج الهواء).',
    words:[
      {w:'phone',h:'<u>ph</u>one',ic:'📱',ar:'هاتف',s:['ph','o','ne']},
      {w:'photo',h:'<u>ph</u>oto',ic:'🖼️',ar:'صورة',s:['ph','o','to']},
      {w:'elephant',h:'ele<u>ph</u>ant',ic:'🐘',ar:'فيل',s:['el','e','ph','ant']},
      {w:'dolphin',h:'dol<u>ph</u>in',ic:'🐬',ar:'دولفين',s:['d','o','l','ph','in']}
    ],
    ex:'I took a photo of the dolphin.',exAr:'التقطت صورة للدولفين.'
  },
  {
    pat:'tion / ture',patKey:'tion',ipa:'/ʃən/ • /tʃər/',ic:'🎓',
    cue:'نهايات الكلمات الشهيرة: المقطع (tion) يُنطق ككتلة صوتية واحدة ناعمة في آخر الكلمة، وكذلك (ture).',
    words:[
      {w:'station',h:'sta<u>tion</u>',ic:'🚉',ar:'محطة',s:['st','a','tion']},
      {w:'education',h:'educa<u>tion</u>',ic:'📚',ar:'تعليم',s:['ed','u','ca','tion']},
      {w:'picture',h:'pic<u>ture</u>',ic:'🎨',ar:'صورة',s:['p','i','c','ture']},
      {w:'nature',h:'na<u>ture</u>',ic:'🌿',ar:'طبيعة',s:['n','a','ture']}
    ],
    ex:'We painted a picture of nature.',exAr:'رسمنا لوحة للطبيعة.'
  }
];

/* ألعاب الصوتيات التفاعلية الثلاث */
var PH_HUNT_QS=[
  {w:'ship',ic:'🚢',ar:'سفينة',mask:'__ip',o:['sh','ch','ph'],a:0},
  {w:'chair',ic:'🪑',ar:'كرسي',mask:'__air',o:['ch','sh','th'],a:0},
  {w:'phone',ic:'📱',ar:'هاتف',mask:'__one',o:['ph','th','ch'],a:0},
  {w:'three',ic:'3️⃣',ar:'ثلاثة',mask:'__ree',o:['th','sh','ph'],a:0},
  {w:'fish',ic:'🐟',ar:'سمكة',mask:'fi__',o:['sh','ch','th'],a:0},
  {w:'station',ic:'🚉',ar:'محطة',mask:'sta____',o:['tion','ture','igh'],a:0},
  {w:'picture',ic:'🎨',ar:'صورة',mask:'pic____',o:['ture','tion','ph'],a:0},
  {w:'dolphin',ic:'🐬',ar:'دولفين',mask:'dol__in',o:['ph','sh','ch'],a:0}
];

var PH_SILENT_QS=[
  {w:'know',readAs:'now',ar:'يعرف',ic:'🧠',letters:['k','n','o','w'],silIdx:0,rule:'حرف K صامت دائماً إذا جاء في أول الكلمة وبعده حرف N.'},
  {w:'write',readAs:'rite',ar:'يكتب',ic:'✍️',letters:['w','r','i','t','e'],silIdx:0,rule:'حرف W صامت دائماً إذا جاء في أول الكلمة وبعده حرف R.'},
  {w:'climb',readAs:'clime',ar:'يتسلق',ic:'🧗',letters:['c','l','i','m','b'],silIdx:4,rule:'حرف B صامت دائماً إذا جاء في آخر الكلمة بعد حرف M.'},
  {w:'knee',readAs:'nee',ar:'ركبة',ic:'🦵',letters:['k','n','e','e'],silIdx:0,rule:'حرف K صامت قبل حرف N في بداية الكلمة.'},
  {w:'lamb',readAs:'lam',ar:'حمل (خروف صغير)',ic:'🐑',letters:['l','a','m','b'],silIdx:3,rule:'حرف B صامت بعد حرف M في نهاية الكلمة.'},
  {w:'wrist',readAs:'rist',ar:'معصم اليد',ic:'⌚',letters:['w','r','i','s','t'],silIdx:0,rule:'حرف W صامت قبل حرف R في بداية الكلمة.'}
];

var PH_MAGICE_PAIRS=[
  {s:'hat',sIc:'🎩',sAr:'قبعة (صوت a قصير)',l:'hate',lIc:'😠',lAr:'يكره (الـ e السحرية جعلت الـ a تُنطق باسمها الكامل A!)'},
  {s:'kit',sIc:'🧰',sAr:'حقيبة عدة (صوت i قصير)',l:'kite',lIc:'🪁',lAr:'طائرة ورقية (الـ e السحرية جعلت الـ i تُنطق باسمها الكامل I!)'},
  {s:'hop',sIc:'🦘',sAr:'يقفز (صوت o قصير)',l:'hope',lIc:'🌟',lAr:'يأمل (الـ e السحرية جعلت الـ o تُنطق باسمها الكامل O!)'},
  {s:'cub',sIc:'🦁',sAr:'شبل صغير (صوت u قصير)',l:'cube',lIc:'🧊',lAr:'مكعب (الـ e السحرية جعلت الـ u تُنطق باسمها الكامل U!)'},
  {s:'tap',sIc:'🚰',sAr:'صنبور ماء (صوت a قصير)',l:'tape',lIc:'📼',lAr:'شريط لاصق (الـ e السحرية مدّت صوت الـ a!)'}
];

var FND_SENTENCE=[
  {t:'١. القاعدة الذهبية لتكوين الجملة الإنجليزية',rule:'كل جملة إنجليزية تبدأ بـ <b>الفاعل (Subject)</b> ثم <b>الفعل (Verb)</b> ثم <b>المفعول أو التكملة (Object)</b>.',rows:[
    ['I / We / You / They','am / are  |  have  |  do  |  الفعل في المصدر (play)','They play football every Friday.'],
    ['He / She / It (المفرد)','is  |  has  |  does  |  فعل + s (plays)','He plays football every Friday.']
  ]},
  {t:'٢. الفعل المساعد في المضارع والماضي (Verb to Be)',rule:'نستخدم <b>am / is / are</b> في المضارع بمعنى (يكون)، وفي الماضي تتحول إلى <b>was / were</b>.',rows:[
    ['I','am (الآن)  ➔  was (في الماضي)','I am happy today. / I was tired yesterday.'],
    ['He / She / It','is (الآن)  ➔  was (في الماضي)','She is at school now. / She was at home.'],
    ['We / You / They','are (الآن)  ➔  were (في الماضي)','We are friends. / They were clever students.']
  ]},
  {t:'٣. تكوين السؤال الصحيح في ٤ خطوات',rule:'لتكوين أي سؤال: <b>أداة الاستفهام + فعل مساعد (do/does/did/is/are/can) + الفاعل + الفعل الأصلي في المصدر</b>.',rows:[
    ['Where (أين - للمكان)','Where + do/does/did + فاعل + مصدر؟','Where do you live? — I live in Alexandria.'],
    ['When (متى - للزمان)','When + do/does/did + فاعل + مصدر؟','When did she visit Cairo? — Last week.'],
    ['Why (لماذا - للسبب)','Why ...? ونرد بـ Because (لأن) + جملة','Why are you studying hard? — To succeed!'],
    ['How many / How much','How many + اسم جمع  |  How much + كمية/سعر','How many books do you have?']
  ]}
];

var FND_VERBS=[
  ['go','went','gone','يذهب'],['see','saw','seen','يرى'],['eat','ate','eaten','أكل'],['drink','drank','drunk','يشرب'],
  ['write','wrote','written','يكتب'],['read','read','read','يقرأ'],['buy','bought','bought','يشتري'],['make','made','made','يصنع / يجعل'],
  ['take','took','taken','يأخذ'],['give','gave','given','يعطي'],['come','came','come','يأتي'],['know','knew','known','يعرف'],
  ['speak','spoke','spoken','يتحدث'],['build','built','built','يبني'],['win','won','won','يفوز'],['find','found','found','يجد'],
  ['sleep','slept','slept','ينام'],['run','ran','run','يجري'],['swim','swam','swum','يسبح'],['choose','chose','chosen','يختار']
];

var FND_PARAGRAPHS=[
  {
    title:'A Visit to Alexandria (زيارة إلى الإسكندرية) 🌊',
    lvl:'مناسب للابتدائي والإعدادي',
    steps:[
      {ar:'١. الصيف الماضي، سافرت إلى الإسكندرية مع عائلتي بالقطار.',enPre:'Last summer, I travelled to Alexandria with my ____ by train.',o:['family','table','book','pencil'],a:0,full:'Last summer, I travelled to Alexandria with my family by train.',tip:'نبدأ البرجراف دائماً بجملة افتتاحية تحدد الزمان والمكان ومع من ذهبنا.'},
      {ar:'٢. الجو كان مشمساً وجميلاً جداً.',enPre:'The weather ____ sunny and very beautiful.',o:['was','were','are','have'],a:0,full:'The weather was sunny and very beautiful.',tip:'كلمة weather مفرد والكلام في الماضي فنستخدم was.'},
      {ar:'٣. في الصباح، سبحنا في البحر وبنينا قلعة رملية كبيرة.',enPre:'In the morning, we ____ in the sea and built a big sandcastle.',o:['swam','swim','swimming','swims'],a:0,full:'In the morning, we swam in the sea and built a big sandcastle.',tip:'الماضي من swim هو swam لأننا نحكي عن رحلة في الماضي.'},
      {ar:'٤. في المساء، زرنا قلعة قايتباي ومكتبة الإسكندرية.',enPre:'In the evening, we visited Qaitbay Citadel and Alexandria ____.',o:['Library','Bakery','Hospital','Farm'],a:0,full:'In the evening, we visited Qaitbay Citadel and Alexandria Library.',tip:'من أشهر معالم الإسكندرية مكتبة الإسكندرية (Alexandria Library).'},
      {ar:'٥. تناولنا سمكاً طازجاً لذيذاً وكنا سعداء للغاية.',enPre:'We ate delicious fresh fish and we were very ____.',o:['happy','sad','angry','lazy'],a:0,full:'We ate delicious fresh fish and we were very happy.',tip:'نختم البرجراف دائماً بجملة تعبر عن مشاعرنا السعيدة في نهاية اليوم.'}
    ]
  },
  {
    title:'My School & Favourite Subject (مدرستي ومادتي المفضلة) 🏫',
    lvl:'مناسب للابتدائي والإعدادي',
    steps:[
      {ar:'١. أنا أحب مدرستي كثيراً لأنها نظيفة وكبيرة.',enPre:'I love my school very much ____ it is clean and big.',o:['because','but','or','so'],a:0,full:'I love my school very much because it is clean and big.',tip:'نستخدم because لبيان السبب.'},
      {ar:'٢. أذهب إلى المدرسة كل يوم مبكراً مع أصدقائي.',enPre:'I ____ to school early every day with my friends.',o:['go','goes','going','went'],a:0,full:'I go to school early every day with my friends.',tip:'مع الضمير I في المضارع البسيط نستخدم الفعل في المصدر (go).'},
      {ar:'٣. مادتي المفضلة هي اللغة الإنجليزية لأنها ممتعة ومفيدة.',enPre:'My favourite ____ is English because it is fun and useful.',o:['subject','sport','color','animal'],a:0,full:'My favourite subject is English because it is fun and useful.',tip:'كلمة subject تعني مادة دراسية.'},
      {ar:'٤. معلمونا طيبون ويساعدوننا دائماً على الفهم والنجاح.',enPre:'Our teachers are kind and always ____ us understand and succeed.',o:['help','helps','helping','helped'],a:0,full:'Our teachers are kind and always help us understand and succeed.',tip:'الفاعل جمع (Our teachers) فنختار الفعل بدون s (help).'},
      {ar:'٥. أنا أذاكر دروسي بجد لكي أصبح طبيباً أو مهندساً في المستقبل.',enPre:'I study my lessons hard ____ become a doctor or an engineer in the future.',o:['to','for','from','off'],a:0,full:'I study my lessons hard to become a doctor or an engineer in the future.',tip:'نستخدم to + المصدر للتعبير عن الغرض والهدف (لكي).'}
    ]
  },
  {
    title:'Modern Technology & The Internet (التكنولوجيا الحديثة) 💻',
    lvl:'مناسب للإعدادي والثانوي',
    steps:[
      {ar:'١. تلعب التكنولوجيا الحديثة دوراً هاماً في حياتنا اليومية.',enPre:'Modern technology ____ a vital role in our daily life.',o:['plays','play','playing','played'],a:0,full:'Modern technology plays a vital role in our daily life.',tip:'technology اسم مفرد لا يعد، فنضيف s للفعل في المضارع البسيط (plays).'},
      {ar:'٢. نحن نستخدم الإنترنت للبحث عن المعلومات وتعلم مهارات جديدة.',enPre:'We use the internet to search for ____ and learn new skills.',o:['information','pollution','furniture','luggage'],a:0,full:'We use the internet to search for information and learn new skills.',tip:'search for information تعني يبحث عن المعلومات.'},
      {ar:'٣. الهواتف الذكية تساعدنا على التواصل مع أصدقائنا بسهولة.',enPre:'Smartphones help us ____ with our friends easily.',o:['communicate','destroy','ignore','waste'],a:0,full:'Smartphones help us communicate with our friends easily.',tip:'communicate with تعني يتواصل مع.'},
      {ar:'٤. ومع ذلك، ينبغي ألا نضيع وقتنا في ألعاب الفيديو لساعات طويلة.',enPre:'However, we ____ not waste our time playing video games for long hours.',o:['should','would','have','are'],a:0,full:'However, we should not waste our time playing video games for long hours.',tip:'نستخدم should not + المصدر لتقديم النصيحة.'},
      {ar:'٥. باختصار، يجب أن نستخدم التكنولوجيا بحكمة وأمان لبناء مستقبل أفضل.',enPre:'In short, we must use technology ____ and safely to build a better future.',o:['wisely','badly','sadly','lazily'],a:0,full:'In short, we must use technology wisely and safely to build a better future.',tip:'wisely ظرف بمعنى (بحكمة) يصف الفعل use.'}
    ]
  },
  {
    title:'Healthy Food & Good Habits (الغذاء الصحي والعادات السليمة) 🍎',
    lvl:'مناسب لجميع المراحل',
    steps:[
      {ar:'١. الصحة الجيدة كنز عظيم، لذلك يجب أن نعتني بأجسامنا.',enPre:'Good health is a great treasure, so we must ____ care of our bodies.',o:['take','make','do','give'],a:0,full:'Good health is a great treasure, so we must take care of our bodies.',tip:'التعبير take care of يعني يعتني بـ.'},
      {ar:'٢. ينبغي أن نأكل الفواكه والخضروات الطازجة كل يوم لأنها غنية بالفيتامينات.',enPre:'We should eat fresh fruit and ____ every day because they are rich in vitamins.',o:['vegetables','candies','plastic','stones'],a:0,full:'We should eat fresh fruit and vegetables every day because they are rich in vitamins.',tip:'fruit and vegetables = الفواكه والخضروات.'},
      {ar:'٣. شرب الكثير من الماء وممارسة الرياضة يمنحان الجسم طاقة ونشاطاً.',enPre:'Drinking plenty of water and doing ____ give us energy.',o:['sports','mistakes','noise','sleep'],a:0,full:'Drinking plenty of water and doing sports give us energy.',tip:'doing sports تعني ممارسة الرياضة.'},
      {ar:'٤. يجب أن نتجنب الوجبات السريعة والمشروبات الغازية لأنها غير صحية.',enPre:'We must avoid fast food and fizzy drinks because they are ____.',o:['unhealthy','healthy','useful','helpful'],a:0,full:'We must avoid fast food and fizzy drinks because they are unhealthy.',tip:'unhealthy تعني غير صحي.'},
      {ar:'٥. أخيراً، النوم المبكر لمدة ثماني ساعات يساعدنا على التركيز في المدرسة.',enPre:'Finally, sleeping early for eight hours helps us ____ well at school.',o:['focus','forget','lose','cry'],a:0,full:'Finally, sleeping early for eight hours helps us focus well at school.',tip:'focus تعني يركز.'}
    ]
  }
];

function markFndDone(key,coins,pts,msg){
  S.fndDone=Array.isArray(S.fndDone)?S.fndDone:[];
  if(S.fndDone.indexOf(key)<0){
    S.fndDone.push(key);
    S.coins+=(coins||25);
    addPts(pts||25);
    save();submit();
    try{sfxChest()}catch(e){}
    showToast(msg||('🎉 عاش يا بطل! +'+coins+' عملة و+'+pts+' نقطة ترتيب!'));
    return true;
  }
  try{ding()}catch(e){}
  showToast('👏 راجعت هذا الجزء بنجاح! كمل باقي التأسيس');
  return false;
}

function renderPhonicsLabHtml(){
  function subBtn(k,ic,lbl){
    var on=(PH_SUB===k);
    return '<button class="pwb" style="flex:1 1 22%;font-size:12px;'+(on?'background:#1E3C72;color:#FFD700;border-color:#FFD700':'')+'" onclick="PH_SUB=\''+k+'\';foundationScr(\'phonics\')">'+ic+' '+lbl+'</button>';
  }
  var nav='<div class="row" style="flex-wrap:wrap;gap:6px">'+
    subBtn('cards','🐢','البطاقات الناطقة والدمج')+
    subBtn('hunt','🎧','لعبة صائد الأصوات')+
    subBtn('silent','🔨','كاسر الحروف الصامتة')+
    subBtn('magice','🪄','عصا الـ Magic E')+
  '</div>';

  if(PH_SUB==='hunt'){
    var q=PH_HUNT_QS[PH_HUNT_I%PH_HUNT_QS.length];
    return nav+
      '<div class="card" style="text-align:center;border-color:#2A5298;border-width:3px">'+
        '<div class="tag g">🎧 لعبة صائد الأصوات — سؤال '+((PH_HUNT_I%PH_HUNT_QS.length)+1)+' من '+PH_HUNT_QS.length+'</div>'+
        '<div style="font-size:52px;margin:8px 0;line-height:1">'+q.ic+'</div>'+
        '<div style="font-size:15px;font-weight:900;color:#7A3B3B">المعنى: '+esc(q.ar)+'</div>'+
        '<div style="direction:ltr;font-family:Arial,sans-serif;font-size:34px;font-weight:900;letter-spacing:3px;color:#1E3C72;margin:8px 0">'+esc(q.mask)+'</div>'+
        '<div class="row" style="justify-content:center;gap:8px;margin-bottom:10px">'+
          '<button class="btn" style="font-size:14px;min-height:40px;padding:6px 14px;background:#8A5A1E" onclick="speakRate(\''+q.w+'\',0.42)">🐢 اسمع ببطء شديد</button>'+
          '<button class="btn t" style="font-size:14px;min-height:40px;padding:6px 14px" onclick="speakRate(\''+q.w+'\',0.8)">🐇 اسمع بالسرعة الطبيعية</button>'+
        '</div>'+
        '<div class="sm" style="margin-bottom:8px">اختار المقطع الصوتي الصحيح الذي سمعته في الكلمة:</div>'+
        '<div class="row" style="gap:8px;direction:ltr">'+
          q.o.map(function(opt,oi){
            return '<button class="opt" style="flex:1;font-size:24px;font-family:Arial,sans-serif;font-weight:900;text-align:center" onclick="pickPhHunt('+oi+')">'+esc(opt)+'</button>';
          }).join('')+
        '</div>'+
        '<div id="phGameFb" style="margin-top:8px"></div>'+
      '</div>';
  }

  if(PH_SUB==='silent'){
    var sq=PH_SILENT_QS[PH_SIL_I%PH_SILENT_QS.length];
    return nav+
      '<div class="card" style="text-align:center;border-color:#7A3B3B;border-width:3px">'+
        '<div class="tag" style="background:#7A3B3B">🔨 لعبة كاسر الحروف الصامتة (Silent Letter Breaker) — '+((PH_SIL_I%PH_SILENT_QS.length)+1)+' / '+PH_SILENT_QS.length+'</div>'+
        '<div style="font-size:46px;margin:8px 0;line-height:1">'+sq.ic+'</div>'+
        '<div style="font-weight:900;font-size:16px;color:#2F5F5A">الكلمة بمعنى: « '+esc(sq.ar)+' »</div>'+
        '<div class="row" style="justify-content:center;gap:8px;margin:8px 0">'+
          '<button class="btn" style="font-size:14px;min-height:38px;padding:5px 14px;background:#8A5A1E" onclick="speakRate(\''+sq.w+'\',0.45)">🐢 اسمع النطق البطيء</button>'+
          '<button class="btn t" style="font-size:14px;min-height:38px;padding:5px 14px" onclick="speakRate(\''+sq.w+'\',0.8)">🐇 اسمع النطق الطبيعي</button>'+
        '</div>'+
        '<div class="sm">👆 اضغط بإصبعك على <b>الحرف الصامت (الذي يُكتب ولا يُنطق)</b> لتدميره بالليزر:</div>'+
        '<div class="sl-letters">'+
          sq.letters.map(function(ch,ci){
            return '<button class="sl-ch" id="slc_'+ci+'" onclick="pickSilentLetter('+ci+')">'+esc(ch)+'</button>';
          }).join('')+
        '</div>'+
        '<div id="phGameFb" style="margin-top:8px"></div>'+
      '</div>';
  }

  if(PH_SUB==='magice'){
    var mp=PH_MAGICE_PAIRS[PH_ME_I%PH_MAGICE_PAIRS.length];
    var curW=PH_ME_ON?mp.l:mp.s;
    var curIc=PH_ME_ON?mp.lIc:mp.sIc;
    var curAr=PH_ME_ON?mp.lAr:mp.sAr;
    var wordHtml=PH_ME_ON
      ? (mp.s.slice(0,1)+'<span class="v">'+mp.s.slice(1,2)+'</span>'+mp.s.slice(2)+'<span class="e">e ✨</span>')
      : (mp.s.slice(0,1)+'<span class="v">'+mp.s.slice(1,2)+'</span>'+mp.s.slice(2));
    return nav+
      '<div class="me-stage">'+
        '<div style="font-weight:900;font-size:15px;color:#FFD700">🪄 مختبر عصا الـ Magic E السحرية ('+((PH_ME_I%PH_MAGICE_PAIRS.length)+1)+' / '+PH_MAGICE_PAIRS.length+')</div>'+
        '<div style="font-size:52px;margin:8px 0;line-height:1">'+curIc+'</div>'+
        '<div class="me-word">'+wordHtml+'</div>'+
        '<div style="font-size:14.5px;font-weight:800;color:#CFE3D4;margin-bottom:10px">'+esc(curAr)+'</div>'+
        '<div class="row" style="justify-content:center;gap:8px;flex-wrap:wrap">'+
          '<button class="btn" style="background:linear-gradient(135deg,#C9973F,#8A5A1E);border-color:#FFF;font-size:15px;min-height:42px" onclick="toggleMagicEWand()">'+(PH_ME_ON?'🔄 ارجع للكلمة القصيرة ('+mp.s+')':'🪄 المس الكلمة بعصا الـ Magic E!')+'</button>'+
          '<button class="btn t" style="font-size:14px;min-height:42px" onclick="speakRate(\''+curW+'\',0.45)">🐢 اسمع ببطء</button>'+
        '</div>'+
        '<div class="row" style="justify-content:center;gap:8px;margin-top:10px">'+
          '<button class="pwb" style="max-width:220px;background:rgba(255,255,255,.15);color:#fff;border-color:#FFD700" onclick="speakRate(\''+mp.s+' ... '+mp.l+'\',0.5)">🔊 قارن الصوتين معاً ('+mp.s+' ➔ '+mp.l+')</button>'+
          '<button class="pwb" style="max-width:160px;background:#2F6B4A;color:#fff;border-color:#FFD700" onclick="PH_ME_I++;PH_ME_ON=false;foundationScr(\'phonics\');setTimeout(function(){speakRate(PH_MAGICE_PAIRS[PH_ME_I%PH_MAGICE_PAIRS.length].s,0.5)},150)">الكلمة التالية ⬅️</button>'+
        '</div>'+
      '</div>';
  }

  /* البطاقات التأسيسية الناطقة (كل كلمة مستقلة بـ ٣ سرعات بدون أي حروف عربية للنطق) */
  return nav+
    '<div class="card row" style="align-items:center">'+misterImg('c',52)+
      '<div class="sp" style="font-size:13px;font-weight:700;line-height:1.7"><b>🎯 التأسيس الصحيح بدون حروف عربية:</b> اضغط على <b>(🐢 بطيء)</b> لسماع الكلمة الواحدة ببطء شديد، أو اضغط على <b>(🧩 دمج)</b> لتسمع كل صوت بمفرده قبل دمج الكلمة، أو <b>(🐇 طبيعي)</b> للنطق العادي!</div>'+
    '</div>'+
    '<div style="display:flex;flex-direction:column;gap:12px">'+
      FND_PHONICS.map(function(p,pi){
        var wCards=p.words.map(function(wObj,wi){
          var wId=pi+'_'+wi;
          var segHtml=(wObj.s||[]).map(function(sg,si){return '<span class="ph-seg" style="cursor:pointer" title="اضغط لسماع هذا المقطع" onclick="speakSegOnly('+pi+','+wi+','+si+')">'+esc(sg)+'</span>'}).join('');
          return '<div class="ph-wbox" id="pw_'+wId+'">'+
            '<div class="ph-wtop">'+wObj.ic+'</div>'+
            '<div class="ph-wen">'+wObj.h+'</div>'+
            '<div class="ph-segs">'+segHtml+'</div>'+
            '<div class="ph-war">'+esc(wObj.ar)+'</div>'+
            '<div class="ph-wbtns">'+
              '<button class="b-tr" onclick="slowWord(\''+wId+'\',\''+wObj.w+'\',0.42)" title="نطق بطيء جداً للتأسيس">🐢 بطيء</button>'+
              '<button class="b-bl" onclick="blendWord('+pi+','+wi+')" title="تهجئة الأصوات ودمجها">🧩 دمج</button>'+
              '<button onclick="slowWord(\''+wId+'\',\''+wObj.w+'\',0.82)" title="النطق الطبيعي">🐇 طبيعي</button>'+
            '</div>'+
          '</div>';
        }).join('');
        return '<div class="ph-card">'+
          '<div class="ph-head">'+
            '<span class="ph-pat" style="cursor:pointer" onclick="playPatternSound('+pi+')" title="اضغط لسماع كلمات المقطع بنطق قاموس أكسفورد الأصلي">'+esc(p.pat)+' 🔊</span>'+
            '<span class="ph-ipa">IPA: '+esc(p.ipa)+'</span>'+
            '<span class="sp"></span>'+
            '<button class="pwb" style="flex:none;width:auto;min-height:32px;padding:4px 10px;font-size:12px" onclick="playPatternSound('+pi+')">🔊 اسمع الكلمات الـ ٤ بنطق أصلي</button>'+
          '</div>'+
          '<div class="ph-cue"><span class="ic">'+p.ic+'</span><span><b>مخرج الصوت الصحيح:</b> '+esc(p.cue)+'</span></div>'+
          '<div class="ph-wgrid">'+wCards+'</div>'+
          '<div class="cap-ex"><div class="sp"><div class="e">'+esc(p.ex)+'</div><div class="a">'+esc(p.exAr)+'</div></div>'+
            '<button class="pwb" style="flex:none;width:auto;min-height:34px;padding:4px 8px;font-size:11.5px" onclick="speakRate(\''+esc(p.ex.replace(/'/g,"\\'"))+'\',0.5)">🐢 الجملة ببطء</button>'+
            '<button class="pwb" style="flex:none;width:auto;min-height:34px;padding:4px 8px;font-size:11.5px" onclick="speakRate(\''+esc(p.ex.replace(/'/g,"\\'"))+'\',0.82)">🐇 طبيعي</button>'+
          '</div>'+
        '</div>';
      }).join('')+
    '</div>'+
    '<div class="row" style="gap:8px;flex-wrap:wrap">'+
      '<button class="btn" style="flex:1 1 45%;font-size:15px;background:linear-gradient(135deg,#1E3C72,#2A5298);border-color:#FFD700" onclick="PH_SUB=\'hunt\';foundationScr(\'phonics\');setTimeout(function(){speakRate(PH_HUNT_QS[PH_HUNT_I%PH_HUNT_QS.length].w,0.45)},200)">🎧 العب «صائد الأصوات»</button>'+
      '<button class="btn" style="flex:1 1 45%;font-size:15px;background:linear-gradient(135deg,#7A3B3B,#4A1C1C);border-color:#FFD700" onclick="PH_SUB=\'silent\';foundationScr(\'phonics\');setTimeout(function(){speakRate(PH_SILENT_QS[PH_SIL_I%PH_SILENT_QS.length].w,0.5)},200)">🔨 العب «كاسر الحروف الصامتة»</button>'+
    '</div>'+
    '<button class="btn" style="width:100%;font-size:16px;background:linear-gradient(135deg,#2F6B4A,#1B432C);border-color:#FFD700" onclick="markFndDone(\'fnd_ph\',35,35,\'🎉 أتممت مختبر الصوتيات! +35 عملة و+35 نقطة ترتيب!\');foundationScr(\'sent\')">✅ أتقنت الصوتيات! (+35 عملة وانتقل لتكوين الجملة ⬅️)</button>';
}

function pickPhHunt(oi){
  var q=PH_HUNT_QS[PH_HUNT_I%PH_HUNT_QS.length];
  var fb=document.getElementById('phGameFb');
  if(oi===q.a){
    try{sfxOk(false)}catch(e){}
    S.coins+=10;addPts(10);save();
    speakAfterCheer(q.w,0.6);
    if(fb)fb.innerHTML='<div class="card" style="background:#CFE3D4;border-color:#2F6B4A;font-weight:900;color:#1B432C">🎉 ممتاز يا صائد الأصوات! الكلمة هي <b style="direction:ltr;display:inline-block">'+q.w+'</b> (+10 عملات و+10 نقاط)</div>';
    setTimeout(function(){
      PH_HUNT_I++;
      if(PH_HUNT_I>=PH_HUNT_QS.length)markFndDone('fnd_hunt',30,30,'🏆 ختمت لعبة صائد الأصوات! +30 عملة و+30 نقطة!');
      foundationScr('phonics');
      setTimeout(function(){speakRate(PH_HUNT_QS[PH_HUNT_I%PH_HUNT_QS.length].w,0.45)},200);
    },1200);
  }else{
    try{sfxBad(true)}catch(e){}
    speakRate(q.w,0.42);
    if(fb)fb.innerHTML='<div class="cap-sec cap-trap">👂 اسمع الكلمة ببطء مرة أخرى وركّز في أول أو آخر صوت!</div>';
  }
}

function pickSilentLetter(ci){
  var sq=PH_SILENT_QS[PH_SIL_I%PH_SILENT_QS.length];
  var fb=document.getElementById('phGameFb');
  var btn=document.getElementById('slc_'+ci);
  if(ci===sq.silIdx){
    if(btn)btn.classList.add('zap');
    try{sfxShieldBreak()}catch(e){}
    S.coins+=12;addPts(12);save();
    setTimeout(function(){speakRate(sq.w,0.55)},250);
    if(fb)fb.innerHTML='<div class="card" style="background:#CFE3D4;border-color:#2F6B4A;font-weight:900;color:#1B432C;line-height:1.7">💥 أصبت الحرف الصامت! (+12 عملة و+12 نقطة)<br>📌 '+esc(sq.rule)+'<br><button class="btn" style="margin-top:6px;font-size:14px;min-height:36px;padding:4px 14px;background:#2F6B4A" onclick="PH_SIL_I++;if(PH_SIL_I>=PH_SILENT_QS.length)markFndDone(\'fnd_sil\',30,30,\'🏆 ختمت لعبة الحروف الصامتة! +30 عملة!\');foundationScr(\'phonics\');setTimeout(function(){speakRate(PH_SILENT_QS[PH_SIL_I%PH_SILENT_QS.length].w,0.5)},200)">الكلمة التالية ⬅️</button></div>';
  }else{
    try{sfxBad(true)}catch(e){}
    speakRate(sq.w,0.42);
    if(fb)fb.innerHTML='<div class="cap-sec cap-trap">💡 هذا الحرف يُنطق في الكلمة! اسمع ببطء: <b>'+esc(sq.rule)+'</b></div>';
  }
}

function toggleMagicEWand(){
  var mp=PH_MAGICE_PAIRS[PH_ME_I%PH_MAGICE_PAIRS.length];
  PH_ME_ON=!PH_ME_ON;
  try{sfxChest()}catch(e){}
  foundationScr('phonics');
  setTimeout(function(){speakRate(PH_ME_ON?mp.l:mp.s,0.48)},120);
}

function foundationScr(tab){
  app.classList.remove('fade-in');void app.offsetWidth;app.classList.add('fade-in');
  if(tab)FND_TAB=tab;
  S.fndDone=Array.isArray(S.fndDone)?S.fndDone:[];
  function tBtn(k,ic,lbl){
    var on=(FND_TAB===k);
    return '<button class="pwb" style="flex:1 1 22%;font-size:12px;'+(on?'background:var(--teal);color:#FFE9B8;border-color:#FFD700':'')+'" onclick="foundationScr(\''+k+'\')">'+ic+' '+lbl+'</button>';
  }
  var bodyHtml='';
  if(FND_TAB==='phonics'){
    setTimeout(preloadPhonicsAudio,50);
    bodyHtml=renderPhonicsLabHtml();
  }else if(FND_TAB==='sent'){
    bodyHtml='<div class="card row" style="align-items:center">'+misterImg('c',52)+
      '<div class="sp" style="font-size:13.5px;font-weight:700;line-height:1.7"><b>🏗️ معمل تكوين الجملة والضمائر:</b> افهم كيف ترتّب الجملة والسؤال بالإنجليزي بدون أخطاء، واضغط على (🐢 بطيء) أو (🐇 طبيعي) لسماع كل جملة!</div>'+
    '</div>'+
    FND_SENTENCE.map(function(sec){
      return '<div class="card" style="display:flex;flex-direction:column;gap:8px">'+
        '<div class="tag g">'+sec.t+'</div>'+
        '<div class="cap-sec cap-rule">'+sec.rule+'</div>'+
        sec.rows.map(function(r){
          return '<div class="cap-ex"><div class="sp"><div style="font-weight:900;font-size:14px;color:#7A3B3B;direction:ltr;text-align:left">'+esc(r[0])+' ➔ '+esc(r[1])+'</div><div class="e" style="font-size:14.5px;margin-top:2px">'+esc(r[2])+'</div></div>'+
            '<button class="pwb" style="flex:none;width:auto;min-height:34px;padding:4px 8px;font-size:11.5px" onclick="speakRate(\''+esc(r[2].replace(/'/g,"\\'"))+'\',0.48)">🐢 بطيء</button>'+
            '<button class="pwb" style="flex:none;width:auto;min-height:34px;padding:4px 8px;font-size:11.5px" onclick="speakRate(\''+esc(r[2].replace(/'/g,"\\'"))+'\',0.82)">🐇 طبيعي</button>'+
          '</div>';
        }).join('')+
      '</div>';
    }).join('')+
    '<div class="row" style="gap:8px">'+
      '<button class="btn" style="flex:1;font-size:15px;background:linear-gradient(135deg,#2F6B4A,#1B432C)" onclick="markFndDone(\'fnd_snt\',35,35,\'🎉 أتممت تأسيس الجملة! +35 عملة و+35 نقطة!\');foundationScr(\'verbs\')">✅ فهمت تكوين الجملة (+35 🪙)</button>'+
      '<button class="btn t" style="flex:1;font-size:15px" onclick="sbIntro()">🧩 طبّق في لعبة تركيب الجمل</button>'+
    '</div>';
  }else if(FND_TAB==='verbs'){
    bodyHtml='<div class="card row" style="align-items:center">'+misterImg('c',52)+
      '<div class="sp" style="font-size:13.5px;font-weight:700;line-height:1.7"><b>⏳ أهم ٢٠ فعلاً في اللغة الإنجليزية وتصريفاتها (Present / Past / P.P):</b> اسمع التصريفات الثلاثة ببطء شديد 🐢 أو بالسرعة العادية 🐇!</div>'+
    '</div>'+
    '<div class="lw-list">'+
      FND_VERBS.map(function(v,idx){
        var spkAll=v[0]+' ... '+v[1]+' ... '+v[2];
        return '<div class="card row" style="padding:10px;border-color:#8A6A4A">'+
          '<div class="sp">'+
            '<div style="direction:ltr;text-align:left;font-family:Arial,sans-serif;font-size:17px;font-weight:900;color:var(--ink)"><span style="color:#2F6B4A">'+v[0]+'</span> ➔ <span style="color:#C2571A">'+v[1]+'</span> ➔ <span style="color:#2A5298">'+v[2]+'</span></div>'+
            '<div style="font-size:14px;font-weight:900;color:#7A3B3B;margin-top:2px">'+esc(v[3])+'</div>'+
          '</div>'+
          '<button class="pwb" style="flex:none;width:auto;min-height:34px;padding:4px 8px;font-size:11.5px" onclick="speakRate(\''+spkAll+'\',0.45)">🐢 بطيء</button>'+
          '<button class="pwb" style="flex:none;width:auto;min-height:34px;padding:4px 8px;font-size:11.5px" onclick="speakRate(\''+spkAll+'\',0.8)">🐇 طبيعي</button>'+
        '</div>';
      }).join('')+
    '</div>'+
    '<button class="btn" style="width:100%;font-size:17px;background:linear-gradient(135deg,#2F6B4A,#1B432C);border-color:#FFD700" onclick="markFndDone(\'fnd_vbs\',40,40,\'🎉 راجعت جدول الأفعال! +40 عملة و+40 نقطة!\');foundationScr(\'para\')">✅ حفظت تصريفات الأفعال! (+40 عملة وانتقل لورشة البرجراف ✍️)</button>';
  }else{
    /* ورشة كتابة البرجراف الذكية خطوة بخطوة */
    var P=FND_PARAGRAPHS[FND_PARA_IDX]||FND_PARAGRAPHS[0];
    var topicBtns=FND_PARAGRAPHS.map(function(tp,idx){
      var on=(idx===FND_PARA_IDX);
      return '<button class="pwb" style="flex:1 1 45%;font-size:12px;'+(on?'background:#7A3B3B;color:#FFE9B8;border-color:#FFD700':'')+'" onclick="FND_PARA_IDX='+idx+';FND_PARA_STEP=0;FND_PARA_DONE=false;foundationScr(\'para\')">📝 '+tp.title+'</button>';
    }).join('');

    var builtSentences=[];
    for(var s=0;s<FND_PARA_STEP;s++){builtSentences.push(P.steps[s].full)}
    if(FND_PARA_DONE)builtSentences=P.steps.map(function(st){return st.full});

    var stepArea='';
    if(!FND_PARA_DONE){
      var curSt=P.steps[FND_PARA_STEP];
      stepArea='<div class="card" style="border-color:#C9973F;border-width:2.5px">'+
        '<div class="tag g">الجملة '+(FND_PARA_STEP+1)+' من '+P.steps.length+' — أكمل الكلمة المناسبة لبناء البرجراف</div>'+
        '<div style="font-size:15px;font-weight:900;color:#7A3B3B;margin-top:8px">'+esc(curSt.ar)+'</div>'+
        '<div class="en" style="font-size:20px;margin:8px 0">'+esc(curSt.enPre)+'</div>'+
        '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;direction:ltr">'+
          curSt.o.map(function(optW,oi){
            return '<button class="opt" style="font-size:18px;padding:8px" onclick="pickParaWord('+oi+')">'+esc(optW)+'</button>';
          }).join('')+
        '</div>'+
        '<div id="paraFb" style="margin-top:8px"></div>'+
      '</div>';
    }else{
      var fullText=builtSentences.join(' ');
      stepArea='<div class="card" style="background:linear-gradient(135deg,#E6F4F1,#FFE8B5);border:3px solid #2F6B4A;text-align:center">'+
        '<div style="font-size:28px">🎉✍️🌟</div>'+
        '<div style="font-weight:900;font-size:18px;color:#2F6B4A">أحسنت! كوّنت البرجراف كاملاً بنجاح!</div>'+
        '<div class="sm" style="margin:4px 0 8px">اضغط على أي كلمة في البرجراف بالأسفل لترجمتها، أو اسمع البرجراف بالسرعة البطيئة أو العادية:</div>'+
        '<div class="row" style="gap:8px;flex-wrap:wrap">'+
          '<button class="btn" style="flex:1;font-size:14px;background:#8A5A1E" onclick="speakRate(\''+esc(fullText.replace(/'/g,"\\'"))+'\',0.48)">🐢 اسمع البرجراف ببطء</button>'+
          '<button class="btn" style="flex:1;font-size:14px;background:#2F5F5A" onclick="speakRate(\''+esc(fullText.replace(/'/g,"\\'"))+'\',0.8)">🐇 اسمع بالسرعة الطبيعية</button>'+
          '<button class="btn" style="flex:1 1 100%;font-size:15px;background:linear-gradient(135deg,#C9973F,#8A5A1E)" onclick="FND_PARA_IDX=(FND_PARA_IDX+1)%FND_PARAGRAPHS.length;FND_PARA_STEP=0;FND_PARA_DONE=false;foundationScr(\'para\')">📝 ابدأ موضوع برجراف جديد ⬅️</button>'+
        '</div>'+
      '</div>';
    }

    bodyHtml='<div class="card"><div class="tag">اختار موضوع البرجراف ('+P.lvl+')</div><div class="row" style="flex-wrap:wrap;gap:6px;margin-top:8px">'+topicBtns+'</div></div>'+
      '<div class="card">'+
        '<div class="row"><span class="tag g" style="flex:1">📓 كراسة البرجراف: '+P.title+'</span><span class="sm">'+(FND_PARA_DONE?P.steps.length:FND_PARA_STEP)+' / '+P.steps.length+' جمل</span></div>'+
        '<div class="psg-box" style="margin-top:8px;min-height:70px">'+(builtSentences.length?builtSentences.join(' '):'<span style="color:#8A6A4A;font-size:14px">اختر الكلمة الصحيحة بالأسفل لتبدأ كتابة أول جملة في البرجراف... ✍️</span>')+'</div>'+
      '</div>'+
      stepArea;
  }

  app.innerHTML='<div class="hd" style="background:linear-gradient(135deg,#1E3C72,#2A5298);border-color:#FFD700"><h1>أكاديمية التأسيس والبرجراف 🧱✍️</h1><div>تأسيس صوتي سليم בـ ٣ سرعات • ألعاب دمج وحروف صامتة • ورشة البرجراف</div></div>'+
    '<div class="row" style="flex-wrap:wrap;gap:6px">'+
      tBtn('phonics','🔤','معمل الصوتيات')+
      tBtn('sent','🏗️','تكوين الجملة')+
      tBtn('verbs','⏳','الأفعال الشاذة')+
      tBtn('para','✍️','ورشة البرجراف')+
    '</div>'+
    bodyHtml+
    '<button class="btn t" onclick="home()">🏠 العودة للرئيسية</button>'+
    bnav('les');
}

function pickParaWord(oi){
  var P=FND_PARAGRAPHS[FND_PARA_IDX]||FND_PARAGRAPHS[0];
  var st=P.steps[FND_PARA_STEP];if(!st)return;
  var fb=document.getElementById('paraFb');
  if(oi===st.a){
    try{sfxOk(false)}catch(e){}
    speakAfterCheer(st.full,0.58);
    FND_PARA_STEP++;
    if(FND_PARA_STEP>=P.steps.length){
      FND_PARA_DONE=true;
      markFndDone('para_'+FND_PARA_IDX,50,50,'🎉 كتبت البرجراف كاملاً! +50 عملة ذهبية و+50 نقطة ترتيب!');
    }else{
      S.coins+=5;addPts(5);save();
    }
    foundationScr('para');
  }else{
    try{sfxBad(true)}catch(e){}
    if(fb)fb.innerHTML='<div class="cap-sec cap-trap">💡 فكّر تاني يا بطل: '+esc(st.tip)+'</div>';
  }
}


/* ==========================================================================
   v11.6 — ١) فاصل صوتي ذكي بين تشجيع المستر ونطق الجملة الإنجليزية
           ٢) حفظ النقاط تراكمياً للأبد بدون تصفير أسبوعي أو عند تغيير المرحلة
   ========================================================================== */
var CHEER_SPK_TMR=0;
function speakAfterCheer(txt,rate){
  if(S.mute||!txt)return;
  clearTimeout(CHEER_SPK_TMR);
  /* فحص ما إذا كان هناك ملف صوتي للتشجيع (ok.mp3 / combo.mp3) يعمل حالياً */
  var activeAudio=null;
  try{
    Object.keys(VOS||{}).forEach(function(k){
      var a=VOS[k];
      if(a&&!a.paused&&!a.ended&&a.currentTime>0)activeAudio=a;
    });
  }catch(e){}
  if(activeAudio){
    var doneOnce=false;
    var go=function(){
      if(doneOnce)return;doneOnce=true;
      clearTimeout(CHEER_SPK_TMR);
      CHEER_SPK_TMR=setTimeout(function(){
        if(typeof speakRate==='function'&&rate)speakRate(txt,rate);
        else speak(txt);
      },350);
    };
    activeAudio.addEventListener('ended',go,{once:true});
    /* حد أقصى للانتظار في حال تأخر حدث ended */
    var remMs=1600;
    try{
      if(activeAudio.duration&&isFinite(activeAudio.duration)){
        remMs=Math.max(500,Math.min(3500,Math.round((activeAudio.duration-activeAudio.currentTime)*1000)+350));
      }
    }catch(e){}
    CHEER_SPK_TMR=setTimeout(go,remMs);
  }else{
    /* إذا كان التشجيع نغمة فقط بدون ملف صوتي، ننتظر 950ms حتى تنتهي النغمة تماماً ثم ننطق الجملة */
    CHEER_SPK_TMR=setTimeout(function(){
      if(typeof speakRate==='function'&&rate)speakRate(txt,rate);
      else speak(txt);
    },950);
  }
}

/* --- نظام النقاط التراكمية الدائمة (Permanent Cumulative Points — بلا تصفير أبداً) --- */
function syncPermanentPts(){
  var k=wkKey();
  var cur=(S.wk&&Number(S.wk.p))||0;
  var prev=(S.prevWk&&Number(S.prevWk.p))||0;
  var lsP=(S.ls&&Number(S.ls.p))||0;
  var tot=Number(S.totalPts)||0;
  var otherStg=0;
  ['prog_p','prog_m','prog_s'].forEach(function(pk){
    if(S[pk]&&S[pk].wk&&Number(S[pk].wk.p)>0){
      otherStg=Math.max(otherStg,Number(S[pk].wk.p));
    }
  });
  /* إذا كان لدى الطالب نقاط في الأسبوع السابق وتصفرت هذا الأسبوع، نجمعها مع نقاطه الحالية! */
  var recovered=cur;
  if(S.wk&&S.wk.k===k&&prev>0&&!S.prevMerged){
    recovered=cur+prev;
    S.prevMerged=1;
  }else if(S.wk&&S.wk.k!==k&&cur>0){
    recovered=cur;
  }
  var best=Math.max(tot,recovered,prev,lsP,otherStg);
  S.totalPts=best;
  S.wk={k:k,p:best};
  return best;
}

wkPts=function(){
  return syncPermanentPts();
};

addPts=function(n){
  n=Math.round(Number(n)||0);
  if(!n)return;
  var base=syncPermanentPts();
  var nextP=Math.max(0,base+n);
  S.totalPts=nextP;
  S.wk={k:wkKey(),p:nextP};
  LBD=null;LLB=0;
  save();
  updTopPts(n);
  scheduleCloudSync();
};

/* عند تغيير المرحلة الدراسية (ابتدائي / إعدادي / ثانوي) يحتفظ الطالب بإجمالي نقاطه التراكمية ولا ترجع للصفر أبداً */
var _setStage115=setStage;
setStage=function(x){
  var keepPts=syncPermanentPts();
  _setStage115(x);
  if(keepPts>0){
    S.totalPts=Math.max(Number(S.totalPts)||0,keepPts,(S.wk&&Number(S.wk.p))||0);
    S.wk={k:wkKey(),p:S.totalPts};
    save();
    updTopPts(0);
  }
};

/* تضمين totalPts و prevWk في كود الحفظ السحابي snap() */
var _snap115=snap;
snap=function(){
  try{
    var o=JSON.parse(_snap115());
    o.totalPts=syncPermanentPts();
    o.prevWk=S.prevWk||null;
    o.prevMerged=S.prevMerged||0;
    return JSON.stringify(o);
  }catch(e){return _snap115()}
};

/* يتم تشغيل syncPermanentPts بعد load() مباشرة وليس قبلها لحماية localStorage من المسح */

/* ==========================================================================
   v10 — بطولة السنتر: سجل حصص دائم بالتاريخ + إضافة نقاط الحصة للترتيب العام
   • كل حصة تُسجَّل في g.hist (باليوم والتاريخ) ولا تُمسح عند بدء حصة جديدة
     ولا بعد إرسال التقرير على واتساب ولا عند «تصفير» إجمالي النقاط.
   • جهاز الطالب (المربوط بكود المجموعة وباسمه في الكشف) يضيف نقاط حصته
     إلى نقاط ترتيبه الأسبوعي العام مرة واحدة لكل حصة (S.clsCr).
   ========================================================================== */
var CLS_HIST_MAX=60,CLS_CREDIT_DAYS=6;
function clsLogSession(g){
  if(!g)return null;
  var rows=[],tot=0;
  (g.students||[]).forEach(function(s){if((s.lastPts||0)>0||(s.roundTurns||0)>0){rows.push({n:String(s.name||''),p:Math.max(0,Math.round(s.lastPts||0)),t:s.roundTurns||0});tot+=(s.lastPts||0)}});
  if(!rows.length)return null;
  g.hist=Array.isArray(g.hist)?g.hist:[];
  var e=null,i;
  if(g.sesId){for(i=0;i<g.hist.length;i++){if(g.hist[i]&&g.hist[i].id===g.sesId){e=g.hist[i];break}}}
  if(!e){
    var now=Date.now(),d=cDay();
    e={id:'s'+now.toString(36)+Math.random().toString(36).slice(2,5),d:d,date:dTxt(d),at:now,rows:[],tot:0};
    g.hist.unshift(e);g.sesId=e.id;
    if(g.hist.length>CLS_HIST_MAX)g.hist.length=CLS_HIST_MAX;
  }
  e.rows=rows;e.tot=tot;
  return e;
}
var _startClsLive10=startClsLive;
startClsLive=function(gid){
  var g=(S.cgrps||[]).filter(function(x){return x.id===gid})[0];
  if(g){
    /* حصة سابقة لم تُضغط فيها «إنهاء»: نثبّتها في السجل قبل تصفير عدّاد اليوم */
    if(g.sesId)clsLogSession(g);
    g.sesId=null;
  }
  _startClsLive10(gid);
};
var _pickClsLiveOpt10=pickClsLiveOpt;
pickClsLiveOpt=function(k){
  var cg=CLS_GAME,was=cg&&cg.done;
  _pickClsLiveOpt10(k);
  try{if(cg&&!was&&cg.grp){cg.grp.dirty=1;clsLogSession(cg.grp);save()}}catch(e){}
};
var _saveGrpToCloud10=saveGrpToCloud;
saveGrpToCloud=function(grp){
  try{grp.dirty=(window.FB&&FB.grpSet&&isOnline())?0:1}catch(e){}
  return _saveGrpToCloud10(grp);
};
var _finishClsSession10=finishClsSession;
finishClsSession=function(){
  var cg=CLS_GAME,e=null;
  try{if(cg&&cg.grp)e=clsLogSession(cg.grp)}catch(err){}
  _finishClsSession10();
  try{
    if(e){
      var c=app.querySelector('.card');
      if(c)c.insertAdjacentHTML('afterend','<div class="card" style="background:#CFE3D4;border-color:#2F6B4A;font-weight:800;font-size:13.5px;line-height:1.8;text-align:center">📅 اتسجلت حصة <b>'+esc(e.date)+'</b> في «سجل الحصص» ('+e.rows.length+' طالب • '+e.tot+' نقطة).<br><span class="sm">السجل دائم: مش بيتمسح بعد الإرسال على واتساب ولا مع بداية حصة جديدة. ونقاط كل طالب بتتضاف لترتيبه العام أول ما يفتح المنصة.</span></div>');
    }
  }catch(err){}
};
/* عند سحب المجموعات من السحابة: لا نخسر مجموعة فيها حصة لم تُرفع بعد، ثم نضيف نقاط الطالب */
var _syncGrps10=syncGrpsFromCloud;
syncGrpsFromCloud=function(cb){
  var keep=(S.cgrps||[]).filter(function(g){return g&&g.dirty});
  _syncGrps10(function(){
    try{
      if(keep.length){
        keep.forEach(function(k){var i=-1;(S.cgrps||[]).forEach(function(g,j){if(g.id===k.id)i=j});if(i>=0)S.cgrps[i]=k;else S.cgrps.push(k)});
        save();
        if(window.FB&&FB.grpSet&&isOnline())keep.forEach(function(k){saveGrpToCloud(k)});
      }
      clsCredit();
    }catch(e){}
    if(cb)cb(S.cgrps||[]);
  });
};
function clsMyName(g){
  var m=(S.clsMe&&g&&S.clsMe[g.id])||'';
  return String(m||S.nick||'').trim();
}
function clsIsMe(g,name){var me=clsMyName(g);return !!me&&String(name||'').trim()===me}
function clsMeBtn(g,st,isMe){
  if(isMe||T_AUTH||!g)return '';
  if(S.clsMe&&S.clsMe[g.id])return '';
  var hasNick=(g.students||[]).some(function(x){return S.nick&&String(x.name||'').trim()===S.nick.trim()});
  if(hasNick)return '';
  var idx=(g.students||[]).indexOf(st);
  return '<button class="ch-me" onclick="clsLinkMe(\''+g.id+'\','+idx+')">ده أنا 🙋</button>';
}
function clsLinkMe(gid,idx){
  var g=(S.cgrps||[]).filter(function(x){return x.id===gid})[0],st=g&&(g.students||[])[idx];
  if(!st)return;
  if(!confirm('هل أنت «'+st.name+'»؟\nهيتم ربط جهازك بالاسم ده في المجموعة، ونقاط حصصك هتتضاف لترتيبك العام. الربط مرة واحدة ومش بيتغير إلا من المستر.'))return;
  S.clsMe=(S.clsMe&&typeof S.clsMe==='object')?S.clsMe:{};
  S.clsMe[gid]=String(st.name).trim();save();
  try{sfxChest()}catch(e){}
  var got=clsCredit();
  if(!got)showToast('✅ تم ربطك باسم «'+st.name+'» — نقاط حصصك الجاية هتتضاف لترتيبك العام');
  if($('#lb'))renderClsPublicBoard($('#lb'));
}
function clsCredit(){
  if(T_AUTH)return 0;
  var codes=S.clsCodes||[],today=cDay(),sum=0,dates=[],ch=false;
  if(!codes.length)return 0;
  S.clsCr=(S.clsCr&&typeof S.clsCr==='object'&&!Array.isArray(S.clsCr))?S.clsCr:{};
  (S.cgrps||[]).forEach(function(g){
    if(!g||!g.code||codes.indexOf(String(g.code).toUpperCase())<0)return;
    var me=clsMyName(g);if(!me)return;
    (g.hist||[]).forEach(function(s){
      if(!s||!s.id)return;
      var r=(s.rows||[]).filter(function(x){return String(x.n||'').trim()===me})[0];
      if(!r)return;
      var key=g.id+':'+s.id,had=Number(S.clsCr[key])||0,p=Math.max(0,Math.min(20000,Math.round(Number(r.p)||0)));
      if(p<=had)return;
      S.clsCr[key]=p;ch=true;
      if(today-(Number(s.d)||0)>CLS_CREDIT_DAYS)return; /* حصة قديمة: تُعلَّم فقط ولا تدخل ترتيب أسبوع لاحق */
      sum+=(p-had);if(dates.indexOf(s.date)<0)dates.push(s.date);
    });
  });
  var ks=Object.keys(S.clsCr);
  if(ks.length>400){ks.slice(0,ks.length-400).forEach(function(k){delete S.clsCr[k]})}
  if(sum>0){
    addPts(sum);save();submit();
    setTimeout(function(){try{sfxChest()}catch(e){}showToast('🏫 نقاط بطولة السنتر ('+dates.join(' ، ')+'): +'+sum+' نقطة اتضافت لترتيبك العام!')},700);
  }else if(ch)save();
  return sum;
}
function clsHistHtml(g,open){
  var H=(g&&g.hist)||[];
  if(!H.length)return '<div class="sm" style="text-align:center;padding:8px">لسه مفيش حصص مسجلة في السجل. أول حصة هتخلص هتظهر هنا بتاريخها.</div>';
  return H.map(function(s,i){
    var rows=(s.rows||[]).slice().sort(function(a,b){return (b.p||0)-(a.p||0)});
    return '<details class="ch-ses"'+((open&&i===0)?' open':'')+'><summary><span class="d">📅 '+esc(s.date||'')+'</span><span class="sp"></span><span class="sm">'+rows.length+' طالب • '+(s.tot||0)+' نقطة ▾</span></summary>'+
      '<div class="ch-rows">'+rows.map(function(r,j){
        var rk=j+1;
        return '<div class="ch-r'+(clsIsMe(g,r.n)?' me':'')+'"><b style="min-width:32px">'+(rk===1?'🥇':(rk===2?'🥈':(rk===3?'🥉':'#'+rk)))+'</b><span class="sp">'+esc(r.n)+'</span><button class="ch-me" style="background:linear-gradient(135deg,#1E3C72,#2A5298);color:#FFD700;border-color:#FFD700" onclick="openClsCert(\''+g.id+'\','+rk+',\''+esc(r.n).replace(/'/g,"\\'")+'\','+(r.p||0)+','+(r.ok||0)+','+(r.a||1)+','+(r.p||0)+',\''+esc(s.date||'').replace(/'/g,"\\'")+'\')">🎓 شهادة الحصة</button><b>+'+(r.p||0)+'</b></div>';
      }).join('')+
      (T_AUTH?'<button class="pwb" style="margin-top:6px;min-height:34px;font-size:12.5px" onclick="shareClsSession(\''+g.id+'\',\''+s.id+'\')">📲 إرسال تقرير هذه الحصة على واتساب</button>':'')+
      '</div></details>';
  }).join('');
}
function clsHistBlock(g){
  return '<div style="margin-top:12px;display:flex;flex-direction:column;gap:6px"><div class="tag g">📅 سجل الحصص باليوم والتاريخ ('+(((g&&g.hist)||[]).length)+')</div>'+clsHistHtml(g,false)+'</div>';
}
function shareClsSession(gid,sid){
  var g=(S.cgrps||[]).filter(function(x){return x.id===gid})[0];if(!g)return;
  var s=(g.hist||[]).filter(function(x){return x.id===sid})[0];if(!s)return;
  var rows=(s.rows||[]).slice().sort(function(a,b){return (b.p||0)-(a.p||0)});
  var txt='🏆 *نتيجة بطولة حصة السنتر - مستر عبدالرحمن حسنين* 🏫\n'+
    '📌 المجموعة: *'+g.name+'* ('+gName(g.grade||1,g.stage)+')\n'+
    '📅 الحصة: *'+(s.date||'')+'*\n\n'+
    rows.map(function(r,i){return (i===0?'🥇':(i===1?'🥈':(i===2?'🥉':(i+1)+'-')))+' '+r.n+' (+'+(r.p||0)+' نقطة)'}).join('\n')+
    '\n\n🌟 نقاط الحصة بتتضاف لترتيب كل طالب العام في المنصة. ادخل بكود المجموعة ('+(g.code||'')+'): '+location.href.split('?')[0];
  window.open('https://wa.me/?text='+encodeURIComponent(txt),'_blank');
}
function tClsHistScr(gid){
  if(!T_AUTH){tPinScr();return}
  var g=(S.cgrps||[]).filter(function(x){return x.id===gid})[0];if(!g){tPanelScr();return}
  app.classList.remove('fade-in');void app.offsetWidth;app.classList.add('fade-in');
  var n=(g.hist||[]).length;
  app.innerHTML='<div class="hd" style="background:linear-gradient(135deg,#2F5F5A,#1B3B38);border-color:#FFD700"><h1>📅 سجل حصص المجموعة</h1><div>'+esc(g.name)+' • '+gName(g.grade||1,g.stage)+' • '+n+' حصة مسجلة</div></div>'+
    '<div class="card" style="font-size:13px;font-weight:700;line-height:1.8">كل حصة بطولة بتتسجل هنا بيومها وتاريخها ونقاط كل طالب فيها. السجل <b>دائم</b>: مش بيتمسح بعد إرسال التقرير على واتساب، ولا مع بداية حصة جديدة، ولا مع زر «تصفير» (التصفير بيصفّر الإجمالي بس). بيتحفظ آخر '+CLS_HIST_MAX+' حصة.</div>'+
    clsHistHtml(g,true)+
    '<button class="btn t" onclick="tPanelScr()">رجوع للوحة المستر</button>';
}
var _onFB10=window.onFB;
window.onFB=function(){
  if(_onFB10)_onFB10();
  setTimeout(function(){try{if(!T_AUTH&&(S.clsCodes||[]).length)syncGrpsFromCloud(function(){})}catch(e){}},3500);
};
/* شارة الاتصال: على الموبايل نقطة خضراء فقط لتوفير مساحة لاسم المستر */
var _updNet10=updNet;
updNet=function(){
  _updNet10();
  var el=document.getElementById('netBadge');
  if(el&&isOnline())el.innerHTML='🟢<span class="lg"> متصل</span>';
};


/* ==========================================================================
   v11.7 — الحماية الثلاثية لبيانات الطالب + منع التصفير عند التحديث (Refresh)
           + استرجاع الحساب والنقاط تلقائياً من السحابة بدون تكرار الاسم في الترتيب
   ========================================================================== */
var _LOAD_DONE=false;

function saveIdCookie(){
  try{
    if(!S||!S.uid)return;
    var mini=JSON.stringify({
      u:S.uid,
      n:S.nick||'',
      st:S.stage||'',
      gr:S.grade||0,
      p:Math.max(Number(S.totalPts)||0,(S.wk&&Number(S.wk.p))||0),
      c:Number(S.coins)||0,
      mx:Number(S.max)||1,
      rc:S.rc||''
    });
    document.cookie='qd_id_bak='+encodeURIComponent(mini)+';max-age=31536000;path=/;SameSite=Lax';
  }catch(e){}
}

function readIdCookie(){
  try{
    var m=document.cookie.match(/(?:^|;\s*)qd_id_bak=([^;]+)/);
    if(!m)return null;
    return JSON.parse(decodeURIComponent(m[1]));
  }catch(e){return null}
}

/* تعديل load() لقراءة النسخة الأساسية، أو النسخة الاحتياطية qd_v2_bak، أو كوكي الطوارئ */
var _origLoad116=load;
load=function(){
  var rawMain=null,rawBak=null;
  try{rawMain=localStorage.getItem('qd_v2')}catch(e){}
  try{rawBak=localStorage.getItem('qd_v2_bak')}catch(e){}
  var objMain=null,objBak=null;
  try{if(rawMain)objMain=JSON.parse(rawMain)}catch(e){}
  try{if(rawBak)objBak=JSON.parse(rawBak)}catch(e){}

  /* لو النسخة الأساسية فاضية أو ممسوحة بالخطأ بينما النسخة الاحتياطية فيها اسم الطالب أو نقاطه، نسترجع الاحتياطية فوراً */
  var mainScore=(objMain&&((objMain.wk&&Number(objMain.wk.p))||Number(objMain.totalPts)||0))||0;
  var bakScore=(objBak&&((objBak.wk&&Number(objBak.wk.p))||Number(objBak.totalPts)||0))||0;
  var useBak=false;
  if(!objMain&&objBak)useBak=true;
  else if(objMain&&objBak){
    if((!objMain.stage||!objMain.nick)&&(objBak.stage&&objBak.nick))useBak=true;
    else if(bakScore>mainScore)useBak=true;
  }
  if(useBak&&rawBak){
    try{localStorage.setItem('qd_v2',rawBak)}catch(e){}
  }

  _origLoad116();

  /* لو لسه مفيش بيانات، نفحص كوكي الطوارئ */
  var ck=readIdCookie();
  if(ck&&ck.u){
    if(!S.stage&&ck.st){
      S.uid=ck.u;
      S.nick=ck.n||S.nick;
      S.stage=ck.st;
      S.grade=ck.gr||1;
      S.coins=Math.max(Number(S.coins)||0,Number(ck.c)||0);
      S.max=Math.max(Number(S.max)||1,Number(ck.mx)||1);
      if(ck.rc&&!S.rc){S.rc=ck.rc;S.rcOk=1}
    }
    var ckPts=Number(ck.p)||0;
    if(ckPts>0){
      S.totalPts=Math.max(Number(S.totalPts)||0,ckPts);
      S.wk={k:wkKey(),p:Math.max((S.wk&&Number(S.wk.p))||0,S.totalPts)};
    }
  }

  _LOAD_DONE=true;
  syncPermanentPts();
  save();
};

/* تعديل save() لمنع أي حفظ قبل اكتمال load()، وحفظ نسخة احتياطية محمية دائماً */
save=function(){
  if(!_LOAD_DONE)return;
  try{
    var str=JSON.stringify(S);
    localStorage.setItem('qd_v2',str);
    /* لا نحدّث النسخة الاحتياطية إلا إذا كان الحساب مكتملاً (فيه مرحلة واسم) أو نقاطه أكبر */
    if(S&&S.stage&&S.nick){
      localStorage.setItem('qd_v2_bak',str);
      saveIdCookie();
    }
  }catch(e){}
};

/* استرجاع تلقائي من السحابة (Cloud Auto-Recovery):
   ١) لو عند الطالب كود حفظ سحابي S.rc ونقاطه على السحابة أعلى، يسترجعها تلقائياً.
   ٢) لو اضطر الطالب يكتب اسمه من جديد بعد مسح المتصفح، نبحث عن اسمه في ترتيب الأسبوع الحالي والسابق،
      ونسترجع له الـ uid القديم ونقاطه (الـ 5000+ أو الـ 20000+) عشان ميتكررش اسمه مرتين في الترتيب وميضيعش مجهوده! */
function autoRecoverFromCloud(cb){
  if(!window.FB||!S.nick||!S.stage){if(cb)cb(false);return}
  var w=wkKey();
  var stSuffix=(S.stage==='p'?'p':(S.stage==='s'?'s':''));
  var wkList=[String(w)+stSuffix, String(w-1)+stSuffix];
  if(S.grade){
    wkList.push(String(w)+stSuffix+'g'+S.grade);
    wkList.push(String(w-1)+stSuffix+'g'+S.grade);
  }
  if(!FB.findByName){if(cb)cb(false);return}
  FB.findByName(wkList, S.nick.trim()).then(function(matches){
    if(!matches||!matches.length){if(cb)cb(false);return}
    /* نرتب النتائج حسب الأعلى نقاطاً */
    matches.sort(function(a,b){return (Number(b.pts)||0)-(Number(a.pts)||0)});
    var best=matches[0];
    var cloudPts=Number(best.pts)||0;
    var myPts=syncPermanentPts();
    var changed=false;
    /* لو لقينا حساب بنفس الاسم ونقاطه أعلى (أو المستخدم لسه نقاطه 0)، نربطه بنفس الـ uid القديم عشان ميعملش اسم مكرر في الترتيب ونسترجع نقاطه! */
    if(best.id && best.id!==S.uid && (myPts===0 || cloudPts>myPts)){
      S.uid=best.id;
      changed=true;
    }
    if(cloudPts>myPts){
      S.totalPts=cloudPts;
      S.wk={k:w,p:cloudPts};
      changed=true;
    }
    if(changed){
      save();
      updTopPts(0);
      showToast('☁️ تم استرجاع حسابك ونقاطك المحفوظة ('+S.totalPts+' نقطة) بنجاح!');
      submitP();
    }
    if(cb)cb(changed);
  }).catch(function(){if(cb)cb(false)});
}

/* استدعاء الاسترجاع السحابي عند حفظ الاسم لأول مرة أو عند فتح المنصة */
var _saveNick116=saveNick;
saveNick=function(){
  var v=$('#nk')?$('#nk').value.trim().replace(/\s+/g,' ').slice(0,14):'';
  if(nickErr(v))return;
  S.nick=v;save();
  autoRecoverFromCloud(function(){
    submit();
    if(NEXT){var f=NEXT;NEXT=null;f()}else board();
  });
};

var _saveNickReq116=saveNickReq;
saveNickReq=function(){
  var v=$('#nk')?$('#nk').value.trim().replace(/\s+/g,' ').slice(0,14):'',e=nickErr(v);
  if(e){rmsg(e);return}
  S.nick=v;if(!S.t0){S.t0=Date.now();S.fresh=1}S.regW=wkId(wkKey());save();
  autoRecoverFromCloud(function(){
    submit();home();
  });
};

var _onFB116=window.onFB;
window.onFB=function(){
  if(_onFB116)_onFB116();
  setTimeout(function(){
    /* لو الطالب داخل ومعاه اسم ومرحلة، نتأكد إن نقاطه على السحابة مش أعلى من المحلي (حماية ضد أي تصفير سابق) */
    if(S.nick&&S.stage){
      autoRecoverFromCloud(function(rec){
        if(rec&&$('#topPtsVal'))updTopPts(0);
      });
    }
  },1200);
};

load();applyTheme();DB=daily();!S.stage?stageScr():(!S.grade?gradeScr():(!S.nick?nickReq():home()));if(RQ&&S.stage&&S.grade&&!S.rm)roomScr(RQ.toUpperCase());
setupManifest();setupSW();updNet();updTopPts(0);checkUrlGiftLink();updInstallBtn();syncMode();renderSide();if(isOnline()&&S.pendSync)setTimeout(flushSync,4000);

/* ==========================================================================
   v12.2 — تحديث بطولة السنتر والترتيب الدائم (أبطال تحدي الأصحاب):
   ١) إلغاء التصفير الأسبوعي يوم الجمعة نهائياً: الترتيب دائم وتراكمي (alltime)
      ويعرض جميع الطلاب المسجلين (BN = 200) تحت اسم «أبطال تحدي الأصحاب».
   ٢) ويدجت «🏆 أبطال تحدي الأصحاب» في الشاشة الرئيسية بشكل جمالي ومريح بصرياً.
   ٣) عداد وقت لكل سؤال في بطولة السنتر (15/20/30ث) مع فتح خطف السؤال تلقائياً
      بمجرد انتهاء الوقت حتى لا يطول وقت الحل.
   ٤) لعبة جديدة داخل بطولة السنتر: «📖 تحدي قراءة أكبر عدد من الكلمات»
      مناسبة لصف المجموعة مع عداد وقت وتتويج أسرع قارئ!
   ٥) تخصيص صارم للأسئلة حسب صف المجموعة في بطولة السنتر.
   ٦) رفع نقاط طلاب بطولة السنتر مباشرة إلى الترتيب العام «أبطال تحدي الأصحاب».
   ========================================================================== */

/* ١. تثبيت مفتاح الترتيب ليكون دائماً بدون تصفير يوم الجمعة */
wkId=function(k){
  var suf=(S.stage==='p'?'p':(S.stage==='s'?'s':''));
  return 'alltime'+suf;
};
gId=function(k,g){
  return wkId(k)+'g'+(g||S.grade||1);
};
leftTxt=function(){return 'ترتيب دائم بدون تصفير 🛡️'};

/* تحديث لوحة الترتيب لتعرض «أبطال تحدي الأصحاب» بدون تصفير الجمعة */
var _board122=board;
board=function(t){
  _board122(t);
  try{
    var hdH1=app.querySelector('.hd h1');
    var hdSub=app.querySelector('.hd div');
    if(hdH1)hdH1.textContent='أبطال تحدي الأصحاب 🏆';
    if(hdSub)hdSub.textContent=stgFullLbl()+' • الترتيب التراكمي الدائم (بدون تصفير)';
    /* إخفاء صندوق "أبطال الأسبوع اللي فات" لأنه لم يعد هناك تصفير أسبوعي */
    var pvEl=document.getElementById('pv');
    if(pvEl)pvEl.style.display='none';
    /* تحديث بطاقة مواعيد الأسبوع لتوضح أن الترتيب دائم */
    var tags=app.querySelectorAll('.tag.g');
    tags.forEach(function(tg){
      if(tg.textContent.indexOf('مواعيد الأسبوع')>=0){
        tg.textContent='🏆 أبطال تحدي الأصحاب — الترتيب الدائم';
        var card=tg.parentNode;
        if(card){
          card.innerHTML='<div class="tag g">🏆 أبطال تحدي الأصحاب — الترتيب التراكمي الدائم</div>'+
            '<div style="margin-top:6px;line-height:1.8">🛡️ <b>تم إلغاء التصفير الأسبوعي!</b> كل نقطة تجمعها في المنصة أو في <b>بطولة السنتر</b> محفوظة في رصيدك للأبد، وكل من سجل ولعب يظهر اسمه هنا في قائمة أبطال تحدي الأصحاب!</div>';
        }
      }
    });
  }catch(e){}
};

/* ٢. ويدجت «أبطال تحدي الأصحاب» في الشاشة الرئيسية */
var HOME_LB_CACHE={t:0,k:'',rows:[]};
function loadHomeLbWidget(){
  var box=document.getElementById('homeLbList');
  if(!box)return;
  var key=wkId(wkKey());
  var myPts=wkPts(),myNm=effNick();
  function renderList(list){
    var el=document.getElementById('homeLbList');
    if(!el)return;
    var arr=(list||[]).slice();
    var myIdx=-1;
    for(var i=0;i<arr.length;i++){if(arr[i].id===S.uid){myIdx=i;break}}
    if(myIdx>=0){arr[myIdx].pts=Math.max(arr[myIdx].pts||0,myPts);arr[myIdx].name=myNm}
    else if(myPts>0){arr.push({id:S.uid,name:myNm,pts:myPts})}
    arr.sort(function(a,b){return (b.pts||0)-(a.pts||0)});
    if(!arr.length){
      el.innerHTML='<div class="sm" style="text-align:center;padding:6px">كن أول بطل يسجل نقاطه في أبطال تحدي الأصحاب! 🚀</div>';
      return;
    }
    var top5=arr.slice(0,5);
    var html=top5.map(function(x,idx){
      var rk=idx+1,isMe=(x.id===S.uid);
      var m=rk===1?'🥇':(rk===2?'🥈':(rk===3?'🥉':'#'+rk));
      return '<div class="hm-lb-r'+(rk===1?' top1':'')+(isMe?' me':'')+'">'+
        '<span class="rk">'+m+'</span>'+
        '<span class="nm">'+esc(x.name)+'</span>'+
        '<span class="pt">'+(x.pts||0)+' نقطة</span>'+
      '</div>';
    }).join('');
    var myRank=-1;
    for(var j=0;j<arr.length;j++){if(arr[j].id===S.uid){myRank=j+1;break}}
    if(myRank>5){
      html+='<div class="hm-lb-r me" style="margin-top:2px"><span class="rk">#'+myRank+'</span><span class="nm">'+esc(myNm)+' (أنت)</span><span class="pt">'+myPts+' نقطة</span></div>';
    }
    el.innerHTML=html;
  }
  if(HOME_LB_CACHE.k===key && Date.now()-HOME_LB_CACHE.t<60000 && HOME_LB_CACHE.rows.length){
    renderList(HOME_LB_CACHE.rows);
    return;
  }
  if(!window.FB||!FB.top){
    renderList([]);
    return;
  }
  FB.top(key,25).then(function(r){
    HOME_LB_CACHE={t:Date.now(),k:key,rows:r||[]};
    renderList(r||[]);
  }).catch(function(){renderList([])});
}

/* ٦. رفع نقاط طلاب بطولة السنتر مباشرة إلى الترتيب العام «أبطال تحدي الأصحاب» */
function syncClsStudentsToGeneralBoard(g){
  if(!g||!window.FB||!FB.submit)return;
  var suf=(g.stage==='p'?'p':(g.stage==='s'?'s':''));
  var allWk='alltime'+suf;
  var grWk=allWk+'g'+(g.grade||1);
  (g.students||[]).forEach(function(st,idx){
    var pts=Math.round(Number(st.pts)||0);
    if(pts<=0)return;
    var cleanId='cls_'+String(g.id||'g').replace(/[^a-zA-Z0-9_]/g,'')+'_'+idx;
    var nm=String(st.name||'بطل').trim().slice(0,14);
    try{
      FB.submit(allWk,cleanId,nm,pts).catch(function(){});
      FB.submit(grWk,cleanId,nm,pts).catch(function(){});
    }catch(e){}
  });
}

var _finishCls122=finishClsSession;
finishClsSession=function(){
  if(CLS_TMR){clearInterval(CLS_TMR);CLS_TMR=null}
  var cg=CLS_GAME;
  if(cg&&cg.grp){syncClsStudentsToGeneralBoard(cg.grp)}
  _finishCls122();
};

/* ٣. تخصيص صارم للأسئلة حسب صف المجموعة في بطولة السنتر */
genClsQuestions=function(g,src,count){
  count=count||35;
  var st=g.stage||'m',gr=g.grade||1,pool=[];
  var stgC=(st==='s'?SEC_CURR:(typeof CURRICULUM!=='undefined'?CURRICULUM[st]:null));
  /* ١) إذا اختار المستر وحدة أو قصة معينة لهذا الصف */
  if(src!=='all'&&stgC&&stgC[gr]){
    var cData=stgC[gr];
    var raw=src.charAt(0)==='u'?cData.units[+src.slice(1)]:cData.story[+src.slice(1)];
    if(raw&&raw.length){
      pool=raw.map(function(q){return [q.q,q.ar||'',q.o,q.a,q.hint||'',src.charAt(0)==='u'?'mc':'st',st]});
    }
  }
  /* ٢) الشامل: أسئلة منهج هذا الصف تحديداً أولاً (بدون خلط الصفوف الأعلى أو الأدنى) */
  if(!pool.length&&stgC&&stgC[gr]){
    var exactC=stgC[gr];
    (exactC.units||[]).forEach(function(u){
      (u||[]).forEach(function(q){pool.push([q.q,q.ar||'',q.o,q.a,q.hint||'','mc',st])});
    });
    (exactC.story||[]).forEach(function(ch){
      (ch||[]).forEach(function(q){pool.push([q.q,q.ar||'',q.o,q.a,q.hint||'','st',st])});
    });
  }
  /* ٣) إضافة أسئلة تأسيسية مطابقة لمستوى الصف فقط إذا كان البنك أقل من المطلوب */
  if(st==='p'){
    if(gr===1)pool=pool.concat(GRADE_FOUNDATION_Q.p1);
    else if(gr===2)pool=pool.concat(GRADE_FOUNDATION_Q.p2);
    else if(gr===3)pool=pool.concat(GRADE_FOUNDATION_Q.p3);
  }
  if(pool.length<12){
    var genIdx=getStagePool(st,gr);
    var extra=shuffle(genIdx.map(function(i){return Q[i]})).slice(0,20);
    pool=pool.concat(extra);
  }
  if(!pool.length)pool=Q.filter(function(q){return q[6]===st});
  var out=[];
  while(out.length<count){out=out.concat(shuffle(pool.slice()))}
  return out.slice(0,count);
};

/* ٤. إعداد بطولة السنتر: اختيار نوع اللعبة (أسئلة بوقت / تحدي قراءة الكلمات) + مدة العداد */
var CLS_GAME_TYPE='quiz'; /* 'quiz' | 'read' */
var CLS_Q_SEC=20;         /* وقت السؤال في مسابقة الأسئلة: 15 | 20 | 30 | 0 */
var CLS_READ_SEC=45;      /* مدة تحدي قراءة الكلمات: 30 | 45 | 60 */
var CLS_TMR=null;

clsSetupArena=function(gid){
  if(CLS_TMR){clearInterval(CLS_TMR);CLS_TMR=null}
  var g=(S.cgrps||[]).filter(function(x){return x.id===gid})[0];
  if(!g||!g.students||!g.students.length){rmsg('أضف طلاباً للمجموعة أولاً!');return}
  var stgName=gName(g.grade||1,g.stage);

  var typeBtn=function(k,ic,lbl,sub){
    var act=(CLS_GAME_TYPE===k);
    return '<button class="card" style="flex:1;cursor:pointer;text-align:center;padding:12px 8px;border-width:3px;'+(act?'background:linear-gradient(135deg,#1E3C72,#2A5298);color:#FFF;border-color:#FFD700':'')+'" onclick="CLS_GAME_TYPE=\''+k+'\';clsSetupArena(\''+gid+'\')">'+
      '<div style="font-size:28px;line-height:1">'+ic+'</div>'+
      '<div style="font-weight:900;font-size:15px;margin-top:4px;color:'+(act?'#FFD700':'#7A3B3B')+'">'+lbl+'</div>'+
      '<div style="font-size:11.5px;margin-top:3px;opacity:.9">'+sub+'</div>'+
    '</button>';
  };

  var bodyHtml='';
  if(CLS_GAME_TYPE==='quiz'){
    var srcBtn=function(k,lbl){
      return '<button class="pwb" style="flex:1 1 30%;font-size:12px;'+(CLS_SRC===k?'background:#2F5F5A;color:#FFE9B8;border-color:#FFD700':'')+'" onclick="CLS_SRC=\''+k+'\';clsSetupArena(\''+gid+'\')">'+lbl+'</button>';
    };
    var modeBtn=function(k,lbl,sub){
      return '<button class="card" style="flex:1 1 30%;cursor:pointer;text-align:center;padding:10px 6px;border-width:2.5px;'+(CLS_MODE===k?'background:linear-gradient(135deg,#FFFDF5,#FCE8B2);border-color:#2F6B4A':'')+'" onclick="CLS_MODE=\''+k+'\';clsSetupArena(\''+gid+'\')">'+
        '<div style="font-weight:900;font-size:14px;color:#7A3B3B">'+lbl+'</div>'+
        '<div class="sm" style="font-size:11px;margin-top:3px">'+sub+'</div>'+
      '</button>';
    };
    var szBtn=function(num){
      return '<button class="pwb" style="'+(CLS_SQUAD_SZ===num?'background:#7A3B3B;color:#FFE9B8;border-color:#FFD700':'')+'" onclick="CLS_SQUAD_SZ='+num+';clsSetupArena(\''+gid+'\')">'+num+' طلاب</button>';
    };
    var tmBtn=function(sec,lbl){
      return '<button class="pwb" style="'+(CLS_Q_SEC===sec?'background:#B23A3A;color:#FFE9B8;border-color:#FFD700':'')+'" onclick="CLS_Q_SEC='+sec+';clsSetupArena(\''+gid+'\')">'+lbl+'</button>';
    };
    bodyHtml=
      '<div class="card">'+
        '<div class="tag g" style="margin-bottom:8px">٢. مصدر الأسئلة (مخصصة لمستوى '+stgName+' فقط 🎯)</div>'+
        '<div class="row" style="flex-wrap:wrap;gap:6px">'+
          srcBtn('all','🌟 شامل منهج '+stgName)+
          srcBtn('u0','📘 Unit 1')+srcBtn('u1','📘 Unit 2')+srcBtn('u2','📘 Unit 3')+
          srcBtn('u3','📘 Unit 4')+srcBtn('u4','📘 Unit 5')+srcBtn('u5','📘 Unit 6')+
          srcBtn('s0','📖 Story Ch 1')+srcBtn('s1','📖 Story Ch 2')+srcBtn('s2','📖 Story Ch 3')+
        '</div>'+
      '</div>'+
      '<div class="card">'+
        '<div class="tag" style="margin-bottom:8px;background:#B23A3A">٣. عداد وقت السؤال (خطف السؤال تلقائياً عند انتهاء الوقت ⚡)</div>'+
        '<div class="row" style="gap:6px">'+
          tmBtn(15,'⏱️ 15 ثانية')+tmBtn(20,'⏱️ 20 ثانية')+tmBtn(30,'⏱️ 30 ثانية')+tmBtn(0,'♾️ بدون وقت')+
        '</div>'+
      '</div>'+
      '<div class="card">'+
        '<div class="tag" style="margin-bottom:8px">٤. نظام مشاركة الطلاب</div>'+
        '<div class="row" style="gap:6px;flex-wrap:wrap">'+
          modeBtn('turn','🎯 فردي + خطف تلقائي','طالب واحد بوقت محدد، ولو انتهى وقته يخطفه غيره فوراً!')+
          modeBtn('squad','⚡ دفعة الأبطال','يسأل '+CLS_SQUAD_SZ+' طلاب معاً في نفس السؤال بالتساوي')+
          modeBtn('buzz','✋ رفع اليد الحر','تختار بنفسك أول طالب يرفع يده للإجابة')+
        '</div>'+
        (CLS_MODE==='squad'?'<div style="margin-top:8px"><div class="sm" style="margin-bottom:4px">عدد الطلاب في كل سؤال:</div><div class="row" style="gap:6px">'+szBtn(2)+szBtn(3)+szBtn(4)+'</div></div>':'')+
      '</div>'+
      '<button class="btn" style="font-size:20px;background:linear-gradient(135deg,#2F6B4A,#1B432C);border-color:#FFD700" onclick="startClsLive(\''+gid+'\')">🚀 انطلاق مسابقة الأسئلة الآن!</button>';
  }else{
    var rTmBtn=function(sec){
      return '<button class="pwb" style="'+(CLS_READ_SEC===sec?'background:#1E3C72;color:#FFD700;border-color:#FFD700':'')+'" onclick="CLS_READ_SEC='+sec+';clsSetupArena(\''+gid+'\')">⏱️ '+sec+' ثانية</button>';
    };
    bodyHtml=
      '<div class="card" style="background:linear-gradient(135deg,#EAF3FA,#FFF8E7);border-color:#1E3C72;line-height:1.8;font-size:13.5px;font-weight:700">'+
        '<div class="tag g" style="background:#1E3C72;margin-bottom:8px">📖 قواعد تحدي قراءة أكبر عدد من الكلمات</div>'+
        '• تظهر أمام الطالب كلمات إنجليزية مناسبة لصف <b>'+stgName+'</b> واحدة تلو الأخرى بخط ضخم وواضح.<br>'+
        '• المستر يضغط <b>«✅ قرأها صح»</b> أو <b>«⏭️ تخطي»</b> مع كل كلمة، والطالب الذي يقرأ أكبر عدد صح قبل انتهاء الوقت يفوز بالمركز الأول!<br>'+
        '• كل كلمة صحيحة = <b>+15 نقطة</b> تُضاف لرصيد الطالب في السنتر وفي <b>أبطال تحدي الأصحاب</b>!'+
      '</div>'+
      '<div class="card">'+
        '<div class="tag" style="margin-bottom:8px">٢. مدة جولة القراءة لكل طالب</div>'+
        '<div class="row" style="gap:8px">'+rTmBtn(30)+rTmBtn(45)+rTmBtn(60)+'</div>'+
      '</div>'+
      '<button class="btn" style="font-size:20px;background:linear-gradient(135deg,#1E3C72,#2A5298);border-color:#FFD700" onclick="startClsReadArena(\''+gid+'\')">📖 انطلاق تحدي قراءة الكلمات الآن!</button>';
  }

  app.innerHTML='<div class="hd" style="background:linear-gradient(135deg,#7A3B3B,#4A1C1C);border-color:#FFD700"><h1>إعداد بطولة الحصة 🏫⚡</h1><div>'+esc(g.name)+' • الصف '+stgName+' ('+g.students.length+' طالب)</div></div>'+
    '<div class="card">'+
      '<div class="tag g" style="margin-bottom:8px">١. اختار نوع اللعبة في حصة اليوم</div>'+
      '<div class="row" style="gap:8px">'+
        typeBtn('quiz','❓','مسابقة الأسئلة بوقت','أسئلة منهج '+stgName+' + عداد وقت وخطف السؤال')+
        typeBtn('read','📖','تحدي قراءة الكلمات','قراءة أكبر عدد من الكلمات صح قبل انتهاء الوقت!')+
      '</div>'+
    '</div>'+
    bodyHtml+
    '<button class="btn t" onclick="tPanelScr()">رجوع للمجموعات</button>';
};

/* إضافة عداد الوقت التلقائي لشاشة مسابقة الأسئلة في بطولة السنتر */
var _showClsLiveQ122=showClsLiveQ;
showClsLiveQ=function(){
  if(CLS_TMR){clearInterval(CLS_TMR);CLS_TMR=null}
  _showClsLiveQ122();
  var cg=CLS_GAME;
  if(!cg||cg.done||!CLS_Q_SEC||CLS_Q_SEC<=0)return;
  var qbox=app.querySelector('.cls-qbox');
  if(!qbox)return;
  var left=CLS_Q_SEC;
  var tmHtml='<div class="cls-tm-wrap" id="clsTmWrap">'+
    '<span class="sm" style="white-space:nowrap">⏱️ الوقت:</span>'+
    '<div class="cls-tm-bar"><i id="clsTmBar" style="width:100%"></i></div>'+
    '<span class="cls-tm-num" id="clsTmNum">'+left+'ث</span>'+
  '</div>';
  qbox.insertAdjacentHTML('beforebegin',tmHtml);
  CLS_TMR=setInterval(function(){
    if(!CLS_GAME||CLS_GAME!==cg||cg.done||!document.getElementById('clsTmNum')){
      clearInterval(CLS_TMR);CLS_TMR=null;return;
    }
    left-=0.1;
    if(left<=0){
      left=0;
      clearInterval(CLS_TMR);CLS_TMR=null;
      onClsTimeOut();
      return;
    }
    var bar=document.getElementById('clsTmBar'),num=document.getElementById('clsTmNum');
    if(bar){
      bar.style.width=Math.max(0,(left/CLS_Q_SEC)*100)+'%';
      bar.style.background=left<=5?'#B23A3A':(left<=10?'#C9973F':'#2F6B4A');
    }
    if(num){
      num.textContent=Math.ceil(left)+'ث';
      num.classList.toggle('urg',left<=5);
    }
  },100);
};

function onClsTimeOut(){
  var cg=CLS_GAME;if(!cg||cg.done)return;
  sfxBad(true);
  var curSt=cg.grp.students[cg.curStIdx]||cg.grp.students[0];
  var fb=document.getElementById('clsFb');
  if(!fb)return;
  if(cg.mode==='turn'&&!cg.stealMode){
    fb.innerHTML='<div class="card" style="background:linear-gradient(135deg,#FFF3E0,#FFCCBC);border:2.5px solid #B23A3A;text-align:center">'+
      '<div style="font-weight:900;font-size:17px;color:#8B2E2E">⏰ انتهى وقت «'+esc(curSt.name)+'»!</div>'+
      '<div class="sm" style="margin:4px 0 8px">السؤال الآن متاح للخطف السريع لطالب آخر بـ +50 نقطة!</div>'+
      '<button class="btn" style="width:100%;font-size:18px;background:linear-gradient(135deg,#C9973F,#8A5A1E);border-color:#FFD700" onclick="stealClsQuestion()">⚡ خطف السؤال لطالب آخر الآن!</button>'+
    '</div>';
  }else{
    fb.innerHTML='<div class="card" style="background:#FFCCBC;border:2px solid #B23A3A;text-align:center;font-weight:900;color:#8B2E2E">⏰ انتهى وقت السؤال! تقدر تختار الإجابة أو تتخطى للسؤال التالي.</div>';
  }
}

var _pickClsLiveOpt122=pickClsLiveOpt;
pickClsLiveOpt=function(k){
  if(CLS_TMR){clearInterval(CLS_TMR);CLS_TMR=null}
  _pickClsLiveOpt122(k);
};

/* ٥. لعبة «📖 تحدي قراءة أكبر عدد من الكلمات» داخل بطولة السنتر */
var CLS_READ=null;

function genClsReadingWords(g){
  var st=g.stage||'m',gr=g.grade||1,list=[];
  /* ١) الأولوية لكلمات منهج نفس الصف من lessons.js إن وجدت */
  try{
    if(typeof LESSONS!=='undefined'&&LESSONS[st]&&LESSONS[st][gr]){
      var uObj=LESSONS[st][gr];
      Object.keys(uObj).forEach(function(uk){
        var arr=(uObj[uk]&&uObj[uk].w)||[];
        arr.forEach(function(item){
          if(item&&item[0])list.push([String(item[0]).trim(),String(item[1]||'').trim()]);
        });
      });
    }
  }catch(e){}
  /* ٢) تكميل من بنك كلمات المرحلة مع مراعاة طول الكلمة للصفوف الأولى */
  var bank=(st==='s')?SEC_WORDS:((typeof WORDS!=='undefined'&&WORDS[st==='p'?'p':'m'])?WORDS[st==='p'?'p':'m']:SEC_WORDS);
  (bank||[]).forEach(function(w){
    if(!w||!w[0])return;
    if(st==='p'&&gr<=2&&w[0].length>6)return;
    list.push([String(w[0]).trim(),String(w[1]||'').trim()]);
  });
  if(list.length<20){
    (bank||[]).forEach(function(w){if(w&&w[0])list.push([w[0],w[1]||''])});
  }
  return shuffle(list);
}

function startClsReadArena(gid){
  if(CLS_TMR){clearInterval(CLS_TMR);CLS_TMR=null}
  var g=(S.cgrps||[]).filter(function(x){return x.id===gid})[0];
  if(!g||!g.students||!g.students.length)return;
  (g.students||[]).forEach(function(s){s.lastPts=0;s.roundTurns=0;s.readScore=0});
  var sq=pickBalancedSquad(g,1);
  CLS_READ={
    grp:g,
    words:genClsReadingWords(g),
    wi:0,
    stIdx:sq[0]||0,
    running:false,
    left:CLS_READ_SEC,
    okCount:0,
    skipCount:0,
    showAr:false,
    scores:[] /* [{name, count, pts}] */
  };
  CLS_GAME={grp:g};
  renderClsReadScreen();
}

function renderClsReadScreen(){
  app.classList.remove('fade-in');void app.offsetWidth;app.classList.add('fade-in');
  var cr=CLS_READ;if(!cr)return;
  var g=cr.grp,st=g.students[cr.stIdx]||g.students[0];
  var curW=cr.words[cr.wi%cr.words.length]||['school','مدرسة'];

  /* ترتيب أبطال القراءة في هذه الحصة */
  var topRead=cr.scores.slice().sort(function(a,b){return b.count-a.count});
  var podiumHtml=topRead.length
    ? '<div class="card" style="padding:8px 10px"><div class="tag g" style="margin-bottom:6px">🏆 متصدرو تحدي القراءة في هذه الحصة</div>'+
        topRead.slice(0,5).map(function(x,i){
          return '<div class="row" style="padding:3px 6px;font-size:13px;font-weight:800"><b>'+(i===0?'🥇':(i===1?'🥈':(i===2?'🥉':'#'+(i+1))))+'</b><span class="sp">'+esc(x.name)+'</span><b>'+x.count+' كلمة (+'+x.pts+' نقطة)</b></div>';
        }).join('')+
      '</div>'
    : '';

  var stPicker=!cr.running
    ? '<div class="card" style="padding:10px">'+
        '<div class="row" style="margin-bottom:6px"><span class="sm">اختار الطالب الذي سيقرأ الآن:</span><button class="pwb" style="flex:none;width:auto;min-height:28px;padding:2px 8px;font-size:11px" onclick="clsReadPickNext()">🎲 اختيار تلقائي عادل</button></div>'+
        '<div class="st-grid" style="max-height:150px">'+
          g.students.map(function(s,idx){
            var sel=(idx===cr.stIdx);
            return '<button class="st-pill'+(sel?' picked':'')+'" onclick="CLS_READ.stIdx='+idx+';renderClsReadScreen()"><span>'+esc(s.name)+'</span><span style="font-size:11px">'+(s.readScore?('📖 '+s.readScore):'جديد')+'</span></button>';
          }).join('')+
        '</div>'+
      '</div>'
    : '';

  app.innerHTML='<div class="row">'+
      '<div class="chip" style="background:#1E3C72;color:#FFD700;border-color:#FFD700">📖 تحدي القراءة</div>'+
      '<div class="chip">👥 '+esc(g.name)+'</div>'+
      '<div class="sp"></div>'+
      '<button class="pwb" style="flex:none;min-height:36px;padding:4px 10px" onclick="CLS_READ.showAr=!CLS_READ.showAr;renderClsReadScreen()">'+(cr.showAr?'🙈 إخفاء المعنى':'👁️ إظهار المعنى')+'</button>'+
    '</div>'+
    '<div class="read-stage">'+
      '<div style="font-size:14px;color:#FFD700;font-weight:900">🎤 الدور على البطل(ة): <span style="font-size:22px;color:#FFF">'+esc(st.name)+'</span></div>'+
      '<div class="cls-tm-wrap" style="margin:10px 0;background:rgba(255,255,255,.1);border-color:rgba(255,215,0,.4)">'+
        '<span style="font-weight:900;font-size:14px">⏱️ الوقت:</span>'+
        '<div class="cls-tm-bar"><i id="rdTmBar" style="width:'+(cr.left/CLS_READ_SEC*100)+'%;background:#FFD700"></i></div>'+
        '<span class="cls-tm-num" id="rdTmNum" style="background:#FFD700;color:#0F2143">'+Math.ceil(cr.left)+'ث</span>'+
      '</div>'+
      (cr.running
        ? '<div class="row" style="justify-content:center;gap:14px;margin-bottom:4px">'+
            '<span class="chip" style="background:#2F6B4A;color:#FFF;border-color:#FFD700">✅ قرأ صح: <b id="rdOkCnt">'+cr.okCount+'</b></span>'+
            '<span class="chip" style="background:#8B2E2E;color:#FFF;border-color:#FF9999">⏭️ تخطي: <b id="rdSkCnt">'+cr.skipCount+'</b></span>'+
          '</div>'+
          '<div class="read-word" id="rdWordTxt">'+esc(curW[0])+'</div>'+
          (cr.showAr?'<div class="read-ar" id="rdWordAr">'+esc(curW[1])+'</div>':'')+
          '<div class="row" style="gap:10px;margin-top:12px">'+
            '<button class="btn" style="flex:2;font-size:21px;min-height:60px;background:linear-gradient(135deg,#2F6B4A,#1B432C);border-color:#FFD700" onclick="clsReadAct(true)">✅ قرأها صح (+1)</button>'+
            '<button class="btn" style="flex:1;font-size:17px;min-height:60px;background:linear-gradient(135deg,#B23A3A,#6B1D1D);border-color:#FF9999" onclick="clsReadAct(false)">⏭️ تخطي</button>'+
          '</div>'+
          '<button class="pwb" style="margin-top:8px;min-height:34px;font-size:12px" onclick="speak(CLS_READ.words[CLS_READ.wi%CLS_READ.words.length][0])">🔊 اسمع نطق الكلمة</button>'
        : '<div style="font-size:48px;margin:10px 0">📖⚡</div>'+
          '<div style="font-size:16px;font-weight:700;color:#CFE3D4;margin-bottom:12px">استعد يا <b>'+esc(st.name)+'</b>! أمامك <b>'+CLS_READ_SEC+' ثانية</b> لقراءة أكبر عدد من الكلمات صح!</div>'+
          '<button class="btn" style="width:100%;font-size:21px;background:linear-gradient(135deg,#2F6B4A,#1B432C);border-color:#FFD700" onclick="clsReadGo()">🚀 ابدأ العداد الآن!</button>'
      )+
    '</div>'+
    stPicker+
    podiumHtml+
    '<div class="row" style="gap:8px">'+
      '<button class="btn" style="flex:2;font-size:15px;min-height:42px;background:linear-gradient(135deg,#C9973F,#8A5A1E)" onclick="finishClsSession()">🏁 إنهاء البطولة وحفظ الترتيب ☁️</button>'+
      '<button class="btn t" style="flex:1;font-size:13px;min-height:42px" onclick="clsSetupArena(\''+g.id+'\')">⚙️ تغيير اللعبة</button>'+
    '</div>';
}

function clsReadPickNext(){
  var cr=CLS_READ;if(!cr)return;
  var sq=pickBalancedSquad(cr.grp,1);
  cr.stIdx=sq[0]||0;
  ding();
  renderClsReadScreen();
}

function clsReadGo(){
  var cr=CLS_READ;if(!cr||cr.running)return;
  cr.running=true;
  cr.left=CLS_READ_SEC;
  cr.okCount=0;
  cr.skipCount=0;
  cr.wi=Math.floor(Math.random()*cr.words.length);
  ding();
  renderClsReadScreen();
  if(CLS_TMR){clearInterval(CLS_TMR);CLS_TMR=null}
  CLS_TMR=setInterval(function(){
    if(!CLS_READ||!CLS_READ.running||!document.getElementById('rdTmNum')){
      clearInterval(CLS_TMR);CLS_TMR=null;return;
    }
    cr.left-=0.1;
    if(cr.left<=0){
      cr.left=0;
      clearInterval(CLS_TMR);CLS_TMR=null;
      finishClsReadTurn();
      return;
    }
    var b=document.getElementById('rdTmBar'),n=document.getElementById('rdTmNum');
    if(b){b.style.width=Math.max(0,(cr.left/CLS_READ_SEC)*100)+'%';b.style.background=cr.left<=10?'#FF6B6B':'#FFD700'}
    if(n){n.textContent=Math.ceil(cr.left)+'ث';n.classList.toggle('urg',cr.left<=10)}
  },100);
}

function clsReadAct(isOk){
  var cr=CLS_READ;if(!cr||!cr.running)return;
  if(isOk){cr.okCount++;ding()}
  else{cr.skipCount++;tone(260,0,0.08,'sawtooth',0.1)}
  cr.wi=(cr.wi+1)%cr.words.length;
  var curW=cr.words[cr.wi];
  var wEl=document.getElementById('rdWordTxt'),aEl=document.getElementById('rdWordAr');
  var okEl=document.getElementById('rdOkCnt'),skEl=document.getElementById('rdSkCnt');
  if(wEl)wEl.textContent=curW[0];
  if(aEl)aEl.textContent=curW[1];
  if(okEl)okEl.textContent=cr.okCount;
  if(skEl)skEl.textContent=cr.skipCount;
}

function finishClsReadTurn(){
  var cr=CLS_READ;if(!cr)return;
  cr.running=false;
  var g=cr.grp,st=g.students[cr.stIdx];
  var bonus=(cr.okCount>=10?30:(cr.okCount>=5?15:0));
  var pts=(cr.okCount*15)+bonus;
  if(st){
    st.pts=(st.pts||0)+pts;
    st.lastPts=(st.lastPts||0)+pts;
    st.ok=(st.ok||0)+cr.okCount;
    st.ans=(st.ans||0)+cr.okCount+cr.skipCount;
    st.roundTurns=(st.roundTurns||0)+1;
    st.readScore=Math.max(st.readScore||0,cr.okCount);
  }
  cr.scores.push({name:st?st.name:'بطل',count:cr.okCount,pts:pts});
  try{clsLogSession(g);save();syncClsStudentsToGeneralBoard(g)}catch(e){}
  sfxWin();
  rmsg('🎉 عاش يا '+(st?st.name:'بطل')+'! قرأت '+cr.okCount+' كلمة صح وكسبت +'+pts+' نقطة!');
  clsReadPickNext();
}


/* ==========================================================================
   v12.2.2 — استرجاع ودمج جميع اللاعبين القدامى من الأسابيع السابقة مع الترتيب الدائم
   حتى يظهر كل من سجل ولعب بنقاطه كاملة بدون حذف أي اسم!
   ========================================================================== */
(function(){
  var ALLTIME_MERGE_CACHE={};

  function getLegacyKeysFor(wkStr){
    var m=/^alltime([ps]?)(g\d+)?$/.exec(String(wkStr||''));
    if(!m)return null;
    var suf=m[1]||'', gPart=m[2]||'';
    var curW=wkKey(), keys=[wkStr];
    /* جلب آخر 8 أسابيع سابقة + الترتيب الدائم alltime */
    for(var d=0;d<8;d++){
      keys.push(String(curW-d)+suf+gPart);
    }
    return keys;
  }

  function fetchMergedAllTime(origTop, wkStr){
    var now=Date.now();
    if(ALLTIME_MERGE_CACHE[wkStr] && now-ALLTIME_MERGE_CACHE[wkStr].t<45000){
      return Promise.resolve(ALLTIME_MERGE_CACHE[wkStr].rows);
    }
    var keys=getLegacyKeysFor(wkStr);
    if(!keys)return origTop(wkStr,200);
    return Promise.all(keys.map(function(k,idx){
      return origTop(k,idx===0?200:100).catch(function(){return []});
    })).then(function(lists){
      var byId={};
      lists.forEach(function(arr){
        (arr||[]).forEach(function(item){
          if(!item||!item.id)return;
          var p=Number(item.pts)||0;
          if(!byId[item.id]){
            byId[item.id]={id:item.id,name:item.name||'بطل',pts:p};
          }else{
            if(p>byId[item.id].pts){
              byId[item.id].pts=p;
              if(item.name)byId[item.id].name=item.name;
            }
          }
        });
      });
      var merged=Object.keys(byId).map(function(id){return byId[id]});
      merged.sort(function(a,b){return (b.pts||0)-(a.pts||0)});
      ALLTIME_MERGE_CACHE[wkStr]={t:Date.now(),rows:merged};
      return merged;
    });
  }

  function patchFBForAllTime(){
    if(!window.FB||window.FB._v1222Patched)return;
    window.FB._v1222Patched=true;
    var origTop=window.FB.top;
    var origBoard=window.FB.board;

    window.FB.top=function(wk,n){
      if(/^alltime[ps]?(g\d+)?$/.test(String(wk||''))){
        return fetchMergedAllTime(origTop,wk).then(function(all){
          return all.slice(0,n||200);
        });
      }
      return origTop(wk,n);
    };

    window.FB.board=function(wk,lo,hi,mine,n){
      if(/^alltime[ps]?(g\d+)?$/.test(String(wk||''))){
        return fetchMergedAllTime(origTop,wk).then(function(all){
          var filt=all.filter(function(x){return (x.pts||0)>=lo && (x.pts||0)<hi});
          var aboveCnt=0;
          filt.forEach(function(x){if((x.pts||0)>mine)aboveCnt++});
          return {
            rows:filt.slice(0,n||200),
            total:filt.length,
            rank:aboveCnt+1,
            above:[],
            below:[]
          };
        });
      }
      return origBoard(wk,lo,hi,mine,n);
    };
  }

  /* تفعيل الدمج فور جاهزية Firebase */
  var _prevOnFB1222=window.onFB;
  window.onFB=function(){
    patchFBForAllTime();
    if(_prevOnFB1222)_prevOnFB1222();
    try{setTimeout(loadHomeLbWidget,120)}catch(e){}
  };
  if(window.FB)patchFBForAllTime();
})();


/* ==========================================================================
   v12.3 — الترتيب التراكمي الشامل لكل الألعاب (الحلبة + النجاة + الألعاب + السنتر)
           + إعادة تصميم فخمة لقاعة أبطال تحدي الأصحاب في الشاشة الرئيسية
   ========================================================================== */

/* ١. الحلبة التراكمية + النجاة التراكمية + أبطال الألعاب التراكمي */
function dcTotalPts(){
  var cur=(S.dc&&Number(S.dc.pts))||0;
  var tot=Number(S.dcTotalPts)||0;
  if(cur>tot){S.dcTotalPts=cur;tot=cur}
  return tot;
}
function survTotalPts(){
  var best=Number(S.survBest)||0;
  var tot=Number(S.survTotal)||0;
  if(best>tot){S.survTotal=best;tot=best}
  return tot;
}
function gamesTotalPts(){
  return survTotalPts() + (Number(S.sbOk)||0) + (Number(S.spkOk)||0) + ((Number(S.psgOk)||0)*3);
}
function gmId(){
  var suf=(S.stage==='p'?'p':(S.stage==='s'?'s':''));
  return 'gm_alltime'+suf;
}

/* تحويل مفاتيح الحلبة والنجاة لتصبح تراكمية دائمة بدون تصفير */
dcId=function(){
  var suf=(S.stage==='p'?'p':(S.stage==='s'?'s':''));
  return 'dc_alltime'+suf;
};
dcPts=function(){
  return dcTotalPts();
};
svId=function(){
  var suf=(S.stage==='p'?'p':(S.stage==='s'?'s':''));
  return 'sv_alltime'+suf;
};

/* تراكم نقاط الحلبة اليومية عند إنهاء حلبة كل يوم */
var _pickDaily123=pickDaily;
pickDaily=function(k){
  var wasLast=(G&&!G.done&&G.i>=G.n-1);
  var prevDay=(S.dc&&S.dc.d)||0;
  var prevTotal=dcTotalPts();
  _pickDaily123(k);
  if(wasLast && S.dc && S.dc.d===cDay() && prevDay!==cDay()){
    S.dcTotalPts=prevTotal + (Number(S.dc.pts)||0);
    save();
    submitP();
  }
};

/* تراكم إجابات تحدي النجاة في كل جولة */
var _endSurv123=endSurv;
endSurv=function(){
  var okNow=(G&&!G.done)?(Number(G.ok)||0):0;
  if(okNow>0){
    S.survTotal=survTotalPts()+okNow;
  }
  _endSurv123();
};

/* تضمين النقاط التراكمية في submitP() وفي الحفظ السحابي snap() */
var _submitP123=submitP;
submitP=function(){
  return _submitP123().then(function(){
    if(!window.FB||!S.uid)return;
    var nk=effNick(), extra=[];
    try{
      var svT=survTotalPts(), dcT=dcTotalPts(), gmT=gamesTotalPts();
      if(svT>0)extra.push(FB.submit(svId(),S.uid,nk,svT));
      if(dcT>0)extra.push(FB.submit(dcId(),S.uid,nk,dcT));
      if(gmT>0)extra.push(FB.submit(gmId(),S.uid,nk,gmT));
    }catch(e){}
    return Promise.all(extra.map(function(x){return x.catch(function(){})}));
  });
};

var _snap123=snap;
snap=function(){
  try{
    var o=JSON.parse(_snap123());
    o.dcTotalPts=dcTotalPts();
    o.survTotal=survTotalPts();
    return JSON.stringify(o);
  }catch(e){return _snap123()}
};

/* ٢. دمج بيانات الحلبة والنجاة السابقة تلقائياً حتى لا يُحذف أي اسم قديم */
(function(){
  var SUB_MERGE_CACHE={};
  function legacySubKeys(wkStr){
    var m=/^(dc|sv)_alltime([ps]?)$/.exec(String(wkStr||''));
    if(!m)return null;
    var kind=m[1], suf=m[2]||'', keys=[wkStr];
    if(kind==='dc'){
      var d0=cDay();
      for(var i=0;i<14;i++)keys.push('dc_'+(d0-i)+suf);
    }else if(kind==='sv'){
      var w0=wkKey();
      for(var j=0;j<8;j++)keys.push('sv_'+(w0-j)+suf);
    }
    return keys;
  }
  function fetchMergedSub(origTop,wkStr){
    var now=Date.now();
    if(SUB_MERGE_CACHE[wkStr] && now-SUB_MERGE_CACHE[wkStr].t<45000){
      return Promise.resolve(SUB_MERGE_CACHE[wkStr].rows);
    }
    var keys=legacySubKeys(wkStr);
    if(!keys)return origTop(wkStr,200);
    return Promise.all(keys.map(function(k,idx){
      return origTop(k,idx===0?200:80).catch(function(){return []});
    })).then(function(lists){
      var byId={};
      lists.forEach(function(arr,listIdx){
        (arr||[]).forEach(function(item){
          if(!item||!item.id)return;
          var p=Number(item.pts)||0;
          if(!byId[item.id]){
            byId[item.id]={id:item.id,name:item.name||'بطل',pts:p,fromAll:(listIdx===0)};
          }else{
            if(listIdx===0){
              byId[item.id].pts=Math.max(byId[item.id].pts,p);
              byId[item.id].fromAll=true;
            }else if(!byId[item.id].fromAll){
              /* جمع النقاط التراكمية للأيام/الأسابيع السابقة للاعبين قبل التحديث */
              byId[item.id].pts+=p;
            }else{
              byId[item.id].pts=Math.max(byId[item.id].pts,p);
            }
            if(item.name)byId[item.id].name=item.name;
          }
        });
      });
      var merged=Object.keys(byId).map(function(id){return {id:byId[id].id,name:byId[id].name,pts:byId[id].pts}});
      merged.sort(function(a,b){return (b.pts||0)-(a.pts||0)});
      SUB_MERGE_CACHE[wkStr]={t:Date.now(),rows:merged};
      return merged;
    });
  }
  function patchSubBoards(){
    if(!window.FB||window.FB._v123SubPatched)return;
    window.FB._v123SubPatched=true;
    var origTop=window.FB.top;
    var origBoard=window.FB.board;
    window.FB.board=function(wk,lo,hi,mine,n){
      if(/^(dc|sv)_alltime[ps]?$/.test(String(wk||''))){
        return fetchMergedSub(origTop,wk).then(function(all){
          var filt=all.filter(function(x){return (x.pts||0)>=lo && (x.pts||0)<hi});
          var aboveCnt=0;
          filt.forEach(function(x){if((x.pts||0)>mine)aboveCnt++});
          return {rows:filt.slice(0,n||200),total:filt.length,rank:aboveCnt+1,above:[],below:[]};
        });
      }
      return origBoard(wk,lo,hi,mine,n);
    };
  }
  var _prevOnFB123=window.onFB;
  window.onFB=function(){
    if(_prevOnFB123)_prevOnFB123();
    patchSubBoards();
  };
  if(window.FB)patchSubBoards();
})();

/* ٣. تحديث لوحة الترتيب لتدعم التراكمي الكامل في الحلبة والنجاة والألعاب والسنتر */
var _board123=board;
board=function(t){
  if(t==='gm'){
    BT='gm';
    app.classList.remove('fade-in');void app.offsetWidth;app.classList.add('fade-in');
    if(!S.nick){nick();return}
    var pts=wkPts(),li=lgIdx(pts),myGM=gamesTotalPts();
    var tab=function(k,l){return'<button class="pwb" style="flex:1 1 28%;font-size:12px;'+(BT===k?'background:#2F5F5A;color:#FFE9B8;border-color:#FFD700':'')+'" onclick="board(\''+k+'\')">'+l+'</button>'};
    app.innerHTML='<div class="hd"><h1>أبطال تحدي الأصحاب 🏆</h1><div>'+stgFullLbl()+' • الترتيب التراكمي للألعاب التفاعلية 🎮</div></div>'+
      '<div class="row" style="flex-wrap:wrap;gap:6px">'+
        tab('all','🏆 العام')+tab('cls','🏫 السنتر')+tab('dc','🎯 الحلبة')+tab('sv','⏱️ النجاة')+tab('gm','🎮 الألعاب')+tab('lg','🛡️ دوري '+LG[li].n)+tab('gr','📚 صفّي')+
      '</div>'+
      '<div class="card" style="background:linear-gradient(135deg,#E6F4F1,#FFE8B5);border-color:#2F5F5A;line-height:1.85;font-size:13.5px">'+
        '<div class="tag g">🎮 ترتيب أبطال الألعاب التفاعلية التراكمي (بدون تصفير 🛡️)</div>'+
        '<div style="margin-top:6px">يجمع إنجازك التراكمي في كل الألعاب: <b>تحدي النجاة ('+survTotalPts()+')</b> + <b>تركيب الجمل ('+(S.sbOk||0)+')</b> + <b>انطق واضرب الوحش ('+(S.spkOk||0)+')</b> + <b>محقق القطعة ('+((S.psgOk||0)*3)+')</b>.<br>إجمالي إنجازك التراكمي: <b>'+myGM+' تحدي 🔥</b></div>'+
      '</div>'+
      '<div class="card" id="mr" style="font-weight:700;text-align:center">ترتيبك: ...</div>'+
      '<div class="card" id="lb" style="display:flex;flex-direction:column;gap:8px">بنحمّل الترتيب...</div>'+
      '<div class="sp"></div><button class="btn" onclick="share()">📲 مشاركة الترتيب على واتساب</button>'+bnav('lb');
    var lb=$('#lb');
    if(!window.FB){lb.textContent='الترتيب لسه متفعّلش.';return}
    submitP().then(function(){return FB.board(gmId(),0,1e12,myGM,200)}).then(function(d){
      var list=(d.rows||[]).slice();
      var mi=-1;for(var z=0;z<list.length;z++){if(list[z].id===S.uid){mi=z;break}}
      if(mi>=0){list[mi].pts=Math.max(list[mi].pts||0,myGM);list[mi].name=effNick()}
      else if(myGM>0){list.push({id:S.uid,name:effNick(),pts:myGM})}
      list.sort(function(a,b){return (b.pts||0)-(a.pts||0)});
      lb.innerHTML=list.length?list.map(function(x,i){return rrow(x,i+1,x.id===S.uid,'تحدي 🎮')}).join(''):'العب أي لعبة تفاعلية وكن أول بطل هنا! 🚀';
      var myR=list.map(function(x){return x.id}).indexOf(S.uid)+1;
      if($('#mr'))$('#mr').innerHTML=myGM>0?('ترتيبك التراكمي في الألعاب: <b>#'+(myR||d.rank)+'</b> من '+Math.max(d.total||0,list.length)+' بطل ('+myGM+' تحدي 🎮)'):'العب أي لعبة تفاعلية علشان يظهر اسمك هنا!';
    }).catch(function(){lb.textContent='مقدرناش نحمّل الترتيب، جرّب تاني.'});
    return;
  }

  _board123(t);
  try{
    /* إضافة زر تبويب «🎮 الألعاب» داخل صف التبويبات */
    var tabRow=app.querySelector('.row[style*="flex-wrap:wrap"]');
    if(tabRow && !tabRow.querySelector('[onclick*="board(\'gm\')"]')){
      var svBtn=tabRow.querySelector('[onclick*="board(\'sv\')"]');
      if(svBtn){
        svBtn.insertAdjacentHTML('afterend','<button class="pwb" style="flex:1 1 28%;font-size:12px" onclick="board(\'gm\')">🎮 الألعاب</button>');
      }
    }
    /* تحديث وصف تبويب الحلبة والنجاة والسنتر لتأكيد الطابع التراكمي */
    if(BT==='dc'){
      var dcTag=app.querySelector('.tag[style*="7A3B3B"]');
      if(dcTag&&dcTag.parentNode){
        var todayP=(S.dc&&S.dc.d===cDay())?(S.dc.pts||0):0;
        dcTag.parentNode.innerHTML='<div class="tag" style="background:#7A3B3B">🎯 ترتيب الحلبة التراكمي الدائم (بدون تصفير 🛡️)</div>'+
          '<div style="margin-top:6px">كل يوم تدخل فيه حلبة التحدي، نقاطك بتتجمع وتضاف لرصيدك التراكمي في الحلبة للأبد!<br>إجمالي نقاطك التراكمية في الحلبة: <b>'+dcTotalPts()+' نقطة 🏆</b>'+(todayP>0?' • (نتيجة النهاردة: +'+todayP+')':'')+'</div>'+
          (todayP>0?'':'<button class="btn" style="width:100%;margin-top:8px;font-size:15px;min-height:40px" onclick="dailyIntro()">⚔️ ادخل حلبة النهاردة وزوّد رصيدك التراكمي!</button>');
      }
    }else if(BT==='sv'){
      var svTag=app.querySelector('.tag[style*="B23A3A"]');
      if(svTag&&svTag.parentNode){
        svTag.parentNode.innerHTML='<div class="tag" style="background:#B23A3A">⏱️ ترتيب أبطال النجاة التراكمي الدائم (بدون تصفير 🛡️)</div>'+
          '<div style="margin-top:6px">كل إجابة صح بتجاوبها في تحدي النجاة بتتضاف لرصيدك التراكمي الدائم عشان تحس بتقدمك الحقيقي!<br>إجمالي إجاباتك التراكمية: <b>'+survTotalPts()+' صح 🔥</b> • أعلى جولة واحدة: <b>'+(S.survBest||0)+' صح</b></div>'+
          '<button class="btn" style="width:100%;margin-top:8px;font-size:15px;min-height:40px;background:linear-gradient(135deg,#B23A3A,#6B1D1D)" onclick="survIntro()">🚀 العب تحدي النجاة وارفع رصيدك التراكمي!</button>';
      }
    }else if(BT==='cls'){
      var clsTag=app.querySelector('.tag[style*="7A3B3B"]');
      if(clsTag){clsTag.textContent='🏫 لوحة شرف أبطال السنتر التراكمية الدائمة 🛡️'}
    }
  }catch(e){}
};

/* ٤. ويدجت «👑 قاعة أبطال تحدي الأصحاب» الفخمة في الشاشة الرئيسية (منصة تتويج + تقدير شخصي) */
loadHomeLbWidget=function(){
  var box=document.getElementById('homeLbList');
  if(!box)return;
  var key=wkId(wkKey());
  var myPts=wkPts(),myNm=effNick();

  function renderPrestigeHall(list){
    var el=document.getElementById('homeLbList');
    var subEl=document.getElementById('homeLbSub');
    if(!el)return;
    var arr=(list||[]).slice();
    var myIdx=-1;
    for(var i=0;i<arr.length;i++){if(arr[i].id===S.uid){myIdx=i;break}}
    if(myIdx>=0){arr[myIdx].pts=Math.max(arr[myIdx].pts||0,myPts);arr[myIdx].name=myNm}
    else if(myPts>0){arr.push({id:S.uid,name:myNm,pts:myPts})}
    arr.sort(function(a,b){return (b.pts||0)-(a.pts||0)});

    if(subEl){
      subEl.textContent=arr.length
        ? ('👥 '+arr.length+' بطل يتنافسون الآن • ترتيب تراكمي دائم بدون تصفير 🛡️')
        : '🛡️ ترتيب تراكمي دائم • كل نقطة محفوظة للأبد';
    }

    if(!arr.length){
      el.innerHTML='<div class="hm-my-card"><span class="ic">🚀</span><div class="tx"><b>كن أول بطل يُنقش اسمه في قاعة الأبطال!</b><br>العب أول جولة الآن وابدأ رحلتك للصدارة.</div><button class="hm-my-go" onclick="map()">العب ▶</button></div>';
      return;
    }

    var p1=arr[0], p2=arr[1], p3=arr[2];
    function podHtml(item,rk,cls,med){
      if(!item)return '<div class="hm-pod '+cls+'" style="opacity:.45"><div class="hm-med">'+med+'</div><div class="nm">مكانك هنا!</div><div class="pt">—</div></div>';
      var isMe=(item.id===S.uid);
      return '<div class="hm-pod '+cls+(isMe?' me':'')+'">'+
        (rk===1?'<div class="hm-crown">👑</div>':'')+
        '<div class="hm-med">'+med+'</div>'+
        '<div class="nm">'+esc(item.name)+'</div>'+
        '<div class="pt">'+(item.pts||0)+' نقطة</div>'+
      '</div>';
    }

    /* الترتيب البصري للمنصة: الثاني يمين، الأول في المنتصف مرفوعاً، الثالث يسار */
    var html='<div class="hm-podium">'+
      podHtml(p2,2,'p2','🥈')+
      podHtml(p1,1,'p1','🥇')+
      podHtml(p3,3,'p3','🥉')+
    '</div>';

    /* المركز 4 و 5 */
    var rest=arr.slice(3,5);
    if(rest.length){
      html+='<div class="hm-lb-rest" style="margin-top:8px">'+rest.map(function(x,idx){
        var rk=idx+4,isMe=(x.id===S.uid);
        return '<div class="hm-lb-r'+(isMe?' me':'')+'">'+
          '<span class="rk">#'+rk+'</span>'+
          '<span class="nm">'+esc(x.name)+(isMe?' (أنت ⭐)':'')+'</span>'+
          '<span class="pt">'+(x.pts||0)+' نقطة</span>'+
        '</div>';
      }).join('')+'</div>';
    }

    /* بطاقة التقدير الشخصية والتحفيز للطالب الحالي */
    var myRank=-1;
    for(var j=0;j<arr.length;j++){if(arr[j].id===S.uid){myRank=j+1;break}}
    var footerHtml='';
    if(myPts<=0||myRank<0){
      footerHtml='<div class="hm-my-card" style="margin-top:8px"><span class="ic">🌟</span><div class="tx">مكانك محجوز يا <b>'+esc(myNm)+'</b>! العب جولة واحدة وانقش اسمك وسط أبطال المنصة.</div><button class="hm-my-go" onclick="map()">ابدأ ▶</button></div>';
    }else if(myRank===1){
      footerHtml='<div class="hm-my-card" style="margin-top:8px"><span class="ic">👑</span><div class="tx"><b>أنت متصدر قاعة الأبطال الآن يا '+esc(myNm)+'!</b><br>رصيدك <b>'+myPts+' نقطة</b> — استمر وحافظ على عرشك الذهبي!</div><button class="hm-my-go" onclick="certScr({rk:1,pts:'+myPts+',wk:wkKey(),name:S.nick,live:1})">شهادتي 🎓</button></div>';
    }else if(myRank<=3){
      var aboveTop=arr[myRank-2];
      var diffTop=Math.max(1,(aboveTop.pts||0)-myPts+1);
      footerHtml='<div class="hm-my-card" style="margin-top:8px"><span class="ic">🏅</span><div class="tx"><b>أنت على منصة التتويج (المركز #'+myRank+')!</b><br>باقي <b>'+diffTop+' نقطة</b> بس وتسبق «'+esc(aboveTop.name)+'»!</div><button class="hm-my-go" onclick="map()">تقدّم ⚡</button></div>';
    }else{
      var above=arr[myRank-2];
      var diff=Math.max(1,(above.pts||0)-myPts+1);
      footerHtml='<div class="hm-my-card" style="margin-top:8px"><span class="ic">🔥</span><div class="tx"><b>ترتيبك #'+myRank+'</b> برصيد <b>'+myPts+' نقطة</b> يا '+esc(myNm)+'!<br>باقي <b>'+diff+' نقطة</b> وتتخطى «'+esc(above.name)+'»!</div><button class="hm-my-go" onclick="map()">العب ⚡</button></div>';
    }
    el.innerHTML=html+footerHtml;
  }

  if(HOME_LB_CACHE.k===key && Date.now()-HOME_LB_CACHE.t<45000 && HOME_LB_CACHE.rows.length){
    renderPrestigeHall(HOME_LB_CACHE.rows);
    return;
  }
  if(!window.FB||!FB.top){
    renderPrestigeHall([]);
    return;
  }
  FB.top(key,200).then(function(r){
    HOME_LB_CACHE={t:Date.now(),k:key,rows:r||[]};
    renderPrestigeHall(r||[]);
  }).catch(function(){renderPrestigeHall([])});
};


/* ==========================================================================
   v12.4 — المراكز المكررة في بطولة السنتر + ركن «🎬 يوميات سارة» وإدارته من لوحة المستر
   ========================================================================== */

/* ١. دعم المركز المكرر (مكرر) في اسم المركز وفي شهادة بطولة السنتر */
var _rankArName124=rankArName;
rankArName=function(rk,isTied){
  rk=Math.max(1,Number(rk)||1);
  var base=ARABIC_ORD[rk-1]?('المركز '+ARABIC_ORD[rk-1]):('المركز #'+rk);
  return isTied?(base+' مكرر (#'+rk+')'):_rankArName124(rk);
};

var _openClsCert124=openClsCert;
openClsCert=function(gid,rk,stName,pts,ok,ans,lastPts,sesDate,isTied){
  var g=(S.cgrps||[]).filter(function(x){return x.id===gid})[0]||(CLS_GAME&&CLS_GAME.grp)||{};
  certScr({
    mode:'cls',
    gid:gid||g.id||'',
    grpName:g.name||'أبطال السنتر',
    grpCode:g.code||'',
    rk:rk||1,
    isTied:!!isTied,
    totalSt:(g.students&&g.students.length)||0,
    pts:pts||0,
    ok:ok||0,
    ans:ans||0,
    lastPts:lastPts||0,
    date:sesDate||g.lastDate||dTxt(cDay()),
    name:stName||S.nick||'بطل السنتر',
    st:g.stage||S.stage||'m',
    gr:g.grade||S.grade||1
  });
};

/* تحديث عنوان الشهادة ورسمها ليُظهر «مكرر» عند تساوي النقاط */
var _certScr124=certScr;
certScr=function(custom){
  _certScr124(custom);
  if(CUR_CERT&&CUR_CERT.mode==='cls'&&CUR_CERT.isTied){
    var sub=app.querySelector('.hd div');
    if(sub)sub.innerHTML=esc(CUR_CERT.grpName)+' • '+rankArName(CUR_CERT.rk,true)+' • '+clsRankTitle(CUR_CERT.rk);
  }
};

var _drawCenterCert124=drawCenterCertCanvas;
drawCenterCertCanvas=function(cv,c){
  if(c&&c.isTied){
    var origRankFn=rankArName;
    rankArName=function(r){return origRankFn(r,true)};
    try{_drawCenterCert124(cv,c)}finally{rankArName=origRankFn}
  }else{
    _drawCenterCert124(cv,c);
  }
};

/* حساب المراكز المكررة في لوحة شرف السنتر (نفس النقاط = نفس المركز + شهادة للجميع) */
var _renderClsPub124=renderClsPublicBoard;
renderClsPublicBoard=function(lbEl){
  if(!lbEl)return;
  lbEl.innerHTML='بنحمّل نتائج مجموعات السنتر...';
  syncGrpsFromCloud(function(grps){
    if(!grps||!grps.length){
      lbEl.innerHTML='<div style="text-align:center;padding:12px;font-weight:700">لسه مفيش مجموعات مسجلة حالياً.<br><span class="sm">مستر عبدالرحمن بيضيف المجموعات ونتائج الحصص من لوحة التحكم الخاصة به.</span></div>';
      return;
    }
    S.clsCodes=S.clsCodes||[];
    var visibleGrps=T_AUTH?grps:grps.filter(function(g){
      return g.code && S.clsCodes.indexOf(g.code.toUpperCase())>=0;
    });
    var codeEntryBox='<div class="card" style="background:linear-gradient(135deg,#FFFDF7,#FFE8B5);border:2px solid #C9973F;text-align:center;margin-bottom:8px">'+
      '<div style="font-weight:900;font-size:15px;color:#7A3B3B">🔑 '+(visibleGrps.length?'معاك كود مجموعة تانية؟':'ادخل كود مجموعتك في السنتر لعرض الترتيب')+'</div>'+
      '<div class="sm" style="margin:4px 0 8px">كل مرحلة ومجموعة ليها كود خاص بيوزعه مستر عبدالرحمن في الحصة للحفاظ على خصوصية كل مرحلة:</div>'+
      '<div class="row" style="gap:6px">'+
        '<input id="clsCodeInp" class="inp" maxlength="14" placeholder="مثال: M2-HERO" style="direction:ltr;text-transform:uppercase;font-size:17px;padding:8px;flex:2">'+
        '<button class="btn" style="flex:1;font-size:14px;min-height:42px;padding:6px;background:linear-gradient(135deg,#2F6B4A,#1B432C)" onclick="unlockClsGroup()">🔓 فتح المجموعة</button>'+
      '</div>'+
    '</div>';
    if(!visibleGrps.length){
      lbEl.innerHTML=codeEntryBox+
        '<div style="text-align:center;padding:14px;font-weight:700;color:#6B4A3A">🔒 لوحة الترتيب محمية بكود المرحلة.<br><span class="sm">اكتب الكود اللي استلمته من مستر عبدالرحمن فوق عشان يظهرلك ترتيب أبطال مجموعتك وشهادات التقدير!</span></div>';
      return;
    }
    if(!CLS_CUR_GRP||!visibleGrps.some(function(g){return g.id===CLS_CUR_GRP}))CLS_CUR_GRP=visibleGrps[0].id;
    var curG=visibleGrps.filter(function(g){return g.id===CLS_CUR_GRP})[0]||visibleGrps[0];
    var grpTabs=visibleGrps.length>1?'<div class="row" style="flex-wrap:wrap;gap:6px;margin-bottom:8px">'+visibleGrps.map(function(g){
      var act=(g.id===curG.id);
      return '<button class="pwb" style="flex:1 1 42%;font-size:12px;'+(act?'background:#7A3B3B;color:#FFE9B8;border-color:#FFD700':'')+'" onclick="CLS_CUR_GRP=\''+g.id+'\';renderClsPublicBoard($(\'#lb\'))">🏫 '+esc(g.name)+'</button>';
    }).join('')+'</div>':'';

    var stList=(curG.students||[]).slice().sort(function(a,b){
      var d=(b.pts||0)-(a.pts||0);
      if(d!==0)return d;
      var d2=(b.ok||0)-(a.ok||0);
      if(d2!==0)return d2;
      return (b.ans||0)-(a.ans||0);
    });

    /* حساب الترتيب بالمكرر عند تساوي النقاط */
    var ptsCount={};
    stList.forEach(function(st){
      var p=Math.round(Number(st.pts)||0);
      if(p>0)ptsCount[p]=(ptsCount[p]||0)+1;
    });
    var ranks=[], curRk=1;
    for(var idx=0;idx<stList.length;idx++){
      var pNow=Math.round(Number(stList[idx].pts)||0);
      if(idx>0){
        var pPrev=Math.round(Number(stList[idx-1].pts)||0);
        if(pNow!==pPrev)curRk=idx+1;
      }
      ranks.push({rk:curRk, tied:(pNow>0 && ptsCount[pNow]>1)});
    }

    var stRows=stList.map(function(st,i){
      var rk=ranks[i].rk, isTied=ranks[i].tied;
      var medal=(rk===1?'🥇':(rk===2?'🥈':(rk===3?'🥉':(rk<=10?'🏅 #'+rk:'⭐ #'+rk))))+(isTied?'<div style="font-size:10px;color:#B23A3A;font-weight:900">مكرر</div>':'');
      var isMe=clsIsMe(curG,st.name);
      var participated=((st.pts||0)>0||(st.ans||0)>0||(st.ok||0)>0||(st.lastPts||0)>0||(st.roundTurns||0)>0);
      var safeNm=esc(st.name).replace(/'/g,"\\'");
      var certBtn=participated
        ? '<button class="btn" style="font-size:11.5px;min-height:30px;padding:3px 10px;margin-right:6px;background:linear-gradient(135deg,#C9973F,#8A5A1E);border-color:#FFD700;white-space:nowrap" onclick="openClsCert(\''+curG.id+'\','+rk+',\''+safeNm+'\','+(st.pts||0)+','+(st.ok||0)+','+(st.ans||0)+','+(st.lastPts||0)+',\'\','+(isTied?'true':'false')+')">🎓 شهادة البطل</button>'
        : '<button class="pwb" style="flex:none;width:auto;font-size:10.5px;min-height:26px;padding:2px 8px;margin-right:6px" onclick="openClsCert(\''+curG.id+'\','+rk+',\''+safeNm+'\','+(st.pts||0)+','+(st.ok||0)+','+(st.ans||0)+','+(st.lastPts||0)+',\'\','+(isTied?'true':'false')+')">🎓 شهادة</button>';
      return '<div class="row'+(isMe?' me':(rk===1?' gold':''))+'" style="padding:7px 9px;border-radius:12px;border-bottom:1px dashed rgba(138,106,74,0.28);flex-wrap:wrap;gap:6px">'+
        '<b style="min-width:44px;font-size:15px;text-align:center;line-height:1.15">'+medal+'</b>'+
        '<div class="sp" style="min-width:130px"><div style="font-weight:900;font-size:15px">'+esc(st.name)+' <span style="font-size:11px;font-weight:800;color:#2F5F5A;background:rgba(47,95,90,0.12);padding:1px 6px;border-radius:6px">'+rankArName(rk,isTied)+'</span></div><div class="sm" style="font-size:11px;color:inherit">صح: '+(st.ok||0)+' ✅ • مشاركات: '+(st.ans||0)+' '+(st.lastPts?'• آخر حصة: +'+st.lastPts+' نقطة':'')+'</div></div>'+
        certBtn+clsMeBtn(curG,st,isMe)+
        '<b style="font-size:15px;min-width:66px;text-align:left">'+(st.pts||0)+' نقطة</b>'+
      '</div>';
    }).join('');

    var stgName=gName(curG.grade||1,curG.stage);
    var histHtml=(typeof clsHistHtml==='function')?clsHistHtml(curG):'';
    lbEl.innerHTML=codeEntryBox+grpTabs+
      '<div class="tag g" style="margin-bottom:4px">🏆 '+esc(curG.name)+' ('+stgLbl(curG.stage)+' - الصف '+stgName+')</div>'+
      '<div class="sm" style="text-align:center;margin-bottom:6px">'+(curG.lastDate?'آخر حصة: '+esc(curG.lastDate)+' • ':'')+'تساوي النقاط يمنح المركز مكرراً وشهادة للجميع 🎓</div>'+
      (stRows||'<div class="sm" style="text-align:center">لا يوجد طلاب في هذه المجموعة بعد</div>')+
      histHtml;
  });
};

/* ٢. ركن «🎬 يوميات سارة» (Sarah's Diaries) وإدارة فيديوهات اليوتيوب من لوحة المستر */
var SARAH_VIDS_CACHE=null, SARAH_CUR_IDX=0;

function extractYtId(url){
  url=String(url||'').trim();
  if(/^[a-zA-Z0-9_-]{11}$/.test(url))return url;
  var m=/(?:youtu\.be\/|youtube\.com\/(?:watch\?.*v=|embed\/|shorts\/))([a-zA-Z0-9_-]{11})/.exec(url);
  return m?m[1]:'';
}

function loadSarahVids(cb){
  var local=Array.isArray(S.sarahVids)?S.sarahVids:[];
  if(!window.FB||!FB.ytGet){
    SARAH_VIDS_CACHE=local;
    if(cb)cb(local);
    return;
  }
  FB.ytGet().then(function(d){
    var arr=(d&&Array.isArray(d.sarah_diaries))?d.sarah_diaries:local;
    SARAH_VIDS_CACHE=arr;
    S.sarahVids=arr;
    save();
    if(cb)cb(arr);
  }).catch(function(){
    SARAH_VIDS_CACHE=local;
    if(cb)cb(local);
  });
}

function sarahDiariesScr(epIdx){
  app.classList.remove('fade-in');void app.offsetWidth;app.classList.add('fade-in');
  if(epIdx!==undefined)SARAH_CUR_IDX=epIdx;
  app.innerHTML='<div class="hd" style="background:linear-gradient(135deg,#A61E4D,#E64980);border-color:#FFD700">'+
      '<div class="row" style="justify-content:center;gap:12px">'+
        '<img class="sarah-av" src="sarah.png" alt="سارة" style="width:62px;height:62px;border-color:#FFD700" onerror="this.style.display=\'none\'">'+
        '<div style="text-align:right"><h1 style="font-size:22px">🎬 يوميات سارة</h1><div>حكايات ومواقف يومية لتعلّم الإنجليزي بمتعة!</div></div>'+
      '</div>'+
    '</div>'+
    '<div id="sarahBody" class="card" style="text-align:center;font-weight:700">جاري تحميل حلقات يوميات سارة... 🎬✨</div>'+
    '<div class="sp"></div>'+
    (T_AUTH?'<button class="btn" style="background:linear-gradient(135deg,#1E3C72,#2A5298);border-color:#FFD700;font-size:15px" onclick="tSarahAdminScr()">⚙️ إضافة / تعديل حلقات يوميات سارة (لوحة المستر)</button>':'')+
    '<button class="btn t" onclick="home()">🏠 العودة للرئيسية</button>'+
    bnav('les');

  loadSarahVids(function(vids){
    var body=document.getElementById('sarahBody');
    if(!body)return;
    if(!vids||!vids.length){
      body.innerHTML='<div style="padding:14px;line-height:1.9">'+
        '<img src="sarah.png" alt="سارة" style="width:90px;height:90px;border-radius:50%;border:3px solid #E64980;margin-bottom:6px" onerror="this.style.display=\'none\'"><br>'+
        '<b style="font-size:17px;color:#A61E4D">قريباً أول حلقة من «يوميات سارة»! 🎬💖</b><br>'+
        '<span class="sm">مستر عبدالرحمن بيجهزلكم حلقات ممتعة جداً مع سارة هتنزل هنا أول بأول!</span>'+
      '</div>';
      return;
    }
    if(SARAH_CUR_IDX>=vids.length)SARAH_CUR_IDX=0;
    var cur=vids[SARAH_CUR_IDX];
    S.sarahDone=Array.isArray(S.sarahDone)?S.sarahDone:[];
    var isWatched=(S.sarahDone.indexOf(cur.id)>=0);

    var playerHtml='<div class="yt-dock" style="position:static;border-color:#E64980;margin-bottom:10px">'+
      '<div class="yt-cap" style="background:linear-gradient(135deg,#A61E4D,#E64980)"><span>🎬 '+esc(cur.title)+'</span><span class="sp"></span><span>حلقة '+(SARAH_CUR_IDX+1)+' من '+vids.length+'</span></div>'+
      '<div class="yt-fr"><iframe src="https://www.youtube.com/embed/'+esc(cur.id)+'?rel=0" allowfullscreen allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"></iframe></div>'+
    '</div>'+
    (cur.desc?'<div class="card" style="background:#FFF0F6;border-color:#E64980;font-size:13.5px;font-weight:700;text-align:right;margin-bottom:8px;color:#4A2F22">💡 '+esc(cur.desc)+'</div>':'')+
    '<button class="btn" style="width:100%;margin-bottom:12px;font-size:15px;min-height:42px;background:linear-gradient(135deg,'+(isWatched?'#2F5F5A,#1B3B38':'#2F6B4A,#1B432C')+');border-color:#FFD700" onclick="markSarahWatched(\''+esc(cur.id)+'\')">'+(isWatched?'✅ شاهدت هذه الحلقة بالفعل 🌟':'🎉 أتممت مشاهدة الحلقة! (+15 عملة و+15 نقطة)')+'</button>';

    var listHtml='<div class="tag" style="background:#A61E4D;margin-bottom:8px">📺 جميع حلقات يوميات سارة ('+vids.length+' حلقة)</div>'+
      '<div style="display:flex;flex-direction:column;gap:8px">'+
      vids.map(function(v,idx){
        var act=(idx===SARAH_CUR_IDX), dn=(S.sarahDone.indexOf(v.id)>=0);
        return '<button class="sarah-ep'+(act?' act':'')+'" onclick="sarahDiariesScr('+idx+')">'+
          '<div class="sarah-ep-num">'+(idx+1)+'</div>'+
          '<div class="sp"><div style="font-weight:900;font-size:14.5px">'+esc(v.title)+'</div>'+(v.desc?'<div class="sm" style="font-size:11.5px">'+esc(v.desc)+'</div>':'')+'</div>'+
          '<span style="font-size:13px;font-weight:900">'+(dn?'✅':(act?'▶️ الآن':'▶️'))+'</span>'+
        '</button>';
      }).join('')+
      '</div>';

    body.outerHTML='<div id="sarahBody">'+playerHtml+listHtml+'</div>';
  });
}

function markSarahWatched(vidId){
  S.sarahDone=Array.isArray(S.sarahDone)?S.sarahDone:[];
  if(S.sarahDone.indexOf(vidId)>=0){rmsg('شاهدت هذه الحلقة من قبل يا بطل! 🌟');return}
  S.sarahDone.push(vidId);
  S.coins+=15;
  addPts(15);
  save();submit();
  try{sfxCoins()}catch(e){}
  rmsg('🎉 عاش يا بطل! كسبت +15 عملة و+15 نقطة لمشاهدة حلقة يوميات سارة!');
  sarahDiariesScr(SARAH_CUR_IDX);
}

/* ٣. إضافة زر «🎬 إدارة فيديوهات يوميات سارة» داخل لوحة تحكم مستر عبدالرحمن (tPanelScr) */
var _tPanelScr124=tPanelScr;
tPanelScr=function(){
  _tPanelScr124();
  try{
    var hd=app.querySelector('.hd');
    if(hd && !document.getElementById('tSarahAdminBtn')){
      hd.insertAdjacentHTML('afterend',
        '<button id="tSarahAdminBtn" class="sarah-banner" style="width:100%;box-sizing:border-box" onclick="tSarahAdminScr()">'+
          '<img class="sarah-av" src="sarah.png" alt="سارة" style="width:48px;height:48px" onerror="this.style.display=\'none\'">'+
          '<div class="sp"><div style="font-weight:900;font-size:15px;color:#A61E4D">🎬 إدارة فيديوهات «يوميات سارة» (YouTube)</div><div style="font-size:12px;font-weight:700;color:#4A2F22">أضف أو عدّل حلقات يوميات سارة وتنزل لكل الطلاب فوراً ☁️</div></div>'+
          '<span style="font-size:20px;font-weight:900;color:#A61E4D">⚙️</span>'+
        '</button>'
      );
    }
  }catch(e){}
};

function tSarahAdminScr(){
  if(!T_AUTH){tPinScr();return}
  app.classList.remove('fade-in');void app.offsetWidth;app.classList.add('fade-in');
  app.innerHTML='<div class="hd" style="background:linear-gradient(135deg,#A61E4D,#E64980);border-color:#FFD700"><h1>🎬 إدارة يوميات سارة</h1><div>أضف روابط يوتيوب وتظهر لكل الطلاب على المنصة فوراً ☁️</div></div>'+
    '<div class="card" style="display:flex;flex-direction:column;gap:8px">'+
      '<div class="tag" style="background:#A61E4D">➕ إضافة حلقة جديدة</div>'+
      '<input id="srTitle" class="inp" placeholder="عنوان الحلقة (مثال: الحلقة ١ — سارة في المدرسة 🎒)" style="font-size:15px">'+
      '<input id="srUrl" class="inp" placeholder="رابط فيديو اليوتيوب (youtube.com أو youtu.be)" style="direction:ltr;font-size:14px">'+
      '<input id="srDesc" class="inp" placeholder="وصف قصير اختياري (مثال: كلمات أدوات المدرسة)" style="font-size:14px">'+
      '<button class="btn" style="background:linear-gradient(135deg,#2F6B4A,#1B432C);border-color:#FFD700;font-size:16px" onclick="tSarahAdd()">☁️ نشر الحلقة على المنصة الآن</button>'+
    '</div>'+
    '<div class="card" id="tSarahList">جاري تحميل الحلقات الحالية...</div>'+
    '<button class="btn t" onclick="sarahDiariesScr()">👁️ معاينة شاشة «يوميات سارة» كطالب</button>'+
    '<button class="btn t" onclick="tPanelScr()">⬅️ رجوع للوحة تحكم المستر</button>';

  loadSarahVids(function(vids){
    var box=document.getElementById('tSarahList');
    if(!box)return;
    if(!vids||!vids.length){
      box.innerHTML='<div class="sm" style="text-align:center">لا توجد حلقات منشورة بعد. أضف أول حلقة من الأعلى 👆</div>';
      return;
    }
    box.innerHTML='<div class="tag g" style="margin-bottom:8px">الحلقات المنشورة حالياً ('+vids.length+')</div>'+
      vids.map(function(v,idx){
        return '<div class="row" style="padding:7px 6px;border-bottom:1px dashed rgba(138,106,74,.3);gap:8px">'+
          '<b>#'+(idx+1)+'</b>'+
          '<div class="sp"><div style="font-weight:900;font-size:14px">'+esc(v.title)+'</div><div class="sm" style="direction:ltr;text-align:right;font-size:11px">youtu.be/'+esc(v.id)+'</div></div>'+
          '<button class="pwb" style="flex:none;width:auto;min-height:32px;padding:2px 10px;background:#8B2E2E;color:#fff" onclick="tSarahDel('+idx+')">🗑️ حذف</button>'+
        '</div>';
      }).join('');
  });
}

function tSarahAdd(){
  var title=($('#srTitle')&&$('#srTitle').value||'').trim();
  var url=($('#srUrl')&&$('#srUrl').value||'').trim();
  var desc=($('#srDesc')&&$('#srDesc').value||'').trim();
  var vidId=extractYtId(url);
  if(!title){rmsg('اكتب عنوان الحلقة الأول!');return}
  if(!vidId){rmsg('رابط اليوتيوب غير صحيح! انسخ الرابط كامل من يوتيوب');return}
  var list=(SARAH_VIDS_CACHE||S.sarahVids||[]).slice();
  list.push({id:vidId,title:title,desc:desc,at:Date.now()});
  S.sarahVids=list;SARAH_VIDS_CACHE=list;save();
  if(window.FB&&FB.ytSet){
    rmsg('جاري نشر الحلقة على السحابة...');
    FB.ytSet('sarah_diaries',list).then(function(){
      sfxWin();rmsg('✅ تم نشر «'+title+'» لكل الطلاب بنجاح!');
      tSarahAdminScr();
    }).catch(function(){rmsg('تم الحفظ محلياً، تأكد من الإنترنت للمزامنة')});
  }else{
    rmsg('✅ تم حفظ الحلقة!');tSarahAdminScr();
  }
}

function tSarahDel(idx){
  if(!confirm('هل تريد حذف هذه الحلقة من يوميات سارة؟'))return;
  var list=(SARAH_VIDS_CACHE||S.sarahVids||[]).slice();
  list.splice(idx,1);
  S.sarahVids=list;SARAH_VIDS_CACHE=list;save();
  if(window.FB&&FB.ytSet){
    FB.ytSet('sarah_diaries',list).then(function(){
      rmsg('تم حذف الحلقة بنجاح');tSarahAdminScr();
    }).catch(function(){tSarahAdminScr()});
  }else{
    tSarahAdminScr();
  }
}


/* ==========================================================================
   v12.5 — إعلان «يوميات سارة» الترحيبي (YouTube Shorts) + ترتيب الأحدث أولاً
           + إشعار الحلقة الجديدة + عداد الساعة 9 مساءً + سؤال تفاعلي تحت كل حلقة
   ========================================================================== */
var SARAH_PROMO_ID='Mu_cABVRRrE';

function sarah9pmCountdownTxt(){
  var p=cairo(), h=p.hour||0, m=p.minute||0;
  if(h===21 && m<30)return '🔥 الآن وقت حلقة الساعة 9 مساءً!';
  var nowMin=h*60+m, targetMin=21*60;
  var diff=targetMin-nowMin;
  if(diff<=0)diff+=24*60;
  var dh=Math.floor(diff/60), dm=diff%60;
  if(dh===0)return '⏰ باقي '+dm+' دقيقة على حلقة 9 مساءً!';
  return '⏰ حلقة جديدة 9 مساءً (باقي '+dh+' س و '+dm+' د)';
}

function sortSarahNewest(arr){
  return (arr||[]).slice().map(function(v,idx){
    return {v:v, idx:idx};
  }).sort(function(a,b){
    var d=(Number(b.v.at)||0)-(Number(a.v.at)||0);
    if(d!==0)return d;
    return b.idx-a.idx;
  }).map(function(x){return x.v});
}

/* ١. إعلان الفيديو الترحيبي (مرة واحدة لكل طالب + متاح للإعادة من داخل يوميات سارة) */
function showSarahPromoModal(force){
  if(document.getElementById('sarahPromoOv'))return;
  if(!force && (document.getElementById('wnModal') || S.sarahPromoSeen===SARAH_PROMO_ID))return;
  if(!force && S.fresh)return; /* v14.1: الطالب الجديد يلعب أول جولة الأول */
  var ov=document.createElement('div');
  ov.id='sarahPromoOv';
  ov.className='sp-ov';
  var src='https://www.youtube.com/embed/'+SARAH_PROMO_ID+'?autoplay=1&mute=1&playsinline=1&rel=0';
  ov.innerHTML='<div class="sp-box">'+
    '<div class="sp-top">'+
      '<div class="sp-ttl"><img src="sarah.png" alt="سارة" style="width:32px;height:32px;border-radius:50%;border:2px solid #FFD700;object-fit:cover" onerror="this.style.display=\'none\'"><span>🎬 إعلان يوميات سارة — 9 مساءً!</span></div>'+
      '<button class="sp-x" onclick="closeSarahPromo(0)">تخطي ⏭️</button>'+
    '</div>'+
    '<div class="sp-vid">'+
      '<iframe id="sarahPromoFrame" src="'+src+'" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>'+
      '<button id="sarahUnmuteBtn" class="sp-snd" onclick="sarahPromoUnmute()">🔊 اضغط هنا لتشغيل الصوت</button>'+
    '</div>'+
    '<div style="font-size:12.5px;text-align:center;line-height:1.6;color:#CFE3D4;font-weight:700">شاهد • تعلّم • تدرّب مع سارة كل يوم الساعة <b>9 مساءً</b> على قناة جرامورا والمنصة! ✨</div>'+
    '<div class="row" style="gap:8px">'+
      '<button class="btn" style="flex:2;font-size:14.5px;min-height:42px;padding:6px;background:linear-gradient(135deg,#E64980,#A61E4D);border-color:#FFD700" onclick="closeSarahPromo(1)">🎬 ادخل يوميات سارة الآن</button>'+
      '<button class="btn t" style="flex:1;font-size:13px;min-height:42px;padding:6px" onclick="closeSarahPromo(0)">ابدأ اللعب ▶</button>'+
    '</div>'+
  '</div>';
  document.body.appendChild(ov);
}

function sarahPromoUnmute(){
  var fr=document.getElementById('sarahPromoFrame');
  var btn=document.getElementById('sarahUnmuteBtn');
  if(fr){
    fr.src='https://www.youtube.com/embed/'+SARAH_PROMO_ID+'?autoplay=1&mute=0&playsinline=1&rel=0';
  }
  if(btn)btn.style.display='none';
}

function closeSarahPromo(goSarah){
  S.sarahPromoSeen=SARAH_PROMO_ID;
  save();
  var el=document.getElementById('sarahPromoOv');
  if(el&&el.parentNode)el.parentNode.removeChild(el);
  if(goSarah)sarahDiariesScr(0);
}

/* ٢. تحديث شاشة «يوميات سارة»: الأحدث أولاً + زر الإعلان + سؤال سريع اختياري على الحلقة */
var SARAH_CUR_Q_OPTS=[];
sarahDiariesScr=function(epIdx){
  app.classList.remove('fade-in');void app.offsetWidth;app.classList.add('fade-in');
  if(epIdx!==undefined)SARAH_CUR_IDX=epIdx;
  app.innerHTML='<div class="hd" style="background:linear-gradient(135deg,#A61E4D,#E64980);border-color:#FFD700">'+
      '<div class="row" style="justify-content:center;gap:12px">'+
        '<img class="sarah-av" src="sarah.png" alt="سارة" style="width:62px;height:62px;border-color:#FFD700" onerror="this.style.display=\'none\'">'+
        '<div style="text-align:right"><h1 style="font-size:22px;color:#FFFFFF">🎬 يوميات سارة</h1><div style="color:#FFE3EE">'+sarah9pmCountdownTxt()+'</div></div>'+
      '</div>'+
      '<button class="pwb" style="margin-top:8px;min-height:32px;padding:3px 12px;font-size:12px;background:rgba(255,215,0,.22);color:#FFE9B8;border-color:#FFD700;width:auto;display:inline-block" onclick="showSarahPromoModal(true)">▶️ شاهد إعلان يوميات سارة (35ث)</button>'+
    '</div>'+
    '<div id="sarahBody" class="card" style="text-align:center;font-weight:700">جاري تحميل أحدث حلقات يوميات سارة... 🎬✨</div>'+
    '<div class="sp"></div>'+
    (T_AUTH?'<button class="btn" style="background:linear-gradient(135deg,#1E3C72,#2A5298);border-color:#FFD700;font-size:15px" onclick="tSarahAdminScr()">⚙️ إضافة / تعديل حلقات يوميات سارة (لوحة المستر)</button>':'')+
    '<button class="btn t" onclick="home()">🏠 العودة للرئيسية</button>'+
    bnav('les');

  loadSarahVids(function(rawVids){
    var body=document.getElementById('sarahBody');
    if(!body)return;
    var vids=sortSarahNewest(rawVids||[]);
    if(!vids.length){
      body.innerHTML='<div style="padding:14px;line-height:1.9">'+
        '<img src="sarah.png" alt="سارة" style="width:90px;height:90px;border-radius:50%;border:3px solid #E64980;margin-bottom:6px" onerror="this.style.display=\'none\'"><br>'+
        '<b style="font-size:17px;color:#A61E4D">قريباً أول حلقة من «يوميات سارة» الساعة 9 مساءً! 🎬💖</b><br>'+
        '<span class="sm">مستر عبدالرحمن بيجهزلكم حلقات ممتعة جداً مع سارة هتنزل هنا أول بأول!</span>'+
      '</div>';
      return;
    }
    /* تسجيل أن الطالب اطلع على أحدث حلقة لإخفاء إشعار الشاشة الرئيسية */
    if(vids[0]&&vids[0].id&&S.sarahSeenLatest!==vids[0].id){
      S.sarahSeenLatest=vids[0].id;
      save();
    }
    if(SARAH_CUR_IDX>=vids.length)SARAH_CUR_IDX=0;
    var cur=vids[SARAH_CUR_IDX];
    S.sarahDone=Array.isArray(S.sarahDone)?S.sarahDone:[];
    var isWatched=(S.sarahDone.indexOf(cur.id)>=0);
    var hasQuiz=!!(cur.q && Array.isArray(cur.opts) && cur.opts.length>=2);

    var playerHtml='<div class="yt-dock" style="position:static;border-color:#E64980;margin-bottom:10px">'+
      '<div class="yt-cap" style="background:linear-gradient(135deg,#A61E4D,#E64980)"><span>'+(SARAH_CUR_IDX===0?'🔥 الأحدث: ':'🎬 ')+esc(cur.title)+'</span><span class="sp"></span><span>'+(SARAH_CUR_IDX+1)+' / '+vids.length+'</span></div>'+
      '<div class="yt-fr"><iframe src="https://www.youtube.com/embed/'+esc(cur.id)+'?rel=0" allowfullscreen allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"></iframe></div>'+
    '</div>'+
    (cur.desc?'<div class="card" style="background:#FFF0F6;border-color:#E64980;font-size:13.5px;font-weight:700;text-align:right;margin-bottom:8px;color:#4A2F22">💡 '+esc(cur.desc)+'</div>':'');

    var actionHtml='';
    if(isWatched){
      actionHtml='<div class="card" style="background:linear-gradient(135deg,#2F6B4A,#1B432C);color:#FFE9B8;border-color:#FFD700;text-align:center;font-weight:900;margin-bottom:12px">✅ أتممت مشاهدة هذه الحلقة وحصلت على المكافأة! 🌟</div>';
    }else if(hasQuiz){
      SARAH_CUR_Q_OPTS=shuffle(cur.opts.map(function(txt,idx){return {txt:txt,ok:(idx===0)}}));
      actionHtml='<div class="sarah-qbox" id="sarahQBox">'+
        '<div class="tag" style="background:#A61E4D">🧠 سؤال الحلقة السريع (جاوب صح واكسب +15 عملة و+15 نقطة!)</div>'+
        '<div style="font-weight:900;font-size:16px;line-height:1.6">'+esc(cur.q)+'</div>'+
        SARAH_CUR_Q_OPTS.map(function(o,oi){
          return '<button class="opt" style="font-size:16px;min-height:42px" onclick="sarahAnsQ('+oi+',\''+esc(cur.id)+'\')">'+esc(o.txt)+'</button>';
        }).join('')+
        '<div id="sarahQFb" class="sm" style="text-align:center"></div>'+
      '</div>';
    }else{
      actionHtml='<button class="btn" style="width:100%;margin-bottom:12px;font-size:15px;min-height:42px;background:linear-gradient(135deg,#2F6B4A,#1B432C);border-color:#FFD700" onclick="markSarahWatched(\''+esc(cur.id)+'\')">🎉 أتممت مشاهدة الحلقة! (+15 عملة و+15 نقطة)</button>';
    }

    var listHtml='<div class="tag" style="background:#A61E4D;margin-bottom:8px">📺 جميع حلقات يوميات سارة — الأحدث أولاً ('+vids.length+' حلقة)</div>'+
      '<div style="display:flex;flex-direction:column;gap:8px">'+
      vids.map(function(v,idx){
        var act=(idx===SARAH_CUR_IDX), dn=(S.sarahDone.indexOf(v.id)>=0);
        return '<button class="sarah-ep'+(act?' act':'')+'" onclick="sarahDiariesScr('+idx+')">'+
          '<div class="sarah-ep-num">'+(vids.length-idx)+'</div>'+
          '<div class="sp"><div style="font-weight:900;font-size:14.5px">'+esc(v.title)+(idx===0?' <span class="it-bdg r" style="margin-right:4px">الأحدث 🔥</span>':'')+'</div>'+(v.desc?'<div class="sm" style="font-size:11.5px">'+esc(v.desc)+'</div>':'')+'</div>'+
          '<span style="font-size:13px;font-weight:900">'+(dn?'✅':(act?'▶️ الآن':'▶️'))+'</span>'+
        '</button>';
      }).join('')+
      '</div>';

    body.outerHTML='<div id="sarahBody">'+playerHtml+actionHtml+listHtml+'</div>';
  });
};

function sarahAnsQ(oi,vidId){
  var chosen=SARAH_CUR_Q_OPTS[oi];
  if(!chosen)return;
  var box=document.getElementById('sarahQBox');
  var fb=document.getElementById('sarahQFb');
  if(chosen.ok){
    if(box)box.querySelectorAll('.opt').forEach(function(b,j){b.disabled=true;if(j===oi)b.classList.add('ok')});
    sfxOk(true);
    setTimeout(function(){markSarahWatched(vidId)},450);
  }else{
    sfxBad(true);
    if(box){
      var btns=box.querySelectorAll('.opt');
      if(btns[oi]){btns[oi].classList.add('bad');btns[oi].disabled=true}
    }
    if(fb)fb.innerHTML='<span style="color:#B23A3A">إجابة غير دقيقة! ركّز في الفيديو وجرّب اختيار تاني 💪</span>';
  }
}

/* ٣. تحديث لوحة إدارة يوميات سارة للمستر (إضافة سؤال اختياري + عرض الأحدث أولاً + حذف دقيق بالـ ID) */
tSarahAdminScr=function(){
  if(!T_AUTH){tPinScr();return}
  app.classList.remove('fade-in');void app.offsetWidth;app.classList.add('fade-in');
  app.innerHTML='<div class="hd" style="background:linear-gradient(135deg,#A61E4D,#E64980);border-color:#FFD700"><h1>🎬 إدارة يوميات سارة</h1><div>الحلقات تظهر للطلاب بالأحدث أولاً + إشعار تلقائي لكل طالب ☁️</div></div>'+
    '<div class="card" style="display:flex;flex-direction:column;gap:8px">'+
      '<div class="tag" style="background:#A61E4D">➕ نشر حلقة جديدة (تظهر الأولى فوراً)</div>'+
      '<input id="srTitle" class="inp" placeholder="عنوان الحلقة (مثال: الحلقة ١ — سارة في المدرسة 🎒)" style="font-size:15px">'+
      '<input id="srUrl" class="inp" placeholder="رابط فيديو اليوتيوب (youtube.com أو youtu.be أو shorts)" style="direction:ltr;font-size:14px">'+
      '<input id="srDesc" class="inp" placeholder="وصف قصير اختياري (مثال: كلمات أدوات المدرسة)" style="font-size:14px">'+
      '<div style="border-top:1.5px dashed rgba(138,106,74,.35);padding-top:8px;margin-top:2px">'+
        '<div class="sm" style="margin-bottom:6px">🧠 سؤال سريع على الحلقة (اختياري — لو سيبته فاضي هيظهر زر المشاهدة العادي):</div>'+
        '<input id="srQ" class="inp" placeholder="السؤال (مثال: ماذا نسيت سارة في البيت؟)" style="font-size:13.5px;margin-bottom:6px">'+
        '<input id="srA1" class="inp" placeholder="✅ الإجابة الصحيحة" style="font-size:13.5px;margin-bottom:6px;border-color:#2F6B4A">'+
        '<div class="row" style="gap:6px">'+
          '<input id="srA2" class="inp" placeholder="❌ اختيار خطأ ١" style="font-size:13px">'+
          '<input id="srA3" class="inp" placeholder="❌ اختيار خطأ ٢" style="font-size:13px">'+
        '</div>'+
      '</div>'+
      '<button class="btn" style="background:linear-gradient(135deg,#2F6B4A,#1B432C);border-color:#FFD700;font-size:16px" onclick="tSarahAdd()">☁️ نشر الحلقة وإرسال إشعار للطلاب</button>'+
    '</div>'+
    '<div class="card" id="tSarahList">جاري تحميل الحلقات الحالية...</div>'+
    '<button class="btn t" onclick="sarahDiariesScr(0)">👁️ معاينة شاشة «يوميات سارة» كطالب</button>'+
    '<button class="btn t" onclick="tPanelScr()">⬅️ رجوع للوحة تحكم المستر</button>';

  loadSarahVids(function(rawVids){
    var box=document.getElementById('tSarahList');
    if(!box)return;
    var vids=sortSarahNewest(rawVids||[]);
    if(!vids.length){
      box.innerHTML='<div class="sm" style="text-align:center">لا توجد حلقات منشورة بعد. أضف أول حلقة من الأعلى 👆</div>';
      return;
    }
    box.innerHTML='<div class="tag g" style="margin-bottom:8px">الحلقات المنشورة — الأحدث أولاً ('+vids.length+')</div>'+
      vids.map(function(v,idx){
        return '<div class="row" style="padding:7px 6px;border-bottom:1px dashed rgba(138,106,74,.3);gap:8px">'+
          '<b>#'+(vids.length-idx)+'</b>'+
          '<div class="sp"><div style="font-weight:900;font-size:14px">'+esc(v.title)+(idx===0?' <span class="it-bdg r">الأحدث</span>':'')+(v.q?' <span class="it-bdg">🧠 بسؤال</span>':'')+'</div><div class="sm" style="direction:ltr;text-align:right;font-size:11px">youtu.be/'+esc(v.id)+'</div></div>'+
          '<button class="pwb" style="flex:none;width:auto;min-height:32px;padding:2px 10px;background:#8B2E2E;color:#fff" onclick="tSarahDelById(\''+esc(v.id)+'\','+(v.at||0)+')">🗑️ حذف</button>'+
        '</div>';
      }).join('');
  });
};

tSarahAdd=function(){
  var title=($('#srTitle')&&$('#srTitle').value||'').trim();
  var url=($('#srUrl')&&$('#srUrl').value||'').trim();
  var desc=($('#srDesc')&&$('#srDesc').value||'').trim();
  var qTxt=($('#srQ')&&$('#srQ').value||'').trim();
  var a1=($('#srA1')&&$('#srA1').value||'').trim();
  var a2=($('#srA2')&&$('#srA2').value||'').trim();
  var a3=($('#srA3')&&$('#srA3').value||'').trim();
  var vidId=extractYtId(url);
  if(!title){rmsg('اكتب عنوان الحلقة الأول!');return}
  if(!vidId){rmsg('رابط اليوتيوب غير صحيح! انسخ الرابط كامل من يوتيوب');return}
  var item={id:vidId,title:title,desc:desc,at:Date.now()};
  if(qTxt && a1 && a2){
    item.q=qTxt;
    item.opts=a3?[a1,a2,a3]:[a1,a2];
  }
  var list=(SARAH_VIDS_CACHE||S.sarahVids||[]).slice();
  list.unshift(item);
  S.sarahVids=list;SARAH_VIDS_CACHE=list;save();
  if(window.FB&&FB.ytSet){
    rmsg('جاري نشر الحلقة وإشعار الطلاب...');
    FB.ytSet('sarah_diaries',list).then(function(){
      sfxWin();rmsg('✅ تم نشر «'+title+'» وستظهر الأولى مع إشعار لكل الطلاب!');
      tSarahAdminScr();
    }).catch(function(){rmsg('تم الحفظ محلياً، تأكد من الإنترنت للمزامنة')});
  }else{
    rmsg('✅ تم حفظ الحلقة!');tSarahAdminScr();
  }
};

function tSarahDelById(vidId,atTs){
  if(!confirm('هل تريد حذف هذه الحلقة من يوميات سارة؟'))return;
  var list=(SARAH_VIDS_CACHE||S.sarahVids||[]).slice().filter(function(v){
    return !(v.id===vidId && (!atTs || Number(v.at||0)===Number(atTs)));
  });
  S.sarahVids=list;SARAH_VIDS_CACHE=list;save();
  if(window.FB&&FB.ytSet){
    FB.ytSet('sarah_diaries',list).then(function(){
      rmsg('تم حذف الحلقة بنجاح');tSarahAdminScr();
    }).catch(function(){tSarahAdminScr()});
  }else{
    tSarahAdminScr();
  }
}

/* ٤. تحديث الشاشة الرئيسية: عداد 9 مساءً + إشعار الحلقة الجديدة + تشغيل الإعلان مرة واحدة */
function enhanceHomeSarah(){
  var sb=app.querySelector('.sarah-banner');
  if(!sb)return;
  /* إضافة عداد الساعة 9 مساءً على بانر سارة */
  if(!sb.querySelector('.sarah-cd')){
    var sp=sb.querySelector('.sp');
    if(sp)sp.insertAdjacentHTML('beforeend','<div><span class="sarah-cd">'+sarah9pmCountdownTxt()+'</span></div>');
  }
  /* التحقق من وجود حلقة جديدة لم يرها الطالب بعد */
  loadSarahVids(function(rawVids){
    var vids=sortSarahNewest(rawVids||[]);
    if(!vids.length)return;
    var latest=vids[0];
    S.sarahDone=Array.isArray(S.sarahDone)?S.sarahDone:[];
    var isUnseen=(latest && latest.id && S.sarahSeenLatest!==latest.id && S.sarahDone.indexOf(latest.id)<0);
    if(isUnseen && !document.getElementById('sarahNewNotif')){
      var curSb=app.querySelector('.sarah-banner');
      if(curSb){
        curSb.insertAdjacentHTML('beforebegin',
          '<button id="sarahNewNotif" class="sarah-notif" onclick="sarahDiariesScr(0)">'+
            '<span class="ic">🔔</span>'+
            '<span class="tx"><b>حلقة جديدة من يوميات سارة نزلت دلوقتي! 🎬</b><br>«'+esc(latest.title)+'» — ادخل شوفها واكسب +15 عملة!</span>'+
            '<span class="go">شاهد الآن ▶</span>'+
          '</button>'
        );
        var bdg=curSb.querySelector('.it-bdg');
        if(bdg && !curSb.querySelector('.sarah-dot')){
          bdg.insertAdjacentHTML('afterend','<span class="sarah-dot"></span>');
        }
      }
    }
  });
  /* تشغيل إعلان الفيديو الترحيبي مرة واحدة فقط إذا لم يظهر من قبل */
  if(S.stage && S.grade && S.nick && S.sarahPromoSeen!==SARAH_PROMO_ID){
    setTimeout(function(){showSarahPromoModal(false)},900);
  }
}

var _home125=home;
home=function(){
  _home125();
  setTimeout(enhanceHomeSarah,120);
};


/* ==========================================================================
   v12.6 — التحسين البصري الشامل (خطة الـ 10 دقايق + شريط سفلي 5 أيقونات)
           + صفحة «عن مستر عبدالرحمن حسنين وقصة المنصة» للطالب وولي الأمر
   ========================================================================== */

/* ١. تبسيط الشريط السفلي إلى 5 أيقونات واضحة ومريحة للعين */
bnav=function(active){
  var hasCert=!!(S.cert||mapDone());
  var tabs=[
    ['home','🏠','الرئيسية','home()',0],
    ['les','📘','الشرح','lessonHubScr()',0],
    ['lb','🏆','الأبطال','board()',0],
    ['rep','📊','مستوايا','reportScr()',hasCert],
    ['shop','🛒','المتجر','store()',0]
  ];
  return '<div class="bnav-spacer"></div><nav class="bnav" aria-label="التنقل الرئيسي">'+tabs.map(function(t){
    return '<button class="'+(active===t[0]?'act':'')+'" onclick="'+t[3]+'">'+(t[4]?'<span class="bdot"></span>':'')+'<span class="ni">'+t[1]+'</span><span>'+t[2]+'</span></button>';
  }).join('')+'</nav>';
};

/* ٢. بطاقة «خطة الـ 10 دقايق النهاردة» لإنهاء التشتت البصري */
function plan10Html(){
  var d=cDay();
  var step1Done=(Array.isArray(S.sarahDone)&&S.sarahDone.length>0 && S.sarahLastDay===d) || (Array.isArray(S.watchedVocab)&&S.watchedVocab.length>0 && S.vocabLastDay===d);
  var step2Done=(dayState().rounds>0);
  var step3Done=(S.repDay===d || (S.mis&&S.mis.length===0 && step2Done));
  var doneCnt=(step1Done?1:0)+(step2Done?1:0)+(step3Done?1:0);
  var pct=Math.round(doneCnt/3*100);
  return '<div class="plan10" id="plan10Box">'+
    '<div class="plan10-hd">'+
      '<b>🎯 خطة الـ 10 دقايق النهاردة</b>'+
      '<span>'+doneCnt+' / 3 '+(doneCnt===3?'مكتمل 🎉':'خطوات')+'</span>'+
    '</div>'+
    '<div class="bar" style="height:8px"><i style="width:'+pct+'%;background:#2F6B4A"></i></div>'+
    '<div class="plan10-steps">'+
      '<button class="p10-st'+(step1Done?' dn':'')+'" onclick="sarahDiariesScr(0)">'+
        '<span class="ic">'+(step1Done?'✅':'🎬')+'</span>'+
        '<b>١. افهم</b>'+
        '<small>سارة أو الشرح</small>'+
      '</button>'+
      '<button class="p10-st'+(step2Done?' dn':'')+'" onclick="map()">'+
        '<span class="ic">'+(step2Done?'✅':'🗺️')+'</span>'+
        '<b>٢. العب</b>'+
        '<small>جولة خريطة</small>'+
      '</button>'+
      '<button class="p10-st'+(step3Done?' dn':'')+'" onclick="'+(S.mis&&S.mis.length?'startReview()':'reportScr()')+'">'+
        '<span class="ic">'+(step3Done?'✅':'📊')+'</span>'+
        '<b>٣. اتأكد</b>'+
        '<small>'+(S.mis&&S.mis.length?'صحّح أخطاءك':'شوف مستواك')+'</small>'+
      '</button>'+
    '</div>'+
  '</div>';
}

/* تسجيل إنجاز خطوات خطة الـ 10 دقايق تلقائياً */
var _markSarahW126=markSarahWatched;
markSarahWatched=function(vidId){
  S.sarahLastDay=cDay();save();
  _markSarahW126(vidId);
};
var _reportScr126=reportScr;
reportScr=function(){
  S.repDay=cDay();save();
  _reportScr126();
};

/* ٣. صفحة «عن مستر عبدالرحمن حسنين وقصة المنصة» للطالب وولي الأمر */
function aboutMisterScr(){
  app.classList.remove('fade-in');void app.offsetWidth;app.classList.add('fade-in');
  app.innerHTML=
    '<div class="mr-about-hero">'+
      '<div style="display:flex;justify-content:center;margin-bottom:8px">'+misterImg('c',86)+'</div>'+
      '<h1 style="font-family:Lemonada,\'Cairo\',sans-serif;font-size:21px;margin:0;color:#FFD700">مستر عبدالرحمن حسنين</h1>'+
      '<div style="font-size:13px;font-weight:700;color:#CFE3D4;margin-top:4px">معلم اللغة الإنجليزية • مؤسس منصة تحدّي الأصحاب و Grammora &amp; EngliFocus</div>'+
      '<div style="margin-top:8px">'+
        '<span class="mr-pill">🎓 ابتدائي • إعدادي • ثانوي</span>'+
        '<span class="mr-pill">📍 الإسكندرية</span>'+
        '<span class="mr-pill">💡 تعليم تفاعلي ممتع</span>'+
      '</div>'+
    '</div>'+

    '<div class="mr-about-card">'+
      '<div class="tag g" style="margin-bottom:8px">👋 أهلاً بأبنائي الطلاب وأولياء الأمور الكرام</div>'+
      'أنا <b>مستر عبدالرحمن حسنين</b>، معلم لغة إنجليزية شغوف بتطوير طرق التدريس وربطها بالتكنولوجيا الحديثة. صمّمت وبرمجت منصة <b>«تحدّي الأصحاب»</b> بنفسي لتكون رفيق الطالب اليومي في البيت بعد الحصة.'+
    '</div>'+

    '<div class="mr-about-card" style="border-color:#C9973F">'+
      '<div class="tag" style="background:#7A3B3B;margin-bottom:8px">💡 ليه عملت المنصة دي؟</div>'+
      '١️⃣ <b>تحويل وقت الموبايل لتعلّم حقيقي:</b> بدل ما الابن يضيع وقته في ألعاب ملهاش فايدة، يلاقي لعبة ممتعة وتحديات ووحوش ومنصة تتويج — لكن كلها بتأسسه وتدرّبه على منهجه في الإنجليزي!<br>'+
      '٢️⃣ <b>التأسيس الصحيح بدون ضغط:</b> اهتميت إن المنصة تبدأ من <b>الصوتيات والنطق السليم</b> وتكوين الجملة وكتابة البرجراف، بدون خوف من الغلط.<br>'+
      '٣️⃣ <b>إحساس مستمر بالإنجاز:</b> كل نقطة ابنك بيجيبها في البيت أو في <b>بطولة حصة السنتر</b> محفوظة في رصيده التراكمي، وبيستلم عليها أوسمة وشهادات تقدير رسمية.<br>'+
      '٤️⃣ <b>متابعة سهلة لولي الأمر:</b> عشان حضرتك تطمئن على مستوى ابنك في أي وقت من خلال <b>بوابة ولي الأمر</b> وتقرير المهارات المفصّل.'+
    '</div>'+

    '<div class="mr-about-card" style="background:linear-gradient(135deg,#E6F4F1,#FFE8B5);border-color:#2F6B4A;color:#3A2318">'+
      '<div style="font-weight:900;font-size:15px;color:#1B3B38;margin-bottom:4px">⏱️ نصيحة مستر عبدالرحمن لكل ولي أمر وطالب:</div>'+
      'مش محتاج ساعات طويلة! <b>١٠ لـ ١٥ دقيقة بس كل يوم</b> على خطة الـ ٣ خطوات (اسمع الشرح أو يوميات سارة ⬅️ العب جولة ⬅️ راجع أخطاءك) هتعمل فرق رهيب في مستوى ابنك وحبه للإنجليزي!'+
    '</div>'+

    '<div class="row" style="gap:8px">'+
      '<button class="btn" style="flex:1;font-size:14.5px;min-height:44px;background:linear-gradient(135deg,#1E3C72,#2A5298);border-color:#FFD700" onclick="parentScr()">👨‍👩‍👧 بوابة ولي الأمر</button>'+
      '<button class="btn t" style="flex:1;font-size:14.5px;min-height:44px" onclick="askScr()">💬 اسأل المستر</button>'+
    '</div>'+
    '<button class="btn t" onclick="home()">🏠 العودة للرئيسية</button>'+
    bnav('home');
}

/* ٤. حقن «خطة الـ 10 دقايق» وبطاقة «عن مستر عبدالرحمن» في الشاشة الرئيسية وفي الإعدادات */
var _home126=home;
home=function(){
  _home126();
  try{
    var hero=app.querySelector('.hero-play')||app.querySelector('.hp-lock');
    if(hero && !document.getElementById('plan10Box')){
      hero.insertAdjacentHTML('beforebegin',plan10Html());
    }
    var lbBox=document.getElementById('homeLbBox');
    if(lbBox && !document.getElementById('mrAboutHomeBtn')){
      lbBox.insertAdjacentHTML('afterend',
        '<button id="mrAboutHomeBtn" class="mr-about-btn" onclick="aboutMisterScr()">'+
          misterImg('a',46)+
          '<div class="sp">'+
            '<div style="font-weight:900;font-size:14px;color:var(--teal)">👨‍🏫 عن مستر عبدالرحمن حسنين وقصة المنصة</div>'+
            '<div class="sm" style="font-size:11.5px">اعرف ليه عملت «تحدّي الأصحاب» وإزاي تستفيد منها في 10 دقايق يومياً</div>'+
          '</div>'+
          '<span style="font-size:20px;font-weight:900;opacity:.6">‹</span>'+
        '</button>'
      );
    }
  }catch(e){}
};

var _accountScr126=accountScr;
accountScr=function(){
  _accountScr126();
  try{
    var hd=app.querySelector('.hd');
    if(hd && !document.getElementById('mrAboutAccBtn')){
      hd.insertAdjacentHTML('afterend',
        '<button id="mrAboutAccBtn" class="mr-about-btn" onclick="aboutMisterScr()">'+
          misterImg('c',46)+
          '<div class="sp"><div style="font-weight:900;font-size:14.5px;color:var(--teal)">👨‍🏫 نبذة عن مستر عبدالرحمن حسنين (مؤسس المنصة)</div><div class="sm">رسالة لولي الأمر والطالب: لماذا أنشأت منصة تحدّي الأصحاب؟</div></div>'+
          '<span style="font-size:20px;font-weight:900;opacity:.6">‹</span>'+
        '</button>'
      );
    }
  }catch(e){}
};


/* ==========================================================================
   v12.7 — التصميم الفائق البساطة: 3 كرات طائرة (الشرح / الألعاب / اختبر نفسك)
           بنافذة منبثقة بأسلوب ماسنجر + قاعة الأبطال تحتها مباشرة
   ========================================================================== */

var SARAH_HAS_UNSEEN=false, SARAH_LATEST_TITLE='';

function orbModalMeta(k){
  if(k==='learn')return {ic:'📘',tt:'قسم الشرح والتأسيس',bg:'radial-gradient(circle at 30% 25%,#60A5FA,#2563EB 58%,#1E3A8A)'};
  if(k==='games')return {ic:'🎮',tt:'قسم الألعاب والتحديات',bg:'radial-gradient(circle at 30% 25%,#FDBA74,#EA580C 58%,#9A3412)'};
  if(k==='test')return {ic:'📝',tt:'اختبر نفسك ومستواك',bg:'radial-gradient(circle at 30% 25%,#C084FC,#7C3AED 58%,#4C1D95)'};
  return {ic:'🏫',tt:'السنتر والمهام والهدايا',bg:'radial-gradient(circle at 30% 25%,#C9973F,#7A3B3B 65%,#4A1C1C)'};
}

function closeOrbModal(){
  var el=document.getElementById('orbModalOv');
  if(el&&el.parentNode)el.parentNode.removeChild(el);
}

function openOrbModal(k){
  closeOrbModal();
  k=homeKey(k);
  var m=orbModalMeta(k);
  var innerHtml='';
  if(k==='learn'){
    innerHtml='<button class="sarah-banner" onclick="closeOrbModal();sarahDiariesScr(0)">'+
      '<img class="sarah-av" src="sarah.png" alt="سارة" onerror="this.style.display=\'none\'">'+
      '<div class="sp">'+
        '<div style="font-weight:900;font-size:14.5px;color:#A61E4D">🎬 يوميات سارة — حكايات بالإنجليزي! '+(SARAH_HAS_UNSEEN?'<span class="it-bdg r" style="margin-right:4px">حلقة جديدة 🔥</span>':'<span class="it-bdg" style="background:#E64980;color:#fff;margin-right:4px">9 مساءً</span>')+'</div>'+
        '<div style="font-size:11.5px;font-weight:700;color:#4A2F22;margin-top:2px">'+(SARAH_LATEST_TITLE?('أحدث حلقة: «'+esc(SARAH_LATEST_TITLE)+'»'):sarah9pmCountdownTxt())+'</div>'+
      '</div>'+
      '<span style="font-size:20px;font-weight:900;color:#A61E4D">‹</span>'+
    '</button>'+
    homeTabHtml('learn');
  }else if(k==='games'){
    innerHtml='<button class="hero-play" style="padding:12px 14px" onclick="closeOrbModal();map()">'+
      '<div>'+
        '<div style="font-family:Lemonada,sans-serif;font-size:15.5px;font-weight:900;color:#FFD700">▶ خريطة المغامرات — الجولة '+S.max+' من 40</div>'+
        '<div style="font-size:12px;font-weight:700;margin-top:2px">🗺️ اهزم الوحوش واجمع النجوم والنقاط!</div>'+
      '</div>'+
      '<div style="background:#FFD700;color:#4A2F22;font-weight:900;padding:6px 12px;border-radius:10px;font-size:14px;white-space:nowrap">العب ▶</div>'+
    '</button>'+
    homeTabHtml('games');
  }else{
    innerHtml=homeTabHtml(k);
  }

  var ov=document.createElement('div');
  ov.id='orbModalOv';
  ov.className='orb-ov';
  ov.setAttribute('onclick','if(event.target===this)closeOrbModal()');
  ov.innerHTML='<div class="orb-sheet sk-'+k+'">'+
    '<div class="orb-head-pin" style="background:'+m.bg+'">'+m.ic+'</div>'+
    '<div class="orb-sheet-top">'+
      '<b>'+m.tt+'</b>'+
      '<button class="orb-close" aria-label="إغلاق" onclick="closeOrbModal()">✕</button>'+
    '</div>'+
    '<div class="orb-body" id="orbModalBody">'+innerHtml+'</div>'+
  '</div>';

  /* إغلاق النافذة المنبثقة تلقائياً عند الضغط على أي زر ينقل لشاشة أخرى */
  ov.querySelector('#orbModalBody').addEventListener('click',function(ev){
    var btn=ev.target.closest('button');
    if(!btn)return;
    var oc=btn.getAttribute('onclick')||'';
    if(oc && oc.indexOf('closeOrbModal')<0 && oc.indexOf('feedPet')<0){
      setTimeout(closeOrbModal,20);
    }
  },true);

  document.body.appendChild(ov);
  try{ding()}catch(e){}
}

/* تحويل homeTab لاستخدام النافذة المنبثقة السلسة */
homeTab=function(k){
  openOrbModal(k);
};

/* إغلاق النافذة بزر Esc على الكمبيوتر */
document.addEventListener('keydown',function(ev){
  if(ev.key==='Escape'&&document.getElementById('orbModalOv'))closeOrbModal();
});

/* الشاشة الرئيسية الجديدة فائقة البساطة: شريط رفيع + 3 كرات طائرة + قاعة الأبطال + زرين سفليين */
home=function(){
  closeOrbModal();
  app.classList.remove('fade-in');void app.offsetWidth;app.classList.add('fade-in');
  var VM=vaultCheck();if(VM.length)setTimeout(function(){try{sfxChest()}catch(e){}showToast(VM[VM.length-1])},1300);
  var bMsg=bdgCheck();if(bMsg)setTimeout(function(){rmsg(bMsg)},200);
  setTimeout(function(){ensureReg();claimPrev();askSync();checkWhatsNew()},50);

  var D=dm(), misLeft=D.list.length-D.done.length;
  var misCnt=(S.mis||[]).length;
  var canTax=(S.cTax!==cDay())&&(cityDailyInc()>0);
  var hasLearnDot=askNew()||SARAH_HAS_UNSEEN;
  var hasGamesDot=canTax||!!S.rm;

  app.innerHTML=
    /* شريط الطالب النحيف (للموبايل فقط؛ الكمبيوتر يعرض اللوحة الجانبية) */
    '<div class="only-m">'+
      '<div class="hm-mini">'+
        misterImg('c',38)+
        '<div class="hm-mini-tx">'+
          '<b>'+esc(S.nick||'بطل التحدي')+'</b>'+
          '<small>'+stgLbl()+' • '+gName()+' • 🔥 '+skAlive()+' يوم</small>'+
        '</div>'+
        '<button class="hm-mini-pill" onclick="store()">'+coin()+'<span>'+S.coins+'</span></button>'+
        '<button class="hm-mini-gear" aria-label="الإعدادات" onclick="accountScr()">⚙️</button>'+
      '</div>'+
    '</div>'+

    /* تنبيهات عاجلة فقط عند وجودها */
    (S.cm?'<div class="card" style="background:#E3B03F;text-align:center;font-weight:900;line-height:1.7;padding:9px">'+esc(S.cm)+'<br><div class="row" style="justify-content:center;margin-top:6px">'+(S.cert?'<button class="btn" style="font-size:13px;min-height:34px;padding:4px 12px" onclick="certScr()">🎓 استلم شهادتك</button>':'')+'<button class="btn t" style="font-size:13px;min-height:34px;padding:4px 12px" onclick="S.cm=null;save();home()">تمام</button></div></div>':'')+
    (askNew()?'<div class="card" style="background:#E3B03F;text-align:center;font-weight:900;padding:8px">💬 مستر عبدالرحمن رد على سؤالك! <button class="btn t" style="font-size:12.5px;min-height:32px;padding:3px 10px;margin-right:6px" onclick="askScr()">شوف الرد</button></div>':'')+
    (DB?'<div class="card" style="text-align:center;font-weight:900;background:#CFE3D4;border-color:#2F6B4A;padding:8px;font-size:13px">🎉 مكافأة دخولك النهاردة: +'+DB+' عملة</div>':'')+

    /* الكرات الثلاث الطائرة (الشرح • الألعاب • اختبر نفسك) */
    '<div class="orb-wrap">'+
      '<div class="orb-prompt">أهلاً يا '+esc(S.nick||'بطل')+' 👋 اختار كورة وابدأ!</div>'+
      '<div class="orb-stage">'+
        '<div class="orb-col">'+
          '<button id="orbLearn" class="orb-btn o-learn" onclick="openOrbModal(\'learn\')">'+
            (hasLearnDot?'<span class="orb-badge" id="orbLearnBdg">'+(SARAH_HAS_UNSEEN?'جديد':'!')+'</span>':'')+
            '<span class="o-ic">📘</span>'+
            '<span class="o-tt">الشرح</span>'+
          '</button>'+
          '<span class="orb-sub">سارة والتأسيس</span>'+
        '</div>'+
        '<div class="orb-col mid">'+
          '<button id="orbGames" class="orb-btn o-games" onclick="openOrbModal(\'games\')">'+
            (hasGamesDot?'<span class="orb-badge">!</span>':'')+
            '<span class="o-ic">🎮</span>'+
            '<span class="o-tt">الألعاب</span>'+
          '</button>'+
          '<span class="orb-sub">خريطة وتحديات</span>'+
        '</div>'+
        '<div class="orb-col">'+
          '<button id="orbTest" class="orb-btn o-test" onclick="openOrbModal(\'test\')">'+
            (misCnt>0?'<span class="orb-badge">'+misCnt+'</span>':'')+
            '<span class="o-ic">📝</span>'+
            '<span class="o-tt">اختبر نفسك</span>'+
          '</button>'+
          '<span class="orb-sub">امتحانات ومستواك</span>'+
        '</div>'+
      '</div>'+
    '</div>'+

    /* قاعة أبطال تحدي الأصحاب تحت الكرات مباشرة */
    '<div class="hm-lb" id="homeLbBox">'+
      '<div class="hm-lb-hd">'+
        '<div class="hm-lb-ttl"><b>👑 قاعة أبطال تحدي الأصحاب</b><small id="homeLbSub">🛡️ ترتيب تراكمي دائم • كل نقطة محفوظة للأبد</small></div>'+
        '<button class="hm-lb-all" onclick="board(\'all\')">قاعة الشرف 🏆</button>'+
      '</div>'+
      '<div id="homeLbList"><div style="text-align:center;padding:10px;font-size:12.5px;color:#CFE3D4;font-weight:700">جاري تجهيز منصة تتويج الأبطال... ✨</div></div>'+
    '</div>'+

    /* سطر واحد أنيق للسنتر ونبذة المستر */
    '<div class="hm-foot-row">'+
      '<button class="hm-foot-btn" onclick="openOrbModal(\'more\')">'+(misLeft>0?'<span class="bdot"></span>':'')+'🏫 السنتر والهدايا</button>'+
      '<button class="hm-foot-btn" onclick="aboutMisterScr()">👨‍🏫 عن مستر عبدالرحمن</button>'+
    '</div>'+
    bnav('home');

  setTimeout(loadHomeLbWidget,80);
  setTimeout(checkSarahOrbNotif,140);
};

/* فحص أحدث حلقة من يوميات سارة وإضاءة شارة كورة الشرح + تشغيل الإعلان مرة واحدة */
function checkSarahOrbNotif(){
  loadSarahVids(function(rawVids){
    var vids=sortSarahNewest(rawVids||[]);
    if(vids.length){
      var latest=vids[0];
      SARAH_LATEST_TITLE=latest.title||'';
      S.sarahDone=Array.isArray(S.sarahDone)?S.sarahDone:[];
      SARAH_HAS_UNSEEN=!!(latest && latest.id && S.sarahSeenLatest!==latest.id && S.sarahDone.indexOf(latest.id)<0);
      var orb=document.getElementById('orbLearn');
      if(orb && SARAH_HAS_UNSEEN && !document.getElementById('orbLearnBdg')){
        orb.insertAdjacentHTML('afterbegin','<span class="orb-badge" id="orbLearnBdg">جديد 🎬</span>');
      }
    }
  });
  if(S.stage && S.grade && S.nick && S.sarahPromoSeen!==SARAH_PROMO_ID){
    setTimeout(function(){showSarahPromoModal(false)},900);
  }
}


/* v12.7.1 — إعادة رسم الشاشة الرئيسية فور اكتمال تحميل كل التحديثات */
if(S.stage&&S.grade&&S.nick&&!RQ){try{home();if(typeof renderSide==='function')renderSide()}catch(e){}}


/* ==========================================================================
   v12.8 — إلغاء الشريط السفلي القديم + كورة عائمة للعودة للرئيسية في الشاشات الداخلية
           + تنسيق العناوين في سطر واحد نظيف بدون انكسار
   ========================================================================== */

/* ١. إلغاء الشريط السفلي القديم من كل الشاشات وإظهار كورة «🏠 الرئيسية» العائمة في الشاشات الداخلية فقط */
function ensureFabHome(){
  var el=document.getElementById('fabHome');
  if(!el){
    el=document.createElement('button');
    el.id='fabHome';
    el.setAttribute('aria-label','العودة للرئيسية');
    el.innerHTML='🏠 <span>الرئيسية</span>';
    el.onclick=function(){home()};
    document.body.appendChild(el);
  }
  return el;
}

bnav=function(active){
  var fab=ensureFabHome();
  fab.style.display=(active==='home')?'none':'inline-flex';
  return '';
};

/* إخفاء الكورة العائمة تلقائياً أثناء اللعب النشط أو في الرئيسية */
var _fabObs=new MutationObserver(function(){
  var fab=document.getElementById('fabHome');
  if(!fab)return;
  var onHome=!!document.getElementById('orbLearn');
  var inPlay=!!(document.getElementById('mon')||document.getElementById('sbSlot')||document.getElementById('clsOpts'));
  var ownHome=!!app.querySelector('button[onclick="home()"]'); /* v14.1: الشاشة فيها زر رئيسية خاص بها */
  if(onHome||inPlay||ownHome)fab.style.display='none';
});
if(app)_fabObs.observe(app,{childList:true});

/* ٢. تحديث سطر الترحيب فوق الكرات ليكون «اختار كورة وابدأ!» في سطر واحد مستقل */
var _home128=home;
home=function(){
  _home128();
  var pr=app.querySelector('.orb-prompt');
  if(pr){
    pr.innerHTML='<span class="orb-hi">أهلاً يا '+esc(S.nick||'بطل')+' 👋</span>'+
                 '<span class="orb-go">اختار كورة وابدأ! ✨</span>';
  }
  var fab=document.getElementById('fabHome');
  if(fab)fab.style.display='none';
};

/* إعادة تطبيق الشاشة الرئيسية فوراً */
if(S.stage&&S.grade&&S.nick&&!RQ){try{home()}catch(e){}}


/* ==========================================================================
   v12.8.1 — إصلاح المزامنة السحابية لحلقات «يوميات سارة» لتظهر على كل الموبايلات
             عبر مجموعة saves المضمونة (SARAH22999) + زر مزامنة فورية للحلقات المحلية
   ========================================================================== */
var SARAH_CLOUD_KEY='SARAH22999';
var SARAH_CLOUD_OK=false;

function saveSarahCloud(list){
  if(!window.FB)return Promise.reject(new Error('no_fb'));
  var payload={d:JSON.stringify({v:1,sarah:list||[]}),u:'mister_sarah_v1'};
  var p1=(FB.saveSet)?FB.saveSet(SARAH_CLOUD_KEY,payload):Promise.reject(new Error('no_saveSet'));
  if(FB.ytSet){try{FB.ytSet('sarah_diaries',list).catch(function(){})}catch(e){}}
  return p1.then(function(){
    SARAH_CLOUD_OK=true;
    return true;
  }).catch(function(err){
    if(FB.ytSet){
      return FB.ytSet('sarah_diaries',list).then(function(){SARAH_CLOUD_OK=true;return true});
    }
    throw err;
  });
}

loadSarahVids=function(cb){
  var local=Array.isArray(S.sarahVids)?S.sarahVids:[];
  if(!window.FB){
    SARAH_VIDS_CACHE=local;
    if(cb)cb(local);
    return;
  }
  var pSave=(FB.saveGet)?FB.saveGet(SARAH_CLOUD_KEY).catch(function(){return null}):Promise.resolve(null);
  pSave.then(function(r){
    if(r&&r.d){
      try{
        var o=JSON.parse(r.d);
        if(o&&Array.isArray(o.sarah)){
          SARAH_CLOUD_OK=true;
          SARAH_VIDS_CACHE=o.sarah;
          S.sarahVids=o.sarah;
          save();
          if(cb)cb(o.sarah);
          return;
        }
      }catch(e){}
    }
    if(FB.ytGet){
      FB.ytGet().then(function(d){
        var arr=(d&&Array.isArray(d.sarah_diaries))?d.sarah_diaries:local;
        if(d&&Array.isArray(d.sarah_diaries))SARAH_CLOUD_OK=true;
        SARAH_VIDS_CACHE=arr;
        S.sarahVids=arr;
        save();
        if(cb)cb(arr);
      }).catch(function(){
        SARAH_VIDS_CACHE=local;
        if(cb)cb(local);
      });
    }else{
      SARAH_VIDS_CACHE=local;
      if(cb)cb(local);
    }
  });
};

tSarahAdd=function(){
  var title=($('#srTitle')&&$('#srTitle').value||'').trim();
  var url=($('#srUrl')&&$('#srUrl').value||'').trim();
  var desc=($('#srDesc')&&$('#srDesc').value||'').trim();
  var qTxt=($('#srQ')&&$('#srQ').value||'').trim();
  var a1=($('#srA1')&&$('#srA1').value||'').trim();
  var a2=($('#srA2')&&$('#srA2').value||'').trim();
  var a3=($('#srA3')&&$('#srA3').value||'').trim();
  var vidId=extractYtId(url);
  if(!title){rmsg('اكتب عنوان الحلقة الأول!');return}
  if(!vidId){rmsg('رابط اليوتيوب غير صحيح! انسخ الرابط كامل من يوتيوب');return}
  var item={id:vidId,title:title,desc:desc,at:Date.now()};
  if(qTxt && a1 && a2){
    item.q=qTxt;
    item.opts=a3?[a1,a2,a3]:[a1,a2];
  }
  var list=(SARAH_VIDS_CACHE||S.sarahVids||[]).slice();
  list.unshift(item);
  S.sarahVids=list;SARAH_VIDS_CACHE=list;save();
  rmsg('☁️ جاري رفع الحلقة على السحابة لكل الطلاب...');
  saveSarahCloud(list).then(function(){
    sfxWin();
    rmsg('✅ تم نشر «'+title+'» على السحابة وستظهر فوراً لكل الطلاب!');
    tSarahAdminScr();
  }).catch(function(){
    rmsg('⚠️ تم الحفظ على جهازك فقط — تأكد من الإنترنت وجرّب زر المزامنة');
    tSarahAdminScr();
  });
};

tSarahDelById=function(vidId,atTs){
  if(!confirm('هل تريد حذف هذه الحلقة من يوميات سارة؟'))return;
  var list=(SARAH_VIDS_CACHE||S.sarahVids||[]).slice().filter(function(v){
    return !(v.id===vidId && (!atTs || Number(v.at||0)===Number(atTs)));
  });
  S.sarahVids=list;SARAH_VIDS_CACHE=list;save();
  saveSarahCloud(list).then(function(){
    rmsg('✅ تم حذف الحلقة وتحديث السحابة لكل الطلاب');
    tSarahAdminScr();
  }).catch(function(){
    tSarahAdminScr();
  });
};

function tSarahSyncNow(){
  var list=(SARAH_VIDS_CACHE||S.sarahVids||[]).slice();
  if(!list.length){rmsg('لا توجد حلقات محلية لرفعها!');return}
  rmsg('☁️ جاري رفع '+list.length+' حلقة على السحابة لكل الطلاب...');
  saveSarahCloud(list).then(function(){
    sfxWin();
    rmsg('✅ تمت المزامنة! كل الـ '+list.length+' حلقات ظاهرة الآن لكل الطلاب على كل الموبايلات!');
    tSarahAdminScr();
  }).catch(function(){
    rmsg('⚠️ تعذر الاتصال بالسحابة — تأكد من الإنترنت وحاول مرة أخرى');
  });
}

var _tSarahAdmin1281=tSarahAdminScr;
tSarahAdminScr=function(){
  _tSarahAdmin1281();
  var listEl=document.getElementById('tSarahList');
  if(listEl && !document.getElementById('tSarahSyncBtn')){
    listEl.insertAdjacentHTML('beforebegin',
      '<button id="tSarahSyncBtn" class="btn" style="background:linear-gradient(135deg,#1E3C72,#2A5298);border-color:#FFD700;font-size:14.5px;min-height:42px;padding:8px" onclick="tSarahSyncNow()">☁️ مزامنة ورفع الحلقات الحالية لكل الموبايلات الآن</button>'
    );
  }
};

/* تحديث فوري لإشعار سارة على الرئيسية */
if(S.stage&&S.grade&&S.nick&&!RQ){try{setTimeout(checkSarahOrbNotif,200)}catch(e){}}


/* ==========================================================================
   v12.9 — توثيق دخول المستر بحساب Google (Firebase Auth isAdmin)
           لحماية يوميات سارة ومجموعات السنتر وروابط الشرح في Firestore
   ========================================================================== */
var ADMIN_EMAIL_TARGET='mbtsman@gmail.com';

function isCloudAdmin(){
  var em=(window.FB&&FB.adminEmail)?FB.adminEmail():(window.FB_ADMIN_EMAIL||'');
  return em.toLowerCase()===ADMIN_EMAIL_TARGET;
}

function adminAuthCardHtml(){
  var em=(window.FB&&FB.adminEmail)?FB.adminEmail():(window.FB_ADMIN_EMAIL||'');
  var ok=(em.toLowerCase()===ADMIN_EMAIL_TARGET);
  if(ok){
    return '<div id="adminAuthCard" class="card" style="background:linear-gradient(135deg,#E6F4F1,#CFE3D4);border-color:#2F6B4A;display:flex;align-items:center;gap:10px;padding:10px 12px">'+
      '<div style="font-size:26px;line-height:1">🛡️</div>'+
      '<div class="sp">'+
        '<div style="font-weight:900;font-size:14px;color:#1B432C">✅ موثّق كأدمن سحابي (Firebase Auth)</div>'+
        '<div class="sm" style="direction:ltr;text-align:right;font-size:11.5px">'+esc(em)+'</div>'+
      '</div>'+
      '<button class="pwb" style="flex:none;width:auto;min-height:34px;padding:4px 10px;background:#8B2E2E;color:#fff;border-color:#fff;font-size:12px" onclick="doAdminLogout()">خروج</button>'+
    '</div>';
  }
  return '<div id="adminAuthCard" class="card" style="background:linear-gradient(135deg,#FFF8E7,#FFE8B5);border-color:#C9973F;display:flex;flex-direction:column;gap:8px;padding:11px 12px">'+
    '<div class="row">'+
      '<div style="font-size:26px;line-height:1">🔐</div>'+
      '<div class="sp">'+
        '<div style="font-weight:900;font-size:14px;color:#7A3B3B">'+(em?'⚠️ الحساب المسجّل غير مطابق للأدمن':'توثيق حساب المستر السحابي (Google)')+'</div>'+
        '<div class="sm" style="font-size:11.5px">'+(em?('مسجّل حالياً بـ '+esc(em)+' — سجّل بـ '+ADMIN_EMAIL_TARGET):'سجّل دخولك بإيميل الأدمن لتتمكن من النشر والحذف المحمي بـ isAdmin()')+'</div>'+
      '</div>'+
    '</div>'+
    '<div class="row" style="gap:6px">'+
      '<button class="btn" style="flex:1;font-size:13.5px;min-height:40px;padding:6px;background:linear-gradient(135deg,#1E3C72,#2A5298);border-color:#FFD700" onclick="doAdminLogin()">🔑 تسجيل دخول المستر بحساب Google</button>'+
      (em?'<button class="pwb" style="flex:none;width:auto;min-height:40px;padding:4px 10px;background:#8B2E2E;color:#fff" onclick="doAdminLogout()">خروج</button>':'')+
    '</div>'+
  '</div>';
}

function doAdminLogin(){
  if(!window.FB||!FB.adminLogin){rmsg('Firebase غير متصل حالياً');return}
  rmsg('جاري فتح نافذة تسجيل دخول Google...');
  FB.adminLogin().then(function(em){
    if(em&&em.toLowerCase()===ADMIN_EMAIL_TARGET){
      sfxWin();
      rmsg('✅ أهلاً يا مستر! تم توثيق حساب الأدمن السحابي بنجاح');
    }else if(em){
      sfxBad(true);
      rmsg('⚠️ سجّلت بـ '+em+' — المطلوب إيميل الأدمن '+ADMIN_EMAIL_TARGET);
    }
    var card=document.getElementById('adminAuthCard');
    if(card)card.outerHTML=adminAuthCardHtml();
  }).catch(function(err){
    var code=(err&&err.code)||'';
    if(code==='auth/popup-closed-by-user')return;
    sfxBad(true);
    rmsg('⚠️ تعذر تسجيل الدخول ('+(code||'تأكد من تفعيل Google Sign-In في Firebase')+')');
  });
}

function doAdminLogout(){
  if(!window.FB||!FB.adminLogout)return;
  FB.adminLogout().then(function(){
    rmsg('تم تسجيل الخروج من حساب الأدمن السحابي');
    var card=document.getElementById('adminAuthCard');
    if(card)card.outerHTML=adminAuthCardHtml();
  }).catch(function(){});
}

window.onAdminAuthChange=function(){
  var card=document.getElementById('adminAuthCard');
  if(card)card.outerHTML=adminAuthCardHtml();
};

var _tPanel129=tPanelScr;
tPanelScr=function(){
  _tPanel129();
  try{
    var hd=app.querySelector('.hd');
    if(hd && !document.getElementById('adminAuthCard')){
      hd.insertAdjacentHTML('afterend',adminAuthCardHtml());
    }
  }catch(e){}
};


/* ==========================================================================
   v13.0 — لوحة الأدمن الموحدة (Unified Admin Hub) لمستر عبدالرحمن حسنين
           تجميع المجموعات + يوميات سارة + روابط الشرح + الهدايا السحابية
           + نبض حالة المنصة السحابية في مكان واحد نظيف ومنسّق
   ========================================================================== */

function admFetchStats(){
  var el=document.getElementById('admLivePulse');
  if(!el)return;
  if(!window.FB||!FB.stats){
    el.textContent='وضع محلي • السحابة غير مفعّلة';
    return;
  }
  FB.stats(Date.now()-864e5).then(function(st){
    var box=document.getElementById('admLivePulse');
    if(!box||!st)return;
    box.innerHTML='🟢 متصل بالسحابة • متواجد الآن: <b>'+(st.online||1)+'</b> • نشط اليوم: <b>'+(st.today||1)+'</b> • إجمالي الأبطال: <b>'+(st.total||0)+'</b>';
  }).catch(function(){});
}

function admQuickGiftModal(){
  if(!T_AUTH){tPinScr();return}
  if(!isCloudAdmin()){
    rmsg('⚠️ سجّل دخول Google أولاً لنشر كود هدية سحابي محمي بـ isAdmin()');
    return;
  }
  var old=document.getElementById('admGiftOv');
  if(old&&old.parentNode)old.parentNode.removeChild(old);
  var ov=document.createElement('div');
  ov.id='admGiftOv';
  ov.className='orb-ov';
  ov.setAttribute('onclick','if(event.target===this)this.remove()');
  ov.innerHTML='<div class="orb-sheet" style="padding-top:20px">'+
    '<div class="orb-sheet-top"><b>🎁 إرسال كود هدية للطلاب (سحابي)</b><button class="orb-close" onclick="document.getElementById(\'admGiftOv\').remove()">✕</button></div>'+
    '<div class="orb-body">'+
      '<div class="sm">كود الهدية (حروف إنجليزية وأرقام فقط):</div>'+
      '<input id="agCode" class="inp" maxlength="16" placeholder="مثال: ALEX2026" style="direction:ltr;text-transform:uppercase;font-size:17px">'+
      '<div class="sm">عنوان الهدية:</div>'+
      '<input id="agTitle" class="inp" maxlength="45" placeholder="مثال: هدية أبطال الإسكندرية 🌟" style="font-size:14px">'+
      '<div class="row" style="gap:8px">'+
        '<div class="sp"><div class="sm">عملات ذهبية:</div><input id="agCoins" type="number" class="inp" value="250" style="font-size:15px"></div>'+
        '<div class="sp"><div class="sm">نقاط ترتيب:</div><input id="agPts" type="number" class="inp" value="200" style="font-size:15px"></div>'+
      '</div>'+
      '<div class="sm">رسالة تشجيع من المستر:</div>'+
      '<input id="agMsg" class="inp" maxlength="120" placeholder="عاش يا بطل! كمل بنفس القوة" style="font-size:14px">'+
      '<button class="btn" style="background:linear-gradient(135deg,#2F6B4A,#1B432C);border-color:#FFD700;font-size:16px" onclick="admPublishGift()">☁️ نشر الكود للطلاب الآن</button>'+
    '</div>'+
  '</div>';
  document.body.appendChild(ov);
}

function admPublishGift(){
  if(!isCloudAdmin()){rmsg('⚠️ يلزم تسجيل دخول Google بالأدمن');return}
  var code=(($('#agCode')&&$('#agCode').value)||'').trim().toUpperCase().replace(/[^A-Z0-9]/g,'');
  var title=(($('#agTitle')&&$('#agTitle').value)||'هدية مستر عبدالرحمن 🎁').trim();
  var coins=Math.max(0,Math.min(10000,Math.round(Number(($('#agCoins')&&$('#agCoins').value)||0))));
  var pts=Math.max(0,Math.min(10000,Math.round(Number(($('#agPts')&&$('#agPts').value)||0))));
  var msg=(($('#agMsg')&&$('#agMsg').value)||'هدية خاصة من مستر عبدالرحمن حسنين!').trim();
  if(code.length<3){rmsg('اكتب كود من 3 حروف أو أكتر');return}
  PROMO_CODES[code]={t:title,c:coins,p:pts,h:3,pw:{fifty:1,time:1},m:msg};
  GIFT_HISTORY_NAMES[code]=title;
  var ov=document.getElementById('admGiftOv');
  if(ov&&ov.parentNode)ov.parentNode.removeChild(ov);
  sfxWin();
  rmsg('✅ تم تفعيل الكود «'+code+'» ('+coins+' عملة • +'+pts+' نقطة) للطلاب!');
}

tPanelScr=function(){
  if(!T_AUTH){tPinScr();return}
  app.classList.remove('fade-in');void app.offsetWidth;app.classList.add('fade-in');
  var grps=S.cgrps||[];
  ensureGrpCodes(grps);
  var totStudents=grps.reduce(function(acc,g){return acc+((g.students&&g.students.length)||0)},0);
  var sarahCnt=(SARAH_VIDS_CACHE&&SARAH_VIDS_CACHE.length)||(S.sarahVids&&S.sarahVids.length)||0;
  var ytCnt=Object.keys(S.ytLinks||{}).length;

  var grpCards=grps.map(function(g){
    var stgName=gName(g.grade||1,g.stage);
    var cnt=(g.students||[]).length;
    return '<div class="card" style="border-color:#2F5F5A">'+
      '<div class="row">'+
        '<div style="font-size:28px">🏫</div>'+
        '<div class="sp">'+
          '<div style="font-weight:900;font-size:16px;color:#7A3B3B">'+esc(g.name)+'</div>'+
          '<div class="sm">'+stgLbl(g.stage)+' • الصف '+stgName+' • <b>'+cnt+' طالب</b></div>'+
          '<div class="sm" style="margin-top:2px">🔑 كود طلاب المجموعة: <b style="direction:ltr;display:inline-block;background:#FFE8B5;padding:1px 8px;border-radius:6px;border:1px solid #C9973F;color:#7A3B3B">'+esc(g.code||'')+'</b> <button class="pwb" style="display:inline-block;min-height:22px;padding:1px 6px;font-size:11px;width:auto" onclick="copyGrpCode(\''+esc(g.code||'')+'\')">نسخ الكود</button></div>'+
        '</div>'+
      '</div>'+
      '<div class="row" style="margin-top:10px;gap:6px;flex-wrap:wrap">'+
        '<button class="btn" style="flex:2;font-size:14px;min-height:40px;padding:6px;background:linear-gradient(135deg,#2F6B4A,#1B432C);border-color:#FFD700" onclick="clsSetupArena(\''+g.id+'\')">⚡ ابدأ بطولة الحصة الآن</button>'+
        '<button class="btn t" style="flex:1;font-size:12px;min-height:40px;padding:6px" onclick="tEditGrpScr(\''+g.id+'\')">✏️ تعديل / الكود</button>'+
        '<button class="btn t" style="font-size:12px;min-height:40px;padding:6px;background:#8B2E2E" onclick="tResetGrpPts(\''+g.id+'\')">🔄 تصفير</button>'+
        '<button class="btn t" style="flex:1 1 100%;font-size:13px;min-height:38px;padding:6px;background:#2A5298" onclick="tClsHistScr(\''+g.id+'\')">📅 سجل الحصص بالتاريخ ('+((g.hist||[]).length)+')</button>'+
      '</div>'+
    '</div>';
  }).join('');

  app.innerHTML=
    '<div class="adm-hero">'+
      '<div class="adm-hero-top">'+
        misterImg('c',50)+
        '<div class="sp">'+
          '<b>لوحة إدارة مستر عبدالرحمن</b>'+
          '<small id="admLivePulse">جاري فحص حالة السحابة والطلاب...</small>'+
        '</div>'+
      '</div>'+
      '<div class="adm-kpis">'+
        '<div class="adm-kpi"><b>'+grps.length+'</b><span>مجموعات</span></div>'+
        '<div class="adm-kpi"><b>'+totStudents+'</b><span>طلاب السنتر</span></div>'+
        '<div class="adm-kpi"><b>'+sarahCnt+'</b><span>حلقات سارة</span></div>'+
        '<div class="adm-kpi"><b>'+ytCnt+'</b><span>فيديوهات شرح</span></div>'+
      '</div>'+
    '</div>'+

    adminAuthCardHtml()+

    '<div class="adm-sec-tt"><span>⚡ أدوات الإدارة السريعة</span></div>'+
    '<div class="adm-grid">'+
      '<button class="adm-tile" onclick="tEditGrpScr()"><span class="ic">➕</span><b>مجموعة سنتر جديدة</b><small>إضافة طلاب وكود دخول</small></button>'+
      '<button class="adm-tile" onclick="tSarahAdminScr()"><span class="ic">🎬</span><b>إدارة يوميات سارة</b><small>نشر وحلقات ومزامنة</small></button>'+
      '<button class="adm-tile" onclick="tYtScr()"><span class="ic">🎥</span><b>روابط شرح الوحدات</b><small>ربط يوتيوب بالمنهج</small></button>'+
      '<button class="adm-tile" onclick="admQuickGiftModal()"><span class="ic">🎁</span><b>إرسال كود هدية</b><small>عملات ونقاط للطلاب</small></button>'+
      '<button class="adm-tile" onclick="board(\'cls\')"><span class="ic">🏅</span><b>لوحة شرف السنتر</b><small>عرض الشهادات والنتائج</small></button>'+
      '<button class="adm-tile" onclick="T_AUTH=false;home()"><span class="ic">🔒</span><b>قفل وخروج</b><small>العودة للشاشة الرئيسية</small></button>'+
    '</div>'+

    '<div class="adm-sec-tt"><span>🏫 مجموعات السنتر وبطولات الحصة ('+grps.length+')</span></div>'+
    (grpCards||'<div class="card" style="text-align:center;font-weight:700;padding:18px">مفيش مجموعات لسه يا مستر! اضغط على «➕ مجموعة سنتر جديدة» فوق واكتب أسماء طلاب المجموعة مرة واحدة.</div>')+
    bnav('home');

  setTimeout(admFetchStats,120);
  if(typeof loadSarahVids==='function'){loadSarahVids(function(){})}
};

if(S.stage&&S.grade&&S.nick&&!RQ){try{home()}catch(e){}}


/* ==========================================================================
   v13.1 — قسم أسئلة الطلاب (askq) داخل لوحة الأدمن + الرد والحذف المباشر
   ========================================================================== */
var ADM_ASK_CACHE=[];
var ADM_ASK_FILTER='all';

function admAskStageGrLbl(s,g){
  var st=(s==='p'||s==='m'||s==='s')?s:'m';
  var gr=Number(g)||0;
  return stgLbl(st)+(gr>0?(' • '+gName(gr,st)):'');
}

function admAskScr(filter){
  if(!T_AUTH){tPinScr();return}
  if(filter)ADM_ASK_FILTER=filter;
  app.classList.remove('fade-in');void app.offsetWidth;app.classList.add('fade-in');

  var fBtn=function(k,lbl){
    var act=(ADM_ASK_FILTER===k);
    return '<button class="pwb" style="flex:1;font-size:12px;min-height:36px;'+(act?'background:#2F5F5A;color:#FFE9B8;border-color:#FFD700':'')+'" onclick="admAskScr(\''+k+'\')">'+lbl+'</button>';
  };

  app.innerHTML=
    '<div class="hd" style="background:linear-gradient(135deg,#1E3C72,#2F5F5A);border-color:#FFD700">'+
      '<h1>💬 أسئلة الطلاب والرد المباشر</h1>'+
      '<div>مراجعة أسئلة الطلاب من قاعدة البيانات والرد عليها فوراً</div>'+
    '</div>'+
    adminAuthCardHtml()+
    '<div class="row" style="gap:6px">'+
      fBtn('all','الكل')+
      fBtn('unans','⏳ بانتظار الرد')+
      fBtn('ans','✅ تم الرد')+
    '</div>'+
    '<div id="admAskBox"><div class="card" style="text-align:center;font-weight:800;padding:16px">⏳ جاري تحميل أسئلة الطلاب من السحابة...</div></div>'+
    '<button class="btn t" onclick="tPanelScr()">⬅️ رجوع للوحة الإدارة</button>'+
    '<button class="btn t" onclick="home()">🏠 الرئيسية</button>';

  loadAdmAskList();
}

function loadAdmAskList(){
  var box=document.getElementById('admAskBox');
  if(!box)return;
  if(!window.FB||!FB.askList){
    box.innerHTML='<div class="card" style="text-align:center;font-weight:800">⚠️ خدمة الأسئلة السحابية غير متاحة حالياً.</div>';
    return;
  }
  FB.askList().then(function(list){
    ADM_ASK_CACHE=Array.isArray(list)?list:[];
    renderAdmAskItems();
  }).catch(function(err){
    var isPerm=(err&&err.code==='permission-denied');
    box.innerHTML='<div class="card" style="text-align:center;font-weight:800;line-height:1.8">'+(isPerm?'🔒 يلزم تسجيل دخول Google بحساب الأدمن (mbtsman@gmail.com) لعرض قائمة الأسئلة (isAdmin).':'⚠️ تعذر تحميل الأسئلة الآن، جرّب التحديث بعد قليل.')+'</div>';
  });
}

function renderAdmAskItems(){
  var box=document.getElementById('admAskBox');
  if(!box)return;
  var items=ADM_ASK_CACHE.slice();
  if(ADM_ASK_FILTER==='unans')items=items.filter(function(x){return !x.a});
  else if(ADM_ASK_FILTER==='ans')items=items.filter(function(x){return !!x.a});

  if(!items.length){
    box.innerHTML='<div class="card" style="text-align:center;font-weight:800;padding:16px">لا توجد أسئلة مطابقة لهذا الفلتر حالياً ✨</div>';
    return;
  }

  box.innerHTML='<div style="display:flex;flex-direction:column;gap:8px">'+
    items.map(function(x,idx){
      var hasAns=!!x.a;
      var taId='admAnsTa_'+idx;
      return '<div class="adm-q-card'+(hasAns?'':' unans')+'">'+
        '<div class="adm-q-meta">'+
          '<span>👤 <b>'+esc(x.n||'بطل')+'</b> • '+esc(admAskStageGrLbl(x.s,x.g))+'</span>'+
          '<span class="adm-q-badge '+(hasAns?'done':'wait')+'">'+(hasAns?'✅ تم الرد':'⏳ بانتظار الرد')+'</span>'+
        '</div>'+
        '<div class="adm-q-txt">'+esc(x.q||'')+'</div>'+
        (hasAns?'<div class="adm-q-ans"><b>ردك:</b> '+esc(x.a)+'</div>':'')+
        '<textarea id="'+taId+'" class="inp" rows="2" maxlength="600" placeholder="اكتب رد مستر عبدالرحمن هنا..." style="font-size:13.5px;text-align:right;min-height:56px">'+esc(x.a||'')+'</textarea>'+
        '<div class="row" style="gap:6px">'+
          '<button class="btn" style="flex:2;font-size:13.5px;min-height:38px;padding:6px;background:linear-gradient(135deg,#2F6B4A,#1B432C);border-color:#FFD700" onclick="admSendAskReply(\''+esc(x.id)+'\',\''+taId+'\')">📤 حفظ وإرسال الرد</button>'+
          '<button class="btn t" style="flex:1;font-size:12.5px;min-height:38px;padding:6px;background:#8B2E2E" onclick="admDelAskItem(\''+esc(x.id)+'\')">🗑️ حذف</button>'+
        '</div>'+
      '</div>';
    }).join('')+
  '</div>';
}

function admSendAskReply(qid,taId){
  if(!isCloudAdmin()){
    rmsg('⚠️ سجّل دخول Google بحساب الأدمن أولاً للرد على الأسئلة');
    return;
  }
  var ta=document.getElementById(taId);
  var ans=(ta?ta.value:'').trim();
  if(!ans){rmsg('اكتب نص الرد الأول يا مستر!');return}
  if(!window.FB||!FB.askReply){rmsg('الخدمة غير متاحة');return}
  rmsg('📤 جاري إرسال الرد...');
  FB.askReply(qid,ans).then(function(){
    sfxWin();
    rmsg('✅ تم إرسال ردك للطالب بنجاح!');
    ADM_ASK_CACHE.forEach(function(item){if(item.id===qid)item.a=ans});
    renderAdmAskItems();
  }).catch(function(err){
    var isPerm=(err&&err.code==='permission-denied');
    rmsg(isPerm?'🔒 صلاحية الرد تتطلب تسجيل دخول Google بالأدمن':'⚠️ تعذر إرسال الرد، تأكد من الاتصال');
  });
}

function admDelAskItem(qid){
  if(!isCloudAdmin()){
    rmsg('⚠️ سجّل دخول Google بحساب الأدمن أولاً للحذف');
    return;
  }
  if(!confirm('هل تريد حذف هذا السؤال نهائياً؟'))return;
  if(!window.FB||!FB.askDel)return;
  FB.askDel(qid).then(function(){
    rmsg('🗑️ تم حذف السؤال');
    ADM_ASK_CACHE=ADM_ASK_CACHE.filter(function(item){return item.id!==qid});
    renderAdmAskItems();
  }).catch(function(){rmsg('⚠️ تعذر حذف السؤال')});
}

/* إضافة بطاقة «أسئلة الطلاب» ضمن أدوات الإدارة السريعة في لوحة الأدمن */
var _tPanel131=tPanelScr;
tPanelScr=function(){
  _tPanel131();
  var grid=app.querySelector('.adm-grid');
  if(grid && !document.getElementById('admAskTile')){
    grid.insertAdjacentHTML('beforeend',
      '<button id="admAskTile" class="adm-tile" onclick="admAskScr()"><span class="ic">💬</span><b>أسئلة الطلاب</b><small>عرض والرد المباشر</small></button>'
    );
  }
};

if(S.stage&&S.grade&&S.nick&&!RQ){try{home()}catch(e){}}


/* ==========================================================================
   v13.2 — نافذة إدارة وحذف أكواد الهدايا السحابية في Firestore (gifts)
           إضافة وتعديل وحذف أكواد الهدايا السحابية مباشرة للأدمن
   ========================================================================== */
var ADM_GIFTS_CACHE=[];

function admGiftsScr(){
  if(!T_AUTH){tPinScr();return}
  app.classList.remove('fade-in');void app.offsetWidth;app.classList.add('fade-in');

  app.innerHTML=
    '<div class="hd" style="background:linear-gradient(135deg,#7A3B3B,#C9973F);border-color:#FFD700">'+
      '<h1>🎁 إدارة أكواد الهدايا السحابية</h1>'+
      '<div>إضافة وتعديل وحذف أكواد الهدايا في Firestore مباشرة ☁️</div>'+
    '</div>'+
    adminAuthCardHtml()+
    '<div class="card" style="display:flex;flex-direction:column;gap:8px">'+
      '<div class="tag" style="background:#7A3B3B">➕ إنشاء أو تحديث كود هدية سحابي</div>'+
      '<div class="sm">كود الهدية (حروف إنجليزية وأرقام فقط):</div>'+
      '<input id="gfCodeInp" class="inp" maxlength="18" placeholder="مثال: ALEX2026" style="direction:ltr;text-transform:uppercase;font-size:17px">'+
      '<div class="sm">عنوان الهدية للطالب:</div>'+
      '<input id="gfTitleInp" class="inp" maxlength="50" placeholder="مثال: هدية أبطال الإسكندرية 🌟" style="font-size:14px">'+
      '<div class="row" style="gap:8px">'+
        '<div class="sp"><div class="sm">عملات ذهبية:</div><input id="gfCoinsInp" type="number" class="inp" value="250" min="0" max="50000" style="font-size:15px"></div>'+
        '<div class="sp"><div class="sm">نقاط ترتيب:</div><input id="gfPtsInp" type="number" class="inp" value="200" min="0" max="50000" style="font-size:15px"></div>'+
      '</div>'+
      '<div class="sm">رسالة مستر عبدالرحمن للطالب:</div>'+
      '<input id="gfMsgInp" class="inp" maxlength="140" placeholder="عاش يا بطل! استمر في التحدي" style="font-size:14px">'+
      '<button class="btn" style="background:linear-gradient(135deg,#2F6B4A,#1B432C);border-color:#FFD700;font-size:16px" onclick="admSaveCloudGift()">☁️ حفظ ونشر الكود في Firestore</button>'+
    '</div>'+
    '<div class="adm-sec-tt"><span>📋 الأكواد السحابية الحالية في Firestore</span><button class="pwb" style="flex:none;width:auto;min-height:30px;padding:2px 10px;font-size:12px" onclick="loadAdmGiftsList()">🔄 تحديث</button></div>'+
    '<div id="admGiftsListBox"><div class="card" style="text-align:center;font-weight:800;padding:14px">⏳ جاري تحميل الأكواد السحابية...</div></div>'+
    '<button class="btn t" onclick="tPanelScr()">⬅️ رجوع للوحة الإدارة</button>'+
    '<button class="btn t" onclick="home()">🏠 الرئيسية</button>';

  loadAdmGiftsList();
}

function loadAdmGiftsList(){
  var box=document.getElementById('admGiftsListBox');
  if(!box)return;
  if(!window.FB||!FB.giftList){
    box.innerHTML='<div class="card" style="text-align:center;font-weight:800">⚠️ خدمة الهدايا السحابية غير متاحة حالياً.</div>';
    return;
  }
  FB.giftList().then(function(list){
    ADM_GIFTS_CACHE=Array.isArray(list)?list:[];
    renderAdmGiftsItems();
  }).catch(function(err){
    var isPerm=(err&&err.code==='permission-denied');
    box.innerHTML='<div class="card" style="text-align:center;font-weight:800;line-height:1.8">'+(isPerm?'🔒 سجّل دخول Google بحساب الأدمن (mbtsman@gmail.com) لعرض وإدارة أكواد الهدايا (isAdmin).':'⚠️ تعذر تحميل الأكواد الآن، جرّب التحديث بعد قليل.')+'</div>';
  });
}

function renderAdmGiftsItems(){
  var box=document.getElementById('admGiftsListBox');
  if(!box)return;
  if(!ADM_GIFTS_CACHE.length){
    box.innerHTML='<div class="card" style="text-align:center;font-weight:800;padding:14px">لا توجد أكواد هدايا مضافة في Firestore حالياً.</div>';
    return;
  }
  box.innerHTML='<div style="display:flex;flex-direction:column;gap:8px">'+
    ADM_GIFTS_CACHE.map(function(g){
      var cCode=esc(g.code||'');
      var cTitle=esc(g.t||'هدية سحابية');
      var cCoins=Number(g.c)||0;
      var cPts=Number(g.p)||0;
      var isAct=(g.active!==false);
      return '<div class="adm-g-row">'+
        '<span class="adm-g-code">'+cCode+'</span>'+
        '<div class="sp" style="min-width:0">'+
          '<div style="font-weight:900;font-size:14px">'+cTitle+' <span class="sm">'+(isAct?'• نشط ✅':'• متوقف ⏸️')+'</span></div>'+
          '<div class="sm">🪙 +'+cCoins+' عملة • 🏆 +'+cPts+' نقطة</div>'+
        '</div>'+
        '<button class="pwb" style="flex:none;width:auto;min-height:34px;padding:4px 9px;font-size:12px" onclick="admFillGiftForm(\''+cCode+'\')">✏️</button>'+
        '<button class="btn t" style="flex:none;width:auto;min-height:34px;padding:4px 10px;font-size:12px;background:#8B2E2E" onclick="admDeleteCloudGift(\''+cCode+'\')">🗑️ حذف</button>'+
      '</div>';
    }).join('')+
  '</div>';
}

function admFillGiftForm(code){
  var found=ADM_GIFTS_CACHE.filter(function(x){return x.code===code})[0];
  if(!found)return;
  if(document.getElementById('gfCodeInp'))document.getElementById('gfCodeInp').value=found.code||'';
  if(document.getElementById('gfTitleInp'))document.getElementById('gfTitleInp').value=found.t||'';
  if(document.getElementById('gfCoinsInp'))document.getElementById('gfCoinsInp').value=Number(found.c)||0;
  if(document.getElementById('gfPtsInp'))document.getElementById('gfPtsInp').value=Number(found.p)||0;
  if(document.getElementById('gfMsgInp'))document.getElementById('gfMsgInp').value=found.m||'';
  rmsg('تم تحميل بيانات الكود «'+code+'» للتعديل');
}

function admSaveCloudGift(){
  if(!isCloudAdmin()){
    rmsg('⚠️ سجّل دخول Google بحساب الأدمن أولاً لحفظ الكود في Firestore');
    return;
  }
  var code=((document.getElementById('gfCodeInp')&&document.getElementById('gfCodeInp').value)||'').trim().toUpperCase().replace(/[^A-Z0-9]/g,'');
  var title=((document.getElementById('gfTitleInp')&&document.getElementById('gfTitleInp').value)||'هدية مستر عبدالرحمن 🎁').trim();
  var coins=Math.max(0,Math.min(50000,Math.round(Number((document.getElementById('gfCoinsInp')&&document.getElementById('gfCoinsInp').value)||0))));
  var pts=Math.max(0,Math.min(50000,Math.round(Number((document.getElementById('gfPtsInp')&&document.getElementById('gfPtsInp').value)||0))));
  var msg=((document.getElementById('gfMsgInp')&&document.getElementById('gfMsgInp').value)||'هدية خاصة من مستر عبدالرحمن حسنين!').trim();
  if(code.length<3){rmsg('اكتب كود هدية من 3 حروف أو أكتر');return}
  if(!window.FB||!FB.giftSet){rmsg('خدمة الهدايا السحابية غير متاحة');return}

  var payload={t:title,c:coins,p:pts,h:3,pw:{fifty:1,time:1},m:msg,active:true};
  rmsg('☁️ جاري حفظ الكود في Firestore...');
  FB.giftSet(code,payload).then(function(){
    PROMO_CODES[code]=payload;
    GIFT_HISTORY_NAMES[code]=title;
    sfxWin();
    rmsg('✅ تم حفظ ونشر الكود «'+code+'» في Firestore!');
    loadAdmGiftsList();
  }).catch(function(err){
    var isPerm=(err&&err.code==='permission-denied');
    rmsg(isPerm?'🔒 يلزم تسجيل دخول Google بحساب الأدمن (isAdmin)':'⚠️ تعذر حفظ الكود في Firestore');
  });
}

function admDeleteCloudGift(code){
  if(!isCloudAdmin()){
    rmsg('⚠️ سجّل دخول Google بحساب الأدمن أولاً لحذف الكود');
    return;
  }
  if(!confirm('هل تريد حذف كود الهدية «'+code+'» نهائياً من Firestore؟'))return;
  if(!window.FB||!FB.giftDel)return;
  FB.giftDel(code).then(function(){
    delete PROMO_CODES[code];
    delete GIFT_HISTORY_NAMES[code];
    rmsg('🗑️ تم حذف الكود «'+code+'» من Firestore');
    ADM_GIFTS_CACHE=ADM_GIFTS_CACHE.filter(function(x){return x.code!==code});
    renderAdmGiftsItems();
  }).catch(function(){rmsg('⚠️ تعذر حذف الكود من Firestore')});
}

/* تحديث زر «إرسال كود هدية» في لوحة الأدمن لفتح نافذة الإدارة الكاملة في Firestore */
var _admQuickGiftModal132=admQuickGiftModal;
admQuickGiftModal=function(){
  if(!T_AUTH){tPinScr();return}
  admGiftsScr();
};

if(S.stage&&S.grade&&S.nick&&!RQ){try{home()}catch(e){}}


/* ==========================================================================
   v13.3 — تصدير نتائج مجموعات السنتر كملف نصي (.txt) ومشاركتها بسرعة
           لمستر عبدالرحمن حسنين (Grammora & EngliFocus)
   ========================================================================== */

function buildGrpExportText(g){
  if(!g)return '';
  var stgName=gName(g.grade||1,g.stage);
  var stList=(g.students||[]).slice().sort(function(a,b){return (b.pts||0)-(a.pts||0)});
  var lines=[
    '========================================',
    'نتائج بطولة حصة السنتر — مستر عبدالرحمن حسنين',
    'Grammora & EngliFocus',
    '========================================',
    'المجموعة : '+(g.name||'مجموعة السنتر'),
    'الصف     : '+stgLbl(g.stage)+' - '+stgName,
    'كود الدخول: '+(g.code||'-'),
    'آخر تحديث: '+(g.lastDate||dTxt(cDay())),
    'عدد الطلاب: '+stList.length,
    '----------------------------------------',
    'الترتيب العام للطلاب:'
  ];
  if(!stList.length){
    lines.push('لا يوجد طلاب مسجلون في هذه المجموعة بعد.');
  }else{
    stList.forEach(function(st,i){
      var rk=i+1;
      var medal=rk===1?'🥇':(rk===2?'🥈':(rk===3?'🥉':rk+'.'));
      var pts=Number(st.pts)||0;
      var ok=Number(st.ok)||0;
      var ans=Number(st.ans)||0;
      var todayP=Number(st.lastPts)||0;
      lines.push(medal+' '+(st.name||'طالب')+' — '+pts+' نقطة (صح: '+ok+(ans>0?('/'+ans):'')+(todayP>0?(' | اليوم: +'+todayP):'')+')');
    });
  }
  lines.push('========================================');
  return lines.join('\n');
}

function admExportGrpTxt(gid){
  if(!T_AUTH){tPinScr();return}
  var g=(S.cgrps||[]).filter(function(x){return x.id===gid})[0];
  if(!g){rmsg('المجموعة غير موجودة');return}
  var txt=buildGrpExportText(g);
  var safeName=String(g.name||'center-group').replace(/[^a-zA-Z0-9\u0600-\u06FF_-]+/g,'-').slice(0,40)||'center-group';
  try{
    var blob=new Blob([txt],{type:'text/plain;charset=utf-8'});
    var url=URL.createObjectURL(blob);
    var a=document.createElement('a');
    a.href=url;
    a.download='نتائج-'+safeName+'.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function(){URL.revokeObjectURL(url)},1500);
    ding();
    rmsg('📄 تم تصدير ملف نتائج «'+g.name+'» بنجاح!');
  }catch(e){
    admCopyGrpSummary(gid);
  }
}

function admCopyGrpSummary(gid){
  var g=(S.cgrps||[]).filter(function(x){return x.id===gid})[0];
  if(!g)return;
  var txt=buildGrpExportText(g);
  if(navigator.clipboard&&navigator.clipboard.writeText){
    navigator.clipboard.writeText(txt).then(function(){
      ding();
      rmsg('📋 تم نسخ ملخص نتائج «'+g.name+'»!');
    }).catch(function(){rmsg('تعذر النسخ التلقائي')});
  }else{
    rmsg('تعذر النسخ التلقائي');
  }
}

function admQuickShareGrp(gid){
  var g=(S.cgrps||[]).filter(function(x){return x.id===gid})[0];
  if(!g)return;
  var stList=(g.students||[]).slice().sort(function(a,b){return (b.pts||0)-(a.pts||0)});
  var topLines=stList.slice(0,15).map(function(st,i){
    var m=i===0?'🥇':(i===1?'🥈':(i===2?'🥉':(i+1)+'-'));
    return m+' *'+esc(st.name)+'* — '+(st.pts||0)+' نقطة ✅'+(st.lastPts?' (+'+st.lastPts+' اليوم)':'');
  }).join('\n');
  var waTxt='🏆 *نتائج بطولة السنتر — مستر عبدالرحمن حسنين* 🏫\n'+
    '📌 المجموعة: *'+(g.name||'')+'* ('+gName(g.grade||1,g.stage)+')\n'+
    '🔑 كود المجموعة: `'+(g.code||'')+'`\n'+
    '📅 التاريخ: '+(g.lastDate||dTxt(cDay()))+'\n\n'+
    (topLines||'لا توجد نتائج مسجلة بعد.')+'\n\n'+
    '🌟 منصة تحدّي الأصحاب: '+location.href.split('?')[0];

  if(navigator.share){
    navigator.share({
      title:'نتائج مجموعة '+(g.name||'السنتر'),
      text:waTxt
    }).catch(function(){
      window.open('https://wa.me/?text='+encodeURIComponent(waTxt),'_blank');
    });
  }else{
    window.open('https://wa.me/?text='+encodeURIComponent(waTxt),'_blank');
  }
}

/* إضافة أزرار التصدير النصي والمشاركة السريعة على كل بطاقة مجموعة في لوحة الأدمن */
var _tPanel133=tPanelScr;
tPanelScr=function(){
  _tPanel133();
  try{
    if(!T_AUTH)return;
    var grps=S.cgrps||[];
    var cards=app.querySelectorAll('.card');
    var grpIdx=0;
    for(var i=0;i<cards.length && grpIdx<grps.length;i++){
      var c=cards[i];
      var btns=c.querySelectorAll('button');
      var hasArena=false;
      for(var b=0;b<btns.length;b++){
        if((btns[b].textContent||'').indexOf('ابدأ بطولة الحصة الآن')>=0){hasArena=true;break}
      }
      if(hasArena){
        var g=grps[grpIdx++];
        if(g && !c.querySelector('.adm-exp-bar')){
          var bar=document.createElement('div');
          bar.className='row adm-exp-bar';
          bar.style.marginTop='6px';
          bar.style.gap='6px';
          bar.innerHTML=
            '<button class="pwb" style="flex:1;font-size:12px;min-height:34px;padding:4px 6px;background:#FFF8E7;border-color:#C9973F;color:#4A2F22" onclick="admExportGrpTxt(\''+g.id+'\')">📄 تصدير TXT</button>'+
            '<button class="pwb" style="flex:1;font-size:12px;min-height:34px;padding:4px 6px;background:#E6F4F1;border-color:#2F6B4A;color:#1B3B38" onclick="admCopyGrpSummary(\''+g.id+'\')">📋 نسخ التقرير</button>'+
            '<button class="pwb" style="flex:1;font-size:12px;min-height:34px;padding:4px 6px;background:#1E7E48;border-color:#FFD700;color:#FFF" onclick="admQuickShareGrp(\''+g.id+'\')">📲 مشاركة سريعة</button>';
          c.appendChild(bar);
        }
      }
    }
  }catch(e){}
};

if(S.stage&&S.grade&&S.nick&&!RQ){try{home()}catch(e){}}


/* ==========================================================================
   v13.4 — ملخص إحصائيات الحصص والطلاب داخل لوحة الأدمن
           حساب إجمالي الحصص المسجلة، نسبة دقة إجابات الطلاب،
           نقاط اليوم/الإجمالي، وأعلى طالب تفاعلاً في السنتر
   ========================================================================== */

function computeAdminStatsSummary(){
  var grps=S.cgrps||[];
  var totGroups=grps.length;
  var totStudents=0;
  var totSessions=0;
  var totOk=0;
  var totAns=0;
  var totPts=0;
  var topStudent=null;

  grps.forEach(function(g){
    if(!g)return;
    totSessions+=((g.hist&&g.hist.length)||0);
    (g.students||[]).forEach(function(st){
      if(!st)return;
      totStudents++;
      var sOk=Number(st.ok)||0;
      var sAns=Number(st.ans)||0;
      var sPts=Number(st.pts)||0;
      totOk+=sOk;
      totAns+=sAns;
      totPts+=sPts;
      if(!topStudent || sPts>(topStudent.pts||0)){
        topStudent={name:st.name||'طالب',pts:sPts,ok:sOk,grp:g.name||''};
      }
    });
  });

  var accPct=totAns>0?Math.round((totOk/totAns)*100):0;
  return {
    totGroups:totGroups,
    totStudents:totStudents,
    totSessions:totSessions,
    totOk:totOk,
    totAns:totAns,
    totPts:totPts,
    accPct:accPct,
    topStudent:topStudent
  };
}

function admStatsSummaryHtml(){
  var m=computeAdminStatsSummary();
  var topHtml='';
  if(m.topStudent && m.topStudent.pts>0){
    topHtml='<div class="adm-top-st">'+
      '<span style="font-size:20px;line-height:1">👑</span>'+
      '<div class="sp">أعلى طالب في السنتر: <b>'+esc(m.topStudent.name)+'</b> ('+m.topStudent.pts+' نقطة • '+m.topStudent.ok+' صح ✅)</div>'+
      '<span class="sm">'+esc(m.topStudent.grp)+'</span>'+
    '</div>';
  }
  return '<div id="admStatsSummary" class="adm-stats-card">'+
    '<div class="adm-sec-tt"><span>📊 ملخص إحصائيات الحصص والطلاب</span><span class="sm">إجمالي '+m.totPts+' نقطة</span></div>'+
    '<div class="adm-st-grid">'+
      '<div class="adm-st-box"><b>'+m.totSessions+'</b><span>حصص مسجلة</span></div>'+
      '<div class="adm-st-box"><b>'+m.totStudents+'</b><span>إجمالي الطلاب</span></div>'+
      '<div class="adm-st-box"><b>'+m.accPct+'%</b><span>دقة الإجابات ('+m.totOk+'/'+(m.totAns||0)+')</span></div>'+
      '<div class="adm-st-box"><b>'+m.totGroups+'</b><span>مجموعات نشطة</span></div>'+
    '</div>'+
    topHtml+
  '</div>';
}

/* إدراج ملخص إحصائيات الحصص والطلاب داخل لوحة الأدمن بعد بطاقة التوثيق */
var _tPanel134=tPanelScr;
tPanelScr=function(){
  _tPanel134();
  try{
    if(!T_AUTH)return;
    if(!document.getElementById('admStatsSummary')){
      var authCard=document.getElementById('adminAuthCard');
      if(authCard){
        authCard.insertAdjacentHTML('afterend',admStatsSummaryHtml());
      }else{
        var hero=app.querySelector('.adm-hero');
        if(hero)hero.insertAdjacentHTML('afterend',admStatsSummaryHtml());
      }
    }
  }catch(e){}
};

if(S.stage&&S.grade&&S.nick&&!RQ){try{home()}catch(e){}}


/* ==========================================================================
   v13.5 — أداة تعديل رسالة التنبيه السريعة للطلاب داخل لوحة الأدمن
           حفظ محلي وسحابي (cfg/alert) + مزامنة تلقائية للطلاب عند فتح المنصة
   ========================================================================== */
var ADM_CLOUD_ALERT='';
var ALERT_PULLED=false;

function pullCloudAlert(force){
  if(ALERT_PULLED&&!force)return;
  if(!window.FB||!FB.alertGet)return;
  ALERT_PULLED=true;
  FB.alertGet().then(function(d){
    var m=(d&&typeof d.msg==='string')?d.msg.trim().slice(0,240):'';
    ADM_CLOUD_ALERT=m;
    if(m && S.lastAlertMsg!==m){
      S.lastAlertMsg=m;
      S.cm=m;
      save();
      var inp=document.getElementById('admAlertInp');
      var prev=document.getElementById('admAlertPrevTx');
      if(inp && document.activeElement!==inp)inp.value=m;
      if(prev)prev.textContent=m;
      if(document.getElementById('hPanel')||document.getElementById('homeLbBox')){try{home()}catch(e){}}
    }else if(!m && S.lastAlertMsg){
      S.lastAlertMsg='';
      if(S.cm){S.cm=null}
      save();
      var prev2=document.getElementById('admAlertPrevTx');
      if(prev2)prev2.textContent='لا توجد رسالة تنبيه سريعة مفعّلة حالياً.';
    }
  }).catch(function(){});
}

function admAlertCardHtml(){
  var cur=(S.cm||ADM_CLOUD_ALERT||'');
  return '<div id="admAlertCard" class="adm-al-box">'+
    '<div class="adm-sec-tt"><span>📢 رسالة التنبيه السريعة للطلاب</span><span class="sm">يظهر أعلى الرئيسية</span></div>'+
    '<div class="adm-al-prev"><span id="admAlertPrevTx">'+(cur?esc(cur):'لا توجد رسالة تنبيه سريعة مفعّلة حالياً.')+'</span></div>'+
    '<input id="admAlertInp" class="inp" maxlength="240" placeholder="اكتب تنبيهاً سريعاً للطلاب (مثال: مراجعة الوحدة الأولى غداً الساعة 5)" value="'+esc(cur)+'" style="font-size:14px;text-align:right">'+
    '<div class="row" style="gap:6px">'+
      '<button class="btn" style="flex:2;font-size:13.5px;min-height:38px;padding:6px;background:linear-gradient(135deg,#2F6B4A,#1B432C);border-color:#FFD700" onclick="admSaveQuickAlert()">💾 حفظ ونشر التنبيه</button>'+
      '<button class="btn t" style="flex:1;font-size:12.5px;min-height:38px;padding:6px;background:#8B2E2E" onclick="admClearQuickAlert()">🗑️ مسح</button>'+
    '</div>'+
  '</div>';
}

function admSaveQuickAlert(){
  if(!T_AUTH){tPinScr();return}
  var inp=document.getElementById('admAlertInp');
  var msg=(inp?inp.value:'').trim().slice(0,240);
  if(!msg){rmsg('اكتب نص رسالة التنبيه أولاً يا مستر!');return}
  S.cm=msg;
  S.lastAlertMsg=msg;
  ADM_CLOUD_ALERT=msg;
  save();
  var prev=document.getElementById('admAlertPrevTx');
  if(prev)prev.textContent=msg;
  ding();
  if(window.FB&&FB.alertSet&&isCloudAdmin()){
    FB.alertSet(msg).then(function(){
      rmsg('☁️ تم حفظ ونشر رسالة التنبيه للطلاب على السحابة!');
    }).catch(function(){
      rmsg('✅ تم حفظ التنبيه محلياً (تأكد من صلاحيات cfg في Firebase)');
    });
  }else if(window.FB&&FB.alertSet&&!isCloudAdmin()){
    rmsg('✅ تم حفظ التنبيه محلياً (سجّل دخول Google لنشره على السحابة)');
  }else{
    rmsg('✅ تم حفظ رسالة التنبيه السريعة!');
  }
}

function admClearQuickAlert(){
  if(!T_AUTH){tPinScr();return}
  S.cm=null;
  S.lastAlertMsg='';
  ADM_CLOUD_ALERT='';
  save();
  var inp=document.getElementById('admAlertInp');
  var prev=document.getElementById('admAlertPrevTx');
  if(inp)inp.value='';
  if(prev)prev.textContent='لا توجد رسالة تنبيه سريعة مفعّلة حالياً.';
  if(window.FB&&FB.alertSet&&isCloudAdmin()){
    FB.alertSet('').then(function(){rmsg('🗑️ تم مسح رسالة التنبيه من السحابة')}).catch(function(){});
  }else{
    rmsg('🗑️ تم مسح رسالة التنبيه السريعة');
  }
}

/* إدراج بطاقة تعديل رسالة التنبيه السريعة داخل لوحة الأدمن */
var _tPanel135=tPanelScr;
tPanelScr=function(){
  _tPanel135();
  try{
    if(!T_AUTH)return;
    if(!document.getElementById('admAlertCard')){
      var statsCard=document.getElementById('admStatsSummary');
      if(statsCard){
        statsCard.insertAdjacentHTML('afterend',admAlertCardHtml());
      }else{
        var authCard=document.getElementById('adminAuthCard');
        if(authCard)authCard.insertAdjacentHTML('afterend',admAlertCardHtml());
      }
    }
    pullCloudAlert(true);
  }catch(e){}
};

var _onFB135=window.onFB;
window.onFB=function(){
  if(_onFB135)_onFB135();
  setTimeout(function(){try{pullCloudAlert(false)}catch(e){}},2000);
};

if(S.stage&&S.grade&&S.nick&&!RQ){try{home()}catch(e){}}


/* ==========================================================================
   v13.6 — تضمين سجل الحصص السابقة (hist) بالكامل داخل ملف التصدير النصي (.txt)
           + دعم ترميز UTF-8 BOM للفتح السليم على جميع الأجهزة
           + زر تصدير مباشر داخل شاشة «سجل حصص المجموعة»
   ========================================================================== */

var _buildGrpExportText136=buildGrpExportText;
buildGrpExportText=function(g,includeHist){
  if(!g)return '';
  var base=_buildGrpExportText136(g);
  if(includeHist===false)return base;
  var H=Array.isArray(g.hist)?g.hist:[];
  var lines=[base];
  lines.push('');
  lines.push('📅 سجل الحصص السابقة بالتاريخ ('+H.length+' حصة):');
  lines.push('----------------------------------------');
  if(!H.length){
    lines.push('لا توجد حصص مسجلة في السجل حتى الآن.');
  }else{
    H.forEach(function(s,idx){
      var rows=(s&&Array.isArray(s.rows)?s.rows:[]).slice().sort(function(a,b){return (b.p||0)-(a.p||0)});
      var sesTot=(s&&Number(s.tot))||rows.reduce(function(acc,r){return acc+(Number(r.p)||0)},0);
      lines.push((idx+1)+') حصة: '+(s&&s.date?s.date:'غير مؤرخة')+' — '+rows.length+' طالب — إجمالي '+sesTot+' نقطة');
      rows.forEach(function(r,j){
        var rk=j+1;
        var med=rk===1?'🥇':(rk===2?'🥈':(rk===3?'🥉':rk+'.'));
        var rPts=Number(r.p)||0;
        var rOk=Number(r.ok)||0;
        var rAns=Number(r.a)||0;
        lines.push('   '+med+' '+(r.n||'طالب')+' : +'+rPts+' نقطة'+(rOk||rAns?(' (صح: '+rOk+(rAns>0?('/'+rAns):'')+')'):''));
      });
      lines.push('----------------------------------------');
    });
  }
  return lines.join('\n');
};

/* تحديث التصدير النصي لإضافة BOM لضمان ظهور العربية بشكل سليم في Windows Notepad */
admExportGrpTxt=function(gid){
  if(!T_AUTH){tPinScr();return}
  var g=(S.cgrps||[]).filter(function(x){return x.id===gid})[0];
  if(!g){rmsg('المجموعة غير موجودة');return}
  var txt=buildGrpExportText(g,true);
  var safeName=String(g.name||'center-group').replace(/[^a-zA-Z0-9\u0600-\u06FF_-]+/g,'-').slice(0,40)||'center-group';
  try{
    var blob=new Blob(['\uFEFF'+txt],{type:'text/plain;charset=utf-8'});
    var url=URL.createObjectURL(blob);
    var a=document.createElement('a');
    a.href=url;
    a.download='نتائج-وسجل-'+safeName+'.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function(){URL.revokeObjectURL(url)},1500);
    ding();
    var hCnt=(g.hist&&g.hist.length)||0;
    rmsg('📄 تم تصدير نتائج «'+g.name+'» شاملة '+hCnt+' حصة سابقة!');
  }catch(e){
    admCopyGrpSummary(gid);
  }
};

/* إضافة زر تصدير السجل الكامل داخل شاشة سجل حصص المجموعة */
var _tClsHistScr136=tClsHistScr;
tClsHistScr=function(gid){
  _tClsHistScr136(gid);
  try{
    if(!T_AUTH)return;
    var hd=app.querySelector('.hd');
    if(hd && !document.getElementById('tHistExpBar')){
      hd.insertAdjacentHTML('afterend',
        '<div id="tHistExpBar" class="row" style="gap:6px">'+
          '<button class="btn" style="flex:2;font-size:14px;min-height:40px;padding:6px;background:linear-gradient(135deg,#2F6B4A,#1B432C);border-color:#FFD700" onclick="admExportGrpTxt(\''+gid+'\')">📄 تصدير الترتيب + كل الحصص (TXT)</button>'+
          '<button class="btn t" style="flex:1;font-size:13px;min-height:40px;padding:6px" onclick="admCopyGrpSummary(\''+gid+'\')">📋 نسخ الكل</button>'+
        '</div>'
      );
    }
  }catch(e){}
};

if(S.stage&&S.grade&&S.nick&&!RQ){try{home()}catch(e){}}


/* ==========================================================================
   v13.7 — تحدي المستر السريع (سؤال البونص السحابي في cfg/bonus)
           + عداد تنبيهات موحّد للأسئلة غير المُجاب عليها داخل لوحة الأدمن
   ========================================================================== */
var BONUS_Q_CACHE=null;
var BONUS_PULLED=false;
var ADM_UNANS_ASK=0;

function getActiveBonusQ(){
  var b=BONUS_Q_CACHE||S.bonusCache||null;
  if(!b||!b.active||!b.id||!b.q||!Array.isArray(b.o)||b.o.length<2)return null;
  return b;
}

function isBonusDone(bid){
  return !!(S.bonusDone&&bid&&S.bonusDone[bid]);
}

function pullCloudBonus(force,cb){
  if(BONUS_PULLED&&!force){if(cb)cb(getActiveBonusQ());return}
  if(!window.FB||!FB.bonusGet){if(cb)cb(getActiveBonusQ());return}
  BONUS_PULLED=true;
  FB.bonusGet().then(function(d){
    if(d&&d.active&&d.q&&Array.isArray(d.o)&&d.o.length>=2){
      BONUS_Q_CACHE=d;
      S.bonusCache=d;
      save();
      injectBonusHomeBanner();
    }else{
      BONUS_Q_CACHE=null;
      S.bonusCache=null;
      save();
      var old=document.getElementById('bonusQBanner');
      if(old&&old.parentNode)old.parentNode.removeChild(old);
    }
    updBonusAdminTile();
    if(cb)cb(getActiveBonusQ());
  }).catch(function(){if(cb)cb(getActiveBonusQ())});
}

function bonusBannerHtml(){
  var b=getActiveBonusQ();
  if(!b||isBonusDone(b.id))return '';
  var cR=Number(b.c)||0, pR=Number(b.p)||0;
  var rw=[];
  if(cR>0)rw.push('+'+cR+' عملة 🪙');
  if(pR>0)rw.push('+'+pR+' نقطة 🏆');
  return '<button id="bonusQBanner" class="bq-banner" onclick="openBonusQModal()">'+
    '<span class="ic">⚡</span>'+
    '<div class="tx">'+
      '<b>تحدي مستر عبدالرحمن السريع! 🎁</b>'+
      '<small>جاوب سؤال البونص الآن واكسب '+(rw.join(' و ')||'مكافأة خاصة')+'</small>'+
    '</div>'+
    '<span class="go">جاوب الآن 🚀</span>'+
  '</button>';
}

function injectBonusHomeBanner(){
  var lbBox=document.getElementById('homeLbBox');
  if(!lbBox)return;
  var old=document.getElementById('bonusQBanner');
  var html=bonusBannerHtml();
  if(!html){
    if(old&&old.parentNode)old.parentNode.removeChild(old);
    return;
  }
  if(old){old.outerHTML=html}
  else{lbBox.insertAdjacentHTML('beforebegin',html)}
}

function openBonusQModal(){
  var b=getActiveBonusQ();
  if(!b){rmsg('لا يوجد سؤال بونص نشط حالياً');return}
  if(isBonusDone(b.id)){rmsg('أجبت على هذا التحدي بالفعل يا بطل! ✅');return}
  var old=document.getElementById('bonusQOv');
  if(old&&old.parentNode)old.parentNode.removeChild(old);
  var cR=Number(b.c)||0, pR=Number(b.p)||0;
  var optsHtml=b.o.map(function(txt,idx){
    var isAr=/[\u0600-\u06FF]/.test(txt);
    return '<button class="opt bq-opt" style="width:100%;'+(isAr?'direction:rtl':'')+'" onclick="pickBonusQ('+idx+')">'+esc(txt)+'</button>';
  }).join('');
  var ov=document.createElement('div');
  ov.id='bonusQOv';
  ov.className='orb-ov';
  ov.setAttribute('onclick','if(event.target===this)this.remove()');
  ov.innerHTML='<div class="orb-sheet" style="padding-top:20px">'+
    '<div class="orb-sheet-top"><b>⚡ تحدي مستر عبدالرحمن السريع</b><button class="orb-close" onclick="var e=document.getElementById(\'bonusQOv\');if(e)e.remove()">✕</button></div>'+
    '<div class="orb-body">'+
      '<div class="card" style="background:linear-gradient(135deg,#FFFDF7,#FFE8B5);border-color:#C9973F;text-align:center">'+
        '<div class="sm" style="margin-bottom:4px">🎁 المكافأة: '+(cR>0?'+'+cR+' عملة 🪙 ':'')+(pR>0?'+'+pR+' نقطة 🏆':'')+' • محاولة واحدة!</div>'+
        '<div class="en" style="text-align:center;font-size:20px;color:#7A3B3B">'+esc(b.q)+'</div>'+
        (b.ar?'<div class="ar" style="text-align:center;font-size:14px">'+esc(b.ar)+'</div>':'')+
      '</div>'+
      '<div id="bqOptsBox" style="display:flex;flex-direction:column;gap:8px">'+optsHtml+'</div>'+
      '<div id="bqFb"></div>'+
    '</div>'+
  '</div>';
  document.body.appendChild(ov);
}

function pickBonusQ(idx){
  var b=getActiveBonusQ();
  if(!b||isBonusDone(b.id))return;
  var okIdx=Number(b.a)||0;
  var good=(idx===okIdx);
  S.bonusDone=(S.bonusDone&&typeof S.bonusDone==='object')?S.bonusDone:{};
  S.bonusDone[b.id]={ok:good?1:0,at:Date.now()};
  var btns=document.querySelectorAll('#bqOptsBox .bq-opt');
  btns.forEach(function(btn,j){
    btn.disabled=true;
    if(j===okIdx)btn.classList.add('ok');
    else if(j===idx)btn.classList.add('bad');
  });
  var fb=document.getElementById('bqFb');
  if(good){
    var cR=Number(b.c)||0, pR=Number(b.p)||0;
    if(cR>0)S.coins+=cR;
    if(pR>0)addPts(pR);
    save();submit();
    try{sfxChest()}catch(e){}
    if(fb){
      fb.innerHTML='<div class="card" style="background:linear-gradient(135deg,#2F6B4A,#1B432C);color:#FFE9B8;border-color:#FFD700;text-align:center;font-weight:900;line-height:1.7">'+
        '🎉 عاش يا بطل! إجابتك صحيحة!<br>كسبت '+(cR>0?'+'+cR+' عملة 🪙 ':'')+(pR>0?'و +'+pR+' نقطة ترتيب 🏆':'')+
      '</div>'+
      '<button class="btn t" style="width:100%;margin-top:8px" onclick="var e=document.getElementById(\'bonusQOv\');if(e)e.remove();home()">تمام يا بطل ✅</button>';
    }
  }else{
    save();
    try{sfxBad(true)}catch(e){}
    if(fb){
      fb.innerHTML='<div class="card" style="border-color:#8B2E2E;text-align:center;font-weight:800;line-height:1.7">'+
        '❌ إجابة غير صحيحة! الإجابة الصح هي: <b style="color:#2F6B4A;direction:ltr;display:inline-block">'+esc(b.o[okIdx]||'')+'</b><br>'+
        '<span class="sm">استعد لتحدي المستر القادم! 💪</span>'+
      '</div>'+
      '<button class="btn t" style="width:100%;margin-top:8px" onclick="var e=document.getElementById(\'bonusQOv\');if(e)e.remove();home()">إغلاق</button>';
    }
  }
  var ban=document.getElementById('bonusQBanner');
  if(ban&&ban.parentNode)ban.parentNode.removeChild(ban);
}

/* شاشة إدارة سؤال البونص السريع داخل لوحة الأدمن */
function admBonusScr(){
  if(!T_AUTH){tPinScr();return}
  app.classList.remove('fade-in');void app.offsetWidth;app.classList.add('fade-in');
  var b=getActiveBonusQ();
  var o0=(b&&b.o&&b.o[0])||'', o1=(b&&b.o&&b.o[1])||'', o2=(b&&b.o&&b.o[2])||'', o3=(b&&b.o&&b.o[3])||'';
  var ansIdx=(b&&typeof b.a==='number')?b.a:0;

  app.innerHTML=
    '<div class="hd" style="background:linear-gradient(135deg,#2B1055,#6B21A8);border-color:#FFD700">'+
      '<h1>⚡ تحدي المستر السريع (سؤال البونص)</h1>'+
      '<div>انشر سؤالاً فورياً بمكافأة يظهر لكل الطلاب في الرئيسية 🎁</div>'+
    '</div>'+
    adminAuthCardHtml()+
    (b?'<div class="card" style="background:linear-gradient(135deg,#ECFDF5,#D1FAE5);border-color:#10B981;font-size:13px;font-weight:800;line-height:1.7">'+
        '<div style="color:#065F46;font-weight:900">🟢 يوجد سؤال بونص نشط حالياً للطلاب:</div>'+
        '<div style="direction:ltr;text-align:left;margin-top:4px;color:#111827">'+esc(b.q)+'</div>'+
        '<div class="sm">الإجابة الصح: <b>'+esc((b.o&&b.o[b.a])||'')+'</b> • المكافأة: +'+(b.c||0)+' عملة • +'+(b.p||0)+' نقطة</div>'+
        '<button class="btn t" style="width:100%;margin-top:8px;min-height:36px;font-size:13px;background:#8B2E2E" onclick="admDisableBonusQ()">⏹️ إيقاف وإخفاء السؤال الحالي</button>'+
      '</div>':'<div class="card" style="text-align:center;font-weight:800;font-size:13px">لا يوجد سؤال بونص نشط حالياً. اكتب سؤالاً جديداً بالأسفل لنشره فوراً 👇</div>')+
    '<div class="card" style="display:flex;flex-direction:column;gap:8px">'+
      '<div class="tag" style="background:#6B21A8">✍️ إعداد سؤال البونص الجديد</div>'+
      '<div class="sm">نص السؤال (إنجليزي أو عربي):</div>'+
      '<input id="bqQInp" class="inp" maxlength="220" placeholder="مثال: She ____ to school every day." value="'+esc((b&&b.q)||'')+'" style="direction:ltr;font-size:15px">'+
      '<div class="sm">ترجمة أو تلميح اختياري بالعربي:</div>'+
      '<input id="bqArInp" class="inp" maxlength="160" placeholder="مثال: اختار الفعل الصح في المضارع البسيط" value="'+esc((b&&b.ar)||'')+'" style="font-size:13.5px">'+
      '<div class="sm">الاختيارات الأربعة:</div>'+
      '<input id="bqO0" class="inp" maxlength="80" placeholder="الاختيار 1" value="'+esc(o0)+'" style="direction:ltr;font-size:14px">'+
      '<input id="bqO1" class="inp" maxlength="80" placeholder="الاختيار 2" value="'+esc(o1)+'" style="direction:ltr;font-size:14px">'+
      '<input id="bqO2" class="inp" maxlength="80" placeholder="الاختيار 3" value="'+esc(o2)+'" style="direction:ltr;font-size:14px">'+
      '<input id="bqO3" class="inp" maxlength="80" placeholder="الاختيار 4" value="'+esc(o3)+'" style="direction:ltr;font-size:14px">'+
      '<div class="sm">رقم الإجابة الصحيحة:</div>'+
      '<select id="bqAnsSel" class="inp" style="font-size:14px">'+
        '<option value="0"'+(ansIdx===0?' selected':'')+'>الاختيار 1</option>'+
        '<option value="1"'+(ansIdx===1?' selected':'')+'>الاختيار 2</option>'+
        '<option value="2"'+(ansIdx===2?' selected':'')+'>الاختيار 3</option>'+
        '<option value="3"'+(ansIdx===3?' selected':'')+'>الاختيار 4</option>'+
      '</select>'+
      '<div class="row" style="gap:8px">'+
        '<div class="sp"><div class="sm">مكافأة العملات:</div><input id="bqCoinsInp" type="number" class="inp" value="'+((b&&b.c)||100)+'" min="0" max="10000" style="font-size:15px"></div>'+
        '<div class="sp"><div class="sm">مكافأة النقاط:</div><input id="bqPtsInp" type="number" class="inp" value="'+((b&&b.p)||100)+'" min="0" max="10000" style="font-size:15px"></div>'+
      '</div>'+
      '<button class="btn" style="background:linear-gradient(135deg,#2F6B4A,#1B432C);border-color:#FFD700;font-size:16px" onclick="admPublishBonusQ()">🚀 نشر سؤال البونص لكل الطلاب الآن</button>'+
    '</div>'+
    '<button class="btn t" onclick="tPanelScr()">⬅️ رجوع للوحة الإدارة</button>'+
    '<button class="btn t" onclick="home()">🏠 الرئيسية</button>';
}

function admPublishBonusQ(){
  if(!T_AUTH){tPinScr();return}
  var q=((document.getElementById('bqQInp')&&document.getElementById('bqQInp').value)||'').trim().slice(0,220);
  var ar=((document.getElementById('bqArInp')&&document.getElementById('bqArInp').value)||'').trim().slice(0,160);
  var o=[0,1,2,3].map(function(i){return ((document.getElementById('bqO'+i)&&document.getElementById('bqO'+i).value)||'').trim().slice(0,80)}).filter(function(x){return x.length>0});
  var a=Math.max(0,Math.min(o.length-1,Number((document.getElementById('bqAnsSel')&&document.getElementById('bqAnsSel').value)||0)));
  var c=Math.max(0,Math.min(10000,Math.round(Number((document.getElementById('bqCoinsInp')&&document.getElementById('bqCoinsInp').value)||0))));
  var p=Math.max(0,Math.min(10000,Math.round(Number((document.getElementById('bqPtsInp')&&document.getElementById('bqPtsInp').value)||0))));
  if(q.length<3){rmsg('اكتب نص السؤال أولاً');return}
  if(o.length<2){rmsg('اكتب اختيارين على الأقل');return}
  var payload={id:'bq_'+Date.now().toString(36),q:q,ar:ar,o:o,a:a,c:c,p:p,active:true};
  BONUS_Q_CACHE=payload;
  S.bonusCache=payload;
  save();
  if(window.FB&&FB.bonusSet&&isCloudAdmin()){
    rmsg('☁️ جاري نشر سؤال البونص في Firestore...');
    FB.bonusSet(payload).then(function(){
      sfxWin();
      rmsg('⚡ تم نشر سؤال البونص بنجاح! سيظهر الآن لكل الطلاب في الرئيسية');
      admBonusScr();
    }).catch(function(){
      rmsg('✅ تم الحفظ محلياً (تأكد من صلاحيات cfg في Firebase)');
      admBonusScr();
    });
  }else if(window.FB&&FB.bonusSet&&!isCloudAdmin()){
    ding();
    rmsg('✅ تم الحفظ محلياً (سجّل دخول Google بالأدمن لنشره لكل الطلاب)');
    admBonusScr();
  }else{
    ding();
    rmsg('✅ تم حفظ سؤال البونص!');
    admBonusScr();
  }
}

function admDisableBonusQ(){
  if(!T_AUTH){tPinScr();return}
  BONUS_Q_CACHE=null;
  S.bonusCache=null;
  save();
  if(window.FB&&FB.bonusSet&&isCloudAdmin()){
    FB.bonusSet({active:false,id:''}).then(function(){
      rmsg('⏹️ تم إيقاف سؤال البونص وإخفاؤه من عند الطلاب');
      admBonusScr();
    }).catch(function(){admBonusScr()});
  }else{
    rmsg('⏹️ تم إيقاف سؤال البونص');
    admBonusScr();
  }
}

/* عداد تنبيهات موحّد على بطاقة «أسئلة الطلاب» وبطاقة «سؤال البونص» داخل لوحة الأدمن */
function admRefreshAskBadge(){
  var tile=document.getElementById('admAskTile');
  if(!tile||!window.FB||!FB.askList)return;
  FB.askList().then(function(list){
    var arr=Array.isArray(list)?list:[];
    var unans=arr.filter(function(x){return !x.a||!String(x.a).trim()}).length;
    ADM_UNANS_ASK=unans;
    var oldB=tile.querySelector('.adm-tile-bdg');
    if(oldB&&oldB.parentNode)oldB.parentNode.removeChild(oldB);
    var sm=tile.querySelector('small');
    if(unans>0){
      tile.insertAdjacentHTML('afterbegin','<span class="adm-tile-bdg">'+unans+'</span>');
      if(sm)sm.textContent=unans+' سؤال بانتظار الرد';
    }else{
      tile.insertAdjacentHTML('afterbegin','<span class="adm-tile-bdg ok">✓</span>');
      if(sm)sm.textContent='كل الأسئلة مُجاب عليها';
    }
  }).catch(function(){});
}

function updBonusAdminTile(){
  var tile=document.getElementById('admBonusTile');
  if(!tile)return;
  var b=getActiveBonusQ();
  var oldB=tile.querySelector('.adm-tile-bdg');
  if(oldB&&oldB.parentNode)oldB.parentNode.removeChild(oldB);
  var sm=tile.querySelector('small');
  if(b){
    tile.insertAdjacentHTML('afterbegin','<span class="adm-tile-bdg ok">نشط</span>');
    if(sm)sm.textContent='سؤال نشط (+'+(b.c||0)+'🪙)';
  }else{
    if(sm)sm.textContent='سؤال فوري بمكافأة';
  }
}

/* ربط v13.7 مع tPanelScr و home و onFB */
var _tPanel137=tPanelScr;
tPanelScr=function(){
  _tPanel137();
  try{
    if(!T_AUTH)return;
    var grid=app.querySelector('.adm-grid');
    if(grid && !document.getElementById('admBonusTile')){
      grid.insertAdjacentHTML('beforeend',
        '<button id="admBonusTile" class="adm-tile" onclick="admBonusScr()"><span class="ic">⚡</span><b>سؤال البونص</b><small>سؤال فوري بمكافأة</small></button>'
      );
    }
    updBonusAdminTile();
    pullCloudBonus(true);
    admRefreshAskBadge();
  }catch(e){}
};

var _home137=home;
home=function(){
  _home137();
  try{injectBonusHomeBanner()}catch(e){}
};

var _onFB137=window.onFB;
window.onFB=function(){
  if(_onFB137)_onFB137();
  setTimeout(function(){try{pullCloudBonus(false)}catch(e){}},2200);
};

if(S.stage&&S.grade&&S.nick&&!RQ){try{home()}catch(e){}}


/* ==========================================================================
   v13.8 — تطوير إدارة مجموعات السنتر:
           1) تعديل نقاط الطلاب يدوياً (+/-) داخل المجموعة
           2) تصدير كشف الدرجات لـ Excel (CSV) شاملاً الحصص
           3) نسخة احتياطية شاملة (Backup & Restore JSON)
   ========================================================================== */

/* ١. شاشة تعديل نقاط طلاب المجموعة يدوياً (+ / -) */
function admManualPtsScr(gid){
  if(!T_AUTH){tPinScr();return}
  var g=(S.cgrps||[]).filter(function(x){return x.id===gid})[0];
  if(!g){tPanelScr();return}
  app.classList.remove('fade-in');void app.offsetWidth;app.classList.add('fade-in');

  var list=(g.students||[]).map(function(st,idx){return {st:st,idx:idx}})
    .sort(function(a,b){return (b.st.pts||0)-(a.st.pts||0)});

  var rowsHtml=list.length ? list.map(function(item,rankIdx){
    var st=item.st, idx=item.idx, pts=Number(st.pts)||0;
    var med=rankIdx===0?'🥇':(rankIdx===1?'🥈':(rankIdx===2?'🥉':'#'+(rankIdx+1)));
    return '<div class="adm-mp-row">'+
      '<div class="row">'+
        '<b style="min-width:30px">'+med+'</b>'+
        '<div class="sp" style="min-width:0">'+
          '<div style="font-weight:900;font-size:15px">'+esc(st.name)+'</div>'+
          '<div class="sm">إجمالي النقاط: <b id="mpPts_'+idx+'">'+pts+'</b> • صح: '+(Number(st.ok)||0)+'</div>'+
        '</div>'+
      '</div>'+
      '<div class="adm-mp-btns">'+
        '<button class="neg" onclick="admAdjStudentPts(\''+gid+'\','+idx+',-10)">-10</button>'+
        '<button class="pos" onclick="admAdjStudentPts(\''+gid+'\','+idx+',10)">+10</button>'+
        '<button class="pos" onclick="admAdjStudentPts(\''+gid+'\','+idx+',25)">+25</button>'+
        '<button class="pos" onclick="admAdjStudentPts(\''+gid+'\','+idx+',50)">+50</button>'+
        '<button onclick="admAdjStudentCustom(\''+gid+'\','+idx+')">✏️ رقم مخصص</button>'+
      '</div>'+
    '</div>';
  }).join('') : '<div class="card" style="text-align:center;font-weight:800">لا يوجد طلاب في هذه المجموعة بعد.</div>';

  app.innerHTML=
    '<div class="hd" style="background:linear-gradient(135deg,#1E3C72,#2F5F5A);border-color:#FFD700">'+
      '<h1>⚡ تعديل النقاط يدوياً (+/-)</h1>'+
      '<div>'+esc(g.name)+' • '+gName(g.grade||1,g.stage)+' • بونص واجب/حضور/تسميع</div>'+
    '</div>'+
    '<div class="card" style="font-size:13px;font-weight:700;line-height:1.7">'+
      '💡 اضغط على أي زر لإضافة أو خصم نقاط فورية للطالب، ويتم الحفظ والمزامنة تلقائياً مع السحابة.'+
    '</div>'+
    '<div style="display:flex;flex-direction:column;gap:8px">'+rowsHtml+'</div>'+
    '<button class="btn t" onclick="tPanelScr()">⬅️ رجوع للوحة الإدارة</button>';
}

function admAdjStudentPts(gid,stIdx,delta){
  if(!T_AUTH)return;
  var g=(S.cgrps||[]).filter(function(x){return x.id===gid})[0];
  if(!g||!g.students||!g.students[stIdx])return;
  var st=g.students[stIdx];
  var oldP=Number(st.pts)||0;
  var newP=Math.max(0,oldP+Number(delta||0));
  st.pts=newP;
  st.lastPts=(Number(st.lastPts)||0)+Number(delta||0);
  g.lastDate=dTxt(cDay());
  save();
  if(delta>0)ding();else sfxBad(true);
  var el=document.getElementById('mpPts_'+stIdx);
  if(el)el.textContent=newP;
  rmsg((delta>0?'✅ +'+delta:'⚠️ '+delta)+' نقطة لـ «'+st.name+'» (الإجمالي: '+newP+')');
  saveGrpToCloud(g);
}

function admAdjStudentCustom(gid,stIdx){
  var g=(S.cgrps||[]).filter(function(x){return x.id===gid})[0];
  if(!g||!g.students||!g.students[stIdx])return;
  var st=g.students[stIdx];
  var val=prompt('أدخل عدد النقاط لإضافتها لـ «'+st.name+'» (استخدم علامة سالب للخصم مثل -15):','20');
  if(val===null)return;
  var num=Math.round(Number(val));
  if(!num||isNaN(num)){rmsg('اكتب رقماً صحيحاً غير الصفر');return}
  num=Math.max(-5000,Math.min(5000,num));
  admAdjStudentPts(gid,stIdx,num);
}

/* ٢. تصدير كشف الدرجات لـ Excel (CSV) بترميز UTF-8 BOM */
function csvCell(v){
  var s=String(v===undefined||v===null?'':v);
  if(s.indexOf('"')>=0||s.indexOf(',')>=0||s.indexOf('\n')>=0||s.indexOf('\r')>=0)return '"'+s.split('"').join('""')+'"';
  return s;
}

function admExportGrpCsv(gid){
  if(!T_AUTH){tPinScr();return}
  var g=(S.cgrps||[]).filter(function(x){return x.id===gid})[0];
  if(!g){rmsg('المجموعة غير موجودة');return}
  var stList=(g.students||[]).slice().sort(function(a,b){return (b.pts||0)-(a.pts||0)});
  var H=Array.isArray(g.hist)?g.hist:[];

  var headers=['الترتيب','اسم الطالب','إجمالي النقاط','الإجابات الصحيحة','إجمالي المحاولات','نسبة الدقة %'];
  H.forEach(function(s,idx){
    headers.push('حصة '+(idx+1)+' ('+(s&&s.date?s.date:'-')+')');
  });

  var rows=[headers.map(csvCell).join(',')];
  stList.forEach(function(st,i){
    var pts=Number(st.pts)||0;
    var ok=Number(st.ok)||0;
    var ans=Number(st.ans)||0;
    var acc=ans>0?Math.round((ok/ans)*100):0;
    var line=[i+1,st.name||'طالب',pts,ok,ans,acc+'%'];
    H.forEach(function(s){
      var found=(s&&Array.isArray(s.rows)?s.rows:[]).filter(function(r){return String(r.n||'').trim()===String(st.name||'').trim()})[0];
      line.push(found?(Number(found.p)||0):0);
    });
    rows.push(line.map(csvCell).join(','));
  });

  var csvText='\uFEFF'+rows.join('\r\n');
  var safeName=String(g.name||'center-group').replace(/[^a-zA-Z0-9\u0600-\u06FF_-]+/g,'-').slice(0,40)||'center-group';
  try{
    var blob=new Blob([csvText],{type:'text/csv;charset=utf-8'});
    var url=URL.createObjectURL(blob);
    var a=document.createElement('a');
    a.href=url;
    a.download='كشف-درجات-'+safeName+'.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function(){URL.revokeObjectURL(url)},1500);
    ding();
    rmsg('📊 تم تصدير كشف Excel (CSV) لـ «'+g.name+'» بنجاح!');
  }catch(e){
    rmsg('⚠️ تعذر تصدير ملف CSV على هذا المتصفح');
  }
}

/* ٣. النسخة الاحتياطية الشاملة (Backup & Restore JSON) */
function admBackupScr(){
  if(!T_AUTH){tPinScr();return}
  app.classList.remove('fade-in');void app.offsetWidth;app.classList.add('fade-in');
  var grpCnt=(S.cgrps||[]).length;
  var ytCnt=Object.keys(S.ytLinks||{}).length;
  var sarahCnt=((SARAH_VIDS_CACHE&&SARAH_VIDS_CACHE.length)||(S.sarahVids&&S.sarahVids.length)||0);

  app.innerHTML=
    '<div class="hd" style="background:linear-gradient(135deg,#132A2E,#2F5F5A);border-color:#FFD700">'+
      '<h1>💾 النسخة الاحتياطية والاسترجاع</h1>'+
      '<div>احفظ نسخة كاملة من مجموعات السنتر والروابط واسترجعها في أي وقت</div>'+
    '</div>'+
    '<div class="card" style="line-height:1.85;font-size:13.5px;font-weight:700">'+
      '<div class="tag g" style="margin-bottom:8px">📦 محتوى النسخة الاحتياطية الحالية</div>'+
      '• مجموعات السنتر وسجلات الحصص: <b>'+grpCnt+' مجموعة</b><br>'+
      '• روابط فيديوهات شرح الوحدات (YouTube): <b>'+ytCnt+' رابط</b><br>'+
      '• حلقات يوميات سارة المحفوظة: <b>'+sarahCnt+' حلقة</b><br>'+
      '<button class="btn" style="width:100%;margin-top:10px;background:linear-gradient(135deg,#2F6B4A,#1B432C);border-color:#FFD700;font-size:16px" onclick="admDownloadBackupJson()">📥 تحميل النسخة الاحتياطية الآن (JSON)</button>'+
    '</div>'+
    '<div class="card" style="line-height:1.85;font-size:13.5px;font-weight:700">'+
      '<div class="tag" style="background:#7A3B3B;margin-bottom:8px">📤 استرجاع من ملف نسخة احتياطية</div>'+
      'اختر ملف النسخة الاحتياطية (<code>.json</code>) الذي قمت بتحميله مسبقاً لاستعادة جميع المجموعات والروابط:'+
      '<input id="admBackupFile" type="file" accept=".json,application/json" class="inp" style="margin-top:8px;font-size:13px;padding:8px" onchange="admRestoreBackupJson(this)">'+
    '</div>'+
    '<button class="btn t" onclick="tPanelScr()">⬅️ رجوع للوحة الإدارة</button>';
}

function admDownloadBackupJson(){
  if(!T_AUTH)return;
  var payload={
    app:'tahadi-alashab-admin-backup',
    version:'v13.8',
    exportedAt:new Date().toISOString(),
    cgrps:S.cgrps||[],
    ytLinks:S.ytLinks||{},
    sarahVids:(SARAH_VIDS_CACHE&&SARAH_VIDS_CACHE.length)?SARAH_VIDS_CACHE:(S.sarahVids||[])
  };
  var d=new Date();
  var ds=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
  try{
    var blob=new Blob([JSON.stringify(payload,null,2)],{type:'application/json;charset=utf-8'});
    var url=URL.createObjectURL(blob);
    var a=document.createElement('a');
    a.href=url;
    a.download='grammora-admin-backup-'+ds+'.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function(){URL.revokeObjectURL(url)},1500);
    ding();
    rmsg('💾 تم تحميل النسخة الاحتياطية الشاملة بنجاح!');
  }catch(e){
    rmsg('⚠️ تعذر تحميل ملف النسخة الاحتياطية');
  }
}

function admRestoreBackupJson(inputEl){
  if(!T_AUTH||!inputEl||!inputEl.files||!inputEl.files[0])return;
  var file=inputEl.files[0];
  var reader=new FileReader();
  reader.onload=function(ev){
    try{
      var data=JSON.parse(ev.target.result);
      if(!data||!Array.isArray(data.cgrps)){
        sfxBad(true);
        rmsg('⚠️ ملف النسخة الاحتياطية غير صالح!');
        return;
      }
      var gCnt=data.cgrps.length;
      if(!confirm('سيتم استرجاع '+gCnt+' مجموعة سنتر وروابط الشرح من النسخة الاحتياطية. هل تريد المتابعة؟'))return;
      S.cgrps=data.cgrps;
      if(data.ytLinks&&typeof data.ytLinks==='object')S.ytLinks=data.ytLinks;
      if(Array.isArray(data.sarahVids)&&data.sarahVids.length){
        S.sarahVids=data.sarahVids;
        if(typeof SARAH_VIDS_CACHE!=='undefined')SARAH_VIDS_CACHE=data.sarahVids;
      }
      save();
      if(window.FB&&FB.grpSet&&isCloudAdmin()){
        S.cgrps.forEach(function(g){try{saveGrpToCloud(g)}catch(e){}});
      }
      sfxWin();
      rmsg('✅ تم استرجاع '+gCnt+' مجموعة وبيانات المنصة بنجاح!');
      tPanelScr();
    }catch(err){
      sfxBad(true);
      rmsg('⚠️ تعذر قراءة ملف JSON، تأكد من اختيار الملف الصحيح');
    }
  };
  reader.readAsText(file,'utf-8');
}

/* ربط أزرار v13.8 في لوحة الأدمن وعلى كل بطاقة مجموعة */
var _tPanel138=tPanelScr;
tPanelScr=function(){
  _tPanel138();
  try{
    if(!T_AUTH)return;
    var grid=app.querySelector('.adm-grid');
    if(grid && !document.getElementById('admBackupTile')){
      grid.insertAdjacentHTML('beforeend',
        '<button id="admBackupTile" class="adm-tile" onclick="admBackupScr()"><span class="ic">💾</span><b>نسخة احتياطية</b><small>حفظ واسترجاع JSON</small></button>'
      );
    }
    var grps=S.cgrps||[];
    var expBars=app.querySelectorAll('.adm-exp-bar');
    for(var i=0;i<expBars.length && i<grps.length;i++){
      var g=grps[i], bar=expBars[i];
      if(!bar.parentNode.querySelector('.adm-pro-bar')){
        var bar2=document.createElement('div');
        bar2.className='row adm-pro-bar';
        bar2.style.marginTop='6px';
        bar2.style.gap='6px';
        bar2.innerHTML=
          '<button class="pwb" style="flex:1;font-size:12px;min-height:34px;padding:4px 6px;background:#EEF2FF;border-color:#4F46E5;color:#312E81" onclick="admManualPtsScr(\''+g.id+'\')">⚡ نقاط يدوية (+/-)</button>'+
          '<button class="pwb" style="flex:1;font-size:12px;min-height:34px;padding:4px 6px;background:#ECFDF5;border-color:#059669;color:#065F46" onclick="admExportGrpCsv(\''+g.id+'\')">📊 Excel (CSV)</button>';
        bar.parentNode.appendChild(bar2);
      }
    }
  }catch(e){}
};

if(S.stage&&S.grade&&S.nick&&!RQ){try{home()}catch(e){}}


/* ==========================================================================
   v13.9 — الأمان ومراقبة النقاط (Anti-Cheat: logs + adj)
           + البحث السريع عن أي طالب (مجموعات السنتر + الترتيب العام)
   ========================================================================== */

/* ١. شاشة مراقبة النقاط والأمان */
function admSecurityScr(){
  if(!T_AUTH){tPinScr();return}
  app.classList.remove('fade-in');void app.offsetWidth;app.classList.add('fade-in');
  app.innerHTML=
    '<div class="hd" style="background:linear-gradient(135deg,#7A1C1C,#3A0E0E);border-color:#FFD700">'+
      '<h1>🛡️ مراقبة النقاط والأمان</h1>'+
      '<div>رصد آخر الزيادات السريعة + تعويض أو تصفير فوري</div>'+
    '</div>'+
    adminAuthCardHtml()+
    '<div class="card" style="display:flex;flex-direction:column;gap:8px">'+
      '<div class="tag">ضبط يدوي سريع بمعرّف الطالب (UID)</div>'+
      '<input id="adjUidInp" class="inp" placeholder="UID الطالب" style="direction:ltr;font-size:15px">'+
      '<div class="row" style="gap:6px">'+
        '<button class="btn" style="flex:1;font-size:13px;min-height:40px;background:#15803D" onclick="admAdjAction(document.getElementById(\'adjUidInp\').value,\'bonus\')">🎁 منح تعويض</button>'+
        '<button class="btn" style="flex:1;font-size:13px;min-height:40px;background:#B91C1C" onclick="admAdjAction(document.getElementById(\'adjUidInp\').value,\'reset\')">⛔ تصفير/ضبط</button>'+
      '</div>'+
    '</div>'+
    '<div id="admLogsBox" class="card" style="text-align:center;font-weight:800">جاري تحميل آخر سجلات النقاط... ⏳</div>'+
    '<button class="btn t" onclick="tPanelScr()">⬅️ رجوع للوحة الإدارة</button>';

  if(!window.FB||!FB.logsGet){
    var b=document.getElementById('admLogsBox');
    if(b)b.textContent='ميزة السجلات تتطلب الاتصال بـ Firebase.';
    return;
  }
  FB.logsGet(40).then(function(list){
    var box=document.getElementById('admLogsBox');if(!box)return;
    if(!list||!list.length){box.textContent='لا توجد سجلات نقاط حديثة حتى الآن.';return}
    box.style.background='transparent';box.style.border='0';box.style.padding='0';
    box.innerHTML='<div style="display:flex;flex-direction:column;gap:8px">'+list.map(function(x){
      var g=Number(x.g)||0,sec=Math.max(1,Number(x.sec)||1),rate=Math.round(g/sec);
      var isSus=(g>=1500)||(g>=400&&rate>=25);
      var dt=x.t&&x.t.toDate?x.t.toDate().toLocaleString('ar-EG',{hour:'numeric',minute:'2-digit',day:'numeric',month:'numeric'}):'—';
      return '<div class="adm-log-row'+(isSus?' sus':'')+'">'+
        '<div class="row" style="justify-content:space-between;flex-wrap:wrap">'+
          '<b>👤 '+esc(x.n||'طالب')+'</b>'+
          '<span class="'+(isSus?'adm-sus-tag':'adm-ok-tag')+'">'+(isSus?'⚠️ زيادة عالية':'✓ طبيعي')+' ('+(g>=0?'+':'')+g+' نقطة)</span>'+
        '</div>'+
        '<div class="sm" style="text-align:right">المدة: '+sec+'ث • الجولات: '+(x.r||0)+' • الأسبوع: '+esc(x.w||'')+' • '+dt+'</div>'+
        '<div class="row" style="gap:6px;margin-top:2px">'+
          '<button class="pwb" style="flex:1;min-height:34px;font-size:12px" onclick="admAdjAction(\''+esc(x.u||'')+'\',\'bonus\',\''+esc(x.w||'')+'\')">🎁 تعويض</button>'+
          '<button class="pwb" style="flex:1;min-height:34px;font-size:12px;color:#B91C1C;border-color:#EF4444" onclick="admAdjAction(\''+esc(x.u||'')+'\',\'reset\',\''+esc(x.w||'')+'\')">⛔ تصفير/ضبط</button>'+
        '</div>'+
      '</div>';
    }).join('')+'</div>';
  }).catch(function(){
    var b=document.getElementById('admLogsBox');
    if(b)b.textContent='تعذر تحميل السجلات. تأكد من تسجيل الدخول بحساب الأدمن وصلاحيات logs في Firestore.';
  });
}

function admAdjAction(uid,mode,wkOverride){
  if(!T_AUTH){tPinScr();return}
  uid=String(uid||'').trim();
  if(!uid){rmsg('اكتب معرّف الطالب (UID) أولاً');return}
  if(!window.FB||!FB.adjSet){rmsg('Firebase غير متصل');return}
  var w=wkOverride||wkId(wkKey());
  if(mode==='bonus'){
    var v=prompt('كم نقطة تعويض تريد إضافتها للطالب؟','200');
    if(v===null)return;
    var pts=Math.round(Number(v)||0);
    if(pts<=0){rmsg('اكتب رقماً أكبر من الصفر');return}
    FB.adjSet(uid,{w:w,bonusPts:pts,forceReset:false}).then(function(){
      ding();
      rmsg('✅ تم إرسال +'+pts+' نقطة تعويض (ستُضاف فور فتح الطالب للمنصة)');
    }).catch(function(){sfxBad(true);rmsg('❌ فشل الحفظ — تأكد من صلاحيات adj للأدمن')});
  }else{
    var v2=prompt('اكتب الحد الأقصى الجديد لنقاط الطالب (مثلاً 0 لتصفير الحساب):','0');
    if(v2===null)return;
    var cap=Math.max(0,Math.round(Number(v2)||0));
    if(!confirm('تأكيد ضبط/تصفير نقاط الطالب على '+cap+' نقطة؟'))return;
    FB.adjSet(uid,{w:w,p:cap,forceReset:true,bonusPts:0}).then(function(){
      ding();
      rmsg('⛔ تم ضبط نقاط الطالب على '+cap+' نقطة بنجاح');
    }).catch(function(){sfxBad(true);rmsg('❌ فشل التنفيذ — تأكد من صلاحيات adj للأدمن')});
  }
}

/* ٢. شاشة البحث السريع عن أي طالب */
function admSearchScr(){
  if(!T_AUTH){tPinScr();return}
  app.classList.remove('fade-in');void app.offsetWidth;app.classList.add('fade-in');
  app.innerHTML=
    '<div class="hd" style="background:linear-gradient(135deg,#1E3C72,#2A5298);border-color:#FFD700">'+
      '<h1>🔎 البحث السريع عن طالب</h1>'+
      '<div>ابحث بالاسم في مجموعات السنتر ولوحة الترتيب العام</div>'+
    '</div>'+
    '<div class="card" style="display:flex;flex-direction:column;gap:8px">'+
      '<input id="admSrInp" class="inp" placeholder="اكتب اسم الطالب أو جزء منه..." onkeydown="if(event.key===\'Enter\')admRunSearch()">'+
      '<button class="btn" style="width:100%" onclick="admRunSearch()">🔎 ابحث الآن</button>'+
    '</div>'+
    '<div id="admSrRes" style="display:flex;flex-direction:column;gap:8px"></div>'+
    '<button class="btn t" onclick="tPanelScr()">⬅️ رجوع للوحة الإدارة</button>';
}

function admRunSearch(){
  var inp=document.getElementById('admSrInp');
  var q=((inp&&inp.value)||'').trim();
  var box=document.getElementById('admSrRes');
  if(!q){rmsg('اكتب اسم الطالب للبحث');return}
  var qLow=q.toLowerCase(),html='';

  var grpHits=[];
  (S.cgrps||[]).forEach(function(g){
    var sorted=(g.students||[]).slice().sort(function(a,b){return (b.pts||0)-(a.pts||0)});
    sorted.forEach(function(st,idx){
      if(String(st.name||'').toLowerCase().indexOf(qLow)>=0){
        grpHits.push({g:g,st:st,rk:idx+1});
      }
    });
  });
  html+='<div class="tag g">🏫 نتائج مجموعات السنتر ('+grpHits.length+')</div>';
  if(!grpHits.length){
    html+='<div class="card sm" style="text-align:center">لا يوجد طالب بهذا الاسم في مجموعات السنتر.</div>';
  }else{
    html+=grpHits.map(function(h){
      return '<div class="adm-sr-card">'+
        '<div class="row"><b>'+esc(h.st.name)+'</b><span class="sp"></span><b>⭐ '+(h.st.pts||0)+' نقطة (#'+h.rk+')</b></div>'+
        '<div class="sm">المجموعة: '+esc(h.g.name)+' • صح: '+(h.st.ok||0)+' من '+(h.st.ans||0)+'</div>'+
        '<div class="row" style="gap:6px">'+
          '<button class="pwb" style="flex:1;min-height:34px;font-size:12px" onclick="openClsCert(\''+esc(h.g.id)+'\','+h.rk+',\''+esc(h.st.name)+'\','+(h.st.pts||0)+','+(h.st.ok||0)+','+(h.st.ans||0)+',0,\''+esc(h.g.lastDate||'')+'\')">🎓 شهادة السنتر</button>'+
          '<button class="pwb" style="flex:1;min-height:34px;font-size:12px" onclick="admManualPtsScr(\''+esc(h.g.id)+'\')">⚡ تعديل نقاطه</button>'+
        '</div>'+
      '</div>';
    }).join('');
  }
  html+='<div class="tag">🏆 نتائج الترتيب العام السحابي</div><div id="admSrCloud" class="card sm" style="text-align:center">جاري البحث في السحابة... ⏳</div>';
  box.innerHTML=html;

  if(!window.FB||!FB.findByName){
    var cl=document.getElementById('admSrCloud');if(cl)cl.textContent='البحث السحابي غير متاح حالياً.';
    return;
  }
  var wk=wkKey(),wkList=[String(wk),String(wk)+'p',String(wk)+'s'];
  FB.findByName(wkList,q).then(function(res){
    var cl=document.getElementById('admSrCloud');if(!cl)return;
    if(!res||!res.length){cl.textContent='لا يوجد تطابق تام لهذا الاسم في الترتيب العام (ابحث بالاسم المستعار الكامل).';return}
    cl.style.background='transparent';cl.style.border='0';cl.style.padding='0';
    cl.innerHTML='<div style="display:flex;flex-direction:column;gap:8px">'+res.map(function(r){
      return '<div class="adm-sr-card">'+
        '<div class="row"><b>👤 '+esc(r.name)+'</b><span class="sp"></span><b>🏆 '+r.pts+' نقطة</b></div>'+
        '<div class="sm" style="direction:ltr;text-align:right">UID: '+esc(r.id)+' • Week: '+esc(r.wk)+'</div>'+
        '<div class="row" style="gap:6px">'+
          '<button class="pwb" style="flex:1;min-height:34px;font-size:12px" onclick="admAdjAction(\''+esc(r.id)+'\',\'bonus\',\''+esc(r.wk)+'\')">🎁 تعويض</button>'+
          '<button class="pwb" style="flex:1;min-height:34px;font-size:12px;color:#B91C1C;border-color:#EF4444" onclick="admAdjAction(\''+esc(r.id)+'\',\'reset\',\''+esc(r.wk)+'\')">⛔ تصفير/ضبط</button>'+
        '</div>'+
      '</div>';
    }).join('')+'</div>';
  }).catch(function(){
    var cl=document.getElementById('admSrCloud');if(cl)cl.textContent='تعذر البحث السحابي، تأكد من الاتصال.';
  });
}

/* ربط بطاقات v13.9 داخل لوحة الأدمن */
var _tPanel139=tPanelScr;
tPanelScr=function(){
  _tPanel139();
  try{
    if(!T_AUTH)return;
    var grid=app.querySelector('.adm-grid');
    if(grid && !document.getElementById('admSecTile')){
      grid.insertAdjacentHTML('beforeend',
        '<button id="admSecTile" class="adm-tile" onclick="admSecurityScr()"><span class="ic">🛡️</span><b>مراقبة النقاط</b><small>سجلات الأمان والتعويض</small></button>'+
        '<button id="admSrTile" class="adm-tile" onclick="admSearchScr()"><span class="ic">🔎</span><b>بحث عن طالب</b><small>السنتر والترتيب العام</small></button>'
      );
    }
  }catch(e){}
};

if(S.stage&&S.grade&&S.nick&&!RQ){try{home()}catch(e){}}


/* ==========================================================================
   v14.0 — محرك المنهج والقصص الديناميكي (Dynamic Curriculum & Multi-Story Engine)
           - يدعم القصة الواحدة (ابتدائي 1-6، تالتة إعدادي، ثانوي 1-3)
           - يدعم القصتين بتبويب تلقائي (أولى وتانية إعدادي)
           - متوافق 100% مع curriculum.js القديم والجديد (Data-Driven)
   ========================================================================== */

var CURR_ST_TAB=0;

/* عدد القصص المقررة لكل مرحلة وصف */
function currExpectedStories(st,gr){
  st=st||S.stage||'m';
  gr=Number(gr||S.grade||1);
  if(st==='p' && (gr===1 || gr===2))return 0; /* أولى وتانية ابتدائي: لا توجد قصة مقررة */
  if(st==='m' && (gr===1 || gr===2))return 2; /* أولى وتانية إعدادي: قصتان */
  return 1; /* ابتدائي 3-6 + تالتة إعدادي + ثانوي 1-3: قصة واحدة */
}

/* تحويل بيانات الصف (القديمة أو الجديدة) إلى هيكل موحّد */
function currNormGrade(st,gr){
  st=st||S.stage||'m';
  gr=Number(gr||S.grade||1);
  var stgC=(st==='s'
    ? (typeof CURRICULUM!=='undefined'&&CURRICULUM.s ? CURRICULUM.s : SEC_CURR)
    : (typeof CURRICULUM!=='undefined'&&CURRICULUM[st] ? CURRICULUM[st] : {}));
  var raw=(stgC&&stgC[gr])||{};

  /* ١) تطبيع الوحدات (Units) */
  var rawUnits=Array.isArray(raw.units)?raw.units:[];
  var units=rawUnits.map(function(u,idx){
    if(Array.isArray(u)){
      return {id:'u'+(idx+1),title:'Unit '+(idx+1),sub:'',qs:u};
    }
    if(u&&typeof u==='object'){
      return {
        id:u.id||('u'+(idx+1)),
        title:u.title||('Unit '+(idx+1)),
        sub:u.sub||'',
        qs:Array.isArray(u.qs)?u.qs:[]
      };
    }
    return {id:'u'+(idx+1),title:'Unit '+(idx+1),sub:'',qs:[]};
  });
  while(units.length<6){
    var n=units.length+1;
    units.push({id:'u'+n,title:'Unit '+n,sub:'',qs:[]});
  }

  /* ٢) تطبيع القصص (Stories) */
  var expStories=currExpectedStories(st,gr);
  var stories=[];

  function normChapters(arr){
    var list=(Array.isArray(arr)?arr:[]).map(function(ch,ci){
      if(Array.isArray(ch)){
        return {id:'ch'+(ci+1),title:'Ch '+(ci+1),qs:ch};
      }
      if(ch&&typeof ch==='object'){
        return {
          id:ch.id||('ch'+(ci+1)),
          title:ch.title||('Ch '+(ci+1)),
          qs:Array.isArray(ch.qs)?ch.qs:[]
        };
      }
      return {id:'ch'+(ci+1),title:'Ch '+(ci+1),qs:[]};
    });
    while(list.length<3){
      var cn=list.length+1;
      list.push({id:'ch'+cn,title:'Ch '+cn,qs:[]});
    }
    return list;
  }

  if(Array.isArray(raw.stories)){
    stories=raw.stories.map(function(so,si){
      var defT=(expStories>1 ? (si===0?'القصة الأولى':'القصة الثانية') : 'القصة المقررة');
      return {
        id:(so&&so.id)||('st'+(si+1)),
        title:(so&&so.title)||defT,
        chapters:normChapters(so&&so.chapters)
      };
    });
  }else if(expStories>0 || (Array.isArray(raw.story)&&raw.story.length)){
    var legacySt=Array.isArray(raw.story)?raw.story:[];
    stories.push({
      id:'st1',
      title:(raw.storyTitle||(expStories>1?'القصة الأولى (Story 1)':'القصة المقررة (Story)')),
      chapters:normChapters(legacySt)
    });
  }

  /* التأكد من وجود القصة الثانية لأولى وتانية إعدادي */
  while(stories.length<expStories){
    var sn=stories.length+1;
    stories.push({
      id:'st'+sn,
      title:'القصة الثانية (Story '+sn+')',
      chapters:normChapters([])
    });
  }

  return {units:units,stories:stories};
}

function currGetItem(type,idx,sIdx){
  var norm=currNormGrade(S.stage,S.grade);
  if(type==='u'){
    var u=norm.units[idx];
    return u ? {title:u.title,sub:u.sub||'',qs:u.qs||[],sIdx:0} : null;
  }
  var si=Math.max(0,Number(sIdx)||0);
  var stObj=norm.stories[si]||norm.stories[0];
  if(!stObj)return null;
  var ch=stObj.chapters[idx];
  return ch ? {title:stObj.title+' — '+ch.title,shortTitle:ch.title,storyTitle:stObj.title,qs:ch.qs||[],sIdx:si} : null;
}

/* تحديث شاشة المنهج (ديناميكية بالكامل للوحدات والقصص) */
curriculum=function(stTab){
  app.classList.remove('fade-in');void app.offsetWidth;app.classList.add('fade-in');
  if(typeof CURRICULUM==='undefined' && S.stage!=='s'){
    app.innerHTML='<div class="hd"><h1>تدريبات المنهج</h1></div><div class="card">جاري تحديث المنهج، يرجى التأكد من رفع ملف curriculum.js</div><button class="btn t" onclick="home()">رجوع</button>';
    return;
  }
  var norm=currNormGrade(S.stage,S.grade);
  if(typeof stTab==='number')CURR_ST_TAB=stTab;
  if(CURR_ST_TAB>=norm.stories.length)CURR_ST_TAB=0;

  var doneMap=(S.currDone&&typeof S.currDone==='object')?S.currDone:{};
  var fcList=Array.isArray(S.fcDone)?S.fcDone:[];

  var unitsHtml=norm.units.map(function(u,i){
    var hasU=u.qs&&u.qs.length>0;
    var k='c_'+S.stage+'_'+S.grade+'_u_'+i;
    var isDone=!!doneMap[k];
    var fcDone=fcList.indexOf('fc_'+S.stage+'_'+S.grade+'_u_'+i)>=0;
    var subLbl=!hasU?'قريباً':(isDone?'✅ مكتملة':(fcDone?'🃏 راجعتها':(u.qs.length+' سؤال')));
    var pts=String(u.title||'Unit '+(i+1)).split(':');
    var uHead=pts[0].trim(), uSub=pts.slice(1).join(':').trim();
    return '<button class="lv'+(isDone?' done-lv':'')+'" '+(hasU?'onclick="unitPrep(\'u\','+i+',0)"':'disabled')+'>'+
      '<b style="font-size:18px">'+esc(uHead)+'</b>'+
      (uSub?'<span style="font-size:10px;opacity:.85;line-height:1.2;padding:0 2px;direction:ltr">'+esc(uSub)+'</span>':'')+
      '<span>'+subLbl+'</span>'+
    '</button>';
  }).join('');

  /* قسم القصص: يختفي تلقائياً لو الصف بدون قصة، أو يعرض قصة واحدة أو تبويبين لقصتين */
  var storiesBlockHtml='';
  if(norm.stories.length>0){
    var storiesTabsHtml='';
    if(norm.stories.length>1){
      storiesTabsHtml='<div class="curr-st-tabs">'+norm.stories.map(function(so,si){
        var totalQ=so.chapters.reduce(function(acc,c){return acc+(c.qs?c.qs.length:0)},0);
        return '<button class="curr-st-tab'+(CURR_ST_TAB===si?' act':'')+'" onclick="curriculum('+si+')">'+
          '📖 '+esc(so.title)+
          '<small>'+(totalQ>0?(totalQ+' سؤال متاح'):'قريباً')+'</small>'+
        '</button>';
      }).join('')+'</div>';
    }
    var curStory=norm.stories[CURR_ST_TAB]||norm.stories[0];
    var storyChHtml=curStory.chapters.map(function(ch,j){
      var hasS=ch.qs&&ch.qs.length>0;
      var k='c_'+S.stage+'_'+S.grade+'_s'+CURR_ST_TAB+'_'+j;
      var isDone=!!doneMap[k];
      var fcKey='fc_'+S.stage+'_'+S.grade+'_s'+(CURR_ST_TAB>0?CURR_ST_TAB:'')+'_'+j;
      var fcDone=fcList.indexOf(fcKey)>=0;
      var subLbl=!hasS?'قريباً':(isDone?'✅ مكتمل':(fcDone?'🃏 راجعته':(ch.qs.length+' سؤال')));
      return '<button class="lv'+(isDone?' done-lv':'')+'" style="border-color:#C9973F" '+(hasS?'onclick="unitPrep(\'s\','+j+','+CURR_ST_TAB+')"':'disabled')+'>'+
        '<b>'+esc(ch.title)+'</b>'+
        '<span>'+subLbl+'</span>'+
      '</button>';
    }).join('');
    storiesBlockHtml='<div class="tag" style="margin-top:6px">📖 '+(norm.stories.length>1?'القصص المقررة (قصتان)':'القصة المقررة (Story)')+'</div>'+
      storiesTabsHtml+
      '<div class="curr-st-head"><span>📚 '+esc(curStory.title)+'</span><span class="sm">'+curStory.chapters.length+' فصول</span></div>'+
      '<div class="grid" style="grid-template-columns:1fr 1fr 1fr">'+storyChHtml+'</div>';
  }

  var html='<div class="hd"><h1>تدريبات المنهج والبطاقات الذكية 📚</h1><div>'+stgLbl()+' • الصف '+gName()+'</div></div>'+
    '<div class="row"><div class="chip">'+coin()+'<span>'+S.coins+'</span></div><div class="sp"></div><div class="chip">♾️ لعب مفتوح</div></div>'+
    '<div class="card row" style="align-items:center">'+misterImg('c',50)+'<div class="sp" style="font-size:13px;font-weight:700;line-height:1.6">اختار أي وحدة'+(norm.stories.length?' أو فصل من القصة':'')+' عشان تراجع أهم الكلمات والقواعد <b>بالبطاقات الذكية الناطقة 🃏</b> قبل ما تبدأ المعركة!</div></div>'+
    '<div class="tag g">📘 الوحدات الدراسية (Units)</div>'+
    '<div class="grid" style="grid-template-columns:1fr 1fr 1fr">'+unitsHtml+'</div>'+
    storiesBlockHtml+
    '<button class="btn" style="background:linear-gradient(135deg,#C9973F,#8A5A1E);border-color:#FFE9B8;font-size:16px" onclick="startVocabCards()">🃏 بطاقات مراجعة أهم الكلمات (Flashcards)</button>'+
    '<button class="btn t" onclick="home()">🏠 الرئيسية</button>';
  app.innerHTML=html;
};

/* تحديث شاشة استعداد الوحدة / فصل القصة مع الحفاظ على الخطوة ١ (فيديو الشرح وبرشامة القاعدة) */
unitPrep=function(type,idx,sIdx){
  sIdx=Math.max(0,Number(sIdx)||0);
  app.classList.remove('fade-in');void app.offsetWidth;app.classList.add('fade-in');
  var item=currGetItem(type,idx,sIdx);
  if(!item||!item.qs.length)return;
  var rawQs=item.qs;
  var title=item.title;
  var fcKey='fc_'+S.stage+'_'+S.grade+'_'+type+(type==='s'&&sIdx>0?sIdx:'')+'_'+idx;
  var revDone=S.fcDone&&S.fcDone.indexOf(fcKey)>=0;

  app.innerHTML='<div class="hd"><h1>استعداد '+esc(title)+' 🎯</h1><div>'+stgLbl()+' • الصف '+gName()+'</div></div>'+
    '<div class="card row" style="align-items:flex-start">'+misterImg('c',58)+
      '<div class="sp" style="font-size:14px;line-height:1.7;font-weight:700">نصيحة مستر عبدالرحمن: راجع <b>البطاقات الذكية (Flashcards) 🃏</b> الأول في دقيقة واحدة عشان تثبت الإجابات وتسمع النطق الصح وتكسب <b>+15 عملة هدية</b> قبل المعركة!</div>'+
    '</div>'+
    '<div class="card" style="background:linear-gradient(135deg,#FFF8E7,#FFE8B5);border:2px solid #C9973F;text-align:center">'+
      '<div style="font-size:34px;line-height:1">🃏✨</div>'+
      '<div style="font-weight:900;font-size:18px;color:#7A3B3B;margin-top:4px">البطاقات الذكية السريعة ('+Math.min(8,rawQs.length)+' بطاقات)</div>'+
      '<div class="sm" style="margin:4px 0 10px">'+(revDone?'✅ راجعت بطاقات هذا الدرس من قبل • تقدر تراجعها تاني في أي وقت!':'🎁 راجع البطاقات كلها وخد +15 عملة ذهبية مجانية!')+'</div>'+
      '<button class="btn" style="width:100%;background:linear-gradient(135deg,#2F6B4A,#1B432C);border-color:#FFD700;font-size:18px" onclick="startUnitCards(\''+type+'\','+idx+','+sIdx+')">🃏 ابدأ المراجعة بالبطاقات الذكية</button>'+
    '</div>'+
    '<button class="btn" style="font-size:19px" onclick="startCurriculum(\''+type+'\','+idx+','+sIdx+')">⚔️ ادخل معركة الأسئلة مباشرة ('+Math.min(10,rawQs.length)+' أسئلة)</button>'+
    '<div class="sp"></div>'+
    '<button class="btn t" onclick="curriculum('+sIdx+')">رجوع لقائمة المنهج</button>';

  /* حقن الخطوة ١ (فيديو الشرح وبرشامة القاعدة) للوحدات والقصة الأولى */
  try{
    if(typeof lesKey==='function' && (type==='u' || sIdx===0)){
      var first=app.querySelector('.card');
      if(first){
        var k=lesKey(type,idx),dv=(S.watchedVocab||[]).indexOf(k)>=0,dg=(S.studiedUnits||[]).indexOf(k)>=0,g=lesGrammar(type,idx),y=lesYt(type,idx);
        var h='<div class="card" style="border-color:#7A3B3B;border-width:3px">'+
          '<div class="tag" style="background:#7A3B3B">🎥 الخطوة ١: اسمع واتعلّم قبل المعركة</div>'+
          '<button class="btn" style="width:100%;margin-top:8px;font-size:15px;font-family:\'Cairo\',sans-serif;font-weight:900;line-height:1.6;background:linear-gradient(135deg,#7A3B3B,#4A1C1C);border-color:#FFD700" onclick="lessonVocabScr(\''+type+'\','+idx+')">🎥 اسمع كلمات الدرس '+(y?'بصوت مستر عبدالرحمن ':'')+(dv?'✅':'(+30 عملة)')+'</button>'+
          (g?'<button class="btn t" style="width:100%;margin-top:6px;font-size:14px;font-family:\'Cairo\',sans-serif;font-weight:900" onclick="lessonGrammarScr(\''+type+'\','+idx+')">📘 برشامة القاعدة: '+esc(g.t)+' '+(dg?'✅':'(+20 عملة)')+'</button>':'')+
        '</div>';
        first.insertAdjacentHTML('afterend',h);
      }
    }
  }catch(e){}
};

/* تحديث البطاقات الذكية لتدعم sIdx */
startUnitCards=function(type,idx,sIdx){
  sIdx=Math.max(0,Number(sIdx)||0);
  var item=currGetItem(type,idx,sIdx);
  if(!item||!item.qs.length)return;
  var pick=shuffle(item.qs.slice()).slice(0,8);
  var cards=pick.map(function(q){
    var ans=q.o[q.a];
    var fullEn=q.q.indexOf('____')>=0?q.q.replace(/____+/g,ans):q.q;
    var spkTxt=q.q.indexOf('____')>=0?fullEn:(ans+' . '+q.q);
    return {
      tag:item.title,
      frontMain:q.q,
      frontSub:q.ar||'اضغط على البطاقة لقلبها ومعرفة الإجابة والشرح',
      backMain:ans,
      backSentence:fullEn,
      backHint:q.hint||(q.ar||'احفظ الكلمة والجملة كويس يا بطل!'),
      speakTxt:spkTxt
    };
  });
  var fcKey='fc_'+S.stage+'_'+S.grade+'_'+type+(type==='s'&&sIdx>0?sIdx:'')+'_'+idx;
  FC={mode:'curr',type:type,idx:idx,sIdx:sIdx,title:'بطاقات '+item.title,cards:cards,i:0,flipped:false,key:fcKey};
  renderFlashcard();
};

/* تحديث معركة أسئلة المنهج لتدعم sIdx وتسجّل الإنجاز */
startCurriculum=function(type,idx,sIdx){
  sIdx=Math.max(0,Number(sIdx)||0);
  var item=currGetItem(type,idx,sIdx);
  if(!item||!item.qs.length)return;
  var qs=shuffle(item.qs.slice()).slice(0,10);
  var formattedQs=qs.map(function(q){
    return [q.q,q.ar||'',q.o,q.a,q.hint||'',type==='u'?'mc':'st',S.stage];
  });
  var n=formattedQs.length, mx=Math.ceil(n*0.7);
  G={lv:idx+1,tier:0,n:n,T:15,qs:formattedQs,i:0,h:3,mx:mx,mhp:mx,earned:0,combo:0,ok:0,bad:[],left:15,done:false,currType:type,currIdx:idx,currSIdx:sIdx,currTitle:item.title};
  show();
};

/* تسجيل إتمام الوحدة/فصل القصة عند الفوز في endRound */
var _endRound140=endRound;
endRound=function(){
  if(G&&G.currType&&(G.mhp<=0||G.ok>=Math.ceil(G.n*0.5))){
    S.currDone=(S.currDone&&typeof S.currDone==='object')?S.currDone:{};
    var ck='c_'+S.stage+'_'+S.grade+'_'+(G.currType==='s'?('s'+(G.currSIdx||0)):'u')+'_'+(G.currIdx!==undefined?G.currIdx:(G.lv-1));
    S.currDone[ck]=1;
    save();
  }
  _endRound140();
  /* تحديث زر الإعادة ليمرر sIdx في حالة القصة الثانية */
  try{
    if(G&&G.currType==='s'&&(G.currSIdx||0)>0){
      var btns=app.querySelectorAll('button');
      btns.forEach(function(b){
        var oc=b.getAttribute('onclick')||'';
        if(oc.indexOf("startCurriculum('s'")>=0){
          b.setAttribute('onclick',"startCurriculum('s',"+(G.currIdx||0)+","+(G.currSIdx||0)+")");
        }
      });
    }
  }catch(e){}
};

/* تحديث getGradeCurrQs ليقرأ تلقائياً من الهيكل الديناميكي (الوحدات + كل القصص) */
getGradeCurrQs=function(st,gr){
  var out=[];
  for(var g=1;g<=gr;g++){
    var norm=currNormGrade(st,g);
    var weight=(g===gr)?2:1;
    for(var w=0;w<weight;w++){
      norm.units.forEach(function(u){
        (u.qs||[]).forEach(function(q){
          out.push([q.q,q.ar||'',q.o,q.a,q.hint||'','mc',st]);
        });
      });
      if(g===gr){
        norm.stories.forEach(function(so){
          so.chapters.forEach(function(ch){
            (ch.qs||[]).forEach(function(q){
              out.push([q.q,q.ar||'',q.o,q.a,q.hint||'','st',st]);
            });
          });
        });
      }
    }
  }
  if(st==='p'){
    if(gr>=1)out=out.concat(GRADE_FOUNDATION_Q.p1,GRADE_FOUNDATION_Q.p1);
    if(gr>=2)out=out.concat(GRADE_FOUNDATION_Q.p2,GRADE_FOUNDATION_Q.p2);
    if(gr>=3)out=out.concat(GRADE_FOUNDATION_Q.p3);
  }
  return out;
};

/* تحديث genClsQuestions (لبطولة حصة السنتر) ليدعم الهيكل الجديد والقصتين تلقائياً */
var _genClsQ140=genClsQuestions;
genClsQuestions=function(g,src,count){
  count=count||35;
  var st=g.stage||'m',gr=g.grade||1,pool=[];
  var norm=currNormGrade(st,gr);
  if(src!=='all'){
    if(src.charAt(0)==='u'){
      var u=norm.units[+src.slice(1)];
      if(u&&u.qs&&u.qs.length){
        pool=u.qs.map(function(q){return [q.q,q.ar||'',q.o,q.a,q.hint||'','mc',st]});
      }
    }else if(src.charAt(0)==='s'){
      var parts=src.slice(1).split('_');
      var sIdx=parts.length>1?+parts[0]:0;
      var chIdx=parts.length>1?+parts[1]:+parts[0];
      var so=norm.stories[sIdx]||norm.stories[0];
      var ch=so&&so.chapters[chIdx];
      if(ch&&ch.qs&&ch.qs.length){
        pool=ch.qs.map(function(q){return [q.q,q.ar||'',q.o,q.a,q.hint||'','st',st]});
      }
    }
  }
  if(pool.length)return shuffle(pool).slice(0,count);
  return _genClsQ140(g,src,count);
};
