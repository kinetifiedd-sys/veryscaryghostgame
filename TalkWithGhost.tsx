import { useState } from 'react';

interface Ghost {
  id: number;
  image: string;
  position: { x: number; y: number };
  name: string;
  description: string;
  story: string;
}

interface GhostModalProps {
  ghost: Ghost;
  onClose: () => void;
}

const GhostModal = ({ ghost, onClose }: GhostModalProps) => {
  const [isSpeaking, setIsSpeaking] = useState(false);

  const speakText = () => {
    if ('speechSynthesis' in window) {
      // Cancel any ongoing speech
      window.speechSynthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(ghost.story);
      utterance.lang = 'ru-RU';
      utterance.rate = 0.7; // Slower, creepier
      utterance.pitch = 0.8; // Lower pitch
      utterance.volume = 1;

      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);

      window.speechSynthesis.speak(utterance);
    }
  };

  const stopSpeaking = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-90"
      onClick={onClose}
    >
      <div 
        className="bg-black border-2 border-red-900 max-w-md w-full p-6 relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-red-700 hover:text-red-500 text-2xl w-8 h-8 flex items-center justify-center"
        >
          ×
        </button>

        {/* Ghost Image */}
        <div className="flex justify-center mb-4">
          <img
            src={ghost.image}
            alt={ghost.name}
            className="w-40 h-48 object-contain opacity-80 animate-pulse"
            style={{
              filter: 'brightness(0.9) contrast(1.2)',
            }}
          />
        </div>

        {/* Ghost Info */}
        <div className="text-center mb-4">
          <h2 className="text-3xl text-red-600 font-serif mb-2 tracking-wider">
            {ghost.name}
          </h2>
          <p className="text-red-800 text-sm italic">
            {ghost.description}
          </p>
        </div>

        {/* Divider */}
        <div className="border-t border-red-950 my-4"></div>

        {/* Story */}
        <div className="mb-6">
          <p className="text-red-700 text-sm leading-relaxed font-mono">
            {ghost.story}
          </p>
        </div>

        {/* Controls */}
        <div className="flex gap-2">
          <button
            onClick={isSpeaking ? stopSpeaking : speakText}
            className={`flex-1 py-3 font-mono text-sm transition-colors border ${
              isSpeaking 
                ? 'bg-red-900 text-red-300 border-red-700 animate-pulse' 
                : 'bg-red-950 text-red-600 border-red-900 hover:bg-red-900'
            }`}
          >
            {isSpeaking ? '⏸️ ОСТАНОВИТЬ' : '🔊 СЛУШАТЬ ИСТОРИЮ'}
          </button>
        </div>

        {/* Warning */}
        <div className="mt-4 text-center">
          <p className="text-red-950 text-xs opacity-60 animate-pulse">
            ⚠️ Слушай на свой страх и риск ⚠️
          </p>
        </div>
      </div>

      <style>{`
        @keyframes flicker {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.8; }
        }
      `}</style>
    </div>
  );
};

export default GhostModal;
