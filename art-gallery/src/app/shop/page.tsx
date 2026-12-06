'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { cn, formatPrice, formatNumber } from '@/lib/utils';
import { Search, Filter, Grid, List, Heart, ShoppingBag, Tag, X, ChevronRight, Loader2, Minus, Plus, Trash2, ArrowLeft, CheckCircle } from 'lucide-react';

const MOCK_ARTWORKS = [
  {
    id: '1',
    title: 'همسات الصحراء',
    slug: 'desert-whispers',
    artist: 'أحمد السعدي',
    artistSlug: 'ahmed-alsadi',
    price: 15000,
    compareAtPrice: 18000,
    image: '/artworks/desert-whispers.jpg',
    type: 'PAINTING',
    style: 'انطباعية معاصرة',
    status: 'LISTED',
    inventoryCount: 1,
    isFavorited: false,
    tags: ['صحراء', 'غسق', 'كثبان'],
    year: 2024,
    medium: 'زيت على قماش',
    dimensions: '120×100 سم',
  },
  {
    id: '2',
    title: 'أفق لا ينتهي',
    slug: 'infinite-horizon',
    artist: 'أحمد السعدي',
    artistSlug: 'ahmed-alsadi',
    price: 22000,
    image: '/artworks/infinite-horizon.jpg',
    type: 'PAINTING',
    style: 'تجريدية',
    status: 'LISTED',
    inventoryCount: 1,
    isFavorited: false,
    tags: ['تجريدية', 'أفق', 'لون'],
    year: 2024,
    medium: 'أكريليك على قماش',
    dimensions: '150×80 سم',
  },
  {
    id: '3',
    title: 'الروح الصامتة',
    slug: 'silent-soul',
    artist: 'محمد العمري',
    artistSlug: 'mohammed-alamri',
    price: 45000,
    image: '/artworks/silent-soul.jpg',
    type: 'SCULPTURE',
    style: 'معاصرة',
    status: 'LISTED',
    inventoryCount: 2,
    isFavorited: false,
    tags: ['نحت', 'برونز', 'تأمل'],
    year: 2023,
    medium: 'برونز بباتينا داكنة',
    dimensions: '60×180×50 سم',
  },
  {
    id: '4',
    title: 'أحلام اليقظة',
    slug: 'daydreams',
    artist: 'نورة القحطاني',
    artistSlug: 'noura-alqahtani',
    price: 9500,
    compareAtPrice: 12000,
    image: '/artworks/daydreams.jpg',
    type: 'DIGITAL',
    style: 'سريالية رقمية',
    status: 'LISTED',
    inventoryCount: 5,
    isFavorited: false,
    tags: ['فن رقمي', 'ذكاء اصطناعي', 'سريالية'],
    year: 2024,
    medium: 'طباعة جيكليه أرشيفية',
    dimensions: '80×120 سم',
  },
  {
    id: '5',
    title: 'رقصة الكثبان',
    slug: 'dune-dance',
    artist: 'أحمد السعدي',
    artistSlug: 'ahmed-alsadi',
    price: 18000,
    image: '/artworks/dune-dance.jpg',
    type: 'PAINTING',
    style: 'انطباعية معاصرة',
    status: 'LISTED',
    inventoryCount: 1,
    isFavorited: false,
    tags: ['صحراء', 'كثبان', 'حركة'],
    year: 2023,
    medium: 'زيت على قماش',
    dimensions: '100×120 سم',
  },
  {
    id: '6',
    title: 'ضوء الفجر',
    slug: 'dawn-light',
    artist: 'أحمد السعدي',
    artistSlug: 'ahmed-alsadi',
    price: 12000,
    compareAtPrice: 15000,
    image: '/artworks/dawn-light.jpg',
    type: 'PAINTING',
    style: 'انطباعية معاصرة',
    status: 'LISTED',
    inventoryCount: 1,
    isFavorited: false,
    tags: ['فجر', 'ضوء', 'صباح'],
    year: 2023,
    medium: 'ألوان مائية على ورق',
    dimensions: '80×100 سم',
  },
  {
    id: '7',
    title: 'تدفق الزمن',
    slug: 'time-flow',
    artist: 'محمد العمري',
    artistSlug: 'mohammed-alamri',
    price: 38000,
    image: '/artworks/time-flow.jpg',
    type: 'SCULPTURE',
    style: 'معاصرة',
    status: 'LISTED',
    inventoryCount: 1,
    isFavorited: false,
    tags: ['نحت', 'زمن', 'تدفق'],
    year: 2023,
    medium: 'حجر ورخام',
    dimensions: '100×180×80 سم',
  },
  {
    id: '8',
    title: 'كود الجمال',
    slug: 'beauty-code',
    artist: 'نورة القحطاني',
    artistSlug: 'noura-alqahtani',
    price: 11000,
    image: '/artworks/beauty-code.jpg',
    type: 'DIGITAL',
    style: 'سريالية رقمية',
    status: 'LISTED',
    inventoryCount: 3,
    isFavorited: false,
    tags: ['فن رقمي', 'كود', 'جمال'],
    year: 2024,
    medium: 'فن رقمي - طباعة أرشيفية',
    dimensions: '80×80 سم',
  },
  {
    id: '9',
    title: 'ظلال المساء',
    slug: 'evening-shadows',
    artist: 'أحمد السعدي',
    artistSlug: 'ahmed-alsadi',
    price: 25000,
    image: '/artworks/evening-shadows.jpg',
    type: 'PAINTING',
    style: 'انطباعية معاصرة',
    status: 'SOLD',
    inventoryCount: 0,
    isFavorited: false,
    tags: ['مساء', 'ظلال', 'مباع'],
    year: 2022,
    medium: 'زيت على قماش',
    dimensions: '140×110 سم',
  },
];

