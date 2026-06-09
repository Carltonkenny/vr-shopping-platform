import { create } from 'zustand'

export const useUiStore = create((set) => ({
  isCartOpen: false,
  selectedProductId: null,

  toggleCart: () => set((state) => ({ isCartOpen: !state.isCartOpen })),

  setSelectedProduct: (productId) => set({ selectedProductId: productId }),

  clearSelectedProduct: () => set({ selectedProductId: null }),
}))
