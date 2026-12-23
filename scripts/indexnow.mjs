// Sitemap'teki adresleri IndexNow ile Bing, Yandex ve diğer katılımcı arama motorlarına bildirir (Google kullanmaz).
//   node scripts/indexnow.mjs            → yalnızca gönderilecekleri gösterir
//   node scripts/indexnow.mjs --gonder   → gönderir (sayfalar canlıya çıktıktan sonra çalıştırın)
// Kökteki <anahtar>.txt alan adı sahipliğini kanıtlar; IndexNow gereği herkese açıktır, gizli değildir.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const KOK = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const HOST = "tuncviptransfer.com";
const key = fs.readdirSync(KOK).map(f => /^([0-9a-f]{32})\.txt$/.exec(f)?.[1]).find(Boolean);
if (!key) throw new Error("IndexNow anahtar dosyası yok");
const urlList = [...fs.readFileSync(path.join(KOK, "sitemap.xml"), "utf8").matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]);
console.log(`${urlList.length} adres`);
if (!process.argv.includes("--gonder")) { console.log(urlList.join("\n")); process.exit(0); }

const keyLocation = `https://${HOST}/${key}.txt`;
const canli = await fetch(keyLocation);
if (!canli.ok || (await canli.text()).trim() !== key) throw new Error("Anahtar dosyası canlıda değil; önce yayına alın");
let hata = false;
for (const u of ["https://www.bing.com/indexnow", "https://yandex.com/indexnow"]) {
  const r = await fetch(u, { method: "POST", headers: { "Content-Type": "application/json; charset=utf-8" }, body: JSON.stringify({ host: HOST, key, keyLocation, urlList }) });
  console.log(new URL(u).host, r.status, (await r.text()).slice(0, 200));
  if (!r.ok) hata = true; // 200 = alındı, 202 = alındı, anahtar doğrulanacak
}
process.exit(hata ? 1 : 0);
