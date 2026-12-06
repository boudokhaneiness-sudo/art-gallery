'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { cn, formatNumber } from '@/lib/utils';
import { Search, Filter, Grid, List, MapPin, Cube, Users, Heart, ArrowRight, CheckCircle, Loader2 } from 'lucide-react';

const MOCK_ARTISTS = [
  {
    id: '1',
    name: 'أحمد السعدي',
    slug: 'ahmed-alsadi',
    avatar: '/artists/ahmed.jpg',
    cover: '/artists/ahmed-cover.jpg',
    headline: 'فنان انطباعي معاصر يروي قصص الصحراء',
    bio: 'أحمد السعدي فنان سعودي معاصر، تخرج من كلية الفنون الجميلة بجامعة الملك سعود. يتميز بأسلوبه الانطباعي المعاصر الذي يمزج بين التقنية التقليدية والتعبير الحديث. تركز أعماله على المناظر الصحراوية السعودية، مستكشفاً الضوء والألوان في بيئة الصحراء القاسية.',
    style: 'انطباعية معاصرة',
    location: 'الرياض، السعودية',
    coordinates: '24.7136,46.6753',
    artworksCount: 24,
    exhibitionsCount: 8,
    followers: 1250,
    following: 45,
    verified: true,
    joinedAt: '2022-03-15',
    social: { instagram: '@ahmed.alsadi.art', twitter: '@ahmedalsadi', website: 'ahmedalsadi.com' },
    tags: ['صحراء', 'ضوء', 'انطباعية', 'مناظر طبيعية', 'ألوان زيتية'],
  },
  {
    id: '2',
    name: 'فاطمة الزهراني',
    slug: 'fatima-zahrani',
    avatar: '/artists/fatima.jpg',
    cover: '/artists/fatima-cover.jpg',
    headline: 'فنانة تعبيرية تجريدية تستكشف المشاعر باللون',
    bio: 'فاطمة الزهراني فنانة تشكيلية من جدة، حاصلة على ماجستير في الفنون البصرية. أعمالها تجريدية تعبيرية تستخدم اللون كوسيلة للتعبير عن الحالات النفسية والمشاعر الداخلية. شاركت في العديد من المعارض المحلية والدولية.',
    style: 'تجريدية تعبيرية',
    location: 'جدة، السعودية',
    coordinates: '21.4858,39.1925',
    artworksCount: 18,
    exhibitionsCount: 12,
    followers: 980,
    following: 67,
    verified: true,
    joinedAt: '2021-11-20',
    social: { instagram: '@fatima.zahrani.art', website: 'fatimazahrani.art' },
    tags: ['تجريدية', 'تعبيرية', 'لون', 'مشاعر', 'أكريليك'],
  },
  {
    id: '3',
    name: 'محمد العمري',
    slug: 'mohammed-alamri',
    avatar: '/artists/mohammed.jpg',
    cover: '/artists/mohammed-cover.jpg',
    headline: 'نحات معاصر يعمل بالبرونز والحجر',
    bio: 'محمد العمري نحات سعودي بارز، متخصص في النحت البرونزي والحجري. أعماله تستكشف العلاقة بين الشكل والفراغ، والحركة والسكون. حائز على جائزة المملكة للفنون 2023. أعماله مقتناة في متاحف ومجموعات خاصة.',
    style: 'نحت معاصر',
    location: 'جدة، السعودية',
    coordinates: '21.4858,39.1925',
    artworksCount: 32,
    exhibitionsCount: 15,
    followers: 2100,
    following: 23,
    verified: true,
    joinedAt: '2020-06-10',
    social: { instagram: '@mohammed.alamri.sculpt', website: 'mohammedalamri.com' },
    tags: ['نحت', 'برونز', 'حجر', 'شكل', 'فراغ', 'باتينا'],
  },
  {
    id: '4',
    name: 'نورة القحطاني',
    slug: 'noura-alqahtani',
    avatar: '/artists/noura.jpg',
    cover: '/artists/noura-cover.jpg',
    headline: 'فنانة رقمية وسريالية تستكشف العوالم الموازية',
    bio: 'نورة القحطاني فنانة رقمية شابة، رائدة في استخدام الذكاء الاصطناعي كأداة إبداعية. أعمالها تمزج بين السريالية والفن الرقمي، مستكشفة عوالم الأحلام واللاوعي. تم اختيارها في برنامج "مبدعون رقميون" 2024.',
    style: 'فن رقمي سريالي',
    location: 'الدمام، السعودية',
    coordinates: '26.4207,50.0888',
    artworksCount: 15,
    exhibitionsCount: 5,
    followers: 750,
    following: 89,
    verified: false,
    joinedAt: '2023-02-28',
    social: { instagram: '@noura.alqahtani.digital', twitter: '@nouraqart' },
    tags: ['فن رقمي', 'ذكاء اصطناعي', 'سريالية', 'أحلام', 'جيكليه'],
  },
  {
    id: '5',
    name: 'خالد الحربي',
    slug: 'khalid-alharbi',
    avatar: '/artists/khalid.jpg',
    cover: '/artists/khalid-cover.jpg',
    headline: 'مصور فني يوثق التراث السعودي بعين معاصرة',
    bio: 'خالد الحربي مصور فني متخصص في توثيق التراث المعماري والثقافي السعودي. صوره تجمع بين الدقة التوثيقية والجمالية الفنية. نشر عدة كتب مصورة وأقام معارض في أوروبا والشرق الأوسط.',
    style: 'تصوير فني توثيقي',
    location: 'المدينة المنورة، السعودية',
    coordinates: '24.5247,39.5692',
    artworksCount: 42,
    exhibitionsCount: 10,
    followers: 1680,
    following: 112,
    verified: true,
    joinedAt: '2021-08-05',
    social: { instagram: '@khalid.alharbi.photo', website: 'khalidalharbi.com' },
    tags: ['تصوير', 'تراث', 'عمارة', 'ثقافة', 'أبيض وأسود'],
  },
  {
    id: '6',
    name: 'سارة المطيري',
    slug: 'sarah-almutairi',
    avatar: '/artists/sarah.jpg',
    cover: '/artists/sarah-cover.jpg',
    headline: 'فنانة وسائط مختلطة تجمع بين الخط العربي والتجريد',
    bio: 'سارة المطيري فنانة وسائط مختلطة، تدمج الخط العربي التقليدي مع التجريد المعاصر. أعمالها حوار بين الماضي والحاضر، بين النص والصورة. حاصلة على بكالوريوس فنون تشكيلية من جامعة الأميرة نورة.',
    style: 'وسائط مختلطة - خط معاصر',
    location: 'الرياض، السعودية',
    coordinates: '24.7136,46.6753',
    artworksCount: 28,
    exhibitionsCount: 7,
    followers: 1340,
    following: 56,
    verified: true,
    joinedAt: '2022-01-12',
    social: { instagram: '@sarah.almutairi.art', website: 'sarahalmutairi.art' },
    tags: ['خط عربي', 'وسائط مختلطة', 'تجريد', 'نص', 'هوية'],
  },
];

