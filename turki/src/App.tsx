import React, { useState, useEffect, useRef } from 'react';
import {
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  Plus,
  Minus,
  X,
  Check,
  Copy,
  Sparkles,
  Globe,
  Send,
  Layers,
  Cpu,
  Palette,
  Compass,
  Code2,
  TrendingUp,
  ChevronLeft,
  ChevronRight,
  Play
} from 'lucide-react';

type Lang = 'ar' | 'en';

interface Project {
  id: string;
  number: string;
  title: { ar: string; en: string };
  category: { ar: string; en: string };
  categoryKey: string;
  year: string;
  client: { ar: string; en: string };
  summary: { ar: string; en: string };
  challenge: { ar: string; en: string };
  solution: { ar: string; en: string };
  metrics: { label: { ar: string; en: string }; value: string }[];
  image: string;
  secondaryImage: string;
  tags: string[];
  aspect: 'wide' | 'tall' | 'square';
}

interface ServiceItem {
  number: string;
  title: { ar: string; en: string };
  description: { ar: string; en: string };
  deliverables: { ar: string[]; en: string[] };
  image: string;
}

const PROJECTS: Project[] = [
  {
    id: 'noor-architecture',
    number: '01',
    title: { ar: 'نور للعمارة المعاصرة', en: 'NOOR ARCHITECTURE' },
    category: { ar: 'الهوية البصرية وتجربة الويب', en: 'Brand Identity & Web Experience' },
    categoryKey: 'web',
    year: '2026',
    client: { ar: 'مجموعة نور المعمارية — الرياض', en: 'Noor Architectural Group — Riyadh' },
    summary: {
      ar: 'إعادة صياغة الحضور الرقمي والهوية البصرية لاستوديو عمارة معاصرة يمزج بين الضوء والكتلة الخرسانية.',
      en: 'Reimagining the digital presence and visual identity for a contemporary architecture studio blending light and monolithic concrete.'
    },
    challenge: {
      ar: 'نقل الإحساس الفراغي والمعماري للمشاريع الواقعية إلى شاشة رقمية دون التضحية بسرعة الأداء أو بساطة التصفح.',
      en: 'Translating spatial architectural sensations onto a digital screen without sacrificing performance or navigational clarity.'
    },
    solution: {
      ar: 'بناء نظام تحريري يعتمد على الشبكات غير المتماثلة، والانتقالات السينمائية السلسة، وتباين الأبيض والأسود لإبراز المشاريع كأعمال فنية.',
      en: 'Crafted an editorial system built on asymmetric grids, fluid cinematic transitions, and stark monochrome contrast.'
    },
    metrics: [
      { label: { ar: 'زيادة التفاعل الرقمي', en: 'Digital Engagement Lift' }, value: '+240%' },
      { label: { ar: 'متوسط مدة الجلسة', en: 'Avg. Session Duration' }, value: '04:35' },
      { label: { ar: 'جوائز تصميم عالمية', en: 'Design Recognitions' }, value: '03' }
    ],
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85',
    secondaryImage: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1400&q=85',
    tags: ['Art Direction', 'WebGL Motion', 'Design System'],
    aspect: 'wide'
  },
  {
    id: 'kayan-ai',
    number: '02',
    title: { ar: 'منصة كيان للذكاء الاصطناعي', en: 'KAYAN AI SYSTEMS' },
    category: { ar: 'المنتجات الرقمية والذكاء الاصطناعي', en: 'AI Product & Interface Design' },
    categoryKey: 'ai',
    year: '2026',
    client: { ar: 'شركة كيان للتقنيات المتقدمة', en: 'Kayan Advanced Technologies' },
    summary: {
      ar: 'تصميم واجهة تشغيلية وهوية علامة تجارية لمنظومة ذكاء اصطناعي مؤسسية تتسم بالدقة والوضوح.',
      en: 'Designing an operational interface and brand identity for an enterprise AI ecosystem built on clarity and precision.'
    },
    challenge: {
      ar: 'تبسيط البيانات الضخمة والنماذج التنبؤية المعقدة في تجربة استخدام بديهية ومريحة بصرياً.',
      en: 'Distilling complex predictive models and massive data streams into an intuitive, visually serene user experience.'
    },
    solution: {
      ar: 'ابتكار لغة بصرية هندسية ونظام مكونات تفاعلي يعتمد على التباين العالي والحركة الدقيقة الموجهة للانتباه.',
      en: 'Engineered a geometric visual language and interactive component architecture driven by high contrast and purposeful micro-motion.'
    },
    metrics: [
      { label: { ar: 'سرعة إنجاز المهام', en: 'Task Completion Speed' }, value: '3.2x' },
      { label: { ar: 'معدل رضا المستخدمين', en: 'User Satisfaction' }, value: '98.4%' },
      { label: { ar: 'مكونات نظام التصميم', en: 'Design System Tokens' }, value: '180+' }
    ],
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1400&q=85',
    secondaryImage: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=1400&q=85',
    tags: ['AI Interface', 'Brand Strategy', 'React Architecture'],
    aspect: 'tall'
  },
  {
    id: 'athar-gallery',
    number: '03',
    title: { ar: 'معرض أثر للفن المعاصر', en: 'ATHAR ART BIENNALE' },
    category: { ar: 'الهوية التجارية والتجارب التفاعلية', en: 'Brand Identity & Digital Exhibition' },
    categoryKey: 'brand',
    year: '2025',
    client: { ar: 'مؤسسة أثر الثقافية', en: 'Athar Cultural Foundation' },
    summary: {
      ar: 'هوية بصرية متكاملة وتجربة رقمية تفاعلية لبينالي الفنون المعاصرة تجمع بين الخط العربي والهندسة الحديثة.',
      en: 'Comprehensive visual identity and digital exhibition experience uniting Arabic typography with modernist geometry.'
    },
    challenge: {
      ar: 'بناء هوية مرنة تعمل بكفاءة على الملصقات العملاقة، الكتيبات المطبوعة، والمنصة الرقمية التفاعلية.',
      en: 'Creating a fluid identity capable of scaling from monumental street posters to an interactive digital archive.'
    },
    solution: {
      ar: 'تطوير نظام طباعي جريء يرتكز على التباين الحاد والحركة المستمرة المستوحاة من إيقاع الخط.',
      en: 'Developed a bold typographic grid anchored by stark contrast and kinetic rhythm.'
    },
    metrics: [
      { label: { ar: 'زوار المنصة الرقمية', en: 'Digital Exhibition Visitors' }, value: '420K' },
      { label: { ar: 'تغطية إعلامية دولية', en: 'Global Press Features' }, value: '45+' },
      { label: { ar: 'نمو مبيعات التذاكر', en: 'Ticket Conversion Lift' }, value: '+185%' }
    ],
    image: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=1400&q=85',
    secondaryImage: 'https://images.unsplash.com/photo-1518998053901-5348d3961a04?auto=format&fit=crop&w=1400&q=85',
    tags: ['Visual Identity', 'Typography', 'Exhibition Web'],
    aspect: 'square'
  },
  {
    id: 'sada-audio',
    number: '04',
    title: { ar: 'صدى للصوتيات الفاخرة', en: 'SADA ACOUSTICS' },
    category: { ar: 'تصميم وتطوير المواقع', en: 'Digital Flagship & E-Commerce' },
    categoryKey: 'web',
    year: '2025',
    client: { ar: 'صدى للهندسة الصوتية', en: 'Sada Acoustic Engineering' },
    summary: {
      ar: 'متجر رقمي وتجربة استكشاف ثلاثية الأبعاد لسماعات ومعدات صوتية مصممة بدقة متناهية.',
      en: 'Digital flagship and interactive product showcase for precision-crafted acoustic hardware.'
    },
    challenge: {
      ar: 'إبراز جودة الخامات المعدنية والهندسة الصوتية الدقيقة عبر تجربة تصفح غامرة وسريعة.',
      en: 'Conveying tactile metal finishes and acoustic precision through an immersive, high-speed web experience.'
    },
    solution: {
      ar: 'تصميم مشاهد سينمائية داكنة مع إضاءة درامية وتأثيرات تمرير تفاعلية تكشف تفاصيل المنتج تدريجياً.',
      en: 'Crafted dark cinematic scenes with dramatic lighting and scroll-driven reveals exposing hardware craftsmanship.'
    },
    metrics: [
      { label: { ar: 'ارتفاع معدل التحويل', en: 'Conversion Rate Uplift' }, value: '+162%' },
      { label: { ar: 'درجة سرعة الأداء', en: 'Lighthouse Performance' }, value: '99/100' },
      { label: { ar: 'متوسط قيمة الطلب', en: 'Average Order Value' }, value: '+48%' }
    ],
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1600&q=85',
    secondaryImage: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=1400&q=85',
    tags: ['Product Launch', 'Motion Direction', 'E-Commerce'],
    aspect: 'wide'
  }
];

