/* সংবাদ পোর্টাল: সংবাদ দেখানো, খোঁজা, লাইভ টিভি আর অ্যাডমিন প্যানেল */

const TV_DATABASE = [];   // অন্য চ্যানেলের লিঙ্ক মুছে ফেলা হয়েছে

const CONFIG = {
    USER: "shadharonoffice-sudo",
    REPO: "Shadharontv",
    FILE: "data/news.json",
    CATS: ["জাতীয়", "আন্তর্জাতিক", "রাজনীতি", "খেলা", "বিনোদন", "প্রযুক্তি", "স্বাস্থ্য", "লাইফস্টাইল", "প্রবাসী সংবাদ", "বিজ্ঞান ও তথ্যপ্রযুক্তি"]
};
const FALLBACK_IMG = 'images/site/logo.webp';   // ছবি না পেলে এটা দেখাবে
const PAGE_SIZE = 12;                           // একবারে কতগুলো সংবাদ
const $ = id => document.getElementById(id);

// সংবাদের লেখায় < > " থাকলেও পেজ যেন না ভাঙে
function esc(t) {
    return String(t == null ? '' : t).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
}
const newsLink = n => 'news/' + (n.slug || n.id) + '.html';   // প্রতিটি সংবাদের আলাদা লিংক (slug না থাকলে id)
const imgFix = "this.onerror=null;this.src='" + FALLBACK_IMG + "'";
const excerpt = (t, n) => { t = String(t || '').replace(/\s+/g, ' ').trim(); return t.length > n ? t.slice(0, n).trim() + '…' : t; };

/* ---------- লাইভ টিভি (video.js দরকার হলে তবেই লোড হয়, তাই পেজ দ্রুত খোলে) ---------- */
let tvPlayer, vjsLoading;
function loadVideoJs() {
    if (window.videojs) return Promise.resolve();
    if (vjsLoading) return vjsLoading;
    vjsLoading = new Promise((ok, fail) => {
        const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'https://vjs.zencdn.net/7.20.3/video-js.css'; document.head.appendChild(l);
        const s = document.createElement('script'); s.src = 'https://vjs.zencdn.net/7.20.3/video.min.js';
        s.onload = ok; s.onerror = () => { vjsLoading = null; fail(); }; document.head.appendChild(s);
    });
    return vjsLoading;
}
async function openTV() {
    $('tvPortal').style.display = 'block';
    document.body.style.overflow = 'hidden';
    renderTV(TV_DATABASE);
    try { await loadVideoJs(); } catch (e) { alert('টিভি প্লেয়ার লোড হয়নি। ইন্টারনেট দেখে আবার চেষ্টা করুন।'); return; }
    if (!tvPlayer) tvPlayer = videojs('tv-player');
}
function closeTV() {
    $('tvPortal').style.display = 'none';
    document.body.style.overflow = 'auto';
    if (tvPlayer) { tvPlayer.pause(); tvPlayer.src(''); }
}
function renderTV(list) {
    const box = $('tvList');
    box.innerHTML = '';
    list.forEach(ch => {
        const div = document.createElement('div');
        div.className = 'tv-card';
        div.innerHTML = `<span>📺 ${esc(ch.name)}</span>`;
        div.onclick = () => {
            if (!tvPlayer) return;
            tvPlayer.src({ type: 'application/x-mpegURL', src: ch.url });
            tvPlayer.play();
            $('tvPortal').scrollTo({ top: 0, behavior: 'smooth' });
        };
        box.appendChild(div);
    });
}
function filterTV() {
    const q = $('tvSearch').value.toLowerCase();
    renderTV(TV_DATABASE.filter(ch => ch.name.toLowerCase().includes(q)));
}

/* ---------- সংবাদ ---------- */
let currentList = [], shown = 0;
const state = { cat: 'all', q: '' };

async function fetchNews() {
    // আগে GitHub থেকে সদ্য-দেওয়া ফাইল, না পেলে সাইটের নিজের ফাইল
    const urls = [`https://raw.githubusercontent.com/${CONFIG.USER}/${CONFIG.REPO}/main/${CONFIG.FILE}?v=${Date.now()}`, CONFIG.FILE];
    for (const u of urls) {
        try { const r = await fetch(u); if (r.ok) return await r.json(); } catch (e) { /* পরেরটা */ }
    }
    throw new Error('news load failed');
}

function card(n) {
    return `<a class="card" href="${newsLink(n)}"><div class="card-img">
        <img src="${esc(n.image)}" alt="" loading="lazy" decoding="async" onerror="${imgFix}"><span class="badge">${esc(n.category)}</span></div>
        <div class="card-b"><h3>${esc(n.title)}</h3><p class="card-d">${esc(n.date)}</p></div></a>`;
}

