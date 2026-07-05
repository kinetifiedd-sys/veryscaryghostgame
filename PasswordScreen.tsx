import { useState, useRef, useEffect } from 'react';
import GhostOverlay from './GhostOverlay';
import GhostModal from './GhostModal';
import TalkWithGhost from './TalkWithGhost';

interface Ghost {
  id: number;
  image: string;
  position: { x: number; y: number };
  name: string;
  description: string;
  story: string;
}

const ghosts: Ghost[] = [
  {
    id: 1,
    image: '/ghost1.png',
    position: { x: 15, y: 20 },
    name: 'Мария',
    description: 'Призрак женщины в белом',
    story: 'Мария умерла в этом доме 100 лет назад. Она до сих пор ищет своего потерянного ребёнка. Слышишь её плач по ночам? Она рядом... всегда рядом.'
  },
  {
    id: 2,
    image: '/ghost2.png',
    position: { x: 70, y: 35 },
    name: 'Анатолий',
    description: 'Ребёнок из тьмы',
    story: 'Маленький мальчик, который никогда не вырастет. Он хочет играть... но его игры заканчиваются криками. Не смотри ему в глаза. Не отвечай, если он позовёт тебя по имени.'
  },
  {
    id: 3,
    image: '/ghost3.png',
    position: { x: 45, y: 60 },
    name: 'Тень',
    description: 'Безымянная сущность',
    story: 'Никто не знает, что это такое. Оно появилось из ниоткуда и забирает души. Если ты видишь Тень, значит она уже выбрала тебя. Беги... хотя это бесполезно.'
  }
];

const GhostCamera = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [cameraActive, setCameraActive] = useState(false);
  const [selectedGhost, setSelectedGhost] = useState<Ghost | null>(null);
  const [showTalk, setShowTalk] = useState(false);
  const [flickering, setFlickering] = useState(false);
  const [staticNoise, setStaticNoise] = useState(false);

  useEffect(() => {
    startCamera();

    // Random flickering and static effects
    const flickerInterval = setInterval(() => {
      if (Math.random() > 0.8) {
        setFlickering(true);
        setTimeout(() => setFlickering(false), 100);
      }
    }, 3000);

    const staticInterval = setInterval(() => {
      if (Math.random() > 0.85) {
        setStaticNoise(true);
        setTimeout(() => setStaticNoise(false), 200);
      }
    }, 5000);

    return () => {
      clearInterval(flickerInterval);
      clearInterval(staticInterval);
      stopCamera();
    };
  }, []);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' }
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setCameraActive(true);
      }
    } catch (err) {
      console.error('Camera access denied:', err);
      setCameraActive(false);
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
    }
  };

  return (
    <div className="relative min-h-screen bg-black overflow-hidden">
      {/* Camera Feed */}
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        className={`absolute inset-0 w-full h-full object-cover ${flickering ? 'opacity-30' : 'opacity-70'} transition-opacity`}
      />

      {/* Static noise overlay */}
      {staticNoise && (
        <div className="absolute inset-0 bg-static opacity-30 pointer-events-none" />
      )}

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black opacity-50 pointer-events-none" />

      {/* Vignette effect */}
      <div className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-black opacity-70 pointer-events-none" />

      {/* Ghost Overlays */}
      {cameraActive && ghosts.map(ghost => (
        <GhostOverlay
          key={ghost.id}
          ghost={ghost}
          onClick={() => setSelectedGhost(ghost)}
        />
      ))}

      {/* UI Elements */}
      <div className="absolute top-4 left-4 right-4 z-10">
        <div className="flex justify-between items-start">
          <div className="bg-black bg-opacity-70 border border-red-900 px-4 py-2">
            <p className="text-red-500 text-xs font-mono">
              ⚠️ PARANORMAL ACTIVITY DETECTED
            </p>
            <p className="text-red-700 text-xs font-mono mt-1">
              {ghosts.length} entities found
            </p>
          </div>

          <button
            onClick={() => setShowTalk(!showTalk)}
            className="bg-red-950 bg-opacity-80 border border-red-800 px-4 py-2 text-red-500 text-sm font-mono hover:bg-red-900 transition-colors"
          >
            {showTalk ? '📷 КАМЕРА' : '👻 ПОГОВОРИТЬ'}
          </button>
        </div>
      </div>

      <div className="absolute bottom-4 left-4 right-4 z-10">
        <div className="bg-black bg-opacity-70 border border-red-900 px-4 py-3 text-center">
          <p className="text-red-600 text-sm font-mono animate-pulse">
            Нажми на призрака, чтобы узнать его историю...
          </p>
        </div>
      </div>

      {/* Ghost Modal */}
      {selectedGhost && (
        <GhostModal
          ghost={selectedGhost}
          onClose={() => setSelectedGhost(null)}
        />
      )}

      {/* Talk with Ghost */}
      {showTalk && (
        <TalkWithGhost onClose={() => setShowTalk(false)} />
      )}

      {!cameraActive && (
        <div className="absolute inset-0 flex items-center justify-center bg-black z-50">
          <div className="text-center p-8">
            <p className="text-red-500 text-xl mb-4 font-mono">
              Разрешите доступ к камере
            </p>
            <p className="text-red-700 text-sm font-mono">
              Призраки ждут...
            </p>
          </div>
        </div>
      )}

      <style>{`
        @keyframes static-animation {
          0%, 100% { opacity: 0.1; }
          50% { opacity: 0.3; }
        }
        .bg-static {
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' /%3E%3C/svg%3E");
          animation: static-animation 0.1s infinite;
        }
        .bg-gradient-radial {
          background: radial-gradient(circle, transparent 0%, rgba(0,0,0,0.3) 50%, rgba(0,0,0,0.9) 100%);
        }
      `}</style>
    </div>
  );
};

export default GhostCamera;
