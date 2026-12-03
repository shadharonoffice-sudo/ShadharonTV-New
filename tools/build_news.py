#!/usr/bin/env python3
"""
data/news.json থেকে প্রতিটি সংবাদের জন্য আলাদা পেজ (news/<slug>.html) আর sitemap.xml বানায়।
slug = বাংলা শিরোনামের ইংরেজি অক্ষরের রূপ (যেমন 2-mamlay-aibhir-jamin)। পুরোনো news/<id>.html লিংক নতুন লিংকে চলে যায়।
GitHub Actions নিজে চালায়; হাতে চালাতে চাইলে:  python tools/build_news.py
প্রতিটি সংবাদের slug data/news.json-এ লিখে রাখতে (লিংক যেন কখনো না বদলায়):  python tools/build_news.py --write-slugs
"""
import json, os, re, html, sys, shutil, unicodedata
from datetime import date

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = 'https://shadharontv.com'
OUT = os.path.join(ROOT, 'news')

BN = str.maketrans('০১২৩৪৫৬৭৮৯', '0123456789')
MONTHS = {'জানুয়ারি': 1, 'জানুয়ারী': 1, 'ফেব্রুয়ারি': 2, 'ফেব্রুয়ারী': 2, 'মার্চ': 3, 'এপ্রিল': 4, 'মে': 5, 'জুন': 6,
          'জুলাই': 7, 'আগস্ট': 8, 'অগাস্ট': 8, 'সেপ্টেম্বর': 9, 'অক্টোবর': 10, 'নভেম্বর': 11, 'ডিসেম্বর': 12}

e = lambda t: html.escape(str(t if t is not None else ''), quote=True)


# ---------- বাংলা → ইংরেজি অক্ষরের URL (js/slug.js-এর সাথে হুবহু এক নিয়ম) ----------
_C = {'ক': 'k', 'খ': 'kh', 'গ': 'g', 'ঘ': 'gh', 'ঙ': 'ng', 'চ': 'ch', 'ছ': 'chh', 'জ': 'j', 'ঝ': 'jh', 'ঞ': 'n', 'ট': 't', 'ঠ': 'th',
      'ড': 'd', 'ঢ': 'dh', 'ণ': 'n', 'ত': 't', 'থ': 'th', 'দ': 'd', 'ধ': 'dh', 'ন': 'n', 'প': 'p', 'ফ': 'f', 'ব': 'b', 'ভ': 'bh',
      'ম': 'm', 'য': 'j', 'র': 'r', 'ল': 'l', 'শ': 'sh', 'ষ': 'sh', 'স': 's', 'হ': 'h', 'ৎ': 't'}
_V = {'অ': 'o', 'আ': 'a', 'ই': 'i', 'ঈ': 'i', 'উ': 'u', 'ঊ': 'u', 'ঋ': 'ri', 'এ': 'e', 'ঐ': 'oi', 'ও': 'o', 'ঔ': 'ou'}
_M = {'া': 'a', 'ি': 'i', 'ী': 'i', 'ু': 'u', 'ূ': 'u', 'ৃ': 'ri', 'ে': 'e', 'ৈ': 'oi', 'ো': 'o', 'ৌ': 'ou'}
_HAL, _NUKTA = '\u09CD', '\u09BC'


def roman(text):
    s = unicodedata.normalize('NFC', str(text or '')).replace('\u200c', '').replace('\u200d', '')
    out, i, n = '', 0, len(s)
    at = lambda k: s[k] if 0 <= k < n else ''
    while i < n:
        ch = s[i]
        if ch in _C:
            r, j = _C[ch], i + 1
            if at(j) == _NUKTA:
                r = 'r' if ch == 'ড' else 'rh' if ch == 'ঢ' else 'y' if ch == 'য' else r
                j += 1
            elif ch == 'য' and i > 0 and s[i - 1] == _HAL:
                r = 'y'
            elif ch == 'ক' and at(j) == _HAL and at(j + 1) == 'ষ':
                r, j = 'kkh', j + 2
            elif ch == 'জ' and at(j) == _HAL and at(j + 1) == 'ঞ':
                r, j = 'gg', j + 2
            nx = at(j)
            if nx in _M:
                out += r + _M[nx]; i = j + 1
            elif nx == _HAL:
                out += r; i = j + 1
            else:
                o = ''
                if nx in _C or nx == 'ং':
                    o = 'o'
                    pv = at(i - 1) if i > 0 else ''
                    if (pv in _M or pv in _V) and nx in _C and at(j + 1) and '\u0980' <= at(j + 1) <= '\u09ff':
                        o = ''
                out += r + o; i = j
        elif ch in _V:
            out += _V[ch]; i += 1
        elif ch == 'ং':
            out += 'ng'; i += 1
        elif ch in ('ঃ', 'ঁ', _HAL, _NUKTA):
            i += 1
        elif '০' <= ch <= '৯':
            out += str('০১২৩৪৫৬৭৮৯'.index(ch)); i += 1
        else:
            out += ch; i += 1
    return out


