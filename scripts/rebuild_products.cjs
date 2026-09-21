const fs = require('fs');
const target = 'src/pages/ProductsPage.tsx';
const imports = `import { useState, useMemo } from "react";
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
  const [search, setSearch] = useState("");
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
`;
fs.writeFileSync(target, imports);
console.log('imports+state+return start written');
