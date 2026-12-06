// Ana sayfa — editoryal butik düzeni
window.page = async () => {
  const { $, esc, productCard, money, icon, toast, error } = UI;
  const C = STORE_CONFIG;
  const H = C.home;
  const [cats, all, favs] = await Promise.all([API.getCategories(), API.getProducts(), API.getFavorites()]);
  const newIn = all.filter((p) => p.isNew).slice(0, 4);
  const loved = all.filter((p) => p.featured && !p.isNew).slice(0, 4);
  const toneOf = (catId) => all.find((p) => p.category === catId)?.color || "#c8b8a2";
  const initial = C.name.trim().charAt(0).toLocaleUpperCase("tr");
  const visual = (img, tone, letter) => img
    ? `<img src="${esc(img)}" alt="">`
    : `<div class="ph" style="--tone:${tone}"><span class="mono">${esc(letter)}</span></div>`;

  $("#app").innerHTML = `
    <section class="hero">
      <div class="hero-text">
        <span class="eyebrow">${esc(H.heroEyebrow)}</span>
        <h1>${esc(H.heroTitle)}</h1>
        <p>${esc(H.heroText)}</p>
        <div class="row"><a href="urunler.html?yeni=1" class="btn btn-primary btn-lg">Yeni Gelenleri Keşfet</a>
          <a href="urunler.html" class="btn-link">Tüm koleksiyon ${icon("arrow")}</a></div>
      </div>
      <div class="hero-media">${visual(H.heroImage, toneOf(newIn[0]?.category || "elbise"), initial)}</div>
    </section>

    <section class="section">
      <div class="section-head center-head"><span class="eyebrow">Kategoriler</span><h2>Ne arıyorsun?</h2></div>
      <div class="cat-row">
        ${cats.map((c) => `<a class="cat-tile" href="urunler.html?kategori=${c.id}" style="--tone:${toneOf(c.id)}">
          <span class="cat-name">${esc(c.name)}</span><span class="cat-link">Keşfet ${icon("arrow")}</span></a>`).join("")}
      </div>
    </section>

    ${newIn.length ? `<section class="section">
      <div class="section-head"><div><span class="eyebrow">Bu hafta</span><h2>Yeni Gelenler</h2></div><a href="urunler.html?yeni=1" class="btn-link">Tümünü gör ${icon("arrow")}</a></div>
      <div class="product-grid">${newIn.map((p) => productCard(p, favs)).join("")}</div>
    </section>` : ""}

    <section class="section story">
      <div class="story-media">${visual(H.storyImage, toneOf("aksesuar"), "")}</div>
      <div class="story-text">
        <span class="eyebrow">Hikayemiz</span>
        <h2>Az ama öz.</h2>
        <p>${esc(H.story)}</p>
        <a href="sayfa.html?s=hakkimizda" class="btn btn-outline">Hikayemizi oku</a>
      </div>
    </section>

    ${loved.length ? `<section class="section">
      <div class="section-head"><div><span class="eyebrow">Favoriler</span><h2>Çok Sevilenler</h2></div><a href="urunler.html" class="btn-link">Koleksiyon ${icon("arrow")}</a></div>
      <div class="product-grid">${loved.map((p) => productCard(p, favs)).join("")}</div>
    </section>` : ""}

    <section class="section newsletter">
      <span class="eyebrow">Bülten</span>
      <h2>Yeni parçalardan ilk sen haberdar ol</h2>
      <p class="muted">${C.coupons.HOSGELDIN10 ? `Abone ol, ilk siparişinde <b>HOSGELDIN10</b> koduyla %10 indirim kazan.` : "Kampanya ve yeni ürünler e-postana gelsin."}</p>
      <form id="newsletter" class="newsletter-form">
        <input type="email" name="email" placeholder="E-posta adresin" aria-label="E-posta adresin" required>
        <button class="btn btn-primary">Abone Ol</button>
      </form>
      ${H.instagramHandle && C.social.instagram ? `<p class="small muted mt">Instagram'da takip et: <a class="btn-link" href="${esc(C.social.instagram)}" target="_blank" rel="noopener">${esc(H.instagramHandle)}</a></p>` : ""}
    </section>`;

  $("#newsletter").onsubmit = async (e) => {
    e.preventDefault();
    try {
      await API.sendMessage({ name: "Bülten aboneliği", email: e.target.email.value, subject: "Bülten", message: "Bültene abone olmak istiyor." });
      e.target.reset(); toast("Teşekkürler! Bültenimize abone oldun.");
    } catch (err) { error(err); }
  };
};
