const heroGames = [
  {
    title: "Grand Theft Auto 6",
    accent: "#E0BC5A",
    cover: "https://cdn.files.salla.network/other/1027691036/c86269e8-ce26-488c-acc5-cfbb928d4aca-original.webp",
    url: "https://l3baa.com/ar/-/c1553305833",
    platforms: {
      ps: { sub: "طلب مسبق · PlayStation 5 · 19 نوفمبر 2026", price: 299, from: true },
      xb: { sub: "طلب مسبق · Xbox Series X|S · 19 نوفمبر 2026", price: 299, from: true },
      pc: { sub: "قريباً على منصة PC", price: 279, from: true }
    }
  },
  {
    title: "Call of Duty Modern Warfare 4",
    accent: "#3FD072",
    cover: "https://cdn.salla.sa/wzoxV/9c69e010-e637-441c-9e00-d682bf73aea4-407.8369140625x500-fWRfkO0aeDKKI79z6yp9e5xwRpd4ZeNknctc4iGF.webp",
    url: "https://l3baa.com/ar/-/c2135672365",
    platforms: {
      ps: { sub: "نسخة PlayStation · حساب خاص أونلاين", price: 249, from: true },
      xb: { sub: "نسخة Xbox · حساب خاص أونلاين", price: 239, from: true },
      pc: { sub: "نسخة PC · Steam / Battle.net", price: 259, from: true }
    }
  },
  {
    title: "EA Sports FC 27",
    accent: "#E0BC5A",
    cover: "https://cdn.files.salla.network/other/1027691036/f43ac9ae-974f-4f36-9bc3-8626a948e2bb-original.webp",
    url: "https://l3baa.com/ar/ea-sports-fc-27/p742361112",
    platforms: {
      ps: { sub: "نسخة PlayStation · حساب", price: 120, from: false },
      xb: { sub: "نسخة Xbox · حساب", price: 120, from: false },
      pc: { sub: "نسخة PC · حساب خاص أونلاين · 3 نسخ", price: 268.99, from: true }
    }
  }
];

let activeGameIdx = 2;
let activePlat = "ps";

function renderHero() {
  const game = heroGames[activeGameIdx];
  const info = game.platforms[activePlat];
  const heroEl = document.getElementById("kgHero");

  heroEl.style.setProperty("--kg-acc", game.accent);
  document.getElementById("heroTitle").textContent = game.title;
  document.getElementById("heroSub").textContent = info.sub;
  document.getElementById("heroFromLabel").style.display = info.from ? "inline" : "none";
  document.getElementById("heroPrice").textContent = info.price;
  const tamaraVal = (info.price / 4).toFixed(2).replace(/\.00$/, "");
  document.getElementById("heroTamara").textContent = `أو 4 دفعات بـ ${tamaraVal} ر.س مع تمارا`;
  document.getElementById("heroCover").src = game.cover;
  document.getElementById("heroLink").href = game.url;
  document.getElementById("heroStageLink").href = game.url;

  document.querySelectorAll(".kg-hl").forEach((bg, idx) => {
    bg.classList.toggle("on", idx === activeGameIdx);
  });

  document.querySelectorAll(".kg-global-bg img").forEach((bg, idx) => {
    bg.classList.toggle("on", idx === activeGameIdx);
  });

  document.querySelectorAll(".kg-pick").forEach((btn, idx) => {
    btn.setAttribute("aria-pressed", idx === activeGameIdx ? "true" : "false");
  });

  document.querySelectorAll("#heroPlats button").forEach((btn) => {
    btn.setAttribute("aria-pressed", btn.dataset.plat === activePlat ? "true" : "false");
  });
}

document.querySelectorAll(".kg-pick").forEach((btn) => {
  btn.addEventListener("click", () => {
    activeGameIdx = Number(btn.dataset.idx);
    renderHero();
  });
});

document.querySelectorAll("#heroPlats button").forEach((btn) => {
  btn.addEventListener("click", () => {
    activePlat = btn.dataset.plat;
    renderHero();
  });
});

document.getElementById("heroAddBtn").addEventListener("click", () => {
  const game = heroGames[activeGameIdx];
  addToCart(game.title, game.platforms[activePlat].price);
});

