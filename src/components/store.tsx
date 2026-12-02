"use client";
import { createContext, useContext, useMemo, useState, ReactNode } from "react";
import { MENU } from "@/lib/data";

type Ctx = {
  basket: Record<string, number>;
  add: (id: string) => void;
  remove: (id: string) => void;
  clear: () => void;
  count: number;
  total: number;
  open: boolean;
  setOpen: (v: boolean) => void;
  lastAdded: string | null;
};

const BasketCtx = createContext<Ctx | null>(null);

export function BasketProvider({ children }: { children: ReactNode }) {
  const [basket, setBasket] = useState<Record<string, number>>({});
  const [open, setOpen] = useState(false);
  const [lastAdded, setLastAdded] = useState<string | null>(null);

  const value = useMemo<Ctx>(() => {
    const count = Object.values(basket).reduce((a, b) => a + b, 0);
    const total = Object.entries(basket).reduce((a, [id, q]) => a + (MENU.find((m) => m.id === id)?.price ?? 0) * q, 0);
    return {
      basket,
      count,
      total,
      open,
      setOpen,
      lastAdded,
      add: (id) => {
        setBasket((b) => ({ ...b, [id]: (b[id] ?? 0) + 1 }));
        setLastAdded(id + ":" + Date.now());
      },
      remove: (id) =>
        setBasket((b) => {
          const n = { ...b };
          if ((n[id] ?? 0) <= 1) delete n[id];
          else n[id] -= 1;
          return n;
        }),
      clear: () => setBasket({}),
    };
  }, [basket, open, lastAdded]);

  return <BasketCtx.Provider value={value}>{children}</BasketCtx.Provider>;
}

export const useBasket = () => {
  const c = useContext(BasketCtx);
  if (!c) throw new Error("useBasket outside provider");
  return c;
};
