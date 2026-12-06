import Link from 'next/link';
import { cn } from '@/lib/utils';
import { Facebook, Instagram, Twitter, Youtube, Linkedin, Mail, MapPin, Phone, Heart, Truck, Shield, RotateCcw } from 'lucide-react';

const FOOTER_LINKS = {
  company: [
    { href: '/about', label: 'من نحن' },
    { href: '/careers', label: 'فرص عمل' },
    { href: '/press', label: 'صحافة' },
    { href: '/blog', label: 'مدونة الفن' },
    { href: '/partners', label: 'شركاؤنا' },
  ],
  support: [
    { href: '/help', label: 'مركز المساعدة' },
    { href: '/contact', label: 'تواصل معنا' },
    { href: '/faq', label: 'أسئلة شائعة' },
    { href: '/shipping', label: 'سياسة الشحن' },
    { href: '/returns', label: 'الإرجاع والاستبدال' },
    { href: '/insurance', label: 'تأمين الأعمال الفنية' },
  ],
  legal: [
    { href: '/terms', label: 'شروط الاستخدام' },
    { href: '/privacy', label: 'سياسة الخصوصية' },
    { href: '/cookies', label: 'ملفات تعريف الارتباط' },
    { href: '/accessibility', label: 'إمكانية الوصول' },
    { href: '/compliance', label: 'الامتثال القانوني' },
  ],
  artists: [
    { href: '/artists/join', label: 'انضم إلينا' },
    { href: '/artist-guide', label: 'دليل الفنان' },
    { href: '/commission', label: 'أسعار العمولة' },
    { href: '/verification', label: 'عملية التحقق' },
    { href: '/artist-resources', label: 'مصادر للفنانين' },
  ],
  collector: [
    { href: '/collector-guide', label: 'دليل الجامع' },
    { href: '/art-advisory', label: 'استشارة فنية' },
    { href: '/installation', label: 'خدمة التركيب' },
    { href: '/valuation', label: 'تقييم الأعمال' },
    { href: '/legacy', label: 'التخطيط الإرثي' },
  ],
} as const;

const SOCIAL_LINKS = [
  { name: 'Instagram', href: 'https://instagram.com', icon: Instagram, color: 'hover:text-pink-500' },
  { name: 'Twitter', href: 'https://twitter.com', icon: Twitter, color: 'hover:text-blue-400' },
  { name: 'Facebook', href: 'https://facebook.com', icon: Facebook, color: 'hover:text-blue-600' },
  { name: 'YouTube', href: 'https://youtube.com', icon: Youtube, color: 'hover:text-red-500' },
  { name: 'LinkedIn', href: 'https://linkedin.com', icon: Linkedin, color: 'hover:text-blue-700' },
] as const;

const FEATURES = [
  { icon: Truck, title: 'شحن عالمي مجاني', desc: 'للطلبات فوق 2000 ر.س أو للعضويات المميزة' },
  { icon: Shield, title: 'أصالة مضمونة', desc: 'شهادة أصالة مع كل عمل فني مباع' },
  { icon: RotateCcw, title: 'إرجاع خلال 14 يوماً', desc: 'سياسة إرجاع مرنة لرضاك التام' },
  { icon: Heart, title: 'دعم الفنانين', desc: '85% من المبيعات تذهب للفنان مباشرة' },
] as const;

