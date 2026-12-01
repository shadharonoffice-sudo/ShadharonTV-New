// বাংলা শিরোনাম থেকে ইংরেজি অক্ষরের URL (slug) তৈরির ফাংশন

const bnMap: Record<string, string> = {
  'অ':'o','আ':'a','ই':'i','ঈ':'i','উ':'u','ঊ':'u','ঋ':'ri',
  'এ':'e','ঐ':'oi','ও':'o','ঔ':'ou',

  'া':'a','ি':'i','ী':'i','ু':'u','ূ':'u','ৃ':'ri',
  'ে':'e','ৈ':'oi','ো':'o','ৌ':'ou',

  'ক':'k','খ':'kh','গ':'g','ঘ':'gh','ঙ':'ng',
  'চ':'ch','ছ':'chh','জ':'j','ঝ':'jh','ঞ':'n',

  'ট':'t','ঠ':'th','ড':'d','ঢ':'dh','ণ':'n',
  'ত':'t','থ':'th','দ':'d','ধ':'dh','ন':'n',

  'প':'p','ফ':'f','ব':'b','ভ':'v','ম':'m',
  'য':'j','র':'r','ল':'l','শ':'sh','ষ':'sh',
  'স':'s','হ':'h',

  'ৎ':'t','ং':'ng','ঃ':'','ঁ':'',
  '্':'','়':'',

  '০':'0','১':'1','২':'2','৩':'3','৪':'4',
  '৫':'5','৬':'6','৭':'7','৮':'8','৯':'9',
}

export const bnSlugify = (input: string): string => {
  return input
    .replace(/\u09A1\u09BC|\u09DC/g, 'r')
    .replace(/\u09A2\u09BC|\u09DD/g, 'rh')
    .replace(/\u09AF\u09BC|\u09DF/g, 'y')
    .split('')
    .map((char) =>
      Object.prototype.hasOwnProperty.call(bnMap, char) ? bnMap[char] : char
    )
    .join('')
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .slice(0, 96)
    .replace(/^-+|-+$/g, '')
}
