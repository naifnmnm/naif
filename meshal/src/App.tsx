import React, { useState, useEffect } from "react";
import { 
  Gamepad2, Search, ShoppingCart, Heart, User, Sparkles, 
  Star, Download, ShieldCheck, Zap, ArrowRight, X, CheckCircle, 
  Filter, Tag, Flame, Gift, CreditCard, ExternalLink, Menu, Lock, Key, LogOut, ShieldAlert, Plus, Trash2
} from "lucide-react";
import { supabase } from "./lib/supabase";

interface GameAccount {
  id: string;
  title: string;
  platform: "Steam" | "Epic Games" | "PlayStation" | "Valorant" | "Xbox";
  category: string;
  price: number;
  originalPrice: number;
  rating: number;
  reviewsCount: number;
  image: string;
  description: string;
  features: string[];
  warranty: string;
  deliveryTime: string;
  isHot?: boolean;
}

const getAssetPath = (path: string) => {
  const cleanPath = path.startsWith('/') ? path.slice(1) : path;
  const base = import.meta.env.BASE_URL || './';
  return `${base.endsWith('/') ? base : base + '/'}${cleanPath}`;
};

const PLATFORM_IMAGES: Record<GameAccount["platform"], string> = {
  "Steam": "src/assets/images/account_steam_bundle_1797403425313.jpg",
  "Epic Games": "src/assets/images/account_epic_fortnite_1797403426285.jpg",
  "PlayStation": "src/assets/images/account_playstation_plus_1797403427243.jpg",
  "Valorant": "src/assets/images/account_valors_skins_1797403424298.jpg",
  "Xbox": "src/assets/images/game_cyberpunk_1797403284460.jpg",
};

const loadStored = <T,>(key: string, fallback: T): T => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
};

const INITIAL_ACCOUNTS: GameAccount[] = [
  {
    id: "acc-1",
    title: "حساب ستيم فاخر - يضم أكثر من 50 لعبة كبرى",
    platform: "Steam",
    category: "حسابات ستيم",
    price: 249.99,
    originalPrice: 599.99,
    rating: 4.9,
    reviewsCount: 1840,
    image: "src/assets/images/account_steam_bundle_1797403425313.jpg",
    description: "حساب ستيم رسمي بمستوى عالٍ يضم مكتبة عملاقة تحتوي على أحدث وأقوى الألعاب (Elden Ring, Cyberpunk, God of War وغيرها الكثير). قابل لتغيير البريد وكلمة المرور بالكامل.",
    features: ["+50 لعبة أصلية في المكتبة", "قابل لتغيير البريد والإيميل الأساسي", "الحساب نظيف وخالي من أي حظر (VAC Clean)", "جاهز للعب الفوري اونلاين"],
    warranty: "ضمان ذهبي شامل مدى الحياة",
    deliveryTime: "تسليم فوري تلقائي بعد الدفع",
    isHot: true
  },
  {
    id: "acc-2",
    title: "حساب فورتنايت أسطوري - سكنات نادرة وسيزونات قديمة",
    platform: "Epic Games",
    category: "حسابات إيبك غيمز",
    price: 189.99,
    originalPrice: 399.99,
    rating: 4.8,
    reviewsCount: 2310,
    image: "src/assets/images/account_epic_fortnite_1797403426285.jpg",
    description: "حساب إيبك غيمز يحتوي على فورتنايت بسكنات نادرة جداً (Black Knight, Ikonik, Galaxy) مع رقصات حصرية وربط كامل لجميع المنصات (PC, PSN, Xbox).",
    features: ["أكثر من 150 سكن نادر حصري", "السيزون الأول والثاني مكتمل", "يدعم البلايستيشن والإكس بوكس والبي سي", "إمكانية تغيير البريد الإلكتروني"],
    warranty: "ضمان استبدال فورى لمدة سنة",
    deliveryTime: "تسليم فوري تلقائي بعد الدفع",
    isHot: true
  },
  {
    id: "acc-3",
    title: "حساب GTA V Online - أموال طائلة وسيارات خارقة",
    platform: "Epic Games",
    category: "حسابات إيبك غيمز",
    price: 89.99,
    originalPrice: 199.99,
    rating: 4.7,
    reviewsCount: 1150,
    image: "src/assets/images/account_gta_v_1797403425251.jpg",
    description: "حساب جاتا 5 أونلاين جاهز ومميز برصيد بنكي ضخم يتجاوز 180 مليون دولار، مع كراج مليء بالسيارات الفاخرة والمقرات الإجرامية.",
    features: ["رصيد 180,000,000$ في البنك", "مستوى مرتفع (Rank 435)", "جميع المقرات والمشاريع مفتوحة", "تسليم فوري وآمن 100%"],
    warranty: "ضمان شامل ضد السحب",
    deliveryTime: "تسليم فوري تلقائي بعد الدفع",
    isHot: true
  },
  {
    id: "acc-4",
    title: "حساب فالورانت رتبة ريديانت (Radiant) مع سكنات نادرة",
    platform: "Valorant",
    category: "حسابات ريوت",
    price: 349.99,
    originalPrice: 650.00,
    rating: 4.9,
    reviewsCount: 820,
    image: "src/assets/images/account_valors_skins_1797403424298.jpg",
    description: "حساب فالورانت أوروبي مصنف في أعلى رتبة (Radiant) مع مجموعة أسلحة وسكنات مطورة بالكامل (Prime, Reaver, Kuronami).",
    features: ["رتبة ريديانت (Radiant / Top 500)", "سكنات قيمة مطورة بالكامل", "سيرفر أوروبي EU1", "قابل لتغيير الايميل وكلمة السر"],
    warranty: "ضمان ذهبي مدى الحياة",
    deliveryTime: "تسليم فوري تلقائي بعد الدفع",
    isHot: true
  },
  {
    id: "acc-5",
    title: "حساب بلايستيشن بلس وفري كولكشن - 25 لعبة حصرية",
    platform: "PlayStation",
    category: "حسابات بلايستيشن",
    price: 149.99,
    originalPrice: 299.99,
    rating: 4.8,
    reviewsCount: 1540,
    image: "src/assets/images/account_playstation_plus_1797403427243.jpg",
    description: "حساب PSN يضم باقة من أروع ألعاب حصريات سوني (God of War Ragnarok, Spider-Man 2, Last of Us Part I) مع تروفيز وليل مستويات مرتفع.",
    features: ["25 لعبة بلايستيشن حصرية في المكتبة", "اشتراك بلس ساري المفعول", "إمكانية التفعيل كحساب رئيسي", "تسليم بيانات الحساب فوراً"],
    warranty: "ضمان شامل طوال فترة الاشتراك",
    deliveryTime: "تسليم فوري تلقائي بعد الدفع",
    isHot: false
  }
];

