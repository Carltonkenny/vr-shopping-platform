import { create } from 'zustand'

export const useShopStore = create((set) => ({
  currentShopId: null,

  setCurrentShop: (shopId) => set({ currentShopId: shopId }),

  exitShop: () => set({ currentShopId: null }),
}))
