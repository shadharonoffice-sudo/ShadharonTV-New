/* বাংলা শিরোনাম → ইংরেজি অক্ষরের URL (যেমন "২ মামলায় আইভীর জামিন" → "2-mamlay-aibhir-jamin").
   tools/build_news.py-এর slugify() এর সাথে হুবহু এক নিয়ম — দুটো একসাথে বদলাতে হবে। */
(function (root) {
  var C = { 'ক': 'k', 'খ': 'kh', 'গ': 'g', 'ঘ': 'gh', 'ঙ': 'ng', 'চ': 'ch', 'ছ': 'chh', 'জ': 'j', 'ঝ': 'jh', 'ঞ': 'n', 'ট': 't', 'ঠ': 'th', 'ড': 'd', 'ঢ': 'dh', 'ণ': 'n', 'ত': 't', 'থ': 'th', 'দ': 'd', 'ধ': 'dh', 'ন': 'n', 'প': 'p', 'ফ': 'f', 'ব': 'b', 'ভ': 'bh', 'ম': 'm', 'য': 'j', 'র': 'r', 'ল': 'l', 'শ': 'sh', 'ষ': 'sh', 'স': 's', 'হ': 'h', 'ৎ': 't' };
  var V = { 'অ': 'o', 'আ': 'a', 'ই': 'i', 'ঈ': 'i', 'উ': 'u', 'ঊ': 'u', 'ঋ': 'ri', 'এ': 'e', 'ঐ': 'oi', 'ও': 'o', 'ঔ': 'ou' };
  var M = { 'া': 'a', 'ি': 'i', 'ী': 'i', 'ু': 'u', 'ূ': 'u', 'ৃ': 'ri', 'ে': 'e', 'ৈ': 'oi', 'ো': 'o', 'ৌ': 'ou' };
  var DIG = { '০': '0', '১': '1', '২': '2', '৩': '3', '৪': '4', '৫': '5', '৬': '6', '৭': '7', '৮': '8', '৯': '9' };
  var HAL = '\u09CD', NUKTA = '\u09BC';

  function roman(text) {
    var s = String(text || '').normalize('NFC').replace(/[\u200C\u200D]/g, ''), out = '', i = 0, n = s.length;
    while (i < n) {
      var ch = s[i];
      if (C[ch]) {
        var r = C[ch], j = i + 1;
        if (s[j] === NUKTA) {                       // ড় ঢ় য়
          r = ch === 'ড' ? 'r' : ch === 'ঢ' ? 'rh' : ch === 'য' ? 'y' : r; j++;
        } else if (ch === 'য' && i > 0 && s[i - 1] === HAL) {   // য-ফলা
          r = 'y';
        } else if (ch === 'ক' && s[j] === HAL && s[j + 1] === 'ষ') { r = 'kkh'; j += 2; }
        else if (ch === 'জ' && s[j] === HAL && s[j + 1] === 'ঞ') { r = 'gg'; j += 2; }
        var nx = s[j];
        if (M[nx]) { out += r + M[nx]; i = j + 1; }
        else if (nx === HAL) { out += r; i = j + 1; }
        else {                                         // স্বরচিহ্ন নেই: পরে ব্যঞ্জন থাকলে 'o' বসে, শব্দের শেষে বসে না
          var o = '';
          if (C[nx] || nx === 'ং') {
            o = 'o';
            // আগে স্বর/স্বরচিহ্ন থাকলে (মামলা, সামনে) 'o' বাদ; তবে পরের ব্যঞ্জনটা শব্দের শেষে হলে (কারণ, ভয়াবহ) থাকে
            var pv = s[i - 1];
            if ((M[pv] || V[pv]) && C[nx] && s[j + 1] !== undefined && s[j + 1] >= '\u0980' && s[j + 1] <= '\u09FF') o = '';
          }
          out += r + o;
          i = j;
        }
      } else if (V[ch]) { out += V[ch]; i++; }
      else if (ch === 'ং') { out += 'ng'; i++; }
      else if (ch === 'ঃ' || ch === 'ঁ' || ch === HAL || ch === NUKTA) { i++; }
      else if (DIG[ch]) { out += DIG[ch]; i++; }
      else { out += ch; i++; }
    }
    return out;
  }

  function slugify(title) {
    var s = roman(title).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
    if (s.length > 70) { s = s.slice(0, 70); var k = s.lastIndexOf('-'); if (k > 20) s = s.slice(0, k); s = s.replace(/-+$/g, ''); }
    if (!s) s = 'news';
    if (/^\d+$/.test(s)) s = 'news-' + s;              // শুধু সংখ্যা হলে পুরোনো id-লিংকের সাথে মিশে যেত
    return s;
  }

  // used = আগে থেকে থাকা slug-এর তালিকা; একই হলে -2, -3 ... বসে
  function uniqueSlug(title, used) {
    var base = slugify(title), s = base, k = 2;
    while (used.indexOf(s) !== -1) s = base + '-' + (k++);
    return s;
  }

  root.slugify = slugify; root.uniqueSlug = uniqueSlug;
  if (typeof module !== 'undefined') module.exports = { slugify: slugify, uniqueSlug: uniqueSlug };
})(typeof window !== 'undefined' ? window : globalThis);
