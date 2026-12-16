/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  ArrowUpRight, 
  Sparkles, 
  CheckCircle2, 
  X, 
  Menu, 
  Sun, 
  Moon, 
  Send, 
  Globe, 
  Award, 
  Layers, 
  Compass, 
  ChevronLeft
} from 'lucide-react';

interface CaseStudy {
  id: string;
  title: string;
  client: string;
  category: string;
  year: string;
  image: string;
  summary: string;
  metrics: string;
  description: string;
  deliverables: string[];
}

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [inquiryModalOpen, setInquiryModalOpen] = useState(false);
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<CaseStudy | null>(null);

  // Inquiry form state
  const [projectType, setProjectType] = useState('هوية العلامة التجارية');
  const [budgetRange, setBudgetRange] = useState('50 ألف - 100 ألف دولار');
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [clientCompany, setClientCompany] = useState('');
  const [clientMessage, setClientMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDarkMode);
  }, [isDarkMode]);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  const caseStudies: CaseStudy[] = [
    {
      id: 'arcus',
      title: 'هوية أركوس المعمارية',
      client: 'مجموعة أركوس لندن',
      category: 'هوية العلامة التجارية · التصميم المكاني',
      year: '2026',
      image: '/src/assets/images/case_study_aurora_1797396526359.jpg',
      summary: 'إعادة تموضع مجموعة معمارية أوروبية رائدة من خلال الحد الأدنى المكرر وأنظمة العلامات اللمسية الغامرة.',
      metrics: '+210% زيادة في استفسارات الشركات',
      description: 'تواصلت شركة أركوس مع استوديو تركي لصياغة هوية تعكس نهجهم الوحشي وغير المتنازل عنه في الهندسة المعمارية الحديثة. لقد قمنا بتصميم نظام بصرية متكامل، وخطوط مخصصة، ومساحة عرض رقمية أعادت تعريف تجربة العملاء من ذوي الثروات العالية.',
      deliverables: ['الهوية البصرية العالمية', 'نظام التصميم', 'تجربة الويب المكاني', 'كتيب المطبوعات الفاخرة']
    },
    {
      id: 'nexus',
      title: 'منصة غالاكتيك المالية',
      client: 'تقنيات غالاكتيك زيورخ',
      category: 'المنتجات الرقمية · واجهات المستخدم · WebGL',
      year: '2025',
      image: '/src/assets/images/case_study_nexus_1797396528166.jpg',
      summary: 'تصميم لوحة تحكم تداول مؤسسية من الجيل التالي تجمع بين القياس عن بعد بجزء من الألف من الثانية وجماليات الوضع الداكن الراقي.',
      metrics: '$4.2B حجم التداول اليومي المعالج',
      description: 'تحدياً للواجهات المعقمة والمزدحمة للمنصات المالية القديمة، تعاونت غالاكتيك مع استوديو تركي لبناء منصة مؤسسية تشدو كقطعة فنية. تتميز بتصور البيانات المكانية، وواجهات زجاجية متطورة، وهندسة مريحة لا تقبل التنازل.',
      deliverables: ['هندسة واجهات المستخدم', 'رموز التصميم', 'تطوير الواجهة الأمامية', 'تصورات البيانات التفاعلية']
    },
    {
      id: 'aura',
      title: 'تغليف أورا للنباتات العضوية',
      client: 'أورا باريس وكيوتو',
      category: 'التوجيه الفني · التغليف · التجارة الإلكترونية',
      year: '2025',
      image: '/src/assets/images/case_study_solis_1797396527972.jpg',
      summary: 'تصميم عبوات زجاجية فاخرة مستدامة وتجربة تجارة إلكترونية متطورة للعناية بالبشرة النباتية العضوية.',
      metrics: 'نفاد الدفعة العالمية الأولى في 48 ساعة',
      description: 'مزيج فريد بين فلسفة الـ wabi-sabi اليابانية وتراث الصيدلية الباريسية. أشرف استوديو تركي على النظام البيئي الكامل للعلامة التجارية، وحرفية التغليف اللمسي، والمتجر الرقمي الفاخر.',
      deliverables: ['التغليف المستدام', 'تصاميم ثلاثية الأبعاد للمنتجات', 'متجر Shopify Plus مخصص', 'التوجيه الفني للحملات']
    }
  ];

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName || !clientEmail) return;
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setInquiryModalOpen(false);
      setClientName('');
      setClientEmail('');
      setClientCompany('');
      setClientMessage('');
    }, 3000);
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${isDarkMode ? 'bg-[#0a0a0a] text-neutral-100' : 'bg-white text-neutral-950'}`} dir="rtl">
      
      {/* Top Bar */}
      <header className={`sticky top-0 z-40 backdrop-blur-md border-b transition-colors duration-300 ${isDarkMode ? 'bg-[#0a0a0a]/85 border-neutral-800/80' : 'bg-white/85 border-neutral-200/80'}`}>
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between gap-8">
          
          {/* Brand Wordmark */}
          <a href="#" className="flex items-center gap-2 group shrink-0">
            <span className="text-2xl font-bold tracking-tighter uppercase">تركي</span>
            <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
          </a>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a href="#work" className="hover:text-amber-500 transition-colors whitespace-nowrap shrink-0">الأعمال</a>
            <a href="#services" className="hover:text-amber-500 transition-colors whitespace-nowrap shrink-0">الخدمات</a>
            <a href="#studio" className="hover:text-amber-500 transition-colors whitespace-nowrap shrink-0">الاستوديو</a>
            <a href="#journal" className="hover:text-amber-500 transition-colors whitespace-nowrap shrink-0">المدونة</a>
            <a href="#contact" className="hover:text-amber-500 transition-colors whitespace-nowrap shrink-0">اتصل بنا</a>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-4 shrink-0">
            <button
              onClick={toggleTheme}
              aria-label="تبديل المظهر"
              className={`p-2.5 rounded-full border transition-colors ${isDarkMode ? 'border-neutral-800 bg-neutral-900 hover:bg-neutral-800 text-amber-400' : 'border-neutral-200 bg-neutral-100 hover:bg-neutral-200 text-neutral-800'}`}
            >
              {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <button
              onClick={() => setInquiryModalOpen(true)}
              className="hidden sm:flex items-center gap-2 px-5 py-2.5 text-xs font-semibold tracking-wider bg-neutral-950 text-white dark:bg-neutral-100 dark:text-neutral-950 rounded-full hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
            >
              <span>ابدأ مشروعاً</span>
              <ArrowUpRight size={14} className="rotate-90" />
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg border border-neutral-300 dark:border-neutral-700"
            >
              <Menu size={20} />
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className={`md:hidden px-6 py-6 border-b ${isDarkMode ? 'bg-neutral-900 border-neutral-800' : 'bg-white border-neutral-200'}`}>
            <nav className="flex flex-col gap-4 text-base font-medium">
              <a href="#work" onClick={() => setMobileMenuOpen(false)} className="hover:text-amber-500">الأعمال</a>
              <a href="#services" onClick={() => setMobileMenuOpen(false)} className="hover:text-amber-500">الخدمات</a>
              <a href="#studio" onClick={() => setMobileMenuOpen(false)} className="hover:text-amber-500">الاستوديو</a>
              <a href="#journal" onClick={() => setMobileMenuOpen(false)} className="hover:text-amber-500">المدونة</a>
              <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="hover:text-amber-500">اتصل بنا</a>
              <button 
                onClick={() => { setMobileMenuOpen(false); setInquiryModalOpen(true); }}
                className="mt-2 w-full py-3 text-center text-xs font-bold bg-amber-500 text-neutral-950 rounded-lg"
              >
                ابدأ مشروعاً
              </button>
            </nav>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative pt-20 pb-28 px-6 max-w-7xl mx-auto overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-8 flex flex-col gap-6">
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest text-amber-600 dark:text-amber-500">
              <span>استوديو إبداعي مستقل</span>
              <span aria-hidden="true">·</span>
              <span>لندن · زيورخ · طوكيو</span>
            </div>
            
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.12]">
              نبتكر علامات تجارية استثنائية وتجارب <span className="font-editorial italic font-normal text-amber-600 dark:text-amber-500">رقمية غامرة</span>.
            </h1>

            <p className={`text-lg sm:text-xl max-w-2xl font-normal leading-relaxed ${isDarkMode ? 'text-neutral-400' : 'text-neutral-600'}`}>
              استوديو تركي هو ممارسة إبداعية متعددة التخصصات تتعاون مع المؤسسين الطموحين، والمؤسسات الثقافية، والشركات العالمية لصياغة هويات بصرية خالدة ومنتجات رقمية متطورة.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-4">
              <button
                onClick={() => setInquiryModalOpen(true)}
                className="px-8 py-4 text-xs font-bold tracking-wider bg-amber-500 hover:bg-amber-400 text-neutral-950 rounded-full transition-all flex items-center gap-3 shadow-lg shadow-amber-500/10"
              >
                <span>ابدأ الشراكة معنا</span>
                <ArrowUpRight size={16} className="rotate-90" />
              </button>
              <a
                href="#work"
                className={`px-8 py-4 text-xs font-bold tracking-wider border rounded-full transition-colors flex items-center gap-2 ${isDarkMode ? 'border-neutral-800 hover:bg-neutral-900 text-neutral-300' : 'border-neutral-300 hover:bg-neutral-100 text-neutral-700'}`}
              >
                <span>استكشف الأعمال المختارة</span>
                <ChevronLeft size={14} />
              </a>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-6">
            <div className={`p-6 rounded-2xl border ${isDarkMode ? 'bg-neutral-900/60 border-neutral-800' : 'bg-neutral-50 border-neutral-200 shadow-sm'}`}>
              <span className="text-xs font-semibold text-neutral-500 tracking-wider">التركيز الحالي</span>
              <p className={`mt-2 text-sm leading-relaxed ${isDarkMode ? 'text-neutral-300' : 'text-neutral-700'}`}>
                نستقبل طلبات الشراكة المعمارية وهندسة المنتجات الرقمية للربع الثالث والرابع من عام 2026. متبقي مقعدين فقط.
              </p>
              <div className="mt-4 pt-4 border-t border-neutral-200 dark:border-neutral-800 flex items-center justify-between text-xs text-neutral-500">
                <span>حالة الاستقبال</span>
                <span className="text-emerald-600 dark:text-emerald-400 font-medium flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  متاح الآن
                </span>
              </div>
            </div>

            <div className={`p-6 rounded-2xl border ${isDarkMode ? 'bg-neutral-900/60 border-neutral-800' : 'bg-neutral-50 border-neutral-200 shadow-sm'}`}>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold font-mono">$1.4B+</span>
                <Award size={20} className="text-amber-500" />
              </div>
              <p className="mt-1 text-xs text-neutral-500">قيمة مؤسسية متراكمة للعملات والعلامات التي طورناها.</p>
            </div>
          </div>
        </div>

        {/* Hero Visual */}
        <div className="mt-16 relative rounded-3xl overflow-hidden border border-neutral-200 dark:border-neutral-800 aspect-[16/9] shadow-2xl group bg-neutral-200 dark:bg-neutral-900">
          <img 
            src="/src/assets/images/hero_turki_studio_1797396527229.jpg" 
            alt="مقر استوديو تركي"
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
            referrerPolicy="no-referrer"
            onError={(e) => {
              (e.target as HTMLElement).style.display = 'none';
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent flex items-end p-8 sm:p-12 text-white">
            <div className="max-w-xl">
              <span className="text-xs uppercase tracking-widest text-amber-400 font-semibold">استعراض رئيسي</span>
              <h2 className="text-2xl sm:text-3xl font-bold mt-1">العمارة الغامرة تلتقي بالدقة الرقمية</h2>
            </div>
          </div>
        </div>
      </section>

      {/* Selected Work */}
      <section id="work" className={`py-28 px-6 border-t ${isDarkMode ? 'border-neutral-800 bg-neutral-950/40' : 'border-neutral-200 bg-neutral-50'}`}>
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <span className="text-xs font-bold tracking-widest text-amber-600 dark:text-amber-500">دراسات حالة مختارة</span>
              <h2 className="text-3xl sm:text-5xl font-bold tracking-tight mt-2">أعمال صُممت بشغف وهدف.</h2>
            </div>
            <p className={`max-w-md text-sm ${isDarkMode ? 'text-neutral-400' : 'text-neutral-600'}`}>
              مختارات من أحدث الهويات البصرية، ومنصات الويب المكانية، والمنصات الرقمية التي صممها استوديو تركي.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {caseStudies.map((study) => (
              <div 
                key={study.id}
                onClick={() => setSelectedCaseStudy(study)}
                className={`group cursor-pointer rounded-2xl border overflow-hidden transition-all duration-300 flex flex-col ${isDarkMode ? 'bg-neutral-900 border-neutral-800 hover:border-neutral-700' : 'bg-white border-neutral-200 hover:border-neutral-300 shadow-sm'}`}
              >
                <div className="aspect-[4/3] overflow-hidden relative bg-neutral-200 dark:bg-neutral-900">
                  <img 
                    src={study.image} 
                    alt={study.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      (e.target as HTMLElement).style.display = 'none';
                    }}
                  />
                  <div className="absolute top-4 left-4 p-3 rounded-full bg-black/80 backdrop-blur-md text-white opacity-0 group-hover:opacity-100 transition-opacity">
                    <ArrowUpRight size={16} className="rotate-90" />
                  </div>
                </div>

                <div className="p-6 flex flex-col flex-grow justify-between gap-6">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-neutral-500">
                      <span>{study.client}</span>
                      <span aria-hidden="true">·</span>
                      <span>{study.year}</span>
                    </div>
                    <h3 className="text-xl font-bold mt-2 group-hover:text-amber-600 dark:group-hover:text-amber-500 transition-colors">{study.title}</h3>
                    <p className={`mt-2 text-xs font-semibold ${isDarkMode ? 'text-amber-400/90' : 'text-amber-700'}`}>{study.category}</p>
                    <p className={`mt-3 text-sm line-clamp-2 ${isDarkMode ? 'text-neutral-400' : 'text-neutral-600'}`}>
                      {study.summary}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-neutral-200 dark:border-neutral-800/40 flex items-center justify-between text-xs font-mono">
                    <span className="text-neutral-500">الأثر المحقق</span>
                    <span className="font-bold text-amber-600 dark:text-amber-500">{study.metrics}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-28 px-6 max-w-7xl mx-auto">
        <div className="max-w-3xl mb-20">
          <span className="text-xs font-bold tracking-widest text-amber-600 dark:text-amber-500">القدرات والخدمات</span>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight mt-2">هندسة العلامات التجارية والأنظمة الرقمية الشاملة.</h2>
          <p className={`mt-4 text-base ${isDarkMode ? 'text-neutral-400' : 'text-neutral-600'}`}>
            نحن ندمج بين التصميم البصري الراقي والتنفيذ التقني المحكم. كل اختصاص يقوده خبراء مخضرمون.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-neutral-200 dark:bg-neutral-800 rounded-3xl overflow-hidden border border-neutral-200 dark:border-neutral-800">
          {[
            {
              num: '01',
              title: 'استراتيجية العلامة التجارية',
              desc: 'رسم خرائط السوق، صياغة الأسماء التجارية، الفلسفة الأساسية، وهندسة العلامات المصممة للصمود أمام تغيرات السوق.'
            },
            {
              num: '02',
              title: 'تجارب المستخدم وتصميم الواجهات',
              desc: 'مواقع ويب غامرة، تطبيقات جوال، رموز تصميم، وواجهات متقدمة صُممت لتقديم أعلى مستويات التفاعل العاطفي.'
            },
            {
              num: '03',
              title: 'الويب المكاني والهندسة المتقدمة',
              desc: 'واجهات أمامية فائقة الأداء بـ React وTypeScript، تفاعلات WebGL مكانية، وهندسة برمجية بلا خوادم.'
            },
            {
              num: '04',
              title: 'التوجيه الفني والتحريري',
              desc: 'التصوير التجاري السينمائي، هندسة التغليف الفاخر، الرسوم المتحركة، ونقاط التلامس بين الواقع المادي والرقمي.'
            }
          ].map((service) => (
            <div key={service.num} className={`p-10 sm:p-12 flex flex-col justify-between gap-12 ${isDarkMode ? 'bg-[#0f0f0f]' : 'bg-white'}`}>
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-amber-600 dark:text-amber-500">{service.num}</span>
                <Compass size={20} className="text-neutral-400 dark:text-neutral-600" />
              </div>
              <div>
                <h3 className="text-2xl font-bold">{service.title}</h3>
                <p className={`mt-3 text-sm leading-relaxed ${isDarkMode ? 'text-neutral-400' : 'text-neutral-600'}`}>
                  {service.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Manifesto Section */}
      <section id="studio" className={`py-28 px-6 border-y ${isDarkMode ? 'border-neutral-800 bg-neutral-950/80' : 'border-neutral-200 bg-neutral-100'}`}>
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 flex flex-col gap-6">
            <span className="text-xs font-bold tracking-widest text-amber-600 dark:text-amber-500">بيان استوديو تركي</span>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight leading-tight">
              حرفية جذرية تلتقي مع استراتيجية <span className="font-editorial italic font-normal text-amber-600 dark:text-amber-500">بلا تنازلات</span>.
            </h2>
            <p className={`text-base leading-relaxed ${isDarkMode ? 'text-neutral-400' : 'text-neutral-600'}`}>
              تأسس الاستوديو في لندن مع مكاتب في زيورخ وطوكيو، ونحن نرفض القوالب الجاهزة لصالح الهندسة الرقمية المصممة خصيصاً. نؤمن بأن الفخامة الحقيقية في العصر الرقمي هي الوضوح والسرعة والتميز الجمالي الذي لا يُنسى.
            </p>
            <div className="grid grid-cols-2 gap-6 pt-4 border-t border-neutral-200 dark:border-neutral-800">
              <div>
                <span className="text-3xl font-bold font-mono">100%</span>
                <p className="mt-1 text-xs text-neutral-500">فرق عمل أولية مخضرمة لكل مشروع.</p>
              </div>
              <div>
                <span className="text-3xl font-bold font-mono">24</span>
                <p className="mt-1 text-xs text-neutral-500">جائزة عالمية في الابتكار والتصميم.</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 relative rounded-3xl overflow-hidden aspect-[4/3] border border-neutral-200 dark:border-neutral-800 shadow-2xl bg-neutral-200 dark:bg-neutral-900">
            <img 
              src="/src/assets/images/studio_team_1797396527311.jpg" 
              alt="مديرو الإبداع في استوديو تركي"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
              onError={(e) => {
                (e.target as HTMLElement).style.display = 'none';
              }}
            />
          </div>
        </div>
      </section>

      {/* Awards & Recognition */}
      <section id="journal" className="py-20 px-6 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold tracking-widest text-amber-600 dark:text-amber-500">التقدير العالمي</span>
          <h2 className="text-2xl sm:text-3xl font-bold mt-2">تكريم من كبرى مؤسسات التصميم الدولية.</h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { award: 'Awwwards', desc: 'موقع الشهر (×4)' },
            { award: 'Red Dot', desc: 'أفضل تصميم لعام 2025' },
            { award: 'FWA', desc: 'موقع اليوم المميز (×12)' },
            { award: 'Cannes Lions', desc: 'جائزة الأسد الذهبي للهوية' }
          ].map((item, idx) => (
            <div key={idx} className={`p-6 rounded-2xl border text-center ${isDarkMode ? 'bg-neutral-900/40 border-neutral-800' : 'bg-white border-neutral-200 shadow-sm'}`}>
              <h4 className="text-lg font-bold font-mono text-amber-600 dark:text-amber-500">{item.award}</h4>
              <p className="mt-1 text-xs text-neutral-500">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className={`py-28 px-6 border-t ${isDarkMode ? 'border-neutral-800 bg-neutral-950' : 'border-neutral-200 bg-neutral-100'}`}>
        <div className="max-w-5xl mx-auto text-center flex flex-col items-center gap-8">
          <span className="text-xs font-bold tracking-widest text-amber-600 dark:text-amber-500">مستعد للبدء؟</span>
          <h2 className="text-4xl sm:text-6xl font-bold tracking-tight max-w-3xl">
            دعنا نبتكر شيئاً استثنائياً حقاً <span className="font-editorial italic font-normal text-amber-600 dark:text-amber-500">معاً</span>.
          </h2>
          <p className={`max-w-xl text-base ${isDarkMode ? 'text-neutral-400' : 'text-neutral-600'}`}>
            سواء كنت تطلق علامة تجارية جديدة أو تطور منظومة رقمية قائمة، فإن شركائنا مستعدون لمناقشة رؤيتك.
          </p>
          <button
            onClick={() => setInquiryModalOpen(true)}
            className="px-10 py-5 text-xs font-bold tracking-widest bg-amber-500 hover:bg-amber-400 text-neutral-950 rounded-full transition-all flex items-center gap-3 shadow-xl shadow-amber-500/20"
          >
            <span>تقديم موجز المشروع</span>
            <ArrowUpRight size={16} className="rotate-90" />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className={`py-12 px-6 border-t ${isDarkMode ? 'border-neutral-800 bg-[#070707]' : 'border-neutral-300 bg-neutral-900 text-white'}`}>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-3">
            <span className="text-xl font-bold tracking-tighter uppercase">تركي</span>
            <span className="text-xs text-neutral-400">© 2026 استوديو تركي. كافة الحقوق محفوظة.</span>
          </div>

          <div className="flex items-center gap-8 text-xs font-medium text-neutral-400">
            <a href="#" className="hover:text-white transition-colors">سياسة الخصوصية</a>
            <a href="#" className="hover:text-white transition-colors">شروط الاستخدام</a>
            <a href="#" className="hover:text-white transition-colors">لينكد إن</a>
            <a href="#" className="hover:text-white transition-colors">منصة إكس</a>
            <a href="#" className="hover:text-white transition-colors">انستغرام</a>
          </div>
        </div>
      </footer>

      {/* Case Study Modal */}
      {selectedCaseStudy && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
          <div className={`relative w-full max-w-4xl rounded-3xl border p-8 sm:p-12 my-8 ${isDarkMode ? 'bg-neutral-900 border-neutral-800' : 'bg-white border-neutral-200'}`}>
            <button 
              onClick={() => setSelectedCaseStudy(null)}
              className="absolute top-6 left-6 p-2 rounded-full border border-neutral-700 hover:bg-neutral-800 text-neutral-300 transition-colors"
            >
              <X size={20} />
            </button>

            <div className="flex items-center gap-2 text-xs text-amber-500 font-mono mb-2">
              <span>{selectedCaseStudy.client}</span>
              <span>·</span>
              <span>{selectedCaseStudy.year}</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-bold">{selectedCaseStudy.title}</h2>
            <p className="mt-2 text-sm text-neutral-500 font-semibold">{selectedCaseStudy.category}</p>

            <div className="mt-8 aspect-[16/9] rounded-2xl overflow-hidden border border-neutral-800 bg-neutral-900">
              <img src={selectedCaseStudy.image} alt={selectedCaseStudy.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" onError={(e) => { (e.target as HTMLElement).style.display = 'none'; }} />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8 pt-8 border-t border-neutral-200 dark:border-neutral-800">
              <div className="md:col-span-2">
                <h4 className="text-sm font-bold tracking-wider text-amber-600 dark:text-amber-500 mb-3">نظرة عامة على المشروع</h4>
                <p className={`text-sm leading-relaxed ${isDarkMode ? 'text-neutral-300' : 'text-neutral-700'}`}>
                  {selectedCaseStudy.description}
                </p>
              </div>

              <div>
                <h4 className="text-sm font-bold tracking-wider text-amber-600 dark:text-amber-500 mb-3">المخرجات</h4>
                <ul className="space-y-2 text-xs">
                  {selectedCaseStudy.deliverables.map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <CheckCircle2 size={14} className="text-amber-500 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 pt-6 border-t border-neutral-200 dark:border-neutral-800">
                  <span className="text-xs text-neutral-500">الأثر المتحقق</span>
                  <p className="mt-1 text-sm font-bold font-mono text-amber-600 dark:text-amber-400">{selectedCaseStudy.metrics}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Inquiry Modal */}
      {inquiryModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
          <div className={`relative w-full max-w-2xl rounded-3xl border p-8 sm:p-10 my-8 ${isDarkMode ? 'bg-neutral-900 border-neutral-800' : 'bg-white border-neutral-200'}`}>
            <button 
              onClick={() => setInquiryModalOpen(false)}
              className="absolute top-6 left-6 p-2 rounded-full border border-neutral-700 hover:bg-neutral-800 text-neutral-300 transition-colors"
            >
              <X size={20} />
            </button>

            {isSubmitted ? (
              <div className="py-16 text-center flex flex-col items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center">
                  <CheckCircle2 size={32} />
                </div>
                <h3 className="text-2xl font-bold">تم استلام الموجز بنجاح</h3>
                <p className="text-sm text-neutral-500 max-w-md">
                  شكراً لك يا {clientName}. سيقوم أحد شركاء استوديو تركي بمراجعة طلبك والتواصل معك خلال 24 ساعة.
                </p>
              </div>
            ) : (
              <form onSubmit={handleInquirySubmit} className="space-y-6">
                <div>
                  <span className="text-xs font-bold tracking-widest text-amber-600 dark:text-amber-500">ابدأ الشراكة</span>
                  <h3 className="text-2xl font-bold mt-1">أخبرنا برؤيتك وطموحاتك.</h3>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-neutral-500 mb-2">مجال المشروع</label>
                    <div className="grid grid-cols-2 gap-3">
                      {['هوية العلامة التجارية', 'واجهات وتجارب المستخدم', 'الويب المكاني / WebGL', 'منظومة رقمية متكاملة'].map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setProjectType(type)}
                          className={`p-3 text-xs font-semibold rounded-xl border text-right transition-colors ${projectType === type ? 'border-amber-500 bg-amber-500/10 text-amber-600 dark:text-amber-400' : 'border-neutral-300 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/60 text-neutral-700 dark:text-neutral-300 hover:border-neutral-400'}`}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-neutral-500 mb-2">الميزانية التقديرية</label>
                    <div className="grid grid-cols-3 gap-3">
                      {['25 ألف - 50 ألف دولار', '50 ألف - 100 ألف دولار', '+100 ألف دولار'].map((range) => (
                        <button
                          key={range}
                          type="button"
                          onClick={() => setBudgetRange(range)}
                          className={`p-3 text-xs font-semibold rounded-xl border text-center transition-colors ${budgetRange === range ? 'border-amber-500 bg-amber-500/10 text-amber-600 dark:text-amber-400' : 'border-neutral-300 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/60 text-neutral-700 dark:text-neutral-300 hover:border-neutral-400'}`}
                        >
                          {range}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-neutral-500 mb-1">الاسم الكريم *</label>
                      <input 
                        type="text" 
                        required
                        value={clientName}
                        onChange={(e) => setClientName(e.target.value)}
                        placeholder="مثال: نايف العتيبي"
                        className="w-full px-4 py-3 rounded-xl border border-neutral-300 dark:border-neutral-800 bg-white dark:bg-neutral-950 text-neutral-900 dark:text-white text-sm focus:outline-none focus:border-amber-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-neutral-500 mb-1">البريد الإلكتروني للعمل *</label>
                      <input 
                        type="email" 
                        required
                        value={clientEmail}
                        onChange={(e) => setClientEmail(e.target.value)}
                        placeholder="naif@company.com"
                        className="w-full px-4 py-3 rounded-xl border border-neutral-300 dark:border-neutral-800 bg-white dark:bg-neutral-950 text-neutral-900 dark:text-white text-sm focus:outline-none focus:border-amber-500 text-left"
                        dir="ltr"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-neutral-500 mb-1">الشركة أو المنظمة</label>
                    <input 
                      type="text" 
                      value={clientCompany}
                      onChange={(e) => setClientCompany(e.target.value)}
                      placeholder="مثال: مجموعة تركي للاستثمار"
                      className="w-full px-4 py-3 rounded-xl border border-neutral-300 dark:border-neutral-800 bg-white dark:bg-neutral-950 text-neutral-900 dark:text-white text-sm focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-neutral-500 mb-1">تفاصيل وأهداف المشروع</label>
                    <textarea 
                      rows={3}
                      value={clientMessage}
                      onChange={(e) => setClientMessage(e.target.value)}
                      placeholder="شاركنا نبذة عن أهدافك، الجدول الزمني، والتحديات الحالية..."
                      className="w-full px-4 py-3 rounded-xl border border-neutral-300 dark:border-neutral-800 bg-white dark:bg-neutral-950 text-neutral-900 dark:text-white text-sm focus:outline-none focus:border-amber-500 resize-none"
                    ></textarea>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 text-xs font-bold tracking-widest bg-amber-500 hover:bg-amber-400 text-neutral-950 rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg"
                >
                  <span>إرسال موجز المشروع</span>
                  <Send size={14} className="rotate-180" />
                </button>
              </form>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
