'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GalleryCanvas } from '@/components/gallery/GalleryCanvas';
import { ArtworkViewer } from '@/components/artwork/ArtworkViewer';
import { ARViewer } from '@/components/ar/ARViewer';
import { cn, formatPrice } from '@/lib/utils';
import { Search, Filter, Grid, List, SlidersHorizontal, X, ChevronDown, MapPin, Clock, Heart, Share2, ShoppingBag, Eye, Layers, Cube } from 'lucide-react';

const GALLERY_ROOMS = [
  {
    id: 'entrance',
    name: 'المدخل',
    position: [0, 0, 0] as [number, number, number],
    artworks: [
      {
        id: 'welcome-1',
        title: 'ترحيب بالضوء',
        imageUrl: '/artworks/welcome-light.jpg',
        position: [0, 1.5, -8] as [number, number, number],
        rotation: [0, 0, 0] as [number, number, number],
        dimensions: { width: 1.2, height: 1.6, depth: 0.05 },
        isForSale: true,
        price: 8500,
      },
    ],
  },
  {
    id: 'hall-1',
    name: 'القاعة الرئيسية 1',
    position: [20, 0, 0] as [number, number, number],
    artworks: [
      {
        id: 'art-1',
        title: 'همسات الصحراء',
        imageUrl: '/artworks/desert-whispers.jpg',
        position: [-6, 1.5, -8.5] as [number, number, number],
        rotation: [0, 0, 0],
        dimensions: { width: 1.5, height: 1.2, depth: 0.05 },
        isForSale: true,
        price: 15000,
      },
      {
        id: 'art-2',
        title: 'أفق لا ينتهي',
        imageUrl: '/artworks/infinite-horizon.jpg',
        position: [0, 1.5, -8.5] as [number, number, number],
        rotation: [0, 0, 0],
        dimensions: { width: 1.8, height: 1.0, depth: 0.05 },
        isForSale: true,
        price: 22000,
      },
      {
        id: 'art-3',
        title: 'رقصة الكثبان',
        imageUrl: '/artworks/dune-dance.jpg',
        position: [6, 1.5, -8.5] as [number, number, number],
        rotation: [0, 0, 0],
        dimensions: { width: 1.2, height: 1.6, depth: 0.05 },
        isForSale: false,
        price: 0,
      },
    ],
  },
  {
    id: 'hall-2',
    name: 'القاعة الرئيسية 2',
    position: [40, 0, 0] as [number, number, number],
    artworks: [
      {
        id: 'art-4',
        title: 'ضوء الفجر',
        imageUrl: '/artworks/dawn-light.jpg',
        position: [-6, 1.5, -8.5] as [number, number, number],
        rotation: [0, 0, 0],
        dimensions: { width: 1.0, height: 1.4, depth: 0.05 },
        isForSale: true,
        price: 12000,
      },
      {
        id: 'art-5',
        title: 'ظلال المساء',
        imageUrl: '/artworks/evening-shadows.jpg',
        position: [0, 1.5, -8.5] as [number, number, number],
        rotation: [0, 0, 0],
        dimensions: { width: 1.4, height: 1.1, depth: 0.05 },
        isForSale: true,
        price: 18000,
      },
    ],
  },
  {
    id: 'sculpture',
    name: 'قاعة النحت',
    position: [20, 0, -20] as [number, number, number],
    artworks: [
      {
        id: 'sculpt-1',
        title: 'الروح الصامتة',
        imageUrl: '/artworks/silent-soul.jpg',
        position: [0, 1.0, -8.5] as [number, number, number],
        rotation: [0, 0, 0],
        dimensions: { width: 0.8, height: 2.0, depth: 0.6 },
        isForSale: true,
        price: 45000,
      },
      {
        id: 'sculpt-2',
        title: 'تدفق الزمن',
        imageUrl: '/artworks/time-flow.jpg',
        position: [5, 1.0, -8.5] as [number, number, number],
        rotation: [0, Math.PI / 4, 0],
        dimensions: { width: 1.0, height: 1.8, depth: 0.8 },
        isForSale: true,
        price: 38000,
      },
    ],
  },
  {
    id: 'digital',
    name: 'قاعة الفن الرقمي',
    position: [20, 0, 20] as [number, number, number],
    artworks: [
      {
        id: 'digital-1',
        title: 'أحلام اليقظة',
        imageUrl: '/artworks/daydreams.jpg',
        position: [0, 1.5, -8.5] as [number, number, number],
        rotation: [0, 0, 0],
        dimensions: { width: 1.6, height: 0.9, depth: 0.05 },
        isForSale: true,
        price: 9500,
      },
      {
        id: 'digital-2',
        title: 'كود الجمال',
        imageUrl: '/artworks/beauty-code.jpg',
        position: [-5, 1.5, -8.5] as [number, number, number],
        rotation: [0, 0, 0],
        dimensions: { width: 1.2, height: 1.2, depth: 0.05 },
        isForSale: true,
        price: 11000,
      },
    ],
  },
];

