# Shadharon TV – ফোল্ডার গাইড

```
Shadharontv/
├── index.html            হোম পেজ
├── registration.html     রেজিস্ট্রেশন (আগের হোম)
├── News.html             সংবাদ পোর্টাল + লাইভ টিভি
├── playlist.html         Playlist পেজ (?list=ID): নিজস্ব প্লেয়ার + সব গানের তালিকা
├── post.html  404.html   সংবাদের লিংক খোলার ব্যাকআপ (মুছবেন না)
├── robots.txt
├── ads.txt               Google AdSense যাচাইয়ের ফাইল (মুছবেন না)
├── about / contact / acting / song / com / privacy-policy / terms .html
├── CNAME                 shadharontv.com (মুছবেন না)
├── css/    header.css  home.css  playlist.css  registration.css  news.css
├── js/     ads.js (গুগল বিজ্ঞাপনের একমাত্র কন্ট্রোল ফাইল)  analytics.js (GA4)  slug.js (বাংলা→ইংরেজি লিংক)  config.js  header.js  data.js  yt.js  home.js  playlist.js  registration.js  news.js
├── data/   news.json     সব সংবাদ এখানে (প্রতিটির id আর slug থাকে)
├── tools/  build_news.py প্রতিটি সংবাদের আলাদা পেজ (news/ID.html) আর sitemap বানায়
├── .github/workflows/pages.yml   নতুন সংবাদ এলে উপরেরটা নিজে চালায় ও পেজ কমিট করে
├── .nojekyll             (মুছবেন না)
├── images/
│   ├── news/             সংবাদের ছবি (.webp)
│   ├── site/             লোগো, চেয়ারম্যানের ছবি
│   ├── hero/ singers/ videos/   হোম পেজের ছবি (নিজের ছবি এখানে রাখুন)
├── audio/                নিজের MP3
```

## কোন কাজ কোথায়
- নতুন সংবাদ: News.html-এ কিবোর্ডে **A** চাপুন (GitHub Token + ImgBB Key লাগবে)। অথবা data/news.json-এ হাতে যোগ করুন।
- সংবাদের ছবি হাতে দিলে: ছবি `images/news/` এ রাখুন (.webp, চওড়া ১২০০px-এর মধ্যে) আর news.json-এ `"image": "images/news/নাম.webp"` লিখুন।
- হোম পেজের ছবি/ইউটিউব লিংক: js/data.js
- লোগো, সোশ্যাল লিংক: js/config.js