def slugify(title):
    s = re.sub(r'[^a-z0-9]+', '-', roman(title).lower()).strip('-')
    if len(s) > 70:
        s = s[:70]
        k = s.rfind('-')
        if k > 20:
            s = s[:k]
        s = s.rstrip('-')
    if not s:
        s = 'news'
    if s.isdigit():
        s = 'news-' + s      # শুধু সংখ্যা হলে পুরোনো id-লিংকের সাথে মিশে যেত
    return s


def unique_slug(title, used):
    base = slugify(title)
    s, k = base, 2
    while s in used:
        s = f'{base}-{k}'; k += 1
    return s


def post_url(n):
    return f'{SITE}/news/{n["slug"]}.html'


def iso_date(n):
    """published (ISO) থাকলে সেটা, না থাকলে বাংলা তারিখ থেকে YYYY-MM-DD; না পারলে ''"""
    if n.get('published'):
        return str(n['published'])[:10]
    s = str(n.get('date', '')).translate(BN)
    m = re.search(r'(\d{1,2})\s*/\s*(\d{1,2})\s*/\s*(\d{4})', s)
    try:
        if m:
            return date(int(m.group(3)), int(m.group(2)), int(m.group(1))).isoformat()
        m = re.search(r'(\d{1,2})\s+([^\s,\d]+),?\s*(\d{4})', s)
        if m and m.group(2) in MONTHS:
            return date(int(m.group(3)), MONTHS[m.group(2)], int(m.group(1))).isoformat()
    except ValueError:
        pass
    return ''


LOGO = 'images/site/logo.webp'


def fix_src(src):
    """ছবির লিংক বাইরের (http) হলে যেমন আছে; নিজের ফোল্ডারের হয়েও ফাইলটা না থাকলে লোগো (ভাঙা ছবির অনুরোধ/Facebook-এর ফাঁকা ছবি ঠেকাতে)"""
    src = src or LOGO
    if re.match(r'https?://', src):
        return src
    p = src.lstrip('/')
    return p if os.path.exists(os.path.join(ROOT, p)) else LOGO


def abs_img(src):
    s = fix_src(src)
    return s if re.match(r'https?://', s) else SITE + '/' + s


def img_src(src, R):
    s = fix_src(src)
    return s if re.match(r'https?://', s) else R + s


def excerpt(body, n=150):
    t = re.sub(r'\s+', ' ', body or '').strip()
    return t if len(t) <= n else t[:n].rstrip() + '…'


def card(n, R, N):
    return (f'<a class="card" href="{N}{n["slug"]}.html"><div class="card-img">'
            f'<img src="{e(img_src(n.get("image"), R))}" alt="" loading="lazy" decoding="async" onerror="this.onerror=null;this.src=\'{R}images/site/logo.webp\'">'
            f'<span class="badge">{e(n.get("category"))}</span></div>'
            f'<div class="card-b"><h3>{e(n.get("title"))}</h3><p class="card-d">{e(n.get("date"))}</p></div></a>')


# বিজ্ঞাপনের খালি জায়গা। ভেতরে বিজ্ঞাপন বসানো/বন্ধ করা সব js/ads.js করে (slot নম্বর না থাকলে জায়গাটা লুকানো থাকে)
def ad_slot(name, words):
    # data-words = লেখার শব্দসংখ্যা। কম শব্দের পেজে বিজ্ঞাপন দেখানো হবে কি না তা js/ads.js-এর minArticleWords ঠিক করে
    return f'<div class="ad-slot" data-ad="{name}" data-words="{words}"></div>'