const psWatermark = "https://cdn.salla.sa/wzoxV/UYoRXpYc7BBfMQf8MMlY5ijtvoXX7BXDPQHnRJ1E.png";
const products = [
  {
    id: 1043762080,
    title: "طلب لعبة جديدة",
    subtitle: "",
    brand: "",
    price: 0,
    rating: "5",
    badge: "",
    watermark: false,
    url: "https://l3baa.com/ar/طلب-لعبة-جديدة/p1043762080",
    img: "https://cdn.files.salla.network/products/1027691036/d00d1c26-953d-4ad1-a4e5-20844122a30f-original.webp"
  },
  {
    id: 1049701780,
    title: "Darksiders II Deathinitive Edition",
    subtitle: "حساب",
    brand: "PlayStation",
    price: 80,
    rating: "",
    badge: "",
    watermark: true,
    url: "https://l3baa.com/ar/darksiders-ii-deathinitive-edition/p1049701780",
    img: "https://cdn.salla.sa/wzoxV/64ab0533-7cb3-4be2-abac-c8fb56b897c3-500x500-8AEUM49UoVkPKTmrC93DbzC5RRAU19TssVkk2Al8.webp"
  },
  {
    id: 363410686,
    title: "Military Logistics Simulator | PS5",
    subtitle: "حساب",
    brand: "PlayStation",
    price: 80,
    rating: "",
    badge: "",
    watermark: true,
    url: "https://l3baa.com/ar/military-logistics-simulator/p363410686",
    img: "https://cdn.salla.sa/wzoxV/8d783b04-cbb7-479a-9476-a374498f62cc-375x500-yTFsNjSa21zS3QaJOVHsejVXiZ6tCcbi2SRro7nm.png"
  },
  {
    id: 1377836039,
    title: "Dragon's Dogma 2 : Dark Arisen | PS5",
    subtitle: "حساب",
    brand: "PlayStation",
    price: 90,
    rating: "",
    badge: "DLC",
    watermark: true,
    url: "https://l3baa.com/ar/dragon-s-dogma-2-dark-arisen/p1377836039",
    img: "https://cdn.salla.sa/wzoxV/d331d4fa-6b73-4853-b4be-b8d068eac567-500x500-9QnbEwDjuCHgB8EceWz0BQDNsT1tLUEOvER2yHK2.jpg"
  },
  {
    id: 378347492,
    title: "SpongeBob SquarePants: Titans of the Tide | PS5",
    subtitle: "حساب",
    brand: "PlayStation",
    price: 100,
    rating: "",
    badge: "",
    watermark: true,
    url: "https://l3baa.com/ar/spongebob-squarepants-titans-of-the-tide/p378347492",
    img: "https://cdn.salla.sa/wzoxV/a2e7574d-adb6-49a6-bb55-9808d262c567-500x500-x6p93fw3ImOY4iQM0W4VdW9xa8JsoNMAYycjFLJ9.jpg"
  },
  {
    id: 409504019,
    title: "3 Attack on Titan | PS5",
    subtitle: "حساب",
    brand: "PlayStation",
    price: 155,
    rating: "",
    badge: "",
    watermark: true,
    url: "https://l3baa.com/ar/3-attack-on-titan/p409504019",
    img: "https://cdn.salla.sa/wzoxV/391b8b16-1ca7-442b-bdca-10c54bf66abf-500x500-IzGcc3b1AXPpAZdsG5LBVmry8tNzLFRN8ka1EwSK.jpg"
  },
  {
    id: 376592853,
    title: "Sid Meier's Civilization VII | PS5",
    subtitle: "حساب",
    brand: "PlayStation",
    price: 155,
    rating: "",
    badge: "",
    watermark: true,
    url: "https://l3baa.com/ar/sid-meier-s-civilization-vii/p376592853",
    img: "https://cdn.salla.sa/wzoxV/cb82013e-8e24-4631-8459-f155165aa295-500x500-gwavfs7WXCfPYWkhimGhBHqoydZpyudtUp30lSqM.jpg"
  },
  {
    id: 1537799808,
    title: "Rayman Legends Retold | PS5",
    subtitle: "حساب",
    brand: "PlayStation",
    price: 90,
    rating: "5",
    badge: "",
    watermark: true,
    url: "https://l3baa.com/ar/rayman-legends-retold/p1537799808",
    img: "https://cdn.salla.sa/wzoxV/1701320a-3551-47d0-967b-25a4c7c1d2c6-500x500-TAhSHd9CDxUnDldx54GwLoqICjEqxI4uJ5kESRmt.jpg"
  },
  {
    id: 1523034011,
    title: "Batman RETURN to ARKHAM",
    subtitle: "حساب",
    brand: "PlayStation",
    price: 100,
    rating: "",
    badge: "",
    watermark: true,
    url: "https://l3baa.com/ar/batman-return-to-arkham/p1523034011",
    img: "https://cdn.salla.sa/wzoxV/956c8dbd-3940-4adf-a748-de553d3a5593-500x500-2huJyKDIre2xnpjc8a0z97gOO4EFHAXUbTS7vSXV.webp"
  },
  {
    id: 2143364517,
    title: "Hela | PS5",
    subtitle: "حساب",
    brand: "PlayStation",
    price: 80,
    rating: "",
    badge: "",
    watermark: true,
    url: "https://l3baa.com/ar/hela/p2143364517",
    img: "https://cdn.salla.sa/wzoxV/35cbf194-4c0f-48bd-aaec-f3c6a91dcae6-500x500-uK9fAZ1stcPm2OYiBhCQ94SdZiza2wGDQmjWgy70.jpg"
  },
  {
    id: 2038585108,
    title: "S.T.A.L.K.E.R. 2: Heart of Chornobyl | PS5",
    subtitle: "حساب",
    brand: "PlayStation",
    price: 155,
    rating: "",
    badge: "",
    watermark: true,
    url: "https://l3baa.com/ar/s-t-a-l-k-e-r-2-heart-of-chornobyl/p2038585108",
    img: "https://cdn.salla.sa/wzoxV/265740b6-969f-43fc-a2d6-d48ce9e21aeb-500x500-iw11seGD3AzSY5GdgHmfRhFFZ1VzyJMVCxvWKROT.jpg"
  },
  {
    id: 614886280,
    title: "Avowed | PS5",
    subtitle: "حساب",
    brand: "PlayStation",
    price: 130,
    rating: "",
    badge: "",
    watermark: true,
    url: "https://l3baa.com/ar/avowed/p614886280",
    img: "https://cdn.salla.sa/wzoxV/c6a7dce1-c5e5-4322-af20-fa6f1c3cc28b-500x500-Tn2lMOvMlPiHwa1lrhiiwLuD6cBqwRoyeKZ1sQns.jpg"
  },
  {
    id: 1663427879,
    title: "Daymare 1998 على Ps5",
    subtitle: "حساب",
    brand: "PlayStation",
    price: 100,
    rating: "",
    badge: "",
    watermark: true,
    url: "https://l3baa.com/ar/daymare-1998-على-ps5/p1663427879",
    img: "https://cdn.salla.sa/wzoxV/d46cec28-3d09-4bf0-bd3e-b9151fa2601a-500x500-kJDSnw3WyaqVFlbhEGelwhupwBIFMP48QWDumjpo.jpg"
  }
];