## গুগল বিজ্ঞাপন (AdSense / Google Ads): সব কিছু `js/ads.js`-এ
- বিজ্ঞাপনের সব সেটিং শুধু **`js/ads.js`-এর ওপরের `CONFIG`** থেকে চলে। অন্য কোনো পেজ খুলতে হয় না।
- **প্রথমবার চালু:** AdSense → Ads → By ad unit → *Display ads (Responsive)* বানান → কোডের `data-ad-slot="..."` নম্বরটা `slots` এর `'default': ''`-এর ভেতরে বসান। সব জায়গায় বিজ্ঞাপন চলে আসবে।
- আলাদা জায়গায় আলাদা ইউনিট চাইলে `slots`-এ সেই জায়গার নামের পাশে নম্বর দিন (খালি থাকলে default)।
- **জায়গাগুলো:** `home-1`, `home-2` (হোম পেজে সেকশনের মাঝে, `homeAfter`-এ নম্বর বদলানো যায়), `news-top`, `news-bottom` (News.html), `article-mid` (সংবাদের লেখার ২য় অনুচ্ছেদের পর, লেখা ৩ অনুচ্ছেদের কম হলে আসে না), `article-end` (সংবাদের শেষে)।
- **বন্ধ করা:** একটি জায়গা `off: ['home-2']`, সব `enabled: false`। **পরীক্ষা:** `testMode: true` (শেষে আবার `false`)।
- `autoAds: true` থাকলে AdSense-এর Auto ads (ড্যাশবোর্ড থেকে চালু করলে) কাজ করে। শুধু নির্দিষ্ট জায়গায় চাইলে `false` দিন এবং AdSense-এ Auto ads বন্ধ রাখুন।
- **Google Ads প্রচার ট্যাগ** (`AW-...`): `googleAdsId`-এ বসালে সব পেজে বসে যায়।
- যে পেজে বিজ্ঞাপন চাই না (registration, about, contact, privacy, terms, 404, playlist, song ...) সেখানে `<script src="js/ads.js" data-noads defer></script>`। **নতুন পেজ বানালে ২টি লাইন দিন:** `<script src="js/analytics.js"></script>` আর `ads.js` (বিজ্ঞাপন চাইলে `data-noads` ছাড়া)।
- বিজ্ঞাপনের লেখা "বিজ্ঞাপন" `label`-এ বদলানো যায়। slot নম্বর না থাকলে খালি জায়গা লুকানো থাকে, পেজে ফাঁকা দেখায় না।
- **AdSense-এর স্ট্যাটিক কোড:** `index.html`-এর `<head>`-এ AdSense-এর `<script>` আর `google-adsense-account` meta বসানো আছে (সাইট যাচাই ও Auto ads-এর জন্য)। Publisher ID বদলালে `js/ads.js` আর `index.html` — দুই জায়গাতেই বদলাবেন।
- **ছবি না থাকলে:** সংবাদের ছবির ফাইল `images/news/`-এ না থাকলে সংবাদ-পেজ আর Facebook শেয়ারে নিজে লোগো বসে (ভাঙা ছবি দেখায় না)।
- **নিয়ম:** নিজে বিজ্ঞাপনে ক্লিক করবেন না, কাউকে ক্লিক করতে বলবেন না, একটি পেজে ৩-৪টির বেশি রাখবেন না।
- **সূত্র/ক্রেডিট:** নতুন সংবাদ যোগ করার প্যানেলে "সূত্র / ক্রেডিট" ঘর আছে। লিখলে সংবাদের নিচে "সূত্র: ..." দেখায়। `news.json`-এ `"source": "..."` ঘর যোগ করে পুরোনো সংবাদেও দেওয়া যায়।
- **কম শব্দের সংবাদে বিজ্ঞাপন নয়:** ১০০ শব্দের কম লেখায় বিজ্ঞাপন আসে না (`js/ads.js`-এর `minArticleWords`)। প্যানেলে লেখার সময় শব্দ গোনা দেখায়, কম হলে পাবলিশের আগে সতর্ক করে। অন্তত ২০০ শব্দ লেখা ভালো।
- **ফুটার (সংবাদ পোর্টালের):** News.html, post.html আর সব সংবাদ-পেজে একই ফুটার (বিভাগ, গুরুত্বপূর্ণ লিংক, Facebook, YouTube, যোগাযোগ)। বদলাতে হলে `News.html` ও `post.html`-এর `<footer class="nf">` অংশ এবং `tools/build_news.py`-এর `FOOTER` একই রকম বদলান (সংবাদ-পেজগুলো পরের বিল্ডে নিজে বদলে যাবে)। ডিজাইন `css/newsbase.css`-এর "ফুটার" অংশে।
- নতুন সংবাদ পাবলিশ করলে তার পেজ নিজে তৈরি হয় এবং `article-mid`/`article-end` জায়গা সহ আসে (`tools/build_news.py`)। পেজ তৈরি হওয়ার আগের ১-২ মিনিট `post.html` একই জায়গাসহ সংবাদ দেখায়।

## প্রতিটি সংবাদের আলাদা লিংক (ইংরেজি অক্ষরে)
- লিংক বাংলা শিরোনাম থেকে নিজে তৈরি হয়: "২ মামলায় আইভীর জামিন" → `https://shadharontv.com/news/2-mamlay-aibhir-jamin.html`
- একই শিরোনাম হলেও লিংক আলাদা থাকে (`...-2`, `...-3`)। লিংক data/news.json-এর `slug` ঘরে লেখা থাকে, তাই শিরোনাম বদলালেও লিংক বদলায় না।
- কোনো লিংক পছন্দ না হলে `slug` ঘরে হাতে লিখে দিন (শুধু ছোট হাতের a-z, 0-9 আর মাঝে `-`, প্রতিটি আলাদা)।
- নতুন সংবাদ A-প্যানেল দিয়ে দিলে slug নিজে তৈরি হয়। হাতে JSON-এ যোগ করলে slug না দিলেও চলবে, build নিজে বানাবে; স্থায়ী করতে `python tools/build_news.py --write-slugs`।
- পুরোনো `news/৭৪.html` ধরনের (id) লিংক নতুন লিংকে চলে যায়। Sitemap, Facebook/WhatsApp শেয়ার আর "লিংক কপি" নতুন লিংক ব্যবহার করে।
- একবার করুন: GitHub → Settings → Pages → Source = **Deploy from a branch** → `main` / `(root)`। এরপর সংবাদ পাবলিশ হলে workflow নিজে তার পেজ বানিয়ে কমিট করে, ২-৩ মিনিটে সাইটে আসে। না এলে Actions ট্যাবে "Build news pages" দেখুন।
- ক্যাটাগরির লিংক: `News.html?cat=খেলা`, লাইভ টিভি: `News.html?tv=1`।

