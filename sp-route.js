/* ============================================================
   sp-route.js — PC 版とスマホ版 (/sp) の振り分け (2026-12-02)
   - 幅 640px 以下で PC 版を開いたら /sp の同じページへ
   - 641px 以上で /sp を開いたら PC 版の同じページへ
   - 「PC 版で見る」(data-sp-pc) を押した人は、以後スマホでも PC 版のまま。
     その人には PC 版のフッターの上に「スマホ版で見る」を出す
   head の先頭で同期的に読む (表示の前に移るため)
   ============================================================ */
(function () {
  'use strict';
  var KEY = 'luma_view';
  var p = location.pathname;
  var onSp = p === '/sp' || p.indexOf('/sp/') === 0;
  var narrow = !!(window.matchMedia && window.matchMedia('(max-width: 640px)').matches);
  var pref = null;
  try { pref = localStorage.getItem(KEY); } catch (e) {}
  var rest = location.search + location.hash;
  var toSp = function (path) { return '/sp' + (path === '/' ? '/' : path); };
  var toPc = function (path) { return path.replace(/^\/sp(?=\/|$)/, '') || '/'; };

  if (!onSp && narrow && pref !== 'pc') { location.replace(toSp(p) + rest); return; }
  if (onSp && !narrow) { location.replace(toPc(p) + rest); return; }

  document.addEventListener('click', function (e) {
    var t = e.target && e.target.closest ? e.target : null;
    if (!t) return;
    try {
      if (t.closest('[data-sp-pc]')) localStorage.setItem(KEY, 'pc');
      if (t.closest('[data-sp-sp]')) localStorage.removeItem(KEY);
    } catch (err) {}
  });

  if (!onSp && narrow && pref === 'pc') {
    document.addEventListener('DOMContentLoaded', function () {
      var en = (document.documentElement.lang || '').indexOf('en') === 0;
      var a = document.createElement('a');
      a.href = toSp(p);
      a.setAttribute('data-sp-sp', '');
      a.textContent = en ? 'View the mobile site' : 'スマートフォン版で見る';
      a.style.cssText = 'display:block;margin:16px;padding:12px;border:1px solid #1565C0;border-radius:10px;' +
        'background:#FFFFFF;color:#1565C0;font-weight:700;text-align:center;text-decoration:none';
      var f = document.querySelector('footer');
      if (f) f.parentNode.insertBefore(a, f); else document.body.appendChild(a);
    });
  }
})();