def article_html(n, items, R='../', N=''):
    """একটি সংবাদের ভেতরের অংশ (হেডার-ফুটার ছাড়া)। js/post.js-এর render() এর সাথে এক রকম।"""
    url = post_url(n)
    cat = n.get('category', '')
    meta = n.get('meta_information') or {}
    bits = [f'<span>📅 {e(n.get("date") or "সাম্প্রতিক")}</span>']
    if meta.get('author'):
        bits.append(f'<span>✍ {e(meta["author"])}' + (f', {e(meta["role"])}' if meta.get('role') else '') + '</span>')
    if meta.get('reading_time'):
        bits.append(f'<span>⏱ পড়তে {e(meta["reading_time"])}</span>')
    words = len(re.findall(r'\S+', n.get('body') or ''))
    ad_end = ad_slot('article-end', words)
    source = (n.get('source') or '').strip()
    src_html = f'<p class="post-src">সূত্র: {e(source)}</p>' if source else ''
    plist = [f'<p>{e(p.strip())}</p>' for p in re.split(r'\n+', n.get('body') or '') if p.strip()]
    # বিজ্ঞাপন: লেখা ৩ অনুচ্ছেদ বা বেশি হলে ২য় অনুচ্ছেদের পর (জায়গার নাম article-mid, চালু/বন্ধ js/ads.js থেকে)
    if len(plist) >= 3:
        plist.insert(2, ad_slot('article-mid', words))
    paras = ''.join(plist)
    share = (f'<div class="share"><span>শেয়ার করুন:</span>'
             f'<a class="sh fb" target="_blank" rel="noopener" href="https://www.facebook.com/sharer/sharer.php?u={e(url)}">Facebook</a>'
             f'<a class="sh wa" target="_blank" rel="noopener" href="https://wa.me/?text={e(n.get("title",""))}%20{e(url)}">WhatsApp</a>'
             f'<button class="sh cp" type="button" data-copy="{e(url)}">লিংক কপি</button></div>')
    same = [x for x in reversed(items) if x['id'] != n['id'] and x.get('category') == cat]
    rest = [x for x in reversed(items) if x['id'] != n['id'] and x not in same]
    rel = (same + rest)[:4]
    sub = f'<p class="sub">{e(n["subtitle"])}</p>' if n.get('subtitle') else ''
    return (f'<nav class="crumbs"><a href="{R}index.html">হোম</a><span>›</span><a href="{R}News.html">সংবাদ</a><span>›</span>'
            f'<a href="{R}News.html?cat={e(cat)}">{e(cat)}</a></nav>'
            f'<article class="post"><a class="cat-tag" href="{R}News.html?cat={e(cat)}">{e(cat)}</a>'
            f'<h1>{e(n.get("title"))}</h1>{sub}<div class="meta">{"".join(bits)}</div>'
            f'<figure><img src="{e(img_src(n.get("image"), R))}" alt="{e(n.get("title"))}" decoding="async" fetchpriority="high" '
            f'onerror="this.onerror=null;this.src=\'{R}images/site/logo.webp\'"></figure>'
            f'{share}<div class="post-body">{paras}</div>{src_html}{share}</article>'
            f'{ad_end}'
            f'<section class="related"><h2>আরও সংবাদ</h2><div class="rel-grid">{"".join(card(x, R, N) for x in rel)}</div></section>')


HEADER = '''<header class="nh"><div class="nh-in">
<a class="nh-brand" href="{R}News.html"><img src="{R}images/site/logo.webp" alt="" width="42" height="42"><b>SHADHARON <i>TV</i></b></a>
<nav class="nh-links"><a href="{R}index.html">হোম</a><a href="{R}News.html">সংবাদ</a><a href="{R}registration.html">রেজিস্ট্রেশন</a></nav>
<a class="live-btn" href="{R}News.html?tv=1"><span class="live-dot"></span>LIVE TV</a></div></header>'''