const ARTWORK_DETAILS: Record<string, any> = {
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
    artist: {
      id: 'artist-1',
      displayName: 'أحمد السعدي',
      slug: 'ahmed-alsadi',
      avatarUrl: '/artists/ahmed.jpg',
      location: 'الرياض، السعودية',
    },
    images: [
      { id: '1', url: '/artworks/desert-whispers.jpg', alt: 'همسات الصحراء', width: 2400, height: 2000, isPrimary: true, isZoomable: true, zoomLevel: 5 },
      { id: '2', url: '/artworks/desert-whispers-detail-1.jpg', alt: 'تفصيل ضربات الفرشاة', width: 2400, height: 2000, isPrimary: false, isZoomable: true, zoomLevel: 5 },
      { id: '3', url: '/artworks/desert-whispers-detail-2.jpg', alt: 'تفصيل نسيج القماش', width: 2400, height: 2000, isPrimary: false, isZoomable: true, zoomLevel: 5 },
    ],
    arModel: {
      modelUrl: '/models/desert-whispers.glb',
      usdzUrl: '/models/desert-whispers.usdz',
      scale: 1.0,
    },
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
    artist: {
      id: 'artist-1',
      displayName: 'أحمد السعدي',
      slug: 'ahmed-alsadi',
      avatarUrl: '/artists/ahmed.jpg',
      location: 'الرياض، السعودية',
    },
    images: [
      { id: '1', url: '/artworks/infinite-horizon.jpg', alt: 'أفق لا ينتهي', width: 3000, height: 1600, isPrimary: true, isZoomable: true, zoomLevel: 5 },
    ],
    viewCount: 1923,
    favoriteCount: 89,
    isFavorited: false,
    createdAt: '2024-02-10T10:00:00Z',
    publishedAt: '2024-02-15T10:00:00Z',
  },
  'sculpt-1': {
    id: 'sculpt-1',
    title: 'الروح الصامتة',
    slug: 'silent-soul',
    description: 'نحت برونزي يعبر عن التأمل الداخلي والهدوء العميق. الشكل الانسيابي يدعو المشاهد للدوران حوله واكتشاف زوايا جديدة.',
    story: 'استغرق هذا النحت 18 شهراً من العمل المتواصل. بدأت بنماذج طينية صغيرة ثم انتقلت للبرونز باستخدام طريقة الشمع المفقود التقليدية.',
    type: 'SCULPTURE',
    medium: 'برونز بباتينا داكنة',
    style: 'معاصرة',
    subject: 'تجريدية',
    tags: ['نحت', 'برونز', 'تأمل', 'روح', 'باتينا'],
    year: 2023,
    width: 60,
    height: 180,
    depth: 50,
    weight: 120,
    framed: false,
    edition: true,
    editionNumber: 1,
    editionTotal: 5,
    certificateOfAuth: true,
    signature: true,
    signatureLocation: 'قاعدة النحت',
    provenance: 'معرض الرياض للفن المعاصر 2023',
    condition: 'ممتازة',
    status: 'LISTED',
    price: 45000,
    currency: 'SAR',
    inventoryCount: 2,
    artist: {
      id: 'artist-3',
      displayName: 'محمد العمري',
      slug: 'mohammed-alamri',
      avatarUrl: '/artists/mohammed.jpg',
      location: 'جدة، السعودية',
    },
    images: [
      { id: '1', url: '/artworks/silent-soul.jpg', alt: 'الروح الصامتة - الجهة الأمامية', width: 2000, height: 3000, isPrimary: true, isZoomable: true, zoomLevel: 5 },
      { id: '2', url: '/artworks/silent-soul-side.jpg', alt: 'الروح الصامتة - الجهة الجانبية', width: 2000, height: 3000, isPrimary: false, isZoomable: true, zoomLevel: 5 },
      { id: '3', url: '/artworks/silent-soul-back.jpg', alt: 'الروح الصامتة - الجهة الخلفية', width: 2000, height: 3000, isPrimary: false, isZoomable: true, zoomLevel: 5 },
    ],
    arModel: {
      modelUrl: '/models/silent-soul.glb',
      usdzUrl: '/models/silent-soul.usdz',
      scale: 1.0,
    },
    viewCount: 3421,
    favoriteCount: 234,
    isFavorited: false,
    createdAt: '2023-11-01T10:00:00Z',
    publishedAt: '2023-11-15T10:00:00Z',
  },
  'digital-1': {
    id: 'digital-1',
    title: 'أحلام اليقظة',
    slug: 'daydreams',
    description: 'عمل فني رقمي تم توليده جزئياً بالذكاء الاصطناعي ثم تعديله يدوياً. يستكشف الحدود بين الوعي واللاوعي.',
    story: 'جزء من مشروع "أحلام رقمية" حيث أقوم بتدريب نماذج على أعمالي السابقة ثم أحرر النتائج لأخلق عوالم جديدة.',
    type: 'DIGITAL',
    medium: 'فن رقمي - طباعة جيكليه أرشيفية على ورق متحفي',
    style: 'سريالية رقمية',
    subject: 'خيالية',
    tags: ['فن رقمي', 'ذكاء اصطناعي', 'سريالية', 'أحلام', 'طباعة'],
    year: 2024,
    width: 80,
    height: 120,
    depth: 1,
    weight: 2,
    framed: true,
    frameDetails: 'إطار أبيض بسيط مع زجاج مضاد للانعكاس',
    edition: true,
    editionNumber: 7,
    editionTotal: 25,
    certificateOfAuth: true,
    signature: true,
    signatureLocation: 'شهادة مرفقة',
    status: 'LISTED',
    price: 9500,
    compareAtPrice: 12000,
    currency: 'SAR',
    inventoryCount: 5,
    artist: {
      id: 'artist-4',
      displayName: 'نورة القحطاني',
      slug: 'noura-alqahtani',
      avatarUrl: '/artists/noura.jpg',
      location: 'الدمام، السعودية',
    },
    images: [
      { id: '1', url: '/artworks/daydreams.jpg', alt: 'أحلام اليقظة', width: 1600, height: 2400, isPrimary: true, isZoomable: true, zoomLevel: 5 },
    ],
    viewCount: 1567,
    favoriteCount: 112,
    isFavorited: false,
    createdAt: '2024-04-01T10:00:00Z',
    publishedAt: '2024-04-05T10:00:00Z',
  },
};

