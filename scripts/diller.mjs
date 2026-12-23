// Dil sayfalarını ve SEO dosyalarını index.html'den üretir.
//   node scripts/diller.mjs
// Üretilenler:
//   index.html          → <head> içindeki <!--SEO-->…<!--/SEO--> bloğu ve Almanca ön metinler (kök = x-default)
//   <dil>/index.html    → 22 dilin her biri için kendi adresi, başlığı, açıklaması, hreflang ve schema.org verisi
//   <dil>/<bölge>-transfer/index.html → bölge sayfaları (içerik: scripts/bolge.mjs)
//   sitemap.xml, robots.txt
// index.html her değiştiğinde yeniden çalıştırılmalı (GitHub Action "diller" bunu push'ta kendisi yapar).
// Bağımlılığı yok; yalnızca Node.js.
import fs from "node:fs";
import vm from "node:vm";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { bolgeSayfalari, bolgeLinkleri } from "./bolge.mjs";

const KOK = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SITE = "https://tuncviptransfer.com";
const DILLER = ["de","ru","en","tr","no","sv","fi","da","zh","ja","ko","ar","es","fr","it","pt","ro","uk","lv","et","pl","zgh","nl","cs","lt","hu","sk","fa","sr","bg","kk"];
const KOK_DIL = "de";
// Arama sonuçlarında görünen <title>: her dilde gerçekten aranan ifade ("Antalya airport transfer") başta.
// Listede olmayan dilde (zgh) sayfanın ana başlığı kullanılır.
const BASLIK = {
  de: "Flughafentransfer Antalya – privat & VIP",
  ru: "Трансфер из аэропорта Анталии – VIP",
  en: "Antalya Airport Transfer – Private VIP",
  tr: "Antalya Havalimanı Transfer – Özel VIP",
  no: "Flyplasstransport Antalya – privat VIP",
  sv: "Flygplatstransfer Antalya – privat VIP",
  fi: "Antalyan lentokenttäkuljetus – yksityinen VIP",
  da: "Lufthavnstransfer Antalya – privat VIP",
  zh: "安塔利亚机场接送 – VIP专车",
  ja: "アンタルヤ空港送迎 – 専用VIP車",
  ko: "안탈리아 공항 픽업 – 전용 VIP 차량",
  ar: "نقل من مطار أنطاليا إلى الفندق – VIP خاص",
  es: "Traslado aeropuerto de Antalya – VIP privado",
  fr: "Transfert aéroport Antalya – VIP privé",
  it: "Transfer aeroporto Antalya – VIP privato",
  pt: "Transfer aeroporto de Antalya – VIP privado",
  ro: "Transfer aeroport Antalya – VIP privat",
  uk: "Трансфер з аеропорту Анталії – VIP",
  lv: "Transfērs no Antālijas lidostas – privāts VIP",
  et: "Antalya lennujaama transfeer – privaatne VIP",
  pl: "Transfer z lotniska Antalya – prywatny VIP",
  nl: "Transfer luchthaven Antalya – privé & VIP",
  cs: "Transfer z letiště Antalya – soukromý VIP",
  lt: "Pervežimas iš Antalijos oro uosto – VIP",
  hu: "Antalya reptéri transzfer – privát VIP",
  sk: "Transfer z letiska Antalya – súkromný VIP",
  fa: "ترانسفر فرودگاه آنتالیا – VIP اختصاصی",
  sr: "Transfer sa aerodroma Antalija – privatni VIP",
  bg: "Трансфер от летище Анталия – частен VIP",
  kk: "Анталья әуежайынан трансфер – жеке VIP",
};
const PAYLASIM = { src: SITE + "/assets/paylasim.jpg", w: 1200, h: 630 };

const oku = f => fs.readFileSync(path.join(KOK, f), "utf8");
const yaz = (f, s) => { fs.mkdirSync(path.dirname(path.join(KOK, f)), { recursive: true }); fs.writeFileSync(path.join(KOK, f), s); };

let html = oku("index.html");

/* ---- Çevirileri sayfanın kendi betiğinden al (DOM'a dokunmayan kısımlar) ---- */
const betik = html.slice(html.indexOf('<script src="veri.js"></script>'));
const parca = (bas, son) => { const i = betik.indexOf(bas); const j = betik.indexOf(son, i); if (i < 0 || j < 0) throw new Error("bulunamadı: " + bas); return betik.slice(i, j + (son === "\n};" ? 3 : 0)); };
const ctx = vm.createContext({ console });
vm.runInContext(oku("veri.js"), ctx);
vm.runInContext(parca("const CONFIG", "/* ================== MANTIK"), ctx);
vm.runInContext(parca("const HL_T={", "\n};"), ctx);
const { T, HL_T, LOCALE, CONFIG, PLACES, HOTELS } = vm.runInContext("({T,HL_T,LOCALE,CONFIG,PLACES,HOTELS})", ctx);

