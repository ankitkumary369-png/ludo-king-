import React, { useState } from 'react';
import { SplashScreen } from './components/SplashScreen';
import { HomeScreen } from './components/HomeScreen';
import { GameUI } from './components/GameUI';
import { useLudoGame } from './hooks/useLudoGame';
import confetti from 'canvas-confetti';

import { AuthProvider, useAuth } from './contexts/AuthContext';

type Screen = 'splash' | 'home' | 'game';

function AppContent() {
  const [screen, setScreen] = useState<Screen>('splash');
  const { gameState, rollDice, moveToken, startGame, clickableTokenIds } = useLudoGame();
  const { user, signInWithGoogle, logout } = useAuth();

  const handleStartLocal = (playerCount: number, aiCount: number, isTeamMode: boolean) => {
    startGame(playerCount, aiCount, isTeamMode);
    setScreen('game');
  };

  const handleStartOnline = () => {
    if (!user) {
      signInWithGoogle();
      return;
    }
    alert("Online Multiplayer is coming soon! For now, please enjoy Local Multiplayer.");
  };

  const handleReset = () => {
    startGame(4, 0);
  };

  const handleBack = () => {
    setScreen('home');
  };

  React.useEffect(() => {
    if (gameState.status === 'finished' && gameState.winner) {
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#ef4444', '#22c55e', '#eab308', '#3b82f6']
      });
    }
  }, [gameState.status, gameState.winner]);

  return (
    <div className="antialiased font-sans">
      {screen === 'splash' && (
        <SplashScreen onComplete={() => setScreen('home')} />
      )}
      
      {screen === 'home' && (
        <HomeScreen 
          onStartLocal={handleStartLocal}
          onStartOnline={handleStartOnline}
        />
      )}
      
      {screen === 'game' && (
        <GameUI 
          gameState={gameState}
          onRoll={rollDice}
          onTokenClick={(token) => moveToken(token.id)}
          clickableTokenIds={clickableTokenIds}
          onBack={handleBack}
          onReset={handleReset}
        />
      )}
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
