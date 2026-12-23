// Bölge sayfaları (ör. /tr/belek-transfer/). diller.mjs çağırır; tek başına çalıştırılmaz.
// Yeni bölge: BOLGELER'e aynı alanlarla bir kayıt ekleyin, sonra: node scripts/diller.mjs
// Mesafe ve fiyat, ana sayfadaki hesaplayıcıyla aynı veriden (veri.js + CONFIG) gelir; sayfa açılınca
// paneldeki güncel tarife ve günlük kurla yenilenir. Otel adları veri.js'te yoksa üretim hata verir.

const ORTAK = {
  tr: {
    ana: "Ana sayfa", hesap: "Fiyat hesapla", wa: "WhatsApp ile sor", kisi: "1–{n} kişi", kisi2: "{n} kişiden fazla",
    tekYon: "Tek yön, araç başı tahmini fiyat", yol: "Süre", mesafe: "Mesafe", yaklasik: "yaklaşık {n} km",
    th: ["Nereden", "Nereye", "Mesafe", "Tahmini fiyat"], fiyatT: "Transfer fiyatları",
    fiyatN: "Fiyatlar {n} kişiye kadar, araç başı ve tek yöndür; Mercedes-Benz V-Class VIP, V-Class VIP King ve Sprinter VIP için geçerlidir. BMW 5 Serisi ve Sprinter VIP Lounge ayrı tarifelidir. Mesafeler yaklaşıktır, kesin fiyat rezervasyonda onaylanır.",
    otelT: "Transfer yaptığımız oteller", otelP: "Oteliniz listede yoksa da gideriz. Hesaplayıcıda adını yazmanız yeterli.",
    nasilT: "Karşılama nasıl oluyor?", sssT: "Sık sorulan sorular", dil: "Dil", tumu: "Tüm bölgeler ve fiyatlar",
    nasil: [["Fiyatı görün", "Otelinizi seçin, araç başı tahmini fiyat hemen çıksın."], ["WhatsApp'tan gönderin", "Tarih ve uçuş numaranızla bize yazın, rezervasyonu onaylayalım."], ["Şoförünüz beklesin", "Terminal çıkışında isim tabelasıyla karşılanırsınız. Rötar olursa saati uçuşunuza göre ayarlarız."]],
  },
  en: {
    ana: "Home", hesap: "Calculate price", wa: "Ask on WhatsApp", kisi: "1–{n} people", kisi2: "More than {n} people",
    tekYon: "Estimated price per vehicle, one way", yol: "Drive time", mesafe: "Distance", yaklasik: "about {n} km",
    th: ["From", "To", "Distance", "Estimated price"], fiyatT: "Transfer prices",
    fiyatN: "Prices are per vehicle, one way, for up to {n} people. They apply to the Mercedes-Benz V-Class VIP, V-Class VIP King and Sprinter VIP. The BMW 5 Series and Sprinter VIP Lounge have a separate tariff. Distances are approximate and the final price is confirmed on booking.",
    otelT: "Hotels we drive to", otelP: "Hotel not listed? We still go there. Just type its name into the calculator.",
    nasilT: "How does pickup work?", sssT: "Frequently asked questions", dil: "Language", tumu: "All destinations and prices",
    nasil: [["See your price", "Choose your hotel and the estimated price per vehicle appears straight away."], ["Send it on WhatsApp", "Message us with your date and flight number and we'll confirm the booking."], ["Meet your driver", "Your driver waits at the terminal exit with a name sign. If your flight is late, we adjust the pickup time."]],
  },
};