const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const yalin = s => String(s || "").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
const kisalt = (s, n) => { if (s.length <= n) return s; const k = s.slice(0, n - 1); return k.slice(0, k.lastIndexOf(" ")).replace(/[,;:–-]$/, "") + "…"; };
const url = l => l ? `${SITE}/${l}/` : `${SITE}/`;
const RTL = ["ar", "fa"];
// og:locale = dil_BÖLGE (ör. sr-Latn-RS → sr_RS); bölgesi olmayan Arapça için ar_AR
const ogLoc = l => { const p = (LOCALE[l] || l).split("-u-")[0].split("-"); const b = p.slice(1).find(x => /^[A-Z]{2}$/.test(x)); return p[0] + "_" + (b || p[0].toUpperCase()); };

function metin(l, k) {
  const tl = T[l] || {}, v = tl[k] ?? T.en[k];
  if (k === "a1" && CONFIG.PRICING === "formul") return tl.a1f || T.en.a1f;
  if (v == null || /\{[a-z]+\}/.test(v)) return null; // yer tutuculu metinleri sayfa betiği doldurur
  return v;
}

/* ---- <head> SEO bloğu ---- */
function seoBlok(l, adres) {
  const tl = T[l];
  const baslik = `${BASLIK[l] || yalin(tl.hero_title)} | Tunç VIP Transfer`;
  const aciklama = kisalt(yalin(tl.hero_sub), 160);
  const alt = DILLER.filter(d => T[d]);
  const sss = [1, 2, 3, 4, 5].map(i => ({ q: yalin(metin(l, "q" + i)), a: yalin(metin(l, "a" + i)) })).filter(x => x.q && x.a);
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LocalBusiness", "@id": SITE + "/#isletme",
        name: "Tunç VIP Transfer", url: SITE + "/",
        logo: SITE + "/assets/monogram-seffaf.png", image: [PAYLASIM.src, SITE + "/assets/arac-otel.jpg"],
        description: aciklama,
        telephone: "+" + CONFIG.WHATSAPP,
        address: { "@type": "PostalAddress", addressLocality: "Antalya", addressRegion: "Antalya", addressCountry: "TR" },
        areaServed: ["Antalya", "Muğla", "Belek", "Side", "Kemer", "Alanya", "Lara", "Manavgat", "Fethiye", "Dalaman", "Dalyan", "Marmaris"].map(n => ({ "@type": "Place", name: n })),
        openingHoursSpecification: { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"], opens: "00:00", closes: "23:59" },
        priceRange: "€€",
        currenciesAccepted: "EUR, TRY, USD",
        sameAs: ["https://www.instagram.com/tuncvipantalya/", "https://wa.me/" + CONFIG.WHATSAPP],
      },
      {
        "@type": "TaxiService", "@id": adres + "#hizmet",
        name: yalin(tl.hero_title), serviceType: "Airport transfer",
        provider: { "@id": SITE + "/#isletme" },
        areaServed: [{ "@type": "City", name: "Antalya" }, { "@type": "AdministrativeArea", name: "Muğla" }],
        availableChannel: { "@type": "ServiceChannel", serviceUrl: adres, servicePhone: "+" + CONFIG.WHATSAPP },
      },
      { "@type": "WebSite", "@id": SITE + "/#site", url: SITE + "/", name: "Tunç VIP Transfer", inLanguage: alt },
      { "@type": "WebPage", "@id": adres, url: adres, name: baslik, description: aciklama, inLanguage: l, isPartOf: { "@id": SITE + "/#site" }, about: { "@id": SITE + "/#isletme" } },
      ...(sss.length ? [{ "@type": "FAQPage", "@id": adres + "#sss", inLanguage: l, mainEntity: sss.map(x => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })) }] : []),
    ],
  };
  const satir = [
    `<title>${esc(baslik)}</title>`,
    `<meta name="description" content="${esc(aciklama)}">`,
    `<meta name="robots" content="index,follow,max-image-preview:large">`,
    `<link rel="canonical" href="${adres}">`,
    ...alt.map(d => `<link rel="alternate" hreflang="${d}" href="${url(d)}">`),
    `<link rel="alternate" hreflang="x-default" href="${url("")}">`,
    `<meta property="og:type" content="website">`,
    `<meta property="og:site_name" content="Tunç VIP Transfer">`,
    `<meta property="og:url" content="${adres}">`,
    `<meta property="og:title" content="${esc(baslik)}">`,
    `<meta property="og:description" content="${esc(aciklama)}">`,
    `<meta property="og:image" content="${PAYLASIM.src}">`,
    `<meta property="og:image:width" content="${PAYLASIM.w}">`,
    `<meta property="og:image:height" content="${PAYLASIM.h}">`,
    `<meta property="og:image:alt" content="Tunç VIP Transfer – Mercedes-Benz V-Class VIP">`,
    `<meta property="og:locale" content="${ogLoc(l)}">`,
    ...alt.filter(d => d !== l).map(d => `<meta property="og:locale:alternate" content="${ogLoc(d)}">`),
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:title" content="${esc(baslik)}">`,
    `<meta name="twitter:description" content="${esc(aciklama)}">`,
    `<meta name="twitter:image" content="${PAYLASIM.src}">`,
    `<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, "\\u003c")}</script>`,
  ];
  return "<!--SEO-->\n" + satir.join("\n") + "\n<!--/SEO-->";
}

