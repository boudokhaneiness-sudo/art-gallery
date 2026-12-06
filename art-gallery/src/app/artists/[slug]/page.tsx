'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { cn, formatPrice, formatNumber, formatRelativeTime } from '@/lib/utils';
import { Heart, Share2, MapPin, Cube, Calendar, Users, Eye, ExternalLink, Instagram, Twitter, Globe, CheckCircle, ArrowRight, Bell, MessageSquare, ShoppingBag, X, ChevronRight, Loader2 } from 'lucide-react';
import { ArtworkViewer } from '@/components/artwork/ArtworkViewer';
import { ARViewer } from '@/components/ar/ARViewer';

const ARTIST_DATA: Record<string, any> = {
  'ahmed-alsadi': {
    id: '1',
    name: 'أحمد السعدي',
    slug: 'ahmed-alsadi',
    avatar: '/artists/ahmed.jpg',
    cover: '/artists/ahmed-cover.jpg',
    headline: 'فنان انطباعي معاصر يروي قصص الصحراء',
    bio: 'أحمد السعدي فنان سعودي معاصر، تخرج من كلية الفنون الجميلة بجامعة الملك سعود عام 2015. يتميز بأسلوبه الانطباعي المعاصر الذي يمزج بين التقنية التقليدية والتعبير الحديث. تركز أعماله على المناظر الصحراوية السعودية، مستكشفاً الضوء والألوان في بيئة الصحراء القاسية.\n\nشارك في أكثر من 20 معرضاً جماعياً و 8 معارض فردية في السعودية، الإمارات، وفرنسا. أعماله مقتناة في متحف الفن الحديث بالرياض، ومجموعات خاصة في الشرق الأوسط وأوروبا.\n\nحائز على جائزة الأمير محمد بن سلمان للفنون الشابة 2022، وجائزة بينالي الدرعية للفن المعاصر 2023.',
    cv: '2015 - بكالوريوس فنون جميلة، جامعة الملك سعود\n2017 - دبلوم دراسات عليا في الفن المعاصر، باريس\n2018-2020 - فنان مقيم في مؤسسة ثقافية، الرياض\n2021 - أول معرض فردي "أصوات الرمال"\n2022 - جائزة الأمير محمد بن سلمان للفنون الشابة\n2023 - بينالي الدرعية، معرض فردي "أفق لا ينتهي"\n2024 - معرض فردي "همسات الصحراء" - جاليري الفنون، الرياض',
    statement: 'أرسم الصحراء ليس كمنظر طبيعي، بل كحالة روحية. كل كثيب يحمل ذكرى، وكل ظل يروي قصة. ألواني هي لغة الصحراء التي لا تتكلم ولكنها تُسمع.',
    style: 'انطباعية معاصرة',
    location: 'الرياض، السعودية',
    coordinates: '24.7136,46.6753',
    artworksCount: 24,
    exhibitionsCount: 8,
    followers: 1250,
    following: 45,
    verified: true,
    joinedAt: '2022-03-15',
    social: { instagram: '@ahmed.alsadi.art', twitter: '@ahmedalsadi', website: 'https://ahmedalsadi.com' },
    tags: ['صحراء', 'ضوء', 'انطباعية', 'مناظر طبيعية', 'ألوان زيتية'],
    artworks: [
      {
        id: 'art-1',
        title: 'همسات الصحراء',
        slug: 'desert-whispers',
        price: 15000,
        compareAtPrice: 18000,
        image: '/artworks/desert-whispers.jpg',
        type: 'PAINTING',
        style: 'انطباعية معاصرة',
        status: 'LISTED',
        inventoryCount: 1,
        year: 2024,
        width: 120,
        height: 100,
        medium: 'زيت على قماش',
      },
      {
        id: 'art-2',
        title: 'أفق لا ينتهي',
        slug: 'infinite-horizon',
        price: 22000,
        image: '/artworks/infinite-horizon.jpg',
        type: 'PAINTING',
        style: 'تجريدية',
        status: 'LISTED',
        inventoryCount: 1,
        year: 2024,
        width: 150,
        height: 80,
        medium: 'أكريليك على قماش',
      },
      {
        id: 'art-3',
        title: 'رقصة الكثبان',
        slug: 'dune-dance',
        price: 18000,
        image: '/artworks/dune-dance.jpg',
        type: 'PAINTING',
        style: 'انطباعية معاصرة',
        status: 'LISTED',
        inventoryCount: 1,
        year: 2023,
        width: 100,
        height: 120,
        medium: 'زيت على قماش',
      },
      {
        id: 'art-4',
        title: 'ضوء الفجر',
        slug: 'dawn-light',
        price: 12000,
        compareAtPrice: 15000,
        image: '/artworks/dawn-light.jpg',
        type: 'PAINTING',
        style: 'انطباعية معاصرة',
        status: 'LISTED',
        inventoryCount: 1,
        year: 2023,
        width: 80,
        height: 100,
        medium: 'ألوان مائية على ورق',
      },
      {
        id: 'art-5',
        title: 'ظلال المساء',
        slug: 'evening-shadows',
        price: 25000,
        image: '/artworks/evening-shadows.jpg',
        type: 'PAINTING',
        style: 'انطباعية معاصرة',
        status: 'SOLD',
        inventoryCount: 0,
        year: 2022,
        width: 140,
        height: 110,
        medium: 'زيت على قماش',
      },
      {
        id: 'art-6',
        title: 'ريحان الصحراء',
        slug: 'desert-basil',
        price: 9500,
        image: '/artworks/desert-basil.jpg',
        type: 'PAINTING',
        style: 'انطباعية معاصرة',
        status: 'LISTED',
        inventoryCount: 2,
        year: 2022,
        width: 60,
        height: 80,
        medium: 'زيت على قماش',
      },
    ],
    exhibitions: [
      {
        id: 'exh-1',
        title: 'همسات الصحراء',
        slug: 'desert-whispers-exhibition',
        coverImage: '/exhibitions/desert-whispers.jpg',
        startDate: '2024-03-01',
        endDate: '2024-05-31',
        status: 'ENDED',
        isVirtual: true,
        artworksCount: 12,
      },
      {
        id: 'exh-2',
        title: 'أفق لا ينتهي',
        slug: 'infinite-horizon-exhibition',
        coverImage: '/exhibitions/infinite-horizon.jpg',
        startDate: '2023-10-15',
        endDate: '2024-01-15',
        status: 'ENDED',
        isVirtual: true,
        artworksCount: 15,
      },
      {
        id: 'exh-3',
        title: 'أصوات الرمال',
        slug: 'sand-voices-exhibition',
        coverImage: '/exhibitions/sand-voices.jpg',
        startDate: '2022-02-01',
        endDate: '2022-04-30',
        status: 'ENDED',
        isVirtual: false,
        location: 'جاليري الفنون، الرياض',
        artworksCount: 18,
      },
    ],
  },
};

