import { useState } from 'react';
import PasswordScreen from './components/PasswordScreen';
import GhostCamera from './components/GhostCamera';

function App() {
  const [authenticated, setAuthenticated] = useState(false);

  return (
    <div className="min-h-screen bg-black">
      {!authenticated ? (
        <PasswordScreen onAuthenticated={() => setAuthenticated(true)} />
      ) : (
        <GhostCamera />
      )}
    </div>
  );
}

export default App;
