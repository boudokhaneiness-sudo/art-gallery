import type { Metadata, Viewport } from 'next';
import { Inter, Playfair_Display, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Providers } from './providers';

const inter = Inter({
  subsets: ['latin'],  // ✅ أزِل 'arabic' من هنا
  variable: '--font-inter',
  display: 'swap',
  preload: true,
});

const playfair = Playfair_Display({
  subsets: ['latin'],  // ✅ أزِل 'arabic' من هنا أيضًا
  variable: '--font-playfair',
  display: 'swap',
  preload: true,
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'معرض الفن الغامر | اكتشف الفن وكأنك في قاعة عرض حقيقية',
    template: '%s | معرض الفن الغامر',
  },
  description: 'أول منصة عربية غامرة للفن المعاصر. تجول في معارض ثلاثية الأبعاد، اكتشف أعمالاً فنية فريدة، وتواصل مع الفنانين مباشرة. تجربة فنية لا تُنسى.',
  keywords: ['فن', 'معرض', 'لوحات', 'فنانين', 'مقنيات', 'فن معاصر', 'معرض ثلاثي الأبعاد', 'واقع معزز', 'شراء فن'],
  authors: [{ name: 'معرض الفن الغامر' }],
  creator: 'معرض الفن الغامر',
  publisher: 'معرض الفن الغامر',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'ar_SA',
    url: 'https://artgallery.sa',
    siteName: 'معرض الفن الغامر',
    title: 'معرض الفن الغامر | اكتشف الفن وكأنك في قاعة عرض حقيقية',
    description: 'أول منصة عربية غامرة للفن المعاصر. تجول في معارض ثلاثية الأبعاد، اكتشف أعمالاً فنية فريدة.',
    images: [
      {
        url: '/og-default.jpg',
        width: 1200,
        height: 630,
        alt: 'معرض الفن الغامر',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'معرض الفن الغامر',
    description: 'اكتشف الفن وكأنك في قاعة عرض حقيقية',
    images: ['/og-default.jpg'],
    creator: '@artgallery_sa',
  },
  verification: {
    google: 'google-site-verification-code',
  },
  other: {
    'theme-color': '#1a1a1a',
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#faf9f7' },
    { media: '(prefers-color-scheme: dark)', color: '#1a1a1a' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl" className={`${inter.variable} ${playfair.variable} ${jetbrains.variable} antialiased`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://api.stripe.com" />
        <link rel="dns-prefetch" href="https://js.stripe.com" />
      </head>
      <body className="min-h-screen bg-gallery-50 dark:bg-gallery-950 text-gallery-900 dark:text-gallery-100 font-body">
        <Providers>
          <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:p-4 focus:bg-white">
            تخطي إلى المحتوى الرئيسي
          </a>
          <Header />
          <main id="main-content" className="pt-16 md:pt-20 min-h-screen" role="main">
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
