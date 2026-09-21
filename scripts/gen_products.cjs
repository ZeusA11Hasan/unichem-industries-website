const fs=require('fs');
const target='src/pages/ProductsPage.tsx';
const head=`import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingCart, Heart, Search, Grid3X3, List, Star } from "lucide-react";
import { products } from "../data/products";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import CartDrawer from "../components/CartDrawer";
import CartFloatingButton from "../components/CartFloatingButton";
import Toast from "../components/ui/Toast";
import ProductDetailModal from "../components/ProductDetailModal";
import type { Product } from "../data/products";

type SortOption = "newest" | "popular" | "price-asc" | "price-desc" | "alpha";

export default function ProductsPage() {
`;
fs.writeFileSync(target, head);
const body=`  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [maxPrice, setMaxPrice] = useState(500);
  const [minRating, setMinRating] = useState(0);
  const [sort, setSort] = useState<SortOption>("newest");
  const [availability, setAvailability] = useState("all");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const { addToCart, isInCart, increment } = useCart();
  const { toggle, isInWishlist } = useWishlist();
  const openDetail = (p: Product) => setSelectedProduct(p);

  const filtered = useMemo(() => {
    let list = products.filter((p) => {
      const q = search.toLowerCase();
      const ms = !q || p.name.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q);
      const mc = category === "All" || p.category === category;
      const mp = p.price <= maxPrice;
      const mr = p.rating >= minRating;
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

  const resetFilters = () => {
    setSearch(""); setCategory("All"); setMaxPrice(500); setMinRating(0); setSort("newest"); setAvailability("all");
  };

  return (
    <div className="min-h-screen bg-[#EEF1FB]">
      <Toast />
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-[#090909]">Products</h1>
            <p className="text-gray-500 mt-1">{filtered.length} results</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden md:flex rounded-full border border-gray-200 bg-white p-1">
              <button onClick={() => setView("grid")} className={"p-2 rounded-full transition-all " + (view === "grid" ? "bg-[#183fad] text-white" : "text-gray-400")} aria-label="Grid view"><Grid3X3 className="h-4 w-4" /></button>
              <button onClick={() => setView("list")} className={"p-2 rounded-full transition-all " + (view === "list" ? "bg-[#183fad] text-white" : "text-gray-400")} aria-label="List view"><List className="h-4 w-4" /></button>
            </div>
          </div>
        </div>

        <div className={"flex gap-6 " + (view === "grid" ? "flex-col lg:flex-row" : "flex-col")}>
          <aside className="hidden lg:block w-72 shrink-0">
            <div className="sticky top-24 rounded-3xl bg-white p-6 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-[#090909]">Filters</h3>
                <button onClick={resetFilters} className="text-xs text-[#183fad] hover:underline">Reset all</button>
              </div>
`;
fs.appendFileSync(target, body);
console.log('body1');
