// ============================================================
// Sanity থেকে সংবাদ এনে প্রতিটির জন্য আলাদা HTML পেজ তৈরি করে।
// চালানোর নিয়ম (রিপোজিটরির মূল ফোল্ডার থেকে):  node scripts/build-news.mjs
// আউটপুট:  news/<slug>.html,  data/news.json,  sitemap-news.xml
// কোনো বাইরের প্যাকেজ লাগে না (Node 18+)।
// ============================================================
import fs from 'node:fs/promises'
import path from 'node:path'

const PROJECT_ID = process.env.SANITY_PROJECT_ID || 'ivltg9o7'
const DATASET = process.env.SANITY_DATASET || 'production'
const API_VERSION = '2026-11-30'
const SITE = (process.env.SITE_URL || 'https://shadharontv.com').replace(/\/$/, '')
const MARKER = '<!-- sanity-generated -->'

const ROOT = process.cwd()
const NEWS_DIR = path.join(ROOT, 'news')
const DATA_DIR = path.join(ROOT, 'data')

// Published, ট্র্যাশে নেই এমন সংবাদ (draft নয়)
const QUERY = `*[_type == "news" && !(_id in path("drafts.**")) && trashed != true && defined(slug.current)]
  | order(publishedAt desc){
  _id, title, "slug": slug.current, subtitle, body, date, publishedAt, _updatedAt, source,
  "category": category->title,
  "categorySlug": category->slug.current,
  "image": image.asset->url,
  "imageAlt": image.alt,
  "imageCaption": image.caption,
  "author": coalesce(author->name, meta_information.author),
  "authorRole": coalesce(author->role, meta_information.role),
  "readingTime": meta_information.reading_time,
  "metaTitle": seo.metaTitle,
  "metaDescription": seo.metaDescription
}`

// ---------- ছোট সহায়ক ফাংশন ----------
const esc = (s = '') =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

const cleanSlug = (s) => String(s || '').toLowerCase().replace(/[^a-z0-9-]/g, '').replace(/-+/g, '-').replace(/^-|-$/g, '')

const clip = (s, n) => {
  const t = String(s || '').replace(/\s+/g, ' ').trim()
  return t.length > n ? t.slice(0, n - 1).trim() + '…' : t
}

function bodyToHtml(body = '') {
  const paras = String(body)
    .split(/\r?\n+/)
    .map((p) => p.trim())
    .filter(Boolean)
    .map((p) => `<p>${esc(p)}</p>`)
  // ২য় অনুচ্ছেদের পর বিজ্ঞাপনের জায়গা
  if (paras.length > 3) paras.splice(2, 0, '<div class="ad-slot" data-ad="news-middle"></div>')
  return paras.join('\n      ')
}

function render(tpl, map) {
  return tpl.replace(/\{\{(\w+)\}\}/g, (_, key) => (key in map ? map[key] : ''))
}

async function fetchNews() {
  if (process.env.SANITY_MOCK_FILE) {
    return JSON.parse(await fs.readFile(process.env.SANITY_MOCK_FILE, 'utf8'))
  }
  const url = `https://${PROJECT_ID}.api.sanity.io/v${API_VERSION}/data/query/${DATASET}?query=${encodeURIComponent(QUERY)}`
  const res = await fetch(url)
  if (!res.ok) {
    throw new Error(`Sanity থেকে ডেটা আনা যায়নি: ${res.status} ${await res.text()}`)
  }
  const json = await res.json()
  return json.result || []
}

// ---------- মূল কাজ ----------
// একই নামে হাতে লেখা পুরোনো পেজ থাকলে সেটি যেন মুছে/বদলে না যায়
async function isHandMade(slug) {
  try {
    const head = (await fs.readFile(path.join(NEWS_DIR, `${slug}.html`), 'utf8')).slice(0, 300)
    return !head.includes(MARKER)
  } catch {
    return false
  }
}

