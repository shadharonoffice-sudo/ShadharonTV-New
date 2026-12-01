// বাংলা শিরোনাম → ইংরেজি অক্ষরের URL।
// ওয়েবসাইটের js/slug.js ও tools/build_news.py-এর সঙ্গে হুবহু এক নিয়ম, তাই Studio-তে দেখানো URL আর সাইটের URL এক থাকে।

const C: Record<string, string> = {'ক': 'k', 'খ': 'kh', 'গ': 'g', 'ঘ': 'gh', 'ঙ': 'ng', 'চ': 'ch', 'ছ': 'chh', 'জ': 'j', 'ঝ': 'jh', 'ঞ': 'n', 'ট': 't', 'ঠ': 'th', 'ড': 'd', 'ঢ': 'dh', 'ণ': 'n', 'ত': 't', 'থ': 'th', 'দ': 'd', 'ধ': 'dh', 'ন': 'n', 'প': 'p', 'ফ': 'f', 'ব': 'b', 'ভ': 'bh', 'ম': 'm', 'য': 'j', 'র': 'r', 'ল': 'l', 'শ': 'sh', 'ষ': 'sh', 'স': 's', 'হ': 'h', 'ৎ': 't'}
const V: Record<string, string> = {'অ': 'o', 'আ': 'a', 'ই': 'i', 'ঈ': 'i', 'উ': 'u', 'ঊ': 'u', 'ঋ': 'ri', 'এ': 'e', 'ঐ': 'oi', 'ও': 'o', 'ঔ': 'ou'}
const M: Record<string, string> = {'া': 'a', 'ি': 'i', 'ী': 'i', 'ু': 'u', 'ূ': 'u', 'ৃ': 'ri', 'ে': 'e', 'ৈ': 'oi', 'ো': 'o', 'ৌ': 'ou'}
const DIG: Record<string, string> = {'০': '0', '১': '1', '২': '2', '৩': '3', '৪': '4', '৫': '5', '৬': '6', '৭': '7', '৮': '8', '৯': '9'}
const HAL = '\u09CD'
const NUKTA = '\u09BC'

const has = (o: Record<string, string>, k: string | undefined): k is string =>
  k !== undefined && Object.prototype.hasOwnProperty.call(o, k)

function roman(text: string): string {
  const s = String(text || '').normalize('NFC').replace(/[\u200C\u200D]/g, '')
  const n = s.length
  let out = ''
  let i = 0
  while (i < n) {
    const ch = s[i]
    if (has(C, ch)) {
      let r = C[ch]
      let j = i + 1
      if (s[j] === NUKTA) {
        r = ch === 'ড' ? 'r' : ch === 'ঢ' ? 'rh' : ch === 'য' ? 'y' : r
        j++
      } else if (ch === 'য' && i > 0 && s[i - 1] === HAL) {
        r = 'y'
      } else if (ch === 'ক' && s[j] === HAL && s[j + 1] === 'ষ') {
        r = 'kkh'
        j += 2
      } else if (ch === 'জ' && s[j] === HAL && s[j + 1] === 'ঞ') {
        r = 'gg'
        j += 2
      }
      const nx = s[j]
      if (has(M, nx)) {
        out += r + M[nx]
        i = j + 1
      } else if (nx === HAL) {
        out += r
        i = j + 1
      } else {
        let o = ''
        if (has(C, nx) || nx === 'ং') {
          o = 'o'
          const pv = s[i - 1]
          const after = s[j + 1]
          if ((has(M, pv) || has(V, pv)) && has(C, nx) && after !== undefined && after >= '\u0980' && after <= '\u09FF') o = ''
        }
        out += r + o
        i = j
      }
    } else if (has(V, ch)) {
      out += V[ch]
      i++
    } else if (ch === 'ং') {
      out += 'ng'
      i++
    } else if (ch === 'ঃ' || ch === 'ঁ' || ch === HAL || ch === NUKTA) {
      i++
    } else if (has(DIG, ch)) {
      out += DIG[ch]
      i++
    } else {
      out += ch
      i++
    }
  }
  return out
}

export const bnSlugify = (input: string): string => {
  let s = roman(input).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')
  if (s.length > 70) {
    s = s.slice(0, 70)
    const k = s.lastIndexOf('-')
    if (k > 20) s = s.slice(0, k)
    s = s.replace(/-+$/g, '')
  }
  if (!s) s = 'news'
  if (/^\d+$/.test(s)) s = 'news-' + s
  return s
}
