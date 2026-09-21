import { motion } from "framer-motion";
import { ShoppingCart } from "lucide-react";
import { useState, useCallback } from "react";
import { useCart } from "../context/CartContext";
import { showToast } from "./ui/Toast";

type Props = {
  productId: string;
  onCartOpen?: () => void;
};

export default function CartButton({ productId, onCartOpen }: Props) {
  const { addToCart, isInCart, increment } = useCart();
  const [clicked, setClicked] = useState(false);

  const handleClick = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    if (isInCart(productId)) {
      increment(productId);
      showToast("Quantity increased!", "success");
    } else {
      addToCart(productId);
      showToast("Added to cart!", "success");
    }
    onCartOpen?.();
    setClicked(true);
    setTimeout(() => setClicked(false), 600);
  }, [productId, isInCart, increment, addToCart, onCartOpen]);

  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.85 }}
      whileHover={{ scale: 1.05 }}
      onClick={handleClick}
      aria-label={isInCart(productId) ? "Increase quantity" : "Add to cart"}
      className="relative flex h-11 w-11 min-h-11 min-w-11 items-center justify-center rounded-full border-2 border-[#F1BF0A] bg-white transition-colors duration-300 hover:bg-[#F1BF0A] group"
    >
      <motion.span
        className="relative z-10"
        animate={clicked ? { rotate: [0, -15, 15, 0] } : {}}
        transition={{ duration: 0.4 }}
      >
        <ShoppingCart className="h-4 w-4 transition-colors duration-300 group-hover:text-white" strokeWidth={2} color={isInCart(productId) ? "#F1BF0A" : "#090909"} />
      </motion.span>
    </motion.button>
  );
}

