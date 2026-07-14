import { motion } from "framer-motion";
import { ShoppingCart, Heart, Star } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { showToast } from "./ui/Toast";
import type { Product } from "../data/products";

type Props = {
  product: Product;
  onOpenDetail: (p: Product) => void;
  index?: number;
};

export default function ProductCard({ product, onOpenDetail, index = 0 }: Props) {
  const { addToCart, isInCart, increment } = useCart();
  const { toggle, isInWishlist } = useWishlist();
  const activeWish = isInWishlist(product.id);
  const inCart = isInCart(product.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    if (inCart) {
      increment(product.id);
      showToast("Quantity increased!", "success");
    } else {
      addToCart(product.id);
      showToast("Added to cart!", "success");
    }
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    toggle(product.id);
    showToast(activeWish ? "Removed from wishlist" : "Added to wishlist!", "success");
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.06, ease: [0.25, 0.1, 0.25, 1] }}
      whileHover={{ y: -8, boxShadow: "0 12px 20px rgba(0,0,0,0.08)" }}
      onClick={() => onOpenDetail(product)}
      className="group relative cursor-pointer rounded-[24px] bg-[#EEF1FB] p-3 border border-gray-200/70 shadow-md hover:shadow-lg transition-all duration-300 flex flex-col"
      role="button"
      tabIndex={0}
      aria-label={`View ${product.name}`}
      onKeyDown={(e) => {
        if (e.key === "Enter") onOpenDetail(product);
      }}
    >
      <div className="absolute top-5 right-5 flex gap-2 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
        <button
          type="button"
          onClick={handleWishlist}
          className="flex items-center justify-center w-8 h-8 rounded-full border border-[#F1BF0A] bg-white text-[#F1BF0A] hover:bg-[#F1BF0A] hover:text-white transition-colors"
          aria-label={activeWish ? "Remove from wishlist" : "Add to wishlist"}
        >
          <Heart className="w-4 h-4" fill={activeWish ? "currentColor" : "none"} />
        </button>
        <button
          type="button"
          onClick={handleAddToCart}
          className="flex items-center justify-center w-8 h-8 rounded-full border border-[#F1BF0A] bg-white text-[#F1BF0A] hover:bg-[#F1BF0A] hover:text-white transition-colors"
          aria-label={inCart ? "Increase quantity" : "Add to cart"}
        >
          <ShoppingCart className="w-4 h-4" />
        </button>
      </div>

      <div className="relative rounded-[18px] bg-[#EEF1FB] overflow-hidden aspect-[4/3]">
        <motion.img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.04 }}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
        />
      </div>

      <div className="flex-1 flex flex-col mt-3">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-medium text-[#183fad]/70 uppercase tracking-wider">{product.category}</span>
          <span className="inline-flex items-center gap-0.5 text-xs text-gray-500">
            <Star className="h-3 w-3 text-[#F1BF0A]" fill="#F1BF0A" />
            {product.rating}
          </span>
        </div>
        <h3 className="text-base font-bold text-[#090909] mt-1">{product.name}</h3>
        <p className="text-sm text-gray-500 mt-1 line-clamp-2">{product.desc}</p>
        <div className="flex items-center gap-2 mt-2">
          <span className="text-lg font-bold text-[#090909]">${product.price}</span>
          {product.originalPrice > product.price && (
            <span className="text-sm text-gray-400 line-through">${product.originalPrice}</span>
          )}
        </div>
      </div>
    </motion.article>
  );
}
