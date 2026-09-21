import { motion, AnimatePresence } from "framer-motion";
import { X, Plus, Minus, Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "../context/CartContext";
import { products } from "../data/products";
import { buildCartOrderUrl } from "../utils/whatsapp";

type Props = { isOpen: boolean; onClose: () => void };

function WhatsAppGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.733h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

export default function CartDrawer({ isOpen, onClose }: Props) {
  const { items, increment, decrement, removeFromCart, subtotal, cartCount } = useCart();

  const orderLines = items
    .map((item) => {
      const product = products.find((p) => p.id === item.productId);
      if (!product) return null;
      return { name: product.name, quantity: item.quantity, price: product.price };
    })
    .filter((line): line is NonNullable<typeof line> => line !== null);

  const handleOrderViaWhatsApp = () => {
    if (orderLines.length === 0) return;
    window.open(buildCartOrderUrl(orderLines), "_blank", "noopener,noreferrer");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[60] bg-black/40 backdrop-blur-sm"
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 300 }}
            className="fixed right-0 top-0 z-[70] h-full w-full max-w-md border-l border-gray-200 bg-white shadow-2xl flex flex-col"
            data-lenis-prevent
          >
            <div
              className="flex items-center justify-between border-b border-gray-100 p-5"
              style={{ paddingTop: "max(1.25rem, env(safe-area-inset-top))" }}
            >
              <h2 className="text-lg font-semibold text-[#090909] flex items-center gap-2">
                <ShoppingBag className="h-5 w-5 text-[#183fad]" />
                Your Cart ({items.length})
              </h2>
              <button
                type="button"
                onClick={onClose}
                className="rounded-full min-h-11 min-w-11 flex items-center justify-center hover:bg-gray-100 transition-colors"
                aria-label="Close cart"
              >
                <X className="h-5 w-5 text-gray-500" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto overscroll-contain p-5" data-lenis-prevent>
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <ShoppingBag className="h-16 w-16 text-gray-300 mb-4" />
                  <p className="text-gray-500 text-lg font-medium">Your cart is empty</p>
                  <p className="text-gray-400 text-sm mt-1">Add products to get started</p>
                </div>
              ) : (
                <div className="flex flex-col gap-4">
                  <AnimatePresence>
                    {items.map((item) => {
                      const product = products.find((p) => p.id === item.productId);
                      if (!product) return null;
                      return (
                        <motion.div
                          key={item.productId}
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          className="flex gap-4 rounded-2xl border border-gray-100 bg-[#EEF1FB] p-3"
                        >
                          <img src={product.image} alt={product.name} className="h-20 w-20 rounded-xl object-cover bg-white" />
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2">
                              <div className="min-w-0">
                                <h3 className="text-sm font-semibold text-[#090909] truncate">{product.name}</h3>
                                <p className="text-xs text-gray-500 mt-0.5">₹{product.price.toLocaleString("en-IN")} / unit</p>
                              </div>
                              <button
                                type="button"
                                onClick={() => removeFromCart(item.productId)}
                                className="min-h-11 min-w-11 flex items-center justify-center text-gray-400 hover:text-red-500 transition-colors -mr-2"
                                aria-label="Remove"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>
                            <div className="flex items-center justify-between mt-3">
                              <div className="flex items-center gap-0.5 rounded-full border border-gray-200 bg-white px-0.5 py-0.5">
                                <button
                                  type="button"
                                  onClick={() => decrement(item.productId)}
                                  className="rounded-full min-h-11 min-w-11 flex items-center justify-center hover:bg-gray-100 transition-colors"
                                  aria-label="Decrease"
                                >
                                  <Minus className="h-3.5 w-3.5" />
                                </button>
                                <span className="text-xs font-semibold w-6 text-center">{item.quantity}</span>
                                <button
                                  type="button"
                                  onClick={() => increment(item.productId)}
                                  className="rounded-full min-h-11 min-w-11 flex items-center justify-center hover:bg-gray-100 transition-colors"
                                  aria-label="Increase"
                                >
                                  <Plus className="h-3.5 w-3.5" />
                                </button>
                              </div>
                              <span className="text-sm font-bold text-[#090909]">
                                ₹{(product.price * item.quantity).toLocaleString("en-IN")}
                              </span>
                            </div>
                          </div>
                        </motion.div>
                      );
                    })}
                  </AnimatePresence>
                </div>
              )}
            </div>

            {items.length > 0 && (
              <div
                className="border-t border-gray-100 p-5 space-y-2.5"
                style={{ paddingBottom: "max(1.25rem, env(safe-area-inset-bottom))" }}
              >
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Products</span>
                  <span>{items.length}</span>
                </div>
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Total units</span>
                  <span>{cartCount}</span>
                </div>
                <div className="flex justify-between text-base font-bold text-[#090909] pt-2 border-t border-gray-100">
                  <span>Grand Total</span>
                  <span>₹{subtotal.toLocaleString("en-IN")}</span>
                </div>
                <p className="text-xs text-gray-500 leading-relaxed">
                  Opens WhatsApp with this full product list, prices, and total. Final quote confirmed by our team.
                </p>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.98 }}
                  onClick={handleOrderViaWhatsApp}
                  className="w-full flex items-center justify-center gap-2 bg-[#25D366] text-white rounded-full min-h-12 py-3.5 font-semibold hover:bg-[#20bd5a] transition-all"
                >
                  <WhatsAppGlyph className="h-5 w-5" />
                  Order via WhatsApp
                </motion.button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
