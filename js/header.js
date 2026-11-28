/* সব পেজে একই হেডার, মেনু আর নিচের বার বসায়। পেজে শুধু css/header.css, js/config.js আর এই ফাইল যোগ করলেই চলবে। */
(function () {
  var S = window.SITE || {};
  var cur = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  var wa = S.whatsapp ? 'https://wa.me/' + String(S.whatsapp).replace(/\D/g, '') : 'contact.html';
  var tabs = [['index.html', 'HOME'], ['index.html#s3', 'SESSION 3'], ['index.html#audio', 'AUDIO'], ['index.html#singer', 'SINGER'], ['registration.html', 'REGISTRATION']];
  var menu = [['News.html', 'News'], ['registration.html', 'Registration'], ['song.html', 'গান অডিশন'], ['acting.html', 'অভিনয় অডিশন'], ['index.html#audio', 'New Songs'], ['about.html', 'About'], ['contact.html', 'Contact']];
  var I = {
    s: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    w: '<svg viewBox="0 0 24 24"><path d="M21 12a9 9 0 0 1-13.4 7.8L3 21l1.3-4.4A9 9 0 1 1 21 12Z"/></svg>',
    m: '<svg viewBox="0 0 24 24"><path d="M3 6h18M7 12h14M3 18h18"/></svg>',
    x: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    f: '<svg viewBox="0 0 24 24"><path d="M15 3h-2a4 4 0 0 0-4 4v3H6v4h3v7h4v-7h3l1-4h-4V7a1 1 0 0 1 1-1h2Z"/></svg>',
    t: '<svg viewBox="0 0 24 24"><path d="M14 3v11a4 4 0 1 1-4-4M14 3c0 3 2 5 5 5"/></svg>',
    y: '<svg viewBox="0 0 24 24"><rect x="3" y="6" width="18" height="12" rx="4"/><path d="m10 9.5 4 2.5-4 2.5Z"/></svg>',
    u: '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>',
    up: '<svg viewBox="0 0 24 24"><path d="m6 15 6-6 6 6"/></svg>'
  };
  function on(h) { return h.split('#')[0].toLowerCase() === cur && h.indexOf('#') < 0 ? ' class="on" aria-current="page"' : ''; }
  var top = document.createElement('div');
  top.className = 'stv-top'; top.setAttribute('role', 'banner');
  top.innerHTML = '<div class="stv-wrap"><div class="stv-bar">' +
    '<a class="stv-brand" href="index.html"><img src="' + (S.logo || '') + '" alt="" onerror="this.style.display=\'none\'"><span>SHADHARON <i>TV</i></span></a>' +
    '<button class="stv-ib" data-a="search" aria-label="সার্চ">' + I.s + '</button>' +
    '<a class="stv-ib stv-wa" href="' + wa + '" target="' + (S.whatsapp ? '_blank' : '_self') + '" rel="noopener" aria-label="WhatsApp">' + I.w + '</a>' +
    '<button class="stv-ib" data-a="menu" aria-label="মেনু">' + I.m + '</button></div>' +
    '<form class="stv-search" role="search"><input type="search" placeholder="নাম দিয়ে খুঁজুন..." aria-label="সার্চ"></form>' +
    '<nav class="stv-tabs" aria-label="প্রধান মেনু">' + tabs.map(function (t) { return '<a href="' + t[0] + '"' + on(t[0]) + '>' + t[1] + '</a>'; }).join('') + '</nav></div>';
  var dr = document.createElement('div');
  dr.className = 'stv-drawer';
  dr.innerHTML = '<div class="stv-bk"></div><nav aria-label="মেনু"><button class="stv-ib stv-x" data-a="close" aria-label="বন্ধ করুন">' + I.x + '</button>' +
    menu.map(function (m) { return '<a href="' + m[0] + '">' + m[1] + ' <span>›</span></a>'; }).join('') + '</nav>';
  var bt = document.createElement('div');
  bt.className = 'stv-bottom';
  bt.innerHTML = '<a class="stv-ib" href="' + (S.facebook || '#') + '" target="_blank" rel="noopener" aria-label="Facebook">' + I.f + '</a>' +
    '<a class="stv-ib" href="' + (S.tiktok || '#') + '" target="_blank" rel="noopener" aria-label="TikTok">' + I.t + '</a>' +
    '<button class="stv-up" data-a="up" aria-label="উপরে যান">' + I.up + '</button><span class="stv-gap"></span>' +
    '<a class="stv-ib" href="' + (S.youtube || '#') + '" target="_blank" rel="noopener" aria-label="YouTube">' + I.y + '</a>' +
    '<a class="stv-ib" href="contact.html" aria-label="যোগাযোগ">' + I.u + '</a>';

  function mount() {
    var b = document.body;
    b.insertBefore(top, b.firstChild); b.appendChild(dr); b.appendChild(bt);
    var padT = parseFloat(getComputedStyle(b).paddingTop) || 0, padB = parseFloat(getComputedStyle(b).paddingBottom) || 0;
    function fit() { b.style.paddingTop = (padT + top.offsetHeight) + 'px'; b.style.paddingBottom = (padB + 70) + 'px'; document.documentElement.style.scrollPaddingTop = top.offsetHeight + 8 + 'px'; }
    fit(); addEventListener('resize', fit);
    if (window.ResizeObserver) new ResizeObserver(fit).observe(top);
    var box = top.querySelector('.stv-search'), inp = box.querySelector('input');
    function filter() {
      var q = inp.value.trim().toLowerCase();
      [].forEach.call(document.querySelectorAll('.card'), function (c) { c.style.display = !q || c.textContent.toLowerCase().indexOf(q) > -1 ? '' : 'none'; });
    }
    document.addEventListener('click', function (e) {
      var a = e.target.closest('[data-a]'); if (a) {
        var k = a.getAttribute('data-a');
        if (k === 'menu') dr.classList.add('open');
        if (k === 'close') dr.classList.remove('open');
        if (k === 'search') { box.classList.toggle('show'); if (box.classList.contains('show')) inp.focus(); }
        if (k === 'up') scrollTo({ top: 0, behavior: 'smooth' });
      }
      if (e.target.classList.contains('stv-bk') || e.target.closest('.stv-drawer a')) dr.classList.remove('open');
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') dr.classList.remove('open'); });
    var onHome = !!document.getElementById('main-content');
    inp.addEventListener('input', function () { if (onHome) filter(); });
    box.addEventListener('submit', function (e) { e.preventDefault(); if (onHome) filter(); else location.href = 'index.html?q=' + encodeURIComponent(inp.value.trim()); });
    var q = new URLSearchParams(location.search).get('q');
    if (q && onHome) { box.classList.add('show'); inp.value = q; setTimeout(filter, 0); }
  }
  if (document.body) mount(); else document.addEventListener('DOMContentLoaded', mount);
})();
