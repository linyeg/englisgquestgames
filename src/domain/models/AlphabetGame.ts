export const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

export interface GameState {
  targetLetter: string;
  score: number;
  totalAttempts: number;
}