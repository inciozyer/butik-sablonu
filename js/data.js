/* =====================================================================
   BUTİK VERİLERİ
   ---------------------------------------------------------------------
   Kategoriler, başlangıç ürünleri ve bilgi sayfaları.
   Ürünler ilk açılışta tarayıcıya kopyalanır; sonrasında yönetim
   panelinden (admin.html) eklenip düzenlenebilir.
   Gerçek fotoğraf eklemek için: görseli img/ klasörüne koy ve ürünün
   image alanına "img/dosya-adi.jpg" yaz (dikey 4:5 oranlı fotoğraflar en iyi durur).
   ===================================================================== */

const CATEGORIES = [
  { id: "elbise",   name: "Elbise",      emoji: "" },
  { id: "ust",      name: "Üst Giyim",   emoji: "" },
  { id: "alt",      name: "Alt Giyim",   emoji: "" },
  { id: "aksesuar", name: "Aksesuar",    emoji: "" },
  { id: "taki",     name: "Takı",        emoji: "" },
];

/*  Ürün alanları:
    id, name, category, price, oldPrice (opsiyonel), stock, description, features[],
    image (URL — boşsa zarif bir yer tutucu gösterilir), color (yer tutucunun tonu),
    rating, reviewCount, featured, isNew (Yeni etiketi), options: { name, values[] }   */
const SEED_PRODUCTS = [
  { id: "b1", name: "Keten Midi Elbise", category: "elbise", price: 1890, stock: 8, isNew: true, featured: true,
    description: "Doğal keten kumaştan, bel kısmı büzgülü, nefes alan midi boy elbise.",
    features: ["%100 keten", "Astarsız", "Elde yıkama önerilir", "Model 1.72 m, S beden giyiyor"],
    color: "#c8b8a2", rating: 4.9, reviewCount: 34, options: { name: "Beden", values: ["XS", "S", "M", "L"] } },
  { id: "b2", name: "Saten Gömlek Elbise", category: "elbise", price: 2290, oldPrice: 2690, stock: 5, featured: true,
    description: "Akışkan saten dokulu, düğmeli gömlek elbise. Gündüzden geceye.",
    features: ["Saten viskon", "Kemer dahil", "Regular kalıp"],
    color: "#8c6d62", rating: 4.8, reviewCount: 21, options: { name: "Beden", values: ["S", "M", "L"] } },
  { id: "b3", name: "Yün Karışımlı Triko", category: "ust", price: 1490, stock: 12, isNew: true, featured: true,
    description: "Yumuşak dokulu, yuvarlak yaka, hafif oversize triko kazak.",
    features: ["%30 yün", "Oversize kalıp", "Kaşınma yapmaz"],
    color: "#d8cbb8", rating: 4.7, reviewCount: 48, options: { name: "Beden", values: ["S/M", "M/L"] } },
  { id: "b4", name: "Poplin Oversize Gömlek", category: "ust", price: 990, stock: 15, featured: true,
    description: "Klasik beyaz gömleğin rahat yorumu. Tek başına ya da katmanlı.",
    features: ["%100 pamuk poplin", "Sedef düğme", "Oversize"],
    color: "#e6e1d8", rating: 4.6, reviewCount: 62, options: { name: "Beden", values: ["XS", "S", "M", "L"] } },
  { id: "b5", name: "Yüksek Bel Palazzo Pantolon", category: "alt", price: 1290, oldPrice: 1590, stock: 7,
    description: "Bol paçalı, yüksek bel, dökümlü kumaştan palazzo pantolon.",
    features: ["Dökümlü krep", "Yan cepli", "Arka lastikli bel"],
    color: "#6f6455", rating: 4.8, reviewCount: 29, options: { name: "Beden", values: ["34", "36", "38", "40"] } },
  { id: "b6", name: "Pileli Midi Etek", category: "alt", price: 1190, stock: 3, isNew: true,
    description: "Hareketli pileleri ve saten parlaklığıyla zamansız bir midi etek.",
    features: ["Saten", "Gizli fermuar", "Astarlı"],
    color: "#a88f7a", rating: 4.5, reviewCount: 12, options: { name: "Beden", values: ["S", "M", "L"] } },
  { id: "b7", name: "Deri Omuz Çantası", category: "aksesuar", price: 2490, stock: 4, featured: true,
    description: "Yerel bir atölyede el işçiliğiyle üretilmiş, hakiki deri omuz çantası.",
    features: ["Hakiki deri", "Ayarlanabilir askı", "İç fermuarlı cep"],
    color: "#7a5a43", rating: 5.0, reviewCount: 17 },
  { id: "b8", name: "İpek Fular", category: "aksesuar", price: 690, oldPrice: 850, stock: 20,
    description: "Saçta, boyunda ya da çantada; el bitimi kenarlı ipek fular.",
    features: ["%100 ipek", "70 x 70 cm", "El bitimi kenar"],
    color: "#b99a86", rating: 4.9, reviewCount: 40 },
  { id: "b9", name: "Altın Kaplama Halka Küpe", category: "taki", price: 590, stock: 25, isNew: true, featured: true,
    description: "Günlük kullanıma uygun, hafif ve zarif halka küpe.",
    features: ["925 ayar gümüş üzeri altın kaplama", "Antialerjik", "Hediye kutusunda"],
    color: "#c9a96e", rating: 4.8, reviewCount: 55 },
  { id: "b10", name: "İnci Detaylı Kolye", category: "taki", price: 790, stock: 0,
    description: "Tatlı su incisi detaylı, ince zincirli kolye.",
    features: ["Tatlı su incisi", "45 cm + 5 cm uzatma", "Hediye kutusunda"],
    color: "#d9d2c5", rating: 4.9, reviewCount: 23 },
];