# ফুটার (সংবাদ-পেজ, News.html, post.html তিন জায়গায় একই)। {R} = রুট পর্যন্ত পথ
FOOTER = '''<footer class="nf"><div class="container">
<div class="nf-grid">
<div class="nf-brand"><h3>SHADHARON <i>TV</i></h3>
<p>সত্যের সন্ধানে নির্ভীক সংবাদ। জাতীয়, আন্তর্জাতিক, খেলা ও বিনোদনের খবরের পাশাপাশি “গানে গানে সেরা এশিয়া” রিয়ালিটি শোর সব আপডেট।</p>
<div class="nf-social"><a class="fb" href="https://www.facebook.com/shadharontvofficial" target="_blank" rel="noopener noreferrer" aria-label="Facebook পেজ" title="Facebook"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg></a><a class="yt" href="https://www.youtube.com/@shadharontvv" target="_blank" rel="noopener noreferrer" aria-label="YouTube চ্যানেল" title="YouTube"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg></a></div></div>
<nav class="nf-col" aria-label="সংবাদের বিভাগ"><h4>সংবাদের বিভাগ</h4><ul class="nf-list nf-cats"><li><a href="{R}News.html?cat=%E0%A6%9C%E0%A6%BE%E0%A6%A4%E0%A7%80%E0%A6%AF%E0%A6%BC">জাতীয়</a></li><li><a href="{R}News.html?cat=%E0%A6%86%E0%A6%A8%E0%A7%8D%E0%A6%A4%E0%A6%B0%E0%A7%8D%E0%A6%9C%E0%A6%BE%E0%A6%A4%E0%A6%BF%E0%A6%95">আন্তর্জাতিক</a></li><li><a href="{R}News.html?cat=%E0%A6%B0%E0%A6%BE%E0%A6%9C%E0%A6%A8%E0%A7%80%E0%A6%A4%E0%A6%BF">রাজনীতি</a></li><li><a href="{R}News.html?cat=%E0%A6%96%E0%A7%87%E0%A6%B2%E0%A6%BE">খেলা</a></li><li><a href="{R}News.html?cat=%E0%A6%AC%E0%A6%BF%E0%A6%A8%E0%A7%8B%E0%A6%A6%E0%A6%A8">বিনোদন</a></li><li><a href="{R}News.html?cat=%E0%A6%AA%E0%A7%8D%E0%A6%B0%E0%A6%AF%E0%A7%81%E0%A6%95%E0%A7%8D%E0%A6%A4%E0%A6%BF">প্রযুক্তি</a></li><li><a href="{R}News.html?cat=%E0%A6%B8%E0%A7%8D%E0%A6%AC%E0%A6%BE%E0%A6%B8%E0%A7%8D%E0%A6%A5%E0%A7%8D%E0%A6%AF">স্বাস্থ্য</a></li><li><a href="{R}News.html?cat=%E0%A6%B2%E0%A6%BE%E0%A6%87%E0%A6%AB%E0%A6%B8%E0%A7%8D%E0%A6%9F%E0%A6%BE%E0%A6%87%E0%A6%B2">লাইফস্টাইল</a></li><li><a href="{R}News.html?cat=%E0%A6%AA%E0%A7%8D%E0%A6%B0%E0%A6%AC%E0%A6%BE%E0%A6%B8%E0%A7%80%20%E0%A6%B8%E0%A6%82%E0%A6%AC%E0%A6%BE%E0%A6%A6">প্রবাসী সংবাদ</a></li><li><a href="{R}News.html?cat=%E0%A6%AC%E0%A6%BF%E0%A6%9C%E0%A7%8D%E0%A6%9E%E0%A6%BE%E0%A6%A8%20%E0%A6%93%20%E0%A6%A4%E0%A6%A5%E0%A7%8D%E0%A6%AF%E0%A6%AA%E0%A7%8D%E0%A6%B0%E0%A6%AF%E0%A7%81%E0%A6%95%E0%A7%8D%E0%A6%A4%E0%A6%BF">বিজ্ঞান ও তথ্যপ্রযুক্তি</a></li></ul></nav>
<nav class="nf-col" aria-label="গুরুত্বপূর্ণ লিংক"><h4>গুরুত্বপূর্ণ লিংক</h4><ul class="nf-list"><li><a href="{R}index.html">হোম</a></li><li><a href="{R}News.html">সব সংবাদ</a></li><li><a href="{R}registration.html">রেজিস্ট্রেশন</a></li><li><a href="{R}about.html">আমাদের সম্পর্কে</a></li><li><a href="{R}contact.html">যোগাযোগ</a></li><li><a href="{R}privacy-policy.html">গোপনীয়তা নীতি</a></li><li><a href="{R}terms.html">শর্তাবলি</a></li></ul></nav>
<div class="nf-col"><h4>যোগাযোগ</h4><ul class="nf-list nf-contact">
<li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/><polyline points="22,6 12,13 2,6"/></svg><span>সংবাদ, মতামত ও বিজ্ঞাপনের জন্য<br><a href="mailto:shadharontvnews@gmail.com">shadharontvnews@gmail.com</a></span></li>
<li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg><span>ঢাকা, বাংলাদেশ</span></li>
<li><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg><span><a href="https://shadharontv.com">shadharontv.com</a></span></li>
</ul></div>
</div>
<div class="nf-bottom"><span>© ২০২৬ সাধারণ টিভি | সর্বস্বত্ব সংরক্ষিত</span><nav><a href="{R}privacy-policy.html">Privacy Policy</a><a href="{R}terms.html">Terms</a><a href="{R}contact.html">Contact</a></nav></div>
</div></footer>'''

