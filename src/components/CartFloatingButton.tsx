import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag } from "lucide-react";
import { useCart } from "../context/CartContext";

type Props = {
  onOpen?: () => void;
  className?: string;
};

export default function CartFloatingButton({ onOpen, className = "" }: Props) {
  const { cartCount } = useCart();

  return (
    <motion.button
      whileTap={{ scale: 0.85 }}
      onClick={() => {
        onOpen?.();
        window.dispatchEvent(new CustomEvent("open-cart"));
      }}
      className={`fixed z-50 h-14 w-14 rounded-full bg-[#183fad] text-white shadow-lg flex items-center justify-center hover:bg-[#F1BF0A] transition-colors duration-300 ${className}`}
      style={{
        bottom: "max(1.5rem, env(safe-area-inset-bottom))",
        right: "max(1.5rem, env(safe-area-inset-right))",
      }}
      aria-label="Open cart"
    >
      <ShoppingBag className="h-6 w-6" />
      <AnimatePresence>
        {cartCount > 0 && (
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            key="cart-badge"
            className="absolute -top-1 -right-1 h-5 min-w-[20px] flex items-center justify-center rounded-full bg-[#F1BF0A] text-[#090909] text-xs font-bold px-1"
          >
            {cartCount}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
}
