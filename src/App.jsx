import React from 'react';
import ComingSoon from './components/ComingSoon';
import MusicToggle from './components/MusicToggle';
import { FloatingPetals } from './components/FloralDecorations';

function App() {
  return (
    <div className="relative min-h-screen bg-pearl text-charcoal selection:bg-gold/30 selection:text-white overflow-x-hidden w-full max-w-full">
      {/* Floating Petals gentle animation layer */}
      <FloatingPetals />

      {/* Floating Music Toggle with romantic audio */}
      <MusicToggle />

      {/* Main Single Page Coming Soon View */}
      <main className="relative w-full max-w-full min-h-screen flex items-center justify-center">
        <ComingSoon />
      </main>
    </div>
  );
}

export default App;
