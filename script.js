/* =========================================================
   Atelier Farangiz — script.js (tuzatilgan to'liq variant)
   ========================================================= */

const IMG = ""; // Haqiqiy rasm havolasi bo'lsa shu yerga yoki har bir libosning img1/img2 ga qo'ying. Bo'sh bo'lsa, kalit so'z bo'yicha foto olinadi.

const wardrobeItems = [
  { id: 201, name: "Kashemir Oversize Palto", cat: "ayollar", tag: "YANGI", price: 980000, sizes: ["XS", "S", "M", "L"], colors: [{ name: "Qaymoq rang", hex: "#f5f5f4" }, { name: "Zumrad", hex: "#14532d" }], desc: "80% tabiiy jun va kashemirdan tikilgan yumshoq kuz-qish paltosi.", img1: IMG, img2: IMG },
  { id: 202, name: "Italiya Uslubidagi Kostyum-Shim", cat: "erkaklar", tag: "HIT", price: 1290000, sizes: ["M", "L", "XL"], colors: [{ name: "To'q yashil", hex: "#14532d" }, { name: "Qora", hex: "#1c1917" }], desc: "Zamonaviy Slim-Fit bichimdagi ofis va tadbirlar uchun kostyum.", img1: IMG, img2: IMG },
  { id: 203, name: "Atlas Ipak Oqshom Libosi", cat: "ayollar", tag: "EKSKLYUZIV", price: 720000, sizes: ["XS", "S", "M", "L"], colors: [{ name: "Zumrad", hex: "#15803d" }, { name: "Tilla", hex: "#b45309" }], desc: "Nafis atlas-ipak matodan tikilgan, kechki tadbirlar uchun ko'ylak.", img1: IMG, img2: IMG },
  { id: 204, name: "Tabiiy Charm Loferlar", cat: "oyoq", tag: "TOP", price: 540000, sizes: ["S", "M", "L", "XL"], colors: [{ name: "Jigarrang", hex: "#78350f" }, { name: "Qora", hex: "#1c1917" }], desc: "100% tabiiy charmdan qo'lda ishlangan klassik kundalik lofer.", img1: IMG, img2: IMG },
  { id: 205, name: "Erkaklar Zamsh Bomber Kurtka", cat: "erkaklar", tag: "YANGI", price: 860000, sizes: ["M", "L", "XL"], colors: [{ name: "Karamel", hex: "#b45309" }, { name: "Qora", hex: "#1c1917" }], desc: "Yumshoq eko-zamsh matodan tikilgan zamonaviy kuzgi kurtka.", img1: IMG, img2: IMG },
  { id: 206, name: "Teri Mini Sumka (Gold Chain)", cat: "aksessuar", tag: "HIT", price: 430000, sizes: ["M"], colors: [{ name: "Qora", hex: "#1c1917" }, { name: "Qaymoq rang", hex: "#fef3c7" }], desc: "Oltin zanjirli tasmaga ega ixcham va nafis ayollar sumkasi.", img1: IMG, img2: IMG },
  { id: 207, name: "Klassik Zig'ir (Len) Ko'ylak", cat: "erkaklar", tag: "", price: 330000, sizes: ["S", "M", "L", "XL"], colors: [{ name: "Oq", hex: "#ffffff" }, { name: "Bej", hex: "#e7e5e4" }], desc: "Nafas oluvchi 100% tabiiy zig'ir matosidan tikilgan ko'ylak.", img1: IMG, img2: IMG },
  { id: 208, name: "Baland Poshnali Zamsh Botilyon", cat: "oyoq", tag: "YANGI", price: 610000, sizes: ["XS", "S", "M", "L"], colors: [{ name: "Qora", hex: "#1c1917" }, { name: "Shokolad", hex: "#451a03" }], desc: "Kuz-qish mavsumi uchun qulay qolipli zamsh ayollar botilyoni.", img1: IMG, img2: IMG },
  { id: 209, name: "Trikotaj Kardigan va Yubka Seti", cat: "ayollar", tag: "TOP", price: 590000, sizes: ["XS", "S", "M", "L"], colors: [{ name: "Sut rang", hex: "#fafaf9" }, { name: "Yashil", hex: "#166534" }], desc: "Yumshoq merinos junidan to'qilgan ikki qismli qulay kostyum.", img1: IMG, img2: IMG },
  { id: 210, name: "Ipak Sharf (Atelier Print)", cat: "aksessuar", tag: "", price: 190000, sizes: ["M"], colors: [{ name: "Tilla-Yashil", hex: "#b45309" }, { name: "Bordo", hex: "#881337" }], desc: "100% tabiiy tut ipakidan ishlangan mualliflik naqshli sharf.", img1: IMG, img2: IMG },
  { id: 211, name: "Palazzo Keng Klassik Shim", cat: "ayollar", tag: "", price: 420000, sizes: ["XS", "S", "M", "L", "XL"], colors: [{ name: "Qora", hex: "#1c1917" }, { name: "Qaymoq rang", hex: "#fef3c7" }], desc: "Bel qismi baland, qomatni uzun ko'rsatuvchi klassik shim.", img1: IMG, img2: IMG },
  { id: 212, name: "Minimalist Oq Charm Krossovka", cat: "oyoq", tag: "HIT", price: 490000, sizes: ["S", "M", "L", "XL"], colors: [{ name: "Oq", hex: "#ffffff" }, { name: "Bej", hex: "#e7e5e4" }], desc: "Har qanday obrazga mos tushuvchi yengil tabiiy charm krossovka.", img1: IMG, img2: IMG },
  { id: 213, name: "Erkaklar Trikotaj Polo Sviteri", cat: "erkaklar", tag: "", price: 370000, sizes: ["S", "M", "L", "XL"], colors: [{ name: "To'q yashil", hex: "#14532d" }, { name: "Qora", hex: "#1c1917" }], desc: "Yumshoq paxta va kashemir aralashmasidan to'qilgan yoqali sviter.", img1: IMG, img2: IMG },
  { id: 214, name: "Teri Kamar (Gold Buckle)", cat: "aksessuar", tag: "", price: 210000, sizes: ["S", "M", "L"], colors: [{ name: "Qora", hex: "#1c1917" }, { name: "Jigarrang", hex: "#78350f" }], desc: "Tabiiy buzoq terisidan ishlangan klassik kamar.", img1: IMG, img2: IMG },
  { id: 215, name: "Ikki Bortli Klassik Trench", cat: "ayollar", tag: "HIT", price: 790000, sizes: ["XS", "S", "M", "L"], colors: [{ name: "Bej", hex: "#d6c7b2" }, { name: "Zaytun", hex: "#3f6212" }], desc: "Suv o'tkazmaydigan gabardin matodan tikilgan klassik trench.", img1: IMG, img2: IMG },
  { id: 216, name: "Erkaklar Chino Klassik Shimi", cat: "erkaklar", tag: "", price: 380000, sizes: ["M", "L", "XL"], colors: [{ name: "Qaymoq rang", hex: "#f5f5f4" }, { name: "To'q ko'k", hex: "#1e3a8a" }], desc: "Stretch paxtadan tikilgan qulay va zamonaviy kundalik shim.", img1: IMG, img2: IMG }
];

