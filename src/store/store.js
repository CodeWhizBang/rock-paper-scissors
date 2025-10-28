import { create } from "zustand";

export const usePlayer = create((set) => ({
  move: "",
  score: 0,
  updateMove: (move) => set({ move: move }),
  increaseScore: () => set((state) => ({ score: state.score + 1 })),
  resetScore: () => set((state) => ({ score: (state.score = 0) })),
}));

export const useCpu = create((set) => ({
  move: "",
  score: 0,
  updateMove: (move) => set({ move: move }),
  increaseScore: () => set((state) => ({ score: state.score + 1 })),
  resetScore: () => set((state) => ({ score: (state.score = 0) })),
}));

export const useRoundWinner = create((set) => ({
  winner: "...",
  updateWinner: (winner) => set({ winner: winner }),
}));
export const useGameWinner = create((set) => ({
  winner: null,
  updateWinner: (winner) => set({ winner: winner }),
}));

export const useGameCondition = create((set) => ({
  running: true,
  updateRunning: (running) => set({ running: running }),
}));
