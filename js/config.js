/* =====================================================================
   BUTİK AYARLARI
   ---------------------------------------------------------------------
   Yeni bir butik açarken çoğu zaman SADECE bu dosyayı düzenlemen yeter.
   İsim, renkler, kargo ücreti, kuponlar, iletişim bilgileri burada.
   ===================================================================== */

const STORE_CONFIG = {
  // --- Kimlik ---------------------------------------------------------
  id: "butik",                  // tarayıcıdaki verilerin ön eki (her butikte farklı yap)
  name: "Butik Adı",
  tagline: "Est. 2026 · İstanbul",           // logonun altındaki küçük yazı (boş bırakılabilir)
  slogan: "Özenle seçilmiş parçalar, zamansız bir stil.",
  logoEmoji: "",                // butik sitesinde logo yazı olarak gösterilir
  logoUrl: "",                  // örn: "img/logo.png" — dolu olursa yazı yerine görsel kullanılır

  // --- Ana sayfa metinleri ------------------------------------------
  home: {
    heroEyebrow: "Yeni Sezon",
    heroTitle: "Sade, zarif ve sana ait.",
    heroText: "Küçük atölyelerden özenle seçilmiş, uzun yıllar giyeceğin parçalar.",
    heroImage: "",              // örn: "img/hero.jpg" — boşsa zarif bir renk alanı gösterilir
    story: "Butiğimiz, yavaş modayı ve el emeğini önemseyen küçük bir ekip tarafından kuruldu. Her parçayı kumaşından dikişine kadar kendimiz inceliyor, az ama öz bir koleksiyon sunuyoruz.",
    storyImage: "",             // örn: "img/hikaye.jpg"
    instagramHandle: "@butikadi",
  },

  // --- Tema -----------------------------------------------------------
  //   Zarif, düşük doygunluklu tonlar önerilir. Örnek paletler:
  //   Kömür + bakır: #2b2724 / #b08968    Zeytin + kum: #4a4f3c / #c2a878
  //   Bordo + pudra: #5c2e36 / #c9a19a    Lacivert + altın: #1f2a3a / #b8975a
  theme: {
    primary: "#2b2724",         // butonlar, başlıklar
    primaryDark: "#000000",     // buton üzerine gelince
    accent: "#b08968",          // vurgu rengi (indirim, sayaç, çizgiler)
    defaultMode: "auto",        // "auto" (cihaz ayarını izler) | "light" | "dark"
  },

  // --- Para / bölge ----------------------------------------------------
  locale: "tr-TR",
  currency: "TRY",
  pricesIncludeTax: true,
  taxRate: 0.20,

  // --- Kargo ------------------------------------------------------------
  shipping: {
    methods: [
      { id: "standart", name: "Standart Kargo", desc: "2-4 iş günü · özel paketleme", fee: 59.90 },
      { id: "hizli",    name: "Hızlı Kargo",    desc: "Ertesi gün teslim", fee: 119.90 },
    ],
    freeThreshold: 1500,
  },

  // --- Ödeme yöntemleri ---------------------------------------------------
  payment: {
    card: true,
    transfer: true,
    cashOnDelivery: true,
    cashOnDeliveryFee: 24.90,
    installments: [1, 2, 3, 6],
    bankInfo: {
      bank: "Örnek Bank",
      holder: "Butik Adı - Ad Soyad",
      iban: "TR00 0000 0000 0000 0000 0000 00",
    },
  },

  // --- Kuponlar -----------------------------------------------------------
  coupons: {
    HOSGELDIN10: { type: "percent", value: 10, minTotal: 0,    desc: "İlk siparişe %10 indirim" },
    BUTIK250:    { type: "fixed",   value: 250, minTotal: 2000, desc: "2.000 TL üzeri 250 TL indirim" },
    KARGOBEDAVA: { type: "shipping", value: 0, minTotal: 0,    desc: "Ücretsiz kargo" },
  },

  // --- İletişim -----------------------------------------------------------
  contact: {
    email: "merhaba@butikadi.com",
    phone: "0532 000 00 00",
    whatsapp: "905320000000",   // WhatsApp sipariş/soru düğmesi için (boş bırakılırsa gizlenir)
    address: "Moda Cad. No:10, Kadıköy / İstanbul",
    workingHours: "Her gün 10:00 - 20:00",
  },
  social: {
    instagram: "https://instagram.com/",
    x: "",
    facebook: "",
    youtube: "",
  },

  // --- Yönetici (DEMO) ---------------------------------------------------
  demoAdmin: { email: "admin@butik.com", password: "admin123", name: "Butik Yönetici" },
};
