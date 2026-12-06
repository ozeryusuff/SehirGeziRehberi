// Dil seçimi tarayıcıda saklanır. İlk ziyarette sayfa Türkçe açılır.

let dil = localStorage.getItem("dil") || "tr";

const t = (anahtar) => METIN[dil][anahtar] ?? anahtar;
const yazi = (cokDilli) => cokDilli[dil];
const ucretYaz = (u) => (u === 0 ? t("ucretsiz") : `${u} ₺`);
const mekanBul = (id) => MEKANLAR.find((m) => m.id === id);
const param = (ad) => new URLSearchParams(location.search).get(ad);

// Öneride yazılan < ve > gibi işaretleri ekranda metin olarak göstermek için dönüştürür.
const kacis = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

const OK = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`;

// Her etiketin data-i18n değeri, sözlükte hangi çevirinin kullanılacağını gösterir.
function dilUygula() {
  document.documentElement.lang = dil;
  document.querySelectorAll("[data-i18n]").forEach((el) => (el.textContent = t(el.dataset.i18n)));
  document.querySelectorAll("[data-i18n-ph]").forEach((el) => (el.placeholder = t(el.dataset.i18nPh)));
  document.querySelectorAll("[data-i18n-aria]").forEach((el) => el.setAttribute("aria-label", t(el.dataset.i18nAria)));
  document.querySelectorAll("[data-dil]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.dil === dil));
}

// Kart ekrana girdiğinde geçiş başlar. Hareketi azaltmayı seçenlerde kart hemen görünür.
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const gozlemci = new IntersectionObserver(
  (girdiler) => girdiler.forEach((g) => {
    if (g.isIntersecting) { g.target.classList.add("gorunur"); gozlemci.unobserve(g.target); }
  }),
  { threshold: 0.12 }
);
function gozlemle() {
  document.querySelectorAll(".reveal:not(.gorunur)").forEach((el) =>
    reduceMotion ? el.classList.add("gorunur") : gozlemci.observe(el)
  );
}

function kartHTML(m, i) {
  return `
    <a class="kart reveal" style="--gecikme:${(i % 3) * 90}ms" href="detay.html?id=${m.id}">
      <div class="kart-ic">
        <div class="kart-gorsel"><img src="${m.gorsel}" alt="${yazi(m.ad)}" loading="lazy"></div>
        <div class="kart-govde">
          <div class="kart-meta"><span class="etiket">${t("kat_" + m.kategori)}</span><span>${m.ilce}</span></div>
          <h3>${yazi(m.ad)}</h3>
          <p>${yazi(m.ozet)}</p>
          <span class="kart-alt">${t("kesfet")}<span class="ok-yuvarlak">${OK}</span></span>
        </div>
      </div>
    </a>`;
}

// İlk açılışta tüm kartlar gösterilir. Kategori seçilince liste aynı veriden yeniden oluşturulur.
let seciliKategori = "tumu";

function listeSayfasi() {
  const filtreler = document.getElementById("filtreler");
  const izgara = document.getElementById("mekan-listesi");

  const kategoriler = ["tumu", ...new Set(MEKANLAR.map((m) => m.kategori))];
  filtreler.innerHTML = kategoriler.map((k) => `
    <button type="button" class="cip" data-kategori="${k}" aria-pressed="${k === seciliKategori}">
      ${k === "tumu" ? t("filtreTumu") : t("kat_" + k)}
    </button>`).join("");

  const liste = MEKANLAR.filter((m) => seciliKategori === "tumu" || m.kategori === seciliKategori);
  izgara.innerHTML = liste.length ? liste.map(kartHTML).join("") : `<p class="bos">${t("sonucYok")}</p>`;

  document.getElementById("mekan-sayisi").textContent = MEKANLAR.length;
}

// Örneğin detay.html?id=aslantepe adresindeki id, hangi mekânın açılacağını belirler.
function detaySayfasi() {
  const kok = document.getElementById("detay");
  const m = mekanBul(param("id"));

  if (!m) {
    kok.innerHTML = `<section class="kap bulunamadi"><h1>${t("bulunamadi")}</h1>
      <a class="buton" href="index.html">${t("geri")}<span class="ok-yuvarlak">${OK}</span></a></section>`;
    return;
  }

  document.title = `${yazi(m.ad)} - Malatya`;
  const sonraki = MEKANLAR[(MEKANLAR.indexOf(m) + 1) % MEKANLAR.length];
  const harita = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(m.ad.tr + " Malatya")}`;

  kok.innerHTML = `
    <section class="detay-hero">
      <img src="${m.gorsel}" alt="${yazi(m.ad)}">
      <div class="kap detay-hero-ic">
        <a class="geri-link" href="index.html"><span class="ok-yuvarlak ters">${OK}</span>${t("geri")}</a>
        <span class="etiket">${t("kat_" + m.kategori)} · ${m.ilce}</span>
        <h1>${yazi(m.ad)}</h1>
      </div>
    </section>

    <section class="kap detay-izgara">
      <article class="reveal">
        <p class="giris">${yazi(m.ozet)}</p>
        <p>${yazi(m.aciklama)}</p>
        <aside class="ipucu">
          <span class="etiket">${t("ipucu")}</span>
          <p>${yazi(m.ipucu)}</p>
        </aside>
      </article>

      <aside class="kabuk bilgi-kart reveal" style="--gecikme:120ms">
        <div class="kabuk-ic">
          <h2>${t("bilgi")}</h2>
          <dl>
            <div><dt>${t("ilce")}</dt><dd>${m.ilce}</dd></div>
            <div><dt>${t("kategori")}</dt><dd>${t("kat_" + m.kategori)}</dd></div>
            <div><dt>${t("ucret")}</dt><dd>${ucretYaz(m.ucret)}</dd></div>
            <div><dt>${t("saat")}</dt><dd>${yazi(m.saat)}</dd></div>
            <div><dt>${t("sure")}</dt><dd>${yazi(m.sure)}</dd></div>
          </dl>
          <div class="buton-grup">
            <a class="buton dolu" href="oneri.html?mekan=${m.id}">${t("oneriBtn")}<span class="ok-yuvarlak">${OK}</span></a>
            <a class="buton" href="tablo.html#${m.id}">${t("tabloBtn")}<span class="ok-yuvarlak">${OK}</span></a>
            <a class="buton" href="${harita}" target="_blank" rel="noopener">${t("haritaBtn")}<span class="ok-yuvarlak">${OK}</span></a>
          </div>
        </div>
      </aside>
    </section>

    <section class="kap">
      <a class="sonraki reveal" href="detay.html?id=${sonraki.id}">
        <span class="etiket">${t("sonraki")}</span>
        <span class="sonraki-ad">${yazi(sonraki.ad)}</span>
        <span class="ok-yuvarlak buyuk">${OK}</span>
      </a>
    </section>`;
}