export const BOLGELER = [
  {
    id: "belek", yol: "belek-transfer", sure: [35, 45],
    // [nereden, nereye] – veri.js PLACES kimlikleri
    rota: [["AYT", "belek"], ["AYT", "kadriye"], ["AYT", "bogazkent"], ["belek", "kaleici"], ["belek", "side"], ["GZP", "belek"]],
    // [veri.js'teki ad, sayfada görünen ad]
    oteller: {
      belek: [["Adam Eve"], ["BELCONTI RESORT HOTEL", "Belconti Resort"], ["Cornelia Diamond Golf Resort & Spa"], ["Gloria Verde Resort"], ["Güral Premier Belek"], ["Limak Atlantis Deluxe Hotel & Resort"], ["Maxx Royal Belek"], ["Paloma Grida"], ["Papillon Ayscha"], ["Pine Beach Belek"], ["Rixos Park Belek"], ["Susesi Luxury Resort"], ["Voyage Belek Golf & Spa"]],
      kadriye: [["Adora Golf Resort"], ["Bellis Deluxe Hotel"], ["Calista Luxury Resort"], ["Cullinan Belek"], ["Kaya Palazzo Golf Resort Belek"], ["Regnum Carya Hotel"], ["Selectum Luxury Resort"], ["Sirene Belek Hotel"], ["Titanic Luxury Collection Belek"]],
      bogazkent: [["Gloria Serenity Resort"], ["Port Nature Luxury Resort Hotel & Spa"], ["Rixos Premium Belek"], ["Robinson Club Nobilis"], ["Sensitive Premium Resort & Spa"], ["Siam Elegance Hotels & Spa"], ["Xanadu Resort"]],
    },
    tr: {
      ad: "Belek", baslik: "Belek Transfer – Antalya Havalimanı'ndan VIP", h1: "Antalya Havalimanı <em>Belek transfer</em>",
      aciklama: "Antalya Havalimanı'ndan Belek, Kadriye ve Boğazkent otellerine özel VIP transfer. Araç başı fiyat, isim tabelasıyla karşılama ve uçuş takibi.",
      giris: "Uçaktan inin, şoförünüz sizi isim tabelasıyla karşılasın ve doğrudan otelinize götürsün. Araç yalnızca size özeldir, yolda başka otele uğramaz.",
      sure: "{a}–{b} dk, trafiğe göre",
      metinT: "Havalimanından Belek'e yol",
      metin: ["Belek, Antalya Havalimanı'nın doğusunda, Serik ilçesindedir. Yol D400 üzerinden Aksu ve Serik yönünde ilerler, sonra sahildeki otellere iner.", "Bölgenin otelleri üç yere yayılır: batıda Kadriye, ortada Belek, doğuda Boğazkent. Otelinizin adını yazarsanız doğru bölgenin fiyatını görürsünüz.", "Golf için geliyorsanız çanta sayısını rezervasyonda yazın, uygun aracı birlikte seçelim."],
      sss: [["Antalya Havalimanı'ndan Belek ne kadar sürer?", "Yaklaşık {km} km'dir ve trafiğe göre genelde {a}–{b} dakika sürer. Yaz aylarında ve hafta sonlarında daha uzun sürebilir."], ["Fiyat kişi başı mı?", "Hayır, fiyat araç başıdır. {n} kişiden kalabalık gruplarda fiyat değişir, ikisini de bu sayfada görebilirsiniz."], ["Uçuşum rötar yaparsa ne olur?", "Uçuşunuzu takip eder, karşılama saatini ayarlarız. Lütfen uçuş numaranızı belirtin."], ["Çocuk koltuğu var mı?", "Evet, talep üzerine. Lütfen rezervasyonda belirtin."], ["Ödemeyi nasıl yaparım?", "Ödeme şoföre yapılır. Ödeme seçeneklerini onay sırasında bildiririz."]],
      waMesaj: "Merhaba! Antalya Havalimanı – Belek transferi hakkında bilgi almak istiyorum.",
      link: "Belek transfer: fiyatlar ve oteller",
    },
    en: {
      ad: "Belek", baslik: "Antalya Airport to Belek Transfer – Private VIP", h1: "Antalya Airport to <em>Belek transfer</em>",
      aciklama: "Private VIP transfer from Antalya Airport to hotels in Belek, Kadriye and Boğazkent. Price per vehicle, name-sign welcome and flight tracking.",
      giris: "Step off the plane, meet your driver at the name sign and go straight to your hotel. The vehicle is yours alone, with no stops at other hotels.",
      sure: "{a}–{b} min, depending on traffic",
      metinT: "The drive from the airport to Belek",
      metin: ["Belek lies east of Antalya Airport, in the Serik district. The route follows the D400 past Aksu towards Serik, then turns down to the hotels on the coast.", "The area's hotels are spread over three places: Kadriye in the west, Belek in the middle and Boğazkent in the east. Type in your hotel's name to see the price for the right one.", "Coming to play golf? Tell us how many bags you have when booking and we'll choose a suitable vehicle together."],
      sss: [["How long does it take from Antalya Airport to Belek?", "It is about {km} km and usually takes {a}–{b} minutes, depending on traffic. Allow more time in summer and at weekends."], ["Is the price per person?", "No, the price is per vehicle. It changes for groups of more than {n} people, and you can see both prices on this page."], ["What if my flight is delayed?", "We track your flight and adjust the pickup time. Please include your flight number when booking."], ["Are child seats available?", "Yes, baby and child seats on request. Please mention it when booking."], ["How do I pay?", "Payment is made to the driver. We'll tell you the exact payment options on confirmation."]],
      waMesaj: "Hello! I would like information about a transfer from Antalya Airport to Belek.",
      link: "Belek transfer: prices and hotels",
    },
  },
];

