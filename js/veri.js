// Her kayıt bir mekânı anlatır. Liste, detay ve tablo aynı kaydı id değeriyle tanır.
// tr ve en alanları aynı metnin Türkçe ve İngilizce karşılıklarıdır.
// Ücretler yaklaşık TL değerleridir. Sıfır, girişin ücretsiz olduğunu belirtir.
const MEKANLAR = [
  {
    id: "aslantepe",
    gorsel: "images/aslantepe.jpg",
    kategori: "tarih",
    ilce: "Battalgazi",
    ucret: 150,
    ad: { tr: "Arslantepe Höyüğü", en: "Arslantepe Mound" },
    ozet: {
      tr: "6.000 yıllık geçmişiyle UNESCO Dünya Mirası listesindeki kadim höyük.",
      en: "An ancient mound with 6,000 years of history, on the UNESCO World Heritage List."
    },
    aciklama: {
      tr: "Malatya merkezine yaklaşık 7 km uzaklıktaki Arslantepe, 2021 yılında UNESCO Dünya Mirası Listesi'ne girdi. Kazılarda bilinen en eski kılıçlar, kerpiçten bir saray kompleksi ve ilk devlet örgütlenmesinin izleri bulundu. Höyük, adını girişte karşılayan Geç Hitit dönemine ait aslan heykellerinden alır.",
      en: "About 7 km from the city centre, Arslantepe joined the UNESCO World Heritage List in 2021. Excavations uncovered the oldest known swords, a mud-brick palace complex and traces of one of the earliest state organisations. The mound takes its name from the Late Hittite lion statues that greet visitors at the gate."
    },
    ipucu: {
      tr: "Gün batımına doğru gidin; kerpiç duvarlar altın rengine bürünür.",
      en: "Go towards sunset, when the mud-brick walls turn golden."
    },
    saat: { tr: "Her gün 08:30 – 17:30", en: "Daily 08:30 – 17:30" },
    sure: { tr: "1–2 saat", en: "1–2 hours" }
  },
  {
    id: "ulu-cami",
    gorsel: "images/ulu-cami.jpg",
    kategori: "inanc",
    ilce: "Battalgazi",
    ucret: 0,
    ad: { tr: "Battalgazi Ulu Camii", en: "Great Mosque of Malatya" },
    ozet: {
      tr: "Firuze çinileri ve tuğla işçiliğiyle Anadolu Selçuklu mimarisinin incisi.",
      en: "A jewel of Anatolian Seljuk architecture with turquoise tiles and brickwork."
    },
    aciklama: {
      tr: "Eski Malatya'nın, yani bugünkü Battalgazi'nin kalbinde yer alan cami, Sultan I. Alaeddin Keykubad döneminde 1224 yılında genişletilerek bugünkü halini aldı. Firuze çinilerle kaplı kubbesi ve zengin tuğla süslemeleri, onu döneminin en özgün yapılarından biri yapar.",
      en: "Standing in the heart of Old Malatya, today's Battalgazi, the mosque took its current form when it was enlarged in 1224 under Sultan Alaeddin Keykubad I. Its turquoise-tiled dome and rich brick ornamentation make it one of the most original buildings of its era."
    },
    ipucu: {
      tr: "Silahtar Mustafa Paşa Hanı ile yürüme mesafesinde; ikisini aynı gün gezin.",
      en: "It is within walking distance of the Silahtar Mustafa Pasha Caravanserai; visit both on the same day."
    },
    saat: { tr: "Namaz vakitleri dışında", en: "Outside prayer times" },
    sure: { tr: "45 dakika", en: "45 minutes" }
  },
  {
    id: "silahtar-hani",
    gorsel: "images/silahtar-hani.jpg",
    kategori: "tarih",
    ilce: "Battalgazi",
    ucret: 0,
    ad: { tr: "Silahtar Mustafa Paşa Hanı", en: "Silahtar Mustafa Pasha Caravanserai" },
    ozet: {
      tr: "İpek Yolu üzerindeki iki katlı, taş avlulu Osmanlı kervansarayı.",
      en: "A two-storey Ottoman caravanserai with a stone courtyard on the Silk Road."
    },
    aciklama: {
      tr: "Bu kervansaray, Sultan IV. Murad'ın silahtarı Mustafa Paşa tarafından 1637 yılında yaptırıldı. İpek Yolu kervanlarının konakladığı yapı, restorasyonun ardından geniş avlusu ve taş revaklarıyla yeniden ziyarete açıldı.",
      en: "The caravanserai was commissioned in 1637 by Mustafa Pasha, sword-bearer of Sultan Murad IV. Once a stop for Silk Road caravans, it reopened after restoration with its wide courtyard and stone arcades."
    },
    ipucu: {
      tr: "Avlunun ortasından revaklara doğru çekilen fotoğraflar çok etkileyici olur.",
      en: "Shots taken from the centre of the courtyard towards the arcades look stunning."
    },
    saat: { tr: "Her gün 09:00 – 18:00", en: "Daily 09:00 – 18:00" },
    sure: { tr: "30–45 dakika", en: "30–45 minutes" }
  },
  {
    id: "muze",
    gorsel: "images/muze.jpg",
    kategori: "kultur",
    ilce: "Merkez",
    ucret: 100,
    ad: { tr: "Malatya Arkeoloji Müzesi", en: "Malatya Archaeological Museum" },
    ozet: {
      tr: "Kalkolitik çağdan Osmanlı'ya uzanan, Arslantepe buluntularıyla zengin koleksiyon.",
      en: "A collection from the Chalcolithic age to the Ottomans, rich in Arslantepe finds."
    },
    aciklama: {
      tr: "Müzede Kalkolitik çağdan Osmanlı dönemine kadar uzanan eserler sergilenir. Arslantepe kazılarından çıkan mühür baskıları, seramikler ve Geç Hitit kabartmaları koleksiyonun en dikkat çekici parçalarıdır.",
      en: "The museum displays artefacts from the Chalcolithic age to the Ottoman period. Seal impressions, ceramics and Late Hittite reliefs from the Arslantepe excavations are the highlights of the collection."
    },
    ipucu: {
      tr: "Arslantepe'den önce müzeyi gezerseniz höyükte gördükleriniz daha anlamlı olur.",
      en: "Visit the museum before Arslantepe and the mound will make much more sense."
    },
    saat: { tr: "Her gün 08:30 – 17:30", en: "Daily 08:30 – 17:30" },
    sure: { tr: "1–1,5 saat", en: "1–1.5 hours" }
  },
  {
    id: "tohma-kanyonu",
    gorsel: "images/tohma-kanyonu.jpg",
    kategori: "doga",
    ilce: "Darende",
    ucret: 0,
    ad: { tr: "Tohma Kanyonu", en: "Tohma Canyon" },
    ozet: {
      tr: "Tohma Çayı'nın oyduğu sarp kayalıklar arasında yürüyüş ve rafting.",
      en: "Hiking and rafting between the steep cliffs carved by the Tohma River."
    },
    aciklama: {
      tr: "Darende'de Tohma Çayı'nın binlerce yılda oyduğu kanyon, yüksek kaya duvarlarıyla etkileyici bir manzara sunar. Kanyon boyunca yürüyüş parkurları ve ahşap köprüler bulunur; yaz aylarında rafting yapmak da mümkündür.",
      en: "Carved over thousands of years by the Tohma River in Darende, the canyon offers a striking landscape of towering rock walls. Walking trails and wooden bridges follow the canyon, and rafting is possible in summer."
    },
    ipucu: {
      tr: "Kaymayan, rahat ayakkabılar giyin ve yanınıza su alın.",
      en: "Wear comfortable, non-slip shoes and bring water."
    },
    saat: { tr: "Gün boyu açık", en: "Open all day" },
    sure: { tr: "2–3 saat", en: "2–3 hours" }
  },
  {
    id: "gunpinar",
    gorsel: "images/gunpinar.jpg",
    kategori: "doga",
    ilce: "Darende",
    ucret: 0,
    ad: { tr: "Günpınar Şelalesi", en: "Günpınar Waterfall" },
    ozet: {
      tr: "Ağaçlar arasından dökülen serin sular, çay bahçeleri ve piknik alanları.",
      en: "Cool water tumbling through the trees, tea gardens and picnic areas."
    },
    aciklama: {
      tr: "Darende'deki Günpınar Tabiat Parkı içinde yer alan şelale, özellikle yaz aylarında serinlemek isteyenlerin uğrak noktasıdır. Çevresindeki çay bahçeleri ve piknik alanlarıyla aileler için ideal bir gün kaçamağıdır.",
      en: "Set inside the Günpınar Nature Park in Darende, the waterfall is a favourite escape on hot summer days. Its tea gardens and picnic areas make it an ideal day trip for families."
    },
    ipucu: {
      tr: "Somuncu Baba Külliyesi ve Tohma Kanyonu ile birlikte tek günde gezilebilir.",
      en: "It can be combined with the Somuncu Baba Complex and Tohma Canyon in a single day."
    },
    saat: { tr: "Gün boyu açık", en: "Open all day" },
    sure: { tr: "1 saat", en: "1 hour" }
  },
  {
    id: "somuncu-baba",
    gorsel: "images/somuncu-baba.jpg",
    kategori: "inanc",
    ilce: "Darende",
    ucret: 0,
    ad: { tr: "Somuncu Baba Külliyesi", en: "Somuncu Baba Complex" },
    ozet: {
      tr: "Türbe, cami ve müzesiyle Tohma kıyısında huzurlu bir külliye.",
      en: "A peaceful complex of tomb, mosque and museum on the banks of the Tohma."
    },
    aciklama: {
      tr: "Şeyh Hamîdüddîn-i Aksarâyî, halka somun ekmeği dağıttığı için Somuncu Baba olarak anılır. Türbesi, camisi, müzesi ve kanyona açılan yürüyüş yoluyla külliye, Darende'nin en çok ziyaret edilen noktasıdır.",
      en: "Sheikh Hamidüddin-i Aksarayi is known as Somuncu Baba because he handed out loaves of bread (somun) to the people. With its tomb, mosque, museum and a path leading into the canyon, the complex is the most visited spot in Darende."
    },
    ipucu: {
      tr: "Ziyaret sırasında kıyafetinize dikkat edin; kadınlar için örtü girişte bulunur.",
      en: "Dress modestly; headscarves for women are available at the entrance."
    },
    saat: { tr: "Her gün, gün boyu", en: "Daily, all day" },
    sure: { tr: "1 saat", en: "1 hour" }
  },
  {
    id: "karakaya",
    gorsel: "images/karakaya.jpg",
    kategori: "doga",
    ilce: "Battalgazi",
    ucret: 0,
    ad: { tr: "Karakaya Barajı", en: "Karakaya Dam" },
    ozet: {
      tr: "Fırat üzerindeki dev baraj gölü; tekne turları ve gün batımı.",
      en: "A vast reservoir on the Euphrates; boat trips and sunsets."
    },
    aciklama: {
      tr: "1987'de tamamlanan Karakaya Barajı, Fırat Nehri üzerindeki en büyük barajlardan biridir. Göl kıyısındaki tesislerde balık yiyebilir, tekne turlarıyla eski Fırat vadisini sudan keşfedebilirsiniz.",
      en: "Completed in 1987, Karakaya Dam is one of the largest dams on the Euphrates. You can eat fish at the lakeside restaurants and explore the old Euphrates valley on a boat tour."
    },
    ipucu: {
      tr: "Tekne turları genellikle ilkbahar ve yaz aylarında düzenlenir.",
      en: "Boat tours usually run in spring and summer."
    },
    saat: { tr: "Gün boyu açık", en: "Open all day" },
    sure: { tr: "2–3 saat", en: "2–3 hours" }
  },
  {
    id: "tabiat-parki",
    gorsel: "images/tabiat-parki.jpg",
    kategori: "doga",
    ilce: "Yeşilyurt",
    ucret: 0,
    ad: { tr: "Turgut Özal Tabiat Parkı", en: "Turgut Özal Nature Park" },
    ozet: {
      tr: "Şehrin içinde göl, yürüyüş parkurları ve geniş yeşil alanlar.",
      en: "A lake, walking trails and wide green spaces inside the city."
    },
    aciklama: {
      tr: "Yeşilyurt'ta yer alan park, göleti, mesire alanları ve yürüyüş yollarıyla Malatyalıların en sevdiği nefes alma noktalarından biridir. Şehir gezisinin yorgunluğunu atmak için idealdir.",
      en: "Located in Yeşilyurt, the park is one of the locals' favourite places to unwind, with its pond, picnic areas and walking paths. It is perfect for resting after a day of sightseeing."
    },
    ipucu: {
      tr: "Akşamüstü gidin; göl kenarında yürüyüş için en güzel saatler bunlardır.",
      en: "Go in the late afternoon, the best time for a walk by the lake."
    },
    saat: { tr: "Her gün 07:00 – 23:00", en: "Daily 07:00 – 23:00" },
    sure: { tr: "1–2 saat", en: "1–2 hours" }
  },
  {
    id: "kayisi-pazari",
    gorsel: "images/kayisi-pazari.jpg",
    kategori: "kultur",
    ilce: "Merkez",
    ucret: 0,
    ad: { tr: "Malatya Çarşısı ve Kayısı Pazarı", en: "Malatya Bazaar & Apricot Market" },
    ozet: {
      tr: "Kayısının başkentinde gün kurusundan pestile yüzlerce lezzet.",
      en: "Hundreds of flavours in the apricot capital, from sun-dried apricots to fruit leather."
    },
    aciklama: {
      tr: "Türkiye'nin kuru kayısı üretiminin büyük bölümü Malatya'dan gelir. Şehir merkezindeki çarşıda gün kurusu kayısı, kayısı lokumu ve pestil gibi ürünleri tadabilir, yerel esnafla sohbet edebilirsiniz.",
      en: "Most of Turkey's dried apricots come from Malatya. In the city-centre bazaar you can taste sun-dried apricots, apricot delight and fruit leather, and chat with local merchants."
    },
    ipucu: {
      tr: "Satın almadan önce tadına bakmak serbesttir; esnaf bunu memnuniyetle karşılar.",
      en: "Tasting before buying is welcome; the merchants are happy to offer samples."
    },
    saat: { tr: "Her gün 08:00 – 20:00", en: "Daily 08:00 – 20:00" },
    sure: { tr: "1–2 saat", en: "1–2 hours" }
  }
];

