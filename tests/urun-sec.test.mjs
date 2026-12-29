// Danışmanın sözüne göre ekrana doğru ürün kartı geliyor mu? Çalıştırma: node tests/urun-sec.test.mjs [html yolu]
import fs from 'node:fs';
const html = fs.readFileSync(process.argv[2] || new URL('../index.html', import.meta.url), 'utf8');
const katalog = JSON.parse(fs.readFileSync(new URL('./katalog.json', import.meta.url), 'utf8'));
const bas = html.indexOf('const sade='), son = html.indexOf('function istekBul');
const kod = html.slice(bas, son).replace(/\/\* URUN-SEC-SONU \*\/[\s\S]*$/, '');
const yap = () => new Function('katalog', kod + ';return{urunBul,dinle:typeof musteriDinle==="function"?musteriDinle:()=>{},duzelt:typeof kodDuzelt==="function"?kodDuzelt:k=>k,eski:typeof eskiKartlar==="function"?eskiKartlar:()=>[]}')(katalog);
// [müşterinin sözleri, danışmanın sözü, beklenen kodlar]
const S = [
  ['Ev için kullanacağım, kavanozda vakumlamak istiyorum.', 'Ev kullanımı ve kavanoz vakumlama için, içinde kavanoz vakumlama haznesi bulunan İnev üç modelimizi öneririm. Otuz santim mühürleme uzunluğuyla evdeki kavanozları vakumlar, fiyatı 4.141 TL.', 'İNEV3-KVH-Bz'],
  ['', 'İçinde kavanoz vakumlama haznesi bulunan İnev üç modelimizi öneririm.', 'İNEV3-KVH-Bz'],
  ['', 'İnev üç modelimizin fiyatı dört bin yüz kırk bir lira.', 'İNEV3-KVH-Bz'],
  ['', 'Ev tipi İNEV3 modelimizin güncel fiyatı 2.629 TL.', 'İNEV3'],
  ['', 'İnev üç iki bin altı yüz yirmi dokuz lira.', 'İNEV3'],
  ['Hangi renkleri var?', 'Profesyonel İn bir modelimizin siyah ve kırmızı renk seçenekleri var.', 'İN-1,İN-3'],
  ['Kırmızısı var mı?', 'Evet, profesyonel İn birin kırmızısı da var.', 'İN-3'],
  ['', 'Profesyonel İn bir modelimiz düz vakum torbasıyla çalışır.', 'İN-1'],
  ['', 'Profesyonel İn bir modelimizin vakumlu saklama kaplı seti de var.', 'İN-4-1'],
  ['', 'Profesyonel İn bir modelimizin kavanoz vakumlama hazneli seti var.', 'İN-KVH-4'],
  ['Kavanoz da vakumlayacağım.', 'Size ev tipi İnev bir modelimizi öneririm.', 'İNEV1KVHS'],
  ['Kavanoz da vakumlayacağım.|Haznesiz fiyatı ne kadar?', 'Ev tipi İnev üç uygun olur.', 'İNEV3'],
  ['Evde et saklayacağım.', 'Ev tipi İnev üç uygundur. Bu makineyle isterseniz kavanoz vakumlama haznesi de kullanabilirsiniz.', 'İNEV3'],
  ['Evde et saklayacağım.', 'İnev üç ile isterseniz kavanoz vakumlama haznesi de kullanabilirsiniz.', 'İNEV3'],
  ['Kavanoz için bakıyorum.', 'Haznesiz İnev üç 2.629 TL, kavanoz hazneli seti 4.141 TL.', 'İNEV3,İNEV3-KVH-Bz'],
  ['Kavanoz için, pembe olsun.', 'İnev üç pembe hazneli setimiz var.', 'İNEV3-KVH-P'],
  ['', 'İnev üçün kavanoz hazneli seti stokta.', 'İNEV3-KVH-Bz'],
  ['', 'İn prof bir hazneli bir makine; vakum derecesi doksan sekiz kilopaskal.', 'İN-PROF-1-METAL-1'],
  ['', 'Hazneli makinemiz İn prof bir, satış fiyatı yirmi üç bin yüz altı liradır.', 'İN-PROF-1-METAL-1'],
  ['', 'İN-PROF-1 modelimizi inceleyebilirsiniz. Fiyatı yirmi dört bin altı yüz on sekiz liradır.', 'İN-PROF-1-SİYAH-KVH'],
  ['İki kavanozu aynı anda vakumlamak istiyorum.', 'İn prof bir çoklu kavanoz setimiz uygundur.', 'İN-PROF-1-SİYAH-1-KVH*2'],
  ['Kavanoz lazım, iş yeri için.', 'Profesyonel İn bir modelimizi öneririm.', 'İN-KVH-4'],
  ['', 'Profesyonel İn bir modelimiz, fiyatı on dört bin beş yüz doksan lira.', 'İN-1'],
  ['Kavanoz lazım.', 'İnotonom bir tam otomatik modelimizdir.', 'İNOTONOM1KVÖ'],
  ['Kavanoz vakumlar mı?|Ama ben kavanoz demedim ki, makine soruyorum.', 'İnev bir modelimizi öneririm.', '6'],
  ['İnev üç makinem var, kavanoz vakumlamak istiyorum.', 'İnev üç ile kavanoz vakumlama haznemizi kullanabilirsiniz.', 'İN-KVH-G'],
  ['Kavanoz lazım.', 'İn yirmi sekiz kavanoz vakumlamaz.', '7QCSM9RLL4'],
  ['', 'Ev tipi İnev üç veya İnev bir modelimiz uygundur.', 'İNEV3,6'],
  ['Kavanoz istiyorum.', 'Ev tipi İnev üç veya İnev bir modelimiz uygundur.', 'İNEV3-KVH-Bz,İNEV1KVHS'],
];
let hata = 0;
const bak = (ad, a, b) => { if (a !== b) { hata++; console.log('YANLIŞ', ad, '\n   gelen:', a, ' beklenen:', b); } };
for (const [m, d, b] of S) { const x = yap(); m.split('|').forEach(x.dinle); bak(d, x.urunBul(d).join(), b); }
{ const x = yap(); x.dinle('Kavanoz vakumlayacağım'); bak('model kodu sade verirse', x.duzelt(['İNEV3', 'VSK4'], 'Uygun ürünler ekranınızda.').join(), 'İNEV3-KVH-Bz,VSK4'); bak('metinle düzeltme', x.duzelt(['İNEV3-Y'], 'İnev üç hazneli seti 4.141,36 TL.').join(), 'İNEV3-KVH-Bz'); bak('eski kart', x.eski(['İNEV3-KVH-Bz']).join(), 'İNEV3,İNEV3-Y,İNEV3-P'); }
{ const x = yap(); bak('kavanoz istemeyende dokunma', x.duzelt(['İNEV3-P'], '').join(), 'İNEV3-P'); }
const tum = [...kod.matchAll(/'((?:İN|6|VRY|7Q)[^']*)'/g)].map(m => m[1]).filter(k => !katalog.some(u => u.kod === k));
bak('listede olmayan kod', tum.join(), '');
console.log(hata ? hata + ' yanlış' : 'Hepsi doğru: ' + (S.length + 5) + ' sınama'); process.exit(hata ? 1 : 0);
