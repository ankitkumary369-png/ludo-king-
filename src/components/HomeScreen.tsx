import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Slider } from '@/components/ui/slider';
import { Users, Globe, Settings, Trophy, Play, User, Bot, LogIn, LogOut } from 'lucide-react';
import { useAuth } from '@/src/contexts/AuthContext';

interface HomeScreenProps {
  onStartLocal: (playerCount: number, aiCount: number, isTeamMode: boolean) => void;
  onStartOnline: () => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ onStartLocal, onStartOnline }) => {
  const [showSetup, setShowSetup] = useState(false);
  const [playerCount, setPlayerCount] = useState(4);
  const [aiCount, setAiCount] = useState(0);
  const [isTeamMode, setIsTeamMode] = useState(false);
  const { user, signInWithGoogle, logout } = useAuth();

  return (
    <div className="min-h-screen bg-[#0A0A0C] text-white p-6 flex flex-col items-center justify-center relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/5 rounded-full blur-[120px] pointer-events-none" />

      {/* User Profile Header */}
      <div className="absolute top-6 right-6 flex items-center gap-4 z-20">
        {user ? (
          <div className="flex items-center gap-3 bg-white/5 backdrop-blur-xl p-2 pr-4 rounded-full border border-white/10 shadow-xl">
            <img 
              src={user.photoURL || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.uid}`} 
              alt="Profile" 
              className="w-8 h-8 rounded-full border border-white/20"
              referrerPolicy="no-referrer"
            />
            <span className="text-sm font-bold tracking-tight">{user.displayName}</span>
            <Button variant="ghost" size="icon" className="h-8 w-8 text-white/40 hover:text-white" onClick={logout}>
              <LogOut size={16} />
            </Button>
          </div>
        ) : (
          <Button 
            variant="outline" 
            className="rounded-full border-white/10 bg-white/5 text-white hover:bg-white/10 backdrop-blur-md"
            onClick={signInWithGoogle}
          >
            <LogIn className="mr-2" size={18} /> LOGIN
          </Button>
        )}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md space-y-12 z-10"
      >
        <div className="text-center space-y-4">
          <motion.h1 
            animate={{ scale: [0.95, 1, 0.95] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="text-7xl font-black tracking-tighter italic bg-gradient-to-br from-white via-white to-slate-600 bg-clip-text text-transparent drop-shadow-2xl"
          >
            LUDO ELITE
          </motion.h1>
          <p className="text-white/40 font-bold uppercase tracking-[0.3em] text-[10px]">The Professional Board Experience</p>
        </div>

        <div className="grid gap-6">
          <Card className="bg-white/5 border-white/10 p-1 overflow-hidden rounded-3xl shadow-2xl backdrop-blur-sm">
            <Button 
              onClick={() => setShowSetup(true)}
              className="w-full h-24 bg-gradient-to-r from-[#FF4B5C] to-[#FF4B5C]/80 hover:scale-[1.02] active:scale-[0.98] text-white border-none text-2xl font-black italic tracking-tighter flex items-center justify-between px-10 group transition-all rounded-2xl"
            >
              <div className="flex items-center gap-5">
                <Users size={40} strokeWidth={2.5} />
                <span>PLAY LOCAL</span>
              </div>
              <Play size={32} fill="currentColor" className="opacity-0 group-hover:opacity-100 transition-all translate-x-4 group-hover:translate-x-0" />
            </Button>
          </Card>

          <Card className="bg-white/5 border-white/10 p-1 overflow-hidden rounded-3xl shadow-2xl backdrop-blur-sm">
            <Button 
              onClick={onStartOnline}
              className="w-full h-24 bg-gradient-to-r from-[#3498DB] to-[#3498DB]/80 hover:scale-[1.02] active:scale-[0.98] text-white border-none text-2xl font-black italic tracking-tighter flex items-center justify-between px-10 group transition-all rounded-2xl"
            >
              <div className="flex items-center gap-5">
                <Globe size={40} strokeWidth={2.5} />
                <span>PLAY ONLINE</span>
              </div>
              <Play size={32} fill="currentColor" className="opacity-0 group-hover:opacity-100 transition-all translate-x-4 group-hover:translate-x-0" />
            </Button>
          </Card>
        </div>

        <div className="grid grid-cols-2 gap-6">
          <Button variant="outline" className="h-20 border-white/10 bg-white/5 text-white hover:bg-white/10 rounded-2xl font-bold tracking-tight">
            <Trophy className="mr-3 text-yellow-500" size={24} /> LEADERBOARD
          </Button>
          <Button variant="outline" className="h-20 border-white/10 bg-white/5 text-white hover:bg-white/10 rounded-2xl font-bold tracking-tight">
            <Settings className="mr-3 text-slate-400" size={24} /> SETTINGS
          </Button>
        </div>

        <div className="pt-12 flex justify-center gap-10 opacity-20">
          <div className="w-10 h-10 rounded-full bg-[#FF4B5C] shadow-[0_0_20px_#FF4B5C]" />
          <div className="w-10 h-10 rounded-full bg-[#2ECC71] shadow-[0_0_20px_#2ECC71]" />
          <div className="w-10 h-10 rounded-full bg-[#F1C40F] shadow-[0_0_20px_#F1C40F]" />
          <div className="w-10 h-10 rounded-full bg-[#3498DB] shadow-[0_0_20px_#3498DB]" />
        </div>
      </motion.div>

      <Dialog open={showSetup} onOpenChange={setShowSetup}>
        <DialogContent className="bg-[#16161A] border-white/10 text-white sm:max-w-md rounded-[2rem] overflow-hidden">
          <DialogHeader>
            <DialogTitle className="text-3xl font-black italic tracking-tighter">GAME SETUP</DialogTitle>
            <DialogDescription className="text-white/40 font-medium uppercase tracking-widest text-[10px]">
              Configure your elite session
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-8 py-6">
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm font-bold tracking-tight">TOTAL PLAYERS</span>
                <span className="text-xl font-black italic text-[#FF4B5C]">{playerCount}</span>
              </div>
              <Slider 
                value={[playerCount]} 
                onValueChange={(v) => {
                  setPlayerCount(v[0]);
                  if (aiCount >= v[0]) setAiCount(v[0] - 1);
                  if (v[0] !== 4) setIsTeamMode(false);
                }} 
                min={2} 
                max={4} 
                step={1}
                className="py-2"
              />
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm font-bold tracking-tight">AI BOTS</span>
                <span className="text-xl font-black italic text-[#3498DB]">{aiCount}</span>
              </div>
              <Slider 
                value={[aiCount]} 
                onValueChange={(v) => setAiCount(v[0])} 
                min={0} 
                max={playerCount - 1} 
                step={1}
                className="py-2"
              />
            </div>

            <div className={`flex items-center justify-between p-4 rounded-2xl border transition-all ${playerCount === 4 ? 'bg-white/5 border-white/10' : 'bg-white/5 border-white/5 opacity-30 cursor-not-allowed'}`}>
              <div className="flex flex-col">
                <span className="text-sm font-bold tracking-tight">TEAM MODE (2v2)</span>
                <span className="text-[10px] opacity-40 uppercase tracking-widest">Partners share victory</span>
              </div>
              <Button 
                variant={isTeamMode ? "default" : "outline"}
                onClick={() => setIsTeamMode(!isTeamMode)}
                disabled={playerCount !== 4}
                className={`rounded-full px-6 transition-all ${isTeamMode ? 'bg-[#2ECC71] hover:bg-[#2ECC71]/80 text-white' : 'border-white/10 text-white/50'}`}
              >
                {isTeamMode ? 'ENABLED' : 'DISABLED'}
              </Button>
            </div>
          </div>

          <Button 
            className="w-full h-16 bg-white text-black hover:bg-white/90 rounded-2xl font-black italic tracking-tighter text-xl"
            onClick={() => {
              onStartLocal(playerCount, aiCount, isTeamMode);
              setShowSetup(false);
            }}
          >
            START SESSION
          </Button>
        </DialogContent>
      </Dialog>
    </div>
  );
};
