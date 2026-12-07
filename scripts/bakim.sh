#!/usr/bin/env bash
# Sitenin yayın durumunu paneldeki ayara (Supabase settings.data.bakim.kapali) eşitler.
#   kapalı → mevcut site "canli-yedek" dalına yedeklenir, main'deki sayfalar silinir, yerine bakım sayfası konur.
#   açık   → site "canli-yedek" dalından geri yüklenir.
# Durum durum.json'da tutulur ({"kapali": true|false}). Ayar okunamazsa hiçbir şey değiştirilmez.
# Test için: BAKIM_KAPALI=true|false ile ayar okumadan çalıştırılabilir.
set -euo pipefail

YEDEK=canli-yedek
URL="https://pvlodbjwuzfaudmicsvt.supabase.co/rest/v1/settings?select=b:data->bakim&id=eq.1"
KEY="sb_publishable_erSxOqleRMdufY3oNAXaeA_UuXN0NU3"   # herkese açık (yayımlanabilir) anahtar
# Bakım sırasında da sunucuda kalanlar: iş akışları, alan adı, panelin kullandığı kur/yer listesi/araç fotoğrafları, bakım sayfası
KORU=(.github CNAME kur.json veri.js scripts bakim.html assets/favicon.png assets/monogram-seffaf.png assets/filo)

if [[ -n "${BAKIM_KAPALI:-}" ]]; then
  ister="$BAKIM_KAPALI"
else
  yanit=$(curl -fsS --max-time 20 -H "apikey: $KEY" "$URL")
  ister=$(printf '%s' "$yanit" | jq -r 'if (type == "array" and length == 1) then ((.[0].b.kapali // false) == true) else error("beklenmeyen yanıt") end')
fi
[[ "$ister" == "true" || "$ister" == "false" ]] || { echo "Geçersiz ayar: $ister"; exit 1; }

simdi=false
[[ -f durum.json ]] && simdi=$(jq -r '.kapali == true' durum.json)
echo "Panel ayarı: kapali=$ister · Sunucudaki durum: kapali=$simdi"
[[ "$ister" == "$simdi" ]] && { echo "Değişiklik gerekmiyor."; exit 0; }

git config user.name "github-actions[bot]"
git config user.email "41898282+github-actions[bot]@users.noreply.github.com"
zaman=$(date -u +%Y-%m-%dT%H:%M:%SZ)

if [[ "$ister" == "true" ]]; then
  # 1) Yayındaki siteyi yedekle (yedekleme başarısızsa set -e ile durur, hiçbir şey silinmez)
  git push -q --force origin HEAD:refs/heads/$YEDEK
  # 2) Her şeyi sil, korunacakları geri al
  git rm -rq .
  for p in "${KORU[@]}"; do git checkout HEAD -- "$p" 2>/dev/null || true; done
  cp bakim.html index.html
  cp bakim.html 404.html
  printf 'User-agent: *\nDisallow: /\n' > robots.txt
  printf '{"kapali": true, "zaman": "%s"}\n' "$zaman" > durum.json
  git add -A
  git commit -qm "Site yayından kaldırıldı (panelden)"
else
  git fetch -q origin $YEDEK
  # Yedekteki siteyi geri koy; iş akışları ve güncel kur main'deki hâliyle kalsın
  git rm -rq .
  git checkout origin/$YEDEK -- .
  git checkout HEAD -- .github kur.json 2>/dev/null || true
  rm -f 404.html
  printf '{"kapali": false, "zaman": "%s"}\n' "$zaman" > durum.json
  git add -A
  git commit -qm "Site yeniden yayına alındı (panelden)"
fi

for i in 1 2 3; do
  git pull -q --rebase origin main && git push -q origin HEAD:main && { echo "Tamam: kapali=$ister"; exit 0; }
  sleep 5
done
echo "Gönderilemedi"; exit 1
