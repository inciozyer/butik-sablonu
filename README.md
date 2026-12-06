# ✦ Butik Şablonu

Küçük işletmeler ve butikler için zarif, fotoğraf odaklı bir e-ticaret şablonu.
Saf **HTML + CSS + JavaScript** ile yazıldı; kurulum, npm ya da derleme gerekmez.
Yeni bir butik açmak için çoğu zaman sadece `js/config.js` dosyasını düzenlemen yeter.

![Ana sayfa](ekran-goruntuleri/01-ana-sayfa.png)

<p align="center">
  <img src="ekran-goruntuleri/m1-mobil-ana-sayfa.png" width="230" alt="Mobil ana sayfa">
  &nbsp;
  <img src="ekran-goruntuleri/m2-mobil-urun.png" width="230" alt="Mobil ürün sayfası">
  &nbsp;
  <img src="ekran-goruntuleri/m3-mobil-sepet.png" width="230" alt="Mobil sepet">
</p>

---

## ✨ Öne çıkanlar

- **Zarif tasarım:** Cormorant Garamond + Jost yazı tipleri, fildişi ve kum tonları, ince çizgi ikonlar, ortada logo
- **Editoryal ana sayfa:** büyük kapak alanı, kategori kartları, Yeni Gelenler, Hikayemiz, Çok Sevilenler, bülten aboneliği
- **Fotoğraf odaklı:** dikey (4:5) ürün görselleri; fotoğraf yoksa ürünün baş harfiyle zarif bir yer tutucu
- **Küçük işletme dostu:** WhatsApp düğmesi, "Bu ürünü WhatsApp'tan sor", beden rehberi, "Yeni" etiketi
- **Tam alışveriş akışı:** ürün → sepet → kupon → adres → kargo → ödeme → sipariş takibi
- **Mobil öncelikli:** alt menü, ekranın altına sabit "Sepete Ekle" ve "Sepeti Onayla" çubukları
- **Açık / koyu tema:** cihaz ayarını izler, tek tıkla değiştirilebilir
- **Yönetim paneli:** ürün ekle/düzenle/sil, sipariş durumu ve kargo takip numarası, mesajlar ve bülten aboneleri

## 📸 Ekran görüntüleri

| Hikayemiz bölümü | Koyu tema |
|---|---|
| ![Hikayemiz](ekran-goruntuleri/03-hikayemiz.png) | ![Koyu tema](ekran-goruntuleri/02-koyu-tema.png) |

| Koleksiyon ve filtreler | Ürün detayı |
|---|---|
| ![Koleksiyon](ekran-goruntuleri/04-koleksiyon.png) | ![Ürün detayı](ekran-goruntuleri/05-urun-detay.png) |

| Sepet ve kupon | Ödeme |
|---|---|
| ![Sepet](ekran-goruntuleri/06-sepet.png) | ![Ödeme](ekran-goruntuleri/07-odeme.png) |

| Sipariş onayı | Hesabım / Siparişlerim |
|---|---|
| ![Sipariş onayı](ekran-goruntuleri/08-siparis-onay.png) | ![Hesabım](ekran-goruntuleri/09-hesabim.png) |

| Yönetim paneli |
|---|
| ![Yönetim paneli](ekran-goruntuleri/10-yonetim-paneli.png) |

## 🚀 Çalıştırma (VS Code)

1. Klasörü VS Code ile aç (`Dosya > Klasör Aç`).
2. Eklentiler sekmesinde (Ctrl+Shift+X) **Live Server** ara ve kur.
3. `index.html` dosyasına sağ tıkla → **Open with Live Server**.

> İstersen `index.html` dosyasına çift tıklayarak da açabilirsin; Live Server ise kaydettikçe sayfayı otomatik yeniler.
> Yazı tipleri internetten yüklenir; internet yoksa site benzer sistem yazı tipleriyle açılır.

### Deneme bilgileri

| | |
|---|---|
| Demo yönetici | `admin@butik.com` / `admin123` (`js/config.js` içinden değiştir) |
| Başarılı test kartı | `4242 4242 4242 4242` · herhangi bir ileri tarih · herhangi 3 haneli CVV |
| Reddedilen test kartı | `4000 0000 0000 0002` |
| Örnek kuponlar | `HOSGELDIN10` · `BUTIK250` · `KARGOBEDAVA` |

## 🧩 Hazır özellikler