const ARTWORK_TYPES = ['الكل', 'PAINTING', 'SCULPTURE', 'PHOTOGRAPHY', 'PRINT', 'DRAWING', 'MIXED_MEDIA', 'DIGITAL', 'INSTALLATION'];
const STYLES = ['الكل', 'انطباعية', 'تجريدية', 'معاصرة', 'سريالية', 'واقعية', 'تعبيرية', 'بسيطة', 'خط معاصرة'];
const PRICE_RANGES = [
  { label: 'الكل', min: 0, max: 1000000 },
  { label: 'أقل من 5,000 ر.س', min: 0, max: 5000 },
  { label: '5,000 - 15,000 ر.س', min: 5000, max: 15000 },
  { label: '15,000 - 50,000 ر.س', min: 15000, max: 50000 },
  { label: '50,000 - 100,000 ر.س', min: 50000, max: 100000 },
  { label: 'أكثر من 100,000 ر.س', min: 100000, max: 1000000 },
];

export default function ShopPage() {
  const [artworks, setArtworks] = useState(MOCK_ARTWORKS);
  const [filteredArtworks, setFilteredArtworks] = useState(MOCK_ARTWORKS);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('الكل');
  const [selectedStyle, setSelectedStyle] = useState('الكل');
  const [selectedPriceRange, setSelectedPriceRange] = useState(PRICE_RANGES[0]);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState<'price-asc' | 'price-desc' | 'newest' | 'popular' | 'title'>('newest');
  const [loading, setLoading] = useState(false);
  const [cart, setCart] = useState<Array<{id: string; quantity: number}>>([]);
  const [showCart, setShowCart] = useState(false);

  useEffect(() => {
    let result = [...artworks];

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(a =>
        a.title.toLowerCase().includes(q) ||
        a.artist.toLowerCase().includes(q) ||
        a.style.toLowerCase().includes(q) ||
        a.tags.some(t => t.toLowerCase().includes(q))
      );
    }

    if (selectedType !== 'الكل') {
      result = result.filter(a => a.type === selectedType);
    }

    if (selectedStyle !== 'الكل') {
      result = result.filter(a => a.style.includes(selectedStyle));
    }

    result = result.filter(a => a.price >= selectedPriceRange.min && a.price <= selectedPriceRange.max);

    result.sort((a, b) => {
      switch (sortBy) {
        case 'price-asc': return a.price - b.price;
        case 'price-desc': return b.price - a.price;
        case 'newest': return b.year - a.year;
        case 'popular': return 0;
        case 'title': return a.title.localeCompare(b.title, 'ar');
      }
    });

    setFilteredArtworks(result);
  }, [searchQuery, selectedType, selectedStyle, selectedPriceRange, sortBy, artworks]);

  const addToCart = (artworkId: string) => {
    const artwork = artworks.find(a => a.id === artworkId);
    if (!artwork || artwork.inventoryCount === 0 || artwork.status !== 'LISTED') return;

    setCart(prev => {
      const existing = prev.find(item => item.id === artworkId);
      if (existing) {
        if (existing.quantity >= artwork.inventoryCount) return prev;
        return prev.map(item => item.id === artworkId ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { id: artworkId, quantity: 1 }];
    });
    setShowCart(true);
  };

  const updateCartQuantity = (artworkId: string, quantity: number) => {
    const artwork = artworks.find(a => a.id === artworkId);
    if (!artwork) return;
    const clampedQuantity = Math.max(1, Math.min(quantity, artwork.inventoryCount));
    setCart(prev => prev.map(item => item.id === artworkId ? { ...item, quantity: clampedQuantity } : item));
  };

  const removeFromCart = (artworkId: string) => {
    setCart(prev => prev.filter(item => item.id !== artworkId));
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => {
      const artwork = artworks.find(a => a.id === item.id);
      return total + (artwork?.price || 0) * item.quantity;
    }, 0);
  };

  const getCartCount = () => {
    return cart.reduce((count, item) => count + item.quantity, 0);
  };

  const clearCart = () => setCart([]);

  const toggleFavorite = (artworkId: string) => {
    setArtworks(prev => prev.map(a => a.id === artworkId ? { ...a, isFavorited: !a.isFavorited } : a));
  };

  return (
    <div className="min-h-screen bg-gallery-50 dark:bg-gallery-950">
      {/* Hero */}
      <section className="relative py-16 md:py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-gallery-100/50 to-transparent dark:from-gallery-900/50 dark:to-transparent" />
        <div className="absolute top-20 left-10 w-72 h-72 bg-accent-gold/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent-sage/10 rounded-full blur-3xl" />

        <div className="relative container px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <span className="badge-primary mb-4 inline-block">المتجر</span>
            <h1 className="heading-1 text-gallery-900 dark:text-gallery-100 mb-6">
              اقتنِ فناً <br />
              <span className="gradient-gold">أصيلاً</span>
            </h1>
            <p className="body-lg text-gallery-600 dark:text-gallery-400 mb-6 max-w-2xl mx-auto">
              مجموعة مختارة من الأعمال الفنية الأصلية من فنانين موثقين. كل عمل يأتي مع شهادة أصالة وضمان جودة.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-gallery-500">
              <span className="flex items-center gap-1"><CheckCircle className="w-4 h-4 text-green-500" /> شهادة أصالة مضمونة</span>
              <span className="flex items-center gap-1"><CheckCircle className="w-4 h-4 text-green-500" /> شحن آمن وموثق</span>
              <span className="flex items-center gap-1"><CheckCircle className="w-4 h-4 text-green-500" /> إرجاع خلال 14 يوماً</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Search & Filters */}
      <section className="sticky top-16 md:top-20 z-30 bg-white/95 dark:bg-gallery-950/95 backdrop-blur-xl border-b border-gallery-200 dark:border-gallery-800">
        <div className="container px-4 md:px-8 py-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gallery-400" />
              <input
                type="search"
                placeholder="ابحث عن عمل فني، فنان، أسلوب..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="input pl-12 pr-4"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-1 bg-gallery-100 dark:bg-gallery-800 rounded-xl p-1" role="group" aria-label="وضع العرض">
                <button
                  onClick={() => setViewMode('grid')}
                  className={cn('p-2 rounded-lg transition-colors', viewMode === 'grid' ? 'bg-white dark:bg-gallery-900 shadow-gallery text-gallery-900' : 'text-gallery-500 hover:text-gallery-700')}
                  aria-label="عرض شبكة"
                  aria-pressed={viewMode === 'grid'}
                >
                  <Grid className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={cn('p-2 rounded-lg transition-colors', viewMode === 'list' ? 'bg-white dark:bg-gallery-900 shadow-gallery text-gallery-900' : 'text-gallery-500 hover:text-gallery-700')}
                  aria-label="عرض قائمة"
                  aria-pressed={viewMode === 'list'}
                >
                  <List className="w-5 h-5" />
                </button>
              </div>

              <button
                onClick={() => setShowFilters(!showFilters)}
                className={cn('btn-secondary btn-sm gap-2', showFilters && 'ring-2 ring-accent-gold')}
              >
                <Filter className="w-4 h-4" />
                فلاتر
                {(selectedType !== 'الكل' || selectedStyle !== 'الكل' || selectedPriceRange.label !== 'الكل') && (
                  <span className="badge badge-primary">نشط</span>
                )}
              </button>

              <div className="hidden sm:block">
                <label className="sr-only">ترتيب حسب</label>
                <select
                  value={sortBy}
                  onChange={e => setSortBy(e.target.value as any)}
                  className="select w-44"
                >
                  <option value="newest">الأحدث</option>
                  <option value="price-asc">السعر: من الأقل للأعلى</option>
                  <option value="price-desc">السعر: من الأعلى للأقل</option>
                  <option value="title">الأبجدية</option>
                </select>
              </div>

              {/* Cart Button */}
              <button
                onClick={() => setShowCart(true)}
                className="relative btn-secondary btn-sm gap-2"
              >
                <ShoppingBag className="w-4 h-4" />
                السلة
                {getCartCount() > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-accent-gold text-charcoal text-xs rounded-full flex items-center justify-center">
                    {getCartCount()}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Mobile Filter Chips */}
          <div className="md:hidden mt-4 flex gap-2 overflow-x-auto pb-2">
            {ARTWORK_TYPES.slice(0, 5).map(type => (
              <button
                key={type}
                onClick={() => setSelectedType(type)}
                className={cn(
                  'whitespace-nowrap px-3 py-1.5 rounded-full text-sm transition-colors',
                  selectedType === type
                    ? 'bg-accent-gold text-charcoal'
                    : 'bg-gallery-100 dark:bg-gallery-800 text-gallery-700 dark:text-gallery-300'
                )}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* Filters Panel */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden border-t border-gallery-200 dark:border-gallery-800 bg-gallery-50 dark:bg-gallery-900"
            >
              <div className="container px-4 md:px-8 py-4 grid grid-cols-1 md:grid-cols-4 gap-6">
                <div>
                  <label className="label">النوع</label>
                  <div className="flex flex-wrap gap-2">
                    {ARTWORK_TYPES.map(type => (
                      <button
                        key={type}
                        onClick={() => setSelectedType(type)}
                        className={cn(
                          'px-3 py-1.5 rounded-full text-sm transition-colors',
                          selectedType === type
                            ? 'bg-accent-gold text-charcoal'
                            : 'bg-white dark:bg-gallery-800 text-gallery-700 dark:text-gallery-300 border border-gallery-200 dark:border-gallery-700'
                        )}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="label">الأسلوب</label>
                  <div className="flex flex-wrap gap-2">
                    {STYLES.map(style => (
                      <button
                        key={style}
                        onClick={() => setSelectedStyle(style)}
                        className={cn(
                          'px-3 py-1.5 rounded-full text-sm transition-colors',
                          selectedStyle === style
                            ? 'bg-accent-sage text-white'
                            : 'bg-white dark:bg-gallery-800 text-gallery-700 dark:text-gallery-300 border border-gallery-200 dark:border-gallery-700'
                        )}
                      >
                        {style}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="label">نطاق السعر</label>
                  <select
                    value={selectedPriceRange.label}
                    onChange={e => {
                      const range = PRICE_RANGES.find(r => r.label === e.target.value);
                      if (range) setSelectedPriceRange(range);
                    }}
                    className="select w-full"
                  >
                    {PRICE_RANGES.map(range => (
                      <option key={range.label} value={range.label}>{range.label}</option>
                    ))}
                  </select>
                </div>
                <div className="flex items-end">
                  <button
                    onClick={() => { setSelectedType('الكل'); setSelectedStyle('الكل'); setSelectedPriceRange(PRICE_RANGES[0]); setSearchQuery(''); }}
                    className="btn-outline w-full justify-center"
                  >
                    مسح الفلاتر
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* Results */}
      <section className="py-12 md:py-20">
        <div className="container px-4 md:px-8">
          <div className="flex items-center justify-between mb-8">
            <p className="text-gallery-600 dark:text-gallery-400">
              وجد <span className="font-semibold text-gallery-900 dark:text-gallery-100">{filteredArtworks.length}</span> عمل فني
              {searchQuery && <span className="text-gallery-500"> لـ "{searchQuery}"</span>}
            </p>
            <p className="text-sm text-gallery-500">مرتبة حسب: {sortBy === 'newest' && 'الأحدث' || sortBy === 'price-asc' && 'السعر: تصاعدي' || sortBy === 'price-desc' && 'السعر: تنازلي' || 'الأبجدية'}</p>
          </div>

          {loading ? (
            <div className="grid-auto-fill" aria-busy="true">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="card">
                  <div className="aspect-[3/4] skeleton skeleton-image" />
                  <div className="p-4 space-y-3">
                    <div className="h-6 w-3/4 skeleton skeleton-title" />
                    <div className="h-4 w-1/2 skeleton skeleton-text" />
                    <div className="h-4 w-1/3 skeleton skeleton-text" />
                  </div>
                </div>
              ))}
            </div>
          ) : filteredArtworks.length === 0 ? (
            <div className="text-center py-20">
              <Search className="w-16 h-16 mx-auto text-gallery-300 dark:text-gallery-700 mb-4" />
              <h3 className="heading-4 text-gallery-900 dark:text-gallery-100 mb-2">لا توجد نتائج</h3>
              <p className="text-gallery-500 dark:text-gallery-400 mb-6">جرب تعديل البحث أو الفلاتر</p>
              <button
                onClick={() => { setSearchQuery(''); setSelectedType('الكل'); setSelectedStyle('الكل'); setSelectedPriceRange(PRICE_RANGES[0]); }}
                className="btn-secondary"
              >
                مسح جميع الفلاتر
              </button>
            </div>
          ) : (
            <>
              {viewMode === 'grid' ? (
                <div className="grid-auto-fill" role="list">
                  {filteredArtworks.map((artwork, i) => (
                    <motion.article
                      key={artwork.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: '-50px' }}
                      transition={{ delay: i * 0.05 }}
                      className="card-hover group"
                      role="listitem"
                    >
                      <div className="relative aspect-[3/4] overflow-hidden">
                        <div className="absolute inset-0 bg-gallery-100 dark:bg-gallery-800" />
                        <Image
                          src={artwork.image}
                          alt={artwork.title}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-gallery-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                        {/* Status badges */}
                        <div className="absolute top-3 left-3 flex flex-col gap-1">
                          {artwork.status === 'SOLD' && (
                            <span className="px-2 py-1 bg-red-500 text-white text-xs font-medium rounded-full">مباع</span>
                          )}
                          {artwork.status === 'RESERVED' && (
                            <span className="px-2 py-1 bg-orange-500 text-white text-xs font-medium rounded-full">محجوز</span>
                          )}
                          {artwork.compareAtPrice && (
                            <span className="px-2 py-1 bg-accent-gold text-charcoal text-xs font-medium rounded-full">
                              خصم {Math.round((1 - artwork.price / artwork.compareAtPrice!) * 100)}%
                            </span>
                          )}
                        </div>

                        {/* Quick actions */}
                        <div className="absolute bottom-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-x-2 group-hover:translate-x-0">
                          <button
                            onClick={(e) => { e.stopPropagation(); toggleFavorite(artwork.id); }}
                            className={cn(
                              'p-2 rounded-xl shadow-gallery transition-transform hover:scale-110',
                              artwork.isFavorited
                                ? 'bg-red-500 text-white'
                                : 'bg-white/90 dark:bg-gallery-900/90 text-gallery-700 dark:text-gallery-300'
                            )}
                            aria-label={artwork.isFavorited ? 'إزالة من المفضلة' : 'إضافة للمفضلة'}
                          >
                            <Heart className={cn('w-5 h-5', artwork.isFavorited && 'fill-current')} />
                          </button>
                          <button
                            onClick={(e) => { e.stopPropagation(); addToCart(artwork.id); }}
                            disabled={artwork.inventoryCount === 0 || artwork.status !== 'LISTED'}
                            className={cn(
                              'p-2 rounded-xl shadow-gallery transition-transform hover:scale-110',
                              artwork.inventoryCount === 0 || artwork.status !== 'LISTED'
                                ? 'bg-gallery-300 text-gallery-500 cursor-not-allowed'
                                : 'bg-accent-gold text-charcoal'
                            )}
                            aria-label="أضف للسلة"
                          >
                            <ShoppingBag className="w-5 h-5" />
                          </button>
                        </div>
                      </div>
                      <div className="p-4">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="badge badge-info text-xs">{artwork.type}</span>
                          <span className="badge badge-primary text-xs">{artwork.style}</span>
                        </div>
                        <Link href={`/artworks/${artwork.slug}`} className="block">
                          <h3 className="font-display text-lg font-semibold text-gallery-900 dark:text-gallery-100 mb-1 group-hover:text-accent-gold transition-colors">
                            {artwork.title}
                          </h3>
                        </Link>
                        <p className="text-sm text-gallery-500 dark:text-gallery-400 mb-2">{artwork.artist}</p>
                        <div className="flex items-center justify-between">
                          <div>
                            <span className={cn('price-md', artwork.compareAtPrice ? 'price-original' : '')}>
                              {formatPrice(artwork.price)}
                            </span>
                            {artwork.compareAtPrice && (
                              <span className="price-sm price-original ml-2">
                                {formatPrice(artwork.compareAtPrice)}
                              </span>
                            )}
                          </div>
                          {artwork.inventoryCount > 0 && artwork.status === 'LISTED' && (
                            <span className="text-xs text-green-500 flex items-center gap-1">
                              <CheckCircle className="w-3 h-3" />
                              متاح ({artwork.inventoryCount})
                            </span>
                          )}
                        </div>
                      </div>
                    </motion.article>
                  ))}
                </div>
              ) : (
                <div className="space-y-4" role="list">
                  {filteredArtworks.map((artwork, i) => (
                    <motion.article
                      key={artwork.id}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.05 }}
                      className="card-hover group flex gap-5 p-4"
                      role="listitem"
                    >
                      <Link href={`/artworks/${artwork.slug}`} className="relative w-32 h-32 md:w-40 md:h-40 flex-shrink-0">
                        <div className="absolute inset-0 rounded-xl bg-gallery-100 dark:bg-gallery-800" />
                        <Image
                          src={artwork.image}
                          alt={artwork.title}
                          fill
                          className="rounded-xl object-cover ring-2 ring-white dark:ring-gallery-900"
                          sizes="160px"
                        />
                        {artwork.status === 'SOLD' && (
                          <div className="absolute inset-0 bg-red-500/80 flex items-center justify-center rounded-xl">
                            <span className="text-white font-medium">مباع</span>
                          </div>
                        )}
                      </Link>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-4 mb-2">
                          <div>
                            <Link href={`/artworks/${artwork.slug}`} className="block">
                              <h3 className="font-display text-lg font-semibold text-gallery-900 dark:text-gallery-100 mb-1 group-hover:text-accent-gold transition-colors">
                                {artwork.title}
                              </h3>
                            </Link>
                            <p className="text-sm text-gallery-500 dark:text-gallery-400">{artwork.artist}</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={(e) => { e.stopPropagation(); toggleFavorite(artwork.id); }}
                              className={cn(
                                'p-2 rounded-xl transition-colors',
                                artwork.isFavorited
                                  ? 'bg-red-50 text-red-500'
                                  : 'bg-gallery-100 dark:bg-gallery-800 text-gallery-500 hover:bg-gallery-200 dark:hover:bg-gallery-700'
                              )}
                              aria-label={artwork.isFavorited ? 'إزالة من المفضلة' : 'إضافة للمفضلة'}
                            >
                              <Heart className={cn('w-5 h-5', artwork.isFavorited && 'fill-current')} />
                            </button>
                          </div>
                        </div>
                        <div className="flex flex-wrap items-center gap-3 text-sm text-gallery-500 dark:text-gallery-400 mb-3">
                          <span className="badge badge-info text-xs">{artwork.type}</span>
                          <span className="badge badge-primary text-xs">{artwork.style}</span>
                          <span>{artwork.dimensions}</span>
                          <span>{artwork.medium}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <div>
                            <span className={cn('price-lg', artwork.compareAtPrice ? 'price-original' : '')}>
                              {formatPrice(artwork.price)}
                            </span>
                            {artwork.compareAtPrice && (
                              <span className="price-md price-original ml-3">
                                {formatPrice(artwork.compareAtPrice)}
                              </span>
                            )}
                          </div>
                          <div className="flex items-center gap-3">
                            {artwork.inventoryCount > 0 && artwork.status === 'LISTED' ? (
                              <>
                                <button
                                  onClick={(e) => { e.stopPropagation(); addToCart(artwork.id); }}
                                  className="btn-accent btn-sm"
                                >
                                  أضف للسلة
                                </button>
                              </>
                            ) : (
                              <span className="text-red-500 text-sm">غير متاح</span>
                            )}
                          </div>
                        </div>
                      </div>
                    </motion.article>
                  ))}
                </div>
              )}

              <div className="text-center mt-12">
                <button className="btn-outline group">
                  تحميل المزيد
                  <Loader2 className="w-4 h-4 animate-spin group-hover:animate-spin" />
                </button>
              </div>
            </>
          )}
        </div>
      </section>

      {/* Cart Sidebar */}
      <AnimatePresence>
        {showCart && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50"
            onClick={() => setShowCart(false)}
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="fixed inset-y-0 right-0 w-full max-w-md bg-white dark:bg-gallery-900 shadow-gallery-xl flex flex-col"
              onClick={e => e.stopPropagation()}
            >
              <div className="flex items-center justify-between p-4 border-b border-gallery-200 dark:border-gallery-800">
                <h2 className="heading-4 text-gallery-900 dark:text-gallery-100">سلة التسوق</h2>
                <button
                  onClick={() => setShowCart(false)}
                  className="p-2 rounded-xl text-gallery-500 hover:bg-gallery-100 dark:hover:bg-gallery-800"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-4">
                {cart.length === 0 ? (
                  <div className="text-center py-12">
                    <ShoppingBag className="w-16 h-16 mx-auto text-gallery-300 dark:text-gallery-700 mb-4" />
                    <h3 className="heading-4 text-gallery-900 dark:text-gallery-100 mb-2">السلة فارغة</h3>
                    <p className="text-gallery-500 dark:text-gallery-400 mb-6">أضف أعمالاً فنية لتبدأ التسوق</p>
                    <Link href="/shop" onClick={() => setShowCart(false)} className="btn-accent">
                      تصفح المتجر
                    </Link>
                  </div>
                ) : (
                  <>
                    <div className="space-y-4">
                      {cart.map(item => {
                        const artwork = artworks.find(a => a.id === item.id);
                        if (!artwork) return null;
                        return (
                          <motion.div
                            key={artwork.id}
                            layout
                            className="flex gap-3 p-3 bg-gallery-50 dark:bg-gallery-800 rounded-xl"
                          >
                            <Link href={`/artworks/${artwork.slug}`} className="relative w-20 h-20 flex-shrink-0">
                              <div className="absolute inset-0 rounded-lg bg-gallery-100 dark:bg-gallery-700" />
                              <Image
                                src={artwork.image}
                                alt={artwork.title}
                                fill
                                className="rounded-lg object-cover"
                                sizes="80px"
                              />
                            </Link>
                            <div className="flex-1 min-w-0">
                              <Link href={`/artworks/${artwork.slug}`} className="block">
                                <h4 className="font-medium text-gallery-900 dark:text-gallery-100 truncate mb-1">{artwork.title}</h4>
                                <p className="text-sm text-gallery-500 dark:text-gallery-400 mb-2">{artwork.artist}</p>
                                <p className="price-sm text-accent-goldDark dark:text-accent-gold">{formatPrice(artwork.price)}</p>
                              </Link>
                              <div className="flex items-center gap-2 mt-2">
                                <button
                                  onClick={() => updateCartQuantity(artwork.id, item.quantity - 1)}
                                  disabled={item.quantity <= 1}
                                  className="p-1 rounded-lg bg-gallery-100 dark:bg-gallery-700 text-gallery-600 hover:bg-gallery-200 dark:hover:bg-gallery-600 disabled:opacity-50"
                                >
                                  <Minus className="w-4 h-4" />
                                </button>
                                <span className="w-8 text-center font-medium text-gallery-900 dark:text-gallery-100">{item.quantity}</span>
                                <button
                                  onClick={() => updateCartQuantity(artwork.id, item.quantity + 1)}
                                  disabled={item.quantity >= artwork.inventoryCount}
                                  className="p-1 rounded-lg bg-gallery-100 dark:bg-gallery-700 text-gallery-600 hover:bg-gallery-200 dark:hover:bg-gallery-600 disabled:opacity-50"
                                >
                                  <Plus className="w-4 h-4" />
                                </button>
                                <button
                                  onClick={() => removeFromCart(artwork.id)}
                                  className="ml-auto p-1 rounded-lg text-gallery-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </div>
                          </motion.div>
                        );
                      })}
                    </div>

                    <div className="mt-6 pt-6 border-t border-gallery-200 dark:border-gallery-800 space-y-3">
                      <div className="flex justify-between text-gallery-700 dark:text-gallery-300">
                        <span>المجموع الفرعي</span>
                        <span className="font-medium">{formatPrice(getCartTotal())}</span>
                      </div>
                      <div className="flex justify-between text-gallery-700 dark:text-gallery-300">
                        <span>الشحن</span>
                        <span className="font-medium text-green-500">مجاني</span>
                      </div>
                      <div className="flex justify-between text-gallery-700 dark:text-gallery-300">
                        <span>الضريبة (15%)</span>
                        <span className="font-medium">{formatPrice(getCartTotal() * 0.15)}</span>
                      </div>
                      <div className="flex justify-between text-gallery-900 dark:text-gallery-100 text-lg font-bold pt-3 border-t border-gallery-200 dark:border-gallery-800">
                        <span>الإجمالي</span>
                        <span>{formatPrice(getCartTotal() * 1.15)}</span>
                      </div>
                    </div>
                  </>
                )}
              </div>

              {cart.length > 0 && (
                <div className="p-4 border-t border-gallery-200 dark:border-gallery-800 space-y-3">
                  <Link href="/checkout" onClick={() => setShowCart(false)} className="btn-accent btn-lg w-full justify-center">
                    متابعة للدفع
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                  <button
                    onClick={clearCart}
                    className="btn-outline w-full justify-center"
                  >
                    تفريغ السلة
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}