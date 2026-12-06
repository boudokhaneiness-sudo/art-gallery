'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Menu, X, Search, User, ShoppingBag, Heart, Bell, Sun, Moon, LayoutGrid, SlidersHorizontal } from 'lucide-react';

const NAV_ITEMS = [
  { href: '/', label: 'الرئيسية', labelEn: 'Home' },
  { href: '/gallery', label: 'المعرض', labelEn: 'Gallery' },
  { href: '/artists', label: 'الفنانين', labelEn: 'Artists' },
  { href: '/exhibitions', label: 'المعارض', labelEn: 'Exhibitions' },
  { href: '/shop', label: 'المتجر', labelEn: 'Shop' },
] as const;

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const stored = localStorage.getItem('theme') as 'light' | 'dark' | null;
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initial = stored || (prefersDark ? 'dark' : 'light');
    setTheme(initial);
    document.documentElement.classList.toggle('dark', initial === 'dark');
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    document.documentElement.classList.toggle('dark', newTheme === 'dark');
  };

  const closeMenus = () => {
    setMobileMenuOpen(false);
    setSearchOpen(false);
  };

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-40 transition-all duration-300',
        scrolled
          ? 'bg-white/95 dark:bg-gallery-950/95 backdrop-blur-xl shadow-gallery'
          : 'bg-transparent'
      )}
    >
      {/* Top Bar - Announcement */}
      <div className="hidden md:block h-10 bg-charcoal text-gallery-100 overflow-hidden">
        <div className="h-full flex items-center">
          <marquee behavior="scroll" direction="left" scrollAmount={1.5} onMouseEnter={e => e.currentTarget.stop()} onMouseLeave={e => e.currentTarget.start()}>
            <span className="whitespace-nowrap mr-20 flex items-center gap-4 text-sm">
              <span className="flex items-center gap-2"><span className="w-2 h-2 bg-accent-gold rounded-full" /> معرض "ألوان الروح" للفنان أحمد السعدي - مفتوح حتى 30 ديسمبر</span>
              <span className="flex items-center gap-2"><span className="w-2 h-2 bg-accent-sage rounded-full" /> مجموعة جديدة من النحت المعاصر وصلت للمتجر</span>
              <span className="flex items-center gap-2"><span className="w-2 h-2 bg-accent-terracotta rounded-full" /> اشترك في عضوية "جامع" واحصل على 20% خصم + شحن مجاني</span>
              <span className="flex items-center gap-2"><span className="w-2 h-2 bg-accent-gold rounded-full" /> جولة افتراضية مباشرة كل يوم جمعة الساعة 8 مساءً</span>
            </span>
          </marquee>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="relative h-16 md:h-20 flex items-center justify-between px-4 md:px-8" role="navigation" aria-label="التنقل الرئيسي">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 z-10" aria-label="الرئيسية - معرض الفن الغامر">
          <motion.div
            whileHover={{ rotate: 180 }}
            transition={{ duration: 0.5 }}
            className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-gold to-accent-goldDark flex items-center justify-center shadow-gallery"
          >
            <svg className="w-6 h-6 text-charcoal" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </motion.div>
          <span className="hidden sm:block font-display text-xl font-bold text-gallery-900 dark:text-gallery-100">
            معرض الفن
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map(item => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 relative',
                pathname === item.href
                  ? 'bg-accent-gold/10 text-accent-goldDark dark:text-accent-gold before:content-[""] before:absolute before:bottom-0 before:left-1/2 before:-translate-x-1/2 before:w-6 before:h-0.5 before:bg-accent-gold before:rounded-full'
                  : 'text-gallery-600 dark:text-gallery-400 hover:text-gallery-900 dark:hover:text-gallery-100 hover:bg-gallery-100 dark:hover:bg-gallery-800'
              )}
            >
              {item.label}
            </Link>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          {/* Search */}
          <div className="relative hidden sm:block">
            <button
              onClick={() => setSearchOpen(true)}
              className="p-2 rounded-xl text-gallery-500 hover:text-gallery-700 dark:text-gallery-400 dark:hover:text-gallery-200 hover:bg-gallery-100 dark:hover:bg-gallery-800 transition-colors"
              aria-label="بحث"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Search Modal */}
            <AnimatePresence>
              {searchOpen && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4"
                  onClick={closeMenus}
                >
                  <motion.div
                    initial={{ opacity: 0, y: -20, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -20, scale: 0.95 }}
                    transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                    className="w-full max-w-2xl bg-white dark:bg-gallery-900 rounded-2xl shadow-gallery-xl overflow-hidden"
                    onClick={e => e.stopPropagation()}
                  >
                    <div className="relative p-4">
                      <div className="relative">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gallery-400" />
                        <input
                          type="search"
                          placeholder="ابحث عن فنانين، لوحات، معارض..."
                          className="w-full pl-12 pr-12 py-3 bg-gallery-100 dark:bg-gallery-800 border-0 rounded-xl text-gallery-900 dark:text-gallery-100 placeholder-gallery-500 focus:outline-none focus:ring-2 focus:ring-accent-gold"
                          autoFocus
                        />
                        <button
                          onClick={closeMenus}
                          className="absolute right-4 top-1/2 -translate-y-1/2 p-1 text-gallery-400 hover:text-gallery-600"
                          aria-label="إغلاق البحث"
                        >
                          <X className="w-5 h-5" />
                        </button>
                      </div>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {['لوحات', 'فنانين', 'معارض', 'نحت', 'تصوير', 'فن رقمي'].map(tag => (
                          <button key={tag} className="px-3 py-1 bg-gallery-100 dark:bg-gallery-800 text-gallery-700 dark:text-gallery-300 text-sm rounded-full hover:bg-accent-gold/10 hover:text-accent-goldDark transition-colors">
                            {tag}
                          </button>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-xl text-gallery-500 hover:text-gallery-700 dark:text-gallery-400 dark:hover:text-gallery-200 hover:bg-gallery-100 dark:hover:bg-gallery-800 transition-colors hidden sm:flex"
            aria-label={theme === 'light' ? 'الوضع الداكن' : 'الوضع الفاتح'}
          >
            {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
          </button>

          {/* User Actions - Desktop */}
          <div className="hidden lg:flex items-center gap-1">
            <Link href="/favorites" className="p-2 rounded-xl text-gallery-500 hover:text-red-500 hover:bg-gallery-100 dark:hover:bg-gallery-800 transition-colors relative" aria-label="المفضلة">
              <Heart className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">3</span>
            </Link>
            <Link href="/notifications" className="p-2 rounded-xl text-gallery-500 hover:text-gallery-700 dark:hover:text-gallery-200 hover:bg-gallery-100 dark:hover:bg-gallery-800 transition-colors relative" aria-label="الإشعارات">
              <Bell className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-accent-gold text-charcoal text-xs rounded-full flex items-center justify-center">5</span>
            </Link>
            <Link href="/cart" className="p-2 rounded-xl text-gallery-500 hover:text-gallery-700 dark:hover:text-gallery-200 hover:bg-gallery-100 dark:hover:bg-gallery-800 transition-colors relative" aria-label="السلة">
              <ShoppingBag className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-accent-gold text-charcoal text-xs rounded-full flex items-center justify-center">2</span>
            </Link>
            <Link href="/dashboard" className="p-2 rounded-xl text-gallery-500 hover:text-gallery-700 dark:hover:text-gallery-200 hover:bg-gallery-100 dark:hover:bg-gallery-800 transition-colors" aria-label="الحساب">
              <User className="w-5 h-5" />
            </Link>
            <Link href="/artist/apply" className="px-4 py-2 bg-charcoal text-gallery-100 rounded-xl text-sm font-medium hover:bg-gallery-900 transition-colors hidden sm:block">
              كن فناناً
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="p-2 rounded-xl text-gallery-500 hover:text-gallery-700 dark:hover:text-gallery-200 hover:bg-gallery-100 dark:hover:bg-gallery-800 transition-colors lg:hidden"
            aria-label="فتح القائمة"
            aria-expanded={mobileMenuOpen}
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-gallery-950/90 backdrop-blur-sm lg:hidden"
            onClick={closeMenus}
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="fixed inset-y-0 right-0 w-full max-w-sm bg-white dark:bg-gallery-900 shadow-gallery-xl flex flex-col"
              onClick={e => e.stopPropagation()}
            >
              {/* Mobile Header */}
              <div className="flex items-center justify-between p-4 border-b border-gallery-200 dark:border-gallery-800">
                <span className="font-display text-xl font-bold text-gallery-900 dark:text-gallery-100">القائمة</span>
                <button
                  onClick={closeMenus}
                  className="p-2 rounded-xl text-gallery-500 hover:text-gallery-700 dark:hover:text-gallery-200 hover:bg-gallery-100 dark:hover:bg-gallery-800"
                  aria-label="إغلاق"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Navigation */}
              <nav className="flex-1 overflow-y-auto p-4 space-y-1">
                {NAV_ITEMS.map(item => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={closeMenus}
                    className={cn(
                      'flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium transition-colors',
                      pathname === item.href
                        ? 'bg-accent-gold/10 text-accent-goldDark dark:text-accent-gold'
                        : 'text-gallery-700 dark:text-gallery-300 hover:bg-gallery-100 dark:hover:bg-gallery-800'
                    )}
                  >
                    <LayoutGrid className="w-5 h-5" />
                    {item.label}
                  </Link>
                ))}
              </nav>

              {/* Divider */}
              <div className="border-t border-gallery-200 dark:border-gallery-800 mx-4" />

              {/* Actions */}
              <div className="p-4 space-y-3">
                <Link
                  href="/favorites"
                  onClick={closeMenus}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl text-gallery-700 dark:text-gallery-300 hover:bg-gallery-100 dark:hover:bg-gallery-800"
                >
                  <Heart className="w-5 h-5" />
                  <span>المفضلة</span>
                  <span className="ml-auto w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">3</span>
                </Link>
                <Link
                  href="/cart"
                  onClick={closeMenus}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl text-gallery-700 dark:text-gallery-300 hover:bg-gallery-100 dark:hover:bg-gallery-800"
                >
                  <ShoppingBag className="w-5 h-5" />
                  <span>السلة</span>
                  <span className="ml-auto w-5 h-5 bg-accent-gold text-charcoal text-xs rounded-full flex items-center justify-center">2</span>
                </Link>
                <Link
                  href="/dashboard"
                  onClick={closeMenus}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl text-gallery-700 dark:text-gallery-300 hover:bg-gallery-100 dark:hover:bg-gallery-800"
                >
                  <User className="w-5 h-5" />
                  <span>حسابي</span>
                </Link>
                <Link
                  href="/artist/apply"
                  onClick={closeMenus}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl bg-charcoal text-gallery-100 font-medium"
                >
                  <SlidersHorizontal className="w-5 h-5" />
                  <span>كن فناناً</span>
                </Link>
              </div>

              {/* Theme Toggle Mobile */}
              <div className="px-4 pb-4 border-t border-gallery-200 dark:border-gallery-800">
                <button
                  onClick={toggleTheme}
                  className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-gallery-700 dark:text-gallery-300 hover:bg-gallery-100 dark:hover:bg-gallery-800"
                >
                  {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
                  <span>{theme === 'light' ? 'الوضع الداكن' : 'الوضع الفاتح'}</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}