'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { formatPrice, formatRelativeTime } from '@/lib/utils';
import { X, Maximize2, Minimize2, Heart, Share2, Download, Eye, Tag, Info, Grid, Layers, Zap } from 'lucide-react';

interface ArtworkViewerProps {
  artwork: {
    id: string;
    title: string;
    slug: string;
    description?: string;
    story?: string;
    type: string;
    medium: string;
    style?: string;
    subject?: string;
    tags: string[];
    year?: number;
    width: number;
    height: number;
    depth?: number;
    diameter?: number;
    weight?: number;
    framed: boolean;
    frameDetails?: string;
    edition: boolean;
    editionNumber?: number;
    editionTotal?: number;
    certificateOfAuth: boolean;
    signature: boolean;
    signatureLocation?: string;
    provenance?: string;
    condition?: string;
    status: string;
    price: number;
    compareAtPrice?: number;
    currency: string;
    inventoryCount: number;
    artist: {
      id: string;
      displayName: string;
      slug: string;
      avatarUrl?: string;
      location?: string;
    };
    images: Array<{
      id: string;
      url: string;
      alt?: string;
      width: number;
      height: number;
      isPrimary: boolean;
      isZoomable: boolean;
      zoomLevel: number;
    }>;
    videos?: Array<{
      id: string;
      url: string;
      thumbnailUrl?: string;
      title?: string;
      duration?: number;
    }>;
    arModel?: {
      modelUrl: string;
      usdzUrl?: string;
      scale: number;
    };
    viewCount: number;
    favoriteCount: number;
    isFavorited: boolean;
    createdAt: string;
    publishedAt?: string;
  };
  onClose: () => void;
  onAddToCart: (artworkId: string) => void;
  onToggleFavorite: (artworkId: string) => void;
  onShare: (artworkId: string) => void;
  onViewAR: (modelUrl: string, usdzUrl?: string) => void;
  className?: string;
}