/* ---- Gövdedeki çevrilecek öğelere metni önceden yaz (JS'siz tarayıcılar ve botlar için) ---- */
function govdeDoldur(src, l) {
  const bas = src.indexOf("<body>"), son = src.indexOf('<script src="veri.js"></script>');
  let g = src.slice(bas, son);
  g = g.replace(/(<(\w+)\b[^>]*?\sdata-(i|ih)="([a-z0-9_]+)"[^>]*>)([\s\S]*?)(<\/\2>)/g, (m, ac, tag, tur, k, ic, kap) => {
    const v = metin(l, k);
    if (v == null || /<\w/.test(ic.replace(/<\/?(em|b|i|br)\b[^>]*>/g, ""))) return m; // iç içe öğe varsa dokunma
    return ac + (tur === "ih" ? v : esc(v)) + kap;
  });
  const h = HL_T[l] || HL_T.en;
  g = g.replace(/(<a\b[^>]*class="js-hl-nav"[^>]*>)[^<]*(<\/a>)/g, `$1${esc(h.eb)}$2`);
  g = g.replace(/(<h2\b[^>]*id="hl-t"[^>]*>)[^<]*(<\/h2>)/, `$1${esc(h.t)}$2`);
  return src.slice(0, bas) + g + src.slice(son);
}

function sayfa(src, l, dilSayfasi) {
  const adres = dilSayfasi ? url(l) : url("");
  let s = src.replace(/<!--SEO-->[\s\S]*?<!--\/SEO-->/, seoBlok(l, adres));
  s = s.replace(/<html\b[^>]*>/, `<html lang="${l}"${RTL.includes(l) ? ' dir="rtl"' : ""}${dilSayfasi ? ` data-dil="${l}"` : ""}>`);
  s = govdeDoldur(s, l);
  s = s.replace(/<!--BOLGE-->[\s\S]*?<!--\/BOLGE-->/, () => `<!--BOLGE-->${dilSayfasi ? bolgeLinkleri(l) : ""}<!--/BOLGE-->`);
  if (dilSayfasi) {
    // Alt klasörde göreli adresler (assets/, veri.js, kur.json, panelden gelen fotoğraflar) kökten çözülsün
    s = s.replace('<meta charset="UTF-8">', '<meta charset="UTF-8">\n<base href="/">');
    // <base> yüzünden "#calc" gibi bağlantılar köke gitmesin: sayfanın kendi adresine bağla
    s = s.replace(/href="#/g, `href="/${l}/#`);
  }
  return s;
}

if (!html.includes("<!--SEO-->")) throw new Error("index.html içinde <!--SEO--> işareti yok");

// Kök sayfa (x-default, dili tarayıcıdan seçer; ham HTML Almanca)
html = sayfa(html, KOK_DIL, false);
yaz("index.html", html);

for (const l of DILLER) {
  if (!T[l]) { console.warn("çeviri yok, atlandı:", l); continue; }
  yaz(`${l}/index.html`, sayfa(html, l, true));
}

/* ---- Bölge sayfaları ---- */
const bakimBlok = html.slice(html.indexOf("<!-- Yayın dışı (bakım)"), html.indexOf("<!--SEO-->")).trim();
if (!bakimBlok.startsWith("<!--")) throw new Error("bakım bloğu bulunamadı");
// Ön fiyatlar için yedek kur kullanılır (her gün yeniden üretim olmasın); sayfa açılınca kur.json'dan yenilenir
const bolgeler = bolgeSayfalari({ PLACES, HOTELS, CONFIG, KUR: CONFIG.KUR_YEDEK, SITE, PAYLASIM, bakimBlok, esc, ogLoc, metin, dilSayfa: l => oku(`${l}/index.html`) });
for (const b of bolgeler) yaz(b.yol, b.html);

/* ---- sitemap.xml ve robots.txt ---- */
const alt = DILLER.filter(d => T[d]);
const altLinks = "\n" + alt.map(d => `    <xhtml:link rel="alternate" hreflang="${d}" href="${url(d)}"/>`).join("\n") + `\n    <xhtml:link rel="alternate" hreflang="x-default" href="${url("")}"/>`;
const sm = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${["", ...alt].map(d => `  <url>\n    <loc>${url(d)}</loc>${altLinks}\n  </url>`).join("\n")}
${bolgeler.map(b => `  <url>\n    <loc>${b.adres}</loc>\n${b.alt.map(([d, u]) => `    <xhtml:link rel="alternate" hreflang="${d}" href="${u}"/>`).join("\n")}\n  </url>`).join("\n")}
</urlset>
`;
yaz("sitemap.xml", sm);
yaz("robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
console.log(`Tamam: kök + ${alt.length} dil sayfası, ${bolgeler.length} bölge sayfası, sitemap.xml, robots.txt`);
