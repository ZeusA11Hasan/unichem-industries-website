import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ShoppingCart, Heart, Minus, Plus, Star, Share2, Check } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { products } from "../data/products";
import { showToast } from "./ui/Toast";
import type { Product } from "../data/products";

type Props = { product: Product | null; onClose: () => void };

export default function ProductDetailModal({ product, onClose }: Props) {
  const { addToCart, isInCart, increment } = useCart();
  const { toggle, isInWishlist } = useWishlist();
  const [selectedImage, setSelectedImage] = useState(0);
  const [zoom, setZoom] = useState(false);
  const [qty, setQty] = useState(1);
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<"desc" | "specs" | "reviews">("desc");

  if (!product) return null;

  const gallery = product.gallery?.length ? product.gallery : [product.image];
  const inCart = isInCart(product.id);
  const inWish = isInWishlist(product.id);
  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  const handleAddToCart = () => {
    for (let i = 0; i < qty; i++) {
      if (isInCart(product.id)) increment(product.id);
      else addToCart(product.id);
    }
    showToast(`Added ${qty} × ${product.name} to cart!`, "success");
  };

  const handleWishlist = () => {
    toggle(product.id);
    showToast(inWish ? "Removed from wishlist" : "Added to wishlist!", "success");
  };

  const handleShare = () => {
    navigator.clipboard.writeText(`${window.location.origin}/products/${product.slug}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    showToast("Link copied!", "success");
  };

  return (
    <AnimatePresence>
      {product && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[80] bg-black/50 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 30 }}
            transition={{ type: "spring", damping: 28, stiffness: 300 }}
            className="fixed inset-4 md:inset-6 lg:inset-10 z-[90] mx-auto max-w-6xl overflow-y-auto rounded-3xl bg-white shadow-2xl"
            role="dialog"
            aria-modal="true"
            aria-label={product.name}
          >
            <button
              onClick={onClose}
              className="sticky top-4 float-right mr-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 backdrop-blur-sm shadow-md hover:bg-white transition-colors"
              aria-label="Close"
            >
              <X className="h-5 w-5 text-[#090909]" />
            </button>

            <div className="grid lg:grid-cols-2 gap-0 clear-both">
              <div className="relative bg-[#EEF1FB] p-4 md:p-6 lg:p-8 rounded-tl-3xl lg:rounded-bl-3xl">
                <div
                  className="relative rounded-2xl overflow-hidden cursor-crosshair"
                  onMouseEnter={() => setZoom(true)}
                  onMouseLeave={() => setZoom(false)}
                >
                  <img
                    src={gallery[selectedImage]}
                    alt={product.name}
                    className="w-full aspect-square object-cover rounded-2xl transition-transform duration-300"
                    style={{ transform: zoom ? "scale(1.5)" : "scale(1)" }}
                  />
                </div>
                {gallery.length > 1 && (
                  <div className="flex gap-2 mt-4">
                    {gallery.map((img, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setSelectedImage(i)}
                        className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition-all ${
                          i === selectedImage
                            ? "border-[#F1BF0A] shadow-md"
                            : "border-transparent opacity-70 hover:opacity-100"
                        }`}
                      >
                        <img src={img} alt="" className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}
                {product.badge && (
                  <div className="absolute top-8 left-8 z-10">
                    <span className="px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-[#F1BF0A] text-[#090909]">
                      {product.badge}
                    </span>
                  </div>
                )}
              </div>

              <div className="p-6 md:p-8 lg:p-10 flex flex-col">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold text-[#183fad]/70 uppercase tracking-widest">
                    {product.category}
                  </span>
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 text-[#F1BF0A]" fill="#F1BF0A" />
                    <span className="text-sm font-semibold text-gray-600">{product.rating}</span>
                  </div>
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-[#090909] leading-tight mb-2">{product.name}</h2>
                <div className="flex items-baseline gap-3 mb-4">
                  <span className="text-3xl font-bold text-[#090909]">${product.price}</span>
                  <span className="text-lg text-gray-400 line-through">${product.originalPrice}</span>
                  {product.originalPrice > product.price && (
                    <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded-full">
                      Save ${product.originalPrice - product.price} (
                      {Math.round((1 - product.price / product.originalPrice) * 100)}% off)
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2 mb-4">
                  <span
                    className={`h-2 w-2 rounded-full ${
                      product.availability === "in-stock"
                        ? "bg-green-500"
                        : product.availability === "low-stock"
                          ? "bg-orange-500"
                          : "bg-red-500"
                    }`}
                  />
                  <span className="text-sm font-medium capitalize text-gray-600">
                    {product.availability === "in-stock"
                      ? "In Stock"
                      : product.availability === "low-stock"
                        ? "Low Stock"
                        : "Out of Stock"}
                  </span>
                </div>

                <div className="flex gap-4 border-b border-gray-100 mb-4">
                  {(["desc", "specs", "reviews"] as const).map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setActiveTab(tab)}
                      className={`pb-2 text-sm font-semibold transition-colors relative ${
                        activeTab === tab ? "text-[#183fad]" : "text-gray-400 hover:text-gray-600"
                      }`}
                    >
                      {tab === "desc"
                        ? "Description"
                        : tab === "specs"
                          ? "Specifications"
                          : `Reviews (${product.reviews.length})`}
                      {activeTab === tab && (
                        <motion.div
                          layoutId="tab-indicator"
                          className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#183fad] rounded-full"
                        />
                      )}
                    </button>
                  ))}
                </div>

                <div className="flex-1 min-h-[120px]">
                  {activeTab === "desc" && (
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-sm text-gray-600 leading-relaxed"
                    >
                      {product.desc}
                    </motion.p>
                  )}
                  {activeTab === "specs" && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-2">
                      {Object.entries(product.specifications).map(([key, val]) => (
                        <div key={key} className="flex justify-between py-2 border-b border-gray-50 last:border-0">
                          <span className="text-sm font-medium text-gray-500">{key}</span>
                          <span className="text-sm font-semibold text-[#090909]">{val}</span>
                        </div>
                      ))}
                    </motion.div>
                  )}
                  {activeTab === "reviews" && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                      {product.reviews.length === 0 ? (
                        <p className="text-sm text-gray-400 italic">No reviews yet. Be the first to review!</p>
                      ) : (
                        <div className="space-y-3">
                          {product.reviews.map((r, i) => (
                            <div key={i} className="p-3 rounded-xl bg-gray-50">
                              <div className="flex items-center gap-2 mb-1">
                                <span className="text-sm font-semibold text-[#090909]">{r.user}</span>
                                <div className="flex gap-0.5">
                                  {Array.from({ length: 5 }).map((_, s) => (
                                    <Star
                                      key={s}
                                      className={`h-3 w-3 ${s < r.rating ? "text-[#F1BF0A]" : "text-gray-300"}`}
                                      fill={s < r.rating ? "#F1BF0A" : "none"}
                                    />
                                  ))}
                                </div>
                                <span className="text-xs text-gray-400 ml-auto">{r.date}</span>
                              </div>
                              <p className="text-sm text-gray-600">{r.comment}</p>
                            </div>
                          ))}
                        </div>
                      )}
                    </motion.div>
                  )}
                </div>

                <div className="mt-auto pt-4 border-t border-gray-100 space-y-3">
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-semibold text-gray-500">Quantity</span>
                    <div className="flex items-center gap-1 rounded-full border border-gray-200 bg-white px-1 py-0.5">
                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.85 }}
                        onClick={() => setQty(Math.max(1, qty - 1))}
                        className="rounded-full p-1.5 hover:bg-gray-100 transition-colors"
                        aria-label="Decrease"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </motion.button>
                      <span className="text-sm font-bold w-8 text-center">{qty}</span>
                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.85 }}
                        onClick={() => setQty(qty + 1)}
                        className="rounded-full p-1.5 hover:bg-gray-100 transition-colors"
                        aria-label="Increase"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </motion.button>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.97 }}
                      onClick={handleAddToCart}
                      disabled={product.availability === "out-of-stock"}
                      className="flex-1 flex items-center justify-center gap-2 bg-[#F1BF0A] text-[#090909] rounded-full py-3.5 font-bold hover:brightness-110 transition-all disabled:opacity-50 disabled:cursor-not-allowed text-sm"
                    >
                      <ShoppingCart className="h-4 w-4" />
                      {inCart ? "Add Again" : "Add to Cart"} — ${(product.price * qty).toFixed(2)}
                    </motion.button>
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.85 }}
                      onClick={handleWishlist}
                      className={`flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#F1BF0A] transition-colors duration-300 ${
                        inWish ? "bg-[#F1BF0A]" : "bg-white hover:bg-[#F1BF0A]"
                      }`}
                      aria-label="Toggle wishlist"
                    >
                      <Heart
                        className="h-5 w-5"
                        strokeWidth={2}
                        fill={inWish ? "currentColor" : "none"}
                        color={inWish ? "white" : "#090909"}
                      />
                    </motion.button>
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.85 }}
                      onClick={handleShare}
                      className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-gray-200 bg-white hover:bg-gray-50 transition-colors"
                      aria-label="Share"
                    >
                      {copied ? (
                        <Check className="h-5 w-5 text-green-500" />
                      ) : (
                        <Share2 className="h-5 w-5 text-gray-500" />
                      )}
                    </motion.button>
                  </div>
                </div>
              </div>
            </div>

            {related.length > 0 && (
              <div className="border-t border-gray-100 p-6 md:p-8 lg:p-10">
                <h3 className="text-lg font-bold text-[#090909] mb-4">Related Products</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {related.map((rp) => (
                    <motion.button
                      key={rp.id}
                      type="button"
                      whileHover={{ y: -4 }}
                      onClick={() => {
                        setSelectedImage(0);
                        setQty(1);
                        setActiveTab("desc");
                      }}
                      className="text-left bg-[#EEF1FB] rounded-2xl p-2 hover:shadow-md transition-shadow"
                    >
                      <img
                        src={rp.image}
                        alt={rp.name}
                        className="w-full aspect-square object-cover rounded-xl mb-2"
                      />
                      <p className="text-xs font-bold text-[#090909] truncate">{rp.name}</p>
                      <p className="text-xs font-semibold text-[#090909]">${rp.price}</p>
                    </motion.button>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
