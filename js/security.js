(function(){
'use strict';
function isAdm(){try{return typeof isCloudAdmin==='function'&&isCloudAdmin()}catch(e){return false}}

/* ١) دخول لوحة المستر بحساب Google فقط (بدلاً من رقم سري مكتوب في الكود) */
try{
  tPinScr=function(){
    if(isAdm()){T_AUTH=true;syncGrpsFromCloud(function(){tPanelScr()});return}
    T_AUTH=false;
    app.classList.remove('fade-in');void app.offsetWidth;app.classList.add('fade-in');
    app.innerHTML='<div class="hd" style="background:linear-gradient(135deg,#2F5F5A,#1B3B38);border-color:#FFD700"><h1>لوحة تحكم المستر 🔐🏫</h1><div>الدخول بحساب Google الخاص بالمستر فقط</div></div>'+
      '<div id="tLoginGate" class="card" style="text-align:center;padding:16px">'+misterImg('c',64)+
        '<div style="font-weight:900;font-size:15px;margin:8px 0">سجّل دخولك بحساب المستر لفتح اللوحة:</div>'+
        adminAuthCardHtml()+
      '</div><div class="sp"></div><button class="btn t" onclick="home()">رجوع للرئيسية</button>';
  };
  var _panel0=tPanelScr;
  tPanelScr=function(){
    if(T_AUTH&&!isAdm())T_AUTH=false;   /* لا يكفي تغيير المتغير من الكونسول: يلزم حساب Google */
    return _panel0.apply(this,arguments);
  };
  var _auth0=window.onAdminAuthChange;
  window.onAdminAuthChange=function(){
    if(_auth0)_auth0.apply(this,arguments);
    try{
      if(isAdm()){
        if(document.getElementById('tLoginGate'))tPinScr();            /* دخل الآن: افتح اللوحة */
      }else if(T_AUTH){
        T_AUTH=false;
        if(app.querySelector('.adm-grid'))tPinScr();                    /* خرج: اقفل اللوحة */
      }
    }catch(e){}
  };
}catch(e){console.warn('sec: gate',e)}

/* ٢) تشديد قبول الأسماء (تُضاف إلى فحص الأرقام والروابط الموجود) */
try{
  var norm=function(v){return String(v).toLowerCase().replace(/[ً-ٟـ]/g,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه')};
  /* قائمة بداية: كلمات تُرفض كاسم كامل أو كجزء منه. وسّعها حسب ما تلاحظه. */
  var TOKENS=['كلب','حمار','غبي','حيوان','خنزير','زباله','قذر','عرص','sex','xxx','ass','gay'];
  var PARTS=['شرموط','منيوك','متناك','خول','porn','fuck','shit','bitch','dick'];
  var _nick0=nickErr;
  nickErr=function(v){
    var e=_nick0(v);if(e)return e;
    var n=norm(v),flat=n.replace(/[\s._\-*]+/g,'');
    if(/(.)\1{4,}/.test(flat))return 'الاسم فيه حروف مكررة كتير، اكتب اسم عادي';
    if(/مستر|ادمن|admin|teacher|المدرس/.test(flat))return 'الاسم ده محجوز للمستر، اختار اسم تاني';
    var toks=n.split(/[\s._\-*]+/);
    for(var i=0;i<toks.length;i++)if(TOKENS.indexOf(toks[i])>=0)return 'اختار اسم مناسب يا بطل';
    for(var j=0;j<PARTS.length;j++)if(flat.indexOf(PARTS[j])>=0)return 'اختار اسم مناسب يا بطل';
    return '';
  };
}catch(e){console.warn('sec: nick',e)}
})();