PAGE = '''<!DOCTYPE html>
<html lang="bn">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title} | Shadharon TV</title>
<meta name="description" content="{desc}">
<link rel="canonical" href="{url}">
<meta property="og:type" content="article">
<meta property="og:site_name" content="Shadharon TV">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
<meta property="og:url" content="{url}">
<meta property="og:image" content="{image}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="../images/site/logo.webp">
<script type="application/ld+json">{ld}</script>
<link href="https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;500;600;700&family=Noto+Serif+Bengali:wght@700;900&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../css/newsbase.css">
<link rel="stylesheet" href="../css/post.css">
<script src="../js/analytics.js"></script>
<script src="../js/ads.js" defer></script>
</head>
<body>
{header}
<main class="post-wrap" id="post">{article}</main>
{footer}
<script src="../js/post.js"></script>
</body>
</html>
'''


STUB = '''<!DOCTYPE html>
<html lang="bn">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title} | Shadharon TV</title>
<meta name="robots" content="noindex,follow">
<link rel="canonical" href="{url}">
<meta http-equiv="refresh" content="0; url={slug}.html">
<meta property="og:type" content="article">
<meta property="og:site_name" content="Shadharon TV">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
<meta property="og:url" content="{url}">
<meta property="og:image" content="{image}">
<script>location.replace("{slug}.html" + location.search + location.hash);</script>
</head>
<body><p style="font-family:sans-serif;padding:20px">সংবাদটি নতুন ঠিকানায় সরেছে: <a href="{slug}.html">{title}</a></p></body>
</html>
'''