| Alan | Özellikler |
|---|---|
| Vitrin | Editoryal ana sayfa, kategori kartları, Yeni Gelenler, Hikayemiz, Çok Sevilenler, bülten |
| Ürünler | Arama, kategori/fiyat/stok/indirim/yeni filtreleri, sıralama, ürün detayı, beden seçimi, beden rehberi, benzer ürünler |
| Sepet | Adet değiştirme, stok kontrolü, kupon kodu, ücretsiz kargo çubuğu, KDV bilgisi |
| Ödeme | Adres seçme/ekleme, kargo seçimi, kart / havale / kapıda ödeme, taksit, kart doğrulama, sipariş notu, sözleşme onayı |
| Üyelik | Kayıt, giriş, çıkış, profil düzenleme, şifre değiştirme, adres defteri, favoriler |
| Sipariş | Onay sayfası, sipariş geçmişi, durum takibi, kargo takip no, iptal, iade talebi |
| Yönetim | Satış özeti, ürün ekle/düzenle/sil ("Yeni" etiketi dahil), sipariş durumu, mesajlar ve bülten aboneleri |
| İletişim | WhatsApp düğmesi, ürün bazlı WhatsApp sorusu, iletişim formu |
| Diğer | Hikayemiz / SSS / Beden Rehberi / Kargo / İade / KVKK / Mesafeli Satış Sözleşmesi sayfaları |

## 🎨 Kendi butiğine uyarlama

| Ne değişecek? | Dosya |
|---|---|
| Butik adı, alt yazı, ana sayfa metinleri, renkler, kargo, kuponlar, iletişim, WhatsApp, IBAN | `js/config.js` |
| Kategoriler, ürünler, bilgi sayfaları (Hikayemiz, beden rehberi...) | `js/data.js` |
| Fotoğraflar, logo | `img/` klasörü |
| Tasarım | `css/style.css` |

- **Ürün fotoğrafı:** görseli `img/` klasörüne koy, ürünün `image` alanına `"img/dosya.jpg"` yaz (dikey 4:5 oran önerilir).
- **Kapak ve hikaye fotoğrafı:** `config.js` → `home.heroImage` ve `home.storyImage`.
- **Renkler:** `config.js` → `theme` bölümünde dört hazır palet önerisi var (kömür + bakır, zeytin + kum, bordo + pudra, lacivert + altın).
- `config.js` içindeki `id` değerini her butikte farklı yap; tarayıcıdaki veriler bu isimle ayrılır.

## 📁 Dosya yapısı

```
├── index.html, urunler.html, urun.html, sepet.html, odeme.html,
│   siparis.html, giris.html, profil.html, admin.html, iletisim.html, sayfa.html
├── css/style.css
├── img/                  ← ürün fotoğrafları ve logo
├── ekran-goruntuleri/    ← bu README'deki görseller
└── js/
    ├── config.js         ← butik ayarları ve ana sayfa metinleri
    ├── data.js           ← kategoriler, ürünler, sayfa metinleri
    ├── api.js            ← tüm veri işlemleri (sepet, üyelik, sipariş...)
    ├── payment.js        ← ödeme (şu an simülasyon)
    ├── ui.js             ← ortak üst/alt menü, ürün kartı, tema, WhatsApp, bildirimler
    └── pages/            ← her sayfanın kendi kodu
```

## 🌐 GitHub Pages ile ücretsiz yayınlama (demo olarak)

Site tamamen statik olduğu için GitHub Pages'te doğrudan çalışır:
depo → **Settings → Pages** → *Source*: `Deploy from a branch`, *Branch*: `main` / `(root)` → **Save**.
Birkaç dakika sonra site `https://KULLANICI-ADIN.github.io/DEPO-ADI/` adresinde açılır.

> Not: Giriş sayfasında demo yönetici bilgileri görünür. Bu demo içindir; gerçek kullanımdan önce kaldır.

## ⚠️ Gerçek satışa geçmeden önce

Bu şablon **sunucusuz bir demodur**: veriler ziyaretçinin kendi tarayıcısında (localStorage) tutulur, ödeme simüle edilir, gerçek para çekilmez.
Gerçek satış için şunlar gerekir:

1. **Sunucu + veritabanı** — `js/api.js` içindeki fonksiyonların içini `fetch("/api/...")` çağrılarıyla değiştir.
   Sayfalar sadece `API.xxx()` çağırdığı için başka bir şeye dokunmana gerek kalmaz.
2. **Gerçek ödeme** — iyzico, PayTR veya banka sanal POS'u. Ödeme isteği gizli anahtarla sunucudan yapılmalı, 3D Secure kullanılmalı.
   Ayrıntılar `js/payment.js` başındaki açıklamada.
3. **Güvenli üyelik** — şifreler ve yönetici girişi sunucuda doğrulanmalı.
4. **Fiyat ve stok kontrolü sunucuda** yapılmalı (tarayıcıdaki veri değiştirilebilir).
5. **Yasal gereklilikler** — vergi kaydı, ETBİS kaydı, KVKK aydınlatma metni, mesafeli satış sözleşmesi, iade koşulları (`js/data.js` → `PAGES`).
6. **HTTPS** ve alan adı.
