import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Cube, Eye, Heart, Users, Truck, Shield, RotateCcw, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'اكتشف الفن وكأنك في قاعة عرض حقيقية',
  description: 'أول منصة عربية غامرة للفن المعاصر. تجول في معارض ثلاثية الأبعاد، اكتشف أعمالاً فنية فريدة، وتواصل مع الفنانين مباشرة.',
  openGraph: {
    title: 'معرض الفن الغامر | اكتشف الفن وكأنك في قاعة عرض حقيقية',
    description: 'أول منصة عربية غامرة للفن المعاصر. تجول في معارض ثلاثية الأبعاد، اكتشف أعمالاً فنية فريدة.',
    images: ['/og-home.jpg'],
  },
};

// Mock data for demo
const FEATURED_ARTWORKS = [
  {
    id: '1',
    title: 'همسات الصحراء',
    artist: 'أحمد السعدي',
    artistSlug: 'ahmed-alsadi',
    price: 15000,
    image: '/artworks/desert-whispers.jpg',
    type: 'PAINTING',
    style: 'انطباعية',
  },
  {
    id: '2',
    title: 'رقصة الضوء',
    artist: 'فاطمة الزهراني',
    artistSlug: 'fatima-zahrani',
    price: 22000,
    image: '/artworks/light-dance.jpg',
    type: 'PAINTING',
    style: 'تجريدية',
  },
  {
    id: '3',
    title: 'الروح الصامتة',
    artist: 'محمد العمري',
    artistSlug: 'mohammed-alamri',
    price: 18000,
    image: '/artworks/silent-soul.jpg',
    type: 'SCULPTURE',
    style: 'معاصرة',
  },
  {
    id: '4',
    title: 'أحلام اليقظة',
    artist: 'نورة القحطاني',
    artistSlug: 'noura-alqahtani',
    price: 12000,
    image: '/artworks/daydreams.jpg',
    type: 'DIGITAL',
    style: 'سريالية',
  },
];

const FEATURED_ARTISTS = [
  {
    id: '1',
    name: 'أحمد السعدي',
    slug: 'ahmed-alsadi',
    avatar: '/artists/ahmed.jpg',
    style: 'انطباعية معاصرة',
    artworksCount: 24,
    followers: 1250,
    verified: true,
  },
  {
    id: '2',
    name: 'فاطمة الزهراني',
    slug: 'fatima-zahrani',
    avatar: '/artists/fatima.jpg',
    style: 'تجريدية تعبيرية',
    artworksCount: 18,
    followers: 980,
    verified: true,
  },
  {
    id: '3',
    name: 'محمد العمري',
    slug: 'mohammed-alamri',
    avatar: '/artists/mohammed.jpg',
    style: 'نحت معاصر',
    artworksCount: 32,
    followers: 2100,
    verified: true,
  },
  {
    id: '4',
    name: 'نورة القحطاني',
    slug: 'noura-alqahtani',
    avatar: '/artists/noura.jpg',
    style: 'فن رقمي سريالي',
    artworksCount: 15,
    followers: 750,
    verified: false,
  },
];

const STATS = [
  { value: '500+', label: 'عمل فني', icon: Cube },
  { value: '120+', label: 'فنان موثق', icon: Users },
  { value: '15+', label: 'معرض افتراضي', icon: Eye },
  { value: '5000+', label: 'جامع فن', icon: Heart },
];

const FEATURES = [
  {
    icon: Cube,
    title: 'معرض ثلاثي الأبعاد غامر',
    desc: 'تجول في قاعات افتراضية وكأنك في معرض حقيقي. تنقل بين الغرف، اقترب من اللوحات، واستكشف كل تفصيل.',
  },
  {
    icon: Eye,
    title: 'واقع معزز (AR)',
    desc: 'ضع أي لوحة على جدارك الحقيقي باستخدام كاميرا هاتفك. شاهد العمل بالحجم الطبيعي في مساحتك الخاصة.',
  },
  {
    icon: Sparkles,
    title: 'تفاصيل فائقة الدقة',
    desc: 'تكبير يصل إلى 5x مع تقنية Deep Zoom. اكتشف ضربات الفرشاة، نسيج القماش، وتفاصيل لا تراها العين المجردة.',
  },
  {
    icon: Heart,
    title: 'تواصل مباشر مع الفنانين',
    desc: 'تواصل مع الفنانين، اطرح أسئلتك، واطلب أعمالاً مخصصة. 85% من المبيعات تذهب للفنان مباشرة.',
  },
  {
    icon: Shield,
    title: 'أصالة مضمونة 100%',
    desc: 'كل عمل يأتي مع شهادة أصالة موقعة، توثيق السلسلة الإحالية، وتأمين شامل أثناء الشحن.',
  },
  {
    icon: Users,
    title: 'مجتمع جامعي الفن',
    desc: 'انضم لعضويات حصرية، احصل على وصول مبكر، استشارات أمناء، وفعاليات خاصة للجامعين.',
  },
];

