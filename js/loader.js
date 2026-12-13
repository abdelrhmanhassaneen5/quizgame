/* ==========================================================================
   v14.4.2 — محمّل ملفات المنهج المنفصلة لكل صف تلقائياً (Smart Grade Loader)
   يحاول تحميل data/curriculum_{stage}{grade}.js أولاً، وإذا لم يجده يعود إلى
   curriculum_{stage}{grade}.js في المجلد الرئيسي لضمان التوافق التام.
   ========================================================================== */
var CURR_FILES_STATE = {};

function loadGradeCurr(st, gr, cb) {
  st = st || S.stage;
  gr = Number(gr || S.grade || 0);
  if (!st || !gr) { if (cb) cb(false); return; }
  var key = st + String(gr);
  var state = CURR_FILES_STATE[key];
  if (state === 'ok') { if (cb) cb(true); return; }
  if (state === 'err') { if (cb) cb(false); return; }
  if (Array.isArray(state)) {
    if (cb) state.push(cb);
    return;
  }
  CURR_FILES_STATE[key] = cb ? [cb] : [];

  function finish(ok) {
    var cbs = Array.isArray(CURR_FILES_STATE[key]) ? CURR_FILES_STATE[key] : [];
    CURR_FILES_STATE[key] = ok ? 'ok' : 'err';
    cbs.forEach(function (fn) { try { fn(ok); } catch (e) {} });
  }

  function tryLoad(src, onFail) {
    var sc = document.createElement('script');
    sc.src = src + '?v=14.4.2';
    sc.async = true;
    sc.onload = function () { finish(true); };
    sc.onerror = function () { if (onFail) onFail(); else finish(false); };
    document.head.appendChild(sc);
  }

  tryLoad('data/curriculum_' + key + '.js', function () {
    tryLoad('curriculum_' + key + '.js', function () { finish(false); });
  });
}

/* ربط المحمّل بشاشة المنهج وتغيير الصف */
var _curr1402 = curriculum;
curriculum = function (stTab) {
  var key = (S.stage || '') + String(S.grade || '');
  var st = CURR_FILES_STATE[key];
  if (S.stage && S.grade && st !== 'ok' && st !== 'err') {
    app.classList.remove('fade-in'); void app.offsetWidth; app.classList.add('fade-in');
    app.innerHTML = '<div class="hd"><h1>تدريبات المنهج والبطاقات الذكية 📚</h1><div>' + stgLbl() + ' • الصف ' + gName() + '</div></div>' +
      '<div class="card" style="text-align:center;font-weight:900;padding:24px">جاري تحميل منهج الصف... ⏳</div>';
    loadGradeCurr(S.stage, S.grade, function () { _curr1402(stTab); });
    return;
  }
  _curr1402(stTab);
};

var _setGrade1402 = setGrade;
setGrade = function (g) {
  loadGradeCurr(S.stage, g);
  _setGrade1402(g);
};

/* تحميل منهج الصف الحالي تلقائياً في الخلفية فور فتح المنصة */
if (S.stage && S.grade) { loadGradeCurr(S.stage, S.grade); }
if (S.stage && S.grade && S.nick && !RQ) { try { home(); } catch (e) {} }