function render() {
    const q = state.q.trim().toLowerCase();
    let list = window.db.filter(n => (state.cat === 'all' || n.category === state.cat) &&
        (!q || (n.title + ' ' + (n.body || '') + ' ' + (n.subtitle || '')).toLowerCase().includes(q)));
    currentList = [...list].reverse();                 // নতুন সংবাদ আগে
    const top = currentList[0];

    $('heroMain').innerHTML = top ? `
        <a class="hero-main" href="${newsLink(top)}">
            <div class="card-img"><img src="${esc(top.image)}" alt="" fetchpriority="high" decoding="async" onerror="${imgFix}"><span class="badge">${esc(top.category)}</span></div>
            <div class="hero-info"><h2>${esc(top.title)}</h2><p>${esc(excerpt(top.subtitle || top.body, 170))}</p><small>📅 ${esc(top.date)}</small></div>
        </a>` : '';
    $('heroSide').innerHTML = currentList.slice(1, 5).map(n => `
        <a class="side-card" href="${newsLink(n)}"><img src="${esc(n.image)}" alt="" loading="lazy" decoding="async" onerror="${imgFix}">
        <div><span class="cat-tag">${esc(n.category)}</span><h4>${esc(n.title)}</h4></div></a>`).join('');
    $('mainGrid').innerHTML = '';
    $('gridTitle').style.display = currentList.length > 5 ? '' : 'none';
    if (!top) { $('mainGrid').innerHTML = '<p class="empty">কোনো সংবাদ পাওয়া যায়নি।</p>'; $('moreBtn').style.display = 'none'; return; }
    shown = 5; showMore();
}

function showMore() {
    const next = currentList.slice(shown, shown + PAGE_SIZE);
    $('mainGrid').insertAdjacentHTML('beforeend', next.map(card).join(''));
    shown += next.length;
    $('moreBtn').style.display = shown < currentList.length ? 'inline-block' : 'none';
}

function syncUrl() {
    const p = new URLSearchParams();
    if (state.cat !== 'all') p.set('cat', state.cat);
    if (state.q) p.set('q', state.q);
    history.replaceState(null, '', location.pathname + (p.toString() ? '?' + p : ''));
}

function setCat(cat) {
    state.cat = cat;
    document.querySelectorAll('.nav-item').forEach(i => i.classList.toggle('active', i.dataset.cat === cat));
    render(); syncUrl();
}

function startTicker() {
    const items = window.db.slice(-8).reverse().map(n => `<a href="${newsLink(n)}">${esc(n.title)}</a>`).join('');
    const t = $('tickerText');
    t.innerHTML = items + items;                       // দুইবার, যাতে ঘুরতে থাকলে ফাঁক না পড়ে
    t.style.animationDuration = Math.max(40, window.db.slice(-8).reduce((s, n) => s + n.title.length, 0) * 0.35) + 's';
}