function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-gallery-50 via-gallery-100 to-gallery-50 dark:from-gallery-950 dark:via-gallery-900 dark:to-gallery-950" />
      <div className="absolute inset-0 bg-mesh-gradient" />
      <div className="absolute inset-0 bg-gallery-pattern opacity-3" />

      {/* Floating decorative elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-accent-gold/10 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent-sage/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-accent-gold/10 rounded-full animate-pulse" />

      {/* Content */}
      <div className="relative container px-4 md:px-8 py-20">
        <div className="max-w-5xl mx-auto text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 dark:bg-gallery-900/80 backdrop-blur-sm rounded-full border border-gallery-200 dark:border-gallery-800 mb-8"
          >
            <span className="w-2 h-2 bg-accent-gold rounded-full animate-pulse" />
            <span className="text-sm font-medium text-gallery-700 dark:text-gallery-300">جديد: جولات المعارض ثلاثية الأبعاد متاحة الآن</span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="heading-1 text-gallery-900 dark:text-gallery-100 mb-6 leading-tight"
          >
            اكتشف الفن <br />
            <span className="gradient-gold">كأنك في قاعة عرض حقيقية</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="body-lg text-gallery-600 dark:text-gallery-400 mb-10 max-w-2xl mx-auto"
          >
            أول منصة عربية غامرة للفن المعاصر. تجول في معارض ثلاثية الأبعاد، اكتشف أعمالاً فنية فريدة بتقنية Deep Zoom، وتواصل مع الفنانين مباشرة.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              href="/gallery"
              className="btn-accent btn-lg group w-full sm:w-auto"
            >
              ادخل المعرض الآن
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/artists"
              className="btn-outline btn-lg w-full sm:w-auto"
            >
              اكتشف الفنانين
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {STATS.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.6 + i * 0.1 }}
                className="text-center"
              >
                <div className="flex items-center justify-center gap-2 mb-2">
                  <stat.icon className="w-8 h-8 text-accent-gold" aria-hidden="true" />
                </div>
                <p className="heading-2 font-bold text-gallery-900 dark:text-gallery-100">{stat.value}</p>
                <p className="caption text-gallery-500 dark:text-gallery-400">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-float"
        >
          <svg className="w-6 h-6 text-gallery-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </motion.div>
      </div>
    </section>
  );
}