const STYLES = ['الكل', 'انطباعية', 'تجريدية', 'نحت', 'تصوير', 'فن رقمي', 'وسائط مختلطة', 'سريالية', 'خط معاصرة'];
const LOCATIONS = ['الكل', 'الرياض', 'جدة', 'الدمام', 'المدينة المنورة', 'مكة', 'الخبر', 'أبها', 'تبوك'];

export default function ArtistsPage() {
  const [artists, setArtists] = useState(MOCK_ARTISTS);
  const [filteredArtists, setFilteredArtists] = useState(MOCK_ARTISTS);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStyle, setSelectedStyle] = useState('الكل');
  const [selectedLocation, setSelectedLocation] = useState('الكل');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState<'followers' | 'artworks' | 'newest' | 'name'>('followers');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let result = [...artists];

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(a =>
        a.name.toLowerCase().includes(q) ||
        a.style.toLowerCase().includes(q) ||
        a.tags.some(t => t.toLowerCase().includes(q)) ||
        a.location.toLowerCase().includes(q)
      );
    }

    if (selectedStyle !== 'الكل') {
      result = result.filter(a => a.style.includes(selectedStyle) || a.tags.includes(selectedStyle));
    }

    if (selectedLocation !== 'الكل') {
      result = result.filter(a => a.location.includes(selectedLocation));
    }

    result.sort((a, b) => {
      switch (sortBy) {
        case 'followers': return b.followers - a.followers;
        case 'artworks': return b.artworksCount - a.artworksCount;
        case 'newest': return new Date(b.joinedAt).getTime() - new Date(a.joinedAt).getTime();
        case 'name': return a.name.localeCompare(b.name, 'ar');
      }
    });

    setFilteredArtists(result);
  }, [searchQuery, selectedStyle, selectedLocation, sortBy, artists]);

  return (
    <div className="min-h-screen bg-gallery-50 dark:bg-gallery-950">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 overflow-hidden">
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
            <span className="badge-primary mb-4 inline-block">استكشف الفنانين</span>
            <h1 className="heading-1 text-gallery-900 dark:text-gallery-100 mb-6">
              أصوات إبداعية <br />
              <span className="gradient-gold">معاصرة</span>
            </h1>
            <p className="body-lg text-gallery-600 dark:text-gallery-400 mb-10 max-w-2xl mx-auto">
              اكتشف أكثر من 120 فناناً موثقاً من أنحاء المملكة والعالم العربي. تواصل معهم، استكشف أعمالهم، وابنِ علاقات فنية دائمة.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <div className="flex items-center gap-4 text-sm text-gallery-500">
                <span className="flex items-center gap-1"><Users className="w-4 h-4" /> 120+ فنان موثق</span>
                <span className="flex items-center gap-1"><Cube className="w-4 h-4" /> 2,500+ عمل فني</span>
                <span className="flex items-center gap-1"><Heart className="w-4 h-4" /> 50,000+ متابع</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Search & Filters Bar */}
      <section className="sticky top-16 md:top-20 z-30 bg-white/95 dark:bg-gallery-950/95 backdrop-blur-xl border-b border-gallery-200 dark:border-gallery-800">
        <div className="container px-4 md:px-8 py-4">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gallery-400" />
              <input
                type="search"
                placeholder="ابحث عن فنان، أسلوب، موقع، أو وسم..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="input pl-12 pr-4"
              />
            </div>

            {/* Filters & View Mode */}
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
                {(selectedStyle !== 'الكل' || selectedLocation !== 'الكل') && (
                  <span className="badge badge-primary">نشط</span>
                )}
              </button>

              <div className="hidden sm:block">
                <label className="sr-only">ترتيب حسب</label>
                <select
                  value={sortBy}
                  onChange={e => setSortBy(e.target.value as any)}
                  className="select w-40"
                >
                  <option value="followers">الأكثر متابعة</option>
                  <option value="artworks">الأكثر أعمالاً</option>
                  <option value="newest">الأحدث انضماماً</option>
                  <option value="name">أبجدياً</option>
                </select>
              </div>
            </div>
          </div>

          {/* Mobile Filter Chips */}
          <div className="md:hidden mt-4 flex gap-2 overflow-x-auto pb-2">
            {STYLES.slice(0, 6).map(style => (
              <button
                key={style}
                onClick={() => setSelectedStyle(style)}
                className={cn(
                  'whitespace-nowrap px-3 py-1.5 rounded-full text-sm transition-colors',
                  selectedStyle === style
                    ? 'bg-accent-gold text-charcoal'
                    : 'bg-gallery-100 dark:bg-gallery-800 text-gallery-700 dark:text-gallery-300'
                )}
              >
                {style}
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
              <div className="container px-4 md:px-8 py-4 grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="label">الأسلوب الفني</label>
                  <div className="flex flex-wrap gap-2">
                    {STYLES.map(style => (
                      <button
                        key={style}
                        onClick={() => setSelectedStyle(style)}
                        className={cn(
                          'px-3 py-1.5 rounded-full text-sm transition-colors',
                          selectedStyle === style
                            ? 'bg-accent-gold text-charcoal'
                            : 'bg-white dark:bg-gallery-800 text-gallery-700 dark:text-gallery-300 border border-gallery-200 dark:border-gallery-700'
                        )}
                      >
                        {style}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="label">المدينة</label>
                  <div className="flex flex-wrap gap-2">
                    {LOCATIONS.map(loc => (
                      <button
                        key={loc}
                        onClick={() => setSelectedLocation(loc)}
                        className={cn(
                          'px-3 py-1.5 rounded-full text-sm transition-colors',
                          selectedLocation === loc
                            ? 'bg-accent-sage text-white'
                            : 'bg-white dark:bg-gallery-800 text-gallery-700 dark:text-gallery-300 border border-gallery-200 dark:border-gallery-700'
                        )}
                      >
                        {loc}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="flex items-end">
                  <button
                    onClick={() => { setSelectedStyle('الكل'); setSelectedLocation('الكل'); setSearchQuery(''); }}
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

      {/* Artists Grid/List */}
      <section className="py-12 md:py-20">
        <div className="container px-4 md:px-8">
          <div className="flex items-center justify-between mb-8">
            <p className="text-gallery-600 dark:text-gallery-400">
              وجد <span className="font-semibold text-gallery-900 dark:text-gallery-100">{filteredArtists.length}</span> فنان
              {searchQuery && <span className="text-gallery-500"> لـ "{searchQuery}"</span>}
            </p>
            <div className="flex items-center gap-2 text-sm text-gallery-500">
              <MapPin className="w-4 h-4" />
              <span>الفنانين قريبين منك</span>
            </div>
          </div>

          {loading ? (
            <div className="grid-auto-fill" aria-busy="true">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="card">
                  <div className="aspect-square skeleton skeleton-image" />
                  <div className="p-4 space-y-3">
                    <div className="h-6 w-3/4 skeleton skeleton-title" />
                    <div className="h-4 w-1/2 skeleton skeleton-text" />
                    <div className="h-4 w-1/3 skeleton skeleton-text" />
                  </div>
                </div>
              ))}
            </div>
          ) : filteredArtists.length === 0 ? (
            <div className="text-center py-20">
              <Search className="w-16 h-16 mx-auto text-gallery-300 dark:text-gallery-700 mb-4" />
              <h3 className="heading-4 text-gallery-900 dark:text-gallery-100 mb-2">لا توجد نتائج</h3>
              <p className="text-gallery-500 dark:text-gallery-400 mb-6">جرب تعديل البحث أو الفلاتر</p>
              <button
                onClick={() => { setSearchQuery(''); setSelectedStyle('الكل'); setSelectedLocation('الكل'); }}
                className="btn-secondary"
              >
                مسح جميع الفلاتر
              </button>
            </div>
          ) : (
            <>
              {viewMode === 'grid' ? (
                <div className="grid-auto-fill" role="list">
                  {filteredArtists.map((artist, i) => (
                    <motion.article
                      key={artist.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: '-50px' }}
                      transition={{ delay: i * 0.05 }}
                      className="card-hover group"
                      role="listitem"
                    >
                      <Link href={`/artists/${artist.slug}`} className="block">
                        <div className="relative aspect-square overflow-hidden">
                          <div className="absolute inset-0 bg-gallery-100 dark:bg-gallery-800" />
                          <Image
                            src={artist.avatar}
                            alt={artist.name}
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-gallery-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                          {artist.verified && (
                            <div className="absolute top-3 right-3">
                              <span className="flex items-center gap-1 px-2 py-1 bg-white/90 dark:bg-gallery-900/90 backdrop-blur-sm rounded-full text-xs font-medium text-gallery-900 dark:text-gallery-100">
                                <CheckCircle className="w-3 h-3 text-accent-gold" />
                                موثق
                              </span>
                            </div>
                          )}
                        </div>
                        <div className="p-5">
                          <h3 className="font-display text-lg font-semibold text-gallery-900 dark:text-gallery-100 mb-1 group-hover:text-accent-gold transition-colors">
                            {artist.name}
                          </h3>
                          <p className="text-sm text-gallery-500 dark:text-gallery-400 mb-3">{artist.headline}</p>
                          <div className="flex items-center gap-3 text-xs text-gallery-500 dark:text-gallery-400 mb-3">
                            <span className="flex items-center gap-1"><Cube className="w-3 h-3" /> {artist.artworksCount} عمل</span>
                            <span className="flex items-center gap-1"><Heart className="w-3 h-3" /> {formatNumber(artist.followers)} متابع</span>
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {artist.tags.slice(0, 3).map(tag => (
                              <span key={tag} className="px-2 py-0.5 bg-gallery-100 dark:bg-gallery-800 text-gallery-600 dark:text-gallery-400 text-xs rounded-full">
                                #{tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </Link>
                    </motion.article>
                  ))}
                </div>
              ) : (
                <div className="space-y-4" role="list">
                  {filteredArtists.map((artist, i) => (
                    <motion.article
                      key={artist.id}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.05 }}
                      className="card-hover group flex gap-5 p-4"
                      role="listitem"
                    >
                      <Link href={`/artists/${artist.slug}`} className="relative w-20 h-20 flex-shrink-0">
                        <div className="absolute inset-0 rounded-xl bg-gallery-100 dark:bg-gallery-800" />
                        <Image
                          src={artist.avatar}
                          alt={artist.name}
                          fill
                          className="rounded-xl object-cover ring-2 ring-white dark:ring-gallery-900"
                          sizes="80px"
                        />
                        {artist.verified && (
                          <span className="absolute bottom-0 right-0 w-5 h-5 bg-accent-gold text-charcoal rounded-full flex items-center justify-center text-xs">
                            <CheckCircle className="w-3 h-3" />
                          </span>
                        )}
                      </Link>
                      <div className="flex-1 min-w-0">
                        <Link href={`/artists/${artist.slug}`} className="block">
                          <h3 className="font-display text-lg font-semibold text-gallery-900 dark:text-gallery-100 mb-1 group-hover:text-accent-gold transition-colors">
                            {artist.name}
                          </h3>
                          <p className="text-sm text-gallery-500 dark:text-gallery-400 mb-2">{artist.headline}</p>
                          <div className="flex flex-wrap items-center gap-4 text-sm text-gallery-500 dark:text-gallery-400 mb-2">
                            <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {artist.location}</span>
                            <span className="flex items-center gap-1"><Cube className="w-3 h-3" /> {artist.artworksCount} عمل</span>
                            <span className="flex items-center gap-1"><Heart className="w-3 h-3" /> {formatNumber(artist.followers)} متابع</span>
                            <span className="badge badge-primary text-xs">{artist.style}</span>
                          </div>
                          <div className="flex flex-wrap gap-1">
                            {artist.tags.slice(0, 4).map(tag => (
                              <span key={tag} className="px-2 py-0.5 bg-gallery-100 dark:bg-gallery-800 text-gallery-600 dark:text-gallery-400 text-xs rounded-full">
                                #{tag}
                              </span>
                            ))}
                          </div>
                        </Link>
                      </div>
                      <div className="flex items-center gap-2">
                        <button className="btn-ghost btn-sm p-2" aria-label="متابعة">
                          <Heart className="w-5 h-5" />
                        </button>
                        <Link href={`/artists/${artist.slug}`} className="btn-secondary btn-sm">
                          عرض الملف
                          <ArrowRight className="w-4 h-4" />
                        </Link>
                      </div>
                    </motion.article>
                  ))}
                </div>
              )}

              {filteredArtists.length === MOCK_ARTISTS.length && (
                <div className="text-center mt-12">
                  <button className="btn-outline group">
                    تحميل المزيد
                    <Loader2 className="w-4 h-4 animate-spin group-hover:animate-spin" />
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gallery-950 text-gallery-100 relative overflow-hidden">
        <div className="absolute inset-0 bg-gallery-pattern opacity-5" />
        <div className="absolute top-20 left-10 w-72 h-72 bg-accent-gold/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent-sage/10 rounded-full blur-3xl" />
        <div className="relative container px-4 md:px-8 text-center">
          <h2 className="heading-2 mb-6">هل أنت فنان؟</h2>
          <p className="body-lg text-gallery-400 mb-8 max-w-2xl mx-auto">
            انضم لمجتمع الفنانين الموثقين. اعرض أعمالك، تواصل مع الجامعين، وابنِ مسيرتك الفنية على منصة مصممة للمبدعين.
          </p>
          <Link href="/artist/apply" className="btn-accent btn-lg">
            قدم طلب انضمام الآن
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}