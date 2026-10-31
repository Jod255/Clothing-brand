"use client";

import { create } from "zustand";

/** Open/closed state for the overlays any component can trigger. */
interface UIState {
  cartOpen: boolean;
  menuOpen: boolean;
  privateAccessOpen: boolean;
  setCartOpen: (open: boolean) => void;
  setMenuOpen: (open: boolean) => void;
  setPrivateAccessOpen: (open: boolean) => void;
}

export const useUI = create<UIState>()((set) => ({
  cartOpen: false,
  menuOpen: false,
  privateAccessOpen: false,
  setCartOpen: (cartOpen) => set({ cartOpen, menuOpen: false }),
  setMenuOpen: (menuOpen) => set({ menuOpen }),
  setPrivateAccessOpen: (privateAccessOpen) => set({ privateAccessOpen, menuOpen: false }),
}));