const DIL_AD = { tr: "Türkçe", en: "English", de: "Deutsch", ru: "Русский" };
const dilleri = b => Object.keys(ORTAK).filter(l => b[l]);
const dol = (s, o) => s.replace(/\{(\w+)\}/g, (m, k) => o[k] ?? m);

/* Hem üretimde hem sayfada çalışır; index.html'deki priceFor/calc/conv ile aynı kural. */
function fiyatHesap(d, kalabalik, C) {
  const F = C.FORMULA, K = C.KALABALIK, R = F.YUVARLA;
  const p = Math.max(F.EN_AZ, Math.round((F.SABIT + d * F.KM_BASI) / R) * R);
  return kalabalik ? Math.round(p * K.KAT / R) * R : p;
}
function fiyatYaz(eur, C, KUR, dil) {
  const f = (n, c) => new Intl.NumberFormat(dil === "tr" ? "tr-TR" : "en-GB", { style: "currency", currency: c, currencyDisplay: "narrowSymbol", maximumFractionDigits: 0 }).format(n);
  const R = C.TL_YUVARLA || 100, tl = f(Math.ceil(eur * KUR.EUR / R - 1e-9) * R, "TRY"), e = f(eur, "EUR"), u = f(Math.round(eur * KUR.EUR / KUR.USD), "USD");
  return dil === "tr" ? [tl, e + " · " + u] : [e, u + " · " + tl];
}

/* Sayfada: günlük kur ve paneldeki tarife gelince fiyatları yeniler */
function canli(C, KUR, dil) {
  const yaz = () => {
    document.querySelectorAll("[data-km]").forEach(e => {
      const p = fiyatYaz(fiyatHesap(+e.dataset.km, e.dataset.k === "1", C), C, KUR, dil);
      e.querySelector("b").textContent = p[0]; e.querySelector("small").textContent = p[1];
    });
    document.querySelectorAll("[data-kisi]").forEach(e => e.textContent = C.KALABALIK.KISI_UST);
  };
  fetch("/kur.json", { cache: "no-cache" }).then(r => r.json()).then(k => { if (k.EUR > 1 && k.USD > 1) { KUR = k; yaz(); } }).catch(() => {});
  fetch(C.S.URL + "/rest/v1/settings?select=data&id=eq.1", { headers: { apikey: C.S.KEY } }).then(r => r.json()).then(r => {
    const d = r[0].data;
    ["FORMULA", "KALABALIK"].forEach(k => { if (d[k] && typeof d[k] === "object") C[k] = d[k]; });
    if (+d.TL_YUVARLA > 0) C.TL_YUVARLA = +d.TL_YUVARLA;
    yaz();
  }).catch(() => {});
}