function Features() {
  return (
    <section className="section bg-white dark:bg-gallery-900" aria-labelledby="features-heading">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="badge-primary mb-4"
          >
            لماذا معرض الفن الغامر؟
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="heading-2 text-gallery-900 dark:text-gallery-100 mb-4"
          >
            تجربة فنية لا تُنسى، مصممة للعصر الرقمي
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="body-lg text-gallery-600 dark:text-gallery-400"
          >
            نجمع بين تقنية ثلاثية الأبعاد متطورة، واقع معزز، وتصميم سينمائي لنقدم لك أقرب تجربة لزيارة معرض حقيقي.
          </motion.p>
        </div>

        <div className="grid-auto-fit">
          {FEATURES.map((feature, i) => (
            <motion.article
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="card-hover p-8 h-full"
            >
              <div className="w-14 h-14 rounded-2xl bg-accent-gold/10 flex items-center justify-center mb-6 text-accent-gold">
                <feature.icon className="w-7 h-7" aria-hidden="true" />
              </div>
              <h3 className="heading-4 text-gallery-900 dark:text-gallery-100 mb-3">{feature.title}</h3>
              <p className="body-base text-gallery-600 dark:text-gallery-400">{feature.desc}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturedArtworks() {
  return (
    <section className="section bg-gallery-50 dark:bg-gallery-950" aria-labelledby="artworks-heading">
      <div className="container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="badge-primary mb-4"
            >
              أعمال مميزة
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="heading-2 text-gallery-900 dark:text-gallery-100"
            >
              لوحات مختارة بعناية
            </motion.h2>
          </div>
          <motion.link
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            href="/shop"
            className="btn-ghost group whitespace-nowrap"
          >
            عرض جميع الأعمال
            <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </motion.link>
        </div>

        <div className="grid-auto-fill">
          {FEATURED_ARTWORKS.map((artwork, i) => (
            <motion.article
              key={artwork.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="card-interactive group"
            >
              <div className="relative aspect-[3/4] overflow-hidden">
                <div className="absolute inset-0 bg-gallery-100 dark:bg-gallery-800" />
                <Image
                  src={artwork.image}
                  alt={artwork.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gallery-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2 mb-2">
                  <span className="badge badge-info text-xs">{artwork.type}</span>
                  <span className="badge badge-primary text-xs">{artwork.style}</span>
                </div>
                <h3 className="font-display text-lg font-semibold text-gallery-900 dark:text-gallery-100 mb-1 group-hover:text-accent-gold transition-colors">
                  {artwork.title}
                </h3>
                <p className="text-sm text-gallery-500 dark:text-gallery-400 mb-3">{artwork.artist}</p>
                <div className="flex items-center justify-between">
                  <span className="price-md text-gallery-900 dark:text-gallery-100">
                    {new Intl.NumberFormat('ar-SA', { style: 'currency', currency: 'SAR', maximumFractionDigits: 0 }).format(artwork.price)}
                  </span>
                  <button className="p-2 rounded-xl bg-gallery-100 dark:bg-gallery-800 text-gallery-500 hover:text-red-500 hover:bg-gallery-200 dark:hover:bg-gallery-700 transition-colors" aria-label="إضافة للمفضلة">
                    <Heart className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturedArtists() {
  return (
    <section className="section bg-white dark:bg-gallery-900" aria-labelledby="artists-heading">
      <div className="container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="badge-primary mb-4"
            >
              فنانين مميزين
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="heading-2 text-gallery-900 dark:text-gallery-100"
            >
              أصوات إبداعية معاصرة
            </motion.h2>
          </div>
          <motion.link
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            href="/artists"
            className="btn-ghost group whitespace-nowrap"
          >
            اكتشف جميع الفنانين
            <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </motion.link>
        </div>

        <div className="grid-auto-fit md:grid-cols-4">
          {FEATURED_ARTISTS.map((artist, i) => (
            <motion.article
              key={artist.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="card-hover group text-center p-6"
            >
              <Link href={`/artists/${artist.slug}`} className="block">
                <div className="relative w-32 h-32 mx-auto mb-4">
                  <div className="absolute inset-0 rounded-full bg-gallery-100 dark:bg-gallery-800" />
                  <Image
                    src={artist.avatar}
                    alt={artist.name}
                    fill
                    className="rounded-full object-cover ring-4 ring-white dark:ring-gallery-900"
                    sizes="128px"
                  />
                  {artist.verified && (
                    <span className="absolute bottom-0 right-0 w-6 h-6 bg-accent-gold text-charcoal rounded-full flex items-center justify-center text-xs">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                    </span>
                  )}
                </div>
                <h3 className="font-display text-lg font-semibold text-gallery-900 dark:text-gallery-100 mb-1 group-hover:text-accent-gold transition-colors">
                  {artist.name}
                </h3>
                <p className="text-sm text-gallery-500 dark:text-gallery-400 mb-3">{artist.style}</p>
                <div className="flex items-center justify-center gap-4 text-sm text-gallery-500 dark:text-gallery-400">
                  <span className="flex items-center gap-1"><Cube className="w-4 h-4" /> {artist.artworksCount}</span>
                  <span className="flex items-center gap-1"><Users className="w-4 h-4" /> {artist.followers.toLocaleString('ar-SA')}</span>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="section relative overflow-hidden" aria-labelledby="cta-heading">
      <div className="absolute inset-0 bg-gradient-to-br from-charcoal via-gallery-900 to-charcoal" />
      <div className="absolute inset-0 bg-gallery-pattern opacity-5" />
      <div className="absolute top-20 left-10 w-72 h-72 bg-accent-gold/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent-sage/10 rounded-full blur-3xl" />

      <div className="relative container text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto"
        >
          <h2 id="cta-heading" className="heading-1 text-gallery-100 mb-6">
            ابدأ رحلتك الفنية <br />
            <span className="gradient-gold">اليوم</span>
          </h2>
          <p className="body-lg text-gallery-400 mb-10 max-w-2xl mx-auto">
            انضم لآلاف محبي الفن والجامعين. اكتشف أعمالاً فنية فريدة، تواصل مع المبدعين، وابنِ مجموعتك الفنية الخاصة.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/gallery" className="btn-accent btn-lg group w-full sm:w-auto">
              استكشف المعرض مجاناً
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link href="/artist/apply" className="btn-outline btn-lg border-gallery-700 text-gallery-200 hover:bg-gallery-800 w-full sm:w-auto">
              هل أنت فنان؟ انضم إلينا
            </Link>
          </div>
          <p className="mt-6 caption text-gallery-500">
            لا حاجة لبطاقة ائتمان • إلغاء في أي وقت • تجربة مجانية 14 يوماً للعضويات
          </p>
        </motion.div>
      </div>
    </section>
  );
}

function TrustBar() {
  const TRUST_ITEMS = [
    { icon: Shield, title: 'أصالة مضمونة', desc: 'شهادة مع كل عمل' },
    { icon: Truck, title: 'شحن عالمي', desc: 'توصيل آمن وموثق' },
    { icon: RotateCcw, title: 'إرجاع مرن', desc: '14 يوماً للقرر' },
    { icon: Heart, title: 'دعم الفنانين', desc: '85% تذهب للمبدع' },
  ];

  return (
    <section className="py-12 bg-gallery-50 dark:bg-gallery-950 border-y border-gallery-200 dark:border-gallery-800" aria-label="مزايا موثوقة">
      <div className="container">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {TRUST_ITEMS.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-white dark:bg-gallery-900 flex items-center justify-center shadow-gallery">
                <item.icon className="w-7 h-7 text-accent-gold" aria-hidden="true" />
              </div>
              <h3 className="font-medium text-gallery-900 dark:text-gallery-100 mb-1">{item.title}</h3>
              <p className="text-sm text-gallery-500 dark:text-gallery-400">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <Features />
      <FeaturedArtworks />
      <FeaturedArtists />
      <CTASection />
      <TrustBar />
    </>
  );
}