/* ---------- Zaxira rasm (har bir libos uchun alohida) ---------- */
const CAT_STYLE = {
  ayollar:   { emoji: "👗", c1: "#14532d", c2: "#166534" },
  erkaklar:  { emoji: "👔", c1: "#1e3a5f", c2: "#1e3a8a" },
  oyoq:      { emoji: "👞", c1: "#78350f", c2: "#92400e" },
  aksessuar: { emoji: "👜", c1: "#881337", c2: "#9f1239" }
};

function wrapText(text, max) {
  const words = text.split(" ");
  const lines = [];
  let cur = "";
  words.forEach(w => {
    if ((cur + " " + w).trim().length > max) { lines.push(cur.trim()); cur = w; }
    else cur = (cur + " " + w).trim();
  });
  if (cur) lines.push(cur);
  return lines.slice(0, 3);
}

function makePlaceholder(item, view) {
  const st = CAT_STYLE[item.cat] || CAT_STYLE.ayollar;
  const lines = wrapText(item.name, 20);
  const text = lines.map((ln, i) =>
    `<text x="250" y="${340 + i * 30}" font-family="serif" font-size="24" font-weight="bold" text-anchor="middle" fill="#fef3c7">${ln}</text>`
  ).join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="500" height="600">
    <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${st.c1}"/><stop offset="1" stop-color="${st.c2}"/></linearGradient></defs>
    <rect width="500" height="600" fill="url(#g)"/>
    <circle cx="250" cy="215" r="82" fill="rgba(255,255,255,0.12)"/>
    <text x="250" y="240" font-size="76" text-anchor="middle">${st.emoji}</text>
    ${text}
    <text x="250" y="560" font-family="sans-serif" font-size="16" letter-spacing="3" text-anchor="middle" fill="#fde68a">${view === 2 ? "ORQA KO'RINISH" : "ATELIER FARANGIZ"}</text>
  </svg>`;
  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

/* Haqiqiy foto: LoremFlickr (kalit so'z bo'yicha). Foto yuklanmasa, zaxira rasm chiqadi. */
const PHOTO_KEYWORDS = {
  201: "coat", 202: "suit", 203: "dress", 204: "loafers",
  205: "jacket", 206: "handbag", 207: "shirt", 208: "boots",
  209: "cardigan", 210: "scarf", 211: "trousers", 212: "sneakers",
  213: "sweater", 214: "belt", 215: "trenchcoat", 216: "pants"
};

/* Unsplash'dan olingan haqiqiy foto ID'lari: har biri [asosiy, ikkinchi ko'rinish] */
const UNSPLASH_PHOTOS = {
  201: ["1539533113208-f6df8cc8b543", "1539533018447-63fcce2678e3"],   // palto
  202: ["1669575903350-9a349b411810", "1592343516109-362f7bd871aa"],   // kostyum
  203: ["1623609163859-ca93c959b98a", "1612336307429-8a898d10e223"],   // oqshom libosi
  205: ["1591047139829-d91aecb6caea", "1760533091973-1262bf57d244"],   // bomber kurtka
  207: ["1562157873-818bc0726f68",    "1782227282777-31e421d02eaf"],   // ko'ylak
  209: ["1434389677669-e08b4cac3105", "1567401893414-76b7b1e5a7a5"],   // trikotaj
  212: ["1608231387042-66d1773070a5", "1600185365926-3a2ce3cdb9eb"],   // krossovka
  213: ["1532453288672-3a27e9be9efd", "1567401893414-76b7b1e5a7a5"],   // polo sviter
  215: ["1617391258031-f8d80b22fb35", "1514813836041-518668f092b1"]    // trench
};

function unsplashUrl(photoId) {
  return `https://images.unsplash.com/photo-${photoId}?auto=format&fit=crop&w=600&h=720&q=70`;
}

