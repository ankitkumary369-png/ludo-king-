import { PlayerColor } from './types';

export const BOARD_SIZE = 15;

export const SAFE_POSITIONS = [0, 8, 13, 21, 26, 34, 39, 47];

export const START_POSITIONS: Record<PlayerColor, number> = {
  red: 0,
  green: 13,
  yellow: 26,
  blue: 39,
};

// Map path index (0-51) to [row, col] (0-14)
export const PATH_COORDINATES: Record<number, [number, number]> = {
  // Red path (starts bottom-left area, but path starts at row 6, col 1)
  0: [6, 1], 1: [6, 2], 2: [6, 3], 3: [6, 4], 4: [6, 5],
  5: [5, 6], 6: [4, 6], 7: [3, 6], 8: [2, 6], 9: [1, 6], 10: [0, 6],
  11: [0, 7], 12: [0, 8],
  13: [1, 8], 14: [2, 8], 15: [3, 8], 16: [4, 8], 17: [5, 8],
  18: [6, 9], 19: [6, 10], 20: [6, 11], 21: [6, 12], 22: [6, 13], 23: [6, 14],
  24: [7, 14], 25: [8, 14],
  26: [8, 13], 27: [8, 12], 28: [8, 11], 29: [8, 10], 30: [8, 9],
  31: [9, 8], 32: [10, 8], 33: [11, 8], 34: [12, 8], 35: [13, 8], 36: [14, 8],
  37: [14, 7], 38: [14, 6],
  39: [13, 6], 40: [12, 6], 41: [11, 6], 42: [10, 6], 43: [9, 6],
  44: [8, 5], 45: [8, 4], 46: [8, 3], 47: [8, 2], 48: [8, 1], 49: [8, 0],
  50: [7, 0], 51: [6, 0],
};

// Final path coordinates (52-57) for each color
export const FINAL_PATH_COORDINATES: Record<PlayerColor, Record<number, [number, number]>> = {
  red: {
    52: [7, 1], 53: [7, 2], 54: [7, 3], 55: [7, 4], 56: [7, 5], 57: [7, 6],
  },
  green: {
    52: [1, 7], 53: [2, 7], 54: [3, 7], 55: [4, 7], 56: [5, 7], 57: [6, 7],
  },
  yellow: {
    52: [7, 13], 53: [7, 12], 54: [7, 11], 55: [7, 10], 56: [7, 9], 57: [7, 8],
  },
  blue: {
    52: [13, 7], 53: [12, 7], 54: [11, 7], 55: [10, 7], 56: [9, 7], 57: [8, 7],
  },
};

export const HOME_TOKEN_COORDINATES: Record<PlayerColor, [number, number][]> = {
  red: [[10, 2], [10, 3], [11, 2], [11, 3]],
  green: [[2, 2], [2, 3], [3, 2], [3, 3]],
  yellow: [[2, 10], [2, 11], [3, 10], [3, 11]],
  blue: [[10, 10], [10, 11], [11, 10], [11, 11]],
};

export const COLOR_MAP: Record<PlayerColor, string> = {
  red: '#FF4B5C',
  green: '#2ECC71',
  yellow: '#F1C40F',
  blue: '#3498DB',
};

export const getAbsolutePosition = (color: PlayerColor, relativePos: number): number => {
  if (relativePos < 0 || relativePos >= 52) return -1;
  const start = START_POSITIONS[color];
  return (start + relativePos) % 52;
};

export const isSafePosition = (color: PlayerColor, relativePos: number): boolean => {
  if (relativePos >= 52) return true; // Final path is safe
  const absolutePos = getAbsolutePosition(color, relativePos);
  return SAFE_POSITIONS.includes(absolutePos);
};
