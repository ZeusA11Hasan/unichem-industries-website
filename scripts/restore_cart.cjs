const fs = require('fs');
const p = 'src/components/CartDrawer.tsx';
let s = fs.readFileSync(p, 'utf8');
const marker = '                  </AnimatePresence>\n                </div>\n              )}\n            </div>\n\n            {items.length > 0 && (';
const idx = s.indexOf(marker);
if (idx !== -1) {
  s = s.slice(0, idx) + marker + '\n              <div className="border-t border-gray-100 p-5 space-y-2.5">\n                <div className="flex justify-between text-sm text-gray-600"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>\n                <div className="flex justify-between text-sm text-gray-600"><span>Tax (8%)</span><span>${tax.toFixed(2)}</span></div>\n                <div className="flex justify-between text-sm text-gray-600"><span>Shipping</span><span>{shipping === 0 ? "Free" : "$" + shipping.toFixed(2)}</span></div>\n                <div className="flex justify-between text-base font-bold text-[#090909] pt-2 border-t border-gray-100"><span>Grand Total</span><span>${grandTotal.toFixed(2)}</span></div>\n                <motion.button whileTap={{ scale: 0.98 }} className="w-full flex items-center justify-center gap-2 bg-[#F1BF0A] text-[#090909] rounded-full py-3.5 font-semibold hover:brightness-110 transition-all">Checkout <ArrowRight className="h-4 w-4" /></motion.button>\n              </div>\n            )}\n          </motion.aside>\n        </>\n      )}\n    </AnimatePresence>\n  );\n}\n';
  fs.writeFileSync(p, s);
  console.log('restored');
} else {
  console.log('marker not found');
}
