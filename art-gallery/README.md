# معرض الفن الغامر - Immersive Art Gallery

منصة عربية غامرة للفن المعاصر تتيح للزوار التجول في معارض ثلاثية الأبعاد، اكتشاف أعمال فنية فريدة، والتواصل مع الفنانين مباشرة.

## 🎨 الميزات الرئيسية

- **معرض ثلاثي الأبعاد غامر**: تجول في قاعات افتراضية وكأنك في معرض حقيقي
- **واقع معزز (AR)**: ضع اللوحات على جدارك الحقيقي باستخدام كاميرا الهاتف
- **تفاصيل فائقة الدقة**: تكبير يصل إلى 5x مع تقنية Deep Zoom
- **سوق فني متكامل**: شراء أعمال أصلية مع شهادات أصالة
- **حسابات فنانين**: لوحة تحكم شاملة لإدارة الأعمال والمبيعات
- **نظام عضويات**: 4 مستويات (مجاني، هواة فن، جامع، راعي)
- **دعم متعدد اللغات**: العربية (RTL) والإنجليزية

## 🛠️ التقنيات المستخدمة

| الطبقة | التقنية |
|----------|---------|
| **Frontend** | Next.js 15 (App Router)، React 19، TypeScript |
| **3D/الانغماس** | Three.js + React Three Fiber (R3F) |
| **التصميم** | Tailwind CSS، CSS Variables، Framer Motion، GSAP |
| **قاعدة البيانات** | PostgreSQL (Supabase/Neon) + Prisma ORM |
| **المصادقة** | Clerk |
| **المدفوعات** | Stripe (Checkout، Connect، Subscriptions، Webhooks) |
| **التخزين** | Supabase Storage / AWS S3 / Cloudinary |
| **البحث** | Algolia / Meilisearch |
| **الوقت الحقيقي** | Supabase Realtime / Pusher |
| **النشر** | Vercel (Frontend) + Railway/Render (Services) |

## 🚀 البدء السريع

### المتطلبات
- Node.js 20+
- PostgreSQL database
- حسابات: Clerk، Stripe، Supabase (أو خدمات بديلة)

### التثبيت

```bash
# استنساخ المستودع
git clone <repository-url>
cd art-gallery

# تثبيت التبعيات
npm install

# إعداد متغيرات البيئة
cp .env.example .env
# قم بتحرير .env وإضافة مفاتيحك

# إعداد قاعدة البيانات
npx prisma generate
npx prisma db push

# تشغيل خادم التطوير
npm run dev
```

### متغيرات البيئة المطلوبة

```env
# Database
DATABASE_URL="postgresql://..."

# Clerk Auth
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY="pk_test_..."
CLERK_SECRET_KEY="sk_test_..."

# Stripe
STRIPE_SECRET_KEY="sk_test_..."
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_..."
STRIPE_WEBHOOK_SECRET="whsec_..."

# Supabase (or alternatives)
NEXT_PUBLIC_SUPABASE_URL="https://xxx.supabase.co"
NEXT_PUBLIC_SUPABASE_ANON_KEY="eyJ..."
SUPABASE_SERVICE_ROLE_KEY="eyJ..."
```

## 📁 هيكل المشروع

```
src/
├── app/                    # Next.js App Router pages
│   ├── (auth)/            # Sign in/up pages
│   ├── (dashboard)/       # Protected dashboard routes
│   ├── (public)/          # Public pages (gallery, shop, artists)
│   ├── api/               # API routes
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Homepage
├── components/
│   ├── gallery/           # 3D Gallery components
│   ├── artwork/           # Artwork viewer, cards
│   ├── ar/                # AR Viewer
│   ├── layout/            # Header, Footer
│   └── ui/                # Reusable UI components
├── lib/
│   ├── utils.ts           # Utility functions
│   ├── constants.ts       # App constants
│   └── validations/       # Zod schemas
├── hooks/                 # Custom React hooks
├── types/                 # TypeScript types
└── styles/                # Additional styles
```

## 🎯 الصفحات الرئيسية

| المسار | الوصف |
|--------|---------|
| `/` | الصفحة الرئيسية مع Hero، المميزات، الأعمال والفنانين المميزين |
| `/gallery` | المعرض الغامر ثلاثي الأبعاد |
| `/artists` | قائمة الفنانين مع بحث وفلاتر |
| `/artists/[slug]` | ملف الفنان الشخصي مع أعماله ومعارضه |
| `/exhibitions` | قائمة المعارض (حية، قادمة، منتهية) |
| `/shop` | متجر الأعمال الفنية مع سلة شراء |
| `/checkout` | صفحة الدفع متعددة الخطوات |
| `/membership` | صفحة العضويات والاشتراكات |
| `/dashboard` | لوحة تحكم الفنان/الجامع |
| `/artist/apply` | نموذج طلب الانضمام كفنان |
| `/sign-in`، `/sign-up` | صفحات المصادقة |

## 🔧 الأوامر المتاحة

```bash
npm run dev          # تشغيل خادم التطوير
npm run build        # بناء للإنتاج
npm run start        # تشغيل النسخة المبنية
npm run lint         # فحص الكود
npm run db:generate  # توليد Prisma Client
npm run db:push      # مزامنة قاعدة البيانات
npm run db:studio    # فتح Prisma Studio
```

## 📱 دعم الأجهزة

- **Desktop**: تجربة كاملة مع 3D Gallery
- **Tablet**: تجربة متكاملة مع تحكم باللمس
- **Mobile**: عرض محسّن، AR يعمل عبر WebXR/iOS Quick Look
- **PWA**: قابل للتثبيت كتطبيق (مستقبلي)

## ♿ إمكانية الوصول (Accessibility)

-