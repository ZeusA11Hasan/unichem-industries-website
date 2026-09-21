import { createContext, useContext, useState, useEffect, type ReactNode } from "react";

interface WishlistContextValue {
  ids: string[];
  toggle: (id: string) => void;
  isInWishlist: (id: string) => boolean;
  count: number;
  clear: () => void;
}

const WishlistContext = createContext<WishlistContextValue | null>(null);

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [ids, setIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem("unichem_wishlist");
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("unichem_wishlist", JSON.stringify(ids));
  }, [ids]);

  const toggle = (id: string) => {
    setIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const isInWishlist = (id: string) => ids.includes(id);
  const count = ids.length;
  const clear = () => setIds([]);

  return (
    <WishlistContext.Provider value={{ ids, toggle, isInWishlist, count, clear }}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error("useWishlist must be used within WishlistProvider");
  return ctx;
}