export default function GalleryPage() {
  const [currentRoomId, setCurrentRoomId] = useState('entrance');
  const [selectedArtwork, setSelectedArtwork] = useState<string | null>(null);
  const [artworkDetail, setArtworkDetail] = useState<any>(null);
  const [showAR, setShowAR] = useState(false);
  const [arModel, setArModel] = useState<{url: string; usdz?: string; title: string} | null>(null);
  const [viewMode, setViewMode] = useState<'immersive' | 'grid'>('immersive');
  const [filters, setFilters] = useState({
    type: 'all',
    priceRange: [0, 100000],
    artist: 'all',
    style: 'all',
    forSaleOnly: true,
  });
  const [showFilters, setShowFilters] = useState(false);

  const handleArtworkSelect = useCallback((artwork: any) => {
    const detail = ARTWORK_DETAILS[artwork.id];
    if (detail) {
      setArtworkDetail(detail);
      setSelectedArtwork(artwork.id);
    }
  }, []);

  const handleRoomChange = useCallback((roomId: string) => {
    setCurrentRoomId(roomId);
    setSelectedArtwork(null);
    setArtworkDetail(null);
  }, []);

  const handleAddToCart = useCallback((artworkId: string) => {
    console.log('Add to cart:', artworkId);
  }, []);

  const handleToggleFavorite = useCallback((artworkId: string) => {
    if (artworkDetail && artworkDetail.id === artworkId) {
      setArtworkDetail(prev => ({ ...prev, isFavorited: !prev.isFavorited, favoriteCount: prev.isFavorited ? prev.favoriteCount - 1 : prev.favoriteCount + 1 }));
    }
  }, [artworkDetail]);

  const handleShare = useCallback((artworkId: string) => {
    if (navigator.share && artworkDetail) {
      navigator.share({
        title: artworkDetail.title,
        text: `اكتشف "${artworkDetail.title}" لـ ${artworkDetail.artist.displayName} في معرض الفن الغامر`,
        url: window.location.href,
      });
    }
  }, [artworkDetail]);

  const handleViewAR = useCallback((modelUrl: string, usdzUrl?: string) => {
    if (artworkDetail) {
      setArModel({ url: modelUrl, usdz: usdzUrl, title: artworkDetail.title });
      setShowAR(true);
    }
  }, [artworkDetail]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedArtwork || showAR) return;
      const roomIds = GALLERY_ROOMS.map(r => r.id);
      const currentIndex = roomIds.indexOf(currentRoomId);
      if (e.key === 'ArrowRight' && currentIndex < roomIds.length - 1) {
        handleRoomChange(roomIds[currentIndex + 1]);
      }
      if (e.key === 'ArrowLeft' && currentIndex > 0) {
        handleRoomChange(roomIds[currentIndex - 1]);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentRoomId, selectedArtwork, showAR, handleRoomChange]);

  return (
    <div className="min-h-screen bg-gallery-50 dark:bg-gallery-950">
      {/* Gallery Header */}
      <header className="sticky top-16 md:top-20 z-30 bg-white/95 dark:bg-gallery-950/95 backdrop-blur-xl border-b border-gallery-200 dark:border-gallery-800">
        <div className="container px-4 md:px-8 py-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="heading-3 text-gallery-900 dark:text-gallery-100">المعرض الغامر</h1>
              <p className="text-sm text-gallery-500 dark:text-gallery-400 mt-1">
                تجول في القاعات، اكتشف الأعمال، واختبر الفن بواقع معزز
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {/* View Mode Toggle */}
              <div className="tabs" role="tablist" aria-label="وضع العرض">
                <button
                  role="tab"
                  aria-selected={viewMode === 'immersive'}
                  onClick={() => setViewMode('immersive')}
                  className={cn(
                    'tab',
                    viewMode === 'immersive' ? 'tab-active' : 'tab-inactive'
                  )}
                >
                  <Cube className="w-4 h-4 mr-1" />
                  غامرة
                </button>
                <button
                  role="tab"
                  aria-selected={viewMode === 'grid'}
                  onClick={() => setViewMode('grid')}
                  className={cn(
                    'tab',
                    viewMode === 'grid' ? 'tab-active' : 'tab-inactive'
                  )}
                >
                  <Grid className="w-4 h-4 mr-1" />
                  شبكة
                </button>
              </div>

              {/* Filters */}
              <button
                onClick={() => setShowFilters(true)}
                className={cn(
                  'btn-secondary btn-sm gap-2',
                  showFilters && 'ring-2 ring-accent-gold'
                )}
              >
                <SlidersHorizontal className="w-4 h-4" />
                فلاتر
                {(filters.type !== 'all' || filters.priceRange[0] > 0 || filters.priceRange[1] < 100000) && (
                  <span className="badge badge-primary">نشط</span>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Room Navigator */}
        <div className="border-t border-gallery-200 dark:border-gallery-800">
          <div className="container px-4 md:px-8">
            <div className="flex items-center gap-2 overflow-x-auto pb-4 -mx-4 px-4" role="navigation" aria-label="تنقل القاعات">
              {GALLERY_ROOMS.map(room => (
                <button
                  key={room.id}
                  onClick={() => handleRoomChange(room.id)}
                  className={cn(
                    'whitespace-nowrap px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 flex items-center gap-2',
                    currentRoomId === room.id
                      ? 'bg-accent-gold text-charcoal shadow-gold-glow'
                      : 'bg-gallery-100 dark:bg-gallery-800 text-gallery-700 dark:text-gallery-300 hover:bg-gallery-200 dark:hover:bg-gallery-700'
                  )}
                  aria-current={currentRoomId === room.id ? 'true' : 'false'}
                >
                  <MapPin className="w-4 h-4 flex-shrink-0" />
                  {room.name}
                  <span className="text-xs opacity-70">({room.artworks.length})</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* Main Gallery */}
      <main className="relative">
        {viewMode === 'immersive' ? (
          <div className="h-[calc(100vh-200px)] md:h-[calc(100vh-220px)]">
            <GalleryCanvas
              rooms={GALLERY_ROOMS}
              currentRoomId={currentRoomId}
              onRoomChange={handleRoomChange}
              onArtworkSelect={handleArtworkSelect}
            />
          </div>
        ) : (
          {/* Grid View Fallback */}
          <div className="container px-4 md:px-8 py-12">
            <div className="grid-auto-fill">
              {GALLERY_ROOMS.flatMap(room =>
                room.artworks.map(artwork => (
                  <article key={artwork.id} className="card-interactive group" onClick={() => handleArtworkSelect(artwork)}>
                    <div className="relative aspect-[3/4] overflow-hidden">
                      <div className="absolute inset-0 bg-gallery-100 dark:bg-gallery-800" />
                      <div className="absolute inset-0 bg-gradient-to-t from-gallery-950/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <div className="w-full h-full flex items-center justify-center text-gallery-400">
                        <Cube className="w-12 h-12" />
                      </div>
                    </div>
                    <div className="p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="badge badge-info text-xs">{room.name}</span>
                      </div>
                      <h3 className="font-medium text-gallery-900 dark:text-gallery-100 mb-1 group-hover:text-accent-gold transition-colors">
                        {artwork.title}
                      </h3>
                      {artwork.isForSale && artwork.price && (
                        <p className="price-sm text-accent-goldDark dark:text-accent-gold">
                          {new Intl.NumberFormat('ar-SA', { style: 'currency', currency: 'SAR', maximumFractionDigits: 0 }).format(artwork.price)}
                        </p>
                      )}
                    </div>
                  </article>
                ))
              )}
            </div>
          </div>
        )}

        {/* Current Room Info Overlay */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 pointer-events-none">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="pointer-events-auto glass-strong px-6 py-3 rounded-2xl shadow-gallery-lg flex items-center gap-4"
          >
            <div className="flex items-center gap-2 text-gallery-700 dark:text-gallery-300">
              <Cube className="w-5 h-5 text-accent-gold" />
              <span className="font-medium">{GALLERY_ROOMS.find(r => r.id === currentRoomId)?.name}</span>
            </div>
            <div className="hidden sm:flex items-center gap-4 text-sm text-gallery-500">
              <span className="flex items-center gap-1"><Eye className="w-4 h-4" /> استكشف</span>
              <span className="flex items-center gap-1"><Heart className="w-4 h-4" /> أضف للمفضلة</span>
              <span className="flex items-center gap-1"><ShoppingBag className="w-4 h-4" /> اشترِ</span>
              <span className="flex items-center gap-1"><Layers className="w-4 h-4" /> عرض AR</span>
            </div>
          </motion.div>
        </div>
      </main>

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

      {/* Filters Sheet */}
      <AnimatePresence>
        {showFilters && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 lg:hidden"
            onClick={() => setShowFilters(false)}
          >
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="fixed bottom-0 left-0 right-0 max-h-[85vh] bg-white dark:bg-gallery-900 rounded-t-2xl shadow-gallery-xl flex flex-col"
              onClick={e => e.stopPropagation()}
            >
              <div className="flex items-center justify-between p-4 border-b border-gallery-200 dark:border-gallery-800">
                <h2 className="heading-4 text-gallery-900 dark:text-gallery-100">الفلاتر</h2>
                <button
                  onClick={() => setShowFilters(false)}
                  className="p-2 rounded-xl text-gallery-500 hover:bg-gallery-100 dark:hover:bg-gallery-800"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-4 space-y-6">
                {/* For Sale Only */}
                <div>
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={filters.forSaleOnly}
                      onChange={e => setFilters(prev => ({ ...prev, forSaleOnly: e.target.checked }))}
                      className="checkbox"
                    />
                    <span className="text-gallery-900 dark:text-gallery-100">متاح للبيع فقط</span>
                  </label>
                </div>

                {/* Type Filter */}
                <div>
                  <h3 className="font-medium text-gallery-900 dark:text-gallery-100 mb-3">النوع</h3>
                  <div className="flex flex-wrap gap-2">
                    ['الكل', 'لوحات', 'نحت', 'تصوير', 'فن رقمي', 'طباعة', 'رسم'].map((type, i) => (
                      <button
                        key={type}
                        onClick={() => setFilters(prev => ({ ...prev, type: i === 0 ? 'all' : type }))}
                        className={cn(
                          'px-3 py-1.5 rounded-full text-sm transition-colors',
                          filters.type === (i === 0 ? 'all' : type)
                            ? 'bg-accent-gold text-charcoal'
                            : 'bg-gallery-100 dark:bg-gallery-800 text-gallery-700 dark:text-gallery-300'
                        )}
                      >
                        {type}
                      </button>
                    ))
                  </div>
                </div>

                {/* Price Range */}
                <div>
                  <h3 className="font-medium text-gallery-900 dark:text-gallery-100 mb-3">نطاق السعر</h3>
                  <div className="flex items-center gap-4">
                    <input
                      type="number"
                      value={filters.priceRange[0]}
                      onChange={e => setFilters(prev => ({ ...prev, priceRange: [parseInt(e.target.value) || 0, prev.priceRange[1]] }))}
                      className="input w-24"
                      placeholder="من"
                    />
                    <span className="text-gallery-500">-</span>
                    <input
                      type="number"
                      value={filters.priceRange[1]}
                      onChange={e => setFilters(prev => ({ ...prev, priceRange: [prev.priceRange[0], parseInt(e.target.value) || 100000] }))}
                      className="input w-24"
                      placeholder="إلى"
                    />
                    <span className="text-gallery-500 text-sm">ر.س</span>
                  </div>
                </div>

                {/* Clear Filters */}
                <button
                  onClick={() => setFilters({ type: 'all', priceRange: [0, 100000], artist: 'all', style: 'all', forSaleOnly: true })}
                  className="btn-outline w-full justify-center"
                >
                  مسح جميع الفلاتر
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}