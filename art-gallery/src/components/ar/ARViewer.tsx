'use client';

import { useEffect, useRef, useState, Suspense } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Html, OrbitControls, useGLTF, Environment } from '@react-three/drei';
import * as THREE from 'three';
import { motion, AnimatePresence } from 'framer-motion';
import { X, RotateCcw, Maximize2, Minimize2, Move, ZoomIn, ZoomOut, Info, Cube } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ARViewerProps {
  modelUrl: string;
  usdzUrl?: string;
  scale?: number;
  title: string;
  onClose: () => void;
  className?: string;
}

// ============================================
// AR MODEL COMPONENT
// ============================================

const ARModel = ({ url, scale = 1, usdzUrl }: { url: string; scale?: number; usdzUrl?: string }) => {
  const { scene } = useGLTF(url);
  const groupRef = useRef<THREE.Group>(null);
  const [loading, setLoading] = useState(true);
  const { camera } = useThree();

  useEffect(() => {
    if (groupRef.current) {
      const box = new THREE.Box3().setFromObject(groupRef.current);
      const center = box.getCenter(new THREE.Vector3());
      const size = box.getSize(new THREE.Vector3());
      const maxDim = Math.max(size.x, size.y, size.z);
      const fitScale = (2 / maxDim) * scale;

      groupRef.current.scale.setScalar(fitScale);
      groupRef.current.position.sub(center.clone().multiplyScalar(fitScale));
      setLoading(false);
    }
  }, [scale]);

  useFrame((_, delta) => {
    if (groupRef.current && !loading) {
      groupRef.current.rotation.y += delta * 0.1;
    }
  });

  useEffect(() => {
    if (usdzUrl && /iPhone|iPad|iPod/i.test(navigator.userAgent)) {
      const link = document.createElement('a');
      link.href = usdzUrl;
      link.rel = 'ar';
      link.style.display = 'none';
      document.body.appendChild(link);
    }
  }, [usdzUrl]);

  if (loading) return null;

  return (
    <group ref={groupRef} dispose={null}>
      <primitive object={scene} />
    </group>
  );
};

// ============================================
// AR CONTROLS
// ============================================

const ARControls = ({
  onReset,
  onRotate,
  onFullscreen,
  isFullscreen,
  onInfo,
  onToggleAR,
  isARMode
}: {
  onReset: () => void;
  onRotate: () => void;
  onFullscreen: () => void;
  isFullscreen: boolean;
  onInfo: () => void;
  onToggleAR: () => void;
  isARMode: boolean;
}) => (
  <div className="flex items-center gap-2">
    <motion.button
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={onReset}
      className="p-2 rounded-xl bg-white/90 dark:bg-gallery-900/90 backdrop-blur-sm shadow-gallery text-gallery-700 dark:text-gallery-300"
      aria-label="إعادة تعيين العرض"
    >
      <RotateCcw className="w-5 h-5" />
    </motion.button>

    <motion.button
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={onRotate}
      className="p-2 rounded-xl bg-white/90 dark:bg-gallery-900/90 backdrop-blur-sm shadow-gallery text-gallery-700 dark:text-gallery-300"
      aria-label="تدوير تلقائي"
    >
      <Cube className="w-5 h-5" />
    </motion.button>

    <motion.button
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={onToggleAR}
      className={cn(
        'p-2 rounded-xl bg-white/90 dark:bg-gallery-900/90 backdrop-blur-sm shadow-gallery transition-colors',
        isARMode
          ? 'bg-accent-gold/20 text-accent-goldDark dark:text-accent-gold'
          : 'text-gallery-700 dark:text-gallery-300'
      )}
      aria-label={isARMode ? 'إيقاف وضع AR' : 'تفعيل وضع AR'}
    >
      <Cube className="w-5 h-5" />
    </motion.button>

    <motion.button
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={onInfo}
      className="p-2 rounded-xl bg-white/90 dark:bg-gallery-900/90 backdrop-blur-sm shadow-gallery text-gallery-700 dark:text-gallery-300"
      aria-label="معلومات"
    >
      <Info className="w-5 h-5" />
    </motion.button>

    <motion.button
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={onFullscreen}
      className="p-2 rounded-xl bg-white/90 dark:bg-gallery-900/90 backdrop-blur-sm shadow-gallery text-gallery-700 dark:text-gallery-300"
      aria-label={isFullscreen ? 'تصغير' : 'ملء الشاشة'}
    >
      {isFullscreen ? <Minimize2 className="w-5 h-5" /> : <Maximize2 className="w-5 h-5" />}
    </motion.button>
  </div>
);

// ============================================
// AR INSTRUCTIONS
// ============================================

