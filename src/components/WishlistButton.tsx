import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { useWishlist } from "../context/WishlistContext";
import { showToast } from "./ui/Toast";

type Props = {
  productId: string;
};

export default function WishlistButton({ productId }: Props) {
  const { toggle, isInWishlist } = useWishlist();
  const active = isInWishlist(productId);

  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.85 }}
      whileHover={{ scale: 1.1 }}
      onClick={(e) => {
        e.stopPropagation();
        e.preventDefault();
        toggle(productId);
        showToast(active ? "Removed from wishlist" : "Added to wishlist!", "success");
      }}
      aria-label={active ? "Remove from wishlist" : "Add to wishlist"}
      className={`relative flex h-11 w-11 min-h-11 min-w-11 items-center justify-center rounded-full border-2 border-[#F1BF0A] transition-colors duration-300 ${
        active ? "bg-[#F1BF0A]" : "bg-white hover:bg-[#F1BF0A]"
      }`}
    >
      <motion.span
        className="relative z-10"
        animate={{ scale: active ? 1.15 : 1 }}
        transition={{ type: "spring", stiffness: 400, damping: 10 }}
      >
        <Heart
          className="h-4 w-4"
          strokeWidth={2}
          fill={active ? "currentColor" : "none"}
          color={active ? "white" : "#090909"}
        />
      </motion.span>
    </motion.button>
  );
}