async function loadApp() {
    const clock = $('dateClock');
    const tick = () => { clock.textContent = new Date().toLocaleString('bn-BD', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' }); };
    tick(); setInterval(tick, 30000);
    CONFIG.CATS.forEach(c => { $('postCat').innerHTML += `<option value="${esc(c)}">${esc(c)}</option>`; });

    try {
        window.db = (await fetchNews()).map((item, i) => ({ ...item, id: item.id != null ? item.id : i + 1 }));
    } catch (e) {
        $('heroMain').innerHTML = '<p class="empty">সংবাদ লোড করা যায়নি। একটু পরে আবার চেষ্টা করুন।</p>';
        $('mainGrid').innerHTML = '';
        return;
    }

    const cats = [...CONFIG.CATS];
    window.db.forEach(n => { if (n.category && !cats.includes(n.category)) cats.push(n.category); });
    $('catBar').innerHTML = `<button class="nav-item" data-cat="all">প্রচ্ছদ</button>` +
        cats.map(c => `<button class="nav-item" data-cat="${esc(c)}">${esc(c)}</button>`).join('');
    $('catBar').addEventListener('click', e => { const b = e.target.closest('.nav-item'); if (b) setCat(b.dataset.cat); });

    const p = new URLSearchParams(location.search);
    state.cat = cats.includes(p.get('cat')) ? p.get('cat') : 'all';
    state.q = p.get('q') || '';
    $('q').value = state.q;
    $('q').addEventListener('input', e => { state.q = e.target.value; render(); syncUrl(); });
    $('searchForm').addEventListener('submit', e => e.preventDefault());
    document.querySelectorAll('.nav-item').forEach(i => i.classList.toggle('active', i.dataset.cat === state.cat));

    startTicker();
    render();
    if (p.get('tv') === '1') openTV();
}

/* ---------- অ্যাডমিন (কিবোর্ডে A চাপলে) ---------- */
window.addEventListener('keydown', e => {
    const t = e.target.tagName;
    if (e.key.toLowerCase() === 'a' && t !== 'INPUT' && t !== 'TEXTAREA' && t !== 'SELECT') $('adminPanel').style.display = 'flex';
    if (e.key === 'Escape') { closeTV(); $('adminPanel').style.display = 'none'; }
});

async function uploadToImgBB(input) {
    if (!input.files[0]) return;
    const key = $('imgbbKey').value.trim();
    if (!key) { alert('আগে ImgBB Key বক্সে আপনার ImgBB কী দিন।'); input.value = ''; return; }
    const fd = new FormData(); fd.append('image', input.files[0]);
    try {
        const res = await fetch(`https://api.imgbb.com/1/upload?key=${encodeURIComponent(key)}`, { method: 'POST', body: fd });
        const d = await res.json();
        $('finalImg').value = d.data.url;
        alert('ছবি সফলভাবে আপলোড হয়েছে!');
    } catch (e) { alert('ছবি আপলোডে সমস্যা হয়েছে।'); }
}

function wordCount() {
    const c = ($('postBod').value.match(/\S+/g) || []).length, h = $('wordHint');
    h.textContent = c + ' শব্দ' + (c < 100 ? ' (১০০-র কম হলে বিজ্ঞাপন আসবে না, ২০০+ ভালো)' : '');
    h.style.color = c < 100 ? '#f59e0b' : '#22c55e';
}

async function submitNews() {
    const tok = $('ghToken').value.trim();
    const title = $('postTit').value.trim();
    const body = $('postBod').value.trim();
    const category = $('postCat').value;
    const image = $('finalImg').value || FALLBACK_IMG;
    if (!tok || !title || !body) { alert('অনুগ্রহ করে টোকেন, শিরোনাম এবং সংবাদের বিবরণ দিন।'); return; }
    const source = $('postSrc') ? $('postSrc').value.trim() : '';
    const words = (body.match(/\S+/g) || []).length;
    if (words < 100 && !confirm('এই সংবাদটি মাত্র ' + words + ' শব্দের। ১০০ শব্দের কম লেখায় বিজ্ঞাপন আসে না, আর Google-ও এমন পেজকে কম মানের ধরতে পারে। তবুও পাবলিশ করবেন?')) return;

    const btn = $('subBtn');
    btn.textContent = 'পাবলিশ হচ্ছে...'; btn.disabled = true;
    const api = `https://api.github.com/repos/${CONFIG.USER}/${CONFIG.REPO}/contents/${CONFIG.FILE}`;
    try {
        const res = await fetch(api, { headers: { Authorization: `token ${tok}` } });
        const fileData = await res.json();
        if (!fileData.content) throw new Error('read failed');
        const list = JSON.parse(decodeURIComponent(escape(atob(fileData.content.replace(/\n/g, '')))));

        const nextId = list.reduce((m, n, i) => Math.max(m, n.id != null ? Number(n.id) : i + 1), 0) + 1;
        const now = new Date();
        const slug = uniqueSlug(title, list.map(n => n.slug).filter(Boolean));   // শিরোনাম থেকে ইংরেজি URL, কখনো দুটো এক হয় না
        list.push({
            id: nextId, slug, title, body, image, category,
            date: now.toLocaleDateString('bn-BD', { day: 'numeric', month: 'long' }) + ', ' + now.toLocaleDateString('bn-BD', { year: 'numeric' }),
            published: now.toISOString().slice(0, 10),
            ...(source ? { source } : {})
        });

        const put = await fetch(api, {
            method: 'PUT',
            headers: { Authorization: `token ${tok}`, 'Content-Type': 'application/json' },
            body: JSON.stringify({ message: 'Add News via Web Panel', content: btoa(unescape(encodeURIComponent(JSON.stringify(list, null, 2)))), sha: fileData.sha })
        });
        if (!put.ok) throw new Error('publish failed');
        alert('সংবাদ সফলভাবে পাবলিশ হয়েছে! সংবাদের নিজস্ব পেজ তৈরি হতে ১-২ মিনিট লাগতে পারে।');
        location.reload();
    } catch (e) {
        alert('পাবলিশ করতে ব্যর্থ হয়েছে। টোকেন বা নেটওয়ার্ক চেক করুন।');
        btn.textContent = 'পাবলিশ করুন'; btn.disabled = false;
    }
}

loadApp();
