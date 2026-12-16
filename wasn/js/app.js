// متجر ملك الألعاب - King Games (l3baa.com) - Interactive Storefront Script

// ==========================================
// 1. DATA & CONFIGURATION
// ==========================================
const CURRENCIES = {
  SAR: { code: 'SAR', symbol: 'ر.س', rate: 1, name: 'ريال سعودي' },
  KWD: { code: 'KWD', symbol: 'د.ك', rate: 0.082, name: 'دينار كويتي' },
  OMR: { code: 'OMR', symbol: 'ر.ع', rate: 0.103, name: 'ريال عماني' }
};

let currentCurrency = 'SAR';
let currentCategory = 'all';
let searchQuery = '';
let cart = [];

const HERO_SLIDES = [
  {
    id: 'gta6',
    badge: 'طلب مسبق · 19 نوفمبر 2026',
    platforms: 'بلايستيشن 5 · إكس بوكس Series X|S',
    title: 'Grand Theft Auto VI',
    subtitle: 'احجز نسختك الآن بأفضل سعر في الخليج مع ضمان ذهبي وتسليم فوري عند الإطلاق.',
    priceSAR: 269,
    oldPriceSAR: 319,
    gradient: 'from-amber-500/25 via-purple-900/30 to-[#0b0b0f]',
    accent: 'text-yellow-400',
    tag: 'الأكثر طلباً 🔥',
    coverText: 'GTA VI',
    coverBg: 'linear-gradient(135deg, #f59e0b 0%, #db2777 55%, #311042 100%)',
    productId: 1
  },
  {
    id: 'cod-mw4',
    badge: 'عرض حصري · تسليم فوري',
    platforms: 'PlayStation · Xbox · PC',
    title: 'Call of Duty: Modern Warfare 4',
    subtitle: 'انضم لأقوى المعارك التكتيكية عبر جميع المنصات مع تفعيل رسمي ومضمون 100%.',
    priceSAR: 229,
    oldPriceSAR: 289,
    gradient: 'from-emerald-500/20 via-slate-900/50 to-[#0b0b0f]',
    accent: 'text-emerald-400',
    tag: 'خصم 21% ⚡',
    coverText: 'MW IV',
    coverBg: 'linear-gradient(135deg, #10b981 0%, #064e3b 60%, #090d16 100%)',
    productId: 2
  },
  {
    id: 'fc27',
    badge: 'عرض خاص · نسخة الألتيميت',
    platforms: 'PS5 · PS4 · Xbox · PC',
    title: 'EA Sports FC 27',
    subtitle: 'عيش أجواء الملاعب الحقيقية مع حساب خاص أو مشترك أو كود رقمي حسب اختيارك.',
    priceSAR: 189,
    oldPriceSAR: 269,
    gradient: 'from-sky-500/25 via-indigo-950/40 to-[#0b0b0f]',
    accent: 'text-sky-400',
    tag: 'تخفيض مجنون ⚽',
    coverText: 'FC 27',
    coverBg: 'linear-gradient(135deg, #0ea5e9 0%, #1d4ed8 60%, #0f172a 100%)',
    productId: 3
  }
];