export function ArtworkViewer({
  artwork,
  onClose,
  onAddToCart,
  onToggleFavorite,
  onShare,
  onViewAR,
  className,
}: ArtworkViewerProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showDetails, setShowDetails] = useState(true);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [panPosition, setPanPosition] = useState({ x: 0, y: 0 });
  const [isPanning, setIsPanning] = useState(false);
  const [panStart, setPanStart] = useState({ x: 0, y: 0 });
  const imageRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const currentImage = artwork.images[currentImageIndex];
  const primaryImage = artwork.images.find(img => img.isPrimary) || artwork.images[0];

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (isFullscreen) setIsFullscreen(false);
        else onClose();
      }
      if (e.key === 'ArrowLeft') setCurrentImageIndex(prev => (prev - 1 + artwork.images.length) % artwork.images.length);
      if (e.key === 'ArrowRight') setCurrentImageIndex(prev => (prev + 1) % artwork.images.length);
      if (e.key === 'f') onToggleFavorite(artwork.id);
      if (e.key === ' ') { e.preventDefault(); setIsFullscreen(true); }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [artwork.images.length, isFullscreen, onClose, onToggleFavorite, artwork.id]);

  // Handle wheel zoom
  const handleWheel = useCallback((e: React.WheelEvent) => {
    e.preventDefault();
    setZoomLevel(prev => Math.min(Math.max(prev - e.deltaY * 0.001, 1), 5));
  }, []);

  // Handle pan
  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    if (zoomLevel <= 1) return;
    setIsPanning(true);
    setPanStart({ x: e.clientX - panPosition.x, y: e.clientY - panPosition.y });
    e.preventDefault();
  }, [zoomLevel, panPosition]);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!isPanning) return;
    setPanPosition({
      x: e.clientX - panStart.x,
      y: e.clientY - panStart.y,
    });
  }, [isPanning, panStart]);

  const handleMouseUp = useCallback(() => {
    setIsPanning(false);
  }, []);

  // Touch support for mobile
  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    if (zoomLevel <= 1) return;
    if (e.touches.length === 1) {
      setIsPanning(true);
      setPanStart({ x: e.touches[0].clientX - panPosition.x, y: e.touches[0].clientY - panPosition.y });
    }
  }, [zoomLevel, panPosition]);

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    if (!isPanning || e.touches.length !== 1) return;
    setPanPosition({
      x: e.touches[0].clientX - panStart.x,
      y: e.touches[0].clientY - panStart.y,
    });
    e.preventDefault();
  }, [isPanning, panStart]);

  const handleTouchEnd = useCallback(() => {
    setIsPanning(false);
  }, []);

  const resetZoom = () => {
    setZoomLevel(1);
    setPanPosition({ x: 0, y: 0 });
  };

  const formatDimension = (w: number, h: number, d?: number, dia?: number) => {
    if (dia) return `القطر: ${dia} سم`;
    if (d) return `${w} × ${h} × ${d} سم`;
    return `${w} × ${h} سم`;
  };

  return (
    <AnimatePresence mode="wait">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        className={cn('fixed inset-0 z-50 flex items-center justify-center bg-gallery-950/95 backdrop-blur-sm', className)}
        onClick={onClose}
        role="dialog"
        aria-modal="true"
        aria-label={artwork.title}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full h-full max-w-7xl max-h-[90vh] mx-4 my-8 bg-gallery-50 dark:bg-gallery-900 rounded-2xl shadow-gallery-xl overflow-hidden flex flex-col"
          onClick={e => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-gallery-200 dark:border-gallery-800">
            <div className="flex items-center gap-3">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={onClose}
                className="p-2 rounded-xl bg-gallery-100 dark:bg-gallery-800 text-gallery-600 dark:text-gallery-400 hover:bg-gallery-200 dark:hover:bg-gallery-700 transition-colors"
                aria-label="إغلاق"
              >
                <X className="w-5 h-5" />
              </motion.button>
              <div>
                <p className="text-gallery-500 dark:text-gallery-400 text-sm font-medium">{artwork.artist.displayName}</p>
                <p className="text-gallery-900 dark:text-gallery-100 font-display text-lg truncate max-w-xs">{artwork.title}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setShowDetails(!showDetails)}
                className="p-2 rounded-xl bg-gallery-100 dark:bg-gallery-800 text-gallery-600 dark:text-gallery-400 hover:bg-gallery-200 dark:hover:bg-gallery-700 transition-colors"
                aria-label={showDetails ? 'إخفاء التفاصيل' : 'إظهار التفاصيل'}
              >
                {showDetails ? <Info className="w-5 h-5" /> : <Grid className="w-5 h-5" />}
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsFullscreen(!isFullscreen)}
                className="p-2 rounded-xl bg-gallery-100 dark:bg-gallery-800 text-gallery-600 dark:text-gallery-400 hover:bg-gallery-200 dark:hover:bg-gallery-700 transition-colors"
                aria-label={isFullscreen ? 'تصغير' : 'تكبير'}
              >
                {isFullscreen ? <Minimize2 className="w-5 h-5" /> : <Maximize2 className="w-5 h-5" />}
              </motion.button>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 flex overflow-hidden">
            {/* Image Viewer */}
            <div className="relative flex-1 flex items-center justify-center overflow-hidden bg-gallery-100 dark:bg-gallery-800 p-4">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentImageIndex}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                  className="relative w-full h-full"
                >
                  <div
                    ref={imageRef}
                    className="w-full h-full flex items-center justify-center overflow-hidden cursor-zoom-in"
                    onWheel={handleWheel}
                    onMouseDown={handleMouseDown}
                    onMouseMove={handleMouseMove}
                    onMouseUp={handleMouseUp}
                    onMouseLeave={handleMouseUp}
                    onTouchStart={handleTouchStart}
                    onTouchMove={handleTouchMove}
                    onTouchEnd={handleTouchEnd}
                    style={{
                      transform: `translate(${panPosition.x}px, ${panPosition.y}px) scale(${zoomLevel})`,
                      transformOrigin: 'center center',
                    }}
                  >
                    <Image
                      src={currentImage.url}
                      alt={currentImage.alt || artwork.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 60vw"
                      className="object-contain max-w-full max-h-full"
                      priority={currentImageIndex === 0}
                      placeholder="blur"
                      blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=="
                    />
                  </div>

                  {/* Zoom controls */}
                  {zoomLevel > 1 && (
                    <div className="absolute bottom-4 right-4 flex flex-col gap-2">
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => setZoomLevel(prev => Math.min(prev + 0.5, 5))}
                        className="p-2 rounded-xl bg-white/90 dark:bg-gallery-900/90 backdrop-blur-sm shadow-gallery text-gallery-700 dark:text-gallery-300"
                        aria-label="تكبير"
                      >
                        <Zap className="w-5 h-5" />
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={resetZoom}
                        className="p-2 rounded-xl bg-white/90 dark:bg-gallery-900/90 backdrop-blur-sm shadow-gallery text-gallery-700 dark:text-gallery-300"
                        aria-label="إعادة تعيين التكبير"
                      >
                        <Layers className="w-5 h-5" />
                      </motion.button>
                    </div>
                  )}

                  {/* Image counter */}
                  {artwork.images.length > 1 && (
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1">
                      {artwork.images.map((_, i) => (
                        <motion.button
                          key={i}
                          whileHover={{ scale: 1.3 }}
                          whileTap={{ scale: 0.8 }}
                          onClick={() => { setCurrentImageIndex(i); resetZoom(); }}
                          className={cn(
                            'w-2 h-2 rounded-full transition-all',
                            i === currentImageIndex
                              ? 'bg-accent-gold w-6'
                              : 'bg-white/60 dark:bg-gallery-700/60 hover:bg-white dark:hover:bg-gallery-600'
                          )}
                          aria-label={`صورة ${i + 1}`}
                          aria-current={i === currentImageIndex ? 'true' : 'false'}
                        />
                      ))}
                    </div>
                  )}

                  {/* Navigation arrows */}
                  {artwork.images.length > 1 && (
                    <>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => { setCurrentImageIndex(prev => (prev - 1 + artwork.images.length) % artwork.images.length); resetZoom(); }}
                        className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/90 dark:bg-gallery-900/90 backdrop-blur-sm shadow-gallery text-gallery-700 dark:text-gallery-300 hover:shadow-gallery-lg transition-shadow"
                        aria-label="الصورة السابقة"
                      >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => { setCurrentImageIndex(prev => (prev + 1) % artwork.images.length); resetZoom(); }}
                        className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/90 dark:bg-gallery-900/90 backdrop-blur-sm shadow-gallery text-gallery-700 dark:text-gallery-300 hover:shadow-gallery-lg transition-shadow"
                        aria-label="الصورة التالية"
                      >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                      </motion.button>
                    </>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Details Panel */}
            <AnimatePresence mode="wait">
              {showDetails && (
                <motion.div
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 50 }}
                  transition={{ duration: 0.3 }}
                  className="w-full md:w-96 lg:w-[380px] border-l border-gallery-200 dark:border-gallery-800 bg-gallery-50 dark:bg-gallery-900 overflow-y-auto p-6 flex flex-col"
                >
                  {/* Price & Actions */}
                  <div className="mb-6 pb-6 border-b border-gallery-200 dark:border-gallery-800">
                    <div className="flex items-baseline gap-3 mb-3">
                      <span className="text-3xl font-display font-bold text-gallery-900 dark:text-gallery-100">
                        {formatPrice(artwork.price, artwork.currency)}
                      </span>
                      {artwork.compareAtPrice && artwork.compareAtPrice > artwork.price && (
                        <span className="text-xl text-gallery-500 line-through">
                          {formatPrice(artwork.compareAtPrice, artwork.currency)}
                        </span>
                      )}
                      {artwork.edition && artwork.editionNumber && artwork.editionTotal && (
                        <span className="ml-auto px-2 py-1 bg-accent-gold/10 text-accent-goldDark text-xs font-medium rounded-full">
                          النسخة {artwork.editionNumber} من {artwork.editionTotal}
                        </span>
                      )}
                    </div>

                    <div className="flex flex-wrap gap-2 mb-4">
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => onAddToCart(artwork.id)}
                        disabled={artwork.inventoryCount === 0 || artwork.status !== 'LISTED'}
                        className="flex-1 min-w-[120px] py-3 px-4 bg-accent-gold text-charcoal font-medium rounded-xl hover:bg-accent-goldDark transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2h12a2 2 0 002-2v-4" /></svg>
                        {artwork.inventoryCount === 0 ? 'نفد المخزون' : artwork.status !== 'LISTED' ? 'غير متاح' : 'أضف للسلة'}
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => onToggleFavorite(artwork.id)}
                        className={cn(
                          'p-3 rounded-xl transition-colors flex items-center justify-center',
                          artwork.isFavorited
                            ? 'bg-red-50 dark:bg-red-900/20 text-red-500'
                            : 'bg-gallery-100 dark:bg-gallery-800 text-gallery-600 dark:text-gallery-400 hover:bg-gallery-200 dark:hover:bg-gallery-700'
                        )}
                        aria-label={artwork.isFavorited ? 'إزالة من المفضلة' : 'إضافة للمفضلة'}
                        aria-pressed={artwork.isFavorited}
                      >
                        <Heart className={cn('w-5 h-5', artwork.isFavorited ? 'fill-current' : '')} />
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => onShare(artwork.id)}
                        className="p-3 rounded-xl bg-gallery-100 dark:bg-gallery-800 text-gallery-600 dark:text-gallery-400 hover:bg-gallery-200 dark:hover:bg-gallery-700 transition-colors"
                        aria-label="مشاركة"
                      >
                        <Share2 className="w-5 h-5" />
                      </motion.button>
                    </div>

                    {/* AR Button */}
                    {artwork.arModel && (
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => onViewAR(artwork.arModel!.modelUrl, artwork.arModel!.usdzUrl)}
                        className="w-full py-3 px-4 bg-charcoal text-gallery-100 font-medium rounded-xl hover:bg-gallery-900 transition-colors flex items-center justify-center gap-2"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                        عرض في مساحتك (AR)
                      </motion.button>
                    )}
                  </div>

                  {/* Artwork Info */}
                  <div className="space-y-5 flex-1">
                    <section>
                      <h3 className="font-display text-lg text-gallery-900 dark:text-gallery-100 mb-3">معلومات العمل</h3>
                      <dl className="space-y-3 text-sm">
                        <div className="grid grid-cols-2 gap-2">
                          <dt className="text-gallery-500 dark:text-gallery-400">النوع</dt>
                          <dd className="text-gallery-900 dark:text-gallery-100 font-medium">{artwork.type}</dd>
                          <dt className="text-gallery-500 dark:text-gallery-400">الوسيط</dt>
                          <dd className="text-gallery-900 dark:text-gallery-100 font-medium">{artwork.medium}</dd>
                          <dt className="text-gallery-500 dark:text-gallery-400">الأسلوب</dt>
                          <dd className="text-gallery-900 dark:text-gallery-100 font-medium">{artwork.style || '—'}</dd>
                          <dt className="text-gallery-500 dark:text-gallery-400">الموضوع</dt>
                          <dd className="text-gallery-900 dark:text-gallery-100 font-medium">{artwork.subject || '—'}</dd>
                          <dt className="text-gallery-500 dark:text-gallery-400">الأبعاد</dt>
                          <dd className="text-gallery-900 dark:text-gallery-100 font-medium">{formatDimension(artwork.width, artwork.height, artwork.depth, artwork.diameter)}</dd>
                          <dt className="text-gallery-500 dark:text-gallery-400">الوزن</dt>
                          <dd className="text-gallery-900 dark:text-gallery-100 font-medium">{artwork.weight ? `${artwork.weight} كجم` : '—'}</dd>
                          <dt className="text-gallery-500 dark:text-gallery-400">السنة</dt>
                          <dd className="text-gallery-900 dark:text-gallery-100 font-medium">{artwork.year ? artwork.year.toString() : '—'}</dd>
                          <dt className="text-gallery-500 dark:text-gallery-400">مؤطر</dt>
                          <dd className="text-gallery-900 dark:text-gallery-100 font-medium">{artwork.framed ? 'نعم' : 'لا'}</dd>
                        </div>
                      </dl>
                    </section>

                    {artwork.edition && (
                      <section className="pt-4 border-t border-gallery-200 dark:border-gallery-800">
                        <h3 className="font-display text-lg text-gallery-900 dark:text-gallery-100 mb-3">معلومات الطبعة</h3>
                        <dl className="grid grid-cols-2 gap-2 text-sm">
                          <dt className="text-gallery-500 dark:text-gallery-400">نسخة محدودة</dt>
                          <dd className="text-gallery-900 dark:text-gallery-100 font-medium">نعم</dd>
                          <dt className="text-gallery-500 dark:text-gallery-400">رقم النسخة</dt>
                          <dd className="text-gallery-900 dark:text-gallery-100 font-medium">{artwork.editionNumber} / {artwork.editionTotal}</dd>
                          <dt className="text-gallery-500 dark:text-gallery-400">شهادة أصالة</dt>
                          <dd className="text-gallery-900 dark:text-gallery-100 font-medium">{artwork.certificateOfAuth ? 'مضمنة' : 'غير متوفرة'}</dd>
                          <dt className="text-gallery-500 dark:text-gallery-400">موقع من الفنان</dt>
                          <dd className="text-gallery-900 dark:text-gallery-100 font-medium">{artwork.signature ? `نعم (${artwork.signatureLocation || 'غير محدد'})` : 'لا'}</dd>
                        </dl>
                      </section>
                    )}

                    {artwork.description && (
                      <section className="pt-4 border-t border-gallery-200 dark:border-gallery-800">
                        <h3 className="font-display text-lg text-gallery-900 dark:text-gallery-100 mb-3">الوصف</h3>
                        <p className="text-gallery-700 dark:text-gallery-300 text-sm leading-relaxed whitespace-pre-line">{artwork.description}</p>
                      </section>
                    )}

                    {artwork.story && (
                      <section className="pt-4 border-t border-gallery-200 dark:border-gallery-800">
                        <h3 className="font-display text-lg text-gallery-900 dark:text-gallery-100 mb-3 flex items-center gap-2">
                          <Zap className="w-5 h-5 text-accent-gold" />
                          قصة العمل
                        </h3>
                        <p className="text-gallery-700 dark:text-gallery-300 text-sm leading-relaxed whitespace-pre-line bg-accent-gold/5 p-4 rounded-xl border border-accent-gold/10">{artwork.story}</p>
                      </section>
                    )}

                    {artwork.tags.length > 0 && (
                      <section className="pt-4 border-t border-gallery-200 dark:border-gallery-800">
                        <h3 className="font-display text-lg text-gallery-900 dark:text-gallery-100 mb-3">الوسوم</h3>
                        <div className="flex flex-wrap gap-2">
                          {artwork.tags.map(tag => (
                            <span key={tag} className="px-3 py-1 bg-gallery-100 dark:bg-gallery-800 text-gallery-700 dark:text-gallery-300 text-xs rounded-full border border-gallery-200 dark:border-gallery-700">
                              #{tag}
                            </span>
                          ))}
                        </div>
                      </section>
                    )}

                    {/* Stats */}
                    <section className="pt-4 border-t border-gallery-200 dark:border-gallery-800">
                      <div className="grid grid-cols-3 gap-4">
                        <div className="text-center p-3 bg-gallery-100 dark:bg-gallery-800 rounded-xl">
                          <p className="text-2xl font-display font-bold text-gallery-900 dark:text-gallery-100">{artwork.viewCount.toLocaleString('ar-SA')}</p>
                          <p className="text-xs text-gallery-500 dark:text-gallery-400">مشاهدات</p>
                        </div>
                        <div className="text-center p-3 bg-gallery-100 dark:bg-gallery-800 rounded-xl">
                          <p className="text-2xl font-display font-bold text-gallery-900 dark:text-gallery-100">{artwork.favoriteCount.toLocaleString('ar-SA')}</p>
                          <p className="text-xs text-gallery-500 dark:text-gallery-400">مفضلة</p>
                        </div>
                        <div className="text-center p-3 bg-gallery-100 dark:bg-gallery-800 rounded-xl">
                          <p className="text-2xl font-display font-bold text-gallery-900 dark:text-gallery-100">{formatRelativeTime(artwork.publishedAt || artwork.createdAt)}</p>
                          <p className="text-xs text-gallery-500 dark:text-gallery-400">نُشر</p>
                        </div>
                      </div>
                    </section>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

function formatDimension(w: number, h: number, d?: number, dia?: number) {
  if (dia) return `القطر: ${dia} سم`;
  if (d) return `${w} × ${h} × ${d} سم`;
  return `${w} × ${h} سم`;
}

function formatPrice(price: number, currency: string = 'SAR'): string {
  return new Intl.NumberFormat('ar-SA', { style: 'currency', currency, maximumFractionDigits: 0 }).format(price);
}

function formatRelativeTime(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  const now = new Date();
  const diffMs = now.getTime() - d.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return 'الآن';
  if (diffMins < 60) return `منذ ${diffMins} دقيقة`;
  if (diffHours < 24) return `منذ ${diffHours} ساعة`;
  if (diffDays < 7) return `منذ ${diffDays} يوم`;
  if (diffDays < 30) return `منذ ${Math.floor(diffDays / 7)} أسبوع`;
  if (diffDays < 365) return `منذ ${Math.floor(diffDays / 30)} شهر`;
  return `منذ ${Math.floor(diffDays / 365)} سنة`;
}