function photoUrl(item, view) {
  const us = UNSPLASH_PHOTOS[item.id];
  if (us) return unsplashUrl(us[view === 2 ? 1 : 0]);
  return flickrUrl(item, view);
}

function flickrUrl(item, view) {
  const kw = PHOTO_KEYWORDS[item.id] || "fashion";
  const lock = view === 2 ? item.id + 1000 : item.id;
  return `https://loremflickr.com/500/600/${kw}?lock=${lock}`;
}

wardrobeItems.forEach(it => {
  it.img1 = it.img1 || photoUrl(it, 1);
  it.img2 = it.img2 || photoUrl(it, 2);
});

const TAG_COLORS = { YANGI: "#14532d", HIT: "#b45309", TOP: "#1c1917", EKSKLYUZIV: "#881337" };

const lookbookSets = [
  { id: "look1", title: "Kuzgi Parij Obrazi (Ayollar)", desc: "Kashemir Palto + Palazzo Shim + Teri Mini Sumka", itemIds: [201, 211, 206] },
  { id: "look2", title: "Business & Smart Casual (Erkaklar)", desc: "Italiya Kostyumi + Zig'ir Ko'ylak + Charm Loferlar", itemIds: [202, 207, 204] },
  { id: "look3", title: "Tantanali Oqshom Obrazi", desc: "Atlas Ipak Libos + Zamsh Botilyon + Ipak Sharf", itemIds: [203, 208, 210] }
];

/* ---------- Holat (state) ---------- */
function loadList(key) {
  try { return JSON.parse(localStorage.getItem(key)) || []; }
  catch (e) { return []; }
}

let bag = loadList("atelierBag");
let wishlist = loadList("atelierWish");
let picks = {};
let activeCat = "all";
let activeSize = "all";
let sortType = "default";
let searchWord = "";
let discountRate = 0;

