'use client';

import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Html, OrbitControls, PerspectiveCamera, Environment, ContactShadows, useGLTF, useTexture } from '@react-three/drei';
import { Suspense, useRef, useState, useEffect, lazy } from 'react';
import * as THREE from 'three';
import { gsap } from 'gsap';
import { cn } from '@/lib/utils';

// ============================================
// TYPES
// ============================================

interface GalleryRoom {
  id: string;
  name: string;
  position: [number, number, number];
  rotation?: [number, number, number];
  artworks: ArtworkPosition[];
}

interface ArtworkPosition {
  id: string;
  title: string;
  imageUrl: string;
  position: [number, number, number];
  rotation: [number, number, number];
  dimensions: { width: number; height: number; depth: number };
  isForSale: boolean;
  price?: number;
}

interface GalleryCanvasProps {
  rooms: GalleryRoom[];
  currentRoomId: string;
  onRoomChange: (roomId: string) => void;
  onArtworkSelect: (artwork: ArtworkPosition) => void;
  className?: string;
}

// ============================================
// ROOM COMPONENT
// ============================================

const Room = ({ room, isActive, onEnter }: { room: GalleryRoom; isActive: boolean; onEnter: () => void }) => {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  useFrame(() => {
    if (groupRef.current) {
      if (isActive) {
        groupRef.current.position.y = Math.sin(performance.now() * 0.001) * 0.05;
      }
    }
  });

  const handleClick = () => onEnter();

  return (
    <group ref={groupRef} position={room.position} rotation={room.rotation || [0, 0, 0]} onClick={handleClick} onPointerOver={() => setHovered(true)} onPointerOut={() => setHovered(false)}>
      {/* Floor */}
      <mesh receiveShadow>
        <planeGeometry args={[18, 18]} />
        <meshStandardMaterial
          color={isActive ? '#faf9f7' : '#f3f0eb'}
          roughness={0.9}
          metalness={0.02}
        />
      </mesh>

      {/* Walls */}
      <Wall position={[0, 2.5, -9]} rotation={[-Math.PI / 2, 0, 0]} size={[18, 5]} isActive={isActive} />
      <Wall position={[9, 2.5, 0]} rotation={[-Math.PI / 2, 0, Math.PI / 2]} size={[18, 5]} isActive={isActive} />
      <Wall position={[-9, 2.5, 0]} rotation={[-Math.PI / 2, 0, -Math.PI / 2]} size={[18, 5]} isActive={isActive} />
      <Wall position={[0, 2.5, 9]} rotation={[-Math.PI / 2, 0, Math.PI]} size={[18, 5]} isActive={isActive} />

      {/* Ceiling */}
      <mesh position={[0, 5, 0]} receiveShadow>
        <planeGeometry args={[18, 18]} />
        <meshStandardMaterial color="#ffffff" roughness={0.95} metalness={0} />
      </mesh>

      {/* Artworks on walls */}
      {room.artworks.map((artwork, index) => (
        <ArtworkPiece
          key={artwork.id}
          artwork={artwork}
          index={index}
          roomPosition={room.position}
        />
      ))}

      {/* Room label */}
      <Html
        position={[0, -0.5, 9.5]}
        rotation={[-Math.PI / 2, 0, 0]}
        style={{
          transform: 'translate(-50%, -50%)',
          pointerEvents: 'none',
          opacity: isActive ? 1 : 0.5,
          transition: 'opacity 0.3s',
        }}
      >
        <div className="text-center px-3 py-1 bg-gallery-950/80 backdrop-blur-sm rounded-full text-gallery-100 text-sm font-medium whitespace-nowrap">
          {room.name}
        </div>
      </Html>

      {/* Enter indicator */}
      {hovered && !isActive && (
        <Html
          position={[0, 3.5, 0]}
          style={{
            transform: 'translate(-50%, -50%)',
            pointerEvents: 'none',
          }}
        >
          <div className="flex items-center gap-2 px-4 py-2 bg-accent-gold/90 text-charcoal rounded-full text-sm font-medium animate-pulse">
            <span>اضغط للدخول</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4-4 4m-6-8l4 4-4 4" /></svg>
          </div>
        </Html>
      )}

      {/* Contact shadow */}
      <ContactShadows position={[0, -0.01, 0]} opacity={0.15} scale={15} blur={2} far={10} />
    </group>
  );
};

// ============================================
// WALL COMPONENT
// ============================================

