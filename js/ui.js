/* =====================================================================
   ORTAK ARAYÜZ — BUTİK
   ---------------------------------------------------------------------
   Üst menü, mobil alt menü, alt bilgi, ürün kartı, ikonlar,
   açık/koyu tema, bildirimler ve küçük yardımcılar.
   Her sayfa bu dosyayı yükler; sayfaya özel kod
   `window.page = async () => {...}` içinde yazılır ve burada çağrılır.
   ===================================================================== */

const UI = (() => {
  const C = STORE_CONFIG;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const money = (n) => API.fmt(n);
  const param = (name) => new URLSearchParams(location.search).get(name);
  const date = (iso, time = false) => new Date(iso).toLocaleDateString(C.locale,
    time ? { day: "2-digit", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit" } : { day: "2-digit", month: "long", year: "numeric" });
  const currentPage = () => location.pathname.split("/").pop() || "index.html";

  // ---------- ince çizgi ikonlar ----------
  const ICON_PATHS = {
    home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
    grid: '<rect x="3.5" y="3.5" width="7" height="7" rx="1"/><rect x="13.5" y="3.5" width="7" height="7" rx="1"/><rect x="3.5" y="13.5" width="7" height="7" rx="1"/><rect x="13.5" y="13.5" width="7" height="7" rx="1"/>',
    heart: '<path d="M12 20s-7.5-4.6-9.2-9.1C1.6 7.6 3.8 4.5 7 4.5c2 0 3.6 1.1 5 3 1.4-1.9 3-3 5-3 3.2 0 5.4 3.1 4.2 6.4C19.5 15.4 12 20 12 20z"/>',
    bag: '<path d="M5.5 8h13l-1.1 12.1a1 1 0 0 1-1 .9H7.6a1 1 0 0 1-1-.9z"/><path d="M9 8V7a3 3 0 0 1 6 0v1"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4.5 20.5c.8-3.6 3.8-5.5 7.5-5.5s6.7 1.9 7.5 5.5"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M4.6 4.6 6 6M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4"/>',
    moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
    settings: '<path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>',
    truck: '<path d="M2.5 6.5h11v10h-11zM13.5 9.5h4l3 3.5v3.5h-7"/><circle cx="6.5" cy="18" r="1.8"/><circle cx="17" cy="18" r="1.8"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    return: '<path d="M4 12a8 8 0 1 0 2.4-5.7L4 8.5"/><path d="M4 4v4.5h4.5"/>',
    chat: '<path d="M20.5 12a8.5 8.5 0 0 1-12.3 7.6L3.5 20.5l1-4.4A8.5 8.5 0 1 1 20.5 12z"/>',
    gift: '<rect x="3.5" y="8" width="17" height="4" rx="1"/><path d="M5 12v8.5h14V12M12 8v12.5M12 8C10 4 7 4.5 7 6.3 7 8 12 8 12 8zm0 0c2-4 5-3.5 5-1.7C17 8 12 8 12 8z"/>',
    trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4.5h6V7"/>',
    filter: '<path d="M4 6h16M7 12h10M10 18h4"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    whatsapp: '<path d="M20.5 12a8.5 8.5 0 0 1-12.6 7.4L3.5 20.5l1.2-4.2A8.5 8.5 0 1 1 20.5 12z"/><path d="M8.8 9.2c.3 2.6 2.4 4.8 5.1 5.4l1.1-1.2 1.8.8-.3 1.6c-3.9.3-7.6-3.3-7.4-7.3l1.6-.3.8 1.8z"/>',
  };
  const icon = (name, cls = "") =>
    `<svg class="ic ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON_PATHS[name] || ""}</svg>`;

  // ---------- açık / koyu tema ----------
  const THEME_KEY = "tema";
  const effectiveTheme = () => document.documentElement.dataset.theme
    || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  function setTheme(mode) {
    document.documentElement.dataset.theme = mode;
    try { localStorage.setItem(THEME_KEY, mode); } catch {}
    const btn = $("#themeToggle");
    if (btn) { btn.innerHTML = icon(mode === "dark" ? "sun" : "moon"); btn.title = mode === "dark" ? "Açık tema" : "Koyu tema"; }
  }
  function applyTheme() {
    const r = document.documentElement.style;
    r.setProperty("--primary", C.theme.primary);
    r.setProperty("--primary-dark", C.theme.primaryDark);
    r.setProperty("--accent", C.theme.accent);
    let saved = null;
    try { saved = localStorage.getItem(THEME_KEY); } catch {}
    if (!saved && C.theme.defaultMode && C.theme.defaultMode !== "auto") document.documentElement.dataset.theme = C.theme.defaultMode;
    if (!document.title.includes(C.name)) document.title = document.title ? `${document.title} — ${C.name}` : C.name;
  }

  // ---------- görsel ----------
  /** Fotoğraf yoksa ürünün baş harfiyle zarif bir yer tutucu gösterir. */
  function productImage(p, cls = "") {
    if (p.image) return `<div class="pimg ${cls}"><img src="${esc(p.image)}" alt="${esc(p.name)}" loading="lazy"></div>`;
    const c = p.color || "#c8b8a2";
    const letter = (p.name || "?").trim().charAt(0).toLocaleUpperCase("tr");
    return `<div class="pimg ph ${cls}" style="--tone:${esc(c)}" role="img" aria-label="${esc(p.name)}"><span class="mono">${esc(letter)}</span></div>`;
  }
  const stars = (r = 0) => {
    const full = Math.round(r);
    return `<span class="stars" aria-label="${r} / 5 puan">${"★".repeat(full)}${"☆".repeat(5 - full)}</span>`;
  };
  function priceTag(p) {
    const disc = p.oldPrice && p.oldPrice > p.price;
    return `<div class="price">${disc ? `<s>${money(p.oldPrice)}</s>` : ""}<strong class="${disc ? "sale" : ""}">${money(p.price)}</strong></div>`;
  }
  const favButton = (id, active, extraStyle = "") =>
    `<button class="fav-btn ${active ? "active" : ""}" data-fav="${esc(id)}" aria-pressed="${active}" aria-label="Favorilere ekle" ${extraStyle ? `style="${extraStyle}"` : ""}>${icon("heart")}</button>`;

  // ---------- ürün kartı (çerçevesiz, fotoğraf odaklı) ----------
  function productCard(p, favs = []) {
    const disc = p.oldPrice && p.oldPrice > p.price ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;
    const out = p.stock <= 0;
    const url = `urun.html?id=${encodeURIComponent(p.id)}`;
    const cat = CATEGORIES.find((c) => c.id === p.category);
    return `<article class="product-card">
      <div class="product-media">
        <a href="${url}" class="product-link" tabindex="-1" aria-hidden="true">${productImage(p)}</a>
        <div class="badges">
          ${p.isNew ? `<span class="badge">Yeni</span>` : ""}
          ${disc ? `<span class="badge badge-sale">−%${disc}</span>` : ""}
          ${out ? `<span class="badge badge-muted">Tükendi</span>` : p.stock <= 3 ? `<span class="badge badge-warn">Son ${p.stock}</span>` : ""}
        </div>
        ${favButton(p.id, favs.includes(p.id))}
        ${out ? "" : p.options
          ? `<a class="quick-add" href="${url}">${esc(p.options.name)} Seç</a>`
          : `<button class="quick-add" data-add="${esc(p.id)}">Sepete Ekle</button>`}
      </div>
      <div class="product-body">
        ${cat ? `<span class="eyebrow">${esc(cat.name)}</span>` : ""}
        <a href="${url}" class="product-name">${esc(p.name)}</a>
        ${priceTag(p)}
      </div>
    </article>`;
  }

  // ---------- bildirim ----------
  function toast(msg, type = "success") {
    let box = $("#toasts");
    if (!box) { box = document.createElement("div"); box.id = "toasts"; box.setAttribute("role", "status"); document.body.appendChild(box); }
    const t = document.createElement("div");
    t.className = `toast toast-${type}`;
    t.textContent = msg;
    box.appendChild(t);
    setTimeout(() => t.classList.add("hide"), 2600);
    setTimeout(() => t.remove(), 3000);
  }
  const error = (e) => toast(e?.message || String(e), "error");

  // ---------- üst menü ----------
  const logoHtml = () => C.logoUrl
    ? `<img src="${esc(C.logoUrl)}" alt="${esc(C.name)}">`
    : `<span class="wordmark">${esc(C.name)}</span>${C.tagline ? `<span class="tagline">${esc(C.tagline)}</span>` : ""}`;

  async function renderHeader() {
    const el = $("#header");
    if (!el) return;
    const [user, cats, count] = await Promise.all([API.currentUser(), API.getCategories(), API.getCartCount()]);
    const pg = currentPage();
    const activeCat = pg === "urunler.html"
      ? (param("kategori") || (param("indirim") ? "indirim" : param("yeni") ? "yeni" : param("q") ? "" : "all")) : "";
    const isDark = effectiveTheme() === "dark";
    const announce = C.shipping.freeThreshold > 0 ? `${money(C.shipping.freeThreshold)} üzeri ücretsiz kargo · 14 gün kolay iade` : C.slogan;

    el.innerHTML = `
      <div class="topbar">${esc(announce)}</div>
      <div class="header-main"><div class="container">
        <nav class="header-left" aria-label="Koleksiyon">
          <a href="urunler.html" class="desktop-only">Koleksiyon</a>
          <a href="urunler.html?yeni=1" class="desktop-only">Yeni Gelenler</a>
          <a href="sayfa.html?s=hakkimizda" class="desktop-only">Hikayemiz</a>
          <button class="icon-btn mobile-only" id="searchToggleM" aria-label="Ara">${icon("search")}</button>
        </nav>
        <a href="index.html" class="logo" aria-label="${esc(C.name)} ana sayfa">${logoHtml()}</a>
        <nav class="header-actions" aria-label="Hesap">
          <button class="icon-btn desktop-only" id="searchToggle" aria-label="Ara">${icon("search")}</button>
          <button class="icon-btn" id="themeToggle" title="${isDark ? "Açık tema" : "Koyu tema"}" aria-label="Temayı değiştir">${icon(isDark ? "sun" : "moon")}</button>
          ${user?.role === "admin" ? `<a href="admin.html" class="icon-btn desktop-only" title="Yönetim" aria-label="Yönetim">${icon("settings")}</a>` : ""}
          <a href="${user ? "profil.html" : "giris.html"}" class="icon-btn desktop-only" title="${user ? "Hesabım" : "Giriş Yap"}" aria-label="Hesabım">${icon("user")}</a>
          <a href="profil.html#favoriler" class="icon-btn desktop-only" title="Favoriler" aria-label="Favoriler">${icon("heart")}</a>
          <a href="sepet.html" class="icon-btn bag desktop-only" title="Sepet" aria-label="Sepet">${icon("bag")}<b class="cart-count" ${count ? "" : "hidden"}>${count}</b></a>
        </nav>
      </div>
      <form class="search-panel" id="searchPanel" action="urunler.html" role="search" ${param("q") ? "" : "hidden"}>
        <div class="container">${icon("search")}
          <input type="search" name="q" placeholder="Ne arıyorsun?" value="${esc(param("q") || "")}" aria-label="Ürün ara" enterkeyhint="search">
          <button type="button" class="icon-btn" id="searchClose" aria-label="Kapat">${icon("close")}</button>
        </div>
      </form></div>
      <nav class="catnav" aria-label="Kategoriler"><div class="container">
        <a href="urunler.html" class="${activeCat === "all" ? "active" : ""}">Tümü</a>
        <a href="urunler.html?yeni=1" class="${activeCat === "yeni" ? "active" : ""}">Yeni</a>
        ${cats.map((c) => `<a href="urunler.html?kategori=${c.id}" class="${activeCat === c.id ? "active" : ""}">${esc(c.name)}</a>`).join("")}
        <a href="urunler.html?indirim=1" class="sale-link ${activeCat === "indirim" ? "active" : ""}">İndirim</a>
      </div></nav>`;

    const panel = $("#searchPanel");
    const openSearch = () => { panel.hidden = !panel.hidden; if (!panel.hidden) panel.querySelector("input").focus(); };
    $("#searchToggle").onclick = openSearch;
    $("#searchToggleM").onclick = openSearch;
    $("#searchClose").onclick = () => { panel.hidden = true; };
    $("#themeToggle").onclick = () => setTheme(effectiveTheme() === "dark" ? "light" : "dark");
    renderBottomNav(user, count, pg);
    renderWhatsApp();
  }

  // ---------- mobil alt menü ----------
  function renderBottomNav(user, count, pg) {
    let nav = $("#bottomNav");
    if (!nav) { nav = document.createElement("nav"); nav.id = "bottomNav"; nav.className = "bottom-nav"; nav.setAttribute("aria-label", "Mobil menü"); document.body.appendChild(nav); }
    const isFav = pg === "profil.html" && location.hash === "#favoriler";
    const items = [
      ["index.html", "home", "Ana Sayfa", pg === "index.html"],
      ["urunler.html", "grid", "Koleksiyon", pg === "urunler.html" || pg === "urun.html"],
      ["profil.html#favoriler", "heart", "Favoriler", isFav],
      ["sepet.html", "bag", "Sepet", pg === "sepet.html" || pg === "odeme.html"],
      [user ? "profil.html" : "giris.html", "user", user ? "Hesabım" : "Giriş",
        (pg === "profil.html" && !isFav) || pg === "giris.html" || pg === "siparis.html" || pg === "admin.html"],
    ];
    nav.innerHTML = items.map(([href, ic, label, active]) =>
      `<a href="${href}" class="${active ? "active" : ""}" ${active ? 'aria-current="page"' : ""}>${icon(ic)}<span>${label}</span>
        ${ic === "bag" ? `<b class="cart-count" ${count ? "" : "hidden"}>${count}</b>` : ""}</a>`).join("");
  }
  window.addEventListener("hashchange", async () => {
    const [user, count] = await Promise.all([API.currentUser(), API.getCartCount()]);
    renderBottomNav(user, count, currentPage());
  });

  // ---------- WhatsApp düğmesi (küçük işletmeler için) ----------
  function renderWhatsApp() {
    if (!C.contact.whatsapp || $("#waBtn")) return;
    const a = document.createElement("a");
    a.id = "waBtn"; a.className = "wa-float"; a.target = "_blank"; a.rel = "noopener";
    a.href = `https://wa.me/${encodeURIComponent(C.contact.whatsapp)}?text=${encodeURIComponent("Merhaba, bir ürün hakkında bilgi almak istiyorum.")}`;
    a.setAttribute("aria-label", "WhatsApp ile yaz");
    a.innerHTML = `${icon("whatsapp")}<span>Bize yaz</span>`;
    document.body.appendChild(a);
  }

  async function refreshCartCount() {
    const n = await API.getCartCount();
    $$(".cart-count").forEach((b) => { b.textContent = n; b.hidden = !n; });
  }

  // ---------- alt bilgi ----------
  function renderFooter() {
    const el = $("#footer");
    if (!el) return;
    const s = C.social;
    el.innerHTML = `
      <div class="features-strip"><div class="container">
        <div class="feature">${icon("truck")}<div><b>Ücretsiz Kargo</b><small>${C.shipping.freeThreshold ? money(C.shipping.freeThreshold) + " ve üzeri" : "Özel paketleme"}</small></div></div>
        <div class="feature">${icon("return")}<div><b>Kolay İade</b><small>14 gün içinde</small></div></div>
        <div class="feature">${icon("gift")}<div><b>Özel Paketleme</b><small>Her sipariş hediye gibi</small></div></div>
        <div class="feature">${icon("chat")}<div><b>Birebir Destek</b><small>${esc(C.contact.workingHours)}</small></div></div>
      </div></div>
      <div class="footer-main"><div class="container footer-grid">
        <div class="footer-brand">
          <a href="index.html" class="logo">${logoHtml()}</a>
          <p class="muted">${esc(C.slogan)}</p>
          <div class="social">
            ${s.instagram ? `<a href="${esc(s.instagram)}" target="_blank" rel="noopener">Instagram</a>` : ""}
            ${s.facebook ? `<a href="${esc(s.facebook)}" target="_blank" rel="noopener">Facebook</a>` : ""}
            ${s.x ? `<a href="${esc(s.x)}" target="_blank" rel="noopener">X</a>` : ""}
            ${s.youtube ? `<a href="${esc(s.youtube)}" target="_blank" rel="noopener">YouTube</a>` : ""}
            ${C.contact.whatsapp ? `<a href="https://wa.me/${esc(C.contact.whatsapp)}" target="_blank" rel="noopener">WhatsApp</a>` : ""}
          </div>
        </div>
        <div><h4>Butik</h4>
          <a href="sayfa.html?s=hakkimizda">Hikayemiz</a><a href="iletisim.html">İletişim</a><a href="sayfa.html?s=gizlilik">Gizlilik & KVKK</a></div>
        <div><h4>Yardım</h4>
          <a href="sayfa.html?s=beden">Beden Rehberi</a><a href="sayfa.html?s=sss">Sıkça Sorulan Sorular</a><a href="sayfa.html?s=kargo">Kargo & Teslimat</a><a href="sayfa.html?s=iade">İade & Değişim</a><a href="sayfa.html?s=sozlesme">Mesafeli Satış Sözleşmesi</a></div>
        <div><h4>Ziyaret Et</h4>
          <p class="muted">${esc(C.contact.address)}<br>${esc(C.contact.workingHours)}<br>${esc(C.contact.phone)}<br>${esc(C.contact.email)}</p></div>
      </div></div>
      <div class="footer-bottom"><div class="container">© ${new Date().getFullYear()} ${esc(C.name)}</div></div>`;
  }

  /** Mobilde ekranın altına sabitlenen çubuk. html=null → kaldırır. */
  function mobileBar(html) {
    let bar = $("#mobileBar");
    if (!html) { bar?.remove(); document.body.classList.remove("has-mobile-bar"); return null; }
    if (!bar) { bar = document.createElement("div"); bar.id = "mobileBar"; bar.className = "mobile-bar"; document.body.appendChild(bar); }
    bar.innerHTML = html;
    document.body.classList.add("has-mobile-bar");
    return bar;
  }

  // ---------- global tıklamalar (sepete ekle / favori) ----------
  document.addEventListener("click", async (e) => {
    const add = e.target.closest("[data-add]");
    if (add) {
      e.preventDefault();
      try { await API.addToCart(add.dataset.add, 1); await refreshCartCount(); toast("Sepetine eklendi"); }
      catch (err) { error(err); }
    }
    const fav = e.target.closest("[data-fav]");
    if (fav) {
      e.preventDefault();
      const added = await API.toggleFavorite(fav.dataset.fav);
      $$(`[data-fav="${CSS.escape(fav.dataset.fav)}"]`).forEach((b) => { b.classList.toggle("active", added); b.setAttribute("aria-pressed", added); });
      toast(added ? "Favorilerine eklendi" : "Favorilerden çıkarıldı", added ? "success" : "info");
      document.dispatchEvent(new CustomEvent("favorites-changed"));
    }
  });

  async function requireLogin() {
    const u = await API.currentUser();
    if (!u) { location.href = "giris.html?next=" + encodeURIComponent(currentPage() + location.search + location.hash); throw new Error("redirect"); }
    return u;
  }
  const formData = (form) => Object.fromEntries(new FormData(form).entries());

  const addressFields = (a = {}) => `
    <div class="grid-2">
      <div class="field"><label>Adres Başlığı</label><input name="title" placeholder="Ev, İş..." value="${esc(a.title)}" required></div>
      <div class="field"><label>Ad Soyad</label><input name="fullName" value="${esc(a.fullName)}" autocomplete="name" required></div>
      <div class="field"><label>Telefon</label><input name="phone" type="tel" placeholder="05xx xxx xx xx" value="${esc(a.phone)}" autocomplete="tel" required></div>
      <div class="field"><label>İl</label><input name="city" value="${esc(a.city)}" autocomplete="address-level1" required></div>
      <div class="field"><label>İlçe</label><input name="district" value="${esc(a.district)}" autocomplete="address-level2" required></div>
      <div class="field"><label>Posta Kodu</label><input name="zip" value="${esc(a.zip)}" inputmode="numeric" autocomplete="postal-code"></div>
    </div>
    <div class="field"><label>Açık Adres</label><textarea name="line" rows="2" autocomplete="street-address" required>${esc(a.line)}</textarea></div>`;
  const addressText = (a) => `<b>${esc(a.title)}</b><br>${esc(a.fullName)} · ${esc(a.phone)}<br>${esc(a.line)}<br>${esc(a.district)} / ${esc(a.city)} ${esc(a.zip || "")}`;
  const statusBadge = (s) => `<span class="status status-${s}">${API.STATUS[s] || s}</span>`;

  // ---------- başlat ----------
  document.addEventListener("DOMContentLoaded", async () => {
    applyTheme();
    await API.init();
    await Promise.all([renderHeader(), renderFooter()]);
    if (typeof window.page === "function") {
      try { await window.page(); }
      catch (e) { if (e.message !== "redirect") { console.error(e); error(e); } }
    }
  });

  return { $, $$, esc, money, param, date, icon, productImage, productCard, priceTag, stars, favButton, toast, error,
    refreshCartCount, renderHeader, requireLogin, formData, addressFields, addressText, statusBadge, mobileBar, setTheme };
})();
