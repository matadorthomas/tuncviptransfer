#!/usr/bin/env python3
"""TCMB günlük kurlarından EUR ve USD döviz satış kurunu alır, kur.json dosyasına yazar.
Kaynak: https://www.tcmb.gov.tr/kurlar/today.xml (hafta içi ~15:30'da yayımlanır).
Dosya yalnızca kur değiştiyse güncellenir; böylece gereksiz commit oluşmaz."""
import http.client, json, time, urllib.request
import xml.etree.ElementTree as ET

URL = "https://www.tcmb.gov.tr/kurlar/today.xml"
OUT = "kur.json"
WAITS = [10, 20, 30, 40, 50]  # bağlantı hatasında 5 kez daha dene (iş akışının 5 dk sınırına sığar)

req = urllib.request.Request(URL, headers={"User-Agent": "kur-guncelleme/1.0"})

def fetch():
    for wait in WAITS + [None]:
        try:
            with urllib.request.urlopen(req, timeout=10) as r:
                return r.read()
        except (OSError, http.client.HTTPException) as e:  # ağ kesintisi, zaman aşımı, HTTP hatası
            if wait is None:
                raise
            print(f"TCMB'ye ulaşılamadı ({e}); {wait} sn sonra yeniden denenecek", flush=True)
            time.sleep(wait)

root = ET.fromstring(fetch())

def rate(code):
    c = root.find(f"Currency[@CurrencyCode='{code}']")
    v = float(c.findtext("ForexSelling")) / float(c.findtext("Unit") or 1)
    if not 1 < v < 10000:  # bozuk veriye karşı basit kontrol
        raise ValueError(f"{code} kuru beklenmedik: {v}")
    return round(v, 4)

data = {"kaynak": "TCMB döviz satış", "tarih": root.get("Tarih"), "bulten": root.get("Bulten_No"),
        "EUR": rate("EUR"), "USD": rate("USD")}
new = json.dumps(data, ensure_ascii=False, indent=1) + "\n"
try:
    old = open(OUT, encoding="utf-8").read()
except FileNotFoundError:
    old = ""
if new != old:
    open(OUT, "w", encoding="utf-8").write(new)
    print("güncellendi:", data)
else:
    print("değişiklik yok:", data["tarih"])
