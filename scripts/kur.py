#!/usr/bin/env python3
"""TCMB günlük kurlarından EUR ve USD döviz satış kurunu alır, kur.json dosyasına yazar.
Kaynak: https://www.tcmb.gov.tr/kurlar/today.xml (hafta içi ~15:30'da yayımlanır).
Dosya yalnızca kur değiştiyse güncellenir; böylece gereksiz commit oluşmaz."""
import json, sys, urllib.request
import xml.etree.ElementTree as ET

URL = "https://www.tcmb.gov.tr/kurlar/today.xml"
OUT = "kur.json"

req = urllib.request.Request(URL, headers={"User-Agent": "kur-guncelleme/1.0"})
with urllib.request.urlopen(req, timeout=30) as r:
    root = ET.fromstring(r.read())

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
