import { useState, useMemo, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Grid3X3, List, SlidersHorizontal, X, ChevronDown, Package, ArrowLeft } from "lucide-react";
import { products, categories } from "../data/products";
import CartDrawer from "../components/CartDrawer";
import CartFloatingButton from "../components/CartFloatingButton";
import ToastContainer from "../components/ui/Toast";
import ProductDetailModal from "../components/ProductDetailModal";
import ProductCard from "../components/ProductCard";
import type { Product } from "../data/products";

type SortOption = "newest" | "popular" | "price-asc" | "price-desc" | "alpha";
const ITEMS_PER_PAGE = 9;

export default function ProductsPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [maxPrice, setMaxPrice] = useState(500);
  const [minRating, setMinRating] = useState(0);
  const [sort, setSort] = useState<SortOption>("newest");
  const [availability, setAvailability] = useState("all");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);
  const [showSortDropdown, setShowSortDropdown] = useState(false);

  const openDetail = (p: Product) => setSelectedProduct(p);

  useEffect(() => {
    const openCart = () => setCartOpen(true);
    window.addEventListener("open-cart", openCart);
    return () => window.removeEventListener("open-cart", openCart);
  }, []);

  const filtered = useMemo(() => {
    let list = products.filter((p) => {
      const q = search.toLowerCase();
      const ms = !q || p.name.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q);
      const mc = category === "All" || p.category === category;
      const mp = p.price <= maxPrice;
      const mr = Math.floor(p.rating) >= minRating;
      const ma = availability === "all" || p.availability === availability;
      return ms && mc && mp && mr && ma;
    });
    list = [...list];
    if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
    else if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
    else if (sort === "alpha") list.sort((a, b) => a.name.localeCompare(b.name));
    else if (sort === "popular") list.sort((a, b) => b.rating - a.rating);
    return list;
  }, [search, category, maxPrice, minRating, sort, availability]);

  const displayed = useMemo(() => filtered.slice(0, visibleCount), [filtered, visibleCount]);
  const hasMore = visibleCount < filtered.length;

  const resetFilters = () => {
    setSearch(""); setCategory("All"); setMaxPrice(500); setMinRating(0); setSort("newest"); setAvailability("all");
  };

  const sortOptions: { value: SortOption; label: string }[] = [
    { value: "newest", label: "Newest" },
    { value: "popular", label: "Popular" },
    { value: "price-asc", label: "Price: Low to High" },
    { value: "price-desc", label: "Price: High to Low" },
    { value: "alpha", label: "Alphabetical" },
  ];

  return (
    <div className="min-h-screen bg-[#F8F9FE]">
      <ToastContainer />

      {/* Page Header */}
      <div className="bg-white border-b border-gray-100 sticky top-0 z-30">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link
                to="/"
                className="flex items-center gap-1.5 rounded-full bg-[#EEF1FB] px-3 py-2 text-sm font-medium text-[#090909] hover:bg-[#E0E5F5] transition-colors"
              >
                <ArrowLeft className="h-4 w-4" />
                <span className="hidden sm:inline">Home</span>
              </Link>
              <div>
                <h1 className="text-xl sm:text-2xl font-bold text-[#090909]">Products</h1>
                <p className="text-sm text-gray-500 mt-0.5">{filtered.length} products found</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="hidden sm:flex items-center bg-[#EEF1FB] rounded-full p-0.5">
                <button onClick={() => setView("grid")}
                  className={`p-2 rounded-full transition-colors ${view === "grid" ? "bg-white shadow-sm" : "hover:bg-white/50"}`}
                  aria-label="Grid view"><Grid3X3 className="h-4 w-4 text-[#090909]" /></button>
                <button onClick={() => setView("list")}
                  className={`p-2 rounded-full transition-colors ${view === "list" ? "bg-white shadow-sm" : "hover:bg-white/50"}`}
                  aria-label="List view"><List className="h-4 w-4 text-[#090909]" /></button>
              </div>
              <div className="relative">
                <button onClick={() => setShowSortDropdown(!showSortDropdown)}
                  className="flex items-center gap-2 px-3 py-2 rounded-full bg-[#EEF1FB] text-sm font-medium text-[#090909] hover:bg-[#E0E5F5] transition-colors">
                  {sortOptions.find(s => s.value === sort)?.label}
                  <ChevronDown className={`h-3.5 w-3.5 transition-transform ${showSortDropdown ? "rotate-180" : ""}`} />
                </button>
                <AnimatePresence>
                  {showSortDropdown && (
                    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }}
                      className="absolute right-0 top-full mt-2 w-48 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden z-40">
                      {sortOptions.map((opt) => (
                        <button key={opt.value} onClick={() => { setSort(opt.value); setShowSortDropdown(false); }}
                          className={`w-full text-left px-4 py-3 text-sm transition-colors ${sort === opt.value ? "bg-[#F1BF0A]/10 text-[#090909] font-semibold" : "text-gray-600 hover:bg-gray-50"}`}>
                          {opt.label}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              <button onClick={() => setShowMobileFilters(true)}
                className="lg:hidden flex items-center gap-2 px-3 py-2 rounded-full bg-[#EEF1FB] text-sm font-medium text-[#090909] hover:bg-[#E0E5F5] transition-colors">
                <SlidersHorizontal className="h-4 w-4" /> Filters
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Layout */}
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="flex gap-8">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block w-72 flex-shrink-0">
            <div className="sticky top-28 space-y-6 bg-white rounded-3xl p-6 border border-gray-100 shadow-sm">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-[#090909]"><SlidersHorizontal className="h-4 w-4 inline mr-2" />Filters</h3>
                <button onClick={resetFilters} className="text-xs text-[#183fad] font-semibold hover:underline">Reset all</button>
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2 block">Search</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input type="text" value={search} onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search products..."
                    className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-[#EEF1FB] text-sm text-[#090909] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#183fad] transition-all" />
                </div>
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2 block">Category</label>
                <div className="flex flex-wrap gap-1.5">
                  {categories.map((c) => (
                    <button key={c} onClick={() => setCategory(c)}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${category === c ? "bg-[#183fad] text-white shadow-sm" : "bg-[#EEF1FB] text-[#090909]/70 hover:bg-[#183fad]/10"}`}>{c}</button>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2 block">Max Price: ${maxPrice}</label>
                <input type="range" min={0} max={500} value={maxPrice} onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-[#183fad] h-1.5 rounded-full appearance-none cursor-pointer bg-[#EEF1FB]" />
                <div className="flex justify-between text-xs text-gray-400 mt-1"><span>$0</span><span>$500+</span></div>
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2 block">Min Rating</label>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((r) => (
                    <button key={r} onClick={() => setMinRating(r === minRating ? 0 : r)}
                      className={`p-1 rounded-lg transition-colors ${r <= minRating ? "text-[#F1BF0A]" : "text-gray-300"}`}>
                      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" /></svg>
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2 block">Availability</label>
                <div className="space-y-1.5">
                  {[{value:"all",label:"All"},{value:"in-stock",label:"In Stock"},{value:"low-stock",label:"Low Stock"},{value:"out-of-stock",label:"Out of Stock"}].map((opt) => (
                    <button key={opt.value} onClick={() => setAvailability(opt.value)}
                      className={`block w-full text-left px-3 py-2 rounded-xl text-sm transition-colors ${availability === opt.value ? "bg-[#183fad]/10 text-[#183fad] font-semibold" : "text-gray-600 hover:bg-gray-50"}`}>{opt.label}</button>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Mobile Filter Drawer */}
          <AnimatePresence>
            {showMobileFilters && (
              <>
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  onClick={() => setShowMobileFilters(false)} className="fixed inset-0 z-50 bg-black/30 backdrop-blur-sm lg:hidden" />
                <motion.aside initial={{ x: "-100%" }} animate={{ x: 0 }} exit={{ x: "-100%" }}
                  transition={{ type: "spring", damping: 28, stiffness: 300 }}
                  className="fixed left-0 top-0 z-50 h-full w-80 bg-white shadow-2xl lg:hidden overflow-y-auto">
                  <div className="flex items-center justify-between p-5 border-b border-gray-100">
                    <h3 className="text-lg font-bold text-[#090909]"><SlidersHorizontal className="h-4 w-4 inline mr-2" /> Filters</h3>
                    <button onClick={() => setShowMobileFilters(false)} className="rounded-full p-2 hover:bg-gray-100 transition-colors" aria-label="Close">
                      <X className="h-5 w-5 text-gray-500" />
                    </button>
                  </div>
                  <div className="p-5 space-y-6">
                    <div>
                      <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2 block">Search</label>
                      <input type="text" value={search} onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search..." className="w-full px-3 py-2.5 rounded-xl bg-[#EEF1FB] text-sm focus:outline-none focus:ring-2 focus:ring-[#183fad]" />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2 block">Category</label>
                      <div className="flex flex-wrap gap-1.5">
                        {categories.map((c) => (
                          <button key={c} onClick={() => setCategory(c)}
                            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${category === c ? "bg-[#183fad] text-white" : "bg-[#EEF1FB] text-[#090909]/70 hover:bg-[#183fad]/10"}`}>{c}</button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2 block">Max Price: ${maxPrice}</label>
                      <input type="range" min={0} max={500} value={maxPrice} onChange={(e) => setMaxPrice(Number(e.target.value))} className="w-full accent-[#183fad]" />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2 block">Min Rating</label>
                      <div className="flex gap-1">
                        {[1, 2, 3, 4, 5].map((r) => (
                          <button key={r} onClick={() => setMinRating(r === minRating ? 0 : r)}
                            className={`p-1 rounded-lg ${r <= minRating ? "text-[#F1BF0A]" : "text-gray-300"}`}>
                            <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" /></svg>
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2 block">Availability</label>
                      <select value={availability} onChange={(e) => setAvailability(e.target.value)}
                        className="w-full px-3 py-2.5 rounded-xl bg-[#EEF1FB] text-sm focus:outline-none focus:ring-2 focus:ring-[#183fad]">
                        <option value="all">All</option>
                        <option value="in-stock">In Stock</option>
                        <option value="low-stock">Low Stock</option>
                        <option value="out-of-stock">Out of Stock</option>
                      </select>
                    </div>
                    <button onClick={() => { resetFilters(); setShowMobileFilters(false); }}
                      className="w-full py-3 rounded-full bg-[#183fad] text-white text-sm font-bold hover:brightness-110 transition-all">
                      Reset Filters
                    </button>
                  </div>
                </motion.aside>
              </>
            )}
          </AnimatePresence>

          {/* Product Grid */}
          <div className="flex-1 min-w-0">
            {displayed.length === 0 ? (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                className="flex flex-col items-center justify-center py-20 text-center">
                <Package className="h-20 w-20 text-gray-300 mb-4" />
                <h3 className="text-xl font-bold text-[#090909] mb-1">No products found</h3>
                <p className="text-gray-500 mb-4">Try adjusting your filters or search terms</p>
                <button onClick={resetFilters}
                  className="px-6 py-2.5 rounded-full bg-[#183fad] text-white text-sm font-bold hover:brightness-110 transition-all">
                  Clear Filters
                </button>
              </motion.div>
            ) : (
              <>
                <motion.div layout className={`grid gap-5 sm:gap-6 ${view === "grid" ? "grid-cols-1 sm:grid-cols-2 xl:grid-cols-3" : "grid-cols-1"}`}>
                  <AnimatePresence mode="popLayout">
                    {displayed.map((product, i) => (
                      view === "grid" ? (
                        <ProductCard key={product.id} product={product} onOpenDetail={openDetail} index={i} />
                      ) : (
                        <motion.div key={product.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.4 }}
                          className="flex gap-4 bg-white rounded-2xl p-3 border border-gray-100 shadow-sm hover:shadow-md transition-shadow cursor-pointer"
                          onClick={() => openDetail(product)}>
                          <div className="w-40 h-40 rounded-xl bg-[#EEF1FB] overflow-hidden flex-shrink-0">
                            <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                          </div>
                          <div className="flex-1 flex flex-col justify-center">
                            <span className="text-xs font-medium text-[#183fad]/70 uppercase tracking-wider">{product.category}</span>
                            <h3 className="text-base font-bold text-[#090909] mt-0.5">{product.name}</h3>
                            <p className="text-sm text-gray-500 mt-1">{product.desc}</p>
                            <div className="flex items-center gap-3 mt-auto pt-2">
                              <span className="text-lg font-bold text-[#090909]">${product.price}</span>
                              <span className="text-sm text-gray-400 line-through">${product.originalPrice}</span>
                            </div>
                          </div>
                        </motion.div>
                      )
                    ))}
                  </AnimatePresence>
                </motion.div>

                {hasMore && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-center mt-10 pb-8">
                    <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                      onClick={() => setVisibleCount((prev) => Math.min(prev + ITEMS_PER_PAGE, filtered.length))}
                      className="px-8 py-3.5 rounded-full bg-[#183fad] text-white text-sm font-bold shadow-lg shadow-[#183fad]/20 hover:shadow-xl hover:shadow-[#183fad]/30 transition-all flex items-center gap-2">
                      Load More ({filtered.length - visibleCount} remaining)
                      <ChevronDown className="h-4 w-4" />
                    </motion.button>
                  </motion.div>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      <CartDrawer isOpen={cartOpen} onClose={() => setCartOpen(false)} />
      <CartFloatingButton onOpen={() => setCartOpen(true)} />
      <ProductDetailModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
    </div>
  );
}