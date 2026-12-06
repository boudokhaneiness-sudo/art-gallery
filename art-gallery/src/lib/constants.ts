// Application constants and configuration

export const APP_CONFIG = {
  name: 'معرض الفن الغامر',
  description: 'استكشف الفن وكأنك في قاعة عرض حقيقية',
  url: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
  defaultLocale: 'ar',
  supportedLocales: ['ar', 'en'] as const,
  currency: 'SAR',
  currencySymbol: 'ر.س',
  platformFeePercent: 15,
} as const;

export const ARTWORK_TYPES = [
  { value: 'PAINTING', label: 'لوحة', icon: '🎨' },
  { value: 'SCULPTURE', label: 'نحت', icon: '🗿' },
  { value: 'PHOTOGRAPHY', label: 'تصوير', icon: '📸' },
  { value: 'PRINT', label: 'طباعة فنية', icon: '🖼️' },
  { value: 'DRAWING', label: 'رسم', icon: '✏️' },
  { value: 'MIXED_MEDIA', label: 'وسائط مختلطة', icon: '🎭' },
  { value: 'DIGITAL', label: 'فن رقمي', icon: '💻' },
  { value: 'INSTALLATION', label: 'تركيب', icon: '🏛️' },
  { value: 'OTHER', label: 'أخرى', icon: '✨' },
] as const;

export const ARTWORK_STYLES = [
  'تجريدية',
  'انطباعية',
  'تعبيرية',
  'واقعية',
  'سريالية',
  'معاصرة',
  'حديثة',
  'كلاسيكية',
  'بوبية',
  'بسيطة',
  'مفاهيمية',
  'شعبية',
  'خطية',
  'مناظر طبيعية',
  'بورتريه',
  'طبيعة صامتة',
] as const;

export const ARTWORK_SUBJECTS = [
  'مناظر طبيعية',
  'بورتريه',
  'طبيعة صامتة',
  'تجريدية',
  'مدن وعمارة',
  'حيوانات',
  'بشر',
  'دين وأساطير',
  'تاريخية',
  'خيالية',
  'موسيقى',
  'رياضة',
  'تقنية',
  'فلسفة',
  'أخرى',
] as const;

export const MEDIUMS = [
  'زيت على قماش',
  'أكريليك على قماش',
  'ألوان مائية على ورق',
  'قلم رصاص على ورق',
  'فحم على ورق',
  'باستيل',
  'حبر',
  'gouache',
  'تمبرا',
  'إنكاوستيك',
  'برونز',
  'رخام',
  'خشب',
  'طين/سيراميك',
  'معدن',
  'زجاج',
  'راتنج',
  'طباعة حجرية',
  'طباعة شاشة',
  'طباعة جيكليه',
  'تصوير رقمي',
  'فن رقمي',
  'وسائط مختلطة',
  'أخرى',
] as const;

export const SUBSCRIPTION_TIERS = {
  FREE: {
    id: 'FREE',
    name: 'مجاني',
    nameEn: 'Free',
    priceMonthly: 0,
    priceYearly: 0,
    features: [
      'تصفح المعارض',
      'إضافة للمفضلة',
      'إشعارات أساسية',
      'عرض ملفات الفنانين',
    ],
    limits: {
      favorites: 50,
      alerts: 5,
    },
    color: 'gallery-500',
    badge: null,
  },
  ENTHUSIAST: {
    id: 'ENTHUSIAST',
    name: 'هواة الفن',
    nameEn: 'Enthusiast',
    priceMonthly: 15,
    priceYearly: 150,
    features: [
      'كل مزايا المجاني',
      'وصول مبكر للمجموعات الجديدة',
      'خصم 10% على المشتريات',
      'جولات افتراضية حصرية شهرياً',
      'محتوى خلف الكواليس',
      'نشرة فنية شهرية مميزة',
      'دعم أولوي',
    ],
    limits: {
      favorites: -1,
      alerts: -1,
    },
    color: 'accent-sage',
    badge: 'شائع',
  },
  COLLECTOR: {
    id: 'COLLECTOR',
    name: 'جامع',
    nameEn: 'Collector',
    priceMonthly: 50,
    priceYearly: 500,
    features: [
      'كل مزايا هواة الفن',
      'خصم 20% على المشتريات',
      'استشارة أمين مجانية (سنوياً)',
      'دعوات فعاليات حصرية',
      'شحن مجاني عالمي',
      'وصول لقطع نادرة ومحدودة',
      'تقرير سوق فني ربع سنوي',
      'خط مباشر مع الأمناء',
    ],
    limits: {
      favorites: -1,
      alerts: -1,
    },
    color: 'accent-gold',
    badge: 'الأفضل قيمة',
  },
  PATRON: {
    id: 'PATRON',
    name: 'راعي',
    nameEn: 'Patron',
    priceMonthly: 200,
    priceYearly: 2000,
    features: [
      'كل مزايا الجامع',
      'عمولة 5% على مبيعات الفنانين المدعومين',
      'وصول VIP للمعارض الافتتاحية',
      'هدية فنية سنوية حصرية',
      'إهداء عضويات (حتى 5)',
      'عشاء سنوي مع فنانين وأمناء',
      'أولوية اقتناء أعمال جديدة',
      'فريق دعم مخصص',
    ],
    limits: {
      favorites: -1,
      alerts: -1,
    },
    color: 'accent-terracotta',
    badge: 'VIP',
  },
} as const;

