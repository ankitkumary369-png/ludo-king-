import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PlayerColor, GameState, Token } from '@/src/types';
import { COLOR_MAP } from '@/src/constants';
import { Dice } from './Dice';
import { LudoBoard } from './LudoBoard';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Trophy, ArrowLeft, RotateCcw, Sparkles } from 'lucide-react';
import { getGeminiHint } from '@/src/services/geminiService';

interface GameUIProps {
  gameState: GameState;
  onRoll: () => void;
  onTokenClick: (token: any) => void;
  clickableTokenIds: number[];
  onBack: () => void;
  onReset: () => void;
}

export const GameUI: React.FC<GameUIProps> = ({
  gameState,
  onRoll,
  onTokenClick,
  clickableTokenIds,
  onBack,
  onReset,
}) => {
  const currentPlayer = gameState.players[gameState.currentPlayerIndex];
  const [hint, setHint] = useState<string | null>(null);
  const [isGettingHint, setIsGettingHint] = useState(false);

  const handleGetHint = async () => {
    if (gameState.diceValue === null) return;
    setIsGettingHint(true);
    const result = await getGeminiHint(gameState);
    setHint(result);
    setIsGettingHint(false);
    setTimeout(() => setHint(null), 6000);
  };

  return (
    <div className="min-h-screen bg-[#0A0A0C] text-white flex flex-col items-center p-4 relative overflow-hidden">
      {/* Immersive Background Gradients */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#FF4B5C]/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-[#3498DB]/10 blur-[120px] rounded-full" />
      </div>

      {/* Header */}
      <div className="w-full max-w-[500px] flex items-center justify-between mb-6 z-10">
        <Button variant="ghost" size="icon" onClick={onBack} className="text-white/50 hover:text-white">
          <ArrowLeft />
        </Button>
        <div className="flex flex-col items-center">
          <h1 className="text-2xl font-black tracking-tighter bg-gradient-to-br from-white to-slate-500 bg-clip-text text-transparent">LUDO ELITE</h1>
          <div className="flex gap-2">
            <Badge variant="outline" className="text-[10px] opacity-30 border-white/10 uppercase tracking-widest">PRO EDITION</Badge>
            {gameState.isTeamMode && (
              <Badge className="text-[10px] bg-[#2ECC71] text-white border-none uppercase tracking-widest px-2">TEAM MODE</Badge>
            )}
          </div>
        </div>
        <Button variant="ghost" size="icon" onClick={onReset} className="text-white/50 hover:text-white">
          <RotateCcw />
        </Button>
      </div>

      {/* Players Info */}
      <div className="w-full max-w-[540px] grid grid-cols-2 gap-4 mb-8 z-10">
        {gameState.players.map((player, idx) => {
          const isPartner = gameState.isTeamMode && (
            (gameState.currentPlayerIndex === 0 && idx === 2) ||
            (gameState.currentPlayerIndex === 2 && idx === 0) ||
            (gameState.currentPlayerIndex === 1 && idx === 3) ||
            (gameState.currentPlayerIndex === 3 && idx === 1)
          );

          return (
            <motion.div
              key={player.color}
              animate={gameState.currentPlayerIndex === idx ? { scale: 1.02, borderColor: COLOR_MAP[player.color] } : { scale: 1, borderColor: isPartner ? 'rgba(46, 204, 113, 0.3)' : 'rgba(255,255,255,0.1)' }}
              className={`p-3 rounded-2xl border bg-white/5 backdrop-blur-md flex items-center gap-3 transition-all ${
                gameState.currentPlayerIndex === idx ? 'shadow-[0_0_20px_rgba(255,255,255,0.1)]' : 'opacity-40'
              }`}
            >
              <div 
                className="w-8 h-8 rounded-full border-2 border-white/10" 
                style={{ backgroundColor: COLOR_MAP[player.color] }} 
              />
              <div className="flex flex-col">
                <span className="text-sm font-bold tracking-tight">{player.name}</span>
                <div className="flex items-center gap-1">
                  <span className="text-[10px] opacity-50 uppercase tracking-wider">{player.isAI ? 'Bot' : 'Player'}</span>
                  {gameState.isTeamMode && (
                    <span className="text-[10px] font-bold text-white/30">
                      {idx % 2 === 0 ? 'TEAM A' : 'TEAM B'}
                    </span>
                  )}
                </div>
              </div>
              {gameState.currentPlayerIndex === idx && (
                <motion.div 
                  layoutId="active-indicator"
                  className="ml-auto w-2 h-2 rounded-full bg-white shadow-[0_0_10px_white]"
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                />
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Board */}
      <div className="relative w-full max-w-[540px] mb-10 z-10">
        <LudoBoard 
          tokens={gameState.players.flatMap(p => p.tokens)}
          onTokenClick={onTokenClick}
          clickableTokenIds={clickableTokenIds}
        />
        
        <AnimatePresence>
          {gameState.status === 'finished' && (
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              className="absolute inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm rounded-lg"
            >
              <div className="text-center p-8 bg-slate-800 rounded-2xl shadow-2xl border-2 border-yellow-500">
                <Trophy className="mx-auto text-yellow-500 mb-4" size={64} />
                <h2 className="text-3xl font-bold mb-2">WINNER!</h2>
                <p className="text-xl mb-6" style={{ color: COLOR_MAP[gameState.winner!] }}>
                  {gameState.players.find(p => p.color === gameState.winner)?.name}
                </p>
                <Button onClick={onReset} className="w-full bg-yellow-600 hover:bg-yellow-700">
                  PLAY AGAIN
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Controls */}
      <div className="w-full max-w-[500px] flex flex-col items-center gap-6 z-10">
        <AnimatePresence mode="wait">
          {hint && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.9 }}
              className="bg-white/10 backdrop-blur-2xl p-4 rounded-2xl border border-white/20 text-xs font-medium text-center max-w-[300px] shadow-2xl relative"
            >
              <div className="absolute -top-2 left-1/2 -translate-x-1/2 bg-[#F1C40F] text-black text-[8px] font-black px-2 py-0.5 rounded-full">AI HINT</div>
              <Sparkles className="inline-block mr-2 text-[#F1C40F]" size={14} />
              {hint}
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex items-center gap-8">
          <div className="text-center">
            <p className="text-[10px] opacity-30 font-black tracking-widest mb-2">CURRENT TURN</p>
            <p className="font-black italic text-xl tracking-tighter" style={{ color: COLOR_MAP[currentPlayer.color] }}>
              {currentPlayer.name.toUpperCase()}
            </p>
          </div>
          
          <div className="relative">
            <Dice 
              value={gameState.diceValue}
              onRoll={onRoll}
              isRolling={gameState.isRolling}
              disabled={gameState.diceValue !== null || gameState.status === 'finished' || currentPlayer.isAI}
              color={COLOR_MAP[currentPlayer.color]}
            />
            {gameState.diceValue !== null && !gameState.isRolling && !currentPlayer.isAI && (
              <motion.button
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                onClick={handleGetHint}
                disabled={isGettingHint}
                className="absolute -top-4 -right-4 w-12 h-12 rounded-full bg-gradient-to-br from-[#F1C40F] to-[#D4AC0D] text-black shadow-xl flex items-center justify-center hover:scale-110 active:scale-90 transition-all border-4 border-[#0A0A0C]"
              >
                <Sparkles size={20} className={isGettingHint ? 'animate-spin' : ''} />
              </motion.button>
            )}
          </div>
        </div>

        {gameState.diceValue !== null && !gameState.isRolling && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-sm font-medium text-yellow-400"
          >
            {clickableTokenIds.length > 0 
              ? "Select a token to move" 
              : "No valid moves! Skipping turn..."}
          </motion.p>
        )}
      </div>
    </div>
  );
};
