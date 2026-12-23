// Bölge sayfaları (ör. /tr/belek-transfer/). diller.mjs çağırır; tek başına çalıştırılmaz.
// Yeni bölge: BOLGELER'e aynı alanlarla bir kayıt ekleyin, sonra: node scripts/diller.mjs
// Mesafe ve fiyat, ana sayfadaki hesaplayıcıyla aynı veriden (veri.js + CONFIG) gelir; sayfa açılınca
// paneldeki güncel tarife ve günlük kurla yenilenir. Otel adları veri.js'te yoksa üretim hata verir.

const ORTAK = {
  tr: {
    ana: "Ana sayfa", hesap: "Fiyat hesapla", wa: "WhatsApp ile sor", kisi: "1–{n} kişi", kisi2: "{n} kişiden fazla",
    tekYon: "Tek yön, araç başı tahmini fiyat", yol: "Süre", mesafe: "Mesafe", yaklasik: "yaklaşık {n} km", sure: "{a}–{b} dk, trafiğe göre",
    th: ["Nereden", "Nereye", "Mesafe", "Tahmini fiyat"], fiyatT: "Transfer fiyatları",
    fiyatN: "Fiyatlar {n} kişiye kadar, araç başı ve tek yöndür; Mercedes-Benz V-Class VIP, V-Class VIP King ve Sprinter VIP için geçerlidir. BMW 5 Serisi ve Sprinter VIP Lounge ayrı tarifelidir. Mesafeler yaklaşıktır, kesin fiyat rezervasyonda onaylanır.",
    otelT: "Transfer yaptığımız oteller", otelP: "Oteliniz listede yoksa da gideriz. Hesaplayıcıda adını yazmanız yeterli.",
    nasilT: "Karşılama nasıl oluyor?", sssT: "Sık sorulan sorular", dil: "Dil", tumu: "Tüm bölgeler ve fiyatlar", diger: "Diğer bölgeler", link: "{ad} transfer",
    nasil: [["Fiyatı görün", "Otelinizi seçin, araç başı tahmini fiyat hemen çıksın."], ["WhatsApp'tan gönderin", "Tarih ve uçuş numaranızla bize yazın, rezervasyonu onaylayalım."], ["Şoförünüz beklesin", "Terminal çıkışında isim tabelasıyla karşılanırsınız. Rötar olursa saati uçuşunuza göre ayarlarız."]],
    sss: [["Fiyat kişi başı mı?", "Hayır, fiyat araç başıdır. {n} kişiden kalabalık gruplarda fiyat değişir, ikisini de bu sayfada görebilirsiniz."], ["Uçuşum rötar yaparsa ne olur?", "Uçuşunuzu takip eder, karşılama saatini ayarlarız. Lütfen uçuş numaranızı belirtin."], ["Çocuk koltuğu var mı?", "Evet, talep üzerine. Lütfen rezervasyonda belirtin."], ["Ödemeyi nasıl yaparım?", "Ödeme şoföre yapılır. Ödeme seçeneklerini onay sırasında bildiririz."]],
  },
  en: {
    ana: "Home", hesap: "Calculate price", wa: "Ask on WhatsApp", kisi: "1–{n} people", kisi2: "More than {n} people",
    tekYon: "Estimated price per vehicle, one way", yol: "Drive time", mesafe: "Distance", yaklasik: "about {n} km", sure: "{a}–{b} min, depending on traffic",
    th: ["From", "To", "Distance", "Estimated price"], fiyatT: "Transfer prices",
    fiyatN: "Prices are per vehicle, one way, for up to {n} people. They apply to the Mercedes-Benz V-Class VIP, V-Class VIP King and Sprinter VIP. The BMW 5 Series and Sprinter VIP Lounge have a separate tariff. Distances are approximate and the final price is confirmed on booking.",
    otelT: "Hotels we drive to", otelP: "Hotel not listed? We still go there. Just type its name into the calculator.",
    nasilT: "How does pickup work?", sssT: "Frequently asked questions", dil: "Language", tumu: "All destinations and prices", diger: "Other destinations", link: "{ad} transfer",
    nasil: [["See your price", "Choose your hotel and the estimated price per vehicle appears straight away."], ["Send it on WhatsApp", "Message us with your date and flight number and we'll confirm the booking."], ["Meet your driver", "Your driver waits at the terminal exit with a name sign. If your flight is late, we adjust the pickup time."]],
    sss: [["Is the price per person?", "No, the price is per vehicle. It changes for groups of more than {n} people, and you can see both prices on this page."], ["What if my flight is delayed?", "We track your flight and adjust the pickup time. Please include your flight number when booking."], ["Are child seats available?", "Yes, baby and child seats on request. Please mention it when booking."], ["How do I pay?", "Payment is made to the driver. We'll tell you the exact payment options on confirmation."]],
  },
  de: {
    ana: "Startseite", hesap: "Preis berechnen", wa: "Per WhatsApp fragen", kisi: "1–{n} Personen", kisi2: "Mehr als {n} Personen",
    tekYon: "Richtpreis pro Fahrzeug, einfache Fahrt", yol: "Fahrzeit", mesafe: "Strecke", yaklasik: "ca. {n} km", sure: "{a}–{b} Min., je nach Verkehr",
    th: ["Von", "Nach", "Strecke", "Richtpreis"], fiyatT: "Transferpreise",
    fiyatN: "Die Preise gelten pro Fahrzeug und einfache Fahrt für bis zu {n} Personen, für die Mercedes-Benz V-Klasse VIP, V-Klasse VIP King und den Sprinter VIP. Für den BMW 5er und den Sprinter VIP Lounge gilt ein eigener Tarif. Die Entfernungen sind ungefähre Angaben, der Endpreis wird bei der Buchung bestätigt.",
    otelT: "Hotels, die wir anfahren", otelP: "Ihr Hotel ist nicht dabei? Wir fahren trotzdem hin. Geben Sie einfach den Namen im Preisrechner ein.",
    nasilT: "So läuft die Abholung", sssT: "Häufige Fragen", dil: "Sprache", tumu: "Alle Ziele und Preise", diger: "Weitere Ziele", link: "{ad} Transfer",
    nasil: [["Preis ansehen", "Hotel auswählen – der Richtpreis pro Fahrzeug erscheint sofort."], ["Per WhatsApp senden", "Schreiben Sie uns Datum und Flugnummer, wir bestätigen die Buchung."], ["Fahrer treffen", "Ihr Fahrer wartet mit Namensschild am Terminalausgang. Bei Verspätung passen wir die Abholzeit an."]],
    sss: [["Gilt der Preis pro Person?", "Nein, der Preis gilt pro Fahrzeug. Für Gruppen mit mehr als {n} Personen gilt ein anderer Preis; beide finden Sie auf dieser Seite."], ["Was passiert, wenn mein Flug Verspätung hat?", "Wir verfolgen Ihren Flug und passen die Abholzeit an. Bitte geben Sie bei der Buchung Ihre Flugnummer an."], ["Gibt es Kindersitze?", "Ja, Baby- und Kindersitze stellen wir auf Anfrage bereit. Bitte bei der Buchung angeben."], ["Wie bezahle ich?", "Die Zahlung erfolgt beim Fahrer. Die genauen Zahlungsmöglichkeiten nennen wir Ihnen bei der Bestätigung."]],
  },
  ru: {
    ana: "Главная", hesap: "Рассчитать цену", wa: "Спросить в WhatsApp", kisi: "1–{n} человек", kisi2: "Больше {n} человек",
    tekYon: "Ориентировочная цена за автомобиль, в одну сторону", yol: "Время в пути", mesafe: "Расстояние", yaklasik: "около {n} км", sure: "{a}–{b} мин, зависит от пробок",
    th: ["Откуда", "Куда", "Расстояние", "Примерная цена"], fiyatT: "Цены на трансфер",
    fiyatN: "Цены указаны за автомобиль в одну сторону, до {n} человек, для Mercedes-Benz V-Class VIP, V-Class VIP King и Sprinter VIP. Для BMW 5 серии и Sprinter VIP Lounge действует отдельный тариф. Расстояния приблизительные, окончательная цена подтверждается при бронировании.",
    otelT: "Отели, в которые мы возим", otelP: "Вашего отеля нет в списке? Мы всё равно вас отвезём. Просто введите его название в калькулятор.",
    nasilT: "Как проходит встреча?", sssT: "Частые вопросы", dil: "Язык", tumu: "Все направления и цены", diger: "Другие направления", link: "Трансфер: {ad}",
    nasil: [["Узнайте цену", "Выберите отель, и сразу появится ориентировочная цена за автомобиль."], ["Отправьте в WhatsApp", "Напишите нам дату и номер рейса, и мы подтвердим бронирование."], ["Вас встретит водитель", "Водитель ждёт с именной табличкой у выхода из терминала. Если рейс задержится, мы изменим время встречи."]],
    sss: [["Цена указана за человека?", "Нет, цена указана за автомобиль. Для групп больше {n} человек цена другая, обе цены есть на этой странице."], ["Что будет, если рейс задержится?", "Мы отслеживаем ваш рейс и меняем время встречи. Пожалуйста, укажите номер рейса при бронировании."], ["Есть ли детские кресла?", "Да, детские кресла предоставляем по запросу. Укажите это при бронировании."], ["Как оплатить?", "Оплата производится водителю. Точные способы оплаты сообщим при подтверждении."]],
  },
};

