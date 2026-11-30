/* সংবাদ-পেজের কাজ: লিংক কপি। post.html-এ (সংবাদ নিজের পেজ তৈরি হওয়ার আগে) সংবাদ নিজে এঁকে দেখায়। */
(function () {
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-copy]');
    if (!b) return;
    var url = b.getAttribute('data-copy'), old = b.textContent;
    var done = function () { b.textContent = 'কপি হয়েছে ✓'; setTimeout(function () { b.textContent = old; }, 1800); };
    if (navigator.clipboard) navigator.clipboard.writeText(url).then(done, function () { prompt('লিংক কপি করুন:', url); });
    else prompt('লিংক কপি করুন:', url);
  });

  var box = document.getElementById('post');
  if (!box || box.children.length) return;           // তৈরি-করা পেজে আবার আঁকার দরকার নেই

  var SITE = 'https://shadharontv.com';
  var esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var FB = "this.onerror=null;this.src='images/site/logo.webp'";
  var id = new URLSearchParams(location.search).get('id');

  function card(n) {
    return '<a class="card" href="news/' + (n.slug || n.id) + '.html"><div class="card-img"><img src="' + esc(n.image) + '" alt="" loading="lazy" decoding="async" onerror="' + FB + '"><span class="badge">' + esc(n.category) + '</span></div>' +
      '<div class="card-b"><h3>' + esc(n.title) + '</h3><p class="card-d">' + esc(n.date) + '</p></div></a>';
  }
  function show(n, items) {
    var url = SITE + '/news/' + (n.slug || n.id) + '.html', cat = n.category || '', m = n.meta_information || {};
    var bits = '<span>📅 ' + esc(n.date || 'সাম্প্রতিক') + '</span>';
    if (m.author) bits += '<span>✍ ' + esc(m.author) + (m.role ? ', ' + esc(m.role) : '') + '</span>';
    if (m.reading_time) bits += '<span>⏱ পড়তে ' + esc(m.reading_time) + '</span>';
    var words = (String(n.body || '').match(/\S+/g) || []).length;
    var srcHtml = (n.source && String(n.source).trim()) ? '<p class="post-src">সূত্র: ' + esc(String(n.source).trim()) + '</p>' : '';
    var pl = String(n.body || '').split(/\n+/).filter(function (p) { return p.trim(); }).map(function (p) { return '<p>' + esc(p.trim()) + '</p>'; });
    if (pl.length >= 3) pl.splice(2, 0, '<div class="ad-slot" data-ad="article-mid" data-words="' + words + '"></div>');   // বিজ্ঞাপনের জায়গা (js/ads.js ধরে নেয়)
    var paras = pl.join('');
    var share = '<div class="share"><span>শেয়ার করুন:</span>' +
      '<a class="sh fb" target="_blank" rel="noopener" href="https://www.facebook.com/sharer/sharer.php?u=' + esc(url) + '">Facebook</a>' +
      '<a class="sh wa" target="_blank" rel="noopener" href="https://wa.me/?text=' + encodeURIComponent(n.title + ' ' + url) + '">WhatsApp</a>' +
      '<button class="sh cp" type="button" data-copy="' + esc(url) + '">লিংক কপি</button></div>';
    var rev = items.slice().reverse().filter(function (x) { return x.id !== n.id; });
    var rel = rev.filter(function (x) { return x.category === cat; }).concat(rev.filter(function (x) { return x.category !== cat; })).slice(0, 4);
    box.innerHTML = '<nav class="crumbs"><a href="index.html">হোম</a><span>›</span><a href="News.html">সংবাদ</a><span>›</span><a href="News.html?cat=' + encodeURIComponent(cat) + '">' + esc(cat) + '</a></nav>' +
      '<article class="post"><a class="cat-tag" href="News.html?cat=' + encodeURIComponent(cat) + '">' + esc(cat) + '</a><h1>' + esc(n.title) + '</h1>' +
      (n.subtitle ? '<p class="sub">' + esc(n.subtitle) + '</p>' : '') + '<div class="meta">' + bits + '</div>' +
      '<figure><img src="' + esc(n.image) + '" alt="' + esc(n.title) + '" decoding="async" onerror="' + FB + '"></figure>' + share +
      '<div class="post-body">' + paras + '</div>' + srcHtml + share + '</article>' + '<div class="ad-slot" data-ad="article-end" data-words="' + words + '"></div>' +
      '<section class="related"><h2>আরও সংবাদ</h2><div class="rel-grid">' + rel.map(card).join('') + '</div></section>';
    document.title = n.title + ' | Shadharon TV';
    window.scrollTo(0, 0);
  }
  function fail() {
    box.innerHTML = '<div class="post" style="text-align:center"><h1>সংবাদটি পাওয়া যায়নি</h1><p class="sub">লিংকটি ভুল হতে পারে, অথবা সংবাদটি সরিয়ে ফেলা হয়েছে।</p><p><a class="sh fb" href="News.html">সব সংবাদ দেখুন</a></p></div>';
  }
  function get(u) { return fetch(u).then(function (r) { if (!r.ok) throw 0; return r.json(); }); }
  var raw = 'https://raw.githubusercontent.com/shadharonoffice-sudo/Shadharontv/main/data/news.json?v=' + Date.now();
  get(raw).catch(function () { return get('data/news.json'); }).then(function (list) {
    var items = list.map(function (x, i) { x.id = x.id != null ? x.id : i + 1; return x; });
    var n = items.filter(function (x) { return x.slug === id || String(x.id) === String(id); })[0];
    n ? show(n, items) : fail();
  }).catch(fail);
})();