export const ORDER_STATUSES = {
  PENDING: { label: 'قيد الانتظار', color: 'yellow', icon: '⏳' },
  CONFIRMED: { label: 'مؤكد', color: 'blue', icon: '✅' },
  PROCESSING: { label: 'قيد المعالجة', color: 'blue', icon: '📦' },
  SHIPPED: { label: 'تم الشحن', color: 'purple', icon: '🚚' },
  DELIVERED: { label: 'تم التسليم', color: 'green', icon: '📬' },
  COMPLETED: { label: 'مكتمل', color: 'green', icon: '🎉' },
  CANCELLED: { label: 'ملغي', color: 'red', icon: '❌' },
  REFUNDED: { label: 'مسترد', color: 'orange', icon: '💰' },
  DISPUTED: { label: 'م争议', color: 'red', icon: '⚠️' },
} as const;

export const PAYMENT_STATUSES = {
  PENDING: { label: 'قيد الانتظار', color: 'yellow' },
  PROCESSING: { label: 'قيد المعالجة', color: 'blue' },
  SUCCEEDED: { label: 'نجح', color: 'green' },
  FAILED: { label: 'فشل', color: 'red' },
  REFUNDED: { label: 'مسترد', color: 'orange' },
  PARTIALLY_REFUNDED: { label: 'مسترد جزئياً', color: 'orange' },
  CANCELLED: { label: 'ملغي', color: 'red' },
} as const;

export const ARTIST_STATUSES = {
  PENDING_VERIFICATION: { label: 'قيد التحقق', color: 'yellow', description: 'في انتظار مراجعة الفريق' },
  VERIFIED: { label: 'موثق', color: 'green', description: 'تم التحقق والموافقة' },
  REJECTED: { label: 'مرفوض', color: 'red', description: 'لم يستوفِ المعايير' },
  SUSPENDED: { label: 'معلق', color: 'orange', description: 'معلق مؤقتاً' },
} as const;

export const ARTWORK_STATUSES = {
  DRAFT: { label: 'مسودة', color: 'gray', public: false },
  PENDING_REVIEW: { label: 'قيد المراجعة', color: 'yellow', public: false },
  APPROVED: { label: 'موافق عليه', color: 'blue', public: false },
  LISTED: { label: 'معروض للبيع', color: 'green', public: true },
  SOLD: { label: 'مباع', color: 'purple', public: true },
  RESERVED: { label: 'محجوز', color: 'orange', public: true },
  ARCHIVED: { label: 'مؤرشف', color: 'gray', public: false },
  REJECTED: { label: 'مرفوض', color: 'red', public: false },
} as const;

export const EXHIBITION_STATUSES = {
  DRAFT: { label: 'مسودة', color: 'gray' },
  UPCOMING: { label: 'قادم', color: 'blue' },
  LIVE: { label: 'مباشر', color: 'green', pulse: true },
  ENDED: { label: 'انتهى', color: 'gray' },
  ARCHIVED: { label: 'مؤرشف', color: 'gray' },
} as const;

export const GALLERY_ROOMS = [
  { id: 'entrance', name: 'المدخل', nameEn: 'Entrance', position: [0, 0, 0] },
  { id: 'hall-1', name: 'القاعة الرئيسية 1', nameEn: 'Main Hall 1', position: [20, 0, 0] },
  { id: 'hall-2', name: 'القاعة الرئيسية 2', nameEn: 'Main Hall 2', position: [40, 0, 0] },
  { id: 'sculpture', name: 'قاعة النحت', nameEn: 'Sculpture Hall', position: [20, 0, -20] },
  { id: 'digital', name: 'قاعة الفن الرقمي', nameEn: 'Digital Art Hall', position: [20, 0, 20] },
  { id: 'vip', name: 'القاعة الخاصة', nameEn: 'VIP Room', position: [40, 0, 20] },
] as const;

export const NAVIGATION_ITEMS = [
  { href: '/', label: 'الرئيسية', labelEn: 'Home' },
  { href: '/gallery', label: 'المعرض', labelEn: 'Gallery' },
  { href: '/artists', label: 'الفنانين', labelEn: 'Artists' },
  { href: '/exhibitions', label: 'المعارض', labelEn: 'Exhibitions' },
  { href: '/shop', label: 'المتجر', labelEn: 'Shop' },
  { href: '/about', label: 'من نحن', labelEn: 'About' },
] as const;