const FULL_ARTWORK_DETAILS: Record<string, any> = {
  'art-1': {
    id: 'art-1',
    title: 'همسات الصحراء',
    slug: 'desert-whispers',
    description: 'لوحة زيتية تجسد هدوء الصحراء في ساعة الغسق، حيث تتناغم الألوان الدافئة مع ظلال الكثبان الممتدة.',
    story: 'استلهمت هذا العمل من رحلاتي المتكررة إلى صحراء الربع الخالي. في إحدى الليالي، جلست على كثيب عالي وغربت الشمس، فسمعت الصحراء تهمس بأسرارها القديمة.',
    type: 'PAINTING',
    medium: 'زيت على قماش',
    style: 'انطباعية معاصرة',
    subject: 'مناظر طبيعية',
    tags: ['صحراء', 'غسق', 'كثبان', 'هدوء', 'انطباعية'],
    year: 2024,
    width: 120,
    height: 100,
    depth: 4,
    weight: 8,
    framed: true,
    frameDetails: 'إطار خشبي طبيعي مطلي بالذهب',
    edition: false,
    certificateOfAuth: true,
    signature: true,
    signatureLocation: 'الزاوية اليمنى السفلى',
    provenance: 'مجموعة الفنان الخاصة',
    condition: 'ممتازة',
    status: 'LISTED',
    price: 15000,
    compareAtPrice: 18000,
    currency: 'SAR',
    inventoryCount: 1,
    artist: { id: '1', displayName: 'أحمد السعدي', slug: 'ahmed-alsadi', avatarUrl: '/artists/ahmed.jpg', location: 'الرياض، السعودية' },
    images: [
      { id: '1', url: '/artworks/desert-whispers.jpg', alt: 'همسات الصحراء', width: 2400, height: 2000, isPrimary: true, isZoomable: true, zoomLevel: 5 },
      { id: '2', url: '/artworks/desert-whispers-detail-1.jpg', alt: 'تفصيل ضربات الفرشاة', width: 2400, height: 2000, isPrimary: false, isZoomable: true, zoomLevel: 5 },
    ],
    arModel: { modelUrl: '/models/desert-whispers.glb', usdzUrl: '/models/desert-whispers.usdz', scale: 1.0 },
    viewCount: 2847,
    favoriteCount: 156,
    isFavorited: false,
    createdAt: '2024-03-15T10:00:00Z',
    publishedAt: '2024-03-20T10:00:00Z',
  },
  'art-2': {
    id: 'art-2',
    title: 'أفق لا ينتهي',
    slug: 'infinite-horizon',
    description: 'عمل تجريدي يعبر عن اللانهاية عبر طبقات لونية متداخلة تتدرج من الأزرق العميق إلى الذهبي الدافئ.',
    story: 'هذا العمل جزء من سلسلة "أفق" التي أعمل عليها منذ ثلاث سنوات. كل لوحة في السلسلة تمثل لحظة مختلفة من اليوم.',
    type: 'PAINTING',
    medium: 'أكريليك على قماش',
    style: 'تجريدية',
    subject: 'تجريدية',
    tags: ['تجريدية', 'أفق', 'لون', 'لانهاية', 'سلسلة'],
    year: 2024,
    width: 150,
    height: 80,
    depth: 4,
    weight: 6,
    framed: false,
    edition: false,
    certificateOfAuth: true,
    signature: true,
    signatureLocation: 'خلف اللوحة',
    status: 'LISTED',
    price: 22000,
    currency: 'SAR',
    inventoryCount: 1,
    artist: { id: '1', displayName: 'أحمد السعدي', slug: 'ahmed-alsadi', avatarUrl: '/artists/ahmed.jpg', location: 'الرياض، السعودية' },
    images: [
      { id: '1', url: '/artworks/infinite-horizon.jpg', alt: 'أفق لا ينتهي', width: 3000, height: 1600, isPrimary: true, isZoomable: true, zoomLevel: 5 },
    ],
    viewCount: 1923,
    favoriteCount: 89,
    isFavorited: false,
    createdAt: '2024-02-10T10:00:00Z',
    publishedAt: '2024-02-15T10:00:00Z',
  },
};