// Alanlar: rota = [nereden, nereye] (veri.js PLACES kimlikleri); oteller = bölge → [veri.js'teki ad, görünen ad];
// sure = [en az, en çok] dakika, yalnızca doğrulanmışsa (yoksa sayfada süre gösterilmez).
// Metinlerde {km} havalimanından, {gzp} Gazipaşa Havalimanı'ndan mesafedir.
export const BOLGELER = [
  {
    id: "belek", yol: "belek-transfer", sure: [35, 45],
    rota: [["AYT", "belek"], ["AYT", "kadriye"], ["AYT", "bogazkent"], ["belek", "kaleici"], ["belek", "side"], ["GZP", "belek"]],
    oteller: {
      belek: [["Adam Eve"], ["BELCONTI RESORT HOTEL", "Belconti Resort"], ["Cornelia Diamond Golf Resort & Spa"], ["Gloria Verde Resort"], ["Güral Premier Belek"], ["Limak Atlantis Deluxe Hotel & Resort"], ["Maxx Royal Belek"], ["Paloma Grida"], ["Papillon Ayscha"], ["Pine Beach Belek"], ["Rixos Park Belek"], ["Susesi Luxury Resort"], ["Voyage Belek Golf & Spa"]],
      kadriye: [["Adora Golf Resort"], ["Bellis Deluxe Hotel"], ["Calista Luxury Resort"], ["Cullinan Belek"], ["Kaya Palazzo Golf Resort Belek"], ["Regnum Carya Hotel"], ["Selectum Luxury Resort"], ["Sirene Belek Hotel"], ["Titanic Luxury Collection Belek"]],
      bogazkent: [["Gloria Serenity Resort"], ["Port Nature Luxury Resort Hotel & Spa"], ["Rixos Premium Belek"], ["Robinson Club Nobilis"], ["Sensitive Premium Resort & Spa"], ["Siam Elegance Hotels & Spa"], ["Xanadu Resort"]],
    },
    tr: {
      ad: "Belek", baslik: "Belek Transfer – Antalya Havalimanı'ndan VIP", h1: "Antalya Havalimanı <em>Belek transfer</em>",
      aciklama: "Antalya Havalimanı'ndan Belek, Kadriye ve Boğazkent otellerine özel VIP transfer. Araç başı fiyat, isim tabelasıyla karşılama ve uçuş takibi.",
      giris: "Uçaktan inin, şoförünüz sizi isim tabelasıyla karşılasın ve doğrudan otelinize götürsün. Araç yalnızca size özeldir, yolda başka otele uğramaz.",
      metinT: "Havalimanından Belek'e yol",
      metin: ["Belek, Antalya Havalimanı'nın doğusunda, Serik ilçesindedir. Yol D400 üzerinden Aksu ve Serik yönünde ilerler, sonra sahildeki otellere iner.", "Bölgenin otelleri üç yere yayılır: batıda Kadriye, ortada Belek, doğuda Boğazkent. Otelinizin adını yazarsanız doğru bölgenin fiyatını görürsünüz.", "Golf için geliyorsanız çanta sayısını rezervasyonda yazın, uygun aracı birlikte seçelim."],
      sss: [["Antalya Havalimanı'ndan Belek ne kadar sürer?", "Yaklaşık {km} km'dir ve trafiğe göre genelde {a}–{b} dakika sürer. Yaz aylarında ve hafta sonlarında daha uzun sürebilir."]],
      waMesaj: "Merhaba! Antalya Havalimanı – Belek transferi hakkında bilgi almak istiyorum.",
    },
    en: {
      ad: "Belek", baslik: "Antalya Airport to Belek Transfer – Private VIP", h1: "Antalya Airport to <em>Belek transfer</em>",
      aciklama: "Private VIP transfer from Antalya Airport to hotels in Belek, Kadriye and Boğazkent. Price per vehicle, name-sign welcome and flight tracking.",
      giris: "Step off the plane, meet your driver at the name sign and go straight to your hotel. The vehicle is yours alone, with no stops at other hotels.",
      metinT: "The drive from the airport to Belek",
      metin: ["Belek lies east of Antalya Airport, in the Serik district. The route follows the D400 past Aksu towards Serik, then turns down to the hotels on the coast.", "The area's hotels are spread over three places: Kadriye in the west, Belek in the middle and Boğazkent in the east. Type in your hotel's name to see the price for the right one.", "Coming to play golf? Tell us how many bags you have when booking and we'll choose a suitable vehicle together."],
      sss: [["How long does it take from Antalya Airport to Belek?", "It is about {km} km and usually takes {a}–{b} minutes, depending on traffic. Allow more time in summer and at weekends."]],
      waMesaj: "Hello! I would like information about a transfer from Antalya Airport to Belek.",
    },
    de: {
      ad: "Belek", baslik: "Transfer Flughafen Antalya – Belek, privat & VIP", h1: "Transfer Flughafen Antalya – <em>Belek</em>",
      aciklama: "Privater VIP-Transfer vom Flughafen Antalya zu Hotels in Belek, Kadriye und Boğazkent. Preis pro Fahrzeug, Empfang mit Namensschild, Flugüberwachung.",
      giris: "Ihr Fahrer empfängt Sie mit Namensschild und bringt Sie direkt ins Hotel. Das Fahrzeug ist nur für Sie reserviert, ohne Stopps an anderen Hotels.",
      metinT: "Der Weg vom Flughafen nach Belek",
      metin: ["Belek liegt östlich des Flughafens Antalya im Landkreis Serik. Die Strecke führt über die D400 an Aksu vorbei Richtung Serik und dann hinunter zu den Hotels an der Küste.", "Die Hotels verteilen sich auf drei Orte: Kadriye im Westen, Belek in der Mitte und Boğazkent im Osten. Geben Sie Ihren Hotelnamen ein, um den passenden Preis zu sehen.", "Sie kommen zum Golfen? Nennen Sie uns bei der Buchung die Zahl Ihrer Golfbags, dann wählen wir gemeinsam das passende Fahrzeug."],
      sss: [["Wie lange dauert die Fahrt vom Flughafen Antalya nach Belek?", "Die Strecke ist etwa {km} km lang und dauert je nach Verkehr meist {a}–{b} Minuten. Im Sommer und am Wochenende kann es länger dauern."]],
      waMesaj: "Hallo! Ich hätte gern Informationen zum Transfer vom Flughafen Antalya nach Belek.",
    },
    ru: {
      ad: "Белек", baslik: "Трансфер из аэропорта Анталии в Белек – VIP", h1: "Трансфер из аэропорта Анталии <em>в Белек</em>",
      aciklama: "Индивидуальный VIP-трансфер из аэропорта Анталии в отели Белека, Кадрие и Богазкента. Цена за автомобиль, встреча с табличкой, отслеживание рейса.",
      giris: "Водитель встретит вас с именной табличкой и отвезёт прямо в отель. Автомобиль только для вас, без заездов в другие отели.",
      metinT: "Дорога из аэропорта в Белек",
      metin: ["Белек расположен к востоку от аэропорта Анталии, в районе Серик. Дорога идёт по трассе D400 мимо Аксу в сторону Серика, а затем спускается к отелям на побережье.", "Отели находятся в трёх местах: Кадрие на западе, Белек в центре и Богазкент на востоке. Введите название отеля, чтобы увидеть точную цену для вашего места.", "Едете играть в гольф? Укажите при бронировании количество сумок, и мы вместе подберём подходящий автомобиль."],
      sss: [["Сколько ехать из аэропорта Анталии в Белек?", "Расстояние около {km} км, дорога обычно занимает {a}–{b} минут в зависимости от пробок. Летом и в выходные может потребоваться больше времени."]],
      waMesaj: "Здравствуйте! Хочу узнать о трансфере из аэропорта Анталии в Белек.",
    },
  },
  {
    id: "side", yol: "side-transfer",
    rota: [["AYT", "side"], ["AYT", "kumkoy"], ["AYT", "manavgat"], ["AYT", "kizilagac"], ["GZP", "side"], ["side", "alanya"], ["side", "kaleici"]],
    oteller: {
      kumkoy: [["Alba Royal Hotel"], ["Barut Hemera"], ["Crystal Sunset Luxury Resort"], ["Kamelya World"], ["Miramare Queen Hotel"], ["Paloma Oceana Resort"], ["Royal Alhambra Palace Side"], ["Royal Dragon"], ["Royal Taj Mahal"], ["Side Crown Palace"], ["The Sense Deluxe Hotel"], ["TUI Magic Life Jacaranda"]],
      side: [["Arcanus Side Resort"], ["Barut GOIA", "Barut Goia"], ["Can Garden Beach"], ["Hotel Acanthus & Cennet Barut Collection", "Acanthus & Cennet Barut Collection"], ["Hotel Side Star Elegance", "Side Star Elegance"], ["Hotel Sueno Beach Side", "Sueno Beach Side"], ["Robinson Club Pamfilya"], ["Side Prenses"], ["Voyage Sorgun"]],
      kizilagac: [["Asteria Family Resort Side"], ["Club Nena"], ["Starlight Resort & Spa Convention Center", "Starlight Resort"], ["Sunis Elita Beach Resort Hotel & SPA", "Sunis Elita Beach Resort"], ["Sunmelia Beach"], ["Water Side Resort & Spa"]],
    },
    tr: {
      ad: "Side", baslik: "Side Transfer – Antalya Havalimanı'ndan VIP", h1: "Antalya Havalimanı <em>Side transfer</em>",
      aciklama: "Antalya Havalimanı'ndan Side, Kumköy ve Kızılağaç otellerine özel VIP transfer. Araç başı fiyat, isim tabelasıyla karşılama ve uçuş takibi.",
      giris: "Havalimanından Side'deki otelinize tek araçla, aktarmasız gidin. Şoförünüz sizi terminal çıkışında isim tabelasıyla bekler.",
      metinT: "Havalimanından Side'ye yol",
      metin: ["Side, Antalya ile Alanya arasında, Manavgat ilçesindedir. Yol D400 üzerinden doğuya, Aksu ve Serik'ten geçerek ilerler.", "Kumköy antik kentin batısında, Kızılağaç ise Manavgat'ın doğusundadır. Aralarındaki fark fiyata yansıyabilir, bu yüzden bölge yerine otelinizin adını yazın.", "Side'nin tarihi merkezinde araç girişi kısıtlıdır. Konaklamanız oradaysa rezervasyonda yazın, buluşma noktasını önceden belirleyelim."],
      sss: [["Antalya Havalimanı Side arası kaç km?", "Yaklaşık {km} km'dir. Yol süresi trafiğe ve mevsime göre değişir."], ["Side'ye hangi havalimanı daha yakın?", "Antalya Havalimanı daha yakındır: yaklaşık {km} km. Gazipaşa-Alanya Havalimanı ise yaklaşık {gzp} km uzaktadır. İkisinden de transfer yapıyoruz."]],
      waMesaj: "Merhaba! Antalya Havalimanı – Side transferi hakkında bilgi almak istiyorum.",
    },
    en: {
      ad: "Side", baslik: "Antalya Airport to Side Transfer – Private VIP", h1: "Antalya Airport to <em>Side transfer</em>",
      aciklama: "Private VIP transfer from Antalya Airport to hotels in Side, Kumköy and Kızılağaç. Price per vehicle, name-sign welcome and flight tracking.",
      giris: "One private vehicle from the airport to your hotel in Side, with no changes on the way. Your driver waits at the terminal exit with a name sign.",
      metinT: "The drive from the airport to Side",
      metin: ["Side is between Antalya and Alanya, in the Manavgat district. The route follows the D400 east, passing Aksu and Serik.", "Kumköy is west of the ancient town, while Kızılağaç is east of Manavgat. The price can differ between them, so enter your hotel's name rather than just the area.", "Vehicle access to Side's old town is restricted. If you are staying there, mention it when booking and we'll agree a meeting point in advance."],
      sss: [["How far is Side from Antalya Airport?", "It is about {km} km. Journey time depends on traffic and season."], ["Which airport is closer to Side?", "Antalya Airport is closer, at about {km} km. Gazipaşa-Alanya Airport is about {gzp} km away. We offer transfers from both."]],
      waMesaj: "Hello! I would like information about a transfer from Antalya Airport to Side.",
    },
    de: {
      ad: "Side", baslik: "Transfer Flughafen Antalya – Side, privat & VIP", h1: "Transfer Flughafen Antalya – <em>Side</em>",
      aciklama: "Privater VIP-Transfer vom Flughafen Antalya zu Hotels in Side, Kumköy und Kızılağaç. Preis pro Fahrzeug, Empfang mit Namensschild, Flugüberwachung.",
      giris: "Mit einem privaten Fahrzeug vom Flughafen bis zu Ihrem Hotel in Side, ohne Umsteigen. Ihr Fahrer wartet mit Namensschild am Terminalausgang.",
      metinT: "Der Weg vom Flughafen nach Side",
      metin: ["Side liegt zwischen Antalya und Alanya im Landkreis Manavgat. Die Strecke führt über die D400 nach Osten, vorbei an Aksu und Serik.", "Kumköy liegt westlich der antiken Stadt, Kızılağaç östlich von Manavgat. Der Preis kann sich unterscheiden, geben Sie deshalb am besten den Namen Ihres Hotels ein.", "Die Zufahrt zur Altstadt von Side ist eingeschränkt. Wenn Sie dort wohnen, sagen Sie uns das bei der Buchung, dann vereinbaren wir vorab einen Treffpunkt."],
      sss: [["Wie weit ist Side vom Flughafen Antalya entfernt?", "Etwa {km} km. Die Fahrzeit hängt von Verkehr und Saison ab."], ["Welcher Flughafen liegt näher an Side?", "Der Flughafen Antalya ist mit etwa {km} km näher. Der Flughafen Gazipaşa-Alanya ist etwa {gzp} km entfernt. Wir bieten Transfers von beiden an."]],
      waMesaj: "Hallo! Ich hätte gern Informationen zum Transfer vom Flughafen Antalya nach Side.",
    },
    ru: {
      ad: "Сиде", baslik: "Трансфер из аэропорта Анталии в Сиде – VIP", h1: "Трансфер из аэропорта Анталии <em>в Сиде</em>",
      aciklama: "Индивидуальный VIP-трансфер из аэропорта Анталии в отели Сиде, Кумкёя и Кызылагача. Цена за автомобиль, встреча с табличкой, отслеживание рейса.",
      giris: "Из аэропорта до отеля в Сиде на одном автомобиле, без пересадок. Водитель ждёт у выхода из терминала с именной табличкой.",
      metinT: "Дорога из аэропорта в Сиде",
      metin: ["Сиде находится между Анталией и Аланьей, в районе Манавгат. Дорога идёт на восток по трассе D400 через Аксу и Серик.", "Кумкёй расположен к западу от античного города, а Кызылагач к востоку от Манавгата. Цена может отличаться, поэтому лучше ввести название отеля, а не только район.", "Въезд автомобилей в старый город Сиде ограничен. Если вы живёте там, сообщите об этом при бронировании, и мы заранее согласуем место встречи."],
      sss: [["Сколько километров от аэропорта Анталии до Сиде?", "Около {km} км. Время в пути зависит от пробок и сезона."], ["Какой аэропорт ближе к Сиде?", "Ближе аэропорт Анталии, до него около {km} км. До аэропорта Газипаша-Аланья около {gzp} км. Мы работаем с обоими."]],
      waMesaj: "Здравствуйте! Хочу узнать о трансфере из аэропорта Анталии в Сиде.",
    },
  },
  {
    id: "alanya", yol: "alanya-transfer",
    rota: [["AYT", "alanya"], ["GZP", "alanya"], ["AYT", "okurcalar"], ["AYT", "avsallar"], ["AYT", "konakli"], ["AYT", "mahmutlar"], ["alanya", "side"]],
    oteller: {
      avsallar: [["Alan Xafira Deluxe Resort & Spa"], ["Aydinbey Gold Dreams Hotel", "Aydınbey Gold Dreams"], ["Azura Deluxe 5*", "Azura Deluxe"], ["Eftalia Ocean Hotel"], ["Granada Luxury Beach"], ["Long Beach Resort Hotel"], ["Pegasos Royal"], ["Rubi Platinum SPA Resort & Suites", "Rubi Platinum Spa Resort & Suites"], ["Utopia Beach Club"], ["Vikingen Infinity Resort & Spa"]],
      konakli: [["Beach Club Doğanay"], ["Bera Alanya Otel", "Bera Alanya"], ["Dizalya Palm Garden Hotel"], ["Eftalia Blue Hotel"], ["Hotel Kahya Resort & Spa"], ["MC Arancia Resort Hotel"], ["Quattro Beach Spa & Resort Hotel"], ["White City Beach Hotel"]],
      alanya: [["Alaiye Kleopatra"], ["Asia Beach Resort&Spa Hotel", "Asia Beach Resort & Spa"], ["Grand Kaptan"], ["Grand Uysal"], ["Kaila Beach Hotel"], ["Kleopatra Beach Hotel"], ["Riviera Hotel"], ["White Gold Hotel & Spa"], ["Xperia Saray beach hotel", "Xperia Saray Beach Hotel"]],
    },
    tr: {
      ad: "Alanya", baslik: "Alanya Transfer – Antalya Havalimanı'ndan VIP", h1: "Antalya Havalimanı <em>Alanya transfer</em>",
      aciklama: "Antalya ve Gazipaşa havalimanlarından Alanya, Konaklı ve Avsallar otellerine özel VIP transfer. Araç başı fiyat, isim tabelası ve uçuş takibi.",
      giris: "Alanya yolu uzundur, bu yüzden araç konforu önemlidir. Deri koltuklu Mercedes-Benz VIP aracınız sizi havalimanından alıp doğrudan otelinize götürür.",
      metinT: "Antalya mı, Gazipaşa mı?",
      metin: ["Alanya'ya iki havalimanından gidilir. Antalya Havalimanı yaklaşık {km} km, Gazipaşa-Alanya Havalimanı yaklaşık {gzp} km uzaktadır. Biletinizi henüz almadıysanız iki transfer fiyatını da karşılaştırın.", "Antalya'dan gelirken D400 sahil boyunca ilerler: önce Okurcalar ve Avsallar, sonra Konaklı ve şehir merkezi. Mahmutlar ve Kargıcak merkezin doğusundadır, Gazipaşa'ya daha yakındır.", "Avsallar ile Mahmutlar arasında fiyat farkı oluşur. Doğru tutarı görmek için otelinizin adını yazın."],
      sss: [["Antalya Havalimanı Alanya arası kaç km?", "Şehir merkezine yaklaşık {km} km'dir. Yol süresi trafiğe ve mevsime göre değişir."], ["Gazipaşa Havalimanı'ndan transfer var mı?", "Evet. Gazipaşa-Alanya Havalimanı'ndan Alanya merkeze yaklaşık {gzp} km'dir, fiyatını tabloda görebilirsiniz."]],
      waMesaj: "Merhaba! Havalimanından Alanya'ya transfer hakkında bilgi almak istiyorum.",
    },
    en: {
      ad: "Alanya", baslik: "Antalya Airport to Alanya Transfer – Private VIP", h1: "Antalya Airport to <em>Alanya transfer</em>",
      aciklama: "Private VIP transfer from Antalya and Gazipaşa airports to hotels in Alanya, Konaklı and Avsallar. Price per vehicle, name sign and flight tracking.",
      giris: "Alanya is a long drive, so comfort matters. A Mercedes-Benz VIP vehicle with leather seats collects you at the airport and takes you straight to your hotel.",
      metinT: "Antalya or Gazipaşa airport?",
      metin: ["You can reach Alanya from two airports. Antalya Airport is about {km} km away and Gazipaşa-Alanya Airport about {gzp} km. If you haven't booked your flight yet, compare both transfer prices.", "Coming from Antalya, the D400 follows the coast: first Okurcalar and Avsallar, then Konaklı and the city centre. Mahmutlar and Kargıcak are east of the centre and closer to Gazipaşa.", "Prices differ between Avsallar and Mahmutlar, so enter your hotel's name to see the right amount."],
      sss: [["How far is Alanya from Antalya Airport?", "It is about {km} km to the city centre. Journey time depends on traffic and season."], ["Do you offer transfers from Gazipaşa Airport?", "Yes. Gazipaşa-Alanya Airport is about {gzp} km from central Alanya, and you can see the price in the table."]],
      waMesaj: "Hello! I would like information about an airport transfer to Alanya.",
    },
    de: {
      ad: "Alanya", baslik: "Transfer Flughafen Antalya – Alanya, privat & VIP", h1: "Transfer Flughafen Antalya – <em>Alanya</em>",
      aciklama: "Privater VIP-Transfer von den Flughäfen Antalya und Gazipaşa nach Alanya, Konaklı und Avsallar. Preis pro Fahrzeug, Namensschild, Flugüberwachung.",
      giris: "Nach Alanya ist es ein längerer Weg, da zählt Komfort. Ein Mercedes-Benz VIP-Fahrzeug mit Ledersitzen holt Sie am Flughafen ab und bringt Sie direkt ins Hotel.",
      metinT: "Flughafen Antalya oder Gazipaşa?",
      metin: ["Alanya erreichen Sie von zwei Flughäfen. Der Flughafen Antalya ist etwa {km} km entfernt, der Flughafen Gazipaşa-Alanya etwa {gzp} km. Wenn Sie noch keinen Flug gebucht haben, vergleichen Sie beide Transferpreise.", "Von Antalya aus folgt die D400 der Küste: zuerst Okurcalar und Avsallar, dann Konaklı und das Stadtzentrum. Mahmutlar und Kargıcak liegen östlich des Zentrums und näher an Gazipaşa.", "Zwischen Avsallar und Mahmutlar unterscheiden sich die Preise. Geben Sie Ihren Hotelnamen ein, um den richtigen Betrag zu sehen."],
      sss: [["Wie weit ist Alanya vom Flughafen Antalya entfernt?", "Bis ins Stadtzentrum sind es etwa {km} km. Die Fahrzeit hängt von Verkehr und Saison ab."], ["Gibt es Transfers ab Flughafen Gazipaşa?", "Ja. Vom Flughafen Gazipaşa-Alanya sind es etwa {gzp} km ins Zentrum von Alanya. Den Preis finden Sie in der Tabelle."]],
      waMesaj: "Hallo! Ich hätte gern Informationen zum Flughafentransfer nach Alanya.",
    },
    ru: {
      ad: "Аланья", baslik: "Трансфер из аэропорта Анталии в Аланью – VIP", h1: "Трансфер из аэропорта Анталии <em>в Аланью</em>",
      aciklama: "Индивидуальный VIP-трансфер из аэропортов Анталии и Газипаши в Аланью, Конаклы и Авсаллар. Цена за автомобиль, встреча с табличкой.",
      giris: "Дорога в Аланью длинная, поэтому комфорт важен. Mercedes-Benz VIP с кожаными сиденьями заберёт вас в аэропорту и отвезёт прямо в отель.",
      metinT: "Аэропорт Анталии или Газипаши?",
      metin: ["В Аланью можно добраться из двух аэропортов. До аэропорта Анталии около {km} км, до аэропорта Газипаша-Аланья около {gzp} км. Если вы ещё не купили билет, сравните цены обоих трансферов.", "Из Анталии трасса D400 идёт вдоль побережья: сначала Окурджалар и Авсаллар, затем Конаклы и центр города. Махмутлар и Каргыджак находятся восточнее центра, ближе к Газипаше.", "Цены для Авсаллара и Махмутлара отличаются. Введите название отеля, чтобы увидеть правильную сумму."],
      sss: [["Сколько километров от аэропорта Анталии до Аланьи?", "До центра города около {km} км. Время в пути зависит от пробок и сезона."], ["Есть ли трансфер из аэропорта Газипаша?", "Да. От аэропорта Газипаша-Аланья до центра Аланьи около {gzp} км, цена указана в таблице."]],
      waMesaj: "Здравствуйте! Хочу узнать о трансфере из аэропорта в Аланью.",
    },
  },
  {
    id: "kemer", yol: "kemer-transfer",
    rota: [["AYT", "kemer"], ["AYT", "beldibi"], ["AYT", "goynuk"], ["AYT", "camyuva"], ["AYT", "tekirova"], ["AYT", "olympos"], ["kemer", "kaleici"]],
    oteller: {
      beldibi: [["Corendon Playa Kemer"], ["Crystal Flora Beach"], ["Dosinia Luxury Resort"], ["Nirvana Mediterranean Excellence"], ["Rixos Sungate"]],
      goynuk: [["Karmir Resort & Spa"], ["Mirage Park Resort"], ["NG Phaselis Bay"], ["Sherwood Club Kemer"], ["Transatlantik Hotel & Spa"]],
      kemer: [["Akra  Kemer", "Akra Kemer"], ["Crystal De Luxe Resort & Spa"], ["DoubleTree by Hilton Antalya-Kemer All-Inclusive Resort", "DoubleTree by Hilton Antalya-Kemer"], ["Fame Residence Kemer"], ["Orange County", "Orange County Kemer"]],
      camyuva: [["Daima Biz"], ["Limak Limra"], ["Maxx Royal Kemer Resort"], ["Robinson Club Camyuva", "Robinson Club Çamyuva"], ["Swandor Hotel and Resort"]],
      tekirova: [["Gural Premier Tekirova", "Güral Premier Tekirova"], ["Nirvana Dolce Vita"], ["Phaselis Rose"], ["Rai Premium Tekirova"], ["Rixos Tekirova"]],
    },
    tr: {
      ad: "Kemer", baslik: "Kemer Transfer – Antalya Havalimanı'ndan VIP", h1: "Antalya Havalimanı <em>Kemer transfer</em>",
      aciklama: "Antalya Havalimanı'ndan Kemer, Beldibi, Göynük, Çamyuva ve Tekirova otellerine özel VIP transfer. Araç başı fiyat ve isim tabelasıyla karşılama.",
      giris: "Şehri geçip dağlarla deniz arasındaki sahil yolundan otelinize ulaşın. Şoförünüz sizi havalimanında isim tabelasıyla karşılar, bagajınızla ilgilenir.",
      metinT: "Havalimanından Kemer'e yol",
      metin: ["Kemer, Antalya'nın batısındadır. Havalimanı şehrin doğusunda kaldığı için yol önce Antalya'yı geçer, sonra D400 üzerinden sahil boyunca güneye iner.", "Yol üzerinde sırayla Beldibi, Göynük, Kemer, Çamyuva ve Tekirova gelir. Olimpos ve Çıralı daha güneydedir ve ana yoldan ayrılıp sahile inilir.", "Dönüş yolculuğunda şehir trafiği süreyi uzatabilir. Uçuş saatinizi yazın, alış saatini birlikte belirleyelim."],
      sss: [["Antalya Havalimanı Kemer arası kaç km?", "Yaklaşık {km} km'dir. Yol Antalya şehrinden geçtiği için süre trafiğe göre değişir."], ["Olimpos ve Çıralı'ya da gidiyor musunuz?", "Evet. Mesafe ve tahmini fiyat bu sayfadaki tabloda var."]],
      waMesaj: "Merhaba! Antalya Havalimanı – Kemer transferi hakkında bilgi almak istiyorum.",
    },
    en: {
      ad: "Kemer", baslik: "Antalya Airport to Kemer Transfer – Private VIP", h1: "Antalya Airport to <em>Kemer transfer</em>",
      aciklama: "Private VIP transfer from Antalya Airport to hotels in Kemer, Beldibi, Göynük, Çamyuva and Tekirova. Price per vehicle and name-sign welcome.",
      giris: "Cross the city, then follow the coast road between the mountains and the sea to your hotel. Your driver meets you at the airport with a name sign.",
      metinT: "The drive from the airport to Kemer",
      metin: ["Kemer is west of Antalya. The airport is on the city's eastern side, so the route first crosses Antalya and then follows the D400 south along the coast.", "On the way you pass Beldibi, Göynük, Kemer, Çamyuva and Tekirova, in that order. Olympos and Çıralı are further south, down a side road from the main route.", "City traffic can make the return trip longer. Tell us your flight time and we'll set the pickup time together."],
      sss: [["How far is Kemer from Antalya Airport?", "It is about {km} km. The route crosses the city of Antalya, so journey time depends on traffic."], ["Do you also drive to Olympos and Çıralı?", "Yes. The distance and estimated price are in the table on this page."]],
      waMesaj: "Hello! I would like information about a transfer from Antalya Airport to Kemer.",
    },
    de: {
      ad: "Kemer", baslik: "Transfer Flughafen Antalya – Kemer, privat & VIP", h1: "Transfer Flughafen Antalya – <em>Kemer</em>",
      aciklama: "Privater VIP-Transfer vom Flughafen Antalya nach Kemer, Beldibi, Göynük, Çamyuva und Tekirova. Preis pro Fahrzeug, Empfang mit Namensschild.",
      giris: "Durch die Stadt und dann auf der Küstenstraße zwischen Bergen und Meer zu Ihrem Hotel. Ihr Fahrer empfängt Sie am Flughafen mit Namensschild.",
      metinT: "Der Weg vom Flughafen nach Kemer",
      metin: ["Kemer liegt westlich von Antalya. Der Flughafen befindet sich östlich der Stadt, deshalb führt die Strecke erst durch Antalya und dann über die D400 an der Küste entlang nach Süden.", "Unterwegs kommen nacheinander Beldibi, Göynük, Kemer, Çamyuva und Tekirova. Olympos und Çıralı liegen weiter südlich und sind über eine Nebenstraße erreichbar.", "Auf der Rückfahrt kann der Stadtverkehr mehr Zeit kosten. Nennen Sie uns Ihre Abflugzeit, dann legen wir die Abholzeit gemeinsam fest."],
      sss: [["Wie weit ist Kemer vom Flughafen Antalya entfernt?", "Etwa {km} km. Die Strecke führt durch Antalya, deshalb hängt die Fahrzeit vom Verkehr ab."], ["Fahren Sie auch nach Olympos und Çıralı?", "Ja. Entfernung und Richtpreis finden Sie in der Tabelle auf dieser Seite."]],
      waMesaj: "Hallo! Ich hätte gern Informationen zum Transfer vom Flughafen Antalya nach Kemer.",
    },
    ru: {
      ad: "Кемер", baslik: "Трансфер из аэропорта Анталии в Кемер – VIP", h1: "Трансфер из аэропорта Анталии <em>в Кемер</em>",
      aciklama: "Индивидуальный VIP-трансфер из аэропорта Анталии в Кемер, Бельдиби, Гёйнюк, Чамьюву и Текирову. Цена за автомобиль, встреча с табличкой.",
      giris: "Через город, а затем по прибрежной дороге между горами и морем прямо к вашему отелю. Водитель встретит вас в аэропорту с именной табличкой.",
      metinT: "Дорога из аэропорта в Кемер",
      metin: ["Кемер находится к западу от Анталии. Аэропорт расположен восточнее города, поэтому дорога сначала проходит через Анталию, а затем идёт на юг вдоль моря по трассе D400.", "По пути последовательно идут Бельдиби, Гёйнюк, Кемер, Чамьюва и Текирова. Олимпос и Чиралы находятся южнее, к ним ведёт отдельная дорога от трассы.", "На обратном пути городские пробки могут увеличить время. Сообщите время вылета, и мы вместе определим время выезда."],
      sss: [["Сколько километров от аэропорта Анталии до Кемера?", "Около {km} км. Дорога проходит через Анталию, поэтому время зависит от пробок."], ["Вы возите в Олимпос и Чиралы?", "Да. Расстояние и ориентировочная цена указаны в таблице на этой странице."]],
      waMesaj: "Здравствуйте! Хочу узнать о трансфере из аэропорта Анталии в Кемер.",
    },
  },
  {
    id: "lara", yol: "lara-transfer",
    rota: [["AYT", "lara"], ["AYT", "kundu"], ["lara", "kaleici"], ["kundu", "kaleici"], ["kundu", "belek"], ["GZP", "lara"]],
    oteller: {
      lara: [["Barut-Lara", "Barut Lara"], ["Club Hotel Sera"], ["Holiday Inn", "Holiday Inn Antalya Lara"], ["Lara Garden Hotel"], ["Lara Hadrianus Hotel"], ["Lara Park Hotel"], ["Nirvana Cosmopolitan"]],
      kundu: [["Asteria Kremlin Palace"], ["Baia Lara Hotel"], ["Concorde De Luxe Resort Hotel"], ["Delphin BE Grand", "Delphin Be Grand"], ["Delphin Imperial Hotel"], ["Delphin Palace & Spa Resort"], ["Liberty Lara"], ["Limak Lara"], ["Melas Lara Hotel"], ["Miracle Hotel"], ["Royal Holiday Palace Hotel"], ["Royal Seginus Hotel"], ["Royal Wings"], ["Sherwood Exclusive Lara"], ["Swandor Topkapı Palace"], ["Voyage Kundu"]],
    },
    tr: {
      ad: "Lara", baslik: "Lara ve Kundu Transfer – Antalya Havalimanı'ndan", h1: "Antalya Havalimanı <em>Lara ve Kundu transfer</em>",
      aciklama: "Antalya Havalimanı'ndan Lara ve Kundu otellerine özel VIP transfer. Kısa yol, araç başı fiyat, isim tabelasıyla karşılama ve uçuş takibi.",
      giris: "Lara, havalimanına en yakın otel bölgesidir. Uçuştan sonra özel aracınıza binin, kısa bir yolculukla otelinize varın.",
      metinT: "Lara mı, Kundu mu?",
      metin: ["Lara, Antalya'nın doğu sahilinde, havalimanının güneyindedir. Kundu ise sahilin devamında, Aksu ilçesindedir. İkisi de havalimanına çok yakındır.", "Adında \"Lara\" geçen büyük otellerin çoğu aslında Kundu'dadır. Şoförünüzün doğru yere gitmesi için bölge yerine otelin tam adını yazın.", "Şehir gezisi için de araç ayarlayabilirsiniz. Lara ve Kundu'dan Kaleiçi'ne giden yolculukların fiyatı tabloda."],
      sss: [["Antalya Havalimanı Lara arası kaç km?", "Lara'ya yaklaşık {km} km'dir, Kundu biraz daha uzaktadır. Yol süresi trafiğe göre değişir."], ["Mesafe kısayken fiyat neden Belek'e yakın?", "Kısa yolculuklarda en az ücret uygulanır. Araç yine yalnızca size ayrılır; karşılama ve uçuş takibi aynıdır."]],
      waMesaj: "Merhaba! Antalya Havalimanı – Lara transferi hakkında bilgi almak istiyorum.",
    },
    en: {
      ad: "Lara", baslik: "Antalya Airport to Lara & Kundu Transfer – VIP", h1: "Antalya Airport to <em>Lara & Kundu transfer</em>",
      aciklama: "Private VIP transfer from Antalya Airport to hotels in Lara and Kundu. A short drive, price per vehicle, name-sign welcome and flight tracking.",
      giris: "Lara is the hotel area closest to the airport. After your flight, step into your private vehicle and reach your hotel after a short drive.",
      metinT: "Lara or Kundu?",
      metin: ["Lara is on Antalya's eastern coast, south of the airport. Kundu is further along the same coast, in the Aksu district. Both are very close to the airport.", "Many of the large hotels with \"Lara\" in their name are actually in Kundu. Give us the hotel's full name rather than the area, so your driver goes to the right place.", "You can also book a vehicle for a trip into the city. Prices from Lara and Kundu to the Old Town are in the table."],
      sss: [["How far is Lara from Antalya Airport?", "It is about {km} km to Lara, and Kundu is slightly further. Journey time depends on traffic."], ["Why is the price close to Belek when the distance is short?", "A minimum fare applies to short trips. The vehicle is still reserved only for you, with the same welcome and flight tracking."]],
      waMesaj: "Hello! I would like information about a transfer from Antalya Airport to Lara.",
    },
    de: {
      ad: "Lara", baslik: "Transfer Flughafen Antalya – Lara & Kundu, VIP", h1: "Transfer Flughafen Antalya – <em>Lara & Kundu</em>",
      aciklama: "Privater VIP-Transfer vom Flughafen Antalya zu Hotels in Lara und Kundu. Kurze Fahrt, Preis pro Fahrzeug, Empfang mit Namensschild, Flugüberwachung.",
      giris: "Lara ist das Hotelgebiet, das dem Flughafen am nächsten liegt. Steigen Sie nach dem Flug in Ihr privates Fahrzeug, nach kurzer Fahrt sind Sie im Hotel.",
      metinT: "Lara oder Kundu?",
      metin: ["Lara liegt an der Ostküste von Antalya, südlich des Flughafens. Kundu schließt sich an derselben Küste an und gehört zum Landkreis Aksu. Beide liegen sehr nah am Flughafen.", "Viele große Hotels mit „Lara“ im Namen befinden sich tatsächlich in Kundu. Nennen Sie uns deshalb den vollständigen Hotelnamen statt nur der Region, damit Ihr Fahrer das richtige Ziel ansteuert.", "Auch für einen Ausflug in die Stadt können Sie ein Fahrzeug buchen. Die Preise von Lara und Kundu in die Altstadt finden Sie in der Tabelle."],
      sss: [["Wie weit ist Lara vom Flughafen Antalya entfernt?", "Nach Lara sind es etwa {km} km, Kundu liegt etwas weiter entfernt. Die Fahrzeit hängt vom Verkehr ab."], ["Warum ist der Preis trotz kurzer Strecke ähnlich wie nach Belek?", "Für kurze Fahrten gilt ein Mindestpreis. Das Fahrzeug ist trotzdem nur für Sie reserviert, Empfang und Flugüberwachung sind gleich."]],
      waMesaj: "Hallo! Ich hätte gern Informationen zum Transfer vom Flughafen Antalya nach Lara.",
    },
    ru: {
      ad: "Лара", baslik: "Трансфер из аэропорта Анталии в Лару и Кунду", h1: "Трансфер из аэропорта Анталии <em>в Лару и Кунду</em>",
      aciklama: "Индивидуальный VIP-трансфер из аэропорта Анталии в отели Лары и Кунду. Короткая дорога, цена за автомобиль, встреча с табличкой.",
      giris: "Лара — ближайший к аэропорту район отелей. После перелёта садитесь в личный автомобиль, и после короткой поездки вы в отеле.",
      metinT: "Лара или Кунду?",
      metin: ["Лара находится на восточном побережье Анталии, к югу от аэропорта. Кунду расположен дальше по тому же берегу, в районе Аксу. Оба места совсем рядом с аэропортом.", "Многие крупные отели со словом «Лара» в названии на самом деле находятся в Кунду. Укажите полное название отеля, а не только район, чтобы водитель приехал в нужное место.", "Автомобиль можно заказать и для поездки в город. Цены из Лары и Кунду в Старый город есть в таблице."],
      sss: [["Сколько километров от аэропорта Анталии до Лары?", "До Лары около {km} км, Кунду немного дальше. Время в пути зависит от пробок."], ["Почему цена близка к цене до Белека, если ехать недалеко?", "Для коротких поездок действует минимальная цена. Автомобиль всё равно только для вас, встреча и отслеживание рейса такие же."]],
      waMesaj: "Здравствуйте! Хочу узнать о трансфере из аэропорта Анталии в Лару.",
    },
  },
  {
    id: "alanya", yol: "gazipasa-airport-transfer", hava: "GZP",
    rota: [["GZP", "alanya"], ["GZP", "gazipasa"], ["GZP", "kargicak"], ["GZP", "mahmutlar"], ["GZP", "konakli"], ["GZP", "avsallar"], ["GZP", "side"], ["GZP", "AYT"]],
    oteller: {
      kargicak: [["Drita Hotel Resort & Spa"], ["Fortuna Resort & SPA", "Fortuna Resort & Spa"], ["Galaxy Beach Hotel"], ["Konak Seaside Resort"], ["The Lumos Deluxe Resort Hotel & Spa"], ["Utopia World Hotel"]],
      mahmutlar: [["Campus Hill hotel", "Campus Hill Hotel"], ["Club Paradiso Hotel"], ["Dim Suit Hotel"], ["Green Life Hotel"], ["Sun Fire Beach Hotel"], ["World Star Beach Resort & Spa"]],
      alanya: [["Grand Kaptan"], ["Grand Uysal"], ["Kaila Beach Hotel"], ["Kleopatra Beach Hotel"], ["Riviera Hotel"], ["White Gold Hotel & Spa"]],
    },
    tr: {
      ad: "Gazipaşa Havalimanı", baslik: "Gazipaşa Havalimanı Transfer – Alanya'ya VIP", h1: "Gazipaşa Havalimanı <em>Alanya transfer</em>",
      aciklama: "Gazipaşa-Alanya Havalimanı'ndan (GZP) Alanya, Mahmutlar, Kargıcak ve Side otellerine özel VIP transfer. Araç başı fiyat ve isim tabelasıyla karşılama.",
      giris: "Uçağınız Gazipaşa'ya iniyorsa Alanya'ya yakınsınız. Şoförünüz sizi çıkışta isim tabelasıyla karşılar, doğrudan otelinize götürür.",
      metinT: "Gazipaşa'dan Alanya'ya yol",
      metin: ["Gazipaşa-Alanya Havalimanı (GZP), Alanya'nın doğusundadır. Şehir merkezine yaklaşık {km} km'dir ve yol D400 üzerinden sahil boyunca gider.", "Batıya doğru önce Kargıcak ve Mahmutlar, sonra Alanya merkez gelir. Konaklı, Avsallar ve Side merkezin diğer tarafındadır, bu yüzden mesafe ve fiyat artar.", "Gidiş ve dönüş uçuşlarınız farklı havalimanlarından olabilir. Gazipaşa'ya inip Antalya'dan dönüyorsanız iki yolculuğu tek mesajda yazabilirsiniz."],
      sss: [["Gazipaşa Havalimanı Alanya arası kaç km?", "Alanya merkeze yaklaşık {km} km'dir. Mahmutlar ve Kargıcak daha yakındır."], ["Gazipaşa'dan Side'ye transfer var mı?", "Evet. Mesafe ve tahmini fiyat bu sayfadaki tabloda var."]],
      waMesaj: "Merhaba! Gazipaşa Havalimanı'ndan transfer hakkında bilgi almak istiyorum.",
    },
    en: {
      ad: "Gazipaşa Airport", baslik: "Gazipaşa Airport Transfer to Alanya – Private VIP", h1: "Gazipaşa Airport <em>to Alanya transfer</em>",
      aciklama: "Private VIP transfer from Gazipaşa-Alanya Airport (GZP) to hotels in Alanya, Mahmutlar, Kargıcak and Side. Price per vehicle, name sign at arrivals.",
      giris: "If you land at Gazipaşa, Alanya is close. Your driver meets you at the exit with a name sign and takes you straight to your hotel.",
      metinT: "From Gazipaşa to Alanya",
      metin: ["Gazipaşa-Alanya Airport (GZP) is east of Alanya. It is about {km} km from the city centre, and the route follows the D400 along the coast.", "Heading west you reach Kargıcak and Mahmutlar first, then central Alanya. Konaklı, Avsallar and Side are on the far side of the city, so the distance and price go up.", "Your flights don't have to use the same airport. If you land at Gazipaşa and fly home from Antalya, send us both trips in one message."],
      sss: [["How far is Gazipaşa Airport from Alanya?", "It is about {km} km from central Alanya. Mahmutlar and Kargıcak are closer."], ["Can you drive us from Gazipaşa to Side?", "Yes. The distance and estimated price are in the table on this page."]],
      waMesaj: "Hello! I would like information about a transfer from Gazipaşa Airport.",
    },
    de: {
      ad: "Flughafen Gazipaşa", baslik: "Transfer Flughafen Gazipaşa – Alanya, privat & VIP", h1: "Transfer Flughafen Gazipaşa – <em>Alanya</em>",
      aciklama: "Privater VIP-Transfer vom Flughafen Gazipaşa-Alanya (GZP) nach Alanya, Mahmutlar, Kargıcak und Side. Preis pro Fahrzeug, Empfang mit Namensschild.",
      giris: "Wenn Sie in Gazipaşa landen, ist es nach Alanya nicht weit. Ihr Fahrer empfängt Sie am Ausgang mit Namensschild und bringt Sie direkt ins Hotel.",
      metinT: "Von Gazipaşa nach Alanya",
      metin: ["Der Flughafen Gazipaşa-Alanya (GZP) liegt östlich von Alanya. Bis ins Stadtzentrum sind es etwa {km} km, die Strecke führt über die D400 an der Küste entlang.", "In Richtung Westen kommen zuerst Kargıcak und Mahmutlar, dann das Zentrum von Alanya. Konaklı, Avsallar und Side liegen auf der anderen Seite der Stadt, deshalb sind Strecke und Preis dort höher.", "Hin- und Rückflug müssen nicht über denselben Flughafen gehen. Wenn Sie in Gazipaşa landen und ab Antalya zurückfliegen, schreiben Sie uns beide Fahrten in einer Nachricht."],
      sss: [["Wie weit ist der Flughafen Gazipaşa von Alanya entfernt?", "Bis ins Zentrum von Alanya sind es etwa {km} km. Mahmutlar und Kargıcak liegen näher."], ["Fahren Sie auch von Gazipaşa nach Side?", "Ja. Entfernung und Richtpreis finden Sie in der Tabelle auf dieser Seite."]],
      waMesaj: "Hallo! Ich hätte gern Informationen zum Transfer ab Flughafen Gazipaşa.",
    },
    ru: {
      ad: "Аэропорт Газипаша", baslik: "Трансфер из аэропорта Газипаша в Аланью – VIP", h1: "Трансфер из аэропорта Газипаша <em>в Аланью</em>",
      aciklama: "Индивидуальный VIP-трансфер из аэропорта Газипаша-Аланья (GZP) в Аланью, Махмутлар, Каргыджак и Сиде. Цена за автомобиль, встреча с табличкой.",
      giris: "Если вы прилетаете в Газипашу, до Аланьи недалеко. Водитель встретит вас на выходе с табличкой и отвезёт прямо в отель.",
      metinT: "Дорога из Газипаши в Аланью",
      metin: ["Аэропорт Газипаша-Аланья (GZP) находится восточнее Аланьи. До центра города около {km} км, дорога идёт по трассе D400 вдоль побережья.", "По пути на запад сначала будут Каргыджак и Махмутлар, затем центр Аланьи. Конаклы, Авсаллар и Сиде расположены по другую сторону города, поэтому расстояние и цена выше.", "Прилёт и вылет могут быть из разных аэропортов. Если вы прилетаете в Газипашу, а улетаете из Анталии, напишите нам об обеих поездках в одном сообщении."],
      sss: [["Сколько километров от аэропорта Газипаша до Аланьи?", "До центра Аланьи около {km} км. Махмутлар и Каргыджак ближе."], ["Можно ли заказать трансфер из Газипаши в Сиде?", "Да. Расстояние и примерная цена указаны в таблице на этой странице."]],
      waMesaj: "Здравствуйте! Хочу узнать о трансфере из аэропорта Газипаша.",
    },
  },
  {
    id: "kas", yol: "kas-kalkan-transfer",
    rota: [["AYT", "kas"], ["AYT", "kalkan"], ["DLM", "kas"], ["DLM", "kalkan"], ["AYT", "demre"], ["AYT", "finike"], ["kas", "kalkan"]],
    oteller: {
      kas: [["Amphora Hotel"], ["Aysima Hotel"], ["Doria Hotel Yacht Club"], ["Hera Otel", "Hera Hotel"], ["Hideaway Hotel"], ["Hotel Club Phellos"], ["KAŞ Marin Hotel", "Kaş Marin Hotel"], ["KAŞ Peninsula Gardens Otel", "Kaş Peninsula Gardens"]],
      kalkan: [["Dardanos Hotel"], ["Kalkan Regency Otel", "Kalkan Regency"], ["Kalkan Suites Hotel"], ["Likya Residence Hotel & Spa"], ["Patara Beach Hotel"], ["The Rhapsody Hotel"]],
      demre: [["Andriake Beach club hotel", "Andriake Beach Club Hotel"], ["Barut Hotels Demre Resort Spa"], ["Coronas Resort Hotel"], ["ELA Myra Resort Hotel", "Ela Myra Resort Hotel"], ["Hotel Kekova"]],
    },
    tr: {
      ad: "Kaş ve Kalkan", baslik: "Kaş ve Kalkan Transfer – Havalimanından VIP", h1: "Antalya Havalimanı <em>Kaş ve Kalkan transfer</em>",
      aciklama: "Antalya ve Dalaman havalimanlarından Kaş, Kalkan ve Demre'ye özel VIP transfer. Otel ve villalara kapıya kadar, araç başı fiyat ve uçuş takibi.",
      giris: "Kaş ve Kalkan iki havalimanının arasındadır ve yol uzundur. Deri koltuklu Mercedes-Benz VIP aracınız sizi alır, aktarma yapmadan kapıya kadar götürür.",
      metinT: "Antalya mı, Dalaman mı?",
      metin: ["Kaş, Antalya Havalimanı'na yaklaşık {km} km, Dalaman Havalimanı'na yaklaşık {dlm} km uzaktadır. Kalkan, Kaş'ın batısında olduğu için Dalaman'a daha da yakındır. Biletinizi almadan önce iki transfer fiyatını karşılaştırın.", "Antalya tarafından gelirken D400 Finike ve Demre'den geçer. Yolun bir bölümü denize paralel ve virajlıdır. Mola isterseniz şoförünüze söylemeniz yeterli.", "Kalkan'da konaklamaların çoğu villadır. Villanızın adı hesaplayıcıda yoksa konumunu WhatsApp'tan gönderin."],
      sss: [["Kaş'a hangi havalimanı daha yakın?", "Dalaman yaklaşık {dlm} km, Antalya yaklaşık {km} km uzaktadır. İki havalimanından da transfer yapıyoruz."], ["Villaya kadar götürüyor musunuz?", "Evet. Rezervasyonda villanın konumunu WhatsApp'tan gönderin."]],
      waMesaj: "Merhaba! Havalimanından Kaş / Kalkan'a transfer hakkında bilgi almak istiyorum.",
    },
    en: {
      ad: "Kaş & Kalkan", baslik: "Kaş & Kalkan Airport Transfer – Private VIP", h1: "Airport transfer to <em>Kaş and Kalkan</em>",
      aciklama: "Private VIP transfer from Antalya and Dalaman airports to Kaş, Kalkan and Demre. Door to door to hotels and villas, price per vehicle, flight tracking.",
      giris: "Kaş and Kalkan lie between two airports, and the drive is long. A Mercedes-Benz VIP vehicle with leather seats takes you door to door with no changes.",
      metinT: "Antalya or Dalaman airport?",
      metin: ["Kaş is about {km} km from Antalya Airport and about {dlm} km from Dalaman Airport. Kalkan is west of Kaş, so it is even closer to Dalaman. Compare both transfer prices before you book your flight.", "Coming from Antalya, the D400 passes Finike and Demre. Part of the road runs beside the sea and has plenty of bends. If you'd like a break, just tell your driver.", "Many visitors to Kalkan stay in villas. If yours isn't in the calculator, send us its location on WhatsApp."],
      sss: [["Which airport is closer to Kaş?", "Dalaman is about {dlm} km away and Antalya about {km} km. We drive from both airports."], ["Do you drop off at villas?", "Yes. Send us the villa's location on WhatsApp when you book."]],
      waMesaj: "Hello! I would like information about an airport transfer to Kaş / Kalkan.",
    },
    de: {
      ad: "Kaş & Kalkan", baslik: "Flughafentransfer nach Kaş & Kalkan – privat & VIP", h1: "Flughafentransfer nach <em>Kaş und Kalkan</em>",
      aciklama: "Privater VIP-Transfer von den Flughäfen Antalya und Dalaman nach Kaş, Kalkan und Demre. Bis vor die Tür von Hotel oder Villa, Preis pro Fahrzeug.",
      giris: "Kaş und Kalkan liegen zwischen zwei Flughäfen, und die Fahrt ist lang. Ein Mercedes-Benz VIP-Fahrzeug mit Ledersitzen bringt Sie ohne Umsteigen bis vor die Tür.",
      metinT: "Flughafen Antalya oder Dalaman?",
      metin: ["Kaş ist etwa {km} km vom Flughafen Antalya und etwa {dlm} km vom Flughafen Dalaman entfernt. Kalkan liegt westlich von Kaş und damit noch näher an Dalaman. Vergleichen Sie beide Transferpreise, bevor Sie den Flug buchen.", "Von Antalya aus führt die D400 über Finike und Demre. Ein Teil der Straße verläuft kurvenreich direkt am Meer. Wenn Sie eine Pause möchten, sagen Sie es einfach Ihrem Fahrer.", "In Kalkan wohnen viele Gäste in Villen. Falls Ihre Villa nicht im Rechner steht, schicken Sie uns den Standort per WhatsApp."],
      sss: [["Welcher Flughafen liegt näher an Kaş?", "Dalaman ist etwa {dlm} km entfernt, Antalya etwa {km} km. Wir fahren von beiden Flughäfen."], ["Bringen Sie uns bis zur Villa?", "Ja. Schicken Sie uns bei der Buchung den Standort der Villa per WhatsApp."]],
      waMesaj: "Hallo! Ich hätte gern Informationen zum Flughafentransfer nach Kaş / Kalkan.",
    },
    ru: {
      ad: "Каш и Калкан", baslik: "Трансфер из аэропорта в Каш и Калкан – VIP", h1: "Трансфер из аэропорта <em>в Каш и Калкан</em>",
      aciklama: "Индивидуальный VIP-трансфер из аэропортов Анталии и Даламана в Каш, Калкан и Демре. До дверей отеля или виллы, цена за автомобиль.",
      giris: "Каш и Калкан находятся между двумя аэропортами, и дорога неблизкая. Mercedes-Benz VIP с кожаными сиденьями довезёт вас до дверей без пересадок.",
      metinT: "Аэропорт Анталии или Даламана?",
      metin: ["От аэропорта Анталии до Каша около {km} км, от аэропорта Даламан около {dlm} км. Калкан расположен западнее Каша, поэтому до Даламана от него ещё ближе. Сравните цены обоих трансферов до покупки билета.", "Из Анталии трасса D400 проходит через Финике и Демре. Часть дороги идёт вдоль моря, там много поворотов. Если захотите остановиться, просто скажите водителю.", "В Калкане многие гости живут на виллах. Если вашей виллы нет в калькуляторе, пришлите её геопозицию в WhatsApp."],
      sss: [["Какой аэропорт ближе к Кашу?", "До Даламана около {dlm} км, до Анталии около {km} км. Мы работаем с обоими аэропортами."], ["Довозите ли вы до виллы?", "Да. При бронировании пришлите геопозицию виллы в WhatsApp."]],
      waMesaj: "Здравствуйте! Хочу узнать о трансфере из аэропорта в Каш / Калкан.",
    },
  },
  {
    id: "olympos", yol: "olympos-cirali-transfer",
    rota: [["AYT", "olympos"], ["kaleici", "olympos"], ["kemer", "olympos"], ["tekirova", "olympos"], ["olympos", "kas"], ["DLM", "olympos"]],
    oteller: {
      olympos: [["Aida Hotel"], ["Canada Hotel"], ["Captain Eudemos Bungalows"], ["Hotel Odile"], ["Izgen Bungalows Çıralı"], ["Olympos Lodge"], ["Olympos Oase Hotel"]],
      tekirova: [["Gural Premier Tekirova", "Güral Premier Tekirova"], ["Nirvana Dolce Vita"], ["Phaselis Rose"], ["Rai Premium Tekirova"], ["Rixos Tekirova"]],
    },
    tr: {
      ad: "Olimpos ve Çıralı", baslik: "Olimpos ve Çıralı Transfer – Antalya Havalimanı", h1: "Antalya Havalimanı <em>Olimpos ve Çıralı transfer</em>",
      aciklama: "Antalya Havalimanı'ndan Olimpos, Çıralı ve Adrasan'daki pansiyon, bungalov ve otellere özel VIP transfer. Araç başı fiyat ve isim tabelası.",
      giris: "Olimpos ve Çıralı ana yoldan aşağıda, sahildedir. Aktarma ve bavul taşıma derdi olmadan havalimanından pansiyonunuza kadar gelirsiniz.",
      metinT: "Olimpos mu, Çıralı mı?",
      metin: ["İkisi aynı sahili paylaşır ama ayrı yollardan inilir. D400'den Olimpos ve Çıralı için farklı sapaklar vardır, bu yüzden rezervasyonda hangi tarafta kaldığınızı yazın.", "Antalya Havalimanı'ndan yaklaşık {km} km'dir. Yol şehri geçer, Kemer ve Tekirova'dan sonra dağ tarafına döner ve son bölümde sahile iner.", "Adrasan daha güneydedir ve kendi yolu vardır. Konaklama yeriniz oradaysa adını veya konumunu gönderin, kesin fiyatı ona göre onaylayalım."],
      sss: [["Antalya Havalimanı Olimpos arası kaç km?", "Yaklaşık {km} km'dir. Yol süresi Antalya trafiğine göre değişir."], ["Adrasan'a da gidiyor musunuz?", "Evet. Konaklama yerinizi WhatsApp'tan gönderin, kesin fiyatı onaylayalım."]],
      waMesaj: "Merhaba! Havalimanından Olimpos / Çıralı'ya transfer hakkında bilgi almak istiyorum.",
    },
    en: {
      ad: "Olympos & Çıralı", baslik: "Antalya Airport to Olympos & Çıralı – VIP Transfer", h1: "Antalya Airport to <em>Olympos and Çıralı</em>",
      aciklama: "Private VIP transfer from Antalya Airport to guesthouses, bungalows and hotels in Olympos, Çıralı and Adrasan. Price per vehicle, name sign.",
      giris: "Olympos and Çıralı sit on the coast, well below the main road. We take you from the airport to your guesthouse with no changes and no dragging suitcases.",
      metinT: "Olympos or Çıralı?",
      metin: ["They share the same beach but are reached by separate roads. Each has its own turn-off from the D400, so tell us which side you're staying on when you book.", "It is about {km} km from Antalya Airport. The route crosses the city, passes Kemer and Tekirova, turns towards the mountains and then drops down to the coast.", "Adrasan is further south and has its own road. If you're staying there, send us the name or location and we'll confirm the exact price."],
      sss: [["How far is Olympos from Antalya Airport?", "It is about {km} km. Journey time depends on traffic in Antalya."], ["Do you also drive to Adrasan?", "Yes. Send us your accommodation on WhatsApp and we'll confirm the exact price."]],
      waMesaj: "Hello! I would like information about an airport transfer to Olympos / Çıralı.",
    },
    de: {
      ad: "Olympos & Çıralı", baslik: "Transfer Flughafen Antalya – Olympos & Çıralı, VIP", h1: "Transfer Flughafen Antalya – <em>Olympos und Çıralı</em>",
      aciklama: "Privater VIP-Transfer vom Flughafen Antalya zu Pensionen, Bungalows und Hotels in Olympos, Çıralı und Adrasan. Preis pro Fahrzeug, Namensschild.",
      giris: "Olympos und Çıralı liegen an der Küste, ein gutes Stück unterhalb der Hauptstraße. Wir bringen Sie vom Flughafen bis zur Pension, ohne Umsteigen und Kofferschleppen.",
      metinT: "Olympos oder Çıralı?",
      metin: ["Beide teilen sich denselben Strand, sind aber über getrennte Straßen erreichbar. Von der D400 gibt es jeweils eine eigene Abzweigung. Schreiben Sie uns deshalb bei der Buchung, auf welcher Seite Sie wohnen.", "Vom Flughafen Antalya sind es etwa {km} km. Die Strecke führt durch die Stadt, an Kemer und Tekirova vorbei, dann in Richtung Berge und zuletzt hinunter zur Küste.", "Adrasan liegt weiter südlich und hat eine eigene Zufahrt. Wenn Sie dort wohnen, schicken Sie uns Namen oder Standort, dann bestätigen wir den genauen Preis."],
      sss: [["Wie weit ist Olympos vom Flughafen Antalya entfernt?", "Etwa {km} km. Die Fahrzeit hängt vom Verkehr in Antalya ab."], ["Fahren Sie auch nach Adrasan?", "Ja. Schicken Sie uns Ihre Unterkunft per WhatsApp, dann bestätigen wir den genauen Preis."]],
      waMesaj: "Hallo! Ich hätte gern Informationen zum Flughafentransfer nach Olympos / Çıralı.",
    },
    ru: {
      ad: "Олимпос и Чиралы", baslik: "Трансфер из аэропорта Анталии: Олимпос и Чиралы", h1: "Трансфер из аэропорта Анталии <em>в Олимпос и Чиралы</em>",
      aciklama: "Индивидуальный VIP-трансфер из аэропорта Анталии в пансионы, бунгало и отели Олимпоса, Чиралы и Адрасана. Цена за автомобиль, табличка.",
      giris: "Олимпос и Чиралы лежат на побережье, заметно ниже главной дороги. Мы довезём вас из аэропорта до пансиона без пересадок и долгого пути с чемоданами.",
      metinT: "Олимпос или Чиралы?",
      metin: ["У них общий пляж, но подъезжают к ним по разным дорогам. С трассы D400 туда ведут отдельные повороты, поэтому при бронировании напишите, на какой стороне вы живёте.", "От аэропорта Анталии около {km} км. Дорога проходит через город, мимо Кемера и Текировы, затем уходит в сторону гор и в конце спускается к морю.", "Адрасан находится южнее, к нему ведёт своя дорога. Если вы живёте там, пришлите название или геопозицию, и мы подтвердим точную цену."],
      sss: [["Сколько километров от аэропорта Анталии до Олимпоса?", "Около {km} км. Время в пути зависит от пробок в Анталии."], ["Ездите ли вы в Адрасан?", "Да. Пришлите название жилья в WhatsApp, и мы подтвердим точную цену."]],
      waMesaj: "Здравствуйте! Хочу узнать о трансфере из аэропорта в Олимпос / Чиралы.",
    },
  },
  {
    id: "kaleici", yol: "antalya-kaleici-transfer",
    rota: [["AYT", "kaleici"], ["AYT", "konyaalti"], ["kaleici", "lara"], ["kaleici", "belek"], ["kaleici", "kemer"], ["kaleici", "side"], ["GZP", "kaleici"]],
    oteller: {
      kaleici: [["Alp Paşa Hotel"], ["Best Western Plus Khan Hotel"], ["Castle Inn Boutique Hotel"], ["Mediterra Art Hotel"], ["Özkaymak Falez Hotel"], ["Rixos Downtown Antalya Hotel"], ["Ruin Adalia Hotel"], ["Tuvana Hotel"], ["Villa Citronella Hotel"]],
      konyaalti: [["Four Hills Hotel"], ["Golden World Suite Hotel"], ["Mercure Hotel Antalya Konyaalti", "Mercure Antalya Konyaaltı"], ["Olbia Residence Hotel"], ["Opera Boutique Hotel"]],
    },
    tr: {
      ad: "Antalya Merkez ve Kaleiçi", baslik: "Antalya Havalimanı Şehir Merkezi ve Kaleiçi Transfer", h1: "Antalya Havalimanı <em>Kaleiçi ve şehir merkezi transfer</em>",
      aciklama: "Antalya Havalimanı'ndan Kaleiçi, şehir merkezi ve Konyaaltı otellerine özel VIP transfer. Araç başı fiyat, isim tabelası ve uçuş takibi.",
      giris: "Şehir otelleri havalimanına yakındır. Taksi aramak yerine sizi isminizle bekleyen özel aracınıza binip doğrudan otelinize gidersiniz.",
      metinT: "Kaleiçi'nde otele nasıl ulaşılır?",
      metin: ["Kaleiçi, Antalya'nın surlarla çevrili eski şehridir. Sokakları dardır ve bazı bölümlerine araç girişi sınırlıdır.", "Oteliniz böyle bir sokaktaysa en yakın iniş noktasını WhatsApp'tan önceden belirleriz. Hadrian Kapısı ve Saat Kulesi çevresi, eski şehrin kenarındaki bilinen noktalardır.", "Kaleiçi havalimanına yaklaşık {km} km'dir. Konyaaltı ise şehrin batı tarafındadır, bu yüzden mesafe biraz artar."],
      sss: [["Antalya Havalimanı Kaleiçi arası kaç km?", "Yaklaşık {km} km'dir. Yol süresi şehir trafiğine göre değişir."], ["Şehir merkezinden Belek, Side veya Kemer'e transfer var mı?", "Evet. Mesafe ve tahmini fiyatlar bu sayfadaki tabloda var."]],
      waMesaj: "Merhaba! Havalimanından Antalya merkeze / Kaleiçi'ne transfer hakkında bilgi almak istiyorum.",
    },
    en: {
      ad: "Antalya city & Old Town", baslik: "Antalya Airport to City Centre & Old Town – Transfer", h1: "Antalya Airport to <em>Old Town and city centre</em>",
      aciklama: "Private VIP transfer from Antalya Airport to hotels in the Old Town (Kaleiçi), city centre and Konyaaltı. Price per vehicle, name sign, flight tracking.",
      giris: "City hotels are close to the airport. Instead of looking for a taxi, you step into a private vehicle that is waiting with your name and go straight to your hotel.",
      metinT: "Reaching your hotel in the Old Town",
      metin: ["Kaleiçi is Antalya's walled old town. Its streets are narrow, and vehicle access is restricted in some parts.", "If your hotel is on one of those streets, we agree on the nearest drop-off point with you on WhatsApp beforehand. Hadrian's Gate and the Clock Tower are well-known landmarks on the edge of the old town.", "Kaleiçi is about {km} km from the airport. Konyaaltı is on the western side of the city, so it is a little further."],
      sss: [["How far is Antalya Old Town from the airport?", "It is about {km} km. Journey time depends on city traffic."], ["Can you drive us from the city to Belek, Side or Kemer?", "Yes. The distances and estimated prices are in the table on this page."]],
      waMesaj: "Hello! I would like information about a transfer from Antalya Airport to the city centre / Old Town.",
    },
    de: {
      ad: "Antalya Zentrum & Altstadt", baslik: "Transfer Flughafen Antalya – Zentrum & Altstadt", h1: "Transfer Flughafen Antalya – <em>Altstadt und Zentrum</em>",
      aciklama: "Privater VIP-Transfer vom Flughafen Antalya zu Hotels in der Altstadt (Kaleiçi), im Zentrum und in Konyaaltı. Preis pro Fahrzeug, Namensschild.",
      giris: "Die Stadthotels liegen nah am Flughafen. Statt ein Taxi zu suchen, steigen Sie in ein privates Fahrzeug, das mit Ihrem Namen auf Sie wartet, und fahren direkt ins Hotel.",
      metinT: "So kommen Sie zum Hotel in der Altstadt",
      metin: ["Kaleiçi ist die von Mauern umgebene Altstadt von Antalya. Die Gassen sind eng, und in manche Bereiche dürfen Fahrzeuge nur eingeschränkt.", "Liegt Ihr Hotel in einer solchen Gasse, vereinbaren wir vorab per WhatsApp den nächstgelegenen Ausstiegspunkt. Das Hadrianstor und der Uhrturm sind bekannte Orientierungspunkte am Rand der Altstadt.", "Vom Flughafen bis Kaleiçi sind es etwa {km} km. Konyaaltı liegt im Westen der Stadt und ist daher etwas weiter entfernt."],
      sss: [["Wie weit ist die Altstadt von Antalya vom Flughafen entfernt?", "Etwa {km} km. Die Fahrzeit hängt vom Stadtverkehr ab."], ["Fahren Sie auch von der Stadt nach Belek, Side oder Kemer?", "Ja. Entfernungen und Richtpreise finden Sie in der Tabelle auf dieser Seite."]],
      waMesaj: "Hallo! Ich hätte gern Informationen zum Transfer vom Flughafen Antalya ins Zentrum / in die Altstadt.",
    },
    ru: {
      ad: "Анталья, центр и Калеичи", baslik: "Трансфер из аэропорта Анталии в центр и Калеичи", h1: "Трансфер из аэропорта Анталии <em>в центр и Калеичи</em>",
      aciklama: "Индивидуальный VIP-трансфер из аэропорта Анталии в отели Старого города (Калеичи), центра и Коньяалты. Цена за автомобиль, встреча с табличкой.",
      giris: "Городские отели расположены близко к аэропорту. Вместо поиска такси вы садитесь в личный автомобиль, который ждёт вас с табличкой, и едете прямо в отель.",
      metinT: "Как добраться до отеля в Старом городе",
      metin: ["Калеичи – старый город Анталии, окружённый крепостными стенами. Улицы здесь узкие, и въезд в некоторые части ограничен.", "Если ваш отель стоит на такой улице, мы заранее согласуем в WhatsApp ближайшее место высадки. Ворота Адриана и Часовая башня – известные ориентиры на краю Старого города.", "От аэропорта до Калеичи около {km} км. Коньяалты находится на западе города, поэтому до него немного дальше."],
      sss: [["Сколько километров от аэропорта до Старого города Анталии?", "Около {km} км. Время в пути зависит от городских пробок."], ["Можно ли доехать из города в Белек, Сиде или Кемер?", "Да. Расстояния и примерные цены указаны в таблице на этой странице."]],
      waMesaj: "Здравствуйте! Хочу узнать о трансфере из аэропорта Анталии в центр / Калеичи.",
    },
  },
];