## হোম পেজের নতুন সেকশন (js/data.js)
- `join` কীভাবে অংশ নেবেন, `news` সর্বশেষ সংবাদ (নিজে আসে), `faq` সাধারণ প্রশ্ন।

## ক্যাটাগরি অনুযায়ী সংবাদ সেকশন (হোম পেজ)
- `js/data.js`-এ `type: 'news'` সেকশনে `category: 'জাতীয়'` লিখলে শুধু সেই ক্যাটাগরির সংবাদ আসে। বদলাতে শুধু ওই নামটা বদলান।
- একসাথে একাধিক: `category: ['খেলা', 'বিনোদন']`। সব ক্যাটাগরি: `category: 'সব'` (বা লাইনটাই বাদ)।
- `count` = কয়টি দেখাবে, `skip` = প্রথম কয়টি বাদ দেবে। `title` না দিলে নিজে বসে (যেমন "জাতীয় সংবাদ"), "More Info" সেই ক্যাটাগরির পেজে (`News.html?cat=...`) নেয়।
- **নতুন নিউজ সেকশন:** আগের লাইনটি কপি করে নতুন `id` (news-3, news-4...) আর `category` দিন। প্রতিটি সেকশনের `id` আলাদা হতে হবে।
- ক্যাটাগরির নাম `data/news.json`-এর `category`-র সাথে হুবহু মিলতে হবে; না মিললে ব্রাউজারের Console-এ (F12) সতর্কবার্তা আসে।

## Trending Songs সেকশন (`type: 'songlist'`)
- ছোট বর্গ ছবি + গানের নাম + শিল্পী। কম্পিউটারে ৩ কলাম × ৪ সারি (১২টি), ট্যাবে ২×৪, ফোনে ১×৫। তীর বোতামে পাতা বদল, **View All**-এ সব একসাথে।
- প্রতিটি গান: `{ name: 'গানের নাম', desc: 'শিল্পী', img: '', yt: 'YouTube লিংক', src: '' }`। `img` খালি থাকলে YouTube থেকে ছবি আসে।
- `yt`-তে ভিডিও লিংক দিলে চাপলে সেকশনের ওপরেই নিজস্ব প্লেয়ারে গান চলে। Playlist লিংক দিলে `playlist.html` খোলে।
- এই সেকশনের `id` হলো `audio`, তাই হেডারের **AUDIO** ট্যাব ও **New Songs** মেনু এখানে নিয়ে আসে।

## Top Play list ও Playlist পেজ
- `js/data.js`-এর `top-play` সেকশনে `type: 'playlist'`। প্রতিটি কার্ডে `yt:` ঘরে YouTube Playlist-এর লিংক দিন (`.../playlist?list=PL...` বা `watch?v=..&list=PL...` দুটোই চলে)।
- কার্ডে ছবি, গানের সংখ্যা আর Play চিহ্ন নিজে আসে (YouTube Data API v3)। `name` ও `desc` (Playlist-এর নাম/শিল্পীর নাম) দিলে সেটাই দেখায়, খালি রাখলে YouTube থেকে নেয়।
- কার্ডে চাপলে `playlist.html?list=ID` খোলে: বড় কভার, নাম, গানের সংখ্যা, সব গানের তালিকা, নিজস্ব প্লেয়ার (আগের/পরের, নিজে পরের গান, সার্চ)।
- **নতুন Playlist যোগ:** `items` (১ম লাইন) বা `items2` (২য় লাইন)-এর ভেতরে এক লাইন কপি করে লিংক বদলান।
- **API Key:** `js/config.js`-এর `ytKey: ''`-এ Key বসান। Google Cloud-এ Key-তে HTTP referrer (`https://shadharontv.com/*`, `https://www.shadharontv.com/*`) আর শুধু YouTube Data API v3 রাখুন। Key খালি থাকলেও পেজ চলে, কিন্তু নাম/ছবি/সংখ্যা স্বয়ংক্রিয় আসে না।
