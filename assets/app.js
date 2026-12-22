const root = document.documentElement, $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
function lang(l, save) {
  root.lang = l; root.dir = l === 'ar' ? 'rtl' : 'ltr';
  const t = document.body.dataset; document.title = l === 'ar' ? t.tar : t.ten;
  $$('[data-ph-ar]').forEach(e => { e.placeholder = e.dataset[l === 'ar' ? 'phAr' : 'phEn']; e.setAttribute('aria-label', e.placeholder); });
  if (save) try { localStorage.setItem('iywa-lang', l); } catch {}
}
let saved = null; try { saved = localStorage.getItem('iywa-lang'); } catch {}
lang(location.hash === '#en' ? 'en' : location.hash === '#ar' ? 'ar' : saved === 'en' ? 'en' : 'ar');
addEventListener('hashchange', () => { if (location.hash === '#en' || location.hash === '#ar') lang(location.hash.slice(1), true); });
$$('[data-lang]').forEach(b => b.onclick = () => lang(root.lang === 'ar' ? 'en' : 'ar', true));

const bar = $('.top'); if (bar && $('.hero')) { const f = () => bar.classList.toggle('on', scrollY > 60); addEventListener('scroll', f, { passive: true }); f(); }

// Live links come from config.js. Until one is filled in, its button keeps the "coming soon" or email fallback.
const d = document.body.dataset, L = (window.IYWA_LINKS || {})[d.cc] || {};
$$('[data-link]').forEach(e => { const u = L[e.dataset.link]; if (!u) return; if (e.tagName === 'A') e.href = u; else { const a = document.createElement('a'); a.href = u; a.innerHTML = e.innerHTML; $$('small', a).forEach(s => s.remove()); e.replaceWith(a); } });

const ask = $('.ask');
if (ask) {
  const to = $('#to'), rep = $('.reply', ask);
  $$('.chips button', ask).forEach(b => b.onclick = () => { to.value = b.dataset[root.lang]; to.dispatchEvent(new Event('input', { bubbles: true })); to.focus(); });
  ask.onsubmit = e => {
    e.preventDefault(); if (L.book) { location.href = L.book; return; }
    const v = to.value.trim(); rep.replaceChildren();
    for (const [l, t] of [['ar', 'أيوه!' + (v ? ' إلى ' + v + '.' : '') + ' الحجز يفتح مع إطلاق التطبيق في ' + d.nar + '، قريباً.'], ['en', 'Aywa!' + (v ? ' To ' + v + '.' : '') + ' Booking opens when the app launches in ' + d.nen + '. Coming soon.']]) { const s = document.createElement('span'); s.lang = l; s.textContent = t; rep.append(s); }
  };
}
const tabs = $$('.steps button');
tabs.forEach((b, i) => b.onclick = () => { tabs.forEach((x, j) => x.setAttribute('aria-selected', i === j)); $$('.pg').forEach((p, j) => p.classList.toggle('on', i === j)); });

const f = $('.form');
if (f) f.onsubmit = e => {
  e.preventDefault(); const en = root.lang === 'en', q = new FormData(f), to = f.dataset.to;
  const what = q.get('what') === 'data' ? (en ? 'Delete some of my data, keep my account' : 'حذف جزء من بياناتي مع إبقاء حسابي') : (en ? 'Delete my account and its data' : 'حذف حسابي وبياناته');
  const app = q.get('app') === 'driver' ? 'IYWA Driver' : 'IYWA', sub = (en ? 'Account deletion request' : 'طلب حذف حساب') + ' - ' + app;
  const body = (en ? 'Request: ' : 'الطلب: ') + what + '\n' + (en ? 'App: ' : 'التطبيق: ') + app + '\n' + (en ? 'Registered phone: ' : 'رقم الهاتف المسجّل: ') + q.get('phone');
  const o = $('output', f); o.className = 'on'; o.textContent = (en ? 'Your request is not sent yet. Send this email from your mail app to ' : 'طلبك لم يُرسل بعد. أرسل هذه الرسالة من بريدك إلى ') + to + '\n\n' + sub + '\n' + body;
  location.href = 'mailto:' + to + '?subject=' + encodeURIComponent(sub) + '&body=' + encodeURIComponent(body);
};
