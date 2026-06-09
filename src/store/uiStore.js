import { create } from 'zustand'

export const useUiStore = create((set) => ({
  isCartOpen: false,
  selectedProduct: null,

  toggleCart: () => set((state) => ({ isCartOpen: !state.isCartOpen })),

  setSelectedProduct: (product) => set({ selectedProduct: product }),

  clearSelectedProduct: () => set({ selectedProduct: null }),
}))
