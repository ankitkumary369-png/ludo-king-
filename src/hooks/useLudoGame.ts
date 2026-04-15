import { useState, useCallback, useEffect } from 'react';
import { GameState, PlayerColor, Token, Player } from '@/src/types';
import { START_POSITIONS, SAFE_POSITIONS, getAbsolutePosition, isSafePosition } from '@/src/constants';
import { sounds } from '@/src/lib/sounds';

const INITIAL_TOKENS = (color: PlayerColor): Token[] => 
  Array.from({ length: 4 }).map((_, i) => ({
    id: i + (color === 'red' ? 0 : color === 'green' ? 4 : color === 'yellow' ? 8 : 12),
    playerColor: color,
    position: -1,
    isHome: true,
    isFinished: false,
  }));

const INITIAL_PLAYERS: Player[] = [
  { color: 'red', name: 'Player 1', tokens: INITIAL_TOKENS('red'), isAI: false },
  { color: 'green', name: 'Player 2', tokens: INITIAL_TOKENS('green'), isAI: false },
  { color: 'yellow', name: 'Player 3', tokens: INITIAL_TOKENS('yellow'), isAI: false },
  { color: 'blue', name: 'Player 4', tokens: INITIAL_TOKENS('blue'), isAI: false },
];

export const useLudoGame = () => {
  const [gameState, setGameState] = useState<GameState>({
    players: INITIAL_PLAYERS,
    currentPlayerIndex: 0,
    diceValue: null,
    isRolling: false,
    status: 'waiting',
    winner: null,
    lastRollWasSix: false,
    consecutiveSixes: 0,
    isTeamMode: false,
  });

  const [clickableTokenIds, setClickableTokenIds] = useState<number[]>([]);

  const currentPlayer = gameState.players[gameState.currentPlayerIndex];

  const getPartnerIndex = (index: number) => {
    if (!gameState.isTeamMode) return -1;
    // Red(0)-Yellow(2) and Green(1)-Blue(3)
    return (index + 2) % 4;
  };

  const rollDice = useCallback(() => {
    if (gameState.isRolling || gameState.diceValue !== null) return;

    setGameState(prev => ({ ...prev, isRolling: true }));
    sounds.roll();

    setTimeout(() => {
      const value = Math.floor(Math.random() * 6) + 1;
      setGameState(prev => {
        const newConsecutiveSixes = value === 6 ? prev.consecutiveSixes + 1 : 0;
        
        if (newConsecutiveSixes === 3) {
          return {
            ...prev,
            diceValue: value,
            isRolling: false,
            consecutiveSixes: 0,
            lastRollWasSix: false,
          };
        }

        return {
          ...prev,
          diceValue: value,
          isRolling: false,
          consecutiveSixes: newConsecutiveSixes,
          lastRollWasSix: value === 6,
        };
      });
    }, 800);
  }, [gameState.isRolling, gameState.diceValue]);

  const getValidMoves = useCallback((dice: number, playerIndex: number) => {
    const player = gameState.players[playerIndex];
    return player.tokens.filter(token => {
      if (token.isFinished) return false;
      if (token.isHome) return dice === 6;
      const newPos = token.position + dice;
      return newPos <= 57;
    }).map(t => t.id);
  }, [gameState.players]);

  useEffect(() => {
    if (gameState.diceValue !== null && !gameState.isRolling) {
      let validIds = getValidMoves(gameState.diceValue, gameState.currentPlayerIndex);
      
      // Team Mode: If current player has no moves but partner does, allow moving partner tokens?
      // Actually, standard Ludo Team Mode: if you finish, you can move your partner's tokens.
      const partnerIdx = getPartnerIndex(gameState.currentPlayerIndex);
      if (validIds.length === 0 && partnerIdx !== -1 && gameState.players[gameState.currentPlayerIndex].tokens.every(t => t.isFinished)) {
        validIds = getValidMoves(gameState.diceValue, partnerIdx);
      }

      if (validIds.length === 0 || gameState.consecutiveSixes === 3) {
        setTimeout(() => nextTurn(), 1000);
      } else {
        setClickableTokenIds(validIds);
      }
    }
  }, [gameState.diceValue, gameState.isRolling]);

  const nextTurn = useCallback(() => {
    setGameState(prev => {
      let nextIdx = (prev.currentPlayerIndex + 1) % prev.players.length;
      // Skip players who finished (unless team mode and partner still playing)
      if (!prev.isTeamMode) {
        while (prev.players[nextIdx].tokens.every(t => t.isFinished) && nextIdx !== prev.currentPlayerIndex) {
          nextIdx = (nextIdx + 1) % prev.players.length;
        }
      }
      return {
        ...prev,
        currentPlayerIndex: nextIdx,
        diceValue: null,
        consecutiveSixes: 0,
      };
    });
    setClickableTokenIds([]);
  }, []);

  const moveToken = useCallback((tokenId: number) => {
    if (gameState.diceValue === null) return;

    const dice = gameState.diceValue;
    let gotExtraTurn = dice === 6;

    setGameState(prev => {
      const newPlayers = prev.players.map(player => {
        const tokenIndex = player.tokens.findIndex(t => t.id === tokenId);
        if (tokenIndex === -1) return player;

        const newToken = { ...player.tokens[tokenIndex] };
        let newPos = newToken.position;

        if (newToken.isHome) {
          newPos = START_POSITIONS[newToken.playerColor];
          newToken.isHome = false;
        } else {
          newPos += dice;
        }

        if (newPos === 57) {
          newToken.isFinished = true;
          gotExtraTurn = true;
        }

        newToken.position = newPos;
        const updatedTokens = [...player.tokens];
        updatedTokens[tokenIndex] = newToken;
        
        if (newToken.isFinished) sounds.home();
        else sounds.move();

        return { ...player, tokens: updatedTokens };
      });

      // Collision Detection
      const movingToken = newPlayers.flatMap(p => p.tokens).find(t => t.id === tokenId)!;
      const movingPlayerIdx = newPlayers.findIndex(p => p.tokens.some(t => t.id === tokenId));
      
      if (!movingToken.isFinished && movingToken.position < 52 && !isSafePosition(movingToken.playerColor, movingToken.position)) {
        const absPos = getAbsolutePosition(movingToken.playerColor, movingToken.position);
        const partnerIdx = getPartnerIndex(movingPlayerIdx);

        newPlayers.forEach((player, pIdx) => {
          if (pIdx === movingPlayerIdx || pIdx === partnerIdx) return;
          
          player.tokens.forEach((t, tIdx) => {
            if (t.isHome || t.isFinished || t.position >= 52) return;
            const otherAbsPos = getAbsolutePosition(t.playerColor, t.position);
            if (absPos === otherAbsPos) {
              player.tokens[tIdx] = { ...t, position: -1, isHome: true };
              gotExtraTurn = true;
              sounds.kill();
            }
          });
        });
      }

      // Check for winner
      let winner = null;
      if (prev.isTeamMode) {
        const teamA = [newPlayers[0], newPlayers[2]];
        const teamB = [newPlayers[1], newPlayers[3]];
        if (teamA.every(p => p.tokens.every(t => t.isFinished))) winner = 'red'; // Team A wins
        if (teamB.every(p => p.tokens.every(t => t.isFinished))) winner = 'green'; // Team B wins
      } else {
        winner = newPlayers.find(p => p.tokens.every(t => t.isFinished))?.color || null;
      }

      if (winner) sounds.win();

      return {
        ...prev,
        players: newPlayers,
        diceValue: null,
        status: winner ? 'finished' : 'playing',
        winner,
      };
    });

    if (!gotExtraTurn) {
      nextTurn();
    } else {
      setGameState(prev => ({ ...prev, diceValue: null }));
      setClickableTokenIds([]);
    }
  }, [gameState.diceValue, nextTurn]);

  // Advanced AI Heuristics
  const getBestAIMove = (validIds: number[], dice: number, playerIdx: number) => {
    const player = gameState.players[playerIdx];
    if (player.aiDifficulty === 'easy') {
      return validIds[Math.floor(Math.random() * validIds.length)];
    }

    // Advanced Heuristics
    let bestMoveId = validIds[0];
    let maxScore = -1000;

    validIds.forEach(id => {
      const token = player.tokens.find(t => t.id === id)!;
      let score = 0;

      // 1. Priority: Kill opponent
      const newPos = token.isHome ? START_POSITIONS[token.playerColor] : token.position + dice;
      if (newPos < 52 && !isSafePosition(token.playerColor, newPos)) {
        const absPos = getAbsolutePosition(token.playerColor, newPos);
        const partnerIdx = getPartnerIndex(playerIdx);
        
        gameState.players.forEach((p, pIdx) => {
          if (pIdx === playerIdx || pIdx === partnerIdx) return;
          if (p.tokens.some(t => !t.isHome && !t.isFinished && t.position < 52 && getAbsolutePosition(t.playerColor, t.position) === absPos)) {
            score += 100;
          }
        });
      }

      // 2. Priority: Reach home
      if (newPos === 57) score += 80;

      // 3. Priority: Enter board
      if (token.isHome && dice === 6) score += 50;

      // 4. Priority: Move to safe spot
      if (isSafePosition(token.playerColor, newPos)) score += 30;

      // 5. Priority: Progress (prefer tokens closer to home)
      score += newPos;

      // 6. Risk: Avoid being killed (if current pos is unsafe)
      // (Simplified: prefer moving tokens that are in danger)

      if (score > maxScore) {
        maxScore = score;
        bestMoveId = id;
      }
    });

    return bestMoveId;
  };

  // AI Loop
  useEffect(() => {
    if (currentPlayer.isAI && gameState.diceValue === null && !gameState.isRolling && gameState.status === 'playing') {
      setTimeout(() => rollDice(), 1000);
    }
    
    if (currentPlayer.isAI && gameState.diceValue !== null && !gameState.isRolling) {
      let validIds = getValidMoves(gameState.diceValue, gameState.currentPlayerIndex);
      const partnerIdx = getPartnerIndex(gameState.currentPlayerIndex);
      
      if (validIds.length === 0 && partnerIdx !== -1 && gameState.players[gameState.currentPlayerIndex].tokens.every(t => t.isFinished)) {
        validIds = getValidMoves(gameState.diceValue, partnerIdx);
      }

      if (validIds.length > 0) {
        const bestId = getBestAIMove(validIds, gameState.diceValue, validIds[0] < 4 ? 0 : validIds[0] < 8 ? 1 : validIds[0] < 12 ? 2 : 3);
        setTimeout(() => moveToken(bestId), 1000);
      }
    }
  }, [gameState.currentPlayerIndex, gameState.diceValue, gameState.isRolling, gameState.status]);

  const startGame = (playerCount: number, aiCount: number, isTeamMode: boolean = false) => {
    const players: Player[] = INITIAL_PLAYERS.slice(0, playerCount).map((p, i) => ({
      ...p,
      isAI: i >= (playerCount - aiCount),
      aiDifficulty: 'advanced',
    }));

    setGameState(prev => ({
      ...prev,
      players,
      status: 'playing',
      currentPlayerIndex: 0,
      diceValue: null,
      isTeamMode,
    }));
  };

  return {
    gameState,
    rollDice,
    moveToken,
    startGame,
    clickableTokenIds,
  };
};