export default function ArtistProfilePage() {
  const params = useParams();
  const slug = params.slug as string;
  const artist = ARTIST_DATA[slug];

  const [activeTab, setActiveTab] = useState<'artworks' | 'exhibitions' | 'about'>('artworks');
  const [selectedArtwork, setSelectedArtwork] = useState<string | null>(null);
  const [artworkDetail, setArtworkDetail] = useState<any>(null);
  const [showAR, setShowAR] = useState(false);
  const [arModel, setArModel] = useState<{url: string; usdz?: string; title: string} | null>(null);
  const [isFollowing, setIsFollowing] = useState(false);
  const [loading, setLoading] = useState(false);

  if (!artist) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gallery-50 dark:bg-gallery-950">
        <div className="text-center">
          <h1 className="heading-2 text-gallery-900 dark:text-gallery-100 mb-4">الفنان غير موجود</h1>
          <Link href="/artists" className="btn-secondary">العودة للفنانين</Link>
        </div>
      </div>
    );
  }

  const handleArtworkClick = (artworkId: string) => {
    const detail = FULL_ARTWORK_DETAILS[artworkId];
    if (detail) {
      setArtworkDetail(detail);
      setSelectedArtwork(artworkId);
    }
  };

  const handleAddToCart = (artworkId: string) => {
    console.log('Add to cart:', artworkId);
  };

  const handleToggleFavorite = (artworkId: string) => {
    if (artworkDetail && artworkDetail.id === artworkId) {
      setArtworkDetail(prev => ({ ...prev, isFavorited: !prev.isFavorited, favoriteCount: prev.isFavorited ? prev.favoriteCount - 1 : prev.favoriteCount + 1 }));
    }
  };

  const handleShare = (artworkId: string) => {
    if (navigator.share && artworkDetail) {
      navigator.share({
        title: artworkDetail.title,
        text: `اكتشف "${artworkDetail.title}" لـ ${artworkDetail.artist.displayName}`,
        url: window.location.href,
      });
    }
  };

  const handleViewAR = (modelUrl: string, usdzUrl?: string) => {
    if (artworkDetail) {
      setArModel({ url: modelUrl, usdz: usdzUrl, title: artworkDetail.title });
      setShowAR(true);
    }
  };

  const handleFollow = () => {
    setIsFollowing(!isFollowing);
  };

  const formatDate = (dateStr: string) => new Date(dateStr).toLocaleDateString('ar-SA', { year: 'numeric', month: 'long' });

  return (
    <div className="min-h-screen bg-gallery-50 dark:bg-gallery-950">
      {/* Hero Cover */}
      <section className="relative h-64 md:h-80 lg:h-96">
        <div className="absolute inset-0 bg-gradient-to-b from-gallery-900/80 via-transparent to-transparent" />
        <Image
          src={artist.cover}
          alt={`${artist.name} - غلاف الملف الشخصي`}
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
          <div className="container max-w-7xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="flex items-end gap-6">
              <div className="relative w-24 h-24 md:w-32 md:h-32">
                <div className="absolute inset-0 rounded-full bg-gallery-100 dark:bg-gallery-800" />
                <Image
                  src={artist.avatar}
                  alt={artist.name}
                  fill
                  className="rounded-full object-cover ring-4 ring-white dark:ring-gallery-950"
                  sizes="128px"
                />
                {artist.verified && (
                  <span className="absolute bottom-0 left-0 w-7 h-7 bg-accent-gold text-charcoal rounded-full flex items-center justify-center text-sm">
                    <CheckCircle className="w-4 h-4" />
                  </span>
                )}
              </div>
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="heading-2 text-gallery-100"
                  >
                    {artist.name}
                  </motion.h1>
                  {artist.verified && (
                    <span className="flex items-center gap-1 px-3 py-1 bg-accent-gold/20 text-accent-gold text-sm font-medium rounded-full">
                      <CheckCircle className="w-4 h-4" /> موثق
                    </span>
                  )}
                </div>
                <p className="text-gallery-300 text-lg md:text-xl max-w-2xl">{artist.headline}</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={handleFollow}
                className={cn(
                  'btn-lg gap-2',
                  isFollowing ? 'btn-outline border-gallery-600 text-gallery-300 hover:bg-gallery-800' : 'btn-accent'
                )}
              >
                <Heart className="w-5 h-5" />
                {isFollowing ? 'متابعة' : 'متابعة'}
              </button>
              <button className="btn-lg btn-outline border-gallery-600 text-gallery-300 hover:bg-gallery-800 gap-2">
                <MessageSquare className="w-5 h-5" />
                رسالة
              </button>
              <button className="btn-lg btn-outline border-gallery-600 text-gallery-300 hover:bg-gallery-800 gap-2">
                <Bell className="w-5 h-5" />
                تنبيهات
              </button>
              <button className="btn-lg btn-outline border-gallery-600 text-gallery-300 hover:bg-gallery-800 gap-2">
                <Share2 className="w-5 h-5" />
                مشاركة
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-white/50 dark:bg-gallery-900/50 backdrop-blur-sm border-y border-gallery-200/50 dark:border-gallery-800/50">
        <div className="container px-4 md:px-8 py-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-8 text-sm">
              <span className="flex items-center gap-2 text-gallery-600 dark:text-gallery-400">
                <Cube className="w-5 h-5 text-accent-gold" /> {artist.artworksCount} عمل فني
              </span>
              <span className="flex items-center gap-2 text-gallery-600 dark:text-gallery-400">
                <Calendar className="w-5 h-5 text-accent-sage" /> {artist.exhibitionsCount} معرض
              </span>
              <span className="flex items-center gap-2 text-gallery-600 dark:text-gallery-400">
                <Users className="w-5 h-5" /> {formatNumber(artist.followers)} متابع
              </span>
              <span className="flex items-center gap-2 text-gallery-600 dark:text-gallery-400">
                <MapPin className="w-5 h-5 text-accent-terracotta" /> {artist.location}
              </span>
              <span className="flex items-center gap-2 text-gallery-600 dark:text-gallery-400">
                <Eye className="w-5 h-5" /> عضو منذ {formatRelativeTime(artist.joinedAt)}
              </span>
            </div>
            <div className="flex items-center gap-3">
              {artist.social.instagram && (
                <a href={`https://instagram.com/${artist.social.instagram.replace('@', '')}`} target="_blank" rel="noopener" className="p-2 rounded-xl bg-gallery-100 dark:bg-gallery-800 text-gallery-600 hover:text-pink-500 hover:bg-gallery-200 dark:hover:bg-gallery-700 transition-colors" aria-label="Instagram">
                  <Instagram className="w-5 h-5" />
                </a>
              )}
              {artist.social.twitter && (
                <a href={`https://twitter.com/${artist.social.twitter.replace('@', '')}`} target="_blank" rel="noopener" className="p-2 rounded-xl bg-gallery-100 dark:bg-gallery-800 text-gallery-600 hover:text-blue-400 hover:bg-gallery-200 dark:hover:bg-gallery-700 transition-colors" aria-label="Twitter">
                  <Twitter className="w-5 h-5" />
                </a>
              )}
              {artist.social.website && (
                <a href={artist.social.website} target="_blank" rel="noopener" className="p-2 rounded-xl bg-gallery-100 dark:bg-gallery-800 text-gallery-600 hover:text-accent-gold hover:bg-gallery-200 dark:hover:bg-gallery-700 transition-colors" aria-label="الموقع الإلكتروني">
                  <Globe className="w-5 h-5" />
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Tags */}
      <section className="py-6 bg-white/50 dark:bg-gallery-900/50">
        <div className="container px-4 md:px-8">
          <div className="flex flex-wrap gap-2">
            {artist.tags.map(tag => (
              <span key={tag} className="px-3 py-1 bg-gallery-100 dark:bg-gallery-800 text-gallery-700 dark:text-gallery-300 text-sm rounded-full border border-gallery-200 dark:border-gallery-700">
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 md:py-20">
        <div className="container px-4 md:px-8">
          {/* Tabs */}
          <div className="mb-8" role="tablist" aria-label="أقسام الملف الشخصي">
            <div className="border-b border-gallery-200 dark:border-gallery-800">
              <nav className="flex gap-8 -mb-px" role="tablist">
                {[
                  { id: 'artworks', label: 'الأعمال', count: artist.artworksCount, icon: Cube },
                  { id: 'exhibitions', label: 'المعارض', count: artist.exhibitionsCount, icon: Calendar },
                  { id: 'about', label: 'نبذة', count: null, icon: Eye },
                ].map(tab => (
                  <button
                    key={tab.id}
                    role="tab"
                    aria-selected={activeTab === tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={cn(
                      'pb-4 px-1 text-sm font-medium border-b-2 transition-colors',
                      activeTab === tab.id
                        ? 'border-accent-gold text-accent-goldDark dark:text-accent-gold'
                        : 'border-transparent text-gallery-500 hover:text-gallery-700 dark:hover:text-gallery-300'
                    )}
                  >
                    <span className="flex items-center gap-2">
                      <tab.icon className="w-4 h-4" />
                      {tab.label}
                      {tab.count !== null && (
                        <span className="px-2 py-0.5 bg-gallery-100 dark:bg-gallery-800 text-xs rounded-full">{tab.count}</span>
                      )}
                    </span>
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* Tab Content */}
          <AnimatePresence mode="wait">
            {activeTab === 'artworks' && (
              <motion.div
                key="artworks"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <div className="grid-auto-fill">
                  {artist.artworks.map((artwork: any, i: number) => (
                    <motion.article
                      key={artwork.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="card-interactive group"
                      onClick={() => handleArtworkClick(artwork.id)}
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
                        {artwork.status === 'SOLD' && (
                          <div className="absolute top-3 left-3">
                            <span className="px-3 py-1 bg-red-500 text-white text-xs font-medium rounded-full">مباع</span>
                          </div>
                        )}
                        {artwork.compareAtPrice && (
                          <div className="absolute top-3 right-3">
                            <span className="px-3 py-1 bg-accent-gold text-charcoal text-xs font-medium rounded-full">خصم</span>
                          </div>
                        )}
                      </div>
                      <div className="p-4">
                        <h3 className="font-display text-lg font-semibold text-gallery-900 dark:text-gallery-100 mb-1 group-hover:text-accent-gold transition-colors">
                          {artwork.title}
                        </h3>
                        <p className="text-sm text-gallery-500 dark:text-gallery-400 mb-2">
                          {artwork.medium} • {artwork.width}×{artwork.height} سم
                        </p>
                        <div className="flex items-center justify-between">
                          <span className={cn('price-md', artwork.compareAtPrice ? 'price-original' : '')}>
                            {formatPrice(artwork.price, artwork.currency)}
                          </span>
                          {artwork.compareAtPrice && (
                            <span className="price-sm price-original ml-2">
                              {formatPrice(artwork.compareAtPrice, artwork.currency)}
                            </span>
                          )}
                        </div>
                      </div>
                    </motion.article>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === 'exhibitions' && (
              <motion.div
                key="exhibitions"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <div className="grid gap-6 md:grid-cols-2">
                  {artist.exhibitions.map((exh: any, i: number) => (
                    <motion.article
                      key={exh.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="card-hover group"
                    >
                      <Link href={`/exhibitions/${exh.slug}`} className="block">
                        <div className="relative aspect-video overflow-hidden rounded-xl">
                          <div className="absolute inset-0 bg-gallery-100 dark:bg-gallery-800" />
                          <Image
                            src={exh.coverImage}
                            alt={exh.title}
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-gallery-950/80 via-transparent to-transparent" />
                          <div className="absolute top-3 left-3 flex gap-2">
                            <span className={cn(
                              'px-2 py-1 text-xs font-medium rounded-full',
                              exh.status === 'LIVE' ? 'bg-green-500 text-white' :
                              exh.status === 'UPCOMING' ? 'bg-blue-500 text-white' :
                              'bg-gallery-500 text-white'
                            )}>
                              {exh.status === 'LIVE' ? 'مباشر' : exh.status === 'UPCOMING' ? 'قادم' : 'انتهى'}
                            </span>
                            {exh.isVirtual && (
                              <span className="px-2 py-1 bg-accent-gold/90 text-charcoal text-xs font-medium rounded-full">
                                افتراضي
                              </span>
                            )}
                          </div>
                        </div>
                        <div className="p-4">
                          <h3 className="font-display text-lg font-semibold text-gallery-900 dark:text-gallery-100 mb-2 group-hover:text-accent-gold transition-colors">
                            {exh.title}
                          </h3>
                          <div className="flex flex-wrap items-center gap-3 text-sm text-gallery-500 dark:text-gallery-400 mb-2">
                            <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> {formatDate(exh.startDate)} - {formatDate(exh.endDate || '')}</span>
                            {exh.location && <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {exh.location}</span>}
                            <span className="flex items-center gap-1"><Cube className="w-4 h-4" /> {exh.artworksCount} عمل</span>
                          </div>
                        </div>
                      </Link>
                    </motion.article>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === 'about' && (
              <motion.div
                key="about"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="max-w-3xl"
              >
                <div className="space-y-10">
                  {/* Bio */}
                  <div>
                    <h3 className="heading-4 text-gallery-900 dark:text-gallery-100 mb-4">السيرة الذاتية</h3>
                    <div className="prose prose-invert dark:prose-invert max-w-none text-gallery-700 dark:text-gallery-300 whitespace-pre-line leading-relaxed">
                      {artist.bio}
                    </div>
                  </div>

                  {/* Artist Statement */}
                  {artist.statement && (
                    <div className="bg-accent-gold/5 border border-accent-gold/20 rounded-2xl p-6">
                      <h3 className="heading-4 text-gallery-900 dark:text-gallery-100 mb-4 flex items-center gap-2">
                        <span className="w-2 h-2 bg-accent-gold rounded-full" />
                        تصريح الفنان
                      </h3>
                      <p className="text-gallery-700 dark:text-gallery-300 leading-relaxed italic">{artist.statement}</p>
                    </div>
                  )}

                  {/* CV */}
                  {artist.cv && (
                    <div>
                      <h3 className="heading-4 text-gallery-900 dark:text-gallery-100 mb-4">السيرة المهنية</h3>
                      <div className="prose prose-invert dark:prose-invert max-w-none text-gallery-700 dark:text-gallery-300 whitespace-pre-line">
                        {artist.cv}
                      </div>
                    </div>
                  )}

                  {/* Social Links */}
                  <div className="pt-6 border-t border-gallery-200 dark:border-gallery-800">
                    <h3 className="heading-4 text-gallery-900 dark:text-gallery-100 mb-4">روابط التواصل</h3>
                    <div className="flex flex-wrap gap-3">
                      {artist.social.instagram && (
                        <a href={`https://instagram.com/${artist.social.instagram.replace('@', '')}`} target="_blank" rel="noopener" className="btn-secondary gap-2">
                          <Instagram className="w-4 h-4" />
                          {artist.social.instagram}
                        </a>
                      )}
                      {artist.social.twitter && (
                        <a href={`https://twitter.com/${artist.social.twitter.replace('@', '')}`} target="_blank" rel="noopener" className="btn-secondary gap-2">
                          <Twitter className="w-4 h-4" />
                          {artist.social.twitter}
                        </a>
                      )}
                      {artist.social.website && (
                        <a href={artist.social.website} target="_blank" rel="noopener" className="btn-secondary gap-2">
                          <Globe className="w-4 h-4" />
                          الموقع الإلكتروني
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Artwork Viewer Modal */}
      <AnimatePresence>
        {selectedArtwork && artworkDetail && (
          <ArtworkViewer
            artwork={artworkDetail}
            onClose={() => { setSelectedArtwork(null); setArtworkDetail(null); }}
            onAddToCart={handleAddToCart}
            onToggleFavorite={handleToggleFavorite}
            onShare={handleShare}
            onViewAR={handleViewAR}
          />
        )}
      </AnimatePresence>

      {/* AR Viewer Modal */}
      <AnimatePresence>
        {showAR && arModel && (
          <ARViewer
            modelUrl={arModel.url}
            usdzUrl={arModel.usdz}
            title={arModel.title}
            onClose={() => { setShowAR(false); setArModel(null); }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('ar-SA', { year: 'numeric', month: 'long' });
}