import axios from "axios";
import { Participant, GameState } from "./types";

const API_URL = "http://localhost:3001";

export const api = {
  getParticipants: async () => {
    const response = await axios.get<Participant[]>(`${API_URL}/participants`);
    return response.data;
  },

  updateParticipant: async (participant: Participant) => {
    const response = await axios.put(
      `${API_URL}/participants/${participant.id}`,
      participant
    );
    return response.data;
  },

  getGameState: async () => {
    const response = await axios.get<GameState>(`${API_URL}/gameState`);
    return response.data;
  },

  updateGameState: async (gameState: GameState) => {
    const response = await axios.put(`${API_URL}/gameState`, gameState);
    return response.data;
  },

  resetGame: async (initialParticipants: Participant[]) => {
    // Reset all participants
    for (const p of initialParticipants) {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { currentGiftId, ...rest } = p as any;
      await axios.put(`${API_URL}/participants/${p.id}`, {
        ...rest,
        isWorst: false,
        hasWon: false
      });
    }
    // Reset game state
    await axios.put(`${API_URL}/gameState`, {
      shuffled: true, // Always consider it "shuffled" / ready
      worstGiftId: null
    });
  }
};
