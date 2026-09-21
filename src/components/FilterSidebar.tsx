import { motion } from "framer-motion";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { categories } from "../data/products";
import { useState } from "react";

type Props = {
  search: string;
  setSearch: (v: string) => void;
  category: string;
  setCategory: (v: string) => void;
  maxPrice: number;
  setMaxPrice: (v: number) => void;
  sort: string;
  setSort: (v: string) => void;
  onReset: () => void;
};

export default function FilterSidebar({
  search, setSearch, category, setCategory, maxPrice, setMaxPrice,
  sort, setSort, onReset
}: Props) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((p) => !p)}
        className="lg:hidden fixed z-40 h-12 w-12 rounded-full bg-[#183fad] text-white shadow-lg flex items-center justify-center"
        style={{
          bottom: "calc(6.5rem + env(safe-area-inset-bottom, 0px))",
          right: "max(1.5rem, env(safe-area-inset-right))",
        }}
        aria-label="Toggle filters"
      >
        {open ? <X className="h-5 w-5" /> : <SlidersHorizontal className="h-5 w-5" />}
      </button>
      <motion.aside
        initial={false}
        animate={{ x: open ? 0 : "-100%" }}
        transition={{ type: "spring", damping: 28, stiffness: 300 }}
        className="fixed lg:sticky top-0 lg:top-24 left-0 z-40 lg:z-0 h-full lg:h-auto w-[min(20rem,100vw)] lg:w-72 bg-white lg:bg-transparent border-r lg:border-r-0 border-gray-200 p-6 lg:p-0 overflow-y-auto overscroll-contain"
        data-lenis-prevent
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-bold text-[#090909] flex items-center gap-2"><SlidersHorizontal className="h-4 w-4" /> Filters</h3>
          <button onClick={onReset} className="text-xs text-[#183fad] hover:underline">Reset all</button>
        </div>
        <div className="space-y-6">
          <div>
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2 block">Search</label>
            <div className="relative"><Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search products..." className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-[#EEF1FB] text-sm text-[#090909] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#183fad]" />
            </div>
          </div>
          <div>
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2 block">Category</label>
            <div className="flex flex-wrap gap-2">{categories.map((c) => (
              <button key={c} onClick={() => setCategory(c)} className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${category === c ? "bg-[#183fad] text-white" : "bg-[#EEF1FB] text-[#090909]/70 hover:bg-[#183fad]/10"}`}>{c}</button>
            ))}</div>
          </div>
          <div>
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2 block">Max Price</label>
            <input type="range" min={0} max={2000} value={maxPrice} onChange={(e) => setMaxPrice(Number(e.target.value))} className="w-full accent-[#183fad]" />
            <div className="text-sm font-semibold text-[#090909]">₹{maxPrice}</div>
          </div>
          <div>
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2 block">Sort By</label>
            <select value={sort} onChange={(e) => setSort(e.target.value)} className="w-full px-3 py-2.5 rounded-xl bg-[#EEF1FB] text-sm text-[#090909] focus:outline-none focus:ring-2 focus:ring-[#183fad]">
              <option value="newest">Newest</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="alpha">Alphabetical</option>
            </select>
          </div>
        </div>
      </motion.aside>
    </>
  );
}