wardrobeItems.forEach(item => {
  picks[item.id] = { size: item.sizes[0], color: item.colors[0].name };
});

/* ---------- Yordamchi funksiyalar ---------- */
const $ = id => document.getElementById(id);

function formatUZS(num) {
  return Math.round(num).toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " so'm";
}

function showToast(msg) {
  const bar = $("toastBar");
  bar.textContent = msg;
  bar.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => bar.classList.remove("show"), 2500);
}

/* ---------- Lookbook (3 ta libos to'plami) ---------- */
function renderLookbooks() {
  const grid = $("lookbookGrid");
  grid.innerHTML = "";
  lookbookSets.forEach(set => {
    const items = set.itemIds.map(id => wardrobeItems.find(w => w.id === id));
    const totalSetPrice = items.reduce((sum, i) => sum + i.price, 0);
    const card = document.createElement("div");
    card.className = "look-bundle";
    card.innerHTML = `
      <div>
        <span class="sub-kicker">3 TA LIBOS TO'PLAMI</span>
        <h3 style="font-family:'Playfair Display',serif;font-size:20px;margin:4px 0;">${set.title}</h3>
        <p style="font-size:13px;color:#57534e;">${set.desc}</p>
      </div>
      <div class="bundle-imgs">
        ${items.map(i => `<img src="${i.img1}" alt="${i.name}">`).join("")}
      </div>
      <div class="bundle-foot">
        <div>
          <span style="font-size:11px;color:#57534e;display:block;">To'plam narxi:</span>
          <strong style="font-size:16px;color:#14532d;">${formatUZS(totalSetPrice)}</strong>
        </div>
        <button class="bundle-btn" onclick="addFullLook('${set.id}')">+ To'liq obrazni olish</button>
      </div>
    `;
    grid.appendChild(card);
  });
}

function addFullLook(lookId) {
  const set = lookbookSets.find(s => s.id === lookId);
  if (!set) return;
  set.itemIds.forEach(id => addToBag(id, true));
  showToast(`✨ "${set.title}" to'plami garderobga qo'shildi!`);
}

