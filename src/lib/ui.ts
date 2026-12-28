"use client";

import { create } from "zustand";

/** Open/closed state for the overlays any component can trigger. */
interface UIState {
  cartOpen: boolean;
  menuOpen: boolean;
  searchOpen: boolean;
  privateAccessOpen: boolean;
  setCartOpen: (open: boolean) => void;
  setMenuOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  setPrivateAccessOpen: (open: boolean) => void;
}

export const useUI = create<UIState>()((set) => ({
  cartOpen: false,
  menuOpen: false,
  searchOpen: false,
  privateAccessOpen: false,
  setCartOpen: (cartOpen) => set({ cartOpen, menuOpen: false }),
  setMenuOpen: (menuOpen) => set({ menuOpen }),
  setSearchOpen: (searchOpen) => set({ searchOpen, menuOpen: false }),
  setPrivateAccessOpen: (privateAccessOpen) => set({ privateAccessOpen, menuOpen: false }),
}));
