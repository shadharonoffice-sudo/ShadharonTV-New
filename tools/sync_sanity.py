#!/usr/bin/env python3
"""
Sanity-তে Publish করা সংবাদ data/news.json-এ আনে (আপনার বর্তমান ফরম্যাটেই)।
তারপর আগের মতোই tools/build_news.py পেজ, বিজ্ঞাপনের জায়গা ও sitemap.xml বানায়।

নিয়ম:
- Sanity থেকে আসা প্রতিটি সংবাদে "sanityId" ঘর থাকে। শুধু সেই সংবাদগুলোই এই স্ক্রিপ্ট যোগ/বদলায়/সরায়।
- আপনার ৭৪টি পুরোনো সংবাদ (sanityId নেই) এবং News.html-এর A-প্যানেলে দেওয়া সংবাদে হাত দেওয়া হয় না।
- নতুন সংবাদ তালিকার শেষে যোগ হয় (আপনার ফরম্যাটের মতো), নতুন id পায়।
- একবার তৈরি হওয়া সংবাদের id ও slug (লিংক) আর বদলায় না, Sanity-তে শিরোনাম বদলালেও।
- Sanity-তে Unpublish, Delete বা "ট্র্যাশে পাঠান" করলে সংবাদটি data/news.json থেকে সরে যায়।
- Sanity থেকে ডেটা আনতে ব্যর্থ হলে কোনো ফাইল বদলায় না।

চালানো:  python tools/sync_sanity.py
"""
import json, os, re, sys, unicodedata, urllib.parse, urllib.request
from datetime import datetime, timedelta, timezone

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from build_news import unique_slug  # noqa: E402  (একই slug নিয়ম)

ROOT = os.path.dirname(HERE)
NEWS_JSON = os.path.join(ROOT, 'data', 'news.json')
PROJECT_ID = os.environ.get('SANITY_PROJECT_ID', 'ivltg9o7')
DATASET = os.environ.get('SANITY_DATASET', 'production')
API_VERSION = '2026-11-30'

BN_DIGITS = '০১২৩৪৫৬৭৮৯'
BN_MONTHS = ['জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন', 'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর']

QUERY = '''*[_type == "news" && !(_id in path("drafts.**")) && trashed != true && defined(slug.current)]
  | order(publishedAt asc){
  _id, title, "slug": slug.current, subtitle, body, date, publishedAt, source,
  "category": category->title,
  "image": image.asset->url,
  "author": coalesce(author->name, meta_information.author),
  "authorRole": coalesce(author->role, meta_information.role),
  "readingTime": meta_information.reading_time,
  "metaTitle": seo.metaTitle,
  "metaDescription": seo.metaDescription
}'''


def fetch_sanity():
    mock = os.environ.get('SANITY_MOCK_FILE')
    if mock:
        return json.load(open(mock, encoding='utf-8'))
    url = f'https://{PROJECT_ID}.api.sanity.io/v{API_VERSION}/data/query/{DATASET}?query=' + urllib.parse.quote(QUERY)
    with urllib.request.urlopen(url, timeout=60) as r:
        data = json.load(r)
    if 'result' not in data:
        raise RuntimeError('Sanity-র উত্তরে result নেই: ' + str(data)[:300])
    return data['result']


def bn(n):
    return str(n).translate(str.maketrans('0123456789', BN_DIGITS))


def dhaka(iso):
    dt = datetime.fromisoformat(iso.replace('Z', '+00:00'))
    if dt.tzinfo is None:
        dt = dt.replace(tzinfo=timezone.utc)
    return dt.astimezone(timezone(timedelta(hours=6)))


def bn_date(iso):
    d = dhaka(iso)
    return f'{bn(d.day)} {BN_MONTHS[d.month - 1]}, {bn(d.year)}'


def clean(s):
    return re.sub(r'[ \t]+\n', '\n', str(s or '')).strip()


def build_entry(doc, canon_cats):
    cat = unicodedata.normalize('NFC', doc.get('category') or '').strip()
    cat = canon_cats.get(cat, cat)              # সাইটে ইতিমধ্যে থাকা বানানটাই ব্যবহার (ক্যাটাগরি ফিল্টার মেলাতে)
    e = {
        'title': clean(doc.get('title')),
        'body': clean(doc.get('body')),
        'image': (doc['image'] + '?w=1200&auto=format') if doc.get('image') else '',
        'category': cat,
        'date': clean(doc.get('date')) or (bn_date(doc['publishedAt']) if doc.get('publishedAt') else ''),
    }
    if doc.get('publishedAt'):
        e['published'] = dhaka(doc['publishedAt']).date().isoformat()
    if clean(doc.get('subtitle')):
        e['subtitle'] = clean(doc['subtitle'])
    if clean(doc.get('source')):
        e['source'] = clean(doc['source'])
    meta = {}
    if clean(doc.get('author')):
        meta['author'] = clean(doc['author'])
    if clean(doc.get('authorRole')):
        meta['role'] = clean(doc['authorRole'])
    if clean(doc.get('readingTime')):
        meta['reading_time'] = clean(doc['readingTime'])
    if meta:
        e['meta_information'] = meta
    if clean(doc.get('metaTitle')):
        e['metaTitle'] = clean(doc['metaTitle'])
    if clean(doc.get('metaDescription')):
        e['metaDescription'] = clean(doc['metaDescription'])
    return e


def main():
    docs = fetch_sanity()                       # ব্যর্থ হলে এখানেই থেমে যায়, কিছু বদলায় না
    items = json.load(open(NEWS_JSON, encoding='utf-8'))
    before = json.dumps(items, ensure_ascii=False, sort_keys=True)

    canon_cats = {unicodedata.normalize('NFC', n.get('category', '')): n.get('category', '') for n in items if n.get('category')}
    by_sid = {n['sanityId']: n for n in items if n.get('sanityId')}
    live_ids = {d['_id'] for d in docs}
    used = {n['slug'] for n in items if n.get('slug')}
    next_id = max([int(n['id']) for n in items if n.get('id') is not None] + [0]) + 1

    added = updated = 0
    for d in docs:
        entry = build_entry(d, canon_cats)
        if not entry['title'] or not entry['body']:
            print(f'বাদ: {d["_id"]} (শিরোনাম বা বিস্তারিত ফাঁকা)')
            continue
        old = by_sid.get(d['_id'])
        if old:                                  # আগের id ও slug একই থাকবে
            new = {'id': old['id'], 'slug': old['slug'], **entry, 'sanityId': d['_id']}
            if new != old:
                old.clear()
                old.update(new)
                updated += 1
        else:
            sl = d.get('slug') or ''
            if not (re.fullmatch(r'[a-z0-9]+(-[a-z0-9]+)*', sl) and not sl.isdigit()) or sl in used:
                sl = unique_slug(entry['title'], used)
            used.add(sl)
            items.append({'id': next_id, 'slug': sl, **entry, 'sanityId': d['_id']})
            next_id += 1
            added += 1

    kept = [n for n in items if not n.get('sanityId') or n['sanityId'] in live_ids]
    removed = len(items) - len(kept)
    items = kept

    after = json.dumps(items, ensure_ascii=False, sort_keys=True)
    if after == before:
        print('data/news.json-এ কোনো পরিবর্তন নেই')
        return
    with open(NEWS_JSON, 'w', encoding='utf-8') as f:
        json.dump(items, f, ensure_ascii=False, indent=2)
        f.write('\n')
    print(f'Sanity থেকে: {added}টি নতুন, {updated}টি হালনাগাদ, {removed}টি সরানো হয়েছে')


if __name__ == '__main__':
    main()
