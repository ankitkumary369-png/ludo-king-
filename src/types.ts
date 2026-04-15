export type PlayerColor = 'red' | 'green' | 'yellow' | 'blue';
export type AIDifficulty = 'easy' | 'advanced' | 'smart';

export interface Token {
  id: number;
  playerColor: PlayerColor;
  position: number; // -1 for home, 0-51 for path, 52-57 for final path
  isHome: boolean;
  isFinished: boolean;
}

export interface Player {
  color: PlayerColor;
  name: string;
  tokens: Token[];
  isAI: boolean;
  aiDifficulty?: AIDifficulty;
}

export interface GameState {
  players: Player[];
  currentPlayerIndex: number;
  diceValue: number | null;
  isRolling: boolean;
  status: 'waiting' | 'playing' | 'finished';
  winner: PlayerColor | null;
  lastRollWasSix: boolean;
  consecutiveSixes: number;
  roomCode?: string;
  isTeamMode: boolean;
}
