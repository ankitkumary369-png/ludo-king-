import { GoogleGenAI } from "@google/genai";
import { GameState } from "@/src/types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export const getGeminiHint = async (gameState: GameState) => {
  const currentPlayer = gameState.players[gameState.currentPlayerIndex];
  const dice = gameState.diceValue;
  
  if (!dice) return "Roll the dice first!";

  const prompt = `
    You are a Ludo Grandmaster. Analyze the current game state and suggest the best move for ${currentPlayer.name} (${currentPlayer.color}) who just rolled a ${dice}.
    
    Game State:
    - Players: ${JSON.stringify(gameState.players.map(p => ({ color: p.color, tokens: p.tokens.map(t => ({ id: t.id, pos: t.position, home: t.isHome, finished: t.isFinished })) })))}
    - Current Turn: ${currentPlayer.color}
    - Dice Rolled: ${dice}
    - Team Mode: ${gameState.isTeamMode ? 'ON (Red+Yellow vs Green+Blue)' : 'OFF'}
    
    Rules to consider:
    1. Killing an opponent is high priority.
    2. Getting a token home is high priority.
    3. Moving a token into a safe spot is good.
    4. Moving tokens closer to home is good.
    
    Provide a concise one-sentence hint explaining which token ID to move and why.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
    });
    return response.text || "I'm thinking... try moving your most advanced token!";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "The AI is currently unavailable. Trust your instincts!";
  }
};
