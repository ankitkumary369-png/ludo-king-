import React from 'react';
import { motion } from 'motion/react';
import { Dice1, Dice2, Dice3, Dice4, Dice5, Dice6 } from 'lucide-react';

interface DiceProps {
  value: number | null;
  onRoll: () => void;
  isRolling: boolean;
  disabled: boolean;
  color?: string;
}

export const Dice: React.FC<DiceProps> = ({ value, onRoll, isRolling, disabled, color = '#FFFFFF' }) => {
  const DiceIcon = [Dice1, Dice2, Dice3, Dice4, Dice5, Dice6][(value || 1) - 1];

  return (
    <motion.button
      whileHover={!disabled ? { scale: 1.1 } : {}}
      whileTap={!disabled ? { scale: 0.9 } : {}}
      onClick={onRoll}
      disabled={disabled}
      className={`relative p-4 rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.3)] transition-all ${
        disabled ? 'opacity-50 grayscale cursor-not-allowed' : 'cursor-pointer'
      }`}
      style={{
        backgroundColor: '#FFFFFF',
        color: '#000000',
      }}
      animate={isRolling ? { rotate: [0, 90, 180, 270, 360], scale: [1, 1.2, 1] } : {}}
      transition={isRolling ? { repeat: Infinity, duration: 0.3 } : {}}
    >
      <DiceIcon size={48} strokeWidth={3} />
      {isRolling && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/5 rounded-2xl">
          <motion.div
            animate={{ opacity: [0, 1, 0] }}
            transition={{ repeat: Infinity, duration: 0.2 }}
            className="text-black font-black text-xl"
          >
            ?
          </motion.div>
        </div>
      )}
    </motion.button>
  );
};
