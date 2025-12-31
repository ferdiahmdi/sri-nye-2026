export interface Participant {
  id: number;
  name: string;
  gift: string;
  isWorst: boolean;
  hasWon?: boolean;
}

export interface GameState {
  shuffled: boolean;
  worstGiftId: number | null;
}

export type SpinMode = "PICK" | "WORST";