// Form sayfası
let formHazir = false;
let denendi = false;   // ilk gönderimden sonra alanlar yazarken doğrulanır

const KURALLAR = {
  ad: (f) => {
    const ad = f.ad.value.trim().normalize("NFC");
    // İki isim arasındaki boşluk ve kesme işareti kullanılabilir. Üç harfi sayarken bunları çıkarırız.
    const harfler = ad.replace(/[ .'-]/g, "");
    return /^\p{L}{3,}$/u.test(harfler);
  },
  eposta: (f) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.eposta.value.trim()),
  mekan: (f) => f.mekan.value.trim().length >= 2,
  ilce: (f) => f.ilce.value !== "",
  kategori: (f) => !!f.querySelector("[name=kategori]:checked"),
  tarih: (f) => !f.tarih.value || new Date(f.tarih.value) <= new Date(),
  mesaj: (f) => { const n = f.mesaj.value.trim().length; return n >= 20 && n <= 500; },
  onay: (f) => f.onay.checked
};

// Alanın kuralını çalıştırır ve gerekiyorsa uyarıyı ilgili kutunun yanında gösterir.
function alanDogrula(form, ad) {
  const gecerli = KURALLAR[ad](form);
  const hata = document.getElementById(`hata-${ad}`);
  hata.textContent = gecerli ? "" : t(`hata_${ad}`);
  form.querySelectorAll(`[name=${ad}]`).forEach((el) => el.setAttribute("aria-invalid", !gecerli));
  return gecerli;
}

// Tarayıcı kayıtları metin olarak tutar. JSON.parse bu metni tekrar öneri listesine çevirir.
const oneriler = () => JSON.parse(localStorage.getItem("oneriler") || "[]");

function onerileriCiz() {
  const liste = oneriler();
  document.getElementById("oneri-listesi").innerHTML = liste.length
    ? liste.slice().reverse().map((o) => `
        <li class="oneri">
          <div class="oneri-ust"><strong>${kacis(o.mekan)}</strong><span>${"★".repeat(o.puan)}</span></div>
          <span class="oneri-meta">${kacis(o.ilce)} · ${t("kat_" + o.kategori)} · ${kacis(o.ad)}</span>
          <p>${kacis(o.mesaj)}</p>
        </li>`).join("")
    : `<li class="bos">${t("oneriYok")}</li>`;
}

function formSayfasi() {
  const form = document.getElementById("oneri-formu");
  const sayac = document.getElementById("mesaj-sayac");
  const sayacGuncelle = () => (sayac.textContent = `${form.mesaj.value.trim().length} / 500 ${t("karakter")}`);

  // dil değişiminde girilen değerler silinmesin
  if (formHazir) {
    if (denendi) Object.keys(KURALLAR).forEach((k) => alanDogrula(form, k));
    sayacGuncelle(); onerileriCiz(); ilgiliMekanYaz();
    return;
  }
  formHazir = true;

  form.ilce.insertAdjacentHTML("beforeend", ILCELER.map((i) => `<option value="${i}">${i}</option>`).join(""));
  form.tarih.max = new Date().toISOString().slice(0, 10);

  // Detay bağlantısındaki mekânı bulup adını, ilçesini ve kategorisini forma yerleştirir.
  const m = mekanBul(param("mekan"));
  if (m) {
    form.mekan.value = m.ad.tr;
    form.ilce.value = m.ilce;
    form.querySelector(`[name=kategori][value=${m.kategori}]`).checked = true;
  }

  form.addEventListener("input", (e) => {
    sayacGuncelle();
    if (denendi && KURALLAR[e.target.name]) alanDogrula(form, e.target.name);
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    denendi = true;
    const sonuclar = Object.keys(KURALLAR).map((k) => alanDogrula(form, k));
    const durum = document.getElementById("form-durum");

    // Hata varsa kayıt işlemine geçmeden imleci ilk hatalı alana götürür.
    if (sonuclar.includes(false)) {
      durum.textContent = t("hataOzet");
      durum.className = "form-durum hata";
      form.querySelector("[aria-invalid=true]").focus();
      return;
    }

    // Önceki önerileri koruyup yeni kaydı listenin sonuna ekler.
    localStorage.setItem("oneriler", JSON.stringify([...oneriler(), {
      ad: form.ad.value.trim(),
      mekan: form.mekan.value.trim(),
      ilce: form.ilce.value,
      kategori: form.querySelector("[name=kategori]:checked").value,
      puan: Number(form.puan.value),
      mesaj: form.mesaj.value.trim(),
      zaman: Date.now()
    }]));

    form.reset();
    denendi = false;
    form.querySelectorAll("[aria-invalid]").forEach((el) => el.removeAttribute("aria-invalid"));
    durum.textContent = t("f_basari");
    durum.className = "form-durum basari";
    sayacGuncelle(); onerileriCiz();
  });

  ilgiliMekanYaz(); sayacGuncelle(); onerileriCiz();
}

function ilgiliMekanYaz() {
  const m = mekanBul(param("mekan"));
  const not = document.getElementById("ilgili-mekan");
  not.hidden = !m;
  if (m) not.textContent = t("ilgiliMekan").replace("{ad}", yazi(m.ad));
}

// Tablo sayfası
const siralama = { anahtar: "ad", yon: 1 };   // yon: 1 artan, -1 azalan
let tabloHazir = false;

const siralamaDegeri = {
  ad: (m) => yazi(m.ad),
  kategori: (m) => t("kat_" + m.kategori),
  ilce: (m) => m.ilce,
  ucret: (m) => m.ucret
};

function tabloSayfasi() {
  const arama = document.getElementById("tablo-ara");
  const govde = document.getElementById("tablo-govde");
  const ilkCizim = !tabloHazir;

  if (ilkCizim) {
    tabloHazir = true;
    arama.addEventListener("input", tabloSayfasi);
    document.querySelectorAll("th button").forEach((b) => b.addEventListener("click", () => {
      const a = b.dataset.sirala;
      siralama.yon = siralama.anahtar === a ? -siralama.yon : 1;
      siralama.anahtar = a;
      tabloSayfasi();
    }));
  }

  const q = arama.value.trim().toLocaleLowerCase(dil);
  const deger = siralamaDegeri[siralama.anahtar];
  // Önce aranan ada veya ilçeye uyan mekânları seçer, sonra seçili sütuna göre sıralar.
  const satirlar = MEKANLAR
    .filter((m) => [m.ad.tr, m.ad.en, m.ilce].join(" ").toLocaleLowerCase(dil).includes(q))
    .sort((a, b) => {
      const x = deger(a), y = deger(b);
      return (typeof x === "number" ? x - y : x.localeCompare(y, dil)) * siralama.yon;
    });

  govde.innerHTML = satirlar.map((m) => `
    <tr id="${m.id}" class="${location.hash === "#" + m.id ? "vurgu" : ""}">
      <th scope="row"><a href="detay.html?id=${m.id}"><img src="${m.gorsel}" alt="" loading="lazy">${yazi(m.ad)}</a></th>
      <td><span class="etiket">${t("kat_" + m.kategori)}</span></td>
      <td>${m.ilce}</td>
      <td class="${m.ucret === 0 ? "ucretsiz" : ""}">${ucretYaz(m.ucret)}</td>
      <td>${yazi(m.saat)}</td>
      <td>${yazi(m.sure)}</td>
    </tr>`).join("") || `<tr><td colspan="6" class="bos">${t("sonucYok")}</td></tr>`;

  document.querySelectorAll("th[data-sutun]").forEach((th) => th.setAttribute("aria-sort",
    th.dataset.sutun === siralama.anahtar ? (siralama.yon === 1 ? "ascending" : "descending") : "none"));

  const ucretli = MEKANLAR.filter((m) => m.ucret > 0);
  document.getElementById("ozet-toplam").textContent = MEKANLAR.length;
  document.getElementById("ozet-ucretsiz").textContent = MEKANLAR.length - ucretli.length;
  document.getElementById("ozet-ortalama").textContent =
    `${Math.round(ucretli.reduce((s, m) => s + m.ucret, 0) / ucretli.length)} ₺`;

  if (ilkCizim && location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({ block: "center" });
}

// Her HTML dosyasındaki data-page değeri, aşağıdaki işlevlerden birini seçer.
const SAYFALAR = { liste: listeSayfasi, detay: detaySayfasi, form: formSayfasi, tablo: tabloSayfasi };

function ciz() {
  dilUygula();
  SAYFALAR[document.body.dataset.page]?.();
  gozlemle();
}

document.querySelectorAll("[data-dil]").forEach((b) => b.addEventListener("click", () => {
  dil = b.dataset.dil;
  localStorage.setItem("dil", dil);
  ciz();
}));

document.getElementById("filtreler")?.addEventListener("click", (e) => {
  const b = e.target.closest("[data-kategori]");
  if (!b) return;
  seciliKategori = b.dataset.kategori;
  listeSayfasi(); gozlemle();
});

// Mobil menü
const menuBtn = document.querySelector(".menu-btn");
menuBtn.addEventListener("click", () => {
  const acik = document.body.classList.toggle("menu-acik");
  menuBtn.setAttribute("aria-expanded", acik);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && document.body.classList.contains("menu-acik")) menuBtn.click();
});

ciz();
