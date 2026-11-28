# Shadharon TV – ফোল্ডার গাইড

```
Shadharontv/
├── index.html            হোম পেজ
├── registration.html     রেজিস্ট্রেশন (আগের হোম)
├── News.html             সংবাদ পোর্টাল + লাইভ টিভি
├── playlist.html         Playlist পেজ (?list=ID): নিজস্ব প্লেয়ার + সব গানের তালিকা
├── post.html  404.html   সংবাদের লিংক খোলার ব্যাকআপ (মুছবেন না)
├── robots.txt
├── about / contact / acting / song / com / privacy-policy / terms / p .html
├── CNAME                 shadharontv.com (মুছবেন না)
├── css/    header.css  home.css  playlist.css  registration.css  news.css
├── js/     slug.js (বাংলা→ইংরেজি লিংক)  config.js  header.js  data.js  yt.js  home.js  playlist.js  registration.js  news.js
├── data/   news.json     সব সংবাদ এখানে (প্রতিটির id আর slug থাকে)
├── tools/  build_news.py প্রতিটি সংবাদের আলাদা পেজ (news/ID.html) আর sitemap বানায়
├── .github/workflows/pages.yml   উপরেরটা নিজে চালায়
├── images/
│   ├── news/             সংবাদের ছবি (.webp)
│   ├── site/             লোগো, চেয়ারম্যানের ছবি
│   ├── hero/ singers/ videos/   হোম পেজের ছবি (নিজের ছবি এখানে রাখুন)
├── audio/                নিজের MP3
└── videos/               নিজের ভিডিও ফাইল
```

## কোন কাজ কোথায়
- নতুন সংবাদ: News.html-এ কিবোর্ডে **A** চাপুন (GitHub Token + ImgBB Key লাগবে)। অথবা data/news.json-এ হাতে যোগ করুন।
- সংবাদের ছবি হাতে দিলে: ছবি `images/news/` এ রাখুন (.webp, চওড়া ১২০০px-এর মধ্যে) আর news.json-এ `"image": "images/news/নাম.webp"` লিখুন।
- হোম পেজের ছবি/ইউটিউব লিংক: js/data.js
- লোগো, সোশ্যাল লিংক: js/config.js

## প্রতিটি সংবাদের আলাদা লিংক (ইংরেজি অক্ষরে)
- লিংক বাংলা শিরোনাম থেকে নিজে তৈরি হয়: "২ মামলায় আইভীর জামিন" → `https://shadharontv.com/news/2-mamlay-aibhir-jamin.html`
- একই শিরোনাম হলেও লিংক আলাদা থাকে (`...-2`, `...-3`)। লিংক data/news.json-এর `slug` ঘরে লেখা থাকে, তাই শিরোনাম বদলালেও লিংক বদলায় না।
- কোনো লিংক পছন্দ না হলে `slug` ঘরে হাতে লিখে দিন (শুধু ছোট হাতের a-z, 0-9 আর মাঝে `-`, প্রতিটি আলাদা)।
- নতুন সংবাদ A-প্যানেল দিয়ে দিলে slug নিজে তৈরি হয়। হাতে JSON-এ যোগ করলে slug না দিলেও চলবে, build নিজে বানাবে; স্থায়ী করতে `python tools/build_news.py --write-slugs`।
- পুরোনো `news/৭৪.html` ধরনের (id) লিংক নতুন লিংকে চলে যায়। Sitemap, Facebook/WhatsApp শেয়ার আর "লিংক কপি" নতুন লিংক ব্যবহার করে।
- একবার করুন: GitHub → Settings → Pages → Source = **GitHub Actions**। এরপর সংবাদ পাবলিশ হলে ১-২ মিনিটে তার পেজ নিজে তৈরি হয়।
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
