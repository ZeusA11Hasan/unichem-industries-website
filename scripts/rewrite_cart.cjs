const fs = require('fs');
const content = `import { motion, AnimatePresence } from "framer-motion";
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import { useCart } from "../context/CartContext";
import { products } from "../data/products";

type Props = { isOpen: boolean; onClose: () => void };

export default function CartDrawer({ isOpen, onClose }: Props) {
  const { items, increment, decrement, removeFromCart, subtotal, tax, shipping, grandTotal } = useCart();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="fixed inset-0 z-[60] bg-black/40 backdrop-blur-sm" />
          <motion.aside initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", damping: 28, stiffness: 300 }} className="fixed right-0 top-0 z-[70] h-full w-full max-w-md border-l border-gray-200 bg-white shadow-2xl flex flex-col">
            <div className="flex items-center justify-between border-b border-gray-100 p-5">
              <h2 className="text-lg font-semibold text-[#090909] flex items-center gap-2"><ShoppingBag className="h-5 w-5 text-[#183fad]" /> Your Cart ({items.length})</h2>
              <button onClick={onClose} className="rounded-full p-2 hover:bg-gray-100 transition-colors" aria-label="Close cart"><X className="h-5 w-5 text-gray-500" /></button>
            </div>

            <div className="flex-1 overflow-y-auto p-5">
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
                        <motion.div key={item.productId} initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="flex gap-4 rounded-2xl border border-gray-100 bg-[#EEF1FB] p-3">
                          <img src={product.image} alt={product.name} className="h-20 w-20 rounded-xl object-cover bg-white" />
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between">
                              <div>
                                <h3 className="text-sm font-semibold text-[#090909] truncate">{product.name}</h3>
                                <p className="text-xs text-gray-500 mt-0.5">${product.price} / kg</p>
                              </div>
                              <button onClick={() => removeFromCart(item.productId)} className="text-gray-400 hover:text-red-500 transition-colors" aria-label="Remove"><Trash2 className="h-4 w-4" /></button>
                            </div>
                            <div className="flex items-center justify-between mt-3">
                              <div className="flex items-center gap-1 rounded-full border border-gray-200 bg-white px-1 py-0.5">
                                <button onClick={() => decrement(item.productId)} className="rounded-full p-1 hover:bg-gray-100 transition-colors" aria-label="Decrease"><Minus className="h-3 w-3" /></button>
                                <span className="text-xs font-semibold w-6 text-center">{item.quantity}</span>
                                <button onClick={() => increment(item.productId)} className="rounded-full p-1 hover:bg-gray-100 transition-colors" aria-label="Increase"><Plus className="h-3 w-3" /></button>
                              </div>
                              <span className="text-sm font-bold text-[#090909]">${(product.price * item.quantity).toFixed(2)}</span>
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
              <div className="border-t border-gray-100 p-5 space-y-2.5">
                <div className="flex justify-between text-sm text-gray-600"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
                <div className="flex justify-between text-sm text-gray-600"><span>Tax (8%)</span><span>${tax.toFixed(2)}</span></div>
                <div className="flex justify-between text-sm text-gray-600"><span>Shipping</span><span>{shipping === 0 ? "Free" : '$' + shipping.toFixed(2)}</span></div>
                <div className="flex justify-between text-base font-bold text-[#090909] pt-2 border-t border-gray-100"><span>Grand Total</span><span>${grandTotal.toFixed(2)}</span></div>
                <motion.button whileTap={{ scale: 0.98 }} className="w-full flex items-center justify-center gap-2 bg-[#F1BF0A] text-[#090909] rounded-full py-3.5 font-semibold hover:brightness-110 transition-all">Checkout <ArrowRight className="h-4 w-4" /></motion.button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
`;
fs.writeFileSync('src/components/CartDrawer.tsx', content);
console.log('CartDrawer rewritten');