const Wall = ({ position, rotation, size, isActive }: { position: [number, number, number]; rotation: [number, number, number]; size: [number, number]; isActive: boolean }) => (
  <mesh position={position} rotation={rotation} receiveShadow>
    <planeGeometry args={size} />
    <meshStandardMaterial
      color={isActive ? '#faf9f7' : '#f3f0eb'}
      roughness={0.9}
      metalness={0.02}
    />
  </mesh>
);

// ============================================
// ARTWORK PIECE COMPONENT
// ============================================

const ArtworkPiece = ({ artwork, index, roomPosition }: { artwork: ArtworkPosition; index: number; roomPosition: [number, number, number] }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);
  const { onArtworkSelect } = useGalleryContext();

  useFrame(() => {
    if (meshRef.current && hovered) {
      meshRef.current.scale.setScalar(1.02);
    } else if (meshRef.current) {
      meshRef.current.scale.setScalar(1);
    }
  });

  return (
    <group
      ref={meshRef}
      position={artwork.position}
      rotation={artwork.rotation}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      onClick={() => onArtworkSelect(artwork)}
    >
      {/* Frame */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[artwork.dimensions.width + 0.08, artwork.dimensions.height + 0.08, 0.05]} />
        <meshStandardMaterial
          color={artwork.isForSale ? '#c9a84c' : '#2d2d2d'}
          roughness={0.3}
          metalness={0.7}
        />
      </mesh>

      {/* Artwork image */}
      <mesh position={[0, 0, 0.035]} castShadow receiveShadow>
        <planeGeometry args={[artwork.dimensions.width, artwork.dimensions.height]} />
        <meshStandardMaterial
          map={useTexture(artwork.imageUrl)}
          roughness={0.9}
          metalness={0}
        />
      </mesh>

      {/* Hover glow */}
      {hovered && (
        <mesh position={[0, 0, 0.05]}>
          <planeGeometry args={[artwork.dimensions.width + 0.2, artwork.dimensions.height + 0.2]} />
          <meshBasicMaterial
            color="#c9a84c"
            transparent
            opacity={0.2}
            side={THREE.DoubleSide}
          />
        </mesh>
      )}

      {/* Price tag */}
      {artwork.isForSale && artwork.price && (
        <Html
          position={[0, -artwork.dimensions.height / 2 - 0.4, 0.1]}
          style={{
            transform: 'translate(-50%, 0)',
            pointerEvents: 'none',
          }}
        >
          <div className="px-2 py-1 bg-gallery-950 text-gallery-100 rounded text-xs font-medium whitespace-nowrap shadow-lg">
            {new Intl.NumberFormat('ar-SA', { style: 'currency', currency: 'SAR', maximumFractionDigits: 0 }).format(artwork.price)}
          </div>
        </Html>
      )}

      {/* Artwork title */}
      <Html
        position={[0, artwork.dimensions.height / 2 + 0.3, 0.1]}
        style={{
          transform: 'translate(-50%, 0)',
          pointerEvents: 'none',
          maxWidth: '120px',
        }}
      >
        <div className="text-center text-gallery-900 text-xs font-medium leading-tight line-clamp-2">
          {artwork.title}
        </div>
      </Html>
    </group>
  );
};

// ============================================
// CAMERA CONTROLS
// ============================================

const GalleryCamera = ({ currentRoomId, rooms }: { currentRoomId: string; rooms: GalleryRoom[] }) => {
  const { camera } = useThree();
  const currentRoom = rooms.find(r => r.id === currentRoomId);
  const targetRef = useRef(new THREE.Vector3());
  const isTransitioning = useRef(false);

  useFrame(() => {
    if (!currentRoom || isTransitioning.current) return;

    const targetPosition = new THREE.Vector3(
      currentRoom.position[0],
      2.5,
      currentRoom.position[2] + 12
    );

    targetRef.current.lerp(targetPosition, 0.05);
    camera.position.lerp(targetRef.current, 0.05);
    camera.lookAt(currentRoom.position[0], 1.5, currentRoom.position[2]);
  });

  return null;
};

// ============================================
// LIGHTING
// ============================================

