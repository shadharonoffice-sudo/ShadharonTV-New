/* playlist.html-এর কাজ: লিংকের ?list=ID থেকে Playlist আনে, নিজস্ব ডিজাইনের প্লেয়ারে গান চালায়।
   গানের তালিকা আসে YouTube Data API থেকে (js/yt.js), প্লেয়ার YouTube-এর অনুমোদিত Embedded Player (IFrame API)।
   Playlist-এর নাম/শিল্পীর নাম js/data.js-এ দেওয়া থাকলে সেটাই দেখায়, না থাকলে YouTube থেকে নেয়। */
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function bn(n) { try { return Number(n).toLocaleString('bn-BD'); } catch (e) { return String(n); } }   /* বাংলা সংখ্যা */
  function bg(node, u) { if (u) node.style.backgroundImage = 'url("' + String(u).replace(/"/g, '%22') + '")'; }
  function thumb(v) { return 'https://i.ytimg.com/vi/' + v + '/hqdefault.jpg'; }
  function fmt(s) { s = Math.max(0, Math.floor(s || 0)); var m = Math.floor(s / 60), x = s % 60; return m + ':' + (x < 10 ? '0' : '') + x; }
  function toast(m) { var t = el('div', 'toast', m); document.body.appendChild(t); setTimeout(function () { t.remove(); }, 3200); }

  /* ফিক্সড হেডারের উচ্চতা মেপে CSS-এ দেওয়া (প্লেয়ার হেডারের নিচে আটকে থাকার জন্য) */
  function setHH() { var h = $('.stv-top'); if (h) document.documentElement.style.setProperty('--hh', h.offsetHeight + 'px'); }
  setHH(); addEventListener('resize', setHH); addEventListener('load', setHH);
  if (window.ResizeObserver && $('.stv-top')) new ResizeObserver(setHH).observe($('.stv-top'));

  /* ত্রুটির পাতা দেখানো */
  function fail(h, p) {
    $('#plh').hidden = true; $('#plmain').hidden = true;
    $('#plerrh').textContent = h; $('#plerrp').textContent = p || '';
    $('#plerr').hidden = false; document.title = h + ' | Shadharon TV';
  }

  /* ---- ১. কোন Playlist? ---- */
  var pid = new URLSearchParams(location.search).get('list') || '';
  if (!/^[\w-]{10,64}$/.test(pid)) { fail('কোনো Playlist বাছা হয়নি', 'হোম পেজের Top Play list থেকে একটি Playlist বেছে নিন।'); return; }

  /* data.js-এ এই Playlist-এর নাম ও শিল্পীর নাম দেওয়া থাকলে নেওয়া */
  var info = { name: '', desc: '' };
  ((window.DATA && DATA.sections) || []).forEach(function (s) {
    if (s.type !== 'playlist') return;
    (s.items || []).concat(s.items2 || []).forEach(function (it) { if (YTP.id(it.yt) === pid) { info.name = it.name || ''; info.desc = it.desc || ''; } });
  });

  var tracks = [], cur = 0, owner = info.desc, title = info.name || 'Playlist';
  var meta = null, pl = null, ready = false, pending = null, errs = 0, tick = null, pop = false, fb = false;
  var rows = [], box, bp, bpv, bnx, rg, tm, bm, bf, poster, auto = $('#autonext');

  /* ---- ২. ওপরের ব্যানার (আগে যা জানা আছে তাই দিয়ে, পরে ছবি/সংখ্যা বসে) ---- */
  function paintHead() {
    $('#plh').hidden = false; $('#plmain').hidden = false;
    $('#pltitle').textContent = title; $('#plown').textContent = owner;
    $('#plown').hidden = !owner;
    document.title = title + ' | Shadharon TV';
    var cv = (meta && meta.cover) || (tracks[0] && thumb(tracks[0].id)) || '';
    if (cv) { bg($('#plcover'), cv); bg($('#plbg'), cv); }
    $('#plnum').textContent = tracks.length ? 'মোট ' + bn(tracks.length) + ' টি গান' : (fb ? 'গান গোনা হচ্ছে…' : '');
    $('#lcount').textContent = tracks.length ? '(' + bn(tracks.length) + ')' : '';
  }
  paintHead();

  /* ---- ৩. গানের তালিকা ---- */
  var songs = $('#songs');
  function skeleton() { for (var i = 0; i < 6; i++) songs.appendChild(el('div', 'sk')); }
  skeleton();
  var PLAYSVG = '<svg viewBox="0 0 24 24"><path d="M6 4l14 8-14 8z"/></svg>';
  function renderSongs() {
    songs.innerHTML = ''; rows = [];
    tracks.forEach(function (t, i) {
      var r = el('button', 'card song'); r.type = 'button'; r.setAttribute('aria-label', t.title + ' চালান');
      var n = el('div', 'n'); n.appendChild(el('span', '', String(i + 1)));
      var eq = el('div', 'eq'); eq.innerHTML = '<i></i><i></i><i></i>'; n.appendChild(eq);
      var th = el('div', 'th'); bg(th, t.img);
      var tx = el('div', 'tx'); tx.appendChild(el('b', '', t.title)); tx.appendChild(el('span', '', owner));
      var pb = el('div', 'pb'); pb.innerHTML = PLAYSVG;
      [n, th, tx, pb].forEach(function (x) { r.appendChild(x); });
      r.onclick = function () { setTrack(i, true); };
      songs.appendChild(r); rows.push(r);
    });
    paint();
  }
  /* এই Playlist-এর ভেতরে গান খোঁজা (নাম বা শিল্পীর নাম) */
  $('#lq').addEventListener('input', function () {
    var q = this.value.trim().toLowerCase(), any = false;
    rows.forEach(function (r) { var ok = !q || r.textContent.toLowerCase().indexOf(q) > -1; r.style.display = ok ? '' : 'none'; if (ok) any = true; });
    $('#lnone').hidden = any || !rows.length;
  });

  /* চলতি গান অনুযায়ী পুরো পেজের চিহ্ন/লেখা বদলানো */
  function paint() {
    var t = tracks[cur]; if (!t) return;
    rows.forEach(function (r, i) { r.classList.toggle('on', i === cur); if (i !== cur) r.classList.remove('run'); });
    $('#notitle').textContent = t.title; $('#noown').textContent = owner;
    $('#nopos').textContent = bn(cur + 1) + ' / ' + bn(tracks.length);
    if (poster) bg(poster, thumb(t.id));
    if (bp) { bpv.disabled = cur <= 0; bnx.disabled = cur >= tracks.length - 1; }
    /* কম্পিউটারে তালিকা নিজের ভেতরে স্ক্রল করে চলতি গান দেখায় */
    var r = rows[cur];
    if (r && /auto|scroll/.test(getComputedStyle(songs).overflowY)) {
      if (r.offsetTop < songs.scrollTop || r.offsetTop + r.offsetHeight > songs.scrollTop + songs.clientHeight) songs.scrollTo({ top: Math.max(0, r.offsetTop - 8), behavior: 'smooth' });
    }
    if ('mediaSession' in navigator && window.MediaMetadata) {
      try { navigator.mediaSession.metadata = new MediaMetadata({ title: t.title, artist: owner, album: title, artwork: [{ src: t.img }] }); } catch (e) {}
    }
  }

  /* ---- ৪. প্লেয়ার ---- */
  var ICON = {
    play: '<svg viewBox="0 0 24 24"><path d="M6 4l14 8-14 8z" style="fill:currentColor;stroke:none"/></svg>',
    pause: '<svg viewBox="0 0 24 24"><path d="M7 5v14M17 5v14"/></svg>',
    prev: '<svg viewBox="0 0 24 24"><path d="M6 5v14"/><path d="M19 5 9 12l10 7z" style="fill:currentColor"/></svg>',
    next: '<svg viewBox="0 0 24 24"><path d="M18 5v14"/><path d="M5 5l10 7-10 7z" style="fill:currentColor"/></svg>',
    vol: '<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9zM16.5 8.5a5 5 0 0 1 0 7"/></svg>',
    mute: '<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9zM17 9l4 6M21 9l-4 6"/></svg>',
    full: '<svg viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',
    exit: '<svg viewBox="0 0 24 24"><path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/></svg>'
  };
  function btn(label, html, cls) { var b = el('button', 'cb' + (cls ? ' ' + cls : '')); b.type = 'button'; b.setAttribute('aria-label', label); b.innerHTML = html; return b; }

  function buildPlayer() {
    box = el('div', 'vbox idle'); $('#pbox').appendChild(box);
    var host = el('div', 'yt'), yh = el('div'); host.appendChild(yh);
    var shield = el('div', 'shield');                             /* YouTube-এর হোভার/লিংক ঢেকে রাখে; চাপলে প্লে/পজ */
    poster = el('div', 'poster'); var big = el('div', 'bigp'); big.innerHTML = ICON.play; poster.appendChild(big);
    var ld = el('div', 'ld'); ld.innerHTML = '<i></i>';
    var bar = el('div', 'ctl');
    bpv = btn('আগের গান', ICON.prev); bp = btn('প্লে/পজ', ICON.play); bnx = btn('পরের গান', ICON.next);
    tm = el('span', 'tm', '0:00 / 0:00');
    rg = document.createElement('input'); rg.type = 'range'; rg.min = 0; rg.max = 1000; rg.value = 0; rg.className = 'seek'; rg.setAttribute('aria-label', 'সিক');
    bm = btn('সাউন্ড', ICON.vol, 'vv'); bf = btn('ফুলস্ক্রিন', ICON.full);
    [bpv, bp, bnx, tm, rg, bm, bf].forEach(function (x) { bar.appendChild(x); });
    [host, shield, poster, ld, bar].forEach(function (x) { box.appendChild(x); });

    bpv.onclick = prev; bnx.onclick = next; bp.onclick = toggle; shield.onclick = toggle; poster.onclick = toggle;
    rg.oninput = function () { pop = true; rg.style.setProperty('--p', rg.value / 10 + '%'); };
    rg.onchange = function () { if (ready) pl.seekTo((pl.getDuration() || 0) * rg.value / 1000, true); pop = false; sync(); };
    bm.onclick = function () { if (!ready) return; if (pl.isMuted()) { pl.unMute(); bm.innerHTML = ICON.vol; } else { pl.mute(); bm.innerHTML = ICON.mute; } };

    /* ফুলস্ক্রিন: যেখানে আসল ফুলস্ক্রিন নেই (iPhone) সেখানে পুরো স্ক্রিন জুড়ে দেখানো */
    function inFs() { return box.classList.contains('fs') || document.fullscreenElement === box || document.webkitFullscreenElement === box; }
    function exitFs() {
      if (document.fullscreenElement === box && document.exitFullscreen) document.exitFullscreen();
      else if (document.webkitFullscreenElement === box && document.webkitExitFullscreen) document.webkitExitFullscreen();
      box.classList.remove('fs'); document.documentElement.classList.remove('vfs'); bf.innerHTML = ICON.full;
    }
    bf.onclick = function () {
      if (inFs()) { exitFs(); return; }
      function soft() { box.classList.add('fs'); document.documentElement.classList.add('vfs'); bf.innerHTML = ICON.exit; }
      var rq = box.requestFullscreen || box.webkitRequestFullscreen;
      if (rq) { try { var r = rq.call(box); if (r && r.then) r.then(function () { bf.innerHTML = ICON.exit; }, soft); else bf.innerHTML = ICON.exit; return; } catch (e) {} }
      soft();
    };
    document.addEventListener('fullscreenchange', function () { if (!document.fullscreenElement && !box.classList.contains('fs')) bf.innerHTML = ICON.full; });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && box.classList.contains('fs')) exitFs(); });

    /* ফোনের লক-স্ক্রিন/হেডফোনের আগে-পরে বোতাম */
    if ('mediaSession' in navigator) { try { navigator.mediaSession.setActionHandler('previoustrack', prev); navigator.mediaSession.setActionHandler('nexttrack', next); } catch (e) {} }

    YTP.loadAPI(function () {
      var v = { autoplay: 0, controls: 0, modestbranding: 1, rel: 0, iv_load_policy: 3, playsinline: 1, fs: 0, disablekb: 1, cc_load_policy: 0, enablejsapi: 1, origin: location.origin };
      var cfg = { host: 'https://www.youtube-nocookie.com', width: '100%', height: '100%', playerVars: v, events: { onReady: onReady, onStateChange: onState, onError: onErr } };
      if (fb) { v.listType = 'playlist'; v.list = pid; } else cfg.videoId = tracks[cur].id;
      pl = new YT.Player(yh, cfg);
    }, function () { fail('ভিডিও প্লেয়ার লোড হয়নি', 'ইন্টারনেট সংযোগ দেখে পেজটি রিফ্রেশ করুন।'); });
    paint();
  }

  function onReady() {
    ready = true;
    if (fb) { getIds(0); }
    else if (pending) { var p = pending; pending = null; setTrack(p.i, p.play); }
    tick = setInterval(sync, 300);
  }
  /* API Key ছাড়া চললে: Playlist-এর ভিডিও ID প্লেয়ার থেকেই নেওয়া (নাম ছাড়া, "গান ১, গান ২…") */
  function getIds(n) {
    var ids = pl.getPlaylist && pl.getPlaylist();
    if (ids && ids.length) {
      tracks = ids.map(function (v, i) { return { id: v, title: 'গান ' + bn(i + 1), img: 'https://i.ytimg.com/vi/' + v + '/mqdefault.jpg' }; });
      cur = 0; paintHead(); renderSongs();
      if (pending) { var p = pending; pending = null; setTrack(p.i, p.play); } else pl.cueVideoById(tracks[0].id);   /* এরপর থেকে নিজের নিয়মে চলে */
      return;
    }
    if (n < 14) setTimeout(function () { getIds(n + 1); }, 500); else fail('গান আনা যায়নি', 'Playlist-টি প্রাইভেট হতে পারে, অথবা লিংক ভুল।');
  }

  function setTrack(i, play) {
    if (i < 0 || (tracks.length && i >= tracks.length)) return;
    cur = i; paint();
    if (!ready || !tracks[i]) { pending = { i: i, play: play }; return; }
    if (play) { box.classList.remove('idle'); pl.loadVideoById(tracks[i].id); }
    else { box.classList.add('idle'); pl.cueVideoById(tracks[i].id); }
    box.classList.add('wait'); sync();
  }
  function prev() { if (cur > 0) setTrack(cur - 1, true); }
  function next() { if (cur < tracks.length - 1) setTrack(cur + 1, true); }
  function toggle() {
    if (!ready || !tracks.length) return;
    var s = pl.getPlayerState();
    if (s === 1 || s === 3) pl.pauseVideo();
    else { box.classList.remove('idle'); if (s === 0) pl.seekTo(0, true); pl.playVideo(); }
    setTimeout(sync, 80);
  }
  function onState(e) {
    if (e.data === 1) errs = 0;
    if (e.data === 0) {                                    /* গান শেষ */
      if (auto.checked && cur < tracks.length - 1) setTrack(cur + 1, true);
      else if (auto.checked) setTrack(0, false);          /* Playlist শেষ: প্রথম গানে ফিরে থামে */
      else setTrack(cur, false);
      return;
    }
    sync();
  }
  function onErr() {                                       /* এমবেড বন্ধ/মুছে ফেলা ভিডিও: পরেরটিতে চলে যায় */
    toast('এই গানটি এখানে চালানো যায়নি' + (cur < tracks.length - 1 ? ', পরেরটি চালু হচ্ছে…' : ''));
    errs++;
    if (errs < tracks.length && cur < tracks.length - 1) setTimeout(function () { setTrack(cur + 1, true); }, 900);
    else setTrack(cur, false);
  }
  /* প্রতি ০.৩ সেকেন্ডে বোতাম, সময় ও স্লাইডার মিলিয়ে নেওয়া */
  function sync() {
    if (!ready || !pl.getPlayerState) return;
    var s = pl.getPlayerState(), d = pl.getDuration() || 0, c = pl.getCurrentTime() || 0, playing = s === 1 || s === 3;
    box.classList.toggle('paused', !playing); box.classList.toggle('wait', s === 3 || s === -1);
    bp.innerHTML = playing ? ICON.pause : ICON.play;
    if (rows[cur]) rows[cur].classList.toggle('run', s === 1);
    if (!pop) { rg.value = d ? Math.round(c / d * 1000) : 0; rg.style.setProperty('--p', (d ? c / d * 100 : 0) + '%'); }
    tm.textContent = fmt(c) + ' / ' + fmt(d);
  }

  /* ব্যানারের Play বোতাম ও কভারে চাপলে প্রথম গান থেকে চালু */
  function playAll() { if (!tracks.length && !fb) return; setTrack(0, true); $('#plmain').scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  $('#plplay').onclick = playAll; $('#plcover').onclick = playAll;

  /* ---- ৫. শুরু: API থেকে তথ্য আনা; ব্যর্থ হলে বা Key না থাকলে প্লেয়ার থেকেই তালিকা ---- */
  function begin() { renderSongs(); paintHead(); buildPlayer(); }
  if (YTP.hasKey) {
    Promise.all([YTP.metas([pid]), YTP.items(pid)]).then(function (r) {
      meta = r[0][pid] || null; tracks = r[1] || [];
      if (!tracks.length) throw new Error('empty');
      if (!info.name && meta) title = meta.title;
      if (!owner && meta) owner = meta.owner;
      begin();
    }).catch(function (e) {
      console.warn('YouTube API থেকে তথ্য আনা যায়নি:', e && e.message);
      if (e && e.message === 'empty') { fail('এই Playlist-এ কোনো গান নেই', 'Playlist-টি প্রাইভেট বা খালি হতে পারে।'); return; }
      toast('Playlist-এর নাম/ছবি আনা যায়নি, সংক্ষিপ্ত তালিকা দেখানো হচ্ছে');
      fb = true; songs.innerHTML = ''; buildPlayer();
    });
  } else {
    console.warn('js/config.js-এ ytKey না থাকায় নাম ও ছবি ছাড়া চালানো হচ্ছে');
    fb = true; songs.innerHTML = ''; buildPlayer();
  }
})();
