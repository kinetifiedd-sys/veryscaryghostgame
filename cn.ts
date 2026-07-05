import { useState, useEffect, useRef } from 'react';

interface TalkWithGhostProps {
  onClose: () => void;
}

const TalkWithGhost = ({ onClose }: TalkWithGhostProps) => {
  const [isListening, setIsListening] = useState(false);
  const [isResponding, setIsResponding] = useState(false);
  const [waveform, setWaveform] = useState<number[]>([]);
  const audioContextRef = useRef<AudioContext | null>(null);
  const [responsePlaying, setResponsePlaying] = useState(false);

  useEffect(() => {
    // Generate random waveform animation
    const interval = setInterval(() => {
      if (isListening) {
        setWaveform(Array.from({ length: 20 }, () => Math.random() * 100));
      } else {
        setWaveform(Array.from({ length: 20 }, () => 10));
      }
    }, 100);

    return () => clearInterval(interval);
  }, [isListening]);

  const playScarySound = (type: 'whisper' | 'scream' | 'laugh' | 'breath') => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }

    const ctx = audioContextRef.current;
    const now = ctx.currentTime;

    setResponsePlaying(true);

    switch (type) {
      case 'whisper':
        // Low frequency rumble with noise
        for (let i = 0; i < 5; i++) {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(50 + Math.random() * 100, now);
          osc.frequency.exponentialRampToValueAtTime(30, now + 2);
          
          gain.gain.setValueAtTime(0.1, now);
          gain.gain.exponentialRampToValueAtTime(0.01, now + 2);
          
          osc.connect(gain);
          gain.connect(ctx.destination);
          
          osc.start(now + i * 0.3);
          osc.stop(now + i * 0.3 + 2);
        }
        setTimeout(() => setResponsePlaying(false), 2000);
        break;

      case 'scream':
        // High pitched screaming sound
        const oscScream = ctx.createOscillator();
        const gainScream = ctx.createGain();
        
        oscScream.type = 'sawtooth';
        oscScream.frequency.setValueAtTime(800, now);
        oscScream.frequency.linearRampToValueAtTime(1500, now + 0.5);
        oscScream.frequency.linearRampToValueAtTime(600, now + 1.5);
        
        gainScream.gain.setValueAtTime(0, now);
        gainScream.gain.linearRampToValueAtTime(0.3, now + 0.1);
        gainScream.gain.linearRampToValueAtTime(0.2, now + 0.5);
        gainScream.gain.exponentialRampToValueAtTime(0.01, now + 1.5);
        
        oscScream.connect(gainScream);
        gainScream.connect(ctx.destination);
        
        oscScream.start(now);
        oscScream.stop(now + 1.5);
        
        setTimeout(() => setResponsePlaying(false), 1500);
        break;

      case 'laugh':
        // Creepy laughing pattern
        for (let i = 0; i < 6; i++) {
          setTimeout(() => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            
            osc.type = 'square';
            osc.frequency.setValueAtTime(200 + Math.random() * 200, ctx.currentTime);
            
            gain.gain.setValueAtTime(0.2, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.2);
            
            osc.connect(gain);
            gain.connect(ctx.destination);
            
            osc.start();
            osc.stop(ctx.currentTime + 0.2);
          }, i * 200);
        }
        setTimeout(() => setResponsePlaying(false), 1500);
        break;

      case 'breath':
        // Deep breathing sound
        for (let i = 0; i < 3; i++) {
          setTimeout(() => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            
            osc.type = 'sine';
            osc.frequency.setValueAtTime(100, ctx.currentTime);
            
            gain.gain.setValueAtTime(0, ctx.currentTime);
            gain.gain.linearRampToValueAtTime(0.15, ctx.currentTime + 0.5);
            gain.gain.linearRampToValueAtTime(0, ctx.currentTime + 1);
            
            osc.connect(gain);
            gain.connect(ctx.destination);
            
            osc.start();
            osc.stop(ctx.currentTime + 1);
          }, i * 1200);
        }
        setTimeout(() => setResponsePlaying(false), 3600);
        break;
    }
  };

  const startListening = () => {
    setIsListening(true);
    
    // Simulate listening for 2-3 seconds, then ghost responds
    setTimeout(() => {
      setIsListening(false);
      setIsResponding(true);
      
      // Randomly choose a scary sound
      const sounds: Array<'whisper' | 'scream' | 'laugh' | 'breath'> = ['whisper', 'scream', 'laugh', 'breath'];
      const randomSound = sounds[Math.floor(Math.random() * sounds.length)];
      playScarySound(randomSound);
      
      setTimeout(() => setIsResponding(false), 3000);
    }, 2000 + Math.random() * 1000);
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-95"
      onClick={onClose}
    >
      <div 
        className="bg-black border-2 border-red-900 max-w-md w-full p-8 relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-red-700 hover:text-red-500 text-2xl w-8 h-8 flex items-center justify-center"
        >
          ×
        </button>

        {/* Title */}
        <div className="text-center mb-8">
          <h2 className="text-3xl text-red-600 font-serif mb-2 tracking-wider animate-pulse">
            👻 Разговор с призраком
          </h2>
          <p className="text-red-800 text-sm">
            Говори... если осмелишься
          </p>
        </div>

        {/* Waveform Visualization */}
        <div className="flex justify-center items-end h-32 mb-8 gap-1">
          {waveform.map((height, i) => (
            <div
              key={i}
              className="w-2 bg-red-700 transition-all duration-100"
              style={{ 
                height: `${(isListening || isResponding) ? height : 10}%`,
                opacity: isResponding ? 0.8 : 0.5 
              }}
            />
          ))}
        </div>

        {/* Status */}
        <div className="text-center mb-6">
          {isListening && (
            <p className="text-red-500 text-lg font-mono animate-pulse">
              🎤 Слушаю...
            </p>
          )}
          {isResponding && (
            <p className="text-red-400 text-lg font-mono animate-pulse">
              👻 Призрак отвечает...
            </p>
          )}
          {!isListening && !isResponding && (
            <p className="text-red-700 text-lg font-mono">
              Нажми, чтобы начать
            </p>
          )}
        </div>

        {/* Talk Button */}
        <button
          onClick={startListening}
          disabled={isListening || isResponding}
          className={`w-full py-4 font-mono text-lg transition-all border ${
            isListening || isResponding
              ? 'bg-red-950 text-red-800 border-red-950 cursor-not-allowed'
              : 'bg-red-900 text-red-500 border-red-700 hover:bg-red-800 hover:text-red-400'
          }`}
        >
          {isListening ? '🎤 СЛУШАЮ...' : isResponding ? '👻 ПРИЗРАК ГОВОРИТ...' : '🎤 ГОВОРИТЬ'}
        </button>

        {/* Warning */}
        <div className="mt-6 text-center space-y-2">
          <p className="text-red-900 text-xs opacity-80">
            ⚠️ Призраки отвечают странными звуками
          </p>
          <p className="text-red-950 text-xs opacity-60">
            Каждый ответ непредсказуем...
          </p>
        </div>

        {/* Quick response buttons */}
        <div className="mt-6 grid grid-cols-2 gap-2">
          <button
            onClick={() => playScarySound('whisper')}
            disabled={responsePlaying}
            className="py-2 px-3 bg-red-950 text-red-700 border border-red-900 text-xs font-mono hover:bg-red-900 transition-colors disabled:opacity-50"
          >
            Шёпот
          </button>
          <button
            onClick={() => playScarySound('scream')}
            disabled={responsePlaying}
            className="py-2 px-3 bg-red-950 text-red-700 border border-red-900 text-xs font-mono hover:bg-red-900 transition-colors disabled:opacity-50"
          >
            Крик
          </button>
          <button
            onClick={() => playScarySound('laugh')}
            disabled={responsePlaying}
            className="py-2 px-3 bg-red-950 text-red-700 border border-red-900 text-xs font-mono hover:bg-red-900 transition-colors disabled:opacity-50"
          >
            Смех
          </button>
          <button
            onClick={() => playScarySound('breath')}
            disabled={responsePlaying}
            className="py-2 px-3 bg-red-950 text-red-700 border border-red-900 text-xs font-mono hover:bg-red-900 transition-colors disabled:opacity-50"
          >
            Дыхание
          </button>
        </div>
      </div>
    </div>
  );
};

export default TalkWithGhost;
