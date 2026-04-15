import React from 'react';
import { motion } from 'motion/react';
import { PlayerColor } from '@/src/types';
import { COLOR_MAP } from '@/src/constants';

interface TokenProps {
  color: PlayerColor;
  onClick?: () => void;
  isClickable?: boolean;
  size?: number;
}

export const Token: React.FC<TokenProps> = ({ color, onClick, isClickable, size = 24 }) => {
  return (
    <motion.div
      whileHover={isClickable ? { scale: 1.2 } : {}}
      whileTap={isClickable ? { scale: 0.9 } : {}}
      onClick={isClickable ? onClick : undefined}
      className={`relative cursor-pointer flex items-center justify-center rounded-full shadow-lg border-2 border-white`}
      style={{
        backgroundColor: COLOR_MAP[color],
        width: size,
        height: size,
        zIndex: 10,
      }}
    >
      <div className="w-1/2 h-1/2 rounded-full bg-white/30" />
      {isClickable && (
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="absolute inset-0 rounded-full border-2 border-white/50"
        />
      )}
    </motion.div>
  );
};