export function Footer() {
  return (
    <footer className="bg-gallery-950 text-gallery-100 relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-gallery-pattern opacity-5" aria-hidden="true" />
      <div className="absolute inset-0 bg-mesh-gradient" aria-hidden="true" />

      {/* Main Footer */}
      <div className="relative px-4 md:px-8 py-16 md:py-24">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 md:gap-12">
            {/* Brand Column */}
            <div className="lg:col-span-2 xl:col-span-2 space-y-6">
              <Link href="/" className="flex items-center gap-3" aria-label="الرئيسية">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent-gold to-accent-goldDark flex items-center justify-center">
                  <svg className="w-7 h-7 text-charcoal" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <span className="font-display text-2xl font-bold text-gallery-100">معرض الفن الغامر</span>
              </Link>

              <p className="text-gallery-400 text-base leading-relaxed max-w-xs">
                أول منصة عربية غامرة للفن المعاصر. تجول في معارض ثلاثية الأبعاد، اكتشف أعمالاً فنية فريدة، وتواصل مع الفنانين مباشرة.
              </p>

              {/* Trust badges */}
              <div className="flex flex-wrap gap-4 pt-4 border-t border-gallery-800">
                {FEATURES.map((feature, i) => (
                  <div key={i} className="flex items-center gap-3 text-gallery-400 text-sm">
                    <feature.icon className="w-5 h-5 text-accent-gold flex-shrink-0" aria-hidden="true" />
                    <span className="font-medium text-gallery-300">{feature.title}</span>
                  </div>
                ))}
              </div>

              {/* Social Links */}
              <div className="flex items-center gap-4">
                <span className="text-gallery-500 text-sm">تابعنا:</span>
                {SOCIAL_LINKS.map(social => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn('p-2 rounded-xl bg-gallery-800 text-gallery-400 transition-colors', social.color)}
                    aria-label={social.name}
                  >
                    <social.icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>

            {/* Support Column */}
            <div>
              <h3 className="font-display text-lg font-semibold text-gallery-100 mb-4">الدعم</h3>
              <nav className="space-y-3" aria-label="روابط الدعم">
                {FOOTER_LINKS.support.map(link => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="block text-gallery-400 hover:text-accent-gold transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>

            {/* Artists Column */}
            <div>
              <h3 className="font-display text-lg font-semibold text-gallery-100 mb-4">للفنانين</h3>
              <nav className="space-y-3" aria-label="روابط الفنانين">
                {FOOTER_LINKS.artists.map(link => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="block text-gallery-400 hover:text-accent-gold transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>

            {/* Collector Column */}
            <div>
              <h3 className="font-display text-lg font-semibold text-gallery-100 mb-4">للمقتنين</h3>
              <nav className="space-y-3" aria-label="روابط المقتنين">
                {FOOTER_LINKS.collector.map(link => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="block text-gallery-400 hover:text-accent-gold transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>
          </div>

          {/* Divider */}
          <div className="my-12 border-t border-gallery-800" role="separator" />

          {/* Bottom Row */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Copyright */}
            <p className="text-gallery-500 text-sm">
              © {new Date().getFullYear()} معرض الفن الغامر. جميع الحقوق محفوظة.
            </p>

            {/* Legal Links */}
            <nav className="flex flex-wrap items-center justify-center gap-4 md:gap-6" aria-label="روابط قانونية">
              {FOOTER_LINKS.legal.map(link => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-gallery-500 hover:text-gallery-300 transition-colors text-sm"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Contact Info */}
            <div className="flex flex-wrap items-center justify-center gap-6 text-gallery-500 text-sm">
              <a href="mailto:hello@artgallery.sa" className="flex items-center gap-2 hover:text-accent-gold transition-colors">
                <Mail className="w-4 h-4" /> hello@artgallery.sa
              </a>
              <a href="tel:+966112345678" className="flex items-center gap-2 hover:text-accent-gold transition-colors">
                <Phone className="w-4 h-4" /> +966 11 234 5678
              </a>
              <span className="flex items-center gap-2">
                <MapPin className="w-4 h-4" /> الرياض، المملكة العربية السعودية
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Newsletter Signup - Optional floating bar */}
      <div className="relative px-4 md:px-8 pb-16">
        <div className="max-w-3xl mx-auto">
          <div className="bg-gradient-to-r from-accent-gold/10 to-accent-sage/10 border border-accent-gold/20 rounded-2xl p-6 md:p-8 text-center">
            <div className="flex items-center justify-center gap-2 mb-4">
              <span className="w-2 h-2 bg-accent-gold rounded-full" />
              <h3 className="font-display text-xl font-semibold text-gallery-900 dark:text-gallery-100">انضم إلى مجتمع محبي الفن</h3>
              <span className="w-2 h-2 bg-accent-sage rounded-full" />
            </div>
            <p className="text-gallery-600 dark:text-gallery-400 mb-6 max-w-md mx-auto">
              احصل على وصول مبكر للمعارض الجديدة، عروض حصرية، ومقالات فنية ملهمة أسبوعياً.
            </p>
            <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" action="/newsletter" method="POST">
              <label htmlFor="email" className="sr-only">البريد الإلكتروني</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="بريدك الإلكتروني"
                required
                className="flex-1 px-4 py-3 bg-white dark:bg-gallery-900 border border-gallery-200 dark:border-gallery-700 rounded-xl text-gallery-900 dark:text-gallery-100 placeholder-gallery-500 focus:outline-none focus:ring-2 focus:ring-accent-gold"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-charcoal text-gallery-100 font-medium rounded-xl hover:bg-gallery-900 transition-colors whitespace-nowrap"
              >
                اشترك مجاناً
              </button>
            </form>
            <p className="text-gallery-500 text-xs mt-4">باشتراكك، أنت توافق على <a href="/privacy" className="underline hover:text-accent-gold">سياسة الخصوصية</a>. يمكنك إلغاء الاشتراك في أي وقت.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}