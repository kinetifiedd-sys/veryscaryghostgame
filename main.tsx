import { useState, useEffect } from 'react';

interface PasswordScreenProps {
  onAuthenticated: () => void;
}

const PasswordScreen = ({ onAuthenticated }: PasswordScreenProps) => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);
  const [flickering, setFlickering] = useState(false);

  const correctPassword = 'Я обязуюсь продать душу';

  useEffect(() => {
    // Random flickering effect
    const interval = setInterval(() => {
      if (Math.random() > 0.7) {
        setFlickering(true);
        setTimeout(() => setFlickering(false), 100);
      }
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === correctPassword) {
      onAuthenticated();
    } else {
      setError(true);
      // Shake effect
      setTimeout(() => setError(false), 500);
    }
  };

  return (
    <div className={`min-h-screen bg-black flex items-center justify-center p-4 transition-opacity ${flickering ? 'opacity-50' : 'opacity-100'}`}>
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <h1 className="text-6xl font-bold text-red-900 mb-4 font-serif tracking-wider animate-pulse">
            ☠️
          </h1>
          <h2 className="text-3xl text-red-800 mb-2 font-serif tracking-widest glitch">
            ПРЕДУПРЕЖДЕНИЕ
          </h2>
          <p className="text-red-950 text-sm mb-8 opacity-80">
            Вход только для тех, кто осмелится...
          </p>
        </div>

        <form onSubmit={handleSubmit} className={`space-y-6 ${error ? 'animate-shake' : ''}`}>
          <div>
            <label className="block text-red-900 text-sm mb-2 font-mono">
              Введите клятву:
            </label>
            <input
              type="text"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-black border-2 border-red-950 text-red-700 px-4 py-3 focus:outline-none focus:border-red-800 font-mono placeholder-red-950"
              placeholder="Введите слова..."
              autoComplete="off"
            />
            {error && (
              <p className="text-red-600 text-xs mt-2 animate-pulse">
                НЕВЕРНАЯ КЛЯТВА. ПОПРОБУЙ СНОВА.
              </p>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-red-950 text-red-700 py-3 font-bold tracking-widest hover:bg-red-900 hover:text-red-600 transition-colors border border-red-900"
          >
            ВОЙТИ
          </button>

          <div className="text-center text-red-950 text-xs opacity-60 mt-4">
            <p>Подсказка: Я обязуюсь продать душу</p>
          </div>
        </form>

        <div className="mt-12 text-center">
          <div className="text-red-950 text-xs opacity-40 animate-pulse">
            <p>⚠️ После входа обратного пути нет ⚠️</p>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-10px); }
          75% { transform: translateX(10px); }
        }
        .animate-shake {
          animation: shake 0.3s ease-in-out;
        }
        .glitch {
          animation: glitch 3s infinite;
        }
        @keyframes glitch {
          0%, 90%, 100% { transform: translate(0); }
          92% { transform: translate(-2px, 2px); }
          94% { transform: translate(2px, -2px); }
          96% { transform: translate(-2px, -2px); }
          98% { transform: translate(2px, 2px); }
        }
      `}</style>
    </div>
  );
};

export default PasswordScreen;
