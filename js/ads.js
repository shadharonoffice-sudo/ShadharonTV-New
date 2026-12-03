/* =====================================================================
   SHADHARON TV – Google AdSense / Google Ads কন্ট্রোল ফাইল
   ---------------------------------------------------------------------
   গুগল বিজ্ঞাপনের সব কিছু শুধু এই একটি ফাইল থেকে চলে (analytics.js-এর মতো)।
   অন্য কোনো পেজ/ফাইল খুলতে হবে না। নিচের CONFIG বদলালেই পুরো সাইটে বদলায়।

   ১) চালু করার সহজ নিয়ম (মাত্র একটা কাজ):
      AdSense → Ads → By ad unit → "Display ads" (Responsive) ইউনিট বানান।
      ইউনিটের পুরো কোডটা (<ins class="adsbygoogle" ... ></ins> সহ) কপি করুন।
      নিচে  'default': ``  এর দুই ব্যাকটিক ( ` ) চিহ্নের ভেতরে পুরো কোডটাই পেস্ট করুন। (ব্যাকটিক = কিবোর্ডে ~ বোতামের নিচের চিহ্ন)
      শুধু slot নম্বর দিলেও চলবে, যেমন  'default': '1234567890'
      ব্যস! পুরো সাইটের সব জায়গায় বিজ্ঞাপন চলে আসবে। আর কিছু করতে হবে না।
   ২) আলাদা জায়গায় আলাদা ইউনিট চাইলে slots-এ সেই জায়গার নামের পাশে কোড/নম্বর দিন।
      (খালি থাকলে default ব্যবহার হয়।)
   ৩) ছোট লেখার (minArticleWords-এর কম শব্দ) সংবাদে বিজ্ঞাপন আসে না। কোনো এক জায়গার বিজ্ঞাপন বন্ধ: off: ['home-2'] লিখুন। সব বন্ধ: enabled: false
   ৪) নিজে পরীক্ষা করতে: testMode: true দিন (টেস্ট বিজ্ঞাপন আসবে, অ্যাকাউন্ট নিরাপদ)।
      পরীক্ষা শেষে অবশ্যই আবার false করুন।
   ৫) যেকোনো পেজের যেকোনো জায়গায় নতুন বিজ্ঞাপন বসাতে শুধু এই এক লাইন সেখানে লিখুন:
         <div class="ad-slot" data-ad="default"></div>
      (পেজে অবশ্যই ads.js থাকতে হবে এবং data-noads থাকলে চলবে না।)

   জায়গার নাম:
      home-1, home-2        হোম পেজে সেকশনের মাঝে (কত নম্বর সেকশনের পর, নিচে homeAfter-এ)
      news-top, news-bottom News.html-এ (ওপরে হিরোর পর / নিচে)
      article-mid           প্রতিটি সংবাদের লেখার ভেতরে (২য় অনুচ্ছেদের পর, লেখা ৩ অনুচ্ছেদের কম হলে আসে না)
      article-end           প্রতিটি সংবাদের শেষে ("আরও সংবাদ"-এর আগে)

   যে পেজে বিজ্ঞাপন চাই না (registration, about, contact, privacy, terms, 404 ইত্যাদি)
   সেখানে এই ফাইল data-noads দিয়ে বসানো: <script src="js/ads.js" data-noads defer></script>
   নতুন পেজ বানালে: বিজ্ঞাপন চাইলে data-noads ছাড়া, না চাইলে data-noads দিয়ে বসান।

   গুরুত্বপূর্ণ নিয়ম (AdSense পলিসি):
      - নিজে বা পরিবারের কেউ নিজের বিজ্ঞাপনে ক্লিক করবেন না।
      - কাউকে ক্লিক করতে বলবেন না। বিজ্ঞাপন অন্য বোতামের গায়ে লাগিয়ে দেবেন না।
      - একটি পেজে ৩-৪টির বেশি বিজ্ঞাপন রাখবেন না।
   ===================================================================== */
