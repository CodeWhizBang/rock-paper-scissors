import { create } from "zustand";

export const usePlayer = create((set) => ({
  move: "",
  score: 0,
  updateMove: (move) => set({ move: move }),
  increaseScore: () => set((state) => ({ score: state.score + 1 })),
}));

export const useCpu = create((set) => ({
  move: "",
  score: 0,
  updateMove: (move) => set({ move: move }),
  increaseScore: () => set((state) => ({ score: state.score + 1 })),
}));

export const useWinner = create((set) => ({
  winner: "...",
  updateWinner: (winner) => set({ winner: winner }),
}));