const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: { ar: 'الاستراتيجية الإبداعية', en: 'Creative Strategy' },
    description: {
      ar: 'نحدد جوهر العلامة التجارية، تموضعها في السوق، وصوتها الفريد لصناعة ميزة تنافسية مستدامة.',
      en: 'Defining brand essence, market positioning, and unmistakable voice to forge lasting competitive advantage.'
    },
    deliverables: {
      ar: ['تموضع العلامة التجارية', 'البحث وتحليل المنافسين', 'السرد القصصي الاستراتيجي', 'خارطة الطريق الرقمية'],
      en: ['Brand Positioning', 'Competitive Intelligence', 'Strategic Storytelling', 'Digital Roadmap']
    },
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1200&q=85'
  },
  {
    number: '02',
    title: { ar: 'تصميم التجارب الرقمية', en: 'Digital Experience Design' },
    description: {
      ar: 'نصمم واجهات وتجارب مستخدم استثنائية تمزج بين الجمال التحريري وسهولة الاستخدام المطلقة.',
      en: 'Crafting extraordinary user interfaces and journeys blending editorial beauty with effortless usability.'
    },
    deliverables: {
      ar: ['تصميم واجهات UI/UX', 'النماذج الأولية التفاعلية', 'أنظمة التصميم الشاملة', 'توجيه الحركة التفاعلية'],
      en: ['UI/UX Architecture', 'Interactive Prototyping', 'Design Systems', 'Motion Direction']
    },
    image: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=1200&q=85'
  },
  {
    number: '03',
    title: { ar: 'تصميم وتطوير المواقع', en: 'Web Design & Engineering' },
    description: {
      ar: 'نطور منصات ومواقع إلكترونية فائقة السرعة مدعومة بأحدث تقنيات الحركة والانتقالات السينمائية.',
      en: 'Engineering ultra-fast web platforms powered by cutting-edge motion choreography and clean architecture.'
    },
    deliverables: {
      ar: ['تطوير React & Next.js', 'حركات GSAP السينمائية', 'تحسين الأداء والسيو SEO', 'متاجر إلكترونية مخصصة'],
      en: ['React & Next.js Builds', 'GSAP Choreography', 'Performance & Technical SEO', 'Bespoke Commerce']
    },
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1200&q=85'
  },
  {
    number: '04',
    title: { ar: 'بناء الهوية التجارية', en: 'Brand Identity Systems' },
    description: {
      ar: 'نبتكر هويات بصرية أيقونية وشعارات هندسية متكاملة تترسخ في الذاكرة عبر جميع نقاط الاتصال.',
      en: 'Creating iconic visual identities and geometric wordmarks engineered to endure across every touchpoint.'
    },
    deliverables: {
      ar: ['تصميم الشعارات والرموز', 'الهوية البصرية الكاملة', 'إرشادات العلامة Brand Book', 'التوجيه الفني والتصوير'],
      en: ['Logo & Wordmark Design', 'Visual Identity Systems', 'Comprehensive Brand Books', 'Art Direction']
    },
    image: 'https://images.unsplash.com/photo-1634942537034-2531766767d1?auto=format&fit=crop&w=1200&q=85'
  },
  {
    number: '05',
    title: { ar: 'التقنية والذكاء الاصطناعي', en: 'Technology & AI Solutions' },
    description: {
      ar: 'ندمج حلول الذكاء الاصطناعي التوليدي والأتمتة الذكية في المنتجات الرقمية لتعزيز الكفاءة والابتكار.',
      en: 'Integrating generative AI and intelligent automation into digital products to accelerate innovation.'
    },
    deliverables: {
      ar: ['تطبيقات الذكاء الاصطناعي', 'المساعدات الذكية المخصصة', 'تطوير البرمجيات السحابية', 'ربط الأنظمة والـ APIs'],
      en: ['AI-Powered Products', 'Custom AI Assistants', 'Cloud Web Applications', 'API & System Architecture']
    },
    image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=1200&q=85'
  },
  {
    number: '06',
    title: { ar: 'التسويق والنمو الرقمي', en: 'Digital Marketing & Growth' },
    description: {
      ar: 'نطلق حملات رقمية إبداعية مدفوعة بالبيانات لتحويل الانتباه إلى ولاء ونمو ملموس في الأعمال.',
      en: 'Launching data-informed creative campaigns that turn brand attention into measurable business growth.'
    },
    deliverables: {
      ar: ['استراتيجيات الإطلاق', 'إنتاج المحتوى الإبداعي', 'تحسين معدل التحويل CRO', 'إدارة الحضور الرقمي'],
      en: ['Go-To-Market Launches', 'Creative Content Production', 'Conversion Optimization', 'Digital Brand Growth']
    },
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=85'
  }
];

const TESTIMONIALS = [
  {
    quote: {
      ar: '«تعاوننا مع استوديو TURKI نقل علامتنا التجارية إلى مستوى عالمي. الدقة في التفاصيل البصرية والحركات السينمائية جعلت موقعنا يتفوق على كافة المنافسين في المنطقة.»',
      en: '“Partnering with TURKI elevated our brand onto a global stage. Their obsessive attention to typographic precision and cinematic motion set a new benchmark in our industry.”'
    },
    author: { ar: 'م. فيصل العتيبي', en: 'Eng. Faisal Al-Otaibi' },
    role: { ar: 'الرئيس التنفيذي — مجموعة نور المعمارية', en: 'CEO — Noor Architectural Group' }
  },
  {
    quote: {
      ar: '«فريق TURKI لا يصمم مجرد مواقع، بل يبني تجارب رقمية متكاملة تجمع بين الاستراتيجية العميقة والتنفيذ الهندسي المتقن. النتيجة فاقت كل توقعاتنا.»',
      en: '“TURKI doesn’t just build websites; they architect holistic digital experiences uniting deep strategy with flawless engineering. The outcome exceeded every KPI.”'
    },
    author: { ar: 'سارة المنصور', en: 'Sara Al-Mansour' },
    role: { ar: 'نائب الرئيس للتسويق — شركة كيان للذكاء الاصطناعي', en: 'VP of Brand — Kayan AI Systems' }
  },
  {
    quote: {
      ar: '«منذ اللحظة الأولى شعرنا أننا نعمل مع وكالة عالمية تفهم روح العلامة وتحول الأفكار المعقدة إلى تصميم بسيط وفخم لا يُنسى.»',
      en: '“From day one, it felt like working with a premier international studio capable of distilling complex ideas into unforgettable, restrained luxury.”'
    },
    author: { ar: 'طارق الدوسري', en: 'Tariq Al-Dosari' },
    role: { ar: 'المؤسس — صدى للصوتيات الفاخرة', en: 'Founder — Sada Acoustics' }
  }
];

const FAQS = [
  {
    q: {
      ar: 'ما الذي يميز استوديو TURKI عن الوكالات التقليدية؟',
      en: 'What sets TURKI Studio apart from traditional agencies?'
    },
    a: {
      ar: 'نحن نرفض القوالب الجاهزة والحلول النمطية. كل مشروع في TURKI يُبنى من الصفر بوصفه عملاً فنياً وهندسياً مخصصاً يجمع بين التوجه البصري الجريء، الأداء فائق السرعة، والاستراتيجية التجارية الواضحة.',
      en: 'We reject templates and cookie-cutter solutions. Every TURKI engagement is crafted from the ground up as a bespoke piece of design and engineering—uniting bold art direction, high-speed performance, and commercial strategy.'
    }
  },
  {
    q: {
      ar: 'كم تستغرق مدة تنفيذ مشروع متكامل (هوية وموقع إلكتروني)؟',
      en: 'What is the typical timeline for a full brand and web project?'
    },
    a: {
      ar: 'تتراوح مدة المشاريع المتكاملة عادةً بين 6 إلى 12 أسبوعاً، مقسمة بوضوح على مراحل الاستراتيجية، التصميم البصري التفاعلي، التطوير الهندسي، واختبارات الأداء والإطلاق.',
      en: 'End-to-end projects typically span 6 to 12 weeks, structured transparently across Strategy, Art Direction & UI/UX, Engineering & Motion, and QA Launch.'
    }
  },
  {
    q: {
      ar: 'هل يدعم الموقع اللغتين العربية والإنجليزية بشكل كامل؟',
      en: 'Do you build fully bilingual Arabic (RTL) and English (LTR) experiences?'
    },
    a: {
      ar: 'نعم، نتخصص في تصميم وتطوير التجارب ثنائية اللغة مع مراعاة التوازن الطباعي الدقيق لاتجاه الكتابة من اليمين إلى اليسار (RTL) ومن اليسار إلى اليمين (LTR) دون أي خلل في الحركات أو التخطيط.',
      en: 'Yes. We specialize in native bilingual architectures with bespoke typographic pairing and seamless RTL/LTR layout mirroring without compromising motion or grid harmony.'
    }
  },
  {
    q: {
      ar: 'كيف يمكننا بدء مشروع جديد مع TURKI؟',
      en: 'How do we initiate a new project with TURKI?'
    },
    a: {
      ar: 'يمكنك تعبئة نموذج بدء المشروع في أسفل الصفحة مع توضيح فكرتك ونطاق العمل، وسيقوم فريقنا الاستراتيجي بمراجعة التفاصيل والتواصل معك خلال 24 ساعة لترتيب جلسة استكشافية.',
      en: 'Simply complete the project inquiry form at the bottom of the page with your vision and scope. Our strategy directors review every brief and respond within 24 hours to schedule a discovery session.'
    }
  }
];

