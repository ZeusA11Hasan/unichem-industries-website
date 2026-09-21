const fs = require('fs');
const p = 'src/components/FilterSidebar.tsx';
fs.writeFileSync(p, `import { motion } from "framer-motion";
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
  minRating: number;
  setMinRating: (v: number) => void;
  sort: string;
  setSort: (v: string) => void;
  availability: string;
  setAvailability: (v: string) => void;
  onReset: () => void;
};

export default function FilterSidebar({
  search, setSearch, category, setCategory, maxPrice, setMaxPrice,
  minRating, setMinRating, sort, setSort, availability, setAvailability, onReset
}: Props) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen((p) => !p)}
        className="lg:hidden fixed bottom-24 right-6 z-40 h-12 w-12 rounded-full bg-[#183fad] text-white shadow-lg flex items-center justify-center"
        aria-label="Toggle filters"
      >
        {open ? <X className="h-5 w-5" /> : <SlidersHorizontal className="h-5 w-5" />}
      </button>
      <motion.aside
        initial={false}
        animate={{ x: open ? 0 : "-100%" }}
        transition={{ type: "spring", damping: 28, stiffness: 300 }}
        className="fixed lg:sticky top-0 lg:top-24 left-0 z-40 lg:z-0 h-full lg:h-auto w-80 lg:w-72 bg-white lg:bg-transparent border-r lg:border-r-0 border-gray-200 p-6 lg:p-0 overflow-y-auto"
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-bold text-[#090909] flex items-center gap-2">
            <SlidersHorizontal className="h-4 w-4" /> Filters
          </h3>
          <button onClick={onReset} className="text-xs text-[#183fad] hover:underline">Reset all</button>
        </div>
        <div className="space-y-6">
          <div>
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2 block">Search</label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search products..."
                className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-[#EEF1FB] text-sm text-[#090909] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#183fad]"
              />
            </div>
          </div>
          <div>
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2 block">Category</label>
            <div className="flex flex-wrap gap-2">
              {categories.map((c) => (
                <button
                  key={c}
                  onClick={() => setCategory(c)}
                  className={\`px-3 py-1.5 rounded-full text-xs font-medium transition-all \${
                    category === c ? "bg-[#183fad] text-white" : "bg-[#EEF1FB] text-[#090909]/70 hover:bg-[#183fad]/10"
                  }\`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        </div>
      </motion.aside>
    </>
  );
}
`);
console.log('filter done');