const productsGrid = document.getElementById("productsGrid");
products.forEach((p) => {
  const card = document.createElement("article");
  card.className = "s-product-card";
  card.innerHTML = `
    <div class="card-img-wrap">
      <div class="card-actions">
        <button type="button" class="card-action-btn" title="إضافة للمفضلة" onclick="this.classList.toggle('active'); showToast('تم تحديث المفضلة')">♥</button>
        <a href="${p.url}" class="card-action-btn" title="معاينة سريعة">👁</a>
      </div>
      ${p.badge ? `<span class="card-promo-badge">${p.badge}</span>` : ""}
      ${p.rating ? `<span class="card-rating-badge">★ ${p.rating}</span>` : ""}
      <a href="${p.url}">
        <img class="cover" referrerpolicy="no-referrer" src="${p.img}" alt="${p.title}" loading="lazy" />
      </a>
      ${p.watermark ? `<img class="l3baa-brand-watermark" referrerpolicy="no-referrer" src="${psWatermark}" alt="" />` : ""}
    </div>
    <div class="card-content">
      <div class="card-brand">${p.brand || "&nbsp;"}</div>
      <h3 class="card-title"><a href="${p.url}">${p.title}</a></h3>
      <p class="card-subtitle">${p.subtitle || "&nbsp;"}</p>
      <div class="card-price">${p.price > 0 ? p.price + " ر.س" : ""}</div>
      <button type="button" class="btn-add-cart" onclick="addToCart('${p.title.replace(/'/g, "\\'")}', ${p.price})">
        🛍 أضف إلى السلة
      </button>
    </div>
  `;
  productsGrid.appendChild(card);
});