const PRODUCTS = [
  {
    id: 1,
    title: 'Grand Theft Auto VI (طلب مسبق)',
    category: 'ps',
    platformLabel: 'PS5 / Xbox Series',
    type: 'حساب خاص',
    priceSAR: 269,
    oldPriceSAR: 319,
    badge: 'طلب مسبق',
    gradient: 'linear-gradient(135deg, #f59e0b 0%, #be185d 60%, #1e1b4b 100%)',
    icon: 'fa-crown',
    description: 'نسخة الطلب المسبق الرسمية من Grand Theft Auto VI. حساب خاص بك بالكامل مع إمكانية تغيير جميع البيانات وضمان مدى الحياة.'
  },
  {
    id: 2,
    title: 'Call of Duty: Modern Warfare 4',
    category: 'ps',
    platformLabel: 'PS5 / PS4',
    type: 'حساب خاص',
    priceSAR: 229,
    oldPriceSAR: 289,
    badge: 'الأكثر مبيعاً',
    gradient: 'linear-gradient(135deg, #059669 0%, #065f46 55%, #0f172a 100%)',
    icon: 'fa-crosshairs',
    description: 'الجزء الأحدث من سلسلة كول أوف ديوتي. يدعم اللعب الجماعي والطور التعاوني والقصة باللغة العربية.'
  },
  {
    id: 3,
    title: 'EA Sports FC 27 Standard Edition',
    category: 'ps',
    platformLabel: 'PS5 / PS4',
    type: 'حساب مشترك',
    priceSAR: 119,
    oldPriceSAR: 269,
    badge: 'وفر 55%',
    gradient: 'linear-gradient(135deg, #0284c7 0%, #1e3a8a 60%, #090d16 100%)',
    icon: 'fa-futbol',
    description: 'استمتع بلعبة كرة القدم الأشهر عالمياً بحساب مشترك مضمون 100% ويعمل على حسابك الأساسي.'
  },
  {
    id: 4,
    title: 'اشتراك PlayStation Plus Extra - 12 شهر',
    category: 'subs',
    platformLabel: 'PS5 / PS4',
    type: 'تفعيل رسمي',
    priceSAR: 245,
    oldPriceSAR: 340,
    badge: 'تفعيل فوري',
    gradient: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 50%, #172554 100%)',
    icon: 'fa-plus-circle',
    description: 'مكتبة تضم أكثر من 400 لعبة من أضخم عناوين بلايستيشن بالإضافة إلى ميزة اللعب أونلاين.'
  },
  {
    id: 5,
    title: 'Xbox Game Pass Ultimate - 3 أشهر',
    category: 'subs',
    platformLabel: 'Xbox & PC',
    type: 'كود رقمي',
    priceSAR: 89,
    oldPriceSAR: 149,
    badge: 'كود عالمي',
    gradient: 'linear-gradient(135deg, #16a34a 0%, #15803d 55%, #052e16 100%)',
    icon: 'fa-gamepad',
    description: 'كود رقمي رسمي يُفعّل مباشرة على حسابك الشخصي ويمنحك مئات الألعاب على الإكس بوكس والـ PC و EA Play.'
  },
  {
    id: 6,
    title: 'Forza Horizon 5 Premium Edition',
    category: 'xbox',
    platformLabel: 'Xbox Series / PC',
    type: 'كود رقمي',
    priceSAR: 135,
    oldPriceSAR: 249,
    badge: 'شامل الإضافات',
    gradient: 'linear-gradient(135deg, #ea580c 0%, #9a3412 55%, #1c1917 100%)',
    icon: 'fa-car-side',
    description: 'النسخة الكاملة مع جميع توسعات السيارات والخرائط، كود رقمي رسمي لحسابك الشخصي.'
  },
  {
    id: 7,
    title: 'Black Myth: Wukong (Steam)',
    category: 'pc',
    platformLabel: 'PC · Steam',
    type: 'حساب خاص',
    priceSAR: 149,
    oldPriceSAR: 219,
    badge: 'PC أونلاين',
    gradient: 'linear-gradient(135deg, #d97706 0%, #78350f 60%, #18181b 100%)',
    icon: 'fa-dragon',
    description: 'حساب ستيم خاص باللعبة بالكامل مع إمكانية تغيير الإيميل وكلمة المرور واللعب أونلاين وأوفلاين.'
  },
  {
    id: 8,
    title: 'بكج ألعاب Steam الأوفلاين (25 لعبة)',
    category: 'pc',
    platformLabel: 'PC · Steam Offline',
    type: 'بكج توفير',
    priceSAR: 49,
    oldPriceSAR: 199,
    badge: 'أقوى عرض PC',
    gradient: 'linear-gradient(135deg, #7c3aed 0%, #4c1d95 60%, #0f172a 100%)',
    icon: 'fa-layer-group',
    description: 'أضخم 25 لعبة قصة على ستيم في بكج واحد بسعر رمزي! يشمل Red Dead 2 و Cyberpunk 2077 و Elden Ring والمزيد.'
  },
  {
    id: 9,
    title: 'يد تحكم DualSense Wireless - أسود منتصف الليل',
    category: 'hardware',
    platformLabel: 'PlayStation 5 / PC',
    type: 'أصلي بضمان الوكيل',
    priceSAR: 259,
    oldPriceSAR: 319,
    badge: 'شحن سريع',
    gradient: 'linear-gradient(135deg, #334155 0%, #1e293b 60%, #090d16 100%)',
    icon: 'fa-gamepad',
    description: 'يد تحكم بلايستيشن 5 الأصلية مع ردود الفعل اللمسية والمحفزات التكيفية وضمان سنتين.'
  },
  {
    id: 10,
    title: 'سماعة قيمنق احترافية HyperX Cloud III',
    category: 'hardware',
    platformLabel: 'PC / PS5 / Xbox',
    type: 'إكسسوارات قيمنق',
    priceSAR: 329,
    oldPriceSAR: 399,
    badge: 'محيطية 7.1',
    gradient: 'linear-gradient(135deg, #dc2626 0%, #7f1d1d 60%, #090d16 100%)',
    icon: 'fa-headset',
    description: 'صوت محيطي فائق الدقة مع مايكروفون عازل للضوضاء ووسائد مريحة لجلسات اللعب الطويلة.'
  },
  {
    id: 11,
    title: 'ماوس قيمنق لاسلكي فائق الخفة Pro X',
    category: 'hardware',
    platformLabel: 'PC Gaming',
    type: 'إكسسوارات قيمنق',
    priceSAR: 215,
    oldPriceSAR: 279,
    badge: '25K DPI',
    gradient: 'linear-gradient(135deg, #0891b2 0%, #164e63 60%, #090d16 100%)',
    icon: 'fa-computer-mouse',
    description: 'استجابة فورية 1ms ووزن 60 جرام فقط، مثالي لألعاب الشوتر التنافسية.'
  },
  {
    id: 12,
    title: 'اشتراك Ubisoft+ Premium - شهر كامل',
    category: 'subs',
    platformLabel: 'Xbox / PC',
    type: 'تفعيل رسمي',
    priceSAR: 55,
    oldPriceSAR: 79,
    badge: 'تسليم فوري',
    gradient: 'linear-gradient(135deg, #4f46e5 0%, #312e81 60%, #090d16 100%)',
    icon: 'fa-shield-halved',
    description: 'العب أحدث إصدارات يوبيسوفت من اليوم الأول مع جميع الإضافات والمكافآت.'
  }
];