export const FOOTER_LINKS = {
  company: [
    { href: '/about', label: 'من نحن' },
    { href: '/careers', label: 'وظائف' },
    { href: '/press', label: 'صحافة' },
    { href: '/blog', label: 'مدونة' },
  ],
  support: [
    { href: '/help', label: 'مساعدة' },
    { href: '/contact', label: 'تواصل معنا' },
    { href: '/faq', label: 'أسئلة شائعة' },
    { href: '/shipping', label: 'الشحن' },
    { href: '/returns', label: 'الإرجاع' },
  ],
  legal: [
    { href: '/terms', label: 'الشروط' },
    { href: '/privacy', label: 'الخصوصية' },
    { href: '/cookies', label: 'ملفات تعريف الارتباط' },
    { href: '/accessibility', label: 'إمكانية الوصول' },
  ],
  artists: [
    { href: '/artists/join', label: 'انضم كفنان' },
    { href: '/artist-guide', label: 'دليل الفنان' },
    { href: '/commission', label: 'العمولات' },
    { href: '/verification', label: 'التحقق' },
  ],
} as const;

export const SOCIAL_LINKS = [
  { name: 'Instagram', href: 'https://instagram.com', icon: 'instagram' },
  { name: 'Twitter', href: 'https://twitter.com', icon: 'twitter' },
  { name: 'LinkedIn', href: 'https://linkedin.com', icon: 'linkedin' },
  { name: 'YouTube', href: 'https://youtube.com', icon: 'youtube' },
] as const;

export const CURRENCIES = [
  { code: 'SAR', symbol: 'ر.س', name: 'ريال سعودي', locale: 'ar-SA' },
  { code: 'USD', symbol: '$', name: 'دولار أمريكي', locale: 'en-US' },
  { code: 'EUR', symbol: '€', name: 'يورو', locale: 'de-DE' },
  { code: 'GBP', symbol: '£', name: 'جنيه إسترليني', locale: 'en-GB' },
  { code: 'AED', symbol: 'د.إ', name: 'درهم إماراتي', locale: 'ar-AE' },
] as const;

export const COUNTRIES = [
  { code: 'SA', name: 'السعودية', nameEn: 'Saudi Arabia', phoneCode: '+966' },
  { code: 'AE', name: 'الإمارات', nameEn: 'UAE', phoneCode: '+971' },
  { code: 'KW', name: 'الكويت', nameEn: 'Kuwait', phoneCode: '+965' },
  { code: 'QA', name: 'قطر', nameEn: 'Qatar', phoneCode: '+974' },
  { code: 'BH', name: 'البحرين', nameEn: 'Bahrain', phoneCode: '+973' },
  { code: 'OM', name: 'عمان', nameEn: 'Oman', phoneCode: '+968' },
  { code: 'EG', name: 'مصر', nameEn: 'Egypt', phoneCode: '+20' },
  { code: 'JO', name: 'الأردن', nameEn: 'Jordan', phoneCode: '+962' },
  { code: 'LB', name: 'لبنان', nameEn: 'Lebanon', phoneCode: '+961' },
  { code: 'US', name: 'الولايات المتحدة', nameEn: 'USA', phoneCode: '+1' },
  { code: 'GB', name: 'المملكة المتحدة', nameEn: 'UK', phoneCode: '+44' },
  { code: 'FR', name: 'فرنسا', nameEn: 'France', phoneCode: '+33' },
  { code: 'DE', name: 'ألمانيا', nameEn: 'Germany', phoneCode: '+49' },
] as const;

export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
} as const;

export const Z_INDEX = {
  dropdown: 100,
  sticky: 200,
  modal: 300,
  popover: 400,
  tooltip: 500,
  toast: 600,
  loading: 700,
} as const;

export const ANIMATION_DURATION = {
  fast: 150,
  normal: 300,
  slow: 500,
  slower: 700,
} as const;

export const DEBOUNCE_DELAYS = {
  search: 300,
  resize: 150,
  scroll: 100,
  input: 500,
} as const;

export const PAGINATION = {
  defaultPageSize: 12,
  maxPageSize: 100,
  galleryPageSize: 20,
  adminPageSize: 25,
} as const;

export const IMAGE_QUALITY = {
  thumbnail: 70,
  preview: 80,
  full: 90,
  zoom: 95,
} as const;

export const MAX_FILE_SIZES = {
  image: 50 * 1024 * 1024, // 50MB
  video: 500 * 1024 * 1024, // 500MB
  model: 100 * 1024 * 1024, // 100MB
  document: 10 * 1024 * 1024, // 10MB
} as const;

export const ALLOWED_FILE_TYPES = {
  image: ['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'image/tiff'],
  video: ['video/mp4', 'video/webm', 'video/quicktime'],
  model: ['model/gltf-binary', 'model/gltf+json', 'application/octet-stream'],
  document: ['application/pdf'],
} as const;