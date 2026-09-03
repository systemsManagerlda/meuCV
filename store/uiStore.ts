/* eslint-disable @typescript-eslint/no-explicit-any */
import { create } from 'zustand'

interface UIState {
  isSidebarOpen: boolean
  isDarkMode: boolean
  loadingOverlay: boolean
  modal: {
    isOpen: boolean
    type: string | null
    data: any
  }
  toggleSidebar: () => void
  toggleDarkMode: () => void
  setLoadingOverlay: (loading: boolean) => void
  openModal: (type: string, data?: any) => void
  closeModal: () => void
}

export const useUIStore = create<UIState>((set) => ({
  isSidebarOpen: true,
  isDarkMode: false,
  loadingOverlay: false,
  modal: {
    isOpen: false,
    type: null,
    data: null,
  },
  toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),
  toggleDarkMode: () => set((state) => ({ isDarkMode: !state.isDarkMode })),
  setLoadingOverlay: (loading: boolean) => set({ loadingOverlay: loading }),
  openModal: (type: string, data?: any) => set({ modal: { isOpen: true, type, data } }),
  closeModal: () => set({ modal: { isOpen: false, type: null, data: null } }),
}))