const FAQS = [
  {
    q: 'هل الحساب مضمون؟',
    a: 'نعم، جميع الحسابات مضمونة، ونعوّضك فورًا عند حدوث أي مشكلة، بشرط الالتزام بالشروط المذكورة عند شراء المنتج.'
  },
  {
    q: 'هل الألعاب رسمية أم مكرّكة؟',
    a: 'جميع الألعاب والاشتراكات رسمية ومشتراة من مصادرها، ولا نبيع أي حساب مكرّك أو غير رسمي.'
  },
  {
    q: 'هل يمكن إلغاء الطلب أو استبداله؟',
    a: 'جميع منتجاتنا رقمية، لذلك لا يمكن إلغاء الطلب أو استبداله بعد استلام البيانات، حتى لو كان الطلب بالخطأ.'
  },
  {
    q: 'ما الفرق بين الحساب الخاص والحساب المشترك والكود الرقمي؟',
    a: '• حساب خاص: حساب جاهز فيه اللعبة، لك وحدك ولا يشاركك فيه أحد.
• حساب مشترك: حساب يُباع لأكثر من شخص، بطريقة لا تتعارض مع استخدام أي منهم.
• كود رقمي: كود تفعيل تضيف به اللعبة على حسابك الشخصي.'
  },
  {
    q: 'ماذا يحدث عند مخالفة الشروط؟',
    a: 'يُلغى الحساب ولا يحق لك التعويض.'
  }
];

const REVIEWS = [
  { name: 'عبدالرحمن الغامدي', text: 'اسرععع متجر طلبت منه الساعه ٣ الليل ورد على طول واعطاني الحساب ، اهنيكم على سرعه التعامل واللباقه 🤍.', tag: 'طلب فجر 3:00 ص' },
  { name: 'تركي', text: 'تسليم فوري والخدمة جباره انصح الكل بالتعامل معهم', tag: 'عميل موثق' },
  { name: 'شذا', text: 'تم تفعيل البلس في نفس اليوم كما موضح في الوصف. موثوقيين.', tag: 'اشتراك PS Plus' },
  { name: 'علي صبياني سيف', text: 'موثوق و انصح فيه و ما يحتاج تخاف و انت تشتري 👍🏼', tag: 'عميل موثق' },
  { name: 'سليمان المهيني', text: 'رائع جدا و سريعين ماشاءالله🙏🏻.', tag: 'عميل موثق' },
  { name: 'Mohamed', text: 'Helpful customer service team , trustful and credible', tag: 'Verified Buyer' },
  { name: 'عبدالله صهلولي', text: 'أسطوري بمعنى الكلمه', tag: 'عميل موثق' },
  { name: 'Feras Ss', text: 'انصحكم في المتجر وخدمه العملاء متجاوبين', tag: 'عميل موثق' }
];

// ==========================================
// 2. CURRENCY & FORMATTING HELPERS
// ==========================================
function formatPrice(priceInSAR) {
  const cur = CURRENCIES[currentCurrency];
  const converted = priceInSAR * cur.rate;
  const formatted = currentCurrency === 'SAR'
    ? Math.round(converted).toString()
    : converted.toFixed(2);
  return `${formatted} ${cur.symbol}`;
}

