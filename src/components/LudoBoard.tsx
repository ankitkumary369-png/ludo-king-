import React from 'react';
import { PlayerColor, Token as TokenType } from '@/src/types';
import { BOARD_SIZE, COLOR_MAP, PATH_COORDINATES, FINAL_PATH_COORDINATES, HOME_TOKEN_COORDINATES, SAFE_POSITIONS } from '@/src/constants';
import { Token } from './Token';
import { Star } from 'lucide-react';
import { motion } from 'motion/react';

interface LudoBoardProps {
  tokens: TokenType[];
  onTokenClick: (token: TokenType) => void;
  clickableTokenIds: number[];
}

export const LudoBoard: React.FC<LudoBoardProps> = ({ tokens, onTokenClick, clickableTokenIds }) => {
  const renderCell = (row: number, col: number) => {
    // Determine cell type and color
    let bgColor = 'white';
    let content = null;

    // Home areas
    if (row < 6 && col < 6) bgColor = 'rgba(46, 204, 113, 0.1)'; // Green home tint
    if (row < 6 && col > 8) bgColor = 'rgba(241, 196, 15, 0.1)'; // Yellow home tint
    if (row > 8 && col < 6) bgColor = 'rgba(255, 75, 92, 0.1)'; // Red home tint
    if (row > 8 && col > 8) bgColor = 'rgba(52, 152, 219, 0.1)'; // Blue home tint

    // Path coloring
    const pathIndex = Object.entries(PATH_COORDINATES).find(
      ([_, coords]) => coords[0] === row && coords[1] === col
    )?.[0];

    let background = bgColor;

    if (pathIndex !== undefined) {
      const idx = parseInt(pathIndex);
      let pathColor = '';
      if (idx === 0) pathColor = COLOR_MAP.red;
      if (idx === 13) pathColor = COLOR_MAP.green;
      if (idx === 26) pathColor = COLOR_MAP.yellow;
      if (idx === 39) pathColor = COLOR_MAP.blue;
      
      if (pathColor) {
        background = `linear-gradient(135deg, ${pathColor} 0%, ${pathColor}CC 100%)`;
      }

      if (SAFE_POSITIONS.includes(idx)) {
        content = (
          <div className="relative flex items-center justify-center">
            <motion.div 
              animate={{ opacity: [0.2, 0.5, 0.2] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="absolute inset-0 bg-white/30 blur-sm rounded-full" 
            />
            <Star className="text-white drop-shadow-[0_0_5px_rgba(255,255,255,0.8)] relative z-10" size={14} fill="white" />
          </div>
        );
      }
    }

    // Final paths
    Object.entries(FINAL_PATH_COORDINATES).forEach(([color, coords]) => {
      if (Object.values(coords).some(c => c[0] === row && c[1] === col)) {
        const baseColor = COLOR_MAP[color as PlayerColor];
        background = `linear-gradient(135deg, ${baseColor} 0%, ${baseColor}99 100%)`;
      }
    });

    // Center area
    if (row >= 6 && row <= 8 && col >= 6 && col <= 8) {
      background = '#212126'; // Panel color
      if (row === 7 && col === 7) content = <span className="text-[10px] text-white font-black tracking-widest opacity-80">HOME</span>;
    }

    // Find tokens in this cell
    const tokensInCell = tokens.filter(t => {
      if (t.isFinished) return false;
      if (t.isHome) {
        const homeCoords = HOME_TOKEN_COORDINATES[t.playerColor][t.id % 4];
        return homeCoords[0] === row && homeCoords[1] === col;
      }
      const coords = t.position >= 52 
        ? FINAL_PATH_COORDINATES[t.playerColor][t.position]
        : PATH_COORDINATES[t.position];
      return coords && coords[0] === row && coords[1] === col;
    });

    return (
      <div
        key={`${row}-${col}`}
        className="relative border-[0.5px] border-white/5 flex items-center justify-center overflow-visible"
        style={{ background }}
      >
        {content}
        <div className="absolute inset-0 flex flex-wrap items-center justify-center gap-0.5 p-0.5 pointer-events-none">
          {tokensInCell.map(token => (
            <div key={token.id} className="pointer-events-auto">
              <Token
                color={token.playerColor}
                size={18}
                isClickable={clickableTokenIds.includes(token.id)}
                onClick={() => onTokenClick(token)}
              />
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="aspect-square w-full max-w-[540px] mx-auto bg-slate-950 shadow-[0_40px_100px_rgba(0,0,0,0.5)] rounded-xl overflow-hidden grid grid-cols-15 grid-rows-15 border-4 border-black">
      {Array.from({ length: BOARD_SIZE }).map((_, row) =>
        Array.from({ length: BOARD_SIZE }).map((_, col) => renderCell(row, col))
      )}
    </div>
  );
};
