"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import FoodCardPremium from "./FoodCardPremium";
import SkeletonCard from "./SkeletonCard";
import TopBar from "./TopBar";
import { sortCategories, getCategoryIcon } from "@/lib/categories";

export default function MenuArea({
  menu,
  loading,
  search,
  onSearchChange,
  activeCategory,
  onCategoryChange,
  categories,
  cart,
  onQuantityChange,
  customerName,
  onCustomerNameChange,
  isLight,
  onToggleTheme,
}) {
  const available = menu.filter((m) => m.is_available);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return available.filter((item) => {
      const matchCat =
        activeCategory === "All" || item.category === activeCategory;
      const matchSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        (item.description || "").toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [available, activeCategory, search]);

  const chips = ["All", ...sortCategories(categories)];

  return (
    <div className="flex-1 min-w-0 flex flex-col">
      <TopBar
        search={search}
        onSearchChange={onSearchChange}
        customerName={customerName}
        onCustomerNameChange={onCustomerNameChange}
        isLight={isLight}
        onToggleTheme={onToggleTheme}
      />

      <div className="flex gap-2 flex-wrap mb-4 lg:hidden">
        {chips.map((cat) => {
          const Icon = cat === "All" ? null : getCategoryIcon(cat);
          return (
            <button
              key={cat}
              type="button"
              onClick={() => onCategoryChange(cat)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                activeCategory === cat
                  ? "bg-accent text-white shadow-glow"
                  : "glass text-slate-400"
              }`}
            >
              {Icon && <Icon size={14} />}
              {cat}
            </button>
          );
        })}
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <p className="text-slate-500 text-center py-16">No dishes found.</p>
      ) : (
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-4 pb-4"
        >
          {filtered.map((item) => (
            <FoodCardPremium
              key={item.id}
              item={item}
              quantity={cart[item.id] || 0}
              onQuantityChange={onQuantityChange}
            />
          ))}
        </motion.div>
      )}
    </div>
  );
}
