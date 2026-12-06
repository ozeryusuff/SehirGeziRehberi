# Malatya Şehir Gezi Rehberi

Malatya’da gezilebilecek 10 mekânı bir araya getiren bu rehberde ziyaret saatlerini, yaklaşık giriş ücretlerini ve gezi için önerilen süreleri görebilirsiniz. Arayüz Türkçe ve İngilizce kullanılabilir.

## Hazırlayan

| Adı ve soyadı | Okul numarası |
| --- | --- |
| Yusuf İsmail Özer | 2022555054 |

## Çalıştırma

Proje klasöründeki `index.html` dosyasını bir tarayıcıda açın. Proje HTML, CSS ve JavaScript ile hazırlanmıştır. Paket kurulumu veya derleme gerektirmez.

## Rehber nasıl kullanılır?

1. **Mekân listesi** (`index.html`) — Tüm durakları görebilir, kategori seçerek listeyi daraltabilirsiniz. Bir karta tıklayınca o mekânın detay sayfası açılır.
2. **Mekân detayı** (`detay.html`) — Fotoğrafın altında mekânın tanıtımı, ziyaret ipucu ve ziyaret bilgileri bulunur. Buradan öneri formuna veya mekânın tablodaki satırına geçebilirsiniz.
3. **Öneri formu** (`oneri.html`) — Detay sayfasından gelirseniz mekân adı, ilçe ve kategori hazır gelir. Form gönderilirken alanlar kontrol edilir. Geçerli öneri aynı tarayıcıda saklanır ve form sayfasında görünür.
4. **Karşılaştırma tablosu** (`tablo.html`) — Mekânların ücretlerini, saatlerini ve ziyaret sürelerini yan yana görebilirsiniz. Ad veya ilçeyle arama yapabilir, sıralama düğmesi olan sütunların başlıklarına tıklayabilirsiniz.

## Kodları okurken

- `js/veri.js` mekân bilgilerini, ilçe listesini ve iki dildeki metinleri içerir. Örneğin bir mekânın giriş ücretini buradaki kaydından değiştirdiğinizde hem detay sayfası hem de tablo yeni değeri kullanır.
- `js/app.js` sayfaların davranışını yönetir. Örneğin bir karta tıkladığınızda bağlantıdaki `detay.html?id=aslantepe` adresi açılır. Kod, `aslantepe` kimliğiyle doğru kaydı bulur ve bilgileri sayfaya yerleştirir.
- `css/style.css` dört sayfanın renklerini, yazı tiplerini, kart düzenini ve telefon ekranındaki görünümünü belirler.
- `images/` giriş görselini ve mekân fotoğraflarını içerir.