export default function App() {
  const [selectedPlatform, setSelectedPlatform] = useState<string>("الكل");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [accounts, setAccounts] = useState<GameAccount[]>(() => loadStored("nexus_accounts_v1", INITIAL_ACCOUNTS));
  const [cart, setCart] = useState<GameAccount[]>(() => loadStored("nexus_cart_v1", []));
  const [wishlist, setWishlist] = useState<string[]>(() => loadStored("nexus_wishlist_v1", []));
  const [selectedAccount, setSelectedAccount] = useState<GameAccount | null>(null);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState<boolean>(false);
  const [authError, setAuthError] = useState<string>("");
  const [isAiModalOpen, setIsAiModalOpen] = useState<boolean>(false);
  const [aiQuery, setAiQuery] = useState<string>("");
  const [aiLoading, setAiLoading] = useState<boolean>(false);
  const [aiResponse, setAiResponse] = useState<string>("");
  const [checkoutComplete, setCheckoutComplete] = useState<boolean>(false);
  
  // Admin & User state
  const [user, setUser] = useState<{ name: string; email: string; avatar: string } | null>(null);
  const [customerName, setCustomerName] = useState<string>("");
  const [customerPhone, setCustomerPhone] = useState<string>("");
  const [activeTab, setActiveTab] = useState<"home" | "store" | "wishlist" | "admin">("home");

  // New Account form state for Admin
  const [newTitle, setNewTitle] = useState("");
  const [newPlatform, setNewPlatform] = useState<"Steam" | "Epic Games" | "PlayStation" | "Valorant" | "Xbox">("Steam");
  const [newPrice, setNewPrice] = useState("");
  const [newDesc, setNewDesc] = useState("");

  const isAdmin = user?.email?.toLowerCase() === 'marketing.naif@gmail.com';

  useEffect(() => {
    try {
      supabase.auth.getSession().then(({ data: { session } }) => {
        if (session?.user) {
          setUser({
            name: session.user.user_metadata?.full_name || session.user.email?.split('@')[0] || "مستخدم",
            email: session.user.email || "",
            avatar: session.user.user_metadata?.avatar_url || "https://api.dicebear.com/7.x/avataaars/svg?seed=User"
          });
          setCustomerName(session.user.user_metadata?.full_name || "");
        }
      }).catch(err => console.log("Supabase session note:", err));

      const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
        if (session?.user) {
          setUser({
            name: session.user.user_metadata?.full_name || session.user.email?.split('@')[0] || "مستخدم",
            email: session.user.email || "",
            avatar: session.user.user_metadata?.avatar_url || "https://api.dicebear.com/7.x/avataaars/svg?seed=User"
          });
          setCustomerName(session.user.user_metadata?.full_name || "");
          setAuthError("");
          setIsLoginModalOpen(false);
        } else {
          setUser(null);
          setCustomerName("");
          setActiveTab(prev => (prev === "admin" ? "home" : prev));
        }
      });

      return () => {
        subscription?.unsubscribe();
      };
    } catch (e) {
      console.log("Supabase init note:", e);
    }
  }, []);

  useEffect(() => {
    try { localStorage.setItem("nexus_accounts_v1", JSON.stringify(accounts)); } catch {}
  }, [accounts]);

  useEffect(() => {
    try { localStorage.setItem("nexus_cart_v1", JSON.stringify(cart)); } catch {}
  }, [cart]);

  useEffect(() => {
    try { localStorage.setItem("nexus_wishlist_v1", JSON.stringify(wishlist)); } catch {}
  }, [wishlist]);

  const handleGoogleLogin = async () => {
    setAuthError("");
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: window.location.origin + window.location.pathname,
        }
      });
      if (error) throw error;
    } catch (err: any) {
      console.error("Supabase OAuth error:", err);
      setAuthError(err?.message || "تعذر تسجيل الدخول عبر Google. تأكد من تفعيل مزود Google وإعداد Redirect URLs في Supabase.");
    }
  };

  const handleLogout = async () => {
    try {
      await supabase.auth.signOut();
    } catch (e) {
      console.warn("Sign out note:", e);
    }
    setUser(null);
    setCustomerName("");
    setActiveTab(prev => (prev === "admin" ? "home" : prev));
  };

  const toggleWishlist = (id: string, e?: React.MouseEvent) => {
    e?.stopPropagation();
    setWishlist(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const addToCart = (account: GameAccount, e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (!cart.some(item => item.id === account.id)) {
      setCart(prev => [...prev, account]);
    }
    setIsCartOpen(true);
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const handleAddAccount = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedPrice = parseFloat(newPrice);
    if (!newTitle.trim() || !Number.isFinite(parsedPrice) || parsedPrice <= 0) {
      alert("الرجاء إدخال عنوان صحيح وسعر أكبر من صفر.");
      return;
    }
    const newAcc: GameAccount = {
      id: "acc-" + Date.now(),
      title: newTitle.trim(),
      platform: newPlatform,
      category: "حسابات " + newPlatform,
      price: parsedPrice,
      originalPrice: Number((parsedPrice * 1.5).toFixed(2)),
      rating: 5.0,
      reviewsCount: 1,
      image: PLATFORM_IMAGES[newPlatform] || PLATFORM_IMAGES["Steam"],
      description: newDesc.trim() || "حساب جديد جاهز للبيع بضمان كامل وتسليم فوري.",
      features: ["تسليم فوري", "ضمان ذهبي", "قابل للتغيير"],
      warranty: "ضمان شامل",
      deliveryTime: "فوري",
      isHot: true
    };
    setAccounts(prev => [newAcc, ...prev]);
    setNewTitle("");
    setNewPrice("");
    setNewDesc("");
    alert("تم إضافة الحساب بنجاح إلى المتجر!");
  };

  const handleDeleteAccount = (id: string) => {
    setAccounts(prev => prev.filter(acc => acc.id !== id));
  };

  const buildLocalRecommendation = (q: string) => {
    const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
    const matches = accounts.filter(acc =>
      terms.some(t =>
        acc.title.toLowerCase().includes(t) ||
        acc.platform.toLowerCase().includes(t) ||
        acc.category.toLowerCase().includes(t) ||
        acc.description.toLowerCase().includes(t)
      )
    );
    const list = matches.length > 0 ? matches.slice(0, 3) : accounts.slice(0, 3);
    return (
      "أفضل الحسابات المقترحة لك من المتجر حالياً:\n\n" +
      list.map((acc, i) =>
        `${i + 1}. ${acc.title}\n• المنصة: ${acc.platform} | السعر: ${acc.price} ر.س\n• الضمان: ${acc.warranty}`
      ).join("\n\n")
    );
  };

  const handleAiRecommend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiQuery.trim()) return;
    setAiLoading(true);
    setAiResponse("");
    try {
      const res = await fetch(getAssetPath("api/ai/recommend"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: `أريد حساب جاهز للعبة أو منصة: ${aiQuery}. اقترح لي أفضل حساب متوفر مع التفاصيل والضمان باللغة العربية.` })
      });
      const contentType = res.headers.get("content-type") || "";
      if (!res.ok || !contentType.includes("application/json")) {
        setAiResponse(buildLocalRecommendation(aiQuery));
        return;
      }
      const data = await res.json();
      if (data.success && data.recommendation) {
        setAiResponse(data.recommendation);
      } else {
        setAiResponse(buildLocalRecommendation(aiQuery));
      }
    } catch {
      setAiResponse(buildLocalRecommendation(aiQuery));
    } finally {
      setAiLoading(false);
    }
  };

  const filteredAccounts = accounts.filter(acc => {
    const matchesPlatform = selectedPlatform === "الكل" || acc.platform === selectedPlatform;
    const matchesSearch = acc.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          acc.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          acc.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesPlatform && matchesSearch;
  });

  const cartTotal = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="min-h-screen bg-[#0B0F19] text-slate-100 flex flex-col font-['Cairo',sans-serif]">
      
      {/* TOP BAR CONTRACT */}
      <header className="sticky top-0 z-40 bg-[#0B0F19]/95 backdrop-blur-md border-b border-purple-900/40 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-8">
          
          {/* Zone 1: Brand Wordmark */}
          <div className="flex items-center gap-3 shrink-0 cursor-pointer" onClick={() => setActiveTab("home")}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 to-indigo-500 flex items-center justify-center shadow-lg shadow-purple-600/30">
              <Key className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-white via-purple-200 to-purple-400 bg-clip-text text-transparent">
                Nexus Accounts
              </span>
              <span className="block text-[10px] text-purple-400 font-semibold tracking-wider">متجر حسابات الألعاب الجاهزة</span>
            </div>
          </div>

          {/* Zone 2: Navigation Links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-300">
            <button onClick={() => setActiveTab("home")} className={`transition-colors whitespace-nowrap shrink-0 hover:text-purple-400 ${activeTab === 'home' ? 'text-purple-400 font-bold' : ''}`}>
              الرئيسية
            </button>
            <button onClick={() => setActiveTab("store")} className={`transition-colors whitespace-nowrap shrink-0 hover:text-purple-400 ${activeTab === 'store' ? 'text-purple-400 font-bold' : ''}`}>
              كل الحسابات
            </button>
            <button onClick={() => setIsAiModalOpen(true)} className="flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 hover:text-purple-400 text-purple-300">
              <Sparkles className="w-4 h-4 text-purple-400" />
              مساعد اختيار الحساب
            </button>
            <button onClick={() => setActiveTab("wishlist")} className={`transition-colors whitespace-nowrap shrink-0 hover:text-purple-400 ${activeTab === 'wishlist' ? 'text-purple-400 font-bold' : ''}`}>
              المفضلة ({wishlist.length})
            </button>
            {isAdmin && (
              <button onClick={() => setActiveTab("admin")} className={`transition-colors whitespace-nowrap shrink-0 text-pink-400 hover:text-pink-300 font-bold flex items-center gap-1 ${activeTab === 'admin' ? 'underline' : ''}`}>
                <ShieldAlert className="w-4 h-4" />
                لوحة الآدمن (Admin)
              </button>
            )}
          </nav>

          {/* Zone 3: Primary Actions */}
          <div className="flex items-center gap-4 shrink-0">
            {/* Search Input */}
            <div className="relative hidden lg:block w-48 xl:w-64">
              <input 
                type="text" 
                placeholder="ابحث عن حساب (ستيم، فورتنايت...)" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-900/80 border border-purple-900/40 rounded-full py-1.5 px-4 pr-10 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-purple-500 transition-all"
              />
              <Search className="w-4 h-4 text-slate-400 absolute right-3 top-2.5" />
            </div>

            {/* Supabase Google Sign-in / User Profile */}
            {user ? (
              <div className="flex items-center gap-2 bg-slate-900 border border-purple-900/40 px-3 py-1.5 rounded-xl">
                <img src={user.avatar} alt={user.name} className="w-6 h-6 rounded-full bg-purple-600" />
                <span className="text-xs font-bold text-white hidden sm:inline">
                  {user.name} {isAdmin && <span className="text-[10px] bg-pink-600 text-white px-1.5 py-0.5 rounded ml-1">آدمن</span>}
                </span>
                <button 
                  onClick={handleLogout}
                  className="text-slate-400 hover:text-pink-400 mr-2"
                  title="تسجيل الخروج"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button 
                onClick={() => setIsLoginModalOpen(true)}
                className="flex items-center gap-2 bg-white hover:bg-slate-100 text-slate-800 font-bold px-3 py-2 rounded-xl text-xs shadow-md transition-all border border-slate-300 whitespace-nowrap"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.17z"/>
                  <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.95H1.2v3.15C3.18 21.31 7.23 24 12 24z"/>
                  <path fill="#FBBC05" d="M5.28 14.25c-.25-.72-.38-1.49-.38-2.25s.13-1.53.38-2.25V6.6H1.2C.44 8.15 0 9.92 0 12s.44 3.85 1.2 5.4l4.08-3.15z"/>
                  <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.23 0 3.18 2.69 1.2 6.6l4.08 3.15c.95-2.84 3.6-4.95 6.72-4.95z"/>
                </svg>
                <span className="hidden sm:inline">تسجيل الدخول</span>
              </button>
            )}

            {/* Cart Button */}
            <button 
              onClick={() => setIsCartOpen(true)}
              className="relative p-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg shadow-purple-600/30 hover:opacity-95 transition-all flex items-center gap-2"
              title="سلة المشتريات"
            >
              <ShoppingCart className="w-5 h-5" />
              <span className="text-xs font-bold hidden sm:inline">السلة</span>
              {cart.length > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-pink-500 text-white rounded-full text-xs flex items-center justify-center font-bold">
                  {cart.length}
                </span>
              )}
            </button>
          </div>

        </div>
      </header>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-8 pb-24 md:pb-12">
        
        {activeTab === "home" && (
          <div className="space-y-12">
            
            {/* HERO BANNER SECTION */}
            <div className="relative rounded-3xl overflow-hidden border border-purple-500/30 bg-gradient-to-r from-purple-950/60 via-slate-900 to-indigo-950/60 shadow-2xl p-6 md:p-10">
              <div className="absolute inset-0 opacity-40 bg-cover bg-center" style={{ backgroundImage: `url('${getAssetPath('src/assets/images/account_steam_bundle_1797403425313.jpg')}')` }}></div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F19] via-[#0B0F19]/60 to-transparent"></div>
              
              <div className="relative z-10 max-w-2xl space-y-4">
                <div className="inline-flex items-center gap-2 bg-purple-600/30 border border-purple-500/50 rounded-full px-3 py-1 text-xs font-semibold text-purple-300">
                  <Flame className="w-3.5 h-3.5 text-pink-400" />
                  <span>حسابات ستيم وإيبك غيمز موثقة ومضمونة 100%</span>
                </div>

                <h1 className="text-3xl md:text-5xl font-black text-white tracking-tight leading-tight">
                  امتلك أقوى حسابات الألعاب الجاهزة بمكتبات عملاقة
                </h1>

                <p className="text-sm md:text-base text-slate-300 leading-relaxed">
                  احصل على حسابات Steam، Epic Games، Valorant و PlayStation بضمان ذهبي شامل وتسليم فوري لبيانات الدخول مباشرة بعد الدفع.
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button 
                    onClick={() => setActiveTab("store")}
                    className="px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold text-sm shadow-lg shadow-purple-600/40 hover:opacity-95 transition-all flex items-center gap-2"
                  >
                    <span>تصفح الحسابات المتاحة</span>
                    <ArrowRight className="w-4 h-4 rotate-180" />
                  </button>
                  <button 
                    onClick={() => setIsAiModalOpen(true)}
                    className="px-6 py-3 rounded-xl bg-slate-800/80 hover:bg-slate-800 border border-slate-700 text-slate-200 font-semibold text-sm transition-all flex items-center gap-2"
                  >
                    <Sparkles className="w-4 h-4 text-purple-400" />
                    <span>مساعد اختيار الحساب</span>
                  </button>
                </div>
              </div>
            </div>

            {/* TRUST BADGES STRIP */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-slate-900/60 border border-purple-900/30 p-4 rounded-2xl flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple-600/20 text-purple-400 flex items-center justify-center shrink-0">
                  <Zap className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">تسليم فوري تلقائي</h4>
                  <p className="text-[10px] text-slate-400">تصلك البيانات في ثوانٍ</p>
                </div>
              </div>

              <div className="bg-slate-900/60 border border-purple-900/30 p-4 rounded-2xl flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-600/20 text-emerald-400 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">ضمان ذهبي شامل</h4>
                  <p className="text-[10px] text-slate-400">حسابات آمنة وموثوقة</p>
                </div>
              </div>

              <div className="bg-slate-900/60 border border-purple-900/30 p-4 rounded-2xl flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-pink-600/20 text-pink-400 flex items-center justify-center shrink-0">
                  <Lock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">قابل لتغيير الإيميل</h4>
                  <p className="text-[10px] text-slate-400">تحكم كامل بحسابك</p>
                </div>
              </div>

              <div className="bg-slate-900/60 border border-purple-900/30 p-4 rounded-2xl flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-600/20 text-amber-400 flex items-center justify-center shrink-0">
                  <Star className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">تقييمات ممتازة</h4>
                  <p className="text-[10px] text-slate-400">أكثر من 10k عميل راضٍ</p>
                </div>
              </div>
            </div>

            {/* PLATFORM FILTER TABS */}
            <div className="flex items-center justify-between flex-wrap gap-4 pt-4">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <Flame className="w-5 h-5 text-purple-400" />
                <span>أبرز الحسابات الجاهزة والعروض المميزة</span>
              </h2>

              <div className="flex items-center gap-2 overflow-x-auto pb-2">
                {["الكل", "Steam", "Epic Games", "Valorant", "PlayStation", "Xbox"].map(platform => (
                  <button
                    key={platform}
                    onClick={() => setSelectedPlatform(platform)}
                    className={`px-4 py-1.5 rounded-lg text-xs font-medium transition-all whitespace-nowrap ${selectedPlatform === platform ? 'bg-purple-600 text-white shadow-md shadow-purple-600/30' : 'bg-slate-900 text-slate-400 hover:bg-slate-800 hover:text-slate-200 border border-slate-800'}`}
                  >
                    {platform === "الكل" ? "جميع المنصات" : platform}
                  </button>
                ))}
              </div>
            </div>

            {/* ACCOUNTS GRID */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredAccounts.map(account => (
                <div 
                  key={account.id}
                  onClick={() => setSelectedAccount(account)}
                  className="group bg-slate-900/70 hover:bg-slate-900 border border-purple-900/30 hover:border-purple-500/60 rounded-2xl overflow-hidden transition-all duration-300 shadow-xl flex flex-col cursor-pointer"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-slate-950">
                    <img 
                      src={getAssetPath(account.image)} 
                      alt={account.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80"></div>
                    
                    {/* Platform Tag */}
                    <div className="absolute top-3 right-3 px-2.5 py-1 rounded-lg bg-black/70 backdrop-blur-md text-[10px] font-bold text-purple-300 border border-purple-500/30">
                      {account.platform}
                    </div>

                    {/* Wishlist Button */}
                    <button 
                      onClick={(e) => toggleWishlist(account.id, e)}
                      className={`absolute top-3 left-3 p-2 rounded-xl backdrop-blur-md transition-all ${wishlist.includes(account.id) ? 'bg-pink-600 text-white' : 'bg-black/60 text-slate-300 hover:text-white'}`}
                    >
                      <Heart className="w-4 h-4 fill-current" />
                    </button>

                    {/* Rating Badge */}
                    <div className="absolute bottom-3 right-3 flex items-center gap-1 bg-black/70 backdrop-blur-md px-2 py-1 rounded-md text-xs text-amber-400 font-bold">
                      <Star className="w-3.5 h-3.5 fill-amber-400" />
                      <span>{account.rating}</span>
                      <span className="text-[10px] text-slate-400">({account.reviewsCount})</span>
                    </div>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <div className="text-xs text-purple-400 font-semibold mb-1">{account.category}</div>
                      <h3 className="text-base font-bold text-white group-hover:text-purple-300 transition-colors line-clamp-1">{account.title}</h3>
                      <p className="text-xs text-slate-400 mt-1 line-clamp-2">{account.description}</p>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-slate-800">
                      <div className="flex items-baseline gap-2">
                        <span className="text-lg font-black text-white">{account.price} ر.س</span>
                        <span className="text-xs text-slate-500 line-through">{account.originalPrice} ر.س</span>
                      </div>

                      <button 
                        onClick={(e) => addToCart(account, e)}
                        className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold transition-all shadow-md shadow-purple-600/30 flex items-center gap-1.5"
                      >
                        <ShoppingCart className="w-3.5 h-3.5" />
                        <span>شراء الحساب</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>
        )}

        {activeTab === "store" && (
          <div className="space-y-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <h2 className="text-2xl font-bold text-white">جميع الحسابات الجاهزة المتاحة</h2>
              <div className="relative w-full md:w-72">
                <input 
                  type="text" 
                  placeholder="ابحث عن حساب..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-slate-900 border border-purple-900/40 rounded-xl py-2 px-4 pr-10 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-purple-500"
                />
                <Search className="w-4 h-4 text-slate-400 absolute right-3 top-3" />
              </div>
            </div>

            {/* Platform filter buttons */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2">
              {["الكل", "Steam", "Epic Games", "Valorant", "PlayStation", "Xbox"].map(platform => (
                <button
                  key={platform}
                  onClick={() => setSelectedPlatform(platform)}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all whitespace-nowrap ${selectedPlatform === platform ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/30' : 'bg-slate-900 text-slate-400 hover:bg-slate-800 border border-slate-800'}`}
                >
                  {platform === "الكل" ? "جميع المنصات" : platform}
                </button>
              ))}
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-4">
              {filteredAccounts.map(account => (
                <div 
                  key={account.id}
                  onClick={() => setSelectedAccount(account)}
                  className="group bg-slate-900/70 hover:bg-slate-900 border border-purple-900/30 hover:border-purple-500/60 rounded-2xl overflow-hidden transition-all duration-300 shadow-xl flex flex-col cursor-pointer"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-slate-950">
                    <img 
                      src={getAssetPath(account.image)} 
                      alt={account.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-3 right-3 px-2.5 py-1 rounded-lg bg-black/70 backdrop-blur-md text-[10px] font-bold text-purple-300 border border-purple-500/30">
                      {account.platform}
                    </div>
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <div className="text-xs text-purple-400 font-semibold mb-1">{account.category}</div>
                      <h3 className="text-base font-bold text-white group-hover:text-purple-300 transition-colors line-clamp-1">{account.title}</h3>
                    </div>
                    <div className="flex items-center justify-between pt-2 border-t border-slate-800">
                      <span className="text-lg font-black text-white">{account.price} ر.س</span>
                      <button 
                        onClick={(e) => addToCart(account, e)}
                        className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold transition-all shadow-md"
                      >
                        شراء الحساب
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "wishlist" && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
              <Heart className="w-6 h-6 text-pink-500 fill-current" />
              <span>الحسابات المفضلة ({wishlist.length})</span>
            </h2>

            {wishlist.length === 0 ? (
              <div className="text-center py-20 bg-slate-900/50 rounded-3xl border border-slate-800">
                <Heart className="w-16 h-16 text-slate-600 mx-auto mb-4" />
                <p className="text-slate-400 text-base">قائمة الحسابات المفضلة فارغة حالياً.</p>
                <button 
                  onClick={() => setActiveTab("store")}
                  className="mt-4 px-6 py-2.5 rounded-xl bg-purple-600 text-white text-xs font-bold"
                >
                  تصفح الحسابات
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {accounts.filter(g => wishlist.includes(g.id)).map(account => (
                  <div 
                    key={account.id}
                    onClick={() => setSelectedAccount(account)}
                    className="group bg-slate-900 border border-purple-900/30 rounded-2xl overflow-hidden shadow-xl flex flex-col cursor-pointer"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <img src={getAssetPath(account.image)} alt={account.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      <button 
                        onClick={(e) => toggleWishlist(account.id, e)}
                        className="absolute top-3 left-3 p-2 rounded-xl bg-pink-600 text-white"
                      >
                        <Heart className="w-4 h-4 fill-current" />
                      </button>
                    </div>
                    <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                      <div>
                        <h3 className="text-base font-bold text-white">{account.title}</h3>
                        <div className="text-sm font-black text-purple-400 mt-2">{account.price} ر.س</div>
                      </div>
                      <button 
                        onClick={(e) => addToCart(account, e)}
                        className="w-full py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold"
                      >
                        إضافة للسلة
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ADMIN TAB */}
        {activeTab === "admin" && isAdmin && (
          <div className="space-y-8 animate-in fade-in duration-300">
            <div className="bg-gradient-to-r from-purple-950 via-slate-900 to-indigo-950 p-6 rounded-3xl border border-purple-500/40 shadow-2xl flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-black text-white flex items-center gap-2">
                  <ShieldAlert className="w-7 h-7 text-pink-500" />
                  <span>لوحة تحكم الآدمن (Admin Dashboard)</span>
                </h2>
                <p className="text-xs text-slate-300 mt-1">مرحباً بك يا آدمن ({user?.email}). يمكنك إدارة الحسابات وإضافة منتجات جديدة للمتجر.</p>
              </div>
              <div className="bg-pink-600/20 border border-pink-500/40 px-4 py-2 rounded-xl text-xs font-bold text-pink-300">
                صلاحيات كاملة مفعلة
              </div>
            </div>

            {/* Add New Account Form */}
            <div className="bg-slate-900 border border-purple-900/40 rounded-3xl p-6 md:p-8 space-y-6">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Plus className="w-5 h-5 text-purple-400" />
                <span>إضافة حساب لعبة جديد للمتجر</span>
              </h3>

              <form onSubmit={handleAddAccount} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">عنوان الحساب:</label>
                  <input 
                    type="text" 
                    placeholder="مثال: حساب ستيم يضم 30 لعبة..."
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    required
                    className="w-full bg-slate-950 border border-purple-900/40 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-purple-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">المنصة:</label>
                  <select 
                    value={newPlatform}
                    onChange={(e) => setNewPlatform(e.target.value as any)}
                    className="w-full bg-slate-950 border border-purple-900/40 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-purple-500"
                  >
                    <option value="Steam">Steam</option>
                    <option value="Epic Games">Epic Games</option>
                    <option value="PlayStation">PlayStation</option>
                    <option value="Valorant">Valorant</option>
                    <option value="Xbox">Xbox</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">السعر (ر.س):</label>
                  <input 
                    type="number" 
                    step="0.01"
                    placeholder="199.99"
                    value={newPrice}
                    onChange={(e) => setNewPrice(e.target.value)}
                    required
                    className="w-full bg-slate-950 border border-purple-900/40 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-purple-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">وصف الحساب:</label>
                  <input 
                    type="text" 
                    placeholder="تفاصيل الحساب والمميزات..."
                    value={newDesc}
                    onChange={(e) => setNewDesc(e.target.value)}
                    className="w-full bg-slate-950 border border-purple-900/40 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-purple-500"
                  />
                </div>

                <div className="md:col-span-2 pt-2">
                  <button 
                    type="submit"
                    className="px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white text-xs font-bold shadow-lg hover:opacity-95 transition-all flex items-center gap-2"
                  >
                    <Plus className="w-4 h-4" />
                    <span>نشر الحساب في المتجر فوراً</span>
                  </button>
                </div>
              </form>
            </div>

            {/* Manage Accounts List */}
            <div className="bg-slate-900 border border-purple-900/40 rounded-3xl p-6 md:p-8 space-y-6">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Gamepad2 className="w-5 h-5 text-purple-400" />
                <span>إدارة الحسابات الحالية ({accounts.length})</span>
              </h3>

              <div className="space-y-3">
                {accounts.map(acc => (
                  <div key={acc.id} className="flex items-center justify-between bg-slate-950 border border-purple-900/30 p-4 rounded-2xl">
                    <div className="flex items-center gap-4">
                      <img src={getAssetPath(acc.image)} alt={acc.title} className="w-12 h-12 rounded-xl object-cover" referrerPolicy="no-referrer" />
                      <div>
                        <div className="text-sm font-bold text-white">{acc.title}</div>
                        <div className="text-xs text-purple-400">{acc.platform} · {acc.price} ر.س</div>
                      </div>
                    </div>
                    <button 
                      onClick={() => handleDeleteAccount(acc.id)}
                      className="p-2 rounded-xl bg-pink-600/20 text-pink-400 hover:bg-pink-600 hover:text-white transition-all"
                      title="حذف الحساب"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

      </main>

      {/* FOOTER */}
      <footer className="bg-slate-950 border-t border-purple-900/30 py-8 px-6 text-center text-xs text-slate-500">
        <p>© {new Date().getFullYear()} Nexus Accounts - جميع الحقوق محفوظة. متجر بيع حسابات الألعاب الجاهزة الأكثر ثقة.</p>
      </footer>

      {/* MOBILE BOTTOM NAVIGATION BAR */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-[#0B0F19]/95 backdrop-blur-lg border-t border-purple-900/40 px-6 py-3 flex items-center justify-around z-40">
        <button onClick={() => setActiveTab("home")} className={`flex flex-col items-center gap-1 ${activeTab === 'home' ? 'text-purple-400 font-bold' : 'text-slate-400'}`}>
          <Gamepad2 className="w-5 h-5" />
          <span className="text-[10px]">الرئيسية</span>
        </button>
        <button onClick={() => setActiveTab("store")} className={`flex flex-col items-center gap-1 ${activeTab === 'store' ? 'text-purple-400 font-bold' : 'text-slate-400'}`}>
          <Search className="w-5 h-5" />
          <span className="text-[10px]">الحسابات</span>
        </button>
        <button onClick={() => setActiveTab("wishlist")} className={`flex flex-col items-center gap-1 ${activeTab === 'wishlist' ? 'text-purple-400 font-bold' : 'text-slate-400'}`}>
          <Heart className="w-5 h-5" />
          <span className="text-[10px]">المفضلة</span>
        </button>
        {isAdmin && (
          <button onClick={() => setActiveTab("admin")} className={`flex flex-col items-center gap-1 ${activeTab === 'admin' ? 'text-pink-400 font-bold' : 'text-slate-400'}`}>
            <ShieldAlert className="w-5 h-5" />
            <span className="text-[10px]">الآدمن</span>
          </button>
        )}
        <button onClick={() => setIsCartOpen(true)} className="relative flex flex-col items-center gap-1 text-slate-400">
          <ShoppingCart className="w-5 h-5" />
          <span className="text-[10px]">السلة</span>
          {cart.length > 0 && (
            <span className="absolute -top-1 right-2 w-4 h-4 bg-pink-500 text-white rounded-full text-[9px] flex items-center justify-center font-bold">
              {cart.length}
            </span>
          )}
        </button>
      </div>

      {/* ACCOUNT DETAIL MODAL */}
      {selectedAccount && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-purple-900/50 rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl relative animate-in fade-in zoom-in duration-200">
            <button 
              onClick={() => setSelectedAccount(null)}
              className="absolute top-4 left-4 p-2 rounded-full bg-black/60 text-white hover:bg-black transition-all z-10"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative aspect-video max-h-72 overflow-hidden bg-slate-950">
              <img src={getAssetPath(selectedAccount.image)} alt={selectedAccount.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent"></div>
            </div>

            <div className="p-6 md:p-8 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="text-xs text-purple-400 font-semibold">{selectedAccount.category} · {selectedAccount.platform}</span>
                  <h2 className="text-2xl font-black text-white mt-1">{selectedAccount.title}</h2>
                </div>
                <div className="text-left">
                  <div className="text-2xl font-black text-purple-400">{selectedAccount.price} ر.س</div>
                  <div className="text-xs text-slate-500 line-through">{selectedAccount.originalPrice} ر.س</div>
                </div>
              </div>

              <p className="text-sm text-slate-300 leading-relaxed">{selectedAccount.description}</p>

              <div className="space-y-2">
                <h4 className="text-xs font-bold text-purple-300">مواصفات الحساب:</h4>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {selectedAccount.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-xs text-slate-300 bg-slate-950/60 p-2.5 rounded-xl border border-purple-900/20">
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-2 gap-4 py-4 border-y border-slate-800 text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>{selectedAccount.warranty}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Zap className="w-4 h-4 text-amber-400" />
                  <span>{selectedAccount.deliveryTime}</span>
                </div>
              </div>

              <div className="flex items-center justify-end gap-4 pt-2">
                <button 
                  onClick={() => {
                    addToCart(selectedAccount);
                    setSelectedAccount(null);
                  }}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold text-sm shadow-lg shadow-purple-600/40 hover:opacity-95 transition-all flex items-center gap-2"
                >
                  <ShoppingCart className="w-4 h-4" />
                  <span>شراء الحساب وإضافة للسلة</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SUPABASE GOOGLE LOGIN MODAL */}
      {isLoginModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-purple-500/50 rounded-3xl max-w-md w-full p-8 text-center space-y-6 shadow-2xl animate-in zoom-in duration-200">
            <div className="w-16 h-16 rounded-full bg-purple-600/20 text-purple-400 flex items-center justify-center mx-auto border border-purple-500/30">
              <Key className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">تسجيل الدخول مطلوب</h3>
              <p className="text-xs text-slate-300 mt-2">قم بتسجيل الدخول باستخدام حساب Google لمتابعة الشراء.</p>
            </div>
            {authError && (
              <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-xs text-red-300">
                {authError}
              </div>
            )}
            <button 
              onClick={handleGoogleLogin}
              className="w-full py-3.5 rounded-xl bg-white text-slate-900 font-bold text-xs shadow-lg hover:bg-slate-100 transition-all flex items-center justify-center gap-3 border border-slate-300"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.17z"/>
                <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.95H1.2v3.15C3.18 21.31 7.23 24 12 24z"/>
                <path fill="#FBBC05" d="M5.28 14.25c-.25-.72-.38-1.49-.38-2.25s.13-1.53.38-2.25V6.6H1.2C.44 8.15 0 9.92 0 12s.44 3.85 1.2 5.4l4.08-3.15z"/>
                <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.23 0 3.18 2.69 1.2 6.6l4.08 3.15c.95-2.84 3.6-4.95 6.72-4.95z"/>
              </svg>
              <span>متابعة باستخدام Google</span>
            </button>
            <button 
              onClick={() => setIsLoginModalOpen(false)}
              className="text-xs text-slate-400 hover:text-white"
            >
              إلغاء
            </button>
          </div>
        </div>
      )}

      {/* SHOPPING CART DRAWER */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex justify-end">
          <div className="w-full max-w-md bg-[#0B0F19] border-r border-purple-900/40 h-full flex flex-col shadow-2xl animate-in slide-in-from-left duration-300">
            <div className="p-6 border-b border-purple-900/30 flex items-center justify-between">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <ShoppingCart className="w-5 h-5 text-purple-400" />
                <span>سلة المشتريات ({cart.length})</span>
              </h2>
              <button onClick={() => setIsCartOpen(false)} className="p-2 rounded-xl text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {cart.length === 0 ? (
                <div className="text-center py-20">
                  <ShoppingCart className="w-16 h-16 text-slate-600 mx-auto mb-4" />
                  <p className="text-slate-400 text-sm">سلة المشتريات فارغة</p>
                </div>
              ) : (
                cart.map(item => (
                  <div key={item.id} className="flex items-center gap-4 bg-slate-900/80 border border-purple-900/30 p-3 rounded-2xl">
                    <img src={getAssetPath(item.image)} alt={item.title} className="w-16 h-16 rounded-xl object-cover" referrerPolicy="no-referrer" />
                    <div className="flex-1">
                      <h4 className="text-sm font-bold text-white line-clamp-1">{item.title}</h4>
                      <span className="text-xs text-purple-400 font-semibold">{item.price} ر.س</span>
                    </div>
                    <button onClick={() => removeFromCart(item.id)} className="p-2 text-slate-400 hover:text-pink-500">
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-6 border-t border-purple-900/30 bg-slate-950 space-y-4">
                {!user ? (
                  <div className="bg-purple-950/40 border border-purple-500/40 p-4 rounded-2xl text-center space-y-3">
                    <p className="text-xs text-purple-200">يجب تسجيل الدخول بحسابك أولاً لإتمام طلب الحسابات.</p>
                    <button 
                      onClick={() => setIsLoginModalOpen(true)}
                      className="w-full py-3 rounded-xl bg-white text-slate-900 font-bold text-xs flex items-center justify-center gap-2 shadow-lg hover:bg-slate-100 transition-all border border-slate-300"
                    >
                      <svg className="w-4 h-4" viewBox="0 0 24 24">
                        <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.17z"/>
                        <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.95H1.2v3.15C3.18 21.31 7.23 24 12 24z"/>
                        <path fill="#FBBC05" d="M5.28 14.25c-.25-.72-.38-1.49-.38-2.25s.13-1.53.38-2.25V6.6H1.2C.44 8.15 0 9.92 0 12s.44 3.85 1.2 5.4l4.08-3.15z"/>
                        <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.23 0 3.18 2.69 1.2 6.6l4.08 3.15c.95-2.84 3.6-4.95 6.72-4.95z"/>
                      </svg>
                      <span>تسجيل الدخول للمتابعة</span>
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="flex items-center justify-between bg-slate-900 p-3 rounded-xl border border-slate-800">
                      <div className="flex items-center gap-2">
                        <img src={user.avatar} alt={user.name} className="w-8 h-8 rounded-full bg-purple-600" />
                        <div>
                          <div className="text-xs font-bold text-white">{user.name}</div>
                          <div className="text-[10px] text-slate-400">{user.email}</div>
                        </div>
                      </div>
                      <span className="text-[10px] bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded-full font-semibold">متصل</span>
                    </div>

                    <div className="space-y-3">
                      <div>
                        <label className="block text-xs font-semibold text-slate-300 mb-1">الاسم الكامل:</label>
                        <input 
                          type="text" 
                          placeholder="أدخل اسمك هنا..."
                          value={customerName}
                          onChange={(e) => setCustomerName(e.target.value)}
                          className="w-full bg-slate-900 border border-purple-900/40 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-purple-500"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-300 mb-1">رقم الجوال:</label>
                        <input 
                          type="tel" 
                          placeholder="05xxxxxxxx"
                          value={customerPhone}
                          onChange={(e) => setCustomerPhone(e.target.value)}
                          className="w-full bg-slate-900 border border-purple-900/40 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-purple-500"
                        />
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-base font-bold text-white pt-2 border-t border-slate-800">
                      <span>المجموع الكلي:</span>
                      <span className="text-purple-400 text-xl">{cartTotal.toFixed(2)} ر.س</span>
                    </div>
                    <button 
                      onClick={async () => {
                        if (!customerName.trim() || !customerPhone.trim()) {
                          alert("الرجاء إدخال الاسم ورقم الجوال لإتمام الطلب عبر واتساب.");
                          return;
                        }

                        try {
                          const { error: orderError } = await supabase.from('orders').insert({
                            customer_name: customerName,
                            customer_phone: customerPhone,
                            items: cart,
                            total_price: cartTotal,
                            status: 'pending_whatsapp'
                          });
                          if (orderError) {
                            console.warn("Supabase order insert note:", orderError.message);
                          }
                        } catch (err) {
                          console.warn("Supabase order insert note:", err);
                        }

                        const message = encodeURIComponent(
                          `السلام عليكم، أرغب في شراء الحسابات التالية من متجر Nexus Accounts:\n\n` +
                          cart.map(item => `- ${item.title} (${item.price} ر.س)`).join("\n") +
                          `\n\nالمجموع الكلي: ${cartTotal.toFixed(2)} ر.س\n\nمعلومات العميل:\n- الاسم: ${customerName}\n- البريد: ${user.email}\n- الجوال: ${customerPhone}`
                        );
                        const whatsappUrl = `https://wa.me/966531902179?text=${message}`;
                        window.open(whatsappUrl, "_blank");
                        setCheckoutComplete(true);
                        setCart([]);
                        setIsCartOpen(false);
                      }}
                      className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-bold text-sm shadow-lg shadow-emerald-600/40 hover:opacity-95 transition-all flex items-center justify-center gap-2"
                    >
                      <CreditCard className="w-4 h-4" />
                      <span>إتمام الطلب عبر واتساب (966531902179)</span>
                    </button>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* CHECKOUT SUCCESS MODAL */}
      {checkoutComplete && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-purple-500/50 rounded-3xl max-w-md w-full p-8 text-center space-y-6 shadow-2xl animate-in zoom-in duration-200">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/30">
              <CheckCircle className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">تم إرسال طلبك إلى واتساب بنجاح!</h3>
              <p className="text-xs text-slate-300 mt-2">تم ربط الطلب بحسابك الموثق وسيقوم الفريق بخدمتك فوراً.</p>
            </div>
            <button 
              onClick={() => setCheckoutComplete(false)}
              className="w-full py-3 rounded-xl bg-purple-600 text-white text-xs font-bold hover:bg-purple-500"
            >
              العودة للمتجر
            </button>
          </div>
        </div>
      )}

      {/* AI RECOMMENDER MODAL */}
      {isAiModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-purple-500/50 rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl flex flex-col">
            <div className="p-6 border-b border-purple-900/30 flex items-center justify-between">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-purple-400" />
                <span>مساعد الذكاء الاصطناعي لاختيار الحساب المناسب</span>
              </h3>
              <button onClick={() => setIsAiModalOpen(false)} className="p-2 text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4 flex-1 overflow-y-auto max-h-[60vh]">
              <form onSubmit={handleAiRecommend} className="space-y-3">
                <label className="block text-xs text-slate-300 font-semibold">ما هو نوع الحساب أو اللعبة التي تبحث عنها؟ (مثال: حساب ستيم مليء بالألعاب، حساب فورتنايت نادر...)</label>
                <div className="flex gap-2">
                  <input 
                    type="text" 
                    placeholder="اكتب طلبك هنا..." 
                    value={aiQuery}
                    onChange={(e) => setAiQuery(e.target.value)}
                    className="flex-1 bg-slate-950 border border-purple-900/40 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-purple-500"
                  />
                  <button 
                    type="submit" 
                    disabled={aiLoading}
                    className="px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold transition-all shadow-md shrink-0 disabled:opacity-50"
                  >
                    {aiLoading ? "جاري البحث..." : "ابحث"}
                  </button>
                </div>
              </form>

              {aiResponse && (
                <div className="mt-4 p-4 rounded-2xl bg-purple-950/30 border border-purple-500/30 text-xs text-slate-200 leading-relaxed whitespace-pre-wrap">
                  {aiResponse}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