// Öneri formundaki ilçe seçenekleri bu listeden doldurulur.
const ILCELER = ["Akçadağ", "Arapgir", "Arguvan", "Battalgazi", "Darende", "Doğanşehir", "Doğanyol", "Hekimhan", "Kale", "Kuluncak", "Pütürge", "Yazıhan", "Yeşilyurt", "Merkez"];

// Sayfalarda kullanılan başlıklar, düğme yazıları ve hata mesajları dile göre burada tutulur.
const METIN = {
  tr: {
    navListe: "Gezilecek Yerler", navForm: "Mekan Öner", navTablo: "Ücretler & Saatler",
    menu: "Menüyü aç/kapat", footerNot: "Görseller Wikimedia Commons üzerinden, lisans sahiplerine teşekkürlerle kullanılmıştır.",
    footerHak: "Şehir Gezi Rehberi - Malatya",

    title_liste: "Malatya - Şehir Gezi Rehberi",
    heroEyebrow: "Fırat'ın kıyısında kadim bir şehir",
    heroAlt: "Kayısının, höyüklerin ve kanyonların şehri",
    heroBtn: "Keşfetmeye başla",
    stat1: "yıllık geçmiş", stat2: "UNESCO mirası", stat3: "seçilmiş durak",
    heroKart: "Dünyanın kayısı başkenti",
    listeEtiket: "Gezilecek yerler",
    listeBaslik: "Malatya'da görülmesi gereken duraklar",
    listeAciklama: "Höyüklerden kanyonlara, Selçuklu camilerinden kayısı çarşısına kadar şehrin en güzel köşeleri. Bir mekana tıklayarak tüm detaylarını inceleyin.",
    filtre: "Kategoriye göre filtrele",
    filtreTumu: "Tümü", kat_tarih: "Tarih", kat_doga: "Doğa", kat_inanc: "İnanç", kat_kultur: "Kültür",
    kesfet: "Detayları gör", sonucYok: "Bu kategoride mekan bulunamadı.",

    title_detay: "Mekan Detayı - Malatya",
    geri: "Tüm mekanlar", bilgi: "Ziyaret bilgileri",
    ilce: "İlçe", kategori: "Kategori", ucret: "Giriş ücreti", saat: "Ziyaret saatleri", sure: "Önerilen süre",
    ipucu: "Gezgin ipucu",
    haritaBtn: "Haritada aç", oneriBtn: "Bu mekan için öneri yaz", tabloBtn: "Ücretleri karşılaştır",
    sonraki: "Sıradaki durak",
    bulunamadi: "Aradığınız mekan bulunamadı.",

    title_form: "Mekan Öner - Malatya",
    formEtiket: "Mekan önerme formu",
    formBaslik: "Bildiğiniz bir güzelliği paylaşın",
    formAciklama: "Rehberde olmasını istediğiniz bir mekanı ya da mevcut bir mekan hakkındaki önerinizi bize iletin. Yıldızlı (*) alanlar zorunludur.",
    f_ad: "Ad Soyad *", f_eposta: "E-posta *", f_mekan: "Mekan adı *", f_ilce: "İlçe *", f_ilceSec: "İlçe seçin",
    f_kategori: "Kategori *", f_tarih: "Ziyaret tarihi", f_puan: "Puanınız", f_mesaj: "Öneriniz *",
    f_mesajPh: "Mekanı neden önerdiğinizi birkaç cümleyle anlatın...",
    f_onay: "Bilgilerimin bu öneri kapsamında saklanmasını kabul ediyorum. *",
    f_gonder: "Öneriyi gönder",
    f_basari: "Teşekkürler! Öneriniz kaydedildi.",
    hata_ad: "Lütfen en az 3 harften oluşan adınızı yazın.",
    hata_eposta: "Lütfen geçerli bir e-posta adresi girin.",
    hata_mekan: "Lütfen mekan adını yazın.",
    hata_ilce: "Lütfen bir ilçe seçin.",
    hata_kategori: "Lütfen bir kategori seçin.",
    hata_tarih: "Ziyaret tarihi gelecekte olamaz.",
    hata_mesaj: "Öneriniz 20 ile 500 karakter arasında olmalı.",
    hata_onay: "Devam etmek için onay vermelisiniz.",
    hataOzet: "Lütfen işaretli alanları düzeltin.",
    oneriListe: "Gönderilen öneriler", oneriYok: "Henüz bir öneri gönderilmedi. İlk öneren siz olun.",
    ilgiliMekan: "{ad} hakkında öneri yazıyorsunuz.",
    karakter: "karakter",

    title_tablo: "Ücretler ve Saatler - Malatya",
    tabloEtiket: "Giriş ücretleri ve saatleri",
    tabloBaslik: "Tüm mekanlar tek bakışta",
    tabloAciklama: "Ücretleri, ziyaret saatlerini ve önerilen süreleri karşılaştırın. Sütun başlıklarına tıklayarak sıralayabilirsiniz.",
    ara: "Mekan veya ilçe ara...", araEtiket: "Tabloda ara",
    th_mekan: "Mekan", th_kategori: "Kategori", th_ilce: "İlçe", th_ucret: "Ücret", th_saat: "Ziyaret saatleri", th_sure: "Süre",
    ozetToplam: "Toplam mekan", ozetUcretsiz: "Ücretsiz mekan", ozetOrtalama: "Ücretli mekan ortalaması",
    tabloNot: "Ücret ve saatler yaklaşıktır; ziyaretten önce güncel bilgiyi resmi kaynaklardan kontrol edin.",
    ucretsiz: "Ücretsiz"
  },
  en: {
    navListe: "Places to Visit", navForm: "Suggest a Place", navTablo: "Fees & Hours",
    menu: "Toggle menu", footerNot: "Images from Wikimedia Commons, with thanks to their authors.",
    footerHak: "City Travel Guide - Malatya",

    title_liste: "Malatya - City Travel Guide",
    heroEyebrow: "An ancient city on the Euphrates",
    heroAlt: "City of apricots, ancient mounds and canyons",
    heroBtn: "Start exploring",
    stat1: "years of history", stat2: "UNESCO heritage", stat3: "selected stops",
    heroKart: "The apricot capital of the world",
    listeEtiket: "Places to visit",
    listeBaslik: "Must-see stops in Malatya",
    listeAciklama: "From ancient mounds to canyons, Seljuk mosques to the apricot bazaar: the finest corners of the city. Click a place to see all its details.",
    filtre: "Filter by category",
    filtreTumu: "All", kat_tarih: "History", kat_doga: "Nature", kat_inanc: "Faith", kat_kultur: "Culture",
    kesfet: "View details", sonucYok: "No places found in this category.",

    title_detay: "Place Details - Malatya",
    geri: "All places", bilgi: "Visitor information",
    ilce: "District", kategori: "Category", ucret: "Entry fee", saat: "Opening hours", sure: "Suggested time",
    ipucu: "Traveller's tip",
    haritaBtn: "Open in maps", oneriBtn: "Write a suggestion", tabloBtn: "Compare fees",
    sonraki: "Next stop",
    bulunamadi: "The place you are looking for could not be found.",

    title_form: "Suggest a Place - Malatya",
    formEtiket: "Place suggestion form",
    formBaslik: "Share a hidden gem you know",
    formAciklama: "Tell us about a place you would like to see in the guide, or send a suggestion about an existing one. Fields marked with (*) are required.",
    f_ad: "Full name *", f_eposta: "Email *", f_mekan: "Place name *", f_ilce: "District *", f_ilceSec: "Choose a district",
    f_kategori: "Category *", f_tarih: "Visit date", f_puan: "Your rating", f_mesaj: "Your suggestion *",
    f_mesajPh: "Tell us in a few sentences why you recommend this place...",
    f_onay: "I agree that my details are stored for this suggestion. *",
    f_gonder: "Send suggestion",
    f_basari: "Thank you! Your suggestion has been saved.",
    hata_ad: "Please enter your name (at least 3 letters).",
    hata_eposta: "Please enter a valid email address.",
    hata_mekan: "Please enter the place name.",
    hata_ilce: "Please choose a district.",
    hata_kategori: "Please choose a category.",
    hata_tarih: "The visit date cannot be in the future.",
    hata_mesaj: "Your suggestion must be between 20 and 500 characters.",
    hata_onay: "You must give consent to continue.",
    hataOzet: "Please fix the highlighted fields.",
    oneriListe: "Submitted suggestions", oneriYok: "No suggestions yet. Be the first to share one.",
    ilgiliMekan: "You are writing a suggestion about {ad}.",
    karakter: "characters",

    title_tablo: "Fees & Hours - Malatya",
    tabloEtiket: "Entry fees and opening hours",
    tabloBaslik: "Every place at a glance",
    tabloAciklama: "Compare fees, opening hours and suggested visit times. Click a column header to sort.",
    ara: "Search place or district...", araEtiket: "Search the table",
    th_mekan: "Place", th_kategori: "Category", th_ilce: "District", th_ucret: "Fee", th_saat: "Opening hours", th_sure: "Time",
    ozetToplam: "Total places", ozetUcretsiz: "Free places", ozetOrtalama: "Average paid fee",
    tabloNot: "Fees and hours are approximate; please check official sources before your visit.",
    ucretsiz: "Free"
  }
};