/* Ana sayfanın "Fiyatlar" bölümünün altındaki bağlantılar (dili olmayan sayfada boş) */
export const bolgeLinkleri = l => BOLGELER.filter(b => b[l]).map(b => `<a class="blink" href="/${l}/${b.yol}/">${b[l].link} →</a>`).join("");

/* { yol, adres, html, alt } listesi döner */
export function bolgeSayfalari({ PLACES, HOTELS, CONFIG, KUR, SITE, PAYLASIM, bakimBlok, esc, ogLoc }) {
  if (CONFIG.PRICING !== "formul") throw new Error("bolge.mjs yalnızca PRICING:\"formul\" ile çalışır");
  const yer = Object.fromEntries(PLACES.map(p => [p.id, p]));
  const S = CONFIG.KISAYOL;
  const km = (x, y) => {
    const a = yer[x], b = yer[y]; if (!a || !b) throw new Error("yer yok: " + x + " / " + y);
    const via = S ? Math.min(Math.abs(a.pos - S.A) + S.KM + Math.abs(b.pos - S.B), Math.abs(a.pos - S.B) + S.KM + Math.abs(b.pos - S.A)) : Infinity;
    return Math.max(CONFIG.MIN_KM, Math.round(Math.min(Math.abs(a.pos - b.pos), via) + (x === y ? 0 : a.spur + b.spur)));
  };
  const C = { FORMULA: CONFIG.FORMULA, KALABALIK: CONFIG.KALABALIK, TL_YUVARLA: CONFIG.TL_YUVARLA, S: CONFIG.SUPABASE };
  const cikti = [];
  for (const b of BOLGELER) {
    for (const [r, liste] of Object.entries(b.oteller)) for (const [ad] of liste)
      if (!HOTELS.some(h => h[0] === ad && h[1] === r)) throw new Error(`otel veri.js'te yok: ${ad} (${r})`);
    const url = l => `${SITE}/${l}/${b.yol}/`;
    const alt = [...dilleri(b).map(l => [l, url(l)]), ["x-default", url(b.en ? "en" : dilleri(b)[0])]];
    for (const l of dilleri(b)) {
      const o = ORTAK[l], m = b[l], adres = url(l), anaKm = km("AYT", b.id), n = CONFIG.KALABALIK.KISI_UST;
      const deg = { a: b.sure[0], b: b.sure[1], km: anaKm, n };
      const kisiYaz = s => esc(s).replace("{n}", `<span data-kisi>${n}</span>`);
      const fiyat = (d, k) => { const p = fiyatYaz(fiyatHesap(d, k, C), C, KUR, l); return `<span class="f" data-km="${d}" data-k="${k ? 1 : 0}"><b>${p[0]}</b><small>${p[1]}</small></span>`; };
      const wa = `https://wa.me/${CONFIG.WHATSAPP}?text=${encodeURIComponent(m.waMesaj)}`, hesap = `/${l}/?to=${b.id}#calc`;
      const baslik = `${m.baslik} | Tunç VIP Transfer`;
      const sss = m.sss.map(([q, a]) => [q, dol(a, deg)]);
      const ld = { "@context": "https://schema.org", "@graph": [
        { "@type": "Service", "@id": adres + "#hizmet", name: m.h1.replace(/<[^>]+>/g, ""), serviceType: "Airport transfer", url: adres, description: m.aciklama,
          provider: { "@type": "LocalBusiness", "@id": SITE + "/#isletme", name: "Tunç VIP Transfer", url: SITE + "/", telephone: "+" + CONFIG.WHATSAPP, image: PAYLASIM.src, address: { "@type": "PostalAddress", addressLocality: "Antalya", addressRegion: "Antalya", addressCountry: "TR" } },
          areaServed: Object.keys(b.oteller).map(r => ({ "@type": "Place", name: yer[r].n[l] || yer[r].n.tr })) },
        { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: o.ana, item: `${SITE}/${l}/` }, { "@type": "ListItem", position: 2, name: m.h1.replace(/<[^>]+>/g, ""), item: adres }] },
        { "@type": "FAQPage", inLanguage: l, mainEntity: sss.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
      ] };
      const html = `<!DOCTYPE html>
<!-- scripts/bolge.mjs üretir; elle düzenlemeyin. -->
<html lang="${l}">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
${bakimBlok}
<title>${esc(baslik)}</title>
<meta name="description" content="${esc(m.aciklama)}">
<meta name="robots" content="index,follow,max-image-preview:large">
<link rel="canonical" href="${adres}">
${alt.map(([d, u]) => `<link rel="alternate" hreflang="${d}" href="${u}">`).join("\n")}
<meta property="og:type" content="website">
<meta property="og:site_name" content="Tunç VIP Transfer">
<meta property="og:url" content="${adres}">
<meta property="og:title" content="${esc(baslik)}">
<meta property="og:description" content="${esc(m.aciklama)}">
<meta property="og:image" content="${PAYLASIM.src}">
<meta property="og:image:width" content="${PAYLASIM.w}">
<meta property="og:image:height" content="${PAYLASIM.h}">
<meta property="og:locale" content="${ogLoc(l)}">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, "\\u003c")}</script>
<link rel="icon" type="image/png" href="/assets/favicon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;600;700;800&display=swap" rel="stylesheet">
<style>
:root{--bronze:#c8894b;--bronze2:#e7b37a;--bronzeK:#96591f;--ink:#14202e;--mut:#566373;--line:#dfe5ec}
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:Manrope,system-ui,sans-serif;background:#f4f6f9;color:var(--ink);line-height:1.65}
a{color:inherit;text-decoration:none}a:focus-visible,summary:focus-visible{outline:3px solid var(--bronze);outline-offset:3px;border-radius:8px}
.wrap{max-width:1120px;margin:0 auto;padding:0 20px}
.hero{position:relative;color:#fff;background:#07131f url(/assets/arac-otel.jpg) center 62%/cover no-repeat}
.hero::before{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(4,10,18,.94),rgba(4,10,18,.74) 55%,rgba(4,10,18,.5))}
.hero>*{position:relative}
.nav{display:flex;align-items:center;justify-content:space-between;height:76px}
.logo{display:flex;align-items:center;gap:10px;line-height:1}.logo img{height:36px;width:auto}
.logo b{display:block;font-size:19px;letter-spacing:2.5px}.logo small{display:block;font-size:10px;letter-spacing:2px;color:var(--bronze2);margin-top:4px;font-weight:700;white-space:nowrap}
.dil{display:flex;gap:4px}.dil a{padding:9px 13px;border-radius:10px;font-weight:700;font-size:13px}.dil a[aria-current]{background:rgba(255,255,255,.14)}
.hg{display:grid;grid-template-columns:1.25fr .9fr;gap:48px;align-items:center;padding:44px 20px 72px}
.iz{font-size:13.5px;color:#c3cedb;margin-bottom:16px}.iz a{text-decoration:underline}
h1{font-size:clamp(33px,4.8vw,54px);line-height:1.1;letter-spacing:-.8px;font-weight:800;text-wrap:balance}h1 em{font-style:normal;color:var(--bronze2)}
.lead{font-size:17px;color:#dbe4ee;margin:18px 0 28px;max-width:540px}
.btns{display:flex;gap:12px;flex-wrap:wrap}.btn{display:inline-flex;align-items:center;min-height:50px;padding:0 24px;border-radius:13px;font-weight:800;font-size:15px;background:var(--bronze2);color:#14202e}.btn.ik{background:none;border:1px solid rgba(255,255,255,.45);color:#fff}.btn:hover{filter:brightness(1.08)}
.kart{background:#fff;color:var(--ink);border-radius:20px;padding:26px}
.kart>p{font-size:14px;color:var(--mut);font-weight:600}
.kart .s{display:flex;justify-content:space-between;align-items:center;gap:16px;padding:16px 0;border-bottom:1px solid var(--line)}
.kart .s>span:first-child{font-weight:700}.kart .f b{font-size:27px;letter-spacing:-.5px}
.f{display:block;text-align:right;font-variant-numeric:tabular-nums;line-height:1.3}.f b{display:block;font-weight:800;white-space:nowrap}.f small{font-size:12.5px;color:var(--mut);white-space:nowrap}
.kart dl{display:grid;grid-template-columns:auto 1fr;gap:6px 16px;padding-top:16px;font-size:14.5px}.kart dt{color:var(--mut)}.kart dd{text-align:right;font-weight:700}
section{padding:64px 0}section.b{background:#fff}
h2{font-size:clamp(25px,3vw,34px);line-height:1.2;letter-spacing:-.4px;margin-bottom:14px;text-wrap:balance}
.p{max-width:68ch;color:#3c4a5a;margin-bottom:12px}.not{font-size:13.5px;color:var(--mut);margin-top:14px;max-width:90ch}
.tbl{overflow-x:auto;border:1px solid var(--line);border-radius:16px;background:#fff;margin-top:22px}
table{width:100%;border-collapse:collapse}th,td{padding:14px 18px;text-align:left;border-bottom:1px solid var(--line)}tr:last-child td{border-bottom:0}th{font-size:13px;color:var(--mut)}th:last-child{text-align:right}td.k{white-space:nowrap}
.ot{display:grid;grid-template-columns:repeat(3,1fr);gap:32px;margin-top:26px}.ot h3{display:flex;justify-content:space-between;align-items:baseline;gap:10px;font-size:18px;padding-bottom:10px;border-bottom:2px solid var(--bronze)}.ot h3 span{font-size:13.5px;color:var(--mut);font-weight:600}.ot li{list-style:none;padding:8px 0;border-bottom:1px solid var(--line);font-size:15px}
.ad{display:grid;grid-template-columns:repeat(3,1fr);gap:32px;margin-top:20px;list-style:none;counter-reset:a}.ad li{counter-increment:a}.ad h3{font-size:17.5px;margin-bottom:4px}.ad h3::before{content:counter(a) ". ";color:var(--bronzeK)}.ad p{color:#3c4a5a;font-size:15px}
details{border-bottom:1px solid var(--line);max-width:800px}summary{cursor:pointer;padding:17px 0;font-weight:700;font-size:16.5px}details p{padding:0 0 18px;color:#3c4a5a;max-width:68ch}
footer{background:#07131f;color:#c3cedb;padding:30px 0;font-size:14px}footer .wrap{display:flex;justify-content:space-between;gap:14px;flex-wrap:wrap}footer a{text-decoration:underline}
@media(max-width:860px){.hg{grid-template-columns:1fr;gap:32px;padding-bottom:52px}.ot,.ad{grid-template-columns:1fr;gap:26px}section{padding:48px 0}}
@media(max-width:560px){.btn{flex:1 1 100%;justify-content:center}.kart{padding:20px}
 thead{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}tr{display:grid;grid-template-columns:1fr auto;padding:13px 16px;border-bottom:1px solid var(--line);column-gap:12px}tr:last-child{border:0}td{border:0;padding:0}td:nth-child(1){grid-area:1/1;font-size:13.5px;color:var(--mut)}td:nth-child(2){grid-area:2/1;font-weight:700}td:nth-child(3){grid-area:3/1;font-size:13.5px;color:var(--mut)}td:nth-child(4){grid-area:1/2/4/3;align-self:center}}
</style>
</head>
<body>
<div class="hero">
<header class="wrap nav"><a class="logo" href="/${l}/"><img src="/assets/monogram-seffaf.png" alt=""><span><b>TUNÇ</b><small>VIP TRANSFER</small></span></a>
<nav class="dil" aria-label="${o.dil}">${dilleri(b).map(d => `<a href="/${d}/${b.yol}/" hreflang="${d}" lang="${d}"${d === l ? ' aria-current="page"' : ""}>${DIL_AD[d]}</a>`).join("")}</nav></header>
<div class="wrap hg"><div>
<p class="iz"><a href="/${l}/">${o.ana}</a> / ${esc(m.ad)}</p>
<h1>${m.h1}</h1>
<p class="lead">${esc(m.giris)}</p>
<div class="btns"><a class="btn" href="${hesap}">${o.hesap}</a><a class="btn ik" href="${wa}" target="_blank" rel="noopener">${o.wa}</a></div>
</div>
<div class="kart"><p>${o.tekYon}</p>
<div class="s"><span>${kisiYaz(o.kisi)}</span>${fiyat(anaKm, false)}</div>
<div class="s"><span>${kisiYaz(o.kisi2)}</span>${fiyat(anaKm, true)}</div>
<dl><dt>${o.mesafe}</dt><dd>${dol(o.yaklasik, { n: anaKm })}</dd><dt>${o.yol}</dt><dd>${dol(m.sure, deg)}</dd></dl></div>
</div></div>
<main>
<section><div class="wrap"><h2>${o.fiyatT}</h2>
<div class="tbl"><table><thead><tr>${o.th.map(t => `<th scope="col">${t}</th>`).join("")}</tr></thead><tbody>
${b.rota.map(([x, y]) => { const d = km(x, y), ad = i => esc(yer[i].n[l] || yer[i].n.tr); return `<tr><td>${ad(x)}</td><td>${ad(y)}</td><td class="k">${d} km</td><td>${fiyat(d, false)}</td></tr>`; }).join("\n")}
</tbody></table></div><p class="not">${kisiYaz(o.fiyatN)}</p></div></section>
<section class="b"><div class="wrap"><h2>${esc(m.metinT)}</h2>${m.metin.map(p => `<p class="p">${esc(p)}</p>`).join("")}</div></section>
<section><div class="wrap"><h2>${o.otelT}</h2><p class="p">${o.otelP}</p>
<div class="ot">${Object.entries(b.oteller).map(([r, h]) => `<div><h3>${esc(yer[r].n[l] || yer[r].n.tr)} <span>AYT · ${km("AYT", r)} km</span></h3><ul>${h.map(([ad, g]) => `<li>${esc(g || ad)}</li>`).join("")}</ul></div>`).join("")}</div></div></section>
<section class="b"><div class="wrap"><h2>${o.nasilT}</h2><ol class="ad">${o.nasil.map(([t, p]) => `<li><h3>${esc(t)}</h3><p>${esc(p)}</p></li>`).join("")}</ol></div></section>
<section><div class="wrap"><h2>${o.sssT}</h2>${sss.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("")}
<div class="btns" style="margin-top:32px"><a class="btn" href="${hesap}">${o.hesap}</a></div></div></section>
</main>
<footer><div class="wrap"><span>© 2026 Tunç VIP Transfer</span><a href="/${l}/#regions">${o.tumu}</a></div></footer>
<script>
${fiyatHesap}
${fiyatYaz}
(${canli})(${JSON.stringify(C)},${JSON.stringify({ EUR: KUR.EUR, USD: KUR.USD })},"${l}");
</script>
</body>
</html>
`;
      cikti.push({ yol: `${l}/${b.yol}/index.html`, adres, alt, html });
    }
  }
  return cikti;
}