const ARInstructions = ({ isMobile }: { isMobile: boolean }) => (
  <Html
    position={[0, -3.5, 0]}
    style={{ transform: 'translate(-50%, 0)', pointerEvents: 'none' }}
  >
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="text-center px-4 py-3 bg-white/90 dark:bg-gallery-900/90 backdrop-blur-sm rounded-2xl shadow-gallery max-w-xs"
    >
      <p className="text-gallery-900 dark:text-gallery-100 font-medium mb-2">كيفية التفاعل</p>
      <div className="flex items-center justify-center gap-4 text-sm text-gallery-600 dark:text-gallery-400">
        <span className="flex items-center gap-1">
          <Move className="w-4 h-4" /> اسحب للتدوير
        </span>
        <span className="flex items-center gap-1">
          <ZoomIn className="w-4 h-4" /> عجلة الماوس/قرص للتكبير
        </span>
        {isMobile && (
          <span className="flex items-center gap-1">
            <Move className="w-4 h-4" /> إصبعان للتحريك والتكبير
          </span>
        )}
      </div>
    </motion.div>
  </Html>
);

// ============================================
// MAIN AR CANVAS
// ============================================

const ARCanvas = ({
  modelUrl,
  usdzUrl,
  scale,
  title,
  onClose,
  isFullscreen
}: {
  modelUrl: string;
  usdzUrl?: string;
  scale?: number;
  title: string;
  onClose: () => void;
  isFullscreen: boolean;
}) => {
  const [isARMode, setIsARMode] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);
  const { camera, gl } = useThree();
  const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);

  const handleReset = () => {
    camera.position.set(0, 0, 5);
    camera.lookAt(0, 0, 0);
  };

  const handleARMode = async () => {
    if (usdzUrl && /iPhone|iPad|iPod/i.test(navigator.userAgent)) {
      const link = document.createElement('a');
      link.href = usdzUrl;
      link.rel = 'ar';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      return;
    }

    if (modelUrl && 'xr' in navigator) {
      try {
        const session = await (navigator as any).xr.requestSession('immersive-ar', {
          requiredFeatures: ['hit-test', 'local-floor'],
          optionalFeatures: ['dom-overlay'],
        });
        console.log('AR session started');
      } catch (e) {
        console.log('AR not supported', e);
      }
    }

    setIsARMode(!isARMode);
  };

  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 50 }}
      gl={{ antialias: true, alpha: true, preserveDrawingBuffer: true }}
      shadows
      toneMapping={THREE.ACESFilmicToneMapping}
      toneMappingExposure={1.2}
      style={{ touchAction: 'none' }}
    >
      <Suspense fallback={<ARCanvasLoader />}>
        <Environment preset="studio" background={false} />
        <OrbitControls
          enablePan={true}
          enableZoom={true}
          enableRotate={true}
          minDistance={1}
          maxDistance={10}
          target={[0, 0, 0]}
          enableDamping={true}
          dampingFactor={0.05}
          autoRotate={autoRotate}
          autoRotateSpeed={0.5}
        />
        <ARModel url={modelUrl} scale={scale} usdzUrl={usdzUrl} />
        <ARInstructions isMobile={isMobile} />

        <mesh position={[0, -1.5, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <planeGeometry args={[10, 10]} />
          <meshStandardMaterial color="#000000" transparent opacity={0.1} depthWrite={false} />
        </mesh>
      </Suspense>
    </Canvas>
  );
};

const ARCanvasLoader = () => (
  <div className="absolute inset-0 flex items-center justify-center bg-gallery-950">
    <div className="text-center text-gallery-400">
      <div className="w-12 h-12 border-4 border-accent-gold/30 border-t-accent-gold rounded-full animate-spin mx-auto mb-4" />
      <p className="font-medium">جاري تحميل النموذج ثلاثي الأبعاد...</p>
      <p className="text-sm mt-1">قد يستغرق بضع ثوانٍ</p>
    </div>
  </div>
);

// ============================================
// INFO PANEL
// ============================================