def main():
    write_slugs = '--write-slugs' in sys.argv
    path = os.path.join(ROOT, 'data', 'news.json')
    items = json.load(open(path, encoding='utf-8'))

    # id: আগে থেকে থাকলে সেটাই, না থাকলে ক্রম অনুযায়ী
    seen = set()
    for i, n in enumerate(items, 1):
        n['id'] = n.get('id') or i
        if n['id'] in seen:
            sys.exit(f'ভুল: id {n["id"]} দুইবার আছে (data/news.json)। প্রতিটি সংবাদের id আলাদা হতে হবে।')
        seen.add(n['id'])

    # slug: হাতে/আগে দেওয়া থাকলে সেটা (যাচাই করে), না থাকলে শিরোনাম থেকে নিজে, কখনো দুটো এক হবে না
    used = set()
    for n in items:
        sl = n.get('slug')
        if sl:
            if not re.fullmatch(r'[a-z0-9]+(-[a-z0-9]+)*', sl) or sl.isdigit():
                sys.exit(f'ভুল: id {n["id"]}-এর slug "{sl}" চলবে না (শুধু a-z, 0-9 আর মাঝে -; শুধু সংখ্যা নয়)।')
            if sl in used:
                sys.exit(f'ভুল: slug "{sl}" দুইবার আছে (data/news.json)। প্রতিটি সংবাদের slug আলাদা হতে হবে।')
            used.add(sl)
    for n in items:
        if not n.get('slug'):
            n['slug'] = unique_slug(n.get('title', ''), used)
            used.add(n['slug'])

    if write_slugs:   # শুধু slug ঢোকে (id-র ঠিক পরে), সংবাদের আর কিছু বদলায় না
        out = [{'id': n['id'], 'slug': n['slug'], **{k: v for k, v in n.items() if k not in ('id', 'slug')}} for n in items]
        with open(path, 'w', encoding='utf-8') as f:
            json.dump(out, f, ensure_ascii=False, indent=2)
            f.write('\n')
        print('data/news.json-এ slug লেখা হয়েছে')

    shutil.rmtree(OUT, ignore_errors=True)
    os.makedirs(OUT)
    for n in items:
        url = post_url(n)
        d = iso_date(n)
        ld = {'@context': 'https://schema.org', '@type': 'NewsArticle', 'headline': n.get('title', ''),
              'image': [abs_img(n.get('image'))], 'mainEntityOfPage': url,
              'author': {'@type': 'Organization', 'name': 'Shadharon TV'},
              'publisher': {'@type': 'Organization', 'name': 'Shadharon TV',
                            'logo': {'@type': 'ImageObject', 'url': SITE + '/images/site/logo.webp'}}}
        if d:
            ld['datePublished'] = d
        desc = e(excerpt(n.get('metaDescription') or n.get('subtitle') or n.get('body')))
        page = PAGE.format(
            title=e(n.get('metaTitle') or n.get('title')), desc=desc, url=url,
            image=e(abs_img(n.get('image'))), ld=json.dumps(ld, ensure_ascii=False).replace('</', '<\\/'),
            header=HEADER.format(R='../'), footer=FOOTER.format(R='../'), article=article_html(n, items))
        with open(os.path.join(OUT, f'{n["slug"]}.html'), 'w', encoding='utf-8') as f:
            f.write(page)
        # পুরোনো news/<id>.html লিংক নতুন লিংকে চলে যাবে
        with open(os.path.join(OUT, f'{n["id"]}.html'), 'w', encoding='utf-8') as f:
            f.write(STUB.format(title=e(n.get('title')), desc=desc, url=url, slug=n['slug'], image=e(abs_img(n.get('image')))))

    # সরিয়ে ফেলা (ডুপ্লিকেট) সংবাদের পুরোনো লিংক data/redirects.json অনুযায়ী আসল সংবাদে চলে যাবে (৪০৪ হবে না)
    rpath = os.path.join(ROOT, 'data', 'redirects.json')
    if os.path.exists(rpath):
        by_slug = {n['slug']: n for n in items}
        for old, target in json.load(open(rpath, encoding='utf-8')).items():
            t = by_slug.get(target)
            if not t or old in by_slug or os.path.exists(os.path.join(OUT, f'{old}.html')):
                continue
            tdesc = e(excerpt(t.get('metaDescription') or t.get('subtitle') or t.get('body')))
            with open(os.path.join(OUT, f'{old}.html'), 'w', encoding='utf-8') as f:
                f.write(STUB.format(title=e(t.get('title')), desc=tdesc, url=post_url(t), slug=t['slug'], image=e(abs_img(t.get('image')))))

    urls = ['', 'News.html', 'registration.html', 'song.html', 'acting.html', 'about.html', 'contact.html', 'privacy-policy.html', 'terms.html']
    rows = [f'<url><loc>{SITE}/{u}</loc></url>' for u in urls]
    for n in items:
        d = iso_date(n)
        rows.append(f'<url><loc>{post_url(n)}</loc>' + (f'<lastmod>{d}</lastmod>' if d else '') + '</url>')
    with open(os.path.join(ROOT, 'sitemap.xml'), 'w', encoding='utf-8') as f:
        f.write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
                + '\n'.join(rows) + '\n</urlset>\n')
    print(f'{len(items)}টি সংবাদ পেজ (+ পুরোনো id-লিংকের {len(items)}টি রিডাইরেক্ট) + sitemap.xml তৈরি হয়েছে')


if __name__ == '__main__':
    main()