const GalleryLighting = ({ timeOfDay = 'day' }: { timeOfDay?: 'day' | 'evening' | 'night' }) => {
  const configs = {
    day: {
      ambient: { color: '#ffffff', intensity: 0.6 },
      sun: { position: [10, 20, 10], color: '#fff8e7', intensity: 1.5 },
      fill: { position: [-10, 10, -10], color: '#e8f0ff', intensity: 0.5 },
    },
    evening: {
      ambient: { color: '#ffe8d0', intensity: 0.4 },
      sun: { position: [5, 8, 15], color: '#ffcc80', intensity: 1 },
      fill: { position: [-10, 5, -10], color: '#ffebc0', intensity: 0.3 },
    },
    night: {
      ambient: { color: '#1a1a2e', intensity: 0.15 },
      sun: { position: [0, 15, 0], color: '#fff9e0', intensity: 0.3 },
      fill: { position: [0, 10, 0], color: '#c9a84c', intensity: 0.2 },
    },
  };

  const config = configs[timeOfDay];

  return (
    <>
      <ambientLight color={config.ambient.color} intensity={config.ambient.intensity} />
      <directionalLight
        position={config.sun.position}
        color={config.sun.color}
        intensity={config.sun.intensity}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-near={0.1}
        shadow-camera-far={50}
        shadow-camera-left={-20}
        shadow-camera-right={20}
        shadow-camera-top={20}
        shadow-camera-bottom={-20}
        shadow-bias={-0.001}
      />
      <directionalLight
        position={config.fill.position}
        color={config.fill.color}
        intensity={config.fill.intensity}
      />
      {/* Accent lights for artworks */}
      <AccentLights />
    </>
  );
};

const AccentLights = () => {
  const positions = [
    [0, 4.5, -8.5],
    [8.5, 4.5, 0],
    [-8.5, 4.5, 0],
    [0, 4.5, 8.5],
  ];

  return positions.map((pos, i) => (
    <spotLight
      key={i}
      position={pos}
      target={[pos[0], 1.5, pos[2]]}
      color="#fff8e7"
      intensity={0.8}
      angle={Math.PI / 6}
      penumbra={0.5}
      decay={1.5}
      distance={10}
      castShadow
      shadow-mapSize-width={1024}
      shadow-mapSize-height={1024}
    />
  ));
};

// ============================================
// AUDIO
// ============================================

const GalleryAudio = () => {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    audioRef.current = new Audio('/audio/gallery-ambient.mp3');
    audioRef.current.loop = true;
    audioRef.current.volume = 0.15;
    audioRef.current.play().catch(() => {}); // Autoplay policy

    return () => {
      audioRef.current?.pause();
    };
  }, []);

  return null;
};

// ============================================
// CONTEXT FOR GALLERY ACTIONS
// ============================================

import { createContext, useContext } from 'react';

interface GalleryContextType {
  onArtworkSelect: (artwork: ArtworkPosition) => void;
  onRoomChange: (roomId: string) => void;
}

const GalleryContext = createContext<GalleryContextType | null>(null);

export function useGalleryContext() {
  const context = useContext(GalleryContext);
  if (!context) throw new Error('useGalleryContext must be used within GalleryProvider');
  return context;
}

// ============================================
// MAIN GALLERY CANVAS
// ============================================

export function GalleryCanvas({ rooms, currentRoomId, onRoomChange, onArtworkSelect, className }: GalleryCanvasProps) {
  return (
    <GalleryContext.Provider value={{ onArtworkSelect, onRoomChange }}>
      <div className={cn('relative w-full h-[70vh] md:h-[80vh] lg:h-[90vh]', className)}>
        <Canvas
          camera={{ position: [0, 2.5, 12], fov: 50 }}
          gl={{ antialias: true, alpha: true, preserveDrawingBuffer: true }}
          shadows
          toneMapping={THREE.ACESFilmicToneMapping}
          toneMappingExposure={1.1}
        >
          <Suspense fallback={<CanvasLoader />}>
            <GalleryLighting timeOfDay="day" />
            <GalleryAudio />
            <Environment preset="studio" background={false} />
            <PerspectiveCamera makeDefault position={[0, 2.5, 12]} fov={50} />
            <OrbitControls
              enablePan={true}
              enableZoom={true}
              enableRotate={true}
              minDistance={3}
              maxDistance={30}
              maxPolarAngle={Math.PI / 2 - 0.05}
              minPolarAngle={0.1}
              target={[0, 1.5, 0]}
              enableDamping={true}
              dampingFactor={0.05}
            />
            <GalleryCamera currentRoomId={currentRoomId} rooms={rooms} />
            {rooms.map(room => (
              <Room
                key={room.id}
                room={room}
                isActive={room.id === currentRoomId}
                onEnter={() => onRoomChange(room.id)}
              />
            ))}
          </Suspense>
        </Canvas>
        <CanvasOverlay currentRoomId={currentRoomId} rooms={rooms} onRoomChange={onRoomChange} />
      </div>
    </GalleryContext.Provider>
  );
}

