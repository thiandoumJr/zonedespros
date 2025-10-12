// Create a simple context or use Zustand
import { create } from 'zustand';

export const useStore = create((set) => ({
  selectedBoutique: null,
  setSelectedBoutique: (boutique) => set({ selectedBoutique: boutique })
}));