// Cart Management
let cart = [];

function addToCart(name, price) {
  cart.push({ name, price: Number(price || 0) });
  updateCartUI();
  showToast(`تمت إضافة "${name}" إلى السلة`);
}

function removeFromCart(index) {
  cart.splice(index, 1);
  updateCartUI();
}

function updateCartUI() {
  const totalCount = cart.length;
  const totalSum = cart.reduce((acc, item) => acc + item.price, 0);
  const formattedSum = `${totalSum.toFixed(2).replace(/\.00$/, "")} ر.س`;

  document.getElementById("cartCount").textContent = totalCount;
  document.getElementById("drawerCartCount").textContent = totalCount;
  document.getElementById("cartTotal").textContent = formattedSum;
  document.getElementById("drawerCartTotal").textContent = formattedSum;

  const listEl = document.getElementById("cartItemsList");
  if (cart.length === 0) {
    listEl.innerHTML = `<p class="empty-msg">سلة المشتريات فارغة حالياً</p>`;
    return;
  }

  listEl.innerHTML = cart
    .map(
      (item, idx) => `
      <div class="cart-item-row">
        <div>
          <div style="font-weight:600;color:#fff;">${item.name}</div>
          <div style="color:#a53cd4;font-size:0.82rem;">${item.price} ر.س</div>
        </div>
        <button type="button" class="close-btn" onclick="removeFromCart(${idx})">✕</button>
      </div>
    `
    )
    .join("");
}

// Toast Notification
let toastTimer;
function showToast(msg) {
  const el = document.getElementById("toastMsg");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2800);
}

// Drawers & Search Modal
const openDrawer = document.getElementById("openDrawer");
const closeDrawer = document.getElementById("closeDrawer");
const sideDrawer = document.getElementById("sideDrawer");
const cartDrawer = document.getElementById("cartDrawer");
const drawerBackdrop = document.getElementById("drawerBackdrop");
const searchModal = document.getElementById("searchModal");
const openSearchBtn = document.getElementById("openSearchBtn");
const searchInput = document.getElementById("searchInput");
const searchResults = document.getElementById("searchResults");

function toggleDrawer(state) {
  sideDrawer.classList.toggle("open", state);
  drawerBackdrop.classList.toggle("open", state);
}

function toggleCart(state) {
  cartDrawer.classList.toggle("open", state);
  drawerBackdrop.classList.toggle("open", state);
}

function closeModals() {
  sideDrawer.classList.remove("open");
  cartDrawer.classList.remove("open");
  searchModal.classList.remove("open");
  drawerBackdrop.classList.remove("open");
}

openDrawer.addEventListener("click", () => toggleDrawer(true));
closeDrawer.addEventListener("click", closeModals);
drawerBackdrop.addEventListener("click", closeModals);

openSearchBtn.addEventListener("click", () => {
  searchModal.classList.add("open");
  searchInput.focus();
});

searchModal.addEventListener("click", (e) => {
  if (e.target === searchModal) closeModals();
});

searchInput.addEventListener("input", (e) => {
  const q = e.target.value.trim().toLowerCase();
  if (!q) {
    searchResults.innerHTML = "";
    return;
  }
  const matches = products.filter((p) => p.title.toLowerCase().includes(q));
  if (matches.length === 0) {
    searchResults.innerHTML = `<p class="empty-msg" style="margin:1rem 0;">لا توجد نتائج مطابقة</p>`;
    return;
  }
  searchResults.innerHTML = matches
    .map(
      (p) => `
      <a href="${p.url}" class="search-res-item">
        <img referrerpolicy="no-referrer" src="${p.img}" alt="" />
        <div>
          <div style="font-weight:600;color:#fff;font-size:0.9rem;">${p.title}</div>
          <div style="color:#a53cd4;font-size:0.82rem;">${p.price > 0 ? p.price + " ر.س" : "اطلب الآن"}</div>
        </div>
      </a>
    `
    )
    .join("");
});

// Auto-cycle hero slides
setInterval(() => {
  activeGameIdx = (activeGameIdx + 1) % heroGames.length;
  renderHero();
}, 6000);

renderHero();