/* Bilgi sayfaları → sayfa.html?s=<anahtar> */
const PAGES = {
  hakkimizda: {
    title: "Hikayemiz",
    body: `<p>{{name}}, yavaş modayı ve el emeğini önemseyen küçük bir butik.</p>
           <p>Bu metni <code>js/data.js</code> içindeki <code>PAGES</code> bölümünden kendi hikayenle değiştirebilirsin.</p>`,
  },
  kargo: {
    title: "Kargo ve Teslimat",
    body: `<p>Siparişlerin 1-2 iş günü içinde özel paketlemeyle kargoya verilir. {{freeShipping}}</p>
           <p>Kargo takip numarası, siparişin kargoya verildiğinde Hesabım &gt; Siparişlerim bölümünde görünür.</p>`,
  },
  iade: {
    title: "İade ve Değişim",
    body: `<p>Ürünleri teslim aldığın tarihten itibaren 14 gün içinde iade edebilir ya da beden değişimi yapabilirsin.</p>
           <p>Takı ve hijyen ürünlerinde iade yalnızca ambalajı açılmamışsa kabul edilir.</p>`,
  },
  beden: {
    title: "Beden Rehberi",
    body: `<table><thead><tr><th>Beden</th><th>Göğüs</th><th>Bel</th><th>Basen</th></tr></thead><tbody>
           <tr><td>XS</td><td>80-84</td><td>62-66</td><td>88-92</td></tr>
           <tr><td>S</td><td>84-88</td><td>66-70</td><td>92-96</td></tr>
           <tr><td>M</td><td>88-92</td><td>70-74</td><td>96-100</td></tr>
           <tr><td>L</td><td>92-98</td><td>74-80</td><td>100-106</td></tr></tbody></table>
           <p class="muted small mt">Ölçüler cm cinsindendir. Kararsız kalırsan bize yazman yeterli.</p>`,
  },
  gizlilik: {
    title: "Gizlilik ve KVKK",
    body: `<p>Kişisel verileriniz 6698 sayılı KVKK kapsamında işlenir. Bu bölüme kendi aydınlatma metnini ekle.</p>`,
  },
  sozlesme: {
    title: "Mesafeli Satış Sözleşmesi",
    body: `<p>Bu bölüme mesafeli satış sözleşmesi metnini ekle. Ödeme sayfasında bu sayfaya bağlantı verilir.</p>`,
  },
  sss: {
    title: "Sıkça Sorulan Sorular",
    body: `<details><summary>Siparişim ne zaman gelir?</summary><p>Standart kargoda 2-4 iş günü.</p></details>
           <details><summary>Beden değişimi yapabilir miyim?</summary><p>Evet, 14 gün içinde ücretsiz değişim yapabilirsin.</p></details>
           <details><summary>Hediye paketi yapıyor musunuz?</summary><p>Tüm siparişler özel paketlemeyle gönderilir. Sipariş notuna hediye mesajını yazabilirsin.</p></details>
           <details><summary>Kapıda ödeme var mı?</summary><p>Evet, ödeme adımında seçebilirsin.</p></details>`,
  },
};