const DIL_AD = { tr: ["🇹🇷", "Türkçe"], en: ["🇬🇧", "English"], de: ["🇩🇪", "Deutsch"], ru: ["🇷🇺", "Русский"] };
const dilleri = b => Object.keys(ORTAK).filter(l => b[l]);
const dol = (s, o) => s.replace(/\{(\w+)\}/g, (m, k) => o[k] ?? m);

/* Hem üretimde hem sayfada çalışır; index.html'deki priceFor/calc/conv ile aynı kural. */
function fiyatHesap(d, kalabalik, C) {
  const F = C.FORMULA, K = C.KALABALIK, R = F.YUVARLA;
  const p = Math.max(F.EN_AZ, Math.round((F.SABIT + d * F.KM_BASI) / R) * R);
  return kalabalik ? Math.round(p * K.KAT / R) * R : p;
}
function fiyatYaz(eur, C, KUR, dil) {
  const f = (n, c) => new Intl.NumberFormat({ tr: "tr-TR", en: "en-GB", de: "de-DE", ru: "ru-RU" }[dil], { style: "currency", currency: c, currencyDisplay: "narrowSymbol", maximumFractionDigits: 0 }).format(n);
  const R = C.TL_YUVARLA || 100, tl = f(Math.ceil(eur * KUR.EUR / R - 1e-9) * R, "TRY"), e = f(eur, "EUR"), u = f(Math.round(eur * KUR.EUR / KUR.USD), "USD");
  // büyük yazılan: Türkçe ₺, Rusça $, diğerleri €
  return dil === "tr" ? [tl, e + " · " + u] : dil === "ru" ? [u, e + " · " + tl] : [e, u + " · " + tl];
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

/* Sayfada: üst menü, dil listesi ve kaydırınca koyulaşan başlık (ana sayfadaki davranışın aynısı) */
function menu() {
  const h = document.getElementById("hdr"), dd = document.getElementById("langDD"), dr = document.getElementById("drawer");
  const koyu = () => h.classList.toggle("scrolled", scrollY > 40);
  addEventListener("scroll", koyu); koyu();
  document.getElementById("langBtn").onclick = e => { e.stopPropagation(); dr.classList.remove("open"); dd.classList.toggle("open"); };
  document.getElementById("burger").onclick = e => { e.stopPropagation(); dd.classList.remove("open"); dr.classList.toggle("open"); };
  document.addEventListener("click", () => { dd.classList.remove("open"); dr.classList.remove("open"); });
}

/* Tema: stil, üst menü, iletişim, alt bilgi ve WhatsApp düğmesi üretilmiş dil sayfasından alınır;
   ana sayfanın görünümü değişince bölge sayfaları da kendiliğinden aynı kalır. */
const kes = (s, bas, son, dahil) => { const i = s.indexOf(bas), j = s.indexOf(son, i); if (i < 0 || j < 0) throw new Error("ana sayfada bulunamadı: " + bas); return s.slice(i, j + (dahil ? son.length : 0)); };
const kok = s => s.replace(/(src|href)="assets\//g, '$1="/assets/').replace(/url\(assets\//g, "url(/assets/");
const temaStili = s => kok(kes(s, '<link rel="preconnect" href="https://fonts.googleapis.com">', "</head>"));
function temaParcalari(s, l, b, wa, metin, esc) {
  const waBag = x => x.replace(/<a href="[^"]*"([^>]*class="[^"]*js-wa[^"]*"[^>]*)>/g, (m, k) => `<a href="${wa}" target="_blank" rel="noopener"${k}>`);
  const dil = `<div class="lang-menu" id="langs">${dilleri(b).map(d => `<a href="/${d}/${b.yol}/" hreflang="${d}"${d === l ? ' class="on" aria-current="page"' : ""}>${DIL_AD[d].join(" ")}</a>`).join("")}</div>`;
  let ust = kes(s, '<header id="hdr">', "</header>", true)
    .replace(/<div class="lang-dd cur-dd"[\s\S]*?(?=<div class="lang-dd" id="langDD">)/, "")
    .replace(/<div class="lang-menu" id="langs">[\s\S]*?<\/div>/, () => dil)
    .replace(/(<span id="langFlag">)[^<]*(<\/span><span id="langCode">)[^<]*/, (m, x, y) => x + DIL_AD[l][0] + y + l.toUpperCase());
  if (ust.includes("cur-dd") || !ust.includes(dil)) throw new Error("üst menü işlenemedi");
  const alt = kes(s, '<section class="contact dark"', '<div class="lb"') + kes(s, "<footer>", '<script src="veri.js">');
  return { ust: kok(waBag(ust)), alt: kok(waBag(alt)) };
}

/* Ana sayfanın "Fiyatlar" bölümünün altındaki bağlantılar (dili olmayan sayfada boş) */
export const bolgeLinkleri = l => BOLGELER.filter(b => b[l]).map(b => `<a class="blink" href="/${l}/${b.yol}/">${dol(ORTAK[l].link, { ad: b[l].ad })}</a>`).join("");

/* { yol, adres, html, alt } listesi döner */
export function bolgeSayfalari({ PLACES, HOTELS, CONFIG, KUR, SITE, PAYLASIM, bakimBlok, esc, ogLoc, metin, dilSayfa }) {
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
  const stil = temaStili(dilSayfa("en"));
  for (const b of BOLGELER) {
    for (const [r, liste] of Object.entries(b.oteller)) for (const [ad] of liste)
      if (!HOTELS.some(h => h[0] === ad && h[1] === r)) throw new Error(`otel veri.js'te yok: ${ad} (${r})`);
    const url = l => `${SITE}/${l}/${b.yol}/`;
    const alt = [...dilleri(b).map(l => [l, url(l)]), ["x-default", url(b.en ? "en" : dilleri(b)[0])]];
    for (const l of dilleri(b)) {
      const o = ORTAK[l], m = b[l], adres = url(l), hava = b.hava || "AYT", anaKm = km(hava, b.id), n = CONFIG.KALABALIK.KISI_UST;
      const deg = { a: b.sure?.[0], b: b.sure?.[1], km: anaKm, gzp: km("GZP", b.id), dlm: km("DLM", b.id), n };
      const kisiYaz = s => esc(s).replace("{n}", `<span data-kisi>${n}</span>`);
      const fiyat = (d, k) => { const p = fiyatYaz(fiyatHesap(d, k, C), C, KUR, l); return `<span class="f" data-km="${d}" data-k="${k ? 1 : 0}"><b>${p[0]}</b><small>${p[1]}</small></span>`; };
      const wa = `https://wa.me/${CONFIG.WHATSAPP}?text=${encodeURIComponent(m.waMesaj)}`, hesap = `/${l}/?${b.hava ? `from=${b.hava}&amp;` : ""}to=${b.id}#calc`;
      const baslik = `${m.baslik} | Tunç VIP Transfer`;
      const sss = [...m.sss, ...o.sss].map(([q, a]) => [q, dol(a, deg)]);
      const ld = { "@context": "https://schema.org", "@graph": [
        { "@type": "Service", "@id": adres + "#hizmet", name: m.h1.replace(/<[^>]+>/g, ""), serviceType: "Airport transfer", url: adres, description: m.aciklama,
          provider: { "@type": "LocalBusiness", "@id": SITE + "/#isletme", name: "Tunç VIP Transfer", url: SITE + "/", telephone: "+" + CONFIG.WHATSAPP, image: PAYLASIM.src, address: { "@type": "PostalAddress", addressLocality: "Antalya", addressRegion: "Antalya", addressCountry: "TR" } },
          areaServed: Object.keys(b.oteller).map(r => ({ "@type": "Place", name: yer[r].n[l] || yer[r].n.tr })) },
        { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: o.ana, item: `${SITE}/${l}/` }, { "@type": "ListItem", position: 2, name: m.h1.replace(/<[^>]+>/g, ""), item: adres }] },
        { "@type": "FAQPage", inLanguage: l, mainEntity: sss.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
      ] };
      const P = temaParcalari(dilSayfa(l), l, b, wa, metin, esc);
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
${stil}
<style>
/* bölge sayfasına özel ekler; geri kalan her şey ana sayfanın kendi stilidir */
.hero.bolge{min-height:auto;padding:116px 0 72px}.bolge .hero-grid{margin:0 auto}
.iz{font-size:13px;color:var(--mut);margin-bottom:14px}.iz a{text-decoration:underline}
.btns{display:flex;gap:12px;flex-wrap:wrap;margin-top:26px}.btns .go{width:auto;padding:15px 26px}
.go.ik{background:rgba(255,255,255,.07);border:1px solid var(--line);color:#fff}.go.ik:hover{border-color:var(--bronze)}
.bfiyat{padding:22px 24px}.bfiyat .k{font-size:11px;letter-spacing:1.4px;font-weight:800;color:var(--mut);text-transform:uppercase}
.bfiyat .s{display:flex;justify-content:space-between;align-items:center;gap:16px;padding:15px 0;border-bottom:1px solid var(--line);color:#fff;font-weight:700}
.bfiyat .f b{font-size:29px;color:var(--bronze2);letter-spacing:-.5px}.bfiyat .f small{color:var(--mut)}
.bfiyat dl{display:grid;grid-template-columns:auto 1fr;gap:8px 16px;padding-top:15px;font-size:14px;color:var(--mut)}.bfiyat dd{text-align:right;font-weight:700;color:#fff}
.f{display:block;text-align:right;font-variant-numeric:tabular-nums;line-height:1.3}.f b{display:block;font-weight:800;white-space:nowrap}.f small{font-size:12.5px;color:#667380;white-space:nowrap}
.bt tbody tr{cursor:default}.bt td:nth-child(2),.bt th:nth-child(2){text-align:left}.bt td:nth-child(3){white-space:nowrap}.bt td:nth-child(4),.bt th:nth-child(4){text-align:right}
.bt th:nth-child(3){text-align:right}
.metin p{color:#4c5a6a;font-size:16px;line-height:1.7;max-width:68ch;margin-top:12px}
.ot{display:grid;grid-template-columns:repeat(auto-fit,minmax(195px,1fr));gap:14px;align-items:start}
.ot>div{background:#fff;border:1px solid #e3e8ee;border-radius:18px;padding:18px 18px 8px}
.ot h3{display:flex;justify-content:space-between;align-items:baseline;gap:8px;font-size:17px;padding-bottom:10px;border-bottom:2px solid var(--bronze)}.ot h3 span{white-space:nowrap;font-size:12px;color:#667380;font-weight:700}
.ot li{list-style:none;padding:9px 0;border-bottom:1px solid #edf0f4;font-size:14.5px;font-weight:600;line-height:1.4}.ot li:last-child{border:0}
.dg{display:flex;flex-wrap:wrap;gap:10px;margin-top:28px;align-items:center}.dg b{margin-right:6px}.dg a{padding:10px 16px;border-radius:999px;background:#fff;border:1px solid #d6dde5;font-weight:700;font-size:14px}.dg a:hover{border-color:var(--bronze)}
#langs{display:none;grid-auto-flow:row;grid-template-rows:none}.lang-dd.open #langs{grid-template-columns:1fr!important;min-width:170px}
.pill:focus-visible,.go:focus-visible,.dg a:focus-visible,summary:focus-visible{outline:2px solid var(--bronze);outline-offset:3px}
@media(max-width:980px){.hero.bolge{padding-bottom:52px}.sec{padding:60px 0}}
@media(max-width:560px){.btns .go{width:100%}
.bt thead{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}.bt tr{display:grid;grid-template-columns:1fr auto;padding:13px 16px;border-bottom:1px solid #edf0f4;column-gap:12px}.bt tr:last-child{border:0}.bt td{border:0;padding:0}
.bt td:nth-child(1){grid-area:1/1;font-size:13.5px;color:#667380}.bt td:nth-child(2){grid-area:2/1;font-weight:700}.bt td:nth-child(3){grid-area:3/1;font-size:13.5px;color:#667380;text-align:left}.bt td:nth-child(4){grid-area:1/2/4/3;align-self:center}}
</style>
</head>
<body>
${P.ust}
<section class="hero bolge" id="top"><div class="hero-bg"></div>
<div class="wrap hero-grid"><div class="hero-txt">
<p class="iz"><a href="/${l}/">${o.ana}</a> / ${esc(m.ad)}</p>
<h1>${m.h1.replace(/&/g, "&amp;")}</h1>
<p class="lead">${esc(m.giris)}</p>
<ul class="chips">${["b1", "b2", "b3", "b4"].map(k => `<li>${esc(metin(l, k))}</li>`).join("")}</ul>
<div class="btns"><a class="go" href="${hesap}">${o.hesap}</a><a class="go ik" href="${wa}" target="_blank" rel="noopener">${o.wa}</a></div>
</div>
<div class="card bfiyat"><div class="k">${o.tekYon}</div>
<div class="s"><span>${kisiYaz(o.kisi)}</span>${fiyat(anaKm, false)}</div>
<div class="s"><span>${kisiYaz(o.kisi2)}</span>${fiyat(anaKm, true)}</div>
<dl><dt>${o.mesafe}</dt><dd>${dol(o.yaklasik, { n: anaKm })}</dd>${b.sure ? `<dt>${o.yol}</dt><dd>${dol(o.sure, deg)}</dd>` : ""}</dl></div>
</div></section>
<main>
<section class="sec"><div class="wrap"><div class="ce">${esc(m.ad)}</div><h2 class="sh">${o.fiyatT}</h2>
<div class="tbl bt"><table><thead><tr>${o.th.map(t => `<th scope="col">${t}</th>`).join("")}</tr></thead><tbody>
${b.rota.map(([x, y]) => { const d = km(x, y), ad = i => esc(yer[i].n[l] || yer[i].n.tr); return `<tr><td>${ad(x)}</td><td>${ad(y)}</td><td>${d} ${l === "ru" ? "км" : "km"}</td><td>${fiyat(d, false)}</td></tr>`; }).join("\n")}
</tbody></table></div><p class="tnote">${kisiYaz(o.fiyatN)}</p></div></section>
<section class="sec soft"><div class="wrap metin"><h2 class="sh">${esc(m.metinT)}</h2>${m.metin.map(p => `<p>${esc(dol(p, deg))}</p>`).join("")}</div></section>
<section class="sec"><div class="wrap"><h2 class="sh">${o.otelT}</h2><p class="sp">${o.otelP}</p>
<div class="ot">${Object.entries(b.oteller).map(([r, h]) => `<div><h3>${esc(yer[r].n[l] || yer[r].n.tr)} <span>${hava} · ${km(hava, r)} ${l === "ru" ? "км" : "km"}</span></h3><ul>${h.map(([ad, g]) => `<li>${esc(g || ad)}</li>`).join("")}</ul></div>`).join("")}</div></div></section>
<section class="sec soft"><div class="wrap"><h2 class="sh">${o.nasilT}</h2><div class="steps">${o.nasil.map(([t, p]) => `<div class="step"><h3>${esc(t)}</h3><p>${esc(p)}</p></div>`).join("")}</div></div></section>
<section class="sec" id="faq"><div class="wrap faqw"><div class="ce">FAQ</div><h2 class="sh">${o.sssT}</h2>
<div class="faq">${sss.map(([q, a], i) => `<details${i ? "" : " open"}><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("")}</div>
<nav class="dg" aria-label="${o.diger}"><b>${o.diger}</b>${BOLGELER.filter(x => x !== b && x[l]).map(x => `<a href="/${l}/${x.yol}/">${dol(o.link, { ad: x[l].ad })}</a>`).join("")}</nav></div></section>
</main>
${P.alt}
<script>
${fiyatHesap}
${fiyatYaz}
(${canli})(${JSON.stringify(C)},${JSON.stringify({ EUR: KUR.EUR, USD: KUR.USD })},"${l}");
(${menu})();
</script>
</body>
</html>
`;
      cikti.push({ yol: `${l}/${b.yol}/index.html`, adres, alt, html });
    }
  }
  return cikti;
}
