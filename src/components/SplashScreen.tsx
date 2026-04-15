import React from 'react';
import { motion } from 'motion/react';

export const SplashScreen: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  React.useEffect(() => {
    const timer = setTimeout(onComplete, 2500);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center text-white overflow-hidden">
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 100, damping: 15 }}
        className="relative w-32 h-32 mb-8"
      >
        <div className="absolute inset-0 grid grid-cols-2 grid-rows-2 gap-1 rotate-45">
          <div className="bg-red-500 rounded-sm" />
          <div className="bg-green-500 rounded-sm" />
          <div className="bg-blue-500 rounded-sm" />
          <div className="bg-yellow-500 rounded-sm" />
        </div>
      </motion.div>
      
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="text-4xl font-black tracking-tighter mb-2"
      >
        LUDO MASTER
      </motion.h1>
      
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: 200 }}
        transition={{ delay: 1, duration: 1 }}
        className="h-1 bg-gradient-to-r from-red-500 via-green-500 to-blue-500 rounded-full"
      />
      
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.5 }}
        transition={{ delay: 1.5 }}
        className="mt-4 text-xs font-medium tracking-widest uppercase"
      >
        LOADING EXPERIENCE
      </motion.p>
    </div>
  );
};