const TurkiWordmark: React.FC<{ className?: string; showMark?: boolean }> = ({
  className = 'h-8',
  showMark = true
}) => (
  <div className="inline-flex items-center gap-3 select-none" dir="ltr">
    {showMark && (
      <svg
        viewBox="0 0 40 40"
        fill="none"
        className="w-8 h-8 shrink-0"
        aria-hidden="true"
      >
        <rect x="1" y="1" width="38" height="38" stroke="currentColor" strokeWidth="1.5" />
        <path d="M9 11H31V16H22.5V30H17.5V16H9V11Z" fill="currentColor" />
        <circle cx="29.5" cy="27.5" r="2.5" fill="#FF4500" />
      </svg>
    )}
    <svg
      viewBox="0 0 198 36"
      fill="none"
      className={className}
      aria-label="TURKI"
    >
      {/* T */}
      <path d="M2 4H32V10.5H20.5V32H13.5V10.5H2V4Z" fill="currentColor" />
      {/* U */}
      <path
        d="M40 4H47V20.5C47 24.2 49.4 26.2 53.2 26.2C57 26.2 59.4 24.2 59.4 20.5V4H66.4V20.8C66.4 28.1 61.1 32.6 53.2 32.6C45.3 32.6 40 28.1 40 20.8V4Z"
        fill="currentColor"
      />
      {/* R */}
      <path
        d="M77 4H93.5C100.8 4 105.2 7.8 105.2 13.8C105.2 18.2 102.6 21.4 98.2 22.6L106 32H97.6L90.8 23.4H84V32H77V4ZM84 10V17.6H92.8C96.2 17.6 98.1 16.1 98.1 13.8C98.1 11.5 96.2 10 92.8 10H84Z"
        fill="currentColor"
      />
      {/* K */}
      <path
        d="M115 4H122V15.6L134.2 4H143.2L129.4 16.8L144 32H134.8L122 18.5V32H115V4Z"
        fill="currentColor"
      />
      {/* I */}
      <path d="M153 4H160V32H153V4Z" fill="currentColor" />
      {/* Signature Dot */}
      <rect x="171" y="25" width="7" height="7" fill="#FF4500" />
    </svg>
  </div>
);

