import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import { products } from "../data/products";

export interface CartItem {
  productId: string;
  quantity: number;
}

interface CartContextValue {
  items: CartItem[];
  addToCart: (productId: string) => void;
  removeFromCart: (productId: string) => void;
  increment: (productId: string) => void;
  decrement: (productId: string) => void;
  clearCart: () => void;
  isInCart: (productId: string) => boolean;
  getQuantity: (productId: string) => number;
  cartCount: number;
  subtotal: number;
  tax: number;
  shipping: number;
  grandTotal: number;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem("unichem_cart");
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("unichem_cart", JSON.stringify(items));
  }, [items]);

  const addToCart = (productId: string) => {
    setItems((prev) => {
      if (prev.find((i) => i.productId === productId)) return prev;
      return [...prev, { productId, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: string) => {
    setItems((prev) => prev.filter((i) => i.productId !== productId));
  };

  const increment = (productId: string) => {
    setItems((prev) => prev.map((i) => (i.productId === productId ? { ...i, quantity: i.quantity + 1 } : i)));
  };

  const decrement = (productId: string) => {
    setItems((prev) =>
      prev
        .map((i) => (i.productId === productId ? { ...i, quantity: Math.max(0, i.quantity - 1) } : i))
        .filter((i) => i.quantity > 0)
    );
  };

  const clearCart = () => setItems([]);

  const isInCart = (productId: string) => items.some((i) => i.productId === productId);
  const getQuantity = (productId: string) => items.find((i) => i.productId === productId)?.quantity ?? 0;
  const cartCount = items.reduce((sum, i) => sum + i.quantity, 0);

  const productMap = new Map(products.map((p) => [p.id, p]));
  const subtotal = items.reduce((sum, i) => {
    const product = productMap.get(i.productId);
    if (!product) return sum;
    return sum + product.price * i.quantity;
  }, 0);
  const tax = Math.round(subtotal * 0.08);
  const shipping = subtotal > 500 ? 0 : subtotal > 0 ? 25 : 0;
  const grandTotal = subtotal + tax + shipping;

  return (
    <CartContext.Provider
      value={{ items, addToCart, removeFromCart, increment, decrement, clearCart, isInCart, getQuantity, cartCount, subtotal, tax, shipping, grandTotal }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
