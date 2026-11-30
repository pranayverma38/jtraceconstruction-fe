"use client";
import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";

type Ctx = { isMenuOpen: boolean; toggleMenu: () => void; closeMenu: () => void };
const MenuCtx = createContext<Ctx>({ isMenuOpen: false, toggleMenu: () => {}, closeMenu: () => {} });
export const useMenu = () => useContext(MenuCtx);

export function MenuProvider({ children }: { children: ReactNode }) {
  const [isMenuOpen, setOpen] = useState(false);
  const toggleMenu = useCallback(() => setOpen((o) => !o), []);
  const closeMenu = useCallback(() => setOpen(false), []);
  const value = useMemo(() => ({ isMenuOpen, toggleMenu, closeMenu }), [isMenuOpen, toggleMenu, closeMenu]);
  return <MenuCtx.Provider value={value}>{children}</MenuCtx.Provider>;
}