/* ---------- Katalog ---------- */
function renderWardrobe() {
  const grid = $("clothesGrid");

  let list = wardrobeItems.filter(item => {
    const matchCat = activeCat === "all" || item.cat === activeCat;
    const matchSize = activeSize === "all" || item.sizes.includes(activeSize);
    const matchSearch = item.name.toLowerCase().includes(searchWord.toLowerCase());
    return matchCat && matchSize && matchSearch;
  });

  if (sortType === "asc") list.sort((a, b) => a.price - b.price);
  if (sortType === "desc") list.sort((a, b) => b.price - a.price);

  grid.innerHTML = "";
  if (list.length === 0) {
    grid.innerHTML = `<p style="grid-column:1/-1;text-align:center;padding:40px;color:#57534e;">So'rovingiz bo'yicha libos topilmadi.</p>`;
    return;
  }

  list.forEach(item => {
    const isWished = wishlist.includes(item.id);
    const chosen = picks[item.id];

    const sizeBtns = item.sizes.map(sz =>
      `<button class="sz-btn ${chosen.size === sz ? "active" : ""}" onclick="selectSize(${item.id}, '${sz}')">${sz}</button>`
    ).join("");

    const colorSwatches = item.colors.map(c =>
      `<span class="swatch ${chosen.color === c.name ? "active" : ""}" style="background:${c.hex}" title="${c.name}" onclick="selectColor(${item.id}, '${c.name}')"></span>`
    ).join("");

    const card = document.createElement("div");
    card.className = "item-card";
    card.innerHTML = `
      ${item.tag ? `<span class="item-tag" style="position:absolute;top:12px;left:12px;z-index:3;background:${TAG_COLORS[item.tag] || "#14532d"};color:#fff;font-size:11px;font-weight:700;letter-spacing:.08em;padding:4px 10px;border-radius:999px;">${item.tag}</span>` : ""}
      <button class="heart-circle" onclick="toggleWish(${item.id})">${isWished ? "❤️" : "🤍"}</button>
      <div class="photo-stage" onclick="openInfoModal(${item.id})">
        <img src="${item.img1}" alt="${item.name}">
        <img src="${item.img2}" alt="${item.name}" class="alt-view">
      </div>
      <div class="card-content">
        <span class="cat-label">${item.cat}</span>
        <h3 class="item-title">${item.name}</h3>
        <div class="sizes-row">${sizeBtns}</div>
        <div class="colors-row">${colorSwatches} <span>${chosen.color}</span></div>
        <div class="item-price">${formatUZS(item.price)}</div>
        <button class="put-bag-btn" onclick="addToBag(${item.id})">👜 Garderobga qo'shish</button>
      </div>
    `;
    grid.appendChild(card);
  });
}

function selectSize(id, size) { picks[id].size = size; renderWardrobe(); }
function selectColor(id, color) { picks[id].color = color; renderWardrobe(); }

/* ---------- O'lcham kalkulyatori ---------- */
function calculateMySize() {
  const h = parseFloat($("userHeight").value);
  const w = parseFloat($("userWeight").value);
  const resBox = $("calcResult");

  if (!h || !w || h < 140 || h > 210 || w < 38 || w > 150) {
    resBox.style.display = "block";
    resBox.innerHTML = "⚠️ Iltimos, bo'yingiz (140-210 sm) va vazningizni (38-150 kg) to'g'ri kiriting.";
    return;
  }

  const bmi = w / ((h / 100) * (h / 100));
  let recommended = "M";
  if (bmi < 18.5) recommended = "XS";
  else if (bmi < 21.5) recommended = "S";
  else if (bmi < 25) recommended = "M";
  else if (bmi < 28.5) recommended = "L";
  else recommended = "XL";

  resBox.style.display = "block";
  resBox.innerHTML = `✨ Sizning parametrlaringiz uchun eng mos o'lcham: <strong style="font-size:20px;">${recommended}</strong><br><span style="font-size:12px;">Katalogda avtomatik ravishda ${recommended} o'lchamli liboslar saralandi!</span>`;

  activeSize = recommended;
  $("filterSize").value = recommended;
  renderWardrobe();
}

/* ---------- Batafsil oynasi ---------- */
function openInfoModal(id) {
  const item = wardrobeItems.find(w => w.id === id);
  if (!item) return;
  const chosen = picks[id];

  $("infoModalBody").innerHTML = `
    <div class="modal-head" style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
      <h3 style="font-family:'Playfair Display',serif;font-size:22px;margin:0;">${item.name}</h3>
      <button class="close-x" onclick="closePopups()" style="background:none;border:none;font-size:20px;cursor:pointer;">✕</button>
    </div>
    <div class="modal-grid" style="display:flex;gap:20px;flex-wrap:wrap;">
      <img src="${item.img1}" alt="${item.name}" style="width:240px;max-width:100%;border-radius:12px;object-fit:cover;">
      <div style="flex:1;min-width:200px;">
        <p style="color:#57534e;margin:0 0 12px;">${item.desc}</p>
        <p style="margin:4px 0;">O'lcham: <strong>${chosen.size}</strong></p>
        <p style="margin:4px 0;">Rang: <strong>${chosen.color}</strong></p>
        <div class="item-price" style="margin:12px 0;">${formatUZS(item.price)}</div>
        <button class="put-bag-btn" onclick="addToBag(${item.id}); closePopups();">👜 Garderobga qo'shish</button>
      </div>
    </div>
  `;
  $("infoModal").classList.add("active");
}

/* ---------- Garderob (savat) ---------- */
function addToBag(id, silent = false) {
  const item = wardrobeItems.find(w => w.id === id);
  if (!item) return;
  const chosen = picks[id];
  const key = `${id}-${chosen.size}-${chosen.color}`;
  const found = bag.find(b => b.key === key);

  if (found) found.qty += 1;
  else bag.push({ key, id: item.id, name: item.name, price: item.price, img: item.img1, size: chosen.size, color: chosen.color, qty: 1 });

  saveBag();
  if (!silent) showToast(`👜 "${item.name}" (${chosen.size}) garderobga qo'shildi!`);
}

function changeBagQty(key, delta) {
  const row = bag.find(b => b.key === key);
  if (!row) return;
  row.qty += delta;
  if (row.qty <= 0) bag = bag.filter(b => b.key !== key);
  saveBag();
}

function deleteBagItem(key) {
  bag = bag.filter(b => b.key !== key);
  saveBag();
}

function saveBag() {
  try { localStorage.setItem("atelierBag", JSON.stringify(bag)); } catch (e) {}
  renderBag();
}

function renderBag() {
  const totalQty = bag.reduce((s, i) => s + i.qty, 0);
  const sub = bag.reduce((s, i) => s + i.price * i.qty, 0);
  const disc = sub * (discountRate / 100);
  const grand = sub - disc;

  $("bagCounter").textContent = totalQty;
  $("subAmount").textContent = formatUZS(sub);
  $("grandAmount").textContent = formatUZS(grand);
  $("popupTotal").textContent = formatUZS(grand);
  $("openOrderBtn").disabled = bag.length === 0;

  const discRow = $("discRow");
  if (discountRate > 0 && sub > 0) {
    discRow.style.display = "flex";
    $("discAmount").textContent = "-" + formatUZS(disc);
  } else {
    discRow.style.display = "none";
  }

  const list = $("bagItemsList");
  if (bag.length === 0) {
    list.innerHTML = `<p style="text-align:center;color:#57534e;margin-top:60px;">Garderobingiz hozircha bo'sh</p>`;
    return;
  }

  list.innerHTML = "";
  bag.forEach(item => {
    const div = document.createElement("div");
    div.className = "bag-row";
    div.innerHTML = `
      <img src="${item.img}" alt="${item.name}">
      <div style="flex:1;">
        <div style="font-size:14px;font-weight:700;">${item.name}</div>
        <div style="font-size:12px;color:#57534e;margin:3px 0;">O'lcham: <strong>${item.size}</strong> • Rang: <strong>${item.color}</strong></div>
        <div style="font-size:14px;font-weight:700;color:#14532d;margin-bottom:6px;">${formatUZS(item.price)}</div>
        <div style="display:flex;align-items:center;gap:8px;">
          <button class="sz-btn" onclick="changeBagQty('${item.key}', -1)">-</button>
          <strong>${item.qty}</strong>
          <button class="sz-btn" onclick="changeBagQty('${item.key}', 1)">+</button>
          <button onclick="deleteBagItem('${item.key}')" style="margin-left:auto;background:none;border:none;color:#dc2626;font-size:12px;cursor:pointer;">O'chirish</button>
        </div>
      </div>
    `;
    list.appendChild(div);
  });
}

/* ---------- Tanlanganlar (wishlist) ---------- */
function toggleWish(id) {
  if (wishlist.includes(id)) {
    wishlist = wishlist.filter(w => w !== id);
    showToast("Tanlanganlardan olib tashlandi");
  } else {
    wishlist.push(id);
    showToast("❤️ Tanlanganlarga saqlandi!");
  }
  try { localStorage.setItem("atelierWish", JSON.stringify(wishlist)); } catch (e) {}
  renderWardrobe();
  renderWishDrawer();
}

function renderWishDrawer() {
  $("wishCounter").textContent = wishlist.length;
  const list = $("wishItemsList");

  if (wishlist.length === 0) {
    list.innerHTML = `<p style="text-align:center;color:#57534e;margin-top:60px;">Tanlangan liboslar yo'q</p>`;
    return;
  }

  list.innerHTML = "";
  wishlist.forEach(id => {
    const item = wardrobeItems.find(w => w.id === id);
    if (!item) return;
    const div = document.createElement("div");
    div.className = "bag-row";
    div.innerHTML = `
      <img src="${item.img1}" alt="${item.name}">
      <div style="flex:1;">
        <div style="font-size:14px;font-weight:700;">${item.name}</div>
        <div style="font-size:14px;font-weight:700;color:#14532d;margin:6px 0;">${formatUZS(item.price)}</div>
        <button class="sz-btn" onclick="addToBag(${item.id})">+ Garderobga</button>
        <button class="sz-btn" onclick="toggleWish(${item.id})" style="color:#dc2626;">O'chirish</button>
      </div>
    `;
    list.appendChild(div);
  });
}

/* ---------- Promokod ---------- */
$("applyCodeBtn").onclick = () => {
  const code = $("atelierCodeInput").value.trim().toUpperCase();
  const fb = $("codeFeedback");

  if (code === "ATELIER15") {
    discountRate = 15;
    fb.style.color = "#14532d";
    fb.textContent = "✅ ATELIER15 promokodi qo'llandi (-15%)!";
  } else {
    discountRate = 0;
    fb.style.color = "#dc2626";
    fb.textContent = "❌ Noto'g'ri promokod kiritildi.";
  }
  renderBag();
};

/* ---------- Filtr, saralash, qidiruv ---------- */
document.querySelectorAll(".tab-btn").forEach(btn => {
  btn.onclick = () => {
    document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    activeCat = btn.dataset.cat;
    renderWardrobe();
  };
});

$("filterSize").onchange = e => { activeSize = e.target.value; renderWardrobe(); };
$("sortCloth").onchange = e => { sortType = e.target.value; renderWardrobe(); };
$("clothSearch").oninput = e => { searchWord = e.target.value; renderWardrobe(); };

/* ---------- Yon panellar va oynalar ---------- */
const dim = $("screenDim");

$("openBagPanel").onclick = () => { $("bagDrawer").classList.add("active"); dim.classList.add("active"); };
$("openWishPanel").onclick = () => { $("wishDrawer").classList.add("active"); dim.classList.add("active"); };

function closeDrawers() {
  $("bagDrawer").classList.remove("active");
  $("wishDrawer").classList.remove("active");
  dim.classList.remove("active");
}
dim.onclick = closeDrawers;

$("openCalcBtn").onclick = () => { $("calcModal").classList.add("active"); };
$("openOrderBtn").onclick = () => { closeDrawers(); $("checkoutPopup").classList.add("active"); };

function closePopups() {
  $("calcModal").classList.remove("active");
  $("infoModal").classList.remove("active");
  $("checkoutPopup").classList.remove("active");
  $("receiptPopup").classList.remove("active");
}

/* ---------- Buyurtma va chek ---------- */
$("atelierOrderForm").onsubmit = e => {
  e.preventDefault();

  const name = $("buyerName").value;
  const phone = $("buyerPhone").value;
  const ship = $("shippingOption").value;
  const addr = $("buyerAddress").value;
  const total = $("popupTotal").textContent;
  const orderCode = Math.floor(100000 + Math.random() * 900000);

  $("checkoutPopup").classList.remove("active");

  $("receiptBody").innerHTML = `
    <div style="text-align:center;">
      <div style="font-size:40px;color:#14532d;">✓</div>
      <h3 style="font-family:'Playfair Display',serif;margin:6px 0;">Buyurtmangiz qabul qilindi!</h3>
      <p style="margin:4px 0 14px;">Buyurtma raqami: <strong>#${orderCode}</strong></p>
    </div>
    <div style="font-size:14px;line-height:1.8;">
      <div>Mijoz: <strong>${name}</strong></div>
      <div>Telefon: <strong>${phone}</strong></div>
      <div>Xizmat: <strong>${ship}</strong></div>
      <div>Manzil: <strong>${addr}</strong></div>
      <div style="margin-top:8px;font-size:16px;">Jami to'lov: <strong style="color:#14532d;">${total}</strong></div>
    </div>
    <button class="put-bag-btn" style="margin-top:16px;" onclick="closePopups()">Yopish</button>
  `;
  $("receiptPopup").classList.add("active");

  bag = [];
  discountRate = 0;
  $("atelierCodeInput").value = "";
  $("codeFeedback").textContent = "";
  saveBag();
  e.target.reset();
};

/* ---------- Rasm yuklanmasa: LoremFlickr foto, u ham bo'lmasa rangli zaxira ---------- */
document.addEventListener("error", e => {
  const t = e.target;
  if (!t || !t.tagName || t.tagName.toLowerCase() !== "img") return;
  if (t.src.startsWith("data:")) return;

  const item = wardrobeItems.find(w => w.name === t.alt);
  const view = t.classList.contains("alt-view") ? 2 : 1;
  const stage = t.dataset.fb || "0";

  if (stage === "0" && item && !t.src.includes("loremflickr.com")) {
    t.dataset.fb = "1";
    t.src = flickrUrl(item, view);
  } else if (stage !== "2") {
    t.dataset.fb = "2";
    t.src = makePlaceholder(item || { name: t.alt || "Atelier Farangiz", cat: "ayollar" }, view);
  }
}, true);

/* ---------- Ishga tushirish ---------- */
renderLookbooks();
renderWardrobe();
renderBag();
renderWishDrawer();