const InfoPanel = ({ title, isOpen, onClose }: { title: string; isOpen: boolean; onClose: () => void }) => (
  <AnimatePresence>
    {isOpen && (
      <motion.div
        initial={{ opacity: 0, x: 300 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: 300 }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        className="fixed inset-y-0 right-0 z-50 w-full md:w-96 bg-gallery-50 dark:bg-gallery-900 shadow-gallery-xl flex flex-col"
      >
        <div className="flex items-center justify-between p-4 border-b border-gallery-200 dark:border-gallery-800">
          <h2 className="font-display text-xl text-gallery-900 dark:text-gallery-100">{title}</h2>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={onClose}
            className="p-2 rounded-xl bg-gallery-100 dark:bg-gallery-800 text-gallery-600 dark:text-gallery-400 hover:bg-gallery-200 dark:hover:bg-gallery-700"
            aria-label="إغلاق"
          >
            <X className="w-5 h-5" />
          </motion.button>
        </div>
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          <div>
            <h3 className="font-medium text-gallery-900 dark:text-gallery-100 mb-3">حول هذا العمل</h3>
            <p className="text-gallery-700 dark:text-gallery-300 leading-relaxed">
              هذا نموذج ثلاثي الأبعاد للعمل الفني يمكنك استكشافه من جميع الزوايا.
              استخدم الماوس أو اللمس للتدوير والتكبير.
            </p>
          </div>
          <div>
            <h3 className="font-medium text-gallery-900 dark:text-gallery-100 mb-3">التحكم</h3>
            <ul className="space-y-2 text-gallery-700 dark:text-gallery-300 text-sm">
              <li className="flex items-center gap-2"><Move className="w-4 h-4 text-accent-gold" /> اسحب بالماوس للتدوير</li>
              <li className="flex items-center gap-2"><ZoomIn className="w-4 h-4 text-accent-gold" /> عجلة الماوس للتكبير</li>
              <li className="flex items-center gap-2"><Move className="w-4 h-4 text-accent-gold" /> إصبعان للتحريك (موبايل)</li>
              <li className="flex items-center gap-2"><Cube className="w-4 h-4 text-accent-gold" /> زر المكعب للتدوير التلقائي</li>
            </ul>
          </div>
          <div className="pt-4 border-t border-gallery-200 dark:border-gallery-800">
            <h3 className="font-medium text-gallery-900 dark:text-gallery-100 mb-3">الواقع المعزز (AR)</h3>
            <p className="text-gallery-700 dark:text-gallery-300 text-sm mb-3">
              على أجهزة iOS المدعومة، يمكنك عرض العمل في مساحتك الحقيقية باستخدام AR Quick Look.
            </p>
            <p className="text-gallery-700 dark:text-gallery-300 text-sm">
              على Android، استخدم تطبيق متوافق مع WebXR لعرض النموذج في الواقع المعزز.
            </p>
          </div>
        </div>
      </motion.div>
    )}
  </AnimatePresence>
);

// ============================================
// MAIN AR VIEWER
// ============================================

export function ARViewer({
  modelUrl,
  usdzUrl,
  scale = 1,
  title,
  onClose,
  className
}: ARViewerProps) {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showInfo, setShowInfo] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (isFullscreen) setIsFullscreen(false);
        else if (showInfo) setShowInfo(false);
        else onClose();
      }
      if (e.key === ' ') { e.preventDefault(); setAutoRotate(prev => !prev); }
      if (e.key === 'r') { /* reset camera */ }
      if (e.key === 'i') setShowInfo(true);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isFullscreen, showInfo, onClose]);

  return (
    <AnimatePresence mode="wait">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        className={cn('fixed inset-0 z-50 flex items-center justify-center bg-gallery-950/98 backdrop-blur-sm', className)}
        onClick={onClose}
        role="dialog"
        aria-modal="true"
        aria-label={`معاينة الواقع المعزز: ${title}`}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className={cn(
            'relative w-full h-full bg-gallery-950 rounded-2xl shadow-gallery-xl overflow-hidden flex flex-col',
            isFullscreen ? 'inset-0 max-w-none max-h-none rounded-none' : 'max-w-6xl max-h-[90vh] mx-4 my-8'
          )}
          onClick={e => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-gallery-800/50">
            <div className="flex items-center gap-3">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={onClose}
                className="p-2 rounded-xl bg-gallery-800/50 text-gallery-400 hover:bg-gallery-700/50 transition-colors"
                aria-label="إغلاق"
              >
                <X className="w-5 h-5" />
              </motion.button>
              <div>
                <p className="text-gallery-500 text-sm font-medium">معاينة ثلاثية الأبعاد</p>
                <p className="text-gallery-100 font-display text-lg truncate max-w-xs">{title}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <ARControls
                onReset={() => { /* reset camera */ }}
                onRotate={() => setAutoRotate(prev => !prev)}
                onFullscreen={() => setIsFullscreen(!isFullscreen)}
                isFullscreen={isFullscreen}
                onInfo={() => setShowInfo(true)}
                onToggleAR={async () => { /* handled in canvas */ }}
                isARMode={false}
              />
            </div>
          </div>

          {/* AR Canvas */}
          <div className="flex-1 relative">
            <ARCanvas
              modelUrl={modelUrl}
              usdzUrl={usdzUrl}
              scale={scale}
              title={title}
              onClose={onClose}
              isFullscreen={isFullscreen}
            />

            {/* Bottom hint */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-center">
              <p className="text-gallery-500 text-sm px-4 py-2 bg-gallery-900/50 backdrop-blur-sm rounded-full">
                اسحب للتدوير • عجلة الماوس للتكبير • مساحة للتدوير التلقائي
              </p>
            </div>
          </div>
        </motion.div>

        {/* Info Panel */}
        <InfoPanel title={title} isOpen={showInfo} onClose={() => setShowInfo(false)} />
      </motion.div>
    </AnimatePresence>
  );
}

// ============================================
// AR BUTTON (for use in artwork viewer)
// ============================================

interface ARButtonProps {
  modelUrl: string;
  usdzUrl?: string;
  title: string;
  className?: string;
}

export function ARButton({ modelUrl, usdzUrl, title, className }: ARButtonProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => setIsOpen(true)}
        className={cn(
          'w-full py-3 px-4 bg-charcoal text-gallery-100 font-medium rounded-xl hover:bg-gallery-900 transition-colors flex items-center justify-center gap-2',
          className
        )}
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
        عرض في مساحتك (AR)
      </motion.button>

      {isOpen && (
        <ARViewer
          modelUrl={modelUrl}
          usdzUrl={usdzUrl}
          title={title}
          onClose={() => setIsOpen(false)}
        />
      )}
    </>
  );
}