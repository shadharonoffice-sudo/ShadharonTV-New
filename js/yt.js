/* YouTube Data API v3 সহায়ক: Playlist-এর নাম/ছবি/গানের সংখ্যা এবং সব গানের তালিকা আনে।
   হোম পেজ (home.js) আর playlist.html (playlist.js) দুটোই এটি ব্যবহার করে।
   Key বসাতে হয় js/config.js-এর ytKey ঘরে। */
(function () {
  var KEY = (window.SITE && window.SITE.ytKey) || '';        /* config.js থেকে API Key */
  var API = 'https://www.googleapis.com/youtube/v3/';
  var TTL = 30 * 60 * 1000;                                  /* ৩০ মিনিট ব্রাউজারে জমা থাকবে, যাতে বারবার API কোটা খরচ না হয় */
  var PRE = 'stv_yt_';

  /* লিংক থেকে Playlist ID বের করা (playlist?list=... বা watch?v=...&list=... দুটোই চলবে) */
  function id(u) { var m = (u || '').match(/[?&]list=([\w-]+)/); return m ? m[1] : ''; }
  /* লিংকে নির্দিষ্ট ভিডিও থাকলে তার ID (API Key না থাকলে ছবি আনার বিকল্প উপায়) */
  function vid(u) { var m = (u || '').match(/[?&]v=([\w-]{11})/) || (u || '').match(/youtu\.be\/([\w-]{11})/); return m ? m[1] : ''; }

  /* ব্রাউজারের localStorage-এ জমা রাখা/পড়া (ব্লক থাকলে চুপচাপ বাদ দেয়) */
  function rd(k) { try { var o = JSON.parse(localStorage.getItem(PRE + k)); if (o && Date.now() - o.t < TTL) return o.v; } catch (e) {} return null; }
  function wr(k, v) { try { localStorage.setItem(PRE + k, JSON.stringify({ t: Date.now(), v: v })); } catch (e) {} }

  /* API-তে অনুরোধ পাঠানো */
  function call(path, params) {
    var q = Object.keys(params).filter(function (k) { return params[k] !== '' && params[k] != null; })
      .map(function (k) { return k + '=' + encodeURIComponent(params[k]); }).join('&');
    return fetch(API + path + '?' + q + '&key=' + encodeURIComponent(KEY)).then(function (r) {
      return r.json().then(function (j) {
        if (!r.ok || j.error) throw new Error((j.error && j.error.message) || ('HTTP ' + r.status));
        return j;
      });
    });
  }

  /* সবচেয়ে বড় ছবি বেছে নেওয়া */
  function best(th) {
    th = th || {};
    var o = ['maxres', 'standard', 'high', 'medium', 'default'];
    for (var i = 0; i < o.length; i++) if (th[o[i]] && th[o[i]].url) return th[o[i]].url;
    return '';
  }

  /* একসাথে অনেক Playlist-এর তথ্য: { PLAYLIST_ID: {title, owner, cover, count} } */
  function metas(ids) {
    var out = {}, need = [];
    ids.forEach(function (x) { var c = rd('m_' + x); if (c) out[x] = c; else need.push(x); });
    if (!need.length || !KEY) return Promise.resolve(out);
    var parts = [];
    for (var i = 0; i < need.length; i += 50) parts.push(need.slice(i, i + 50));   /* API একবারে ৫০টি দেয় */
    return Promise.all(parts.map(function (ch) {
      return call('playlists', { part: 'snippet,contentDetails', id: ch.join(','), maxResults: 50 }).then(function (j) {
        (j.items || []).forEach(function (p) {
          var m = { title: p.snippet.title, owner: p.snippet.channelTitle, cover: best(p.snippet.thumbnails), count: p.contentDetails.itemCount };
          out[p.id] = m; wr('m_' + p.id, m);
        });
      });
    })).then(function () { return out; });
  }

  /* একটি Playlist-এর সব গান: [{id, title, img}] (প্রাইভেট/মুছে ফেলা ভিডিও বাদ) */
  function items(pid) {
    var c = rd('i_' + pid);
    if (c) return Promise.resolve(c);
    var list = [], pages = 0;
    function page(tok) {
      return call('playlistItems', { part: 'snippet,contentDetails', playlistId: pid, maxResults: 50, pageToken: tok || '' }).then(function (j) {
        (j.items || []).forEach(function (it) {
          var v = it.contentDetails && it.contentDetails.videoId, t = it.snippet && it.snippet.title;
          if (!v || !t || t === 'Private video' || t === 'Deleted video') return;
          list.push({ id: v, title: t, img: best(it.snippet.thumbnails) || ('https://i.ytimg.com/vi/' + v + '/mqdefault.jpg') });
        });
        if (j.nextPageToken && ++pages < 8) return page(j.nextPageToken);   /* সর্বোচ্চ ৪০০টি গান */
      });
    }
    return page('').then(function () { wr('i_' + pid, list); return list; });
  }

  /* YouTube IFrame Player API একবার লোড করা (দুই পেজেই কাজে লাগে) */
  var q = [], loading = false;
  function loadAPI(ok, fail) {
    if (window.YT && window.YT.Player) { ok(); return; }
    q.push(ok); if (loading) return; loading = true;
    var prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = function () { if (prev) try { prev(); } catch (e) {} q.splice(0).forEach(function (f) { f(); }); };
    var s = document.createElement('script'); s.src = 'https://www.youtube.com/iframe_api'; s.async = true;
    s.onerror = function () { loading = false; q = []; if (fail) fail(); };
    document.head.appendChild(s);
  }

  window.YTP = { key: KEY, hasKey: !!KEY, id: id, vid: vid, metas: metas, items: items, loadAPI: loadAPI };
})();