function setCurrency(code) {
  if (!CURRENCIES[code]) return;
  currentCurrency = code;

  document.querySelectorAll('.currency-label').forEach(el => {
    el.textContent = CURRENCIES[code].name;
  });

  document.querySelectorAll('.currency-btn').forEach(btn => {
    const isSelected = btn.dataset.currency === code;
    btn.classList.toggle('border-yellow-400', isSelected);
    btn.classList.toggle('bg-yellow-400/15', isSelected);
    btn.classList.toggle('text-yellow-400', isSelected);
    btn.classList.toggle('border-white/10', !isSelected);
  });

  renderHeroSlide();
  renderProducts();
  renderCart();
  showToast(`تم تغيير العملة إلى ${CURRENCIES[code].name}`);
}

// ==========================================
// 3. HERO SLIDER
// ==========================================
let currentSlideIndex = 0;
let slideInterval;

function renderHeroSlide() {
  const slide = HERO_SLIDES[currentSlideIndex];
  const container = document.getElementById('hero-content');
  if (!container) return;

  container.innerHTML = `
    <div class="grid lg:grid-cols-12 gap-8 items-center">
      <div class="lg:col-span-7 space-y-5 text-right">
        <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-yellow-400/15 border border-yellow-400/30 text-yellow-400 text-xs sm:text-sm font-bold">
          <span class="w-2 h-2 rounded-full bg-yellow-400 animate-ping"></span>
          <span>${slide.badge}</span>
        </div>
        <div class="text-xs sm:text-sm text-slate-400 font-semibold">
          <i class="fa-solid fa-gamepad text-yellow-400 ml-1"></i> ${slide.platforms}
        </div>
        <h1 class="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight" dir="ltr">
          ${slide.title}
        </h1>
        <p class="text-slate-300 text-sm sm:text-lg max-w-2xl leading-relaxed">
          ${slide.subtitle}
        </p>
        <div class="flex flex-wrap items-center gap-4 pt-2">
          <button onclick="addToCart(${slide.productId})" class="px-7 py-3.5 rounded-xl bg-yellow-400 hover:bg-yellow-300 text-slate-950 font-black text-base transition shadow-lg shadow-yellow-400/20 flex items-center gap-2 cursor-pointer">
            <i class="fa-solid fa-cart-plus"></i>
            <span>أضف للسلة — ${formatPrice(slide.priceSAR)}</span>
          </button>
          <button onclick="openProductModal(${slide.productId})" class="px-6 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-white font-bold text-sm sm:text-base transition cursor-pointer">
            تفاصيل النسخة
          </button>
        </div>
        <div class="flex items-center gap-3 pt-2 text-xs text-slate-400">
          <span class="px-2.5 py-1 rounded bg-emerald-500/15 text-emerald-300 font-bold border border-emerald-500/25">تمارا</span>
          <span>أو قسّمها على 4 دفعات بقيمة <strong class="text-white">${formatPrice(slide.priceSAR / 4)}</strong> بدون فوائد</span>
        </div>
      </div>

      <div class="lg:col-span-5 flex justify-center">
        <div class="relative w-full max-w-sm aspect-[4/3] rounded-2xl p-6 flex flex-col justify-between border border-white/15 shadow-2xl overflow-hidden group" style="background: ${slide.coverBg}">
          <div class="absolute -left-10 -bottom-10 w-44 h-44 rounded-full bg-white/10 blur-2xl"></div>
          <div class="flex items-center justify-between z-10">
            <span class="px-3 py-1 rounded-lg bg-black/50 backdrop-blur text-yellow-400 text-xs font-extrabold border border-white/10">
              ${slide.tag}
            </span>
            <span class="text-xs font-bold text-white/80 bg-black/40 px-2.5 py-1 rounded-lg">KING GAMES</span>
          </div>
          <div class="my-auto text-center z-10">
            <div class="text-5xl sm:text-6xl font-black text-white tracking-wider drop-shadow-lg" dir="ltr">${slide.coverText}</div>
            <div class="text-xs text-white/80 mt-2 font-semibold">${slide.platforms}</div>
          </div>
          <div class="flex items-center justify-between z-10 bg-black/45 backdrop-blur-md rounded-xl p-3 border border-white/10">
            <div>
              <div class="text-[11px] text-slate-300">السعر الحصري</div>
              <div class="text-lg font-black text-yellow-400">${formatPrice(slide.priceSAR)}</div>
            </div>
            <div class="text-left">
              <div class="text-[11px] text-slate-400 line-through">${formatPrice(slide.oldPriceSAR)}</div>
              <div class="text-xs text-emerald-400 font-bold">تسليم فوري ⚡</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  document.querySelectorAll('.hero-dot').forEach((dot, idx) => {
    dot.classList.toggle('w-8', idx === currentSlideIndex);
    dot.classList.toggle('bg-yellow-400', idx === currentSlideIndex);
    dot.classList.toggle('w-2.5', idx !== currentSlideIndex);
    dot.classList.toggle('bg-white/30', idx !== currentSlideIndex);
  });
}

function goToSlide(index) {
  currentSlideIndex = (index + HERO_SLIDES.length) % HERO_SLIDES.length;
  renderHeroSlide();
  resetSlideTimer();
}

function nextSlide() { goToSlide(currentSlideIndex + 1); }
function prevSlide() { goToSlide(currentSlideIndex - 1); }

function resetSlideTimer() {
  clearInterval(slideInterval);
  slideInterval = setInterval(nextSlide, 6000);
}

// ==========================================
// 4. COUNTDOWN TIMER (Tamara / Flash Offer)
// ==========================================
function startCountdown() {
  let totalSeconds = (1 * 86400) + (14 * 3600) + (38 * 60) + 45;
  const elDays = document.getElementById('cd-days');
  const elHours = document.getElementById('cd-hours');
  const elMins = document.getElementById('cd-mins');
  const elSecs = document.getElementById('cd-secs');

  function update() {
    if (totalSeconds <= 0) totalSeconds = 86400;
    const d = Math.floor(totalSeconds / 86400);
    const h = Math.floor((totalSeconds % 86400) / 3600);
    const m = Math.floor((totalSeconds % 3600) / 60);
    const s = totalSeconds % 60;

    if (elDays) elDays.textContent = String(d).padStart(2, '0');
    if (elHours) elHours.textContent = String(h).padStart(2, '0');
    if (elMins) elMins.textContent = String(m).padStart(2, '0');
    if (elSecs) elSecs.textContent = String(s).padStart(2, '0');
    totalSeconds--;
  }
  update();
  setInterval(update, 1000);
}

// ==========================================
// 5. PRODUCTS & FILTERING
// ==========================================
function filterCategory(category) {
  currentCategory = category;
  document.querySelectorAll('.cat-tab').forEach(btn => {
    const active = btn.dataset.cat === category;
    btn.classList.toggle('bg-yellow-400', active);
    btn.classList.toggle('text-slate-950', active);
    btn.classList.toggle('font-black', active);
    btn.classList.toggle('bg-[#14141c]', !active);
    btn.classList.toggle('text-slate-300', !active);
    btn.classList.toggle('border-yellow-400', active);
  });
  renderProducts();
}

function handleSearch(val) {
  searchQuery = val.trim().toLowerCase();
  renderProducts();
}

function renderProducts() {
  const grid = document.getElementById('products-grid');
  const emptyState = document.getElementById('products-empty');
  if (!grid) return;

  const filtered = PRODUCTS.filter(p => {
    const matchCat = currentCategory === 'all' || p.category === currentCategory;
    const matchSearch = !searchQuery ||
      p.title.toLowerCase().includes(searchQuery) ||
      p.platformLabel.toLowerCase().includes(searchQuery) ||
      p.type.toLowerCase().includes(searchQuery);
    return matchCat && matchSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = '';
    emptyState.classList.remove('hidden');
    return;
  }

  emptyState.classList.add('hidden');
  grid.innerHTML = filtered.map(product => `
    <div class="game-card bg-[#14141c] border border-white/10 rounded-2xl overflow-hidden flex flex-col justify-between">
      <div>
        <div onclick="openProductModal(${product.id})" class="relative h-44 p-4 flex flex-col justify-between cursor-pointer overflow-hidden group" style="background: ${product.gradient}">
          <div class="flex items-center justify-between z-10">
            <span class="px-2.5 py-1 rounded-lg bg-black/60 backdrop-blur text-yellow-400 text-[11px] font-extrabold border border-white/10">
              ${product.badge}
            </span>
            <span class="px-2.5 py-1 rounded-lg bg-white/15 backdrop-blur text-white text-[11px] font-bold">
              ${product.type}
            </span>
          </div>
          <div class="my-auto text-center z-10 transform group-hover:scale-110 transition duration-300">
            <i class="fa-solid ${product.icon} text-4xl text-white/90 drop-shadow-md"></i>
          </div>
          <div class="z-10 flex items-center justify-between text-[11px] text-white/85 font-semibold bg-black/40 px-2.5 py-1 rounded-lg">
            <span>${product.platformLabel}</span>
            <span>معاينة <i class="fa-solid fa-eye mr-1"></i></span>
          </div>
        </div>

        <div class="p-4 pb-2">
          <div class="text-[11px] text-yellow-400/90 font-bold mb-1">متجر ملك الألعاب</div>
          <h3 onclick="openProductModal(${product.id})" class="font-bold text-white text-base leading-snug hover:text-yellow-400 transition cursor-pointer line-clamp-2 min-h-[2.75rem]">
            ${product.title}
          </h3>
        </div>
      </div>

      <div class="p-4 pt-2 space-y-3">
        <div class="flex items-baseline justify-between border-t border-white/5 pt-3">
          <div>
            <div class="text-lg font-black text-yellow-400">${formatPrice(product.priceSAR)}</div>
            <div class="text-xs text-slate-500 line-through">${formatPrice(product.oldPriceSAR)}</div>
          </div>
          <div class="text-left">
            <span class="inline-block text-[10px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-bold">
              تمارا: ${formatPrice(product.priceSAR / 4)} × 4
            </span>
          </div>
        </div>

        <button onclick="addToCart(${product.id})" class="w-full py-2.5 px-4 rounded-xl bg-white/5 hover:bg-yellow-400 text-white hover:text-slate-950 border border-white/10 hover:border-yellow-400 font-bold text-sm transition flex items-center justify-center gap-2 cursor-pointer">
          <i class="fa-solid fa-bag-shopping"></i>
          <span>أضف للسلة</span>
        </button>
      </div>
    </div>
  `).join('');
}

// ==========================================
// 6. PRODUCT QUICK VIEW MODAL
// ==========================================
function openProductModal(id) {
  const product = PRODUCTS.find(p => p.id === id);
  if (!product) return;

  const modal = document.getElementById('product-modal');
  const body = document.getElementById('product-modal-body');

  body.innerHTML = `
    <div class="h-48 rounded-xl p-5 flex flex-col justify-between mb-5 relative overflow-hidden" style="background: ${product.gradient}">
      <div class="flex justify-between items-center z-10">
        <span class="px-3 py-1 rounded-lg bg-black/60 text-yellow-400 text-xs font-bold">${product.badge}</span>
        <span class="px-3 py-1 rounded-lg bg-white/15 text-white text-xs font-bold">${product.platformLabel}</span>
      </div>
      <div class="text-center my-auto z-10">
        <i class="fa-solid ${product.icon} text-5xl text-white"></i>
      </div>
      <div class="text-xs text-white/90 bg-black/45 px-3 py-1.5 rounded-lg w-fit z-10 font-bold">
        نوع المنتج: ${product.type}
      </div>
    </div>

    <h3 class="text-xl font-black text-white mb-2">${product.title}</h3>
    <p class="text-slate-300 text-sm leading-relaxed mb-4">${product.description}</p>

    <div class="bg-[#0b0b0f] border border-white/10 rounded-xl p-3.5 mb-5 space-y-2 text-xs text-slate-300">
      <div class="flex items-center gap-2 text-emerald-400 font-bold">
        <i class="fa-solid fa-circle-check"></i>
        <span>تسليم فوري ومضمون 100% من متجر ملك الألعاب</span>
      </div>
      <div class="flex items-center gap-2">
        <i class="fa-solid fa-shield-halved text-yellow-400"></i>
        <span>يشمل الضمان الذهبي والتعويض الفوري عند الالتزام بالشروط.</span>
      </div>
    </div>

    <div class="flex items-center justify-between gap-4">
      <div>
        <div class="text-xs text-slate-400">السعر النهائي</div>
        <div class="text-2xl font-black text-yellow-400">${formatPrice(product.priceSAR)}</div>
      </div>
      <button onclick="addToCart(${product.id}); closeModal('product-modal')" class="flex-1 py-3.5 px-6 rounded-xl bg-yellow-400 hover:bg-yellow-300 text-slate-950 font-black text-sm transition flex items-center justify-center gap-2 cursor-pointer">
        <i class="fa-solid fa-cart-plus"></i>
        <span>إضافة إلى السلة</span>
      </button>
    </div>
  `;

  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

// ==========================================
// 7. SHOPPING CART & TAMARA SPLIT
// ==========================================
function addToCart(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  renderCart();
  showToast(`تمت إضافة "${product.title}" إلى السلة`);
}

function updateQty(productId, delta) {
  const idx = cart.findIndex(item => item.id === productId);
  if (idx === -1) return;

  cart[idx].qty += delta;
  if (cart[idx].qty <= 0) {
    cart.splice(idx, 1);
  }
  renderCart();
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  renderCart();
}

function renderCart() {
  const itemsContainer = document.getElementById('cart-items');
  const countBadges = document.querySelectorAll('.cart-count');
  const subtotalEl = document.getElementById('cart-subtotal');
  const tamaraEl = document.getElementById('cart-tamara');
  const footerEl = document.getElementById('cart-footer');

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalSAR = cart.reduce((sum, item) => sum + (item.priceSAR * item.qty), 0);

  countBadges.forEach(b => {
    b.textContent = totalItems;
    b.classList.toggle('hidden', totalItems === 0);
  });

  if (cart.length === 0) {
    itemsContainer.innerHTML = `
      <div class="text-center py-16 space-y-4">
        <div class="w-16 h-16 rounded-full bg-white/5 mx-auto flex items-center justify-center text-slate-500 text-2xl">
          <i class="fa-solid fa-bag-shopping"></i>
        </div>
        <div class="text-slate-300 font-bold">سلة التسوق فارغة حالياً</div>
        <p class="text-xs text-slate-500 max-w-xs mx-auto">تصفح أحدث ألعاب PlayStation و Xbox و PC والاشتراكات بأفضل الأسعار.</p>
        <button onclick="toggleCart(false)" class="px-5 py-2.5 rounded-xl bg-yellow-400 text-slate-950 font-bold text-xs cursor-pointer">
          ابدأ التسوق الآن
        </button>
      </div>
    `;
    footerEl.classList.add('hidden');
    return;
  }

  footerEl.classList.remove('hidden');
  itemsContainer.innerHTML = cart.map(item => `
    <div class="flex items-center gap-3 p-3 rounded-xl bg-[#0b0b0f] border border-white/10">
      <div class="w-14 h-14 rounded-lg flex items-center justify-center shrink-0" style="background: ${item.gradient}">
        <i class="fa-solid ${item.icon} text-white text-lg"></i>
      </div>
      <div class="flex-1 min-w-0">
        <div class="text-xs font-bold text-white truncate">${item.title}</div>
        <div class="text-[11px] text-slate-400 mt-0.5">${item.type}</div>
        <div class="text-sm font-black text-yellow-400 mt-1">${formatPrice(item.priceSAR * item.qty)}</div>
      </div>
      <div class="flex flex-col items-end gap-2">
        <button onclick="removeFromCart(${item.id})" class="text-slate-500 hover:text-rose-400 text-xs cursor-pointer" title="حذف">
          <i class="fa-solid fa-trash-can"></i>
        </button>
        <div class="flex items-center gap-2 bg-[#14141c] rounded-lg px-2 py-1 border border-white/10">
          <button onclick="updateQty(${item.id}, 1)" class="text-xs text-yellow-400 font-bold cursor-pointer">+</button>
          <span class="text-xs font-bold w-4 text-center">${item.qty}</span>
          <button onclick="updateQty(${item.id}, -1)" class="text-xs text-slate-400 font-bold cursor-pointer">-</button>
        </div>
      </div>
    </div>
  `).join('');

  subtotalEl.textContent = formatPrice(totalSAR);
  tamaraEl.textContent = formatPrice(totalSAR / 4);
}

function toggleCart(forceState) {
  const drawer = document.getElementById('cart-drawer');
  const backdrop = document.getElementById('cart-backdrop');
  const isOpen = typeof forceState === 'boolean' ? forceState : drawer.classList.contains('translate-x-[-100%]');

  if (isOpen) {
    backdrop.classList.remove('hidden');
    drawer.classList.remove('translate-x-[-100%]');
  } else {
    backdrop.classList.add('hidden');
    drawer.classList.add('translate-x-[-100%]');
  }
}

function checkoutOrder() {
  const phoneInput = document.getElementById('checkout-whatsapp');
  const phone = phoneInput ? phoneInput.value.trim() : '';
  if (!phone) {
    showToast('يرجى إدخال رقم الواتساب لاستلام بيانات الطلب فوراً', 'warning');
    if (phoneInput) phoneInput.focus();
    return;
  }

  cart = [];
  renderCart();
  toggleCart(false);
  showToast('تم استلام طلبك بنجاح! سيتم إرسال البيانات عبر الواتساب خلال لحظات 🎮');
}

// ==========================================
// 8. FAQ & REVIEWS & MODALS
// ==========================================
function renderFAQs() {
  const container = document.getElementById('faq-list');
  if (!container) return;

  container.innerHTML = FAQS.map((item, index) => `
    <div class="accordion-item bg-[#14141c] border border-white/10 rounded-2xl overflow-hidden ${index === 0 ? 'active' : ''}">
      <button onclick="toggleAccordion(this)" class="w-full p-5 text-right flex items-center justify-between gap-4 hover:bg-white/[0.02] transition cursor-pointer">
        <span class="font-bold text-white text-sm sm:text-base">${item.q}</span>
        <i class="fa-solid fa-chevron-down accordion-icon text-yellow-400 text-sm transition-transform duration-300"></i>
      </button>
      <div class="accordion-content px-5 text-slate-300 text-sm leading-relaxed whitespace-pre-line">
        <div class="pb-5 border-t border-white/5 pt-3">${item.a}</div>
      </div>
    </div>
  `).join('');
}

function toggleAccordion(btn) {
  const item = btn.closest('.accordion-item');
  item.classList.toggle('active');
}

function renderReviews() {
  const container = document.getElementById('reviews-grid');
  if (!container) return;

  container.innerHTML = REVIEWS.map(rev => `
    <div class="bg-[#14141c] border border-white/10 rounded-2xl p-5 flex flex-col justify-between gap-4 hover:border-yellow-400/30 transition">
      <div>
        <div class="flex items-center justify-between mb-3">
          <div class="flex items-center gap-1 text-yellow-400 text-xs">
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
          </div>
          <span class="text-[11px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-semibold">
            <i class="fa-solid fa-check-circle ml-1"></i>${rev.tag}
          </span>
        </div>
        <p class="text-slate-200 text-sm leading-relaxed">"${rev.text}"</p>
      </div>
      <div class="flex items-center gap-3 pt-3 border-t border-white/5">
        <div class="w-9 h-9 rounded-full bg-yellow-400/15 text-yellow-400 font-black text-sm flex items-center justify-center">
          ${rev.name.charAt(0)}
        </div>
        <div>
          <div class="text-xs font-bold text-white">${rev.name}</div>
          <div class="text-[10px] text-slate-500">تقييم 5/5 · متجر ملك الألعاب</div>
        </div>
      </div>
    </div>
  `).join('');
}

function openModal(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.remove('hidden');
  el.classList.add('flex');
}

function closeModal(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.add('hidden');
  el.classList.remove('flex');
}

function toggleMobileMenu(show) {
  const menu = document.getElementById('mobile-menu');
  if (!menu) return;
  if (show) {
    menu.classList.remove('hidden');
  } else {
    menu.classList.add('hidden');
  }
}

function submitGameRequest(e) {
  e.preventDefault();
  const gameName = document.getElementById('req-game-name').value.trim();
  const platform = document.getElementById('req-platform').value;
  if (!gameName) return;

  e.target.reset();
  closeModal('request-modal');
  showToast(`تم إرسال طلب توفير "${gameName}" (${platform}) لفريق ملك الألعاب!`);
}

// ==========================================
// 9. TOAST NOTIFICATIONS & KONAMI EASTER EGG
// ==========================================
function showToast(message, type = 'success') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  const borderClass = type === 'warning' ? 'border-amber-500/50 text-amber-200' : 'border-yellow-400/50 text-white';
  toast.className = `toast-enter bg-[#1c1c26] border ${borderClass} px-4 py-3 rounded-xl shadow-2xl flex items-center gap-3 text-xs sm:text-sm font-bold max-w-sm`;
  toast.innerHTML = `
    <i class="fa-solid ${type === 'warning' ? 'fa-circle-exclamation text-amber-400' : 'fa-circle-check text-yellow-400'} text-base"></i>
    <span>${message}</span>
  `;

  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transition = 'opacity 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3400);
}

// Konami Code Easter Egg (↑↑↓↓←→←→BA) matching site's header motif ↑↑↓↓←→●●●●LEVEL UP
const KONAMI_SEQ = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
let konamiBuffer = [];
document.addEventListener('keydown', (e) => {
  konamiBuffer.push(e.key);
  konamiBuffer = konamiBuffer.slice(-KONAMI_SEQ.length);
  if (konamiBuffer.join(',').toLowerCase() === KONAMI_SEQ.join(',').toLowerCase()) {
    document.body.classList.add('konami-active');
    showToast('LEVEL UP! ↑↑↓↓←→●●●● كود الخصم السري: KING15 (خصم 15%)');
  }
});

// ==========================================
// 10. INITIALIZATION
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  renderHeroSlide();
  resetSlideTimer();
  startCountdown();
  renderProducts();
  renderFAQs();
  renderReviews();
  renderCart();
});
