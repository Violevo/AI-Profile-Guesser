import { useState } from 'react';
import { Landing } from './components/Landing';
import { Game } from './components/Game';

function App() {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans selection:bg-black selection:text-white flex flex-col overflow-hidden">
      <main className="flex-grow flex flex-col items-center justify-center p-0">
        {!isPlaying ? (
          <Landing onStart={() => setIsPlaying(true)} />
        ) : (
          <Game onExit={() => setIsPlaying(false)} />
        )}
      </main>
    </div>
  );
}

export default App;