export function App() {
  const [lang, setLang] = useState<Lang>('ar');
  const [loading, setLoading] = useState<boolean>(true);
  const [loadProgress, setLoadProgress] = useState<number>(0);
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const [hoveredMenuIdx, setHoveredMenuIdx] = useState<number>(0);
  const [activeServiceIdx, setActiveServiceIdx] = useState<number>(0);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [testimonialIdx, setTestimonialIdx] = useState<number>(0);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [scrollY, setScrollY] = useState<number>(0);
  const [cursorPos, setCursorPos] = useState<{ x: number; y: number }>({ x: -100, y: -100 });
  const [cursorLabel, setCursorLabel] = useState<string>('');
  const [cursorActive, setCursorActive] = useState<boolean>(false);

  // Contact Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: 'web',
    details: '',
    honeypot: ''
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const isRtl = lang === 'ar';

  // Preloader sequence
  useEffect(() => {
    const interval = setInterval(() => {
      setLoadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setLoading(false), 350);
          return 100;
        }
        const step = Math.floor(Math.random() * 14) + 6;
        return Math.min(100, prev + step);
      });
    }, 55);
    return () => clearInterval(interval);
  }, []);

  // Scroll listener for parallax and navbar
  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Custom cursor tracking
  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', moveCursor, { passive: true });
    return () => window.removeEventListener('mousemove', moveCursor);
  }, []);

  // Update document dir & lang
  useEffect(() => {
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang, isRtl]);

  // Lock body scroll when overlay is open
  useEffect(() => {
    if (menuOpen || activeProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [menuOpen, activeProject]);

  const navItems = [
    { num: '01', label: { ar: 'من نحن', en: 'About Us' }, href: '#about', preview: PROJECTS[0].image },
    { num: '02', label: { ar: 'خدماتنا', en: 'Services' }, href: '#services', preview: SERVICES[1].image },
    { num: '03', label: { ar: 'أعمالنا', en: 'Selected Work' }, href: '#work', preview: PROJECTS[1].image },
    { num: '04', label: { ar: 'الاستوديو', en: 'The Studio' }, href: '#studio', preview: PROJECTS[2].image },
    { num: '05', label: { ar: 'تواصل معنا', en: 'Contact' }, href: '#contact', preview: PROJECTS[3].image }
  ];

  const filteredProjects =
    selectedCategory === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.categoryKey === selectedCategory);

  const handleCopyColor = (hex: string) => {
    navigator.clipboard?.writeText(hex);
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 1800);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.honeypot) return; // bot protection
    if (!formData.name.trim() || !formData.email.trim()) return;
    setFormSubmitted(true);
  };

  return (
    <div
      dir={isRtl ? 'rtl' : 'ltr'}
      className={`min-h-screen bg-[#0A0A0A] text-[#F5F5F2] ${
        isRtl ? 'font-ar' : 'font-en'
      } overflow-x-hidden relative`}
    >
      {/* Custom Interactive Cursor (Desktop) */}
      <div
        className="pointer-events-none fixed top-0 left-0 z-[100] hidden lg:flex items-center justify-center transition-transform duration-150 ease-out"
        style={{
          transform: `translate3d(${cursorPos.x - (cursorActive ? 44 : 10)}px, ${
            cursorPos.y - (cursorActive ? 44 : 10)
          }px, 0)`
        }}
      >
        <div
          className={`rounded-full flex items-center justify-center transition-all duration-300 ${
            cursorActive
              ? 'w-[88px] h-[88px] bg-[#FF4500] text-white scale-100 shadow-2xl'
              : 'w-5 h-5 bg-[#F5F5F2] mix-blend-difference'
          }`}
        >
          {cursorActive && (
            <span className="text-[11px] font-bold tracking-wider uppercase text-center px-2 leading-tight">
              {cursorLabel}
            </span>
          )}
        </div>
      </div>

      {/* Cinematic Preloader */}
      <div
        className={`fixed inset-0 z-[90] bg-[#0A0A0A] flex flex-col justify-between p-6 md:p-12 transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] ${
          loading ? 'translate-y-0' : '-translate-y-full pointer-events-none'
        }`}
      >
        <div className="flex items-center justify-between text-xs uppercase tracking-[0.25em] text-[#737373]">
          <span>TURKI STUDIO — RIYADH / GLOBAL</span>
          <span>{isRtl ? 'تحميل التجربة' : 'LOADING EXPERIENCE'}</span>
        </div>

        <div className="flex flex-col items-center justify-center gap-8">
          <div className="scale-125 md:scale-150 text-[#F5F5F2]">
            <TurkiWordmark className="h-10 md:h-12" />
          </div>
          <div className="w-64 md:w-96 h-[2px] bg-white/10 overflow-hidden">
            <div
              className="h-full bg-[#FF4500] transition-all duration-150"
              style={{ width: `${loadProgress}%` }}
            />
          </div>
        </div>

        <div className="flex items-end justify-between">
          <span className="text-xs text-[#737373] tracking-widest uppercase">
            {isRtl ? 'الإبداع الرقمي والهوية' : 'DIGITAL CRAFT & IDENTITY'}
          </span>
          <span className="font-en text-5xl md:text-7xl font-bold tracking-tighter tabular-nums">
            {String(loadProgress).padStart(2, '0')}%
          </span>
        </div>
      </div>

      {/* Top Navigation Bar */}
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrollY > 60
            ? 'bg-[#0A0A0A]/85 backdrop-blur-xl border-b border-white/10 py-4'
            : 'bg-transparent py-6 md:py-8'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 flex items-center justify-between">
          <a
            href="#hero"
            className="text-[#F5F5F2] hover:opacity-80 transition-opacity"
            aria-label="TURKI Home"
          >
            <TurkiWordmark className="h-7 md:h-8" />
          </a>

          {/* Desktop Quick Links */}
          <nav className="hidden lg:flex items-center gap-8 text-sm font-medium">
            {navItems.map((item) => (
              <a
                key={item.num}
                href={item.href}
                className="group flex items-center gap-2 text-[#F5F5F2]/80 hover:text-white transition-colors"
              >
                <span className="font-en text-[11px] text-[#FF4500]">{item.num}</span>
                <span>{item.label[lang]}</span>
              </a>
            ))}
          </nav>

          {/* Right Controls: Language Toggle, Start Project CTA, Fullscreen Menu Trigger */}
          <div className="flex items-center gap-3 md:gap-4">
            <button
              onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}
              className="px-3.5 py-2 rounded-full border border-white/15 hover:border-white/40 text-xs font-semibold tracking-wider flex items-center gap-1.5 transition-all"
              aria-label="Switch Language"
            >
              <Globe className="w-3.5 h-3.5 text-[#FF4500]" />
              <span>{lang === 'ar' ? 'EN' : 'عربي'}</span>
            </button>

            <a
              href="#contact"
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F5F5F2] text-[#0A0A0A] hover:bg-[#FF4500] hover:text-white text-xs md:text-sm font-bold transition-all duration-300"
            >
              <span>{isRtl ? 'ابدأ مشروعك' : 'Start a Project'}</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <button
              onClick={() => setMenuOpen(true)}
              className="inline-flex items-center gap-3 px-4 py-2.5 rounded-full border border-white/20 hover:border-[#FF4500] bg-white/5 text-xs font-bold tracking-widest uppercase transition-all"
              aria-label="Open Menu"
            >
              <span className="hidden md:inline">{isRtl ? 'القائمة' : 'MENU'}</span>
              <div className="flex flex-col gap-1 w-4">
                <span className="w-full h-[1.5px] bg-current" />
                <span className="w-2/3 h-[1.5px] bg-[#FF4500] self-end" />
              </div>
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Interactive Navigation Drawer */}
      <div
        className={`fixed inset-0 z-[80] bg-[#0A0A0A] text-[#F5F5F2] transition-all duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] ${
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="h-full max-w-[1440px] mx-auto px-6 md:px-12 py-8 flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-white/10 pb-6">
            <TurkiWordmark className="h-7 md:h-8" />
            <button
              onClick={() => setMenuOpen(false)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/20 hover:bg-[#FF4500] hover:border-[#FF4500] text-xs font-bold tracking-widest uppercase transition-all"
            >
              <span>{isRtl ? 'إغلاق' : 'CLOSE'}</span>
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center my-auto py-8">
            <div className="lg:col-span-7 flex flex-col gap-3 md:gap-4">
              {navItems.map((item, idx) => (
                <a
                  key={item.num}
                  href={item.href}
                  onMouseEnter={() => setHoveredMenuIdx(idx)}
                  onClick={() => setMenuOpen(false)}
                  className="group flex items-baseline gap-4 md:gap-6 py-2 border-b border-white/5 hover:border-white/25 transition-all"
                >
                  <span className="font-en text-sm md:text-lg font-bold text-[#FF4500]">
                    {item.num}
                  </span>
                  <span className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight group-hover:translate-x-2 rtl:group-hover:-translate-x-2 transition-transform duration-300">
                    {item.label[lang]}
                  </span>
                  <ArrowUpRight className="w-6 h-6 md:w-8 md:h-8 opacity-0 group-hover:opacity-100 text-[#FF4500] ms-auto transition-opacity" />
                </a>
              ))}
            </div>

            {/* Dynamic Preview Frame */}
            <div className="hidden lg:block lg:col-span-5">
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-white/15 bg-[#141414]">
                <img
                  src={navItems[hoveredMenuIdx].preview}
                  alt={navItems[hoveredMenuIdx].label[lang]}
                  className="w-full h-full object-cover transition-all duration-700 scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-8">
                  <span className="font-en text-xs text-[#FF4500] tracking-widest uppercase mb-2">
                    {navItems[hoveredMenuIdx].num} / TURKI STUDIO
                  </span>
                  <p className="text-2xl font-bold">{navItems[hoveredMenuIdx].label[lang]}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#737373]">
            <div className="flex items-center gap-6">
              <a href="#contact" onClick={() => setMenuOpen(false)} className="hover:text-white transition-colors">
                INSTAGRAM
              </a>
              <a href="#contact" onClick={() => setMenuOpen(false)} className="hover:text-white transition-colors">
                BEHANCE
              </a>
              <a href="#contact" onClick={() => setMenuOpen(false)} className="hover:text-white transition-colors">
                LINKEDIN
              </a>
              <a href="#contact" onClick={() => setMenuOpen(false)} className="hover:text-white transition-colors">
                X / TWITTER
              </a>
            </div>
            <span className="font-en">HELLO@TURKI.STUDIO</span>
          </div>
        </div>
      </div>

      {/* SECTION 01: CINEMATIC HERO */}
      <section
        id="hero"
        className="relative min-h-screen flex flex-col justify-between pt-32 pb-10 px-6 md:px-12 overflow-hidden editorial-grid"
      >
        {/* Ambient Parallax Backdrop */}
        <div
          className="absolute inset-0 pointer-events-none opacity-35"
          style={{
            transform: `translate3d(0, ${scrollY * 0.22}px, 0)`
          }}
        >
          <img
            src="https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?auto=format&fit=crop&w=2000&q=85"
            alt="TURKI Creative Visual"
            className="w-full h-[115%] object-cover grayscale contrast-125"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A] via-[#0A0A0A]/65 to-[#0A0A0A]" />
        </div>

        {/* Top Editorial Metadata */}
        <div className="relative z-10 max-w-[1440px] w-full mx-auto flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6 text-xs uppercase tracking-[0.2em] text-[#A3A3A3]">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-[#FF4500] animate-pulse" />
            <span>
              {isRtl
                ? 'وكالة الإبداع الرقمي والتصميم الاستراتيجي'
                : 'DIGITAL CREATIVE & STRATEGIC DESIGN AGENCY'}
            </span>
          </div>
          <div className="font-en">EST. 2026 — RIYADH / GLOBAL</div>
        </div>

        {/* Center Monumental Typography & Brand Presence */}
        <div className="relative z-10 max-w-[1440px] w-full mx-auto my-auto py-12">
          <div className="mb-8 inline-flex items-center gap-3 px-4 py-1.5 rounded-full border border-white/15 bg-white/5 backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-[#FF4500]" />
            <span className="text-xs font-medium tracking-wide">
              {isRtl
                ? 'نصمم العلامات التي تقود المستقبل'
                : 'ARCHITECTING CATEGORY-DEFINING BRANDS'}
            </span>
          </div>

          <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-[7.2rem] font-bold tracking-tight leading-[1.04]">
            {isRtl ? (
              <>
                <span className="block">أفكار كبيرة.</span>
                <span className="block text-white/90">إبداع بلا حدود.</span>
                <span className="inline-flex items-center gap-4 text-[#FF4500] font-en tracking-tighter mt-2">
                  TURKI.
                </span>
              </>
            ) : (
              <>
                <span className="block">BIG IDEAS.</span>
                <span className="block text-white/90">BOUNDLESS CRAFT.</span>
                <span className="inline-flex items-center gap-4 text-[#FF4500] tracking-tighter mt-2">
                  TURKI.
                </span>
              </>
            )}
          </h1>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <p className="lg:col-span-5 text-base md:text-lg text-[#A3A3A3] leading-relaxed">
              {isRtl
                ? 'في TURKI، نمزج بين الجرأة الفنية، الهندسة الرقمية المتقنة، والاستراتيجية العميقة لبناء مواقع وهويات تجارية تترك أثراً لا يُمحى.'
                : 'At TURKI, we fuse audacious art direction, precision digital engineering, and sharp strategy to build websites and brands that command attention.'}
            </p>

            <div className="lg:col-span-7 flex flex-wrap items-center lg:justify-end gap-4">
              <a
                href="#contact"
                onMouseEnter={() => {
                  setCursorActive(true);
                  setCursorLabel(isRtl ? 'ابدأ الآن' : 'LET’S TALK');
                }}
                onMouseLeave={() => setCursorActive(false)}
                className="group inline-flex items-center gap-4 px-8 py-4 rounded-full bg-[#FF4500] hover:bg-[#F5F5F2] text-white hover:text-[#0A0A0A] font-bold text-sm md:text-base transition-all duration-300"
              >
                <span>{isRtl ? 'ابدأ مشروعاً جديداً' : 'Start a New Project'}</span>
                <span className="w-8 h-8 rounded-full bg-black/20 group-hover:bg-black/10 flex items-center justify-center transition-transform group-hover:rotate-45">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </a>

              <a
                href="#work"
                className="inline-flex items-center gap-3 px-8 py-4 rounded-full border border-white/20 hover:border-white text-sm md:text-base font-semibold transition-all"
              >
                <span>{isRtl ? 'استكشف أعمالنا' : 'Explore Selected Work'}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Scroll Indicator & Featured Showreel Card */}
        <div className="relative z-10 max-w-[1440px] w-full mx-auto flex items-end justify-between gap-6 pt-6 border-t border-white/10">
          <a
            href="#about"
            className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-[#A3A3A3] hover:text-white transition-colors"
          >
            <span className="w-6 h-10 rounded-full border border-white/25 flex items-start justify-center p-1.5">
              <span className="w-1 h-2 rounded-full bg-[#FF4500] animate-bounce" />
            </span>
            <span>{isRtl ? 'مرر للاستكشاف' : 'SCROLL TO EXPLORE'}</span>
          </a>

          <div className="hidden md:flex items-center gap-8 text-xs text-[#A3A3A3]">
            <div>
              <span className="block font-en text-white text-lg font-bold">48+</span>
              <span>{isRtl ? 'مشروع رقمي منجز' : 'Digital Flagships'}</span>
            </div>
            <div className="w-[1px] h-8 bg-white/15" />
            <div>
              <span className="block font-en text-white text-lg font-bold">14</span>
              <span>{isRtl ? 'جائزة وتكريم دولي' : 'Global Design Honors'}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Kinetic Marquee Ticker */}
      <div className="border-y border-white/10 bg-[#111111] py-5 overflow-hidden select-none">
        <div className={isRtl ? 'animate-marquee-rtl' : 'animate-marquee'}>
          {[0, 1].map((loop) => (
            <div key={loop} className="flex items-center gap-10 px-5 whitespace-nowrap">
              <span className="text-xl md:text-2xl font-bold tracking-tight">
                {isRtl ? 'الاستراتيجية الإبداعية' : 'CREATIVE STRATEGY'}
              </span>
              <span className="text-[#FF4500] text-xl">✦</span>
              <span className="text-xl md:text-2xl font-bold tracking-tight text-white/60">
                {isRtl ? 'تصميم التجارب الرقمية' : 'DIGITAL EXPERIENCES'}
              </span>
              <span className="text-[#FF4500] text-xl">✦</span>
              <span className="text-xl md:text-2xl font-bold tracking-tight">
                {isRtl ? 'الهوية التجارية' : 'BRAND IDENTITY'}
              </span>
              <span className="text-[#FF4500] text-xl">✦</span>
              <span className="text-xl md:text-2xl font-bold tracking-tight text-white/60">
                {isRtl ? 'الذكاء الاصطناعي والتقنية' : 'AI & ENGINEERING'}
              </span>
              <span className="text-[#FF4500] text-xl">✦</span>
              <span className="font-en text-xl md:text-2xl font-bold tracking-tight text-[#FF4500]">
                TURKI STUDIO
              </span>
              <span className="text-[#FF4500] text-xl">✦</span>
            </div>
          ))}
        </div>
      </div>

      {/* SECTION 03: ABOUT TURKI (Light Editorial Contrast Section) */}
      <section
        id="about"
        className="bg-[#F5F5F2] text-[#0A0A0A] py-24 md:py-36 px-6 md:px-12 relative"
      >
        <div className="max-w-[1440px] mx-auto">
          <div className="flex items-center justify-between border-b border-black/15 pb-6 mb-16">
            <span className="font-en text-xs font-bold tracking-[0.25em] uppercase text-[#FF4500]">
              01 — {isRtl ? 'من نحن' : 'WHO WE ARE'}
            </span>
            <span className="text-xs font-semibold uppercase tracking-widest text-black/50">
              TURKI CREATIVE AGENCY
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-8">
              <h2 className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight leading-[1.08]">
                {isRtl
                  ? 'نحوّل الأفكار إلى تجارب استثنائية.'
                  : 'We transform ambitious ideas into extraordinary experiences.'}
              </h2>
            </div>

            <div className="lg:col-span-4 lg:pt-4 flex flex-col justify-between gap-8">
              <p className="text-base md:text-lg text-black/75 leading-relaxed">
                {isRtl
                  ? 'TURKI هي وكالة تصميم وإبداع رقمي مستقلة تعمل عند تقاطع الفن والتقنية. نساعد الشركات الطموحة والعلامات الرائدة على إعادة تعريف حضورها الرقمي بلغة بصرية جريئة تتجاوز المألوف.'
                  : 'TURKI is an independent digital design and creative agency operating at the intersection of art and technology. We partner with visionary leaders to redefine their digital presence with bold visual authority.'}
              </p>

              <div className="grid grid-cols-2 gap-6 pt-6 border-t border-black/15">
                <div>
                  <span className="block font-en text-4xl md:text-5xl font-bold tracking-tighter">
                    99%
                  </span>
                  <span className="text-xs font-semibold text-black/60 mt-1 block">
                    {isRtl ? 'رضا الشركاء والعملاء' : 'Client Retention & Trust'}
                  </span>
                </div>
                <div>
                  <span className="block font-en text-4xl md:text-5xl font-bold tracking-tighter text-[#FF4500]">
                    100%
                  </span>
                  <span className="text-xs font-semibold text-black/60 mt-1 block">
                    {isRtl ? 'تصميم مخصص بدون قوالب' : 'Bespoke Craft, Zero Templates'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Asymmetric Editorial Visual Composition */}
          <div className="mt-20 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-7 group overflow-hidden rounded-2xl bg-black">
              <img
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=85"
                alt="TURKI Creative Workspace"
                className="w-full aspect-[16/10] object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
              />
            </div>

            <div className="md:col-span-5 flex flex-col gap-6">
              <div className="overflow-hidden rounded-2xl bg-black">
                <img
                  src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1200&q=85"
                  alt="TURKI Art Direction"
                  className="w-full aspect-[4/3] object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-8 rounded-2xl bg-[#0A0A0A] text-[#F5F5F2]">
                <span className="font-en text-xs text-[#FF4500] tracking-widest uppercase">
                  {isRtl ? 'فلسفة التصميم' : 'DESIGN PHILOSOPHY'}
                </span>
                <p className="mt-3 text-lg md:text-xl font-medium leading-relaxed">
                  {isRtl
                    ? '«البساطة الفاخرة ليست غياب العناصر، بل حضور كل عنصر في مكانه الدقيق لخدمة المعنى والحركة.»'
                    : '“Restrained luxury is not the absence of elements—it is every element placed with surgical purpose to serve meaning and motion.”'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 04: NUMBERED SERVICES (01 - 06) */}
      <section id="services" className="bg-[#0A0A0A] text-[#F5F5F2] py-24 md:py-36 px-6 md:px-12">
        <div className="max-w-[1440px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/15 pb-10 mb-14">
            <div>
              <span className="font-en text-xs font-bold tracking-[0.25em] uppercase text-[#FF4500] block mb-4">
                02 — {isRtl ? 'خدماتنا' : 'CAPABILITIES & SERVICES'}
              </span>
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight">
                {isRtl ? 'قدرات إبداعية متكاملة.' : 'End-to-end creative mastery.'}
              </h2>
            </div>
            <p className="max-w-md text-sm md:text-base text-[#A3A3A3]">
              {isRtl
                ? 'نغطي دورة حياة العلامة الرقمية بالكامل من التأسيس الاستراتيجي وحتى الإطلاق الهندسي والنمو.'
                : 'We architect the complete digital brand lifecycle from foundational strategy to engineering launch and growth.'}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Interactive Numbered List */}
            <div className="lg:col-span-7 divide-y divide-white/10 border-y border-white/10">
              {SERVICES.map((service, idx) => {
                const isActive = activeServiceIdx === idx;
                return (
                  <div
                    key={service.number}
                    onMouseEnter={() => setActiveServiceIdx(idx)}
                    onClick={() => setActiveServiceIdx(idx)}
                    className={`py-7 md:py-9 cursor-pointer transition-all duration-300 ${
                      isActive ? 'px-4 md:px-6 bg-white/[0.03]' : 'opacity-75 hover:opacity-100'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-baseline gap-5 md:gap-8">
                        <span
                          className={`font-en text-sm md:text-base font-bold transition-colors ${
                            isActive ? 'text-[#FF4500]' : 'text-[#737373]'
                          }`}
                        >
                          {service.number}
                        </span>
                        <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight">
                          {service.title[lang]}
                        </h3>
                      </div>
                      <div
                        className={`w-10 h-10 rounded-full border flex items-center justify-center shrink-0 transition-all duration-300 ${
                          isActive
                            ? 'bg-[#FF4500] border-[#FF4500] text-white rotate-45'
                            : 'border-white/20 text-white/60'
                        }`}
                      >
                        <ArrowUpRight className="w-5 h-5" />
                      </div>
                    </div>

                    {isActive && (
                      <div className="mt-5 ps-9 md:ps-14 space-y-4">
                        <p className="text-[#A3A3A3] text-sm md:text-base leading-relaxed max-w-xl">
                          {service.description[lang]}
                        </p>
                        <div className="flex flex-wrap gap-2 pt-1">
                          {service.deliverables[lang].map((tag) => (
                            <span
                              key={tag}
                              className="px-3 py-1 rounded-full text-xs bg-white/5 border border-white/10 text-white/85"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Sticky Visual Showcase Card */}
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <div className="relative rounded-2xl overflow-hidden border border-white/15 bg-[#141414]">
                <img
                  src={SERVICES[activeServiceIdx].image}
                  alt={SERVICES[activeServiceIdx].title[lang]}
                  className="w-full aspect-[4/4.5] object-cover transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent p-8 flex flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full bg-[#FF4500] text-white font-en text-xs font-bold">
                      {SERVICES[activeServiceIdx].number} / 06
                    </span>
                    <span className="font-en text-xs tracking-widest text-white/70">TURKI LABS</span>
                  </div>

                  <div>
                    <h4 className="text-2xl md:text-3xl font-bold mb-2">
                      {SERVICES[activeServiceIdx].title[lang]}
                    </h4>
                    <p className="text-sm text-white/75 leading-relaxed">
                      {SERVICES[activeServiceIdx].description[lang]}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 05: CINEMATIC PORTFOLIO / SELECTED WORK */}
      <section id="work" className="bg-[#0A0A0A] text-[#F5F5F2] py-24 md:py-36 px-6 md:px-12 border-t border-white/10">
        <div className="max-w-[1440px] mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
            <div>
              <span className="font-en text-xs font-bold tracking-[0.25em] uppercase text-[#FF4500] block mb-4">
                03 — {isRtl ? 'أعمالنا المختارة' : 'SELECTED CASE STUDIES'}
              </span>
              <h2 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight">
                {isRtl ? 'أعمال تصنع الفارق.' : 'Work that moves culture.'}
              </h2>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-2">
              {[
                { key: 'all', label: { ar: 'الكل (04)', en: 'All (04)' } },
                { key: 'web', label: { ar: 'تجارب الويب', en: 'Web Flagships' } },
                { key: 'brand', label: { ar: 'الهوية البصرية', en: 'Brand Identity' } },
                { key: 'ai', label: { ar: 'الذكاء الاصطناعي', en: 'AI Systems' } }
              ].map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setSelectedCategory(tab.key)}
                  className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all ${
                    selectedCategory === tab.key
                      ? 'bg-[#F5F5F2] text-[#0A0A0A]'
                      : 'bg-white/5 text-[#A3A3A3] hover:text-white border border-white/10'
                  }`}
                >
                  {tab.label[lang]}
                </button>
              ))}
            </div>
          </div>

          {/* Asymmetric Editorial Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
            {filteredProjects.map((project, index) => {
              const colSpan =
                index % 4 === 0
                  ? 'md:col-span-8'
                  : index % 4 === 1
                  ? 'md:col-span-4'
                  : index % 4 === 2
                  ? 'md:col-span-5'
                  : 'md:col-span-7';

              return (
                <article
                  key={project.id}
                  onClick={() => setActiveProject(project)}
                  onMouseEnter={() => {
                    setCursorActive(true);
                    setCursorLabel(isRtl ? 'عرض المشروع' : 'VIEW CASE');
                  }}
                  onMouseLeave={() => setCursorActive(false)}
                  className={`${colSpan} group cursor-pointer flex flex-col`}
                >
                  <div className="relative overflow-hidden rounded-2xl bg-[#141414] border border-white/10">
                    <img
                      src={project.image}
                      alt={project.title[lang]}
                      className="w-full h-[360px] sm:h-[460px] lg:h-[520px] object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors" />

                    <div className="absolute top-5 inset-x-5 flex items-center justify-between">
                      <span className="px-3.5 py-1.5 rounded-full bg-black/70 backdrop-blur-md text-xs font-en font-bold border border-white/15">
                        {project.number} — {project.year}
                      </span>
                      <span className="w-11 h-11 rounded-full bg-[#F5F5F2] text-[#0A0A0A] group-hover:bg-[#FF4500] group-hover:text-white flex items-center justify-center transition-all duration-300">
                        <ArrowUpRight className="w-5 h-5" />
                      </span>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                    <div>
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#FF4500]">
                        {project.category[lang]}
                      </span>
                      <h3 className="text-2xl md:text-3xl font-bold mt-1 group-hover:text-[#FF4500] transition-colors">
                        {project.title[lang]}
                      </h3>
                    </div>
                    <p className="text-sm text-[#A3A3A3] max-w-md">{project.summary[lang]}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Independent Project Case Study Modal Page */}
      {activeProject && (
        <div className="fixed inset-0 z-[85] bg-[#0A0A0A] text-[#F5F5F2] overflow-y-auto">
          <div className="sticky top-0 z-20 bg-[#0A0A0A]/90 backdrop-blur-xl border-b border-white/10 px-6 md:px-12 py-5 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <TurkiWordmark className="h-6" showMark={false} />
              <span className="text-white/30">/</span>
              <span className="text-xs md:text-sm font-bold text-[#FF4500]">
                {activeProject.title[lang]}
              </span>
            </div>

            <button
              onClick={() => setActiveProject(null)}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#F5F5F2] text-[#0A0A0A] hover:bg-[#FF4500] hover:text-white text-xs font-bold transition-colors"
            >
              <span>{isRtl ? 'العودة للأعمال' : 'BACK TO WORK'}</span>
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="max-w-[1320px] mx-auto px-6 md:px-12 py-12 md:py-20">
            <div className="mb-10">
              <span className="font-en text-xs font-bold tracking-[0.25em] text-[#FF4500] uppercase">
                CASE STUDY {activeProject.number} — {activeProject.year}
              </span>
              <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight mt-3">
                {activeProject.title[lang]}
              </h1>
              <p className="text-lg md:text-2xl text-[#A3A3A3] mt-5 max-w-3xl leading-relaxed">
                {activeProject.summary[lang]}
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-8 border-y border-white/15 mb-12 text-sm">
              <div>
                <span className="block text-xs text-[#737373] uppercase mb-1">
                  {isRtl ? 'العميل' : 'CLIENT'}
                </span>
                <span className="font-semibold">{activeProject.client[lang]}</span>
              </div>
              <div>
                <span className="block text-xs text-[#737373] uppercase mb-1">
                  {isRtl ? 'التصنيف' : 'DISCIPLINE'}
                </span>
                <span className="font-semibold">{activeProject.category[lang]}</span>
              </div>
              <div>
                <span className="block text-xs text-[#737373] uppercase mb-1">
                  {isRtl ? 'السنة' : 'YEAR'}
                </span>
                <span className="font-en font-semibold">{activeProject.year}</span>
              </div>
              <div>
                <span className="block text-xs text-[#737373] uppercase mb-1">
                  {isRtl ? 'المخرجات' : 'DELIVERABLES'}
                </span>
                <span className="font-en font-semibold">{activeProject.tags.join(' • ')}</span>
              </div>
            </div>

            <div className="rounded-3xl overflow-hidden border border-white/15 mb-16">
              <img
                src={activeProject.image}
                alt={activeProject.title[lang]}
                className="w-full max-h-[680px] object-cover"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
              <div className="p-8 md:p-10 rounded-2xl bg-[#141414] border border-white/10">
                <span className="font-en text-xs text-[#FF4500] font-bold tracking-widest uppercase">
                  01 / {isRtl ? 'التحدي' : 'THE CHALLENGE'}
                </span>
                <p className="mt-4 text-base md:text-lg text-white/85 leading-relaxed">
                  {activeProject.challenge[lang]}
                </p>
              </div>
              <div className="p-8 md:p-10 rounded-2xl bg-[#141414] border border-white/10">
                <span className="font-en text-xs text-[#FF4500] font-bold tracking-widest uppercase">
                  02 / {isRtl ? 'الحل الإبداعي والهندسي' : 'THE SOLUTION'}
                </span>
                <p className="mt-4 text-base md:text-lg text-white/85 leading-relaxed">
                  {activeProject.solution[lang]}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-16">
              {activeProject.metrics.map((metric) => (
                <div
                  key={metric.value}
                  className="p-8 rounded-2xl bg-[#F5F5F2] text-[#0A0A0A] flex flex-col justify-between"
                >
                  <span className="font-en text-4xl md:text-5xl font-bold tracking-tighter text-[#FF4500]">
                    {metric.value}
                  </span>
                  <span className="text-sm font-bold mt-4">{metric.label[lang]}</span>
                </div>
              ))}
            </div>

            <div className="rounded-3xl overflow-hidden border border-white/15 mb-16">
              <img
                src={activeProject.secondaryImage}
                alt={`${activeProject.title[lang]} Detail`}
                className="w-full max-h-[580px] object-cover"
              />
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-8 border-t border-white/15">
              <button
                onClick={() => setActiveProject(null)}
                className="px-7 py-3.5 rounded-full border border-white/20 hover:border-white text-sm font-bold"
              >
                {isRtl ? 'إغلاق دراسة الحالة' : 'Close Case Study'}
              </button>
              <a
                href="#contact"
                onClick={() => setActiveProject(null)}
                className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#FF4500] text-white font-bold text-sm"
              >
                <span>{isRtl ? 'اطلب مشروعاً مشابهاً' : 'Start a Similar Project'}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* SECTION 06: TURKI STUDIO (Methodology, Design System, Tech Stack) */}
      <section
        id="studio"
        className="bg-[#F5F5F2] text-[#0A0A0A] py-24 md:py-36 px-6 md:px-12"
      >
        <div className="max-w-[1440px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-black/15 pb-10 mb-16">
            <div>
              <span className="font-en text-xs font-bold tracking-[0.25em] uppercase text-[#FF4500] block mb-4">
                04 — {isRtl ? 'استوديو TURKI' : 'THE STUDIO & CRAFT'}
              </span>
              <h2 className="text-4xl sm:text-6xl font-bold tracking-tight">
                {isRtl ? 'منهجية العمل ونظام التصميم.' : 'Process, visual DNA & stack.'}
              </h2>
            </div>
            <p className="max-w-md text-sm md:text-base text-black/70">
              {isRtl
                ? 'نجمع بين التفكير التصميمي المنضبط وأحدث تقنيات الويب لبناء أنظمة رقمية قابلة للتوسع.'
                : 'Combining disciplined design systems with modern frontend engineering to build scalable digital flagships.'}
            </p>
          </div>

          {/* 4-Stage Execution Workflow */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
            {[
              {
                step: '01',
                title: { ar: 'الاستكشاف والاستراتيجية', en: 'Discovery & Strategy' },
                desc: {
                  ar: 'تحليل السوق، تحديد الجمهور، وبناء الرؤية الإبداعية وخارطة تجربة المستخدم.',
                  en: 'Market research, audience insight, and defining creative direction & UX architecture.'
                }
              },
              {
                step: '02',
                title: { ar: 'التوجيه الفني والهوية', en: 'Art Direction & UI' },
                desc: {
                  ar: 'تصميم الشبكات البصرية، اختيار الخطوط، وصناعة نماذج تفاعلية عالية الدقة.',
                  en: 'Editorial grids, typographic hierarchy, and high-fidelity interactive prototypes.'
                }
              },
              {
                step: '03',
                title: { ar: 'الهندسة والحركة', en: 'Engineering & Motion' },
                desc: {
                  ar: 'تطوير الواجهات باستخدام React وTypeScript مع برمجة الحركات السينمائية السلسة.',
                  en: 'Clean React & TypeScript builds paired with fluid, hardware-accelerated motion.'
                }
              },
              {
                step: '04',
                title: { ar: 'الإطلاق والتحسين', en: 'Launch & Optimization' },
                desc: {
                  ar: 'اختبارات الأداء والسرعة عبر كافة الأجهزة وتحسين الظهور في محركات البحث.',
                  en: 'Cross-device QA, speed optimization, technical SEO, and continuous growth support.'
                }
              }
            ].map((phase) => (
              <div
                key={phase.step}
                className="p-8 rounded-2xl bg-white border border-black/10 hover:border-[#FF4500] transition-colors flex flex-col justify-between"
              >
                <div>
                  <span className="font-en text-xs font-bold px-3 py-1 rounded-full bg-[#0A0A0A] text-white">
                    PHASE {phase.step}
                  </span>
                  <h3 className="text-xl md:text-2xl font-bold mt-6 mb-3">{phase.title[lang]}</h3>
                  <p className="text-sm text-black/70 leading-relaxed">{phase.desc[lang]}</p>
                </div>
                <div className="mt-8 pt-4 border-t border-black/10 flex items-center justify-between text-xs font-en text-black/40">
                  <span>TURKI METHODOLOGY</span>
                  <span>{phase.step}/04</span>
                </div>
              </div>
            ))}
          </div>

          {/* Interactive Brand & Design System Showcase */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Color Palette Swatches */}
            <div className="lg:col-span-6 p-8 md:p-10 rounded-3xl bg-[#0A0A0A] text-[#F5F5F2]">
              <div className="flex items-center justify-between mb-6">
                <span className="font-en text-xs tracking-widest uppercase text-[#FF4500]">
                  {isRtl ? 'النظام اللوني للعلامة' : 'BRAND COLOR ARCHITECTURE'}
                </span>
                <span className="text-xs text-white/50">
                  {isRtl ? 'انقر لنسخ الكود' : 'Click swatch to copy'}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  { name: 'Obsidian Black', hex: '#0A0A0A', dark: true },
                  { name: 'Gallery White', hex: '#F5F5F2', dark: false },
                  { name: 'Signal Vermilion', hex: '#FF4500', dark: true },
                  { name: 'Graphite Slate', hex: '#141414', dark: true }
                ].map((swatch) => (
                  <button
                    key={swatch.hex}
                    onClick={() => handleCopyColor(swatch.hex)}
                    style={{ backgroundColor: swatch.hex }}
                    className={`p-4 rounded-2xl border border-white/15 h-36 flex flex-col justify-between text-start transition-transform hover:-translate-y-1 ${
                      swatch.dark ? 'text-white' : 'text-[#0A0A0A]'
                    }`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <span className="font-en text-xs font-bold">{swatch.hex}</span>
                      {copiedHex === swatch.hex ? (
                        <Check className="w-4 h-4 text-[#FF4500]" />
                      ) : (
                        <Copy className="w-3.5 h-3.5 opacity-60" />
                      )}
                    </div>
                    <span className="font-en text-[11px] font-medium opacity-80">
                      {swatch.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Typography & Technology Stack */}
            <div className="lg:col-span-6 p-8 md:p-10 rounded-3xl bg-white border border-black/10 flex flex-col justify-between gap-8">
              <div>
                <span className="font-en text-xs tracking-widest uppercase text-[#FF4500] font-bold">
                  {isRtl ? 'الخطوط والتقنيات المعتمدة' : 'TYPOGRAPHY & TECH STACK'}
                </span>
                <div className="mt-4 flex flex-wrap items-baseline justify-between gap-4 border-b border-black/10 pb-6">
                  <div>
                    <p className="text-3xl md:text-4xl font-bold">IBM Plex Sans Arabic</p>
                    <p className="font-en text-lg text-black/60">Space Grotesk / Syne Display</p>
                  </div>
                  <span className="font-en text-5xl font-bold tracking-tighter">Aa — أب</span>
                </div>
              </div>

              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-black/50 block mb-3">
                  {isRtl ? 'التقنيات الهندسية المستخدمة' : 'CORE ENGINEERING STACK'}
                </span>
                <div className="flex flex-wrap gap-2">
                  {[
                    'React 18',
                    'Next.js',
                    'TypeScript',
                    'Tailwind CSS',
                    'GSAP Motion',
                    'Framer Motion',
                    'WebGL / Three.js',
                    'RTL Architecture'
                  ].map((tech) => (
                    <span
                      key={tech}
                      className="px-4 py-2 rounded-full bg-[#F5F5F2] border border-black/10 font-en text-xs font-bold"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 07: CLIENT TESTIMONIALS */}
      <section className="bg-[#0A0A0A] text-[#F5F5F2] py-24 md:py-32 px-6 md:px-12 border-t border-white/10">
        <div className="max-w-[1200px] mx-auto">
          <div className="flex items-center justify-between mb-12">
            <span className="font-en text-xs font-bold tracking-[0.25em] uppercase text-[#FF4500]">
              05 — {isRtl ? 'آراء العملاء' : 'CLIENT ENDORSEMENTS'}
            </span>
            <div className="flex items-center gap-3">
              <button
                onClick={() =>
                  setTestimonialIdx((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
                }
                className="w-11 h-11 rounded-full border border-white/20 hover:border-[#FF4500] flex items-center justify-center transition-colors"
                aria-label="Previous Testimonial"
              >
                {isRtl ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
              </button>
              <button
                onClick={() => setTestimonialIdx((prev) => (prev + 1) % TESTIMONIALS.length)}
                className="w-11 h-11 rounded-full border border-white/20 hover:border-[#FF4500] flex items-center justify-center transition-colors"
                aria-label="Next Testimonial"
              >
                {isRtl ? <ChevronLeft className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
              </button>
            </div>
          </div>

          <div className="min-h-[260px] flex flex-col justify-between">
            <blockquote className="text-2xl sm:text-4xl md:text-5xl font-bold leading-snug tracking-tight">
              {TESTIMONIALS[testimonialIdx].quote[lang]}
            </blockquote>

            <div className="mt-10 pt-8 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-lg font-bold">{TESTIMONIALS[testimonialIdx].author[lang]}</p>
                <p className="text-sm text-[#A3A3A3]">{TESTIMONIALS[testimonialIdx].role[lang]}</p>
              </div>
              <div className="flex items-center gap-2">
                {TESTIMONIALS.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setTestimonialIdx(idx)}
                    className={`h-2 rounded-full transition-all ${
                      testimonialIdx === idx ? 'w-8 bg-[#FF4500]' : 'w-2 bg-white/25'
                    }`}
                    aria-label={`Testimonial ${idx + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 08: INTERACTIVE FAQ ACCORDION */}
      <section className="bg-[#0A0A0A] text-[#F5F5F2] py-20 md:py-28 px-6 md:px-12 border-t border-white/10">
        <div className="max-w-[1100px] mx-auto">
          <div className="mb-12">
            <span className="font-en text-xs font-bold tracking-[0.25em] uppercase text-[#FF4500] block mb-3">
              06 — {isRtl ? 'الأسئلة الشائعة' : 'FREQUENTLY ASKED QUESTIONS'}
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight">
              {isRtl ? 'إجابات واضحة قبل أن نبدأ.' : 'Clarity before we begin.'}
            </h2>
          </div>

          <div className="divide-y divide-white/10 border-y border-white/10">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div key={idx} className="py-6">
                  <button
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-6 text-start"
                  >
                    <span className="text-lg sm:text-xl md:text-2xl font-bold">
                      {faq.q[lang]}
                    </span>
                    <span
                      className={`w-9 h-9 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                        isOpen
                          ? 'bg-[#FF4500] border-[#FF4500] text-white'
                          : 'border-white/20 text-white/70'
                      }`}
                    >
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </button>
                  {isOpen && (
                    <p className="mt-4 text-sm md:text-base text-[#A3A3A3] leading-relaxed max-w-3xl">
                      {faq.a[lang]}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 09: CONTACT & MONUMENTAL FOOTER */}
      <section
        id="contact"
        className="bg-[#F5F5F2] text-[#0A0A0A] pt-24 md:pt-36 pb-12 px-6 md:px-12"
      >
        <div className="max-w-[1440px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 pb-20 border-b border-black/15">
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <span className="font-en text-xs font-bold tracking-[0.25em] uppercase text-[#FF4500] block mb-5">
                  07 — {isRtl ? 'تواصل معنا' : 'INITIATE A PROJECT'}
                </span>
                <h2 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-[1.06]">
                  {isRtl
                    ? 'لديك فكرة كبيرة؟ دعنا نحولها إلى واقع.'
                    : 'Have a bold idea? Let’s make it iconic.'}
                </h2>
                <p className="mt-6 text-base md:text-lg text-black/70 max-w-lg leading-relaxed">
                  {isRtl
                    ? 'شاركنا تفاصيل مشروعك القادم وسيتواصل معك فريق TURKI الاستراتيجي لوضع تصور متكامل.'
                    : 'Share your project vision and our strategy directors will respond with a tailored roadmap.'}
                </p>
              </div>

              <div className="mt-12 space-y-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-black/50 block">
                    {isRtl ? 'البريد المباشر' : 'DIRECT INQUIRIES'}
                  </span>
                  <a
                    href="mailto:hello@turki.studio"
                    className="font-en text-2xl md:text-3xl font-bold hover:text-[#FF4500] transition-colors"
                  >
                    hello@turki.studio
                  </a>
                </div>
                <div className="flex flex-wrap gap-6 pt-2 text-xs font-en font-bold tracking-widest">
                  <a href="#hero" className="hover:text-[#FF4500] transition-colors">
                    INSTAGRAM ↗
                  </a>
                  <a href="#hero" className="hover:text-[#FF4500] transition-colors">
                    BEHANCE ↗
                  </a>
                  <a href="#hero" className="hover:text-[#FF4500] transition-colors">
                    DRIBBBLE ↗
                  </a>
                  <a href="#hero" className="hover:text-[#FF4500] transition-colors">
                    LINKEDIN ↗
                  </a>
                </div>
              </div>
            </div>

            {/* Protected Contact Form */}
            <div className="lg:col-span-6">
              <div className="p-8 md:p-12 rounded-3xl bg-[#0A0A0A] text-[#F5F5F2]">
                {formSubmitted ? (
                  <div className="py-16 text-center space-y-5">
                    <div className="w-16 h-16 rounded-full bg-[#FF4500] text-white flex items-center justify-center mx-auto">
                      <Check className="w-8 h-8" />
                    </div>
                    <h3 className="text-3xl font-bold">
                      {isRtl ? 'تم استلام طلبك بنجاح' : 'Brief Received'}
                    </h3>
                    <p className="text-[#A3A3A3] max-w-md mx-auto">
                      {isRtl
                        ? 'شكراً لتواصلك مع وكالة TURKI. سيقوم فريقنا بمراجعة تفاصيل مشروعك والرد عليك خلال 24 ساعة.'
                        : 'Thank you for reaching out to TURKI. Our directors will review your brief and respond within 24 hours.'}
                    </p>
                    <button
                      onClick={() => {
                        setFormSubmitted(false);
                        setFormData({
                          name: '',
                          email: '',
                          projectType: 'web',
                          details: '',
                          honeypot: ''
                        });
                      }}
                      className="px-6 py-3 rounded-full border border-white/20 text-xs font-bold hover:border-white"
                    >
                      {isRtl ? 'إرسال طلب آخر' : 'Send Another Inquiry'}
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="space-y-6">
                    {/* Honeypot Anti-Spam Field */}
                    <input
                      type="text"
                      name="website_url"
                      value={formData.honeypot}
                      onChange={(e) => setFormData({ ...formData, honeypot: e.target.value })}
                      className="hidden"
                      tabIndex={-1}
                      autoComplete="off"
                    />

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-white/60 mb-2">
                          {isRtl ? 'الاسم الكامل *' : 'Full Name *'}
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder={isRtl ? 'أدخل اسمك' : 'Your name'}
                          className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/15 focus:border-[#FF4500] outline-none text-sm transition-colors"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-white/60 mb-2">
                          {isRtl ? 'البريد الإلكتروني *' : 'Email Address *'}
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="name@company.com"
                          className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/15 focus:border-[#FF4500] outline-none text-sm transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-white/60 mb-2">
                        {isRtl ? 'نوع المشروع' : 'Project Discipline'}
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                        {[
                          { id: 'web', label: { ar: 'موقع وتجربة رقمية', en: 'Web & Digital' } },
                          { id: 'brand', label: { ar: 'هوية تجارية', en: 'Brand Identity' } },
                          { id: 'ai', label: { ar: 'ذكاء اصطناعي وتقنية', en: 'AI & Product' } }
                        ].map((type) => (
                          <button
                            type="button"
                            key={type.id}
                            onClick={() => setFormData({ ...formData, projectType: type.id })}
                            className={`py-3 px-3 rounded-xl text-xs font-bold border transition-all ${
                              formData.projectType === type.id
                                ? 'bg-[#FF4500] border-[#FF4500] text-white'
                                : 'bg-white/5 border-white/10 text-white/75 hover:border-white/30'
                            }`}
                          >
                            {type.label[lang]}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-white/60 mb-2">
                        {isRtl ? 'تفاصيل المشروع' : 'Project Details'}
                      </label>
                      <textarea
                        rows={4}
                        required
                        value={formData.details}
                        onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                        placeholder={
                          isRtl
                            ? 'حدثنا عن أهدافك، الجدول الزمني، ورؤيتك للمشروع...'
                            : 'Tell us about your objectives, timeline, and vision...'
                        }
                        className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/15 focus:border-[#FF4500] outline-none text-sm transition-colors resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-4 rounded-full bg-[#F5F5F2] text-[#0A0A0A] hover:bg-[#FF4500] hover:text-white font-bold text-sm flex items-center justify-center gap-3 transition-all duration-300"
                    >
                      <span>{isRtl ? 'إرسال طلب المشروع' : 'Submit Project Inquiry'}</span>
                      <Send className="w-4 h-4" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>

          {/* Monumental Brand Signature Footer */}
          <div className="pt-12 flex flex-col gap-10">
            <div className="w-full flex items-center justify-center py-4 overflow-hidden">
              <TurkiWordmark className="w-full max-w-[920px] h-auto text-[#0A0A0A]" showMark={false} />
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-semibold text-black/60 border-t border-black/15 pt-6">
              <span>
                © 2026 TURKI CREATIVE STUDIO.{' '}
                {isRtl ? 'جميع الحقوق محفوظة.' : 'ALL RIGHTS RESERVED.'}
              </span>
              <div className="flex items-center gap-6">
                <a href="#hero" className="hover:text-black transition-colors">
                  {isRtl ? 'العودة للأعلى ↑' : 'BACK TO TOP ↑'}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default App;