(function () {
  'use strict';

  var CONFIG = {
    /* সব বিজ্ঞাপন একসাথে চালু/বন্ধ */
    enabled: true,

    /* আপনার AdSense Publisher ID (ca-pub-...) */
    client: 'ca-pub-3306466653903424',

    /* true = টেস্ট বিজ্ঞাপন। চালু অবস্থায় (লাইভ সাইটে) সবসময় false রাখুন */
    testMode: false,

    /* শুধু এই ডোমেইনগুলোতে বিজ্ঞাপন চলবে (নিজের কম্পিউটারে ফাইল খুলে পরীক্ষায় ভুল ইমপ্রেশন ঠেকাতে) */
    hosts: ['shadharontv.com', 'www.shadharontv.com'],

    /* Ad unit-এর slot নম্বর। default খালি থাকলে এবং নির্দিষ্ট জায়গাও খালি থাকলে ওই জায়গায় কিছু আসে না */
    slots: {
      'default': `3933420151`,        // <-- এখানে আপনার ad unit-এর পুরো কোড (দুই ব্যাকটিকের ভেতরে) বা শুধু slot নম্বর বসান
      'home-1': '3933420151',
      'home-2': '3933420151',
      'news-top': '1682039216',
      'news-bottom': '5759216723',
      'article-mid': '2779498463',
      'article-end': '1709959375'
    },

    /* বন্ধ রাখতে চাওয়া জায়গার নাম, যেমন: ['home-2', 'news-top'] */
    off: [],

    /* হোম পেজে কোন সেকশনের ঠিক পরে বিজ্ঞাপন বসবে (১ = প্রথম সেকশন)।
       এখন: ৪ = জাতীয় সংবাদের পর, ৭ = Top Play list-এর পর */
    homeAfter: { 'home-1': 4, 'home-2': 7 },

    /* true = AdSense-এর লাইব্রেরি সব বিজ্ঞাপন-পেজে লোড হবে, তাই AdSense-এর Auto ads (ড্যাশবোর্ড থেকে চালু করলে) কাজ করবে।
       false = শুধু ওপরের নির্দিষ্ট জায়গাগুলোতে বিজ্ঞাপন (Auto ads আনতে চাইলে true রাখুন) */
    autoAds: true,

    /* Google Ads (প্রচার চালানোর) ট্যাগ, যেমন 'AW-123456789'। খালি = বন্ধ। সব পেজে (data-noads পেজেও) বসে */
    googleAdsId: '',

    /* সংবাদের লেখা এর চেয়ে কম শব্দের হলে ওই সংবাদ পেজে বিজ্ঞাপন আসবে না (কম কনটেন্টের পেজে বিজ্ঞাপন AdSense পলিসির বিরুদ্ধে)।
       সব সংবাদে চাইলে 0 দিন, তবে লেখা বড় করাই ভালো */
    minArticleWords: 100,

    /* বিজ্ঞাপনের ওপরের ছোট লেখা */
    label: 'বিজ্ঞাপন'
  };

  window.ADS = { config: CONFIG };

  var script = document.currentScript;
  var noAds = !!(script && script.hasAttribute('data-noads'));

  /* ---------- Google Ads (AW) ট্যাগ: সব পেজে ---------- */
  function googleAdsTag() {
    if (!CONFIG.googleAdsId || window.__awLoaded) return;
    window.__awLoaded = true;
    window.dataLayer = window.dataLayer || [];
    if (!window.gtag) {
      window.gtag = function () { window.dataLayer.push(arguments); };
      window.gtag('js', new Date());
    }
    if (!document.querySelector('script[src*="googletagmanager.com/gtag/js"]')) {
      var s = document.createElement('script');
      s.async = true;
      s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(CONFIG.googleAdsId);
      document.head.appendChild(s);
    }
    window.gtag('config', CONFIG.googleAdsId);
  }

  /* ---------- AdSense ---------- */
  var libLoaded = false;
  function loadLib() {
    if (libLoaded) return;
    libLoaded = true;
    /* পেজে (যেমন index.html-এ) AdSense-এর কোড আগে থেকেই বসানো থাকলে আবার লোড করে না */
    if (document.querySelector('script[src*="pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"]')) return;
    var s = document.createElement('script');
    s.async = true;
    s.crossOrigin = 'anonymous';
    s.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + encodeURIComponent(CONFIG.client);
    document.head.appendChild(s);
  }

  function injectStyle() {
    if (document.getElementById('ads-style')) return;
    var st = document.createElement('style');
    st.id = 'ads-style';
    st.textContent =
      '.ad-slot{display:none;clear:both;max-width:100%;margin:26px auto;text-align:center;overflow:hidden}' +
      '.ad-slot.on{display:block}' +
      '.ad-slot.on::before{content:attr(data-label);display:block;margin-bottom:4px;font:11px/1.2 "Hind Siliguri",sans-serif;letter-spacing:.4px;opacity:.55}' +
      '.ad-slot ins.adsbygoogle{display:block;min-height:50px}' +
      '.ad-slot:has(ins[data-ad-status="unfilled"]){display:none}';
    document.head.appendChild(st);
  }

  function makeBox(name) {
    var d = document.createElement('div');
    d.className = 'ad-slot';
    d.setAttribute('data-ad', name);
    return d;
  }

  /* slot-এ পুরো AdSense কোড পেস্ট করলেও চলে: ভেতর থেকে data-ad-slot নম্বরটা নিজে খুঁজে নেয়। শুধু নম্বর দিলেও ঠিক */
  function slotId(v) {
    v = String(v == null ? '' : v);
    var m = v.match(/data-ad-slot\s*=\s*["']?\s*(\d+)/i);
    if (m) return m[1];
    var d = v.replace(/\s+/g, '');
    return /^\d{5,}$/.test(d) ? d : '';
  }

  /* বিজ্ঞাপনের খালি জায়গা (div.ad-slot) পেলে তাতে বিজ্ঞাপন বসায়। slot নম্বর না থাকলে জায়গাটা লুকানো থাকে */
  function fill(box) {
    if (box.__adDone) return;
    box.__adDone = true;
    var name = box.getAttribute('data-ad');
    if (!name || CONFIG.off.indexOf(name) > -1) return;
    var w = box.getAttribute('data-words');
    if (w !== null && Number(w) < CONFIG.minArticleWords) return;   /* লেখা খুব ছোট: বিজ্ঞাপন নয় */
    var id = slotId(CONFIG.slots[name]) || slotId(CONFIG.slots['default']);
    if (!id) return;
    var ins = document.createElement('ins');
    ins.className = 'adsbygoogle';
    ins.style.display = 'block';
    ins.setAttribute('data-ad-client', CONFIG.client);
    ins.setAttribute('data-ad-slot', String(id));
    ins.setAttribute('data-ad-format', 'auto');
    ins.setAttribute('data-full-width-responsive', 'true');
    if (CONFIG.testMode) ins.setAttribute('data-adtest', 'on');
    box.setAttribute('data-label', CONFIG.label);
    box.appendChild(ins);
    box.classList.add('on');
    loadLib();
    try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch (e) { /* বিজ্ঞাপনের ভুলে সাইট থামবে না */ }
  }

  function scan(root) {
    [].forEach.call((root || document).querySelectorAll('.ad-slot[data-ad]'), fill);
  }

  /* হোম পেজ: সেকশনের মাঝে বিজ্ঞাপনের জায়গা বসায় */
  function placeHome() {
    var main = document.querySelector('[data-ad-home]');
    if (!main) return;
    var secs = [].filter.call(main.children, function (c) { return c.tagName === 'SECTION'; });
    Object.keys(CONFIG.homeAfter).forEach(function (name) {
      var ref = secs[CONFIG.homeAfter[name] - 1];
      if (ref && !main.querySelector('.ad-slot[data-ad="' + name + '"]')) {
        ref.parentNode.insertBefore(makeBox(name), ref.nextSibling);
      }
    });
  }

  /* পরে JS দিয়ে আঁকা জায়গা (যেমন post.html-এর সংবাদ) নিজে ধরে নেয় */
  function watch() {
    if (!window.MutationObserver) return;
    new MutationObserver(function (list) {
      list.forEach(function (m) {
        [].forEach.call(m.addedNodes, function (n) {
          if (n.nodeType !== 1) return;
          if (n.matches && n.matches('.ad-slot[data-ad]')) fill(n);
          else if (n.querySelectorAll) scan(n);
        });
      });
    }).observe(document.documentElement, { childList: true, subtree: true });
  }

  function start() {
    googleAdsTag();
    if (noAds || !CONFIG.enabled) return;
    var hostOk = CONFIG.testMode || CONFIG.hosts.indexOf(location.hostname) > -1;
    if (!hostOk) return;
    injectStyle();
    placeHome();
    if (CONFIG.autoAds) loadLib();
    scan(document);
    watch();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