async function main() {
  const tpl = await fs.readFile(path.join(ROOT, 'scripts', 'news-template.html'), 'utf8')
  const items = await fetchNews()
  console.log(`Sanity থেকে ${items.length}টি সংবাদ পাওয়া গেছে`)

  await fs.mkdir(NEWS_DIR, {recursive: true})
  await fs.mkdir(DATA_DIR, {recursive: true})

  const used = new Set()
  const list = []

  for (const n of items) {
    // একই slug দুইবার এলে শেষে সংখ্যা বসবে
    let slug = cleanSlug(n.slug) || cleanSlug(n._id)
    const base = slug
    let i = 2
    while (used.has(slug) || (await isHandMade(slug))) slug = `${base}-${i++}`
    used.add(slug)

    const url = `${SITE}/news/${slug}.html`
    const metaTitle = clip(n.metaTitle || n.title, 70)
    const metaDesc = clip(n.metaDescription || n.subtitle || n.body, 160)
    const dateText = n.date || (n.publishedAt ? new Date(n.publishedAt).toLocaleDateString('bn-BD', {day: 'numeric', month: 'long', year: 'numeric'}) : '')

    const authorLine = [
      n.author ? `লেখক: ${esc(n.author)}${n.authorRole ? ` (${esc(n.authorRole)})` : ''}` : '',
      esc(dateText),
      n.readingTime ? `পড়ার সময়: ${esc(n.readingTime)}` : '',
    ]
      .filter(Boolean)
      .join(' • ')

    const figure = n.image
      ? `<figure>
      <img src="${esc(n.image)}?w=1200&auto=format" alt="${esc(n.imageAlt || n.title)}" loading="eager">
      ${n.imageCaption ? `<figcaption>${esc(n.imageCaption)}</figcaption>` : ''}
    </figure>`
      : ''

    const jsonLd = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'NewsArticle',
      headline: metaTitle,
      description: metaDesc,
      image: n.image ? [n.image] : undefined,
      datePublished: n.publishedAt,
      dateModified: n._updatedAt || n.publishedAt,
      author: n.author ? [{'@type': 'Person', name: n.author}] : undefined,
      publisher: {'@type': 'Organization', name: 'Shadharon TV'},
      mainEntityOfPage: url,
    }).replace(/</g, '\\u003c')

    const html = render(tpl, {
      META_TITLE: esc(metaTitle),
      META_DESC: esc(metaDesc),
      URL: esc(url),
      URL_ENC: encodeURIComponent(url),
      IMAGE_OG: esc(n.image ? `${n.image}?w=1200&h=630&fit=crop&auto=format` : ''),
      JSON_LD: jsonLd,
      CATEGORY: esc(n.category || ''),
      CATEGORY_SLUG: esc(n.categorySlug || ''),
      TITLE: esc(n.title),
      SUBTITLE: esc(n.subtitle || ''),
      AUTHOR_LINE: authorLine,
      FIGURE: figure,
      BODY_HTML: bodyToHtml(n.body),
      SOURCE_LINE: n.source ? `সূত্র: ${esc(n.source)}` : '',
    })

    await fs.writeFile(path.join(NEWS_DIR, `${slug}.html`), html, 'utf8')

    list.push({
      id: n._id,
      title: n.title,
      slug,
      url: `/news/${slug}.html`,
      category: n.category || '',
      categorySlug: n.categorySlug || '',
      subtitle: n.subtitle || '',
      image: n.image || '',
      date: dateText,
      publishedAt: n.publishedAt || '',
      updatedAt: n._updatedAt || '',
    })
  }

  // ট্র্যাশ/Unpublish/Delete করা সংবাদের পুরোনো পেজ মুছে ফেলা।
  // শুধু সেই ফাইল মুছবে যেগুলোর ভেতরে sanity-generated চিহ্ন আছে — হাতে লেখা পুরোনো ৭৪টি পেজ অক্ষত থাকবে।
  for (const file of await fs.readdir(NEWS_DIR)) {
    if (!file.endsWith('.html')) continue
    if (used.has(file.replace(/\.html$/, ''))) continue
    const head = (await fs.readFile(path.join(NEWS_DIR, file), 'utf8')).slice(0, 300)
    if (head.includes(MARKER)) {
      await fs.unlink(path.join(NEWS_DIR, file))
      console.log(`মুছে ফেলা হয়েছে (আর প্রকাশিত নয়): news/${file}`)
    }
  }

  await fs.writeFile(path.join(DATA_DIR, 'news.json'), JSON.stringify(list, null, 2), 'utf8')

  const urls = list
    .map(
      (n) =>
        `  <url><loc>${esc(SITE + n.url)}</loc>${n.updatedAt ? `<lastmod>${esc(n.updatedAt.slice(0, 10))}</lastmod>` : ''}</url>`
    )
    .join('\n')
  await fs.writeFile(
    path.join(ROOT, 'sitemap-news.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    'utf8'
  )

  console.log('সম্পন্ন: news/, data/news.json, sitemap-news.xml তৈরি হয়েছে')
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