// ============================================
// OVERLAY UI
// ============================================

const CanvasOverlay = ({ currentRoomId, rooms, onRoomChange }: { currentRoomId: string; rooms: GalleryRoom[]; onRoomChange: (id: string) => void }) => {
  const currentRoom = rooms.find(r => r.id === currentRoomId);

  return (
    <div className="absolute inset-0 pointer-events-none">
      {/* Top bar */}
      <div className="pointer-events-auto absolute top-4 left-4 right-4 flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-4">
          <button className="p-2 bg-white/90 backdrop-blur-sm rounded-xl shadow-gallery hover:shadow-gallery-lg transition-shadow" aria-label="خريطة المعرض">
            <svg className="w-5 h-5 text-gallery-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-5.447L12 10.89l8.447 8.446L21 20l-6-6L3 8l6 6z" /></svg>
          </button>
          <div className="bg-white/90 backdrop-blur-sm px-4 py-2 rounded-xl shadow-gallery">
            <p className="text-gallery-900 font-medium text-sm">{currentRoom?.name}</p>
            <p className="text-gallery-500 text-xs">{currentRoom?.artworks.length} عمل فني</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button className="p-2 bg-white/90 backdrop-blur-sm rounded-xl shadow-gallery hover:shadow-gallery-lg transition-shadow" aria-label="إعدادات الصوت">
            <svg className="w-5 h-5 text-gallery-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" /></svg>
          </button>
          <button className="p-2 bg-white/90 backdrop-blur-sm rounded-xl shadow-gallery hover:shadow-gallery-lg transition-shadow" aria-label="ملء الشاشة">
            <svg className="w-5 h-5 text-gallery-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" /></svg>
          </button>
        </div>
      </div>

      {/* Room navigator - bottom */}
      <div className="pointer-events-auto absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 px-4">
        {rooms.map(room => (
          <button
            key={room.id}
            onClick={() => onRoomChange(room.id)}
            className={cn(
              'pointer-events-auto px-4 py-2 rounded-full text-sm font-medium transition-all duration-300',
              room.id === currentRoomId
                ? 'bg-accent-gold text-charcoal shadow-gold-glow'
                : 'bg-white/80 backdrop-blur-sm text-gallery-700 hover:bg-white hover:text-gallery-900'
            )}
            aria-current={room.id === currentRoomId ? 'true' : 'false'}
          >
            {room.name}
          </button>
        ))}
      </div>

      {/* Minimap - right side */}
      <div className="pointer-events-auto absolute right-4 top-1/2 -translate-y-1/2 flex flex-col gap-2">
        {rooms.map(room => (
          <button
            key={room.id}
            onClick={() => onRoomChange(room.id)}
            className={cn(
              'pointer-events-auto w-10 h-10 rounded-xl transition-all duration-300 relative overflow-hidden',
              room.id === currentRoomId
                ? 'ring-2 ring-accent-gold scale-110 shadow-gold-glow'
                : 'bg-white/70 backdrop-blur-sm hover:bg-white hover:shadow-gallery'
            )}
            aria-label={`الذهاب إلى ${room.name}`}
          >
            <div className="absolute inset-0 bg-gallery-100" />
            <div className="relative z-10 flex items-center justify-center">
              <span className="text-xs font-medium text-gallery-700">{room.name.charAt(0)}</span>
            </div>
            {room.id === currentRoomId && (
              <div className="absolute -right-3 top-1/2 -translate-y-1/2 w-2 h-2 bg-accent-gold rounded-full animate-pulse" />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

// ============================================
// LOADER
// ============================================

const CanvasLoader = () => (
  <div className="absolute inset-0 flex items-center justify-center bg-gallery-50">
    <div className="text-center">
      <div className="w-16 h-16 border-4 border-accent-gold/30 border-t-accent-gold rounded-full animate-spin mx-auto mb-4" />
      <p className="text-gallery-600 font-medium">جاري تحميل المعرض...</p>
      <p className="text-gallery-400 text-sm mt-1">تجهيز التجربة الغامرة</p>
    </div>
  </div>
);