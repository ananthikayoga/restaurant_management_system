"use client";

import { motion } from "framer-motion";
import { UtensilsCrossed } from "lucide-react";
import { getCategoryIcon, NAV_ITEMS, sortCategories } from "@/lib/categories";

export default function Sidebar({
  categories,
  activeCategory,
  onCategoryChange,
  activeView,
  onViewChange,
  cartCount,
}) {
  const sorted = sortCategories(categories);

  return (
    <aside className="hidden lg:flex flex-col w-64 shrink-0 glass-strong rounded-3xl p-4 sticky top-4 h-[calc(100vh-2rem)] shadow-glass">
      <div className="flex items-center gap-3 px-2 py-3 mb-4 border-b border-white/10">
        <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-accent to-accent-dark flex items-center justify-center shadow-glow">
          <UtensilsCrossed className="text-white" size={22} />
        </div>
        <div>
          <p className="font-bold text-lg leading-tight">Savory</p>
          <p className="text-xs text-slate-400">Restaurant POS</p>
        </div>
      </div>

      <nav className="space-y-1 mb-6">
        {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => onViewChange(id)}
            className={`relative w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
              activeView === id
                ? "text-white"
                : "text-slate-400 hover:text-slate-200 hover:bg-white/5"
            }`}
          >
            {activeView === id && (
              <motion.div
                layoutId="nav-active"
                className="absolute inset-0 rounded-xl bg-gradient-to-r from-accent/30 to-accent/10 border border-accent/40 shadow-glow"
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
            )}
            <Icon size={18} className="relative z-10" />
            <span className="relative z-10">{label}</span>
            {id === "pos" && cartCount > 0 && (
              <span className="relative z-10 ml-auto bg-accent text-white text-xs font-bold px-2 py-0.5 rounded-full">
                {cartCount}
              </span>
            )}
          </button>
        ))}
      </nav>

      <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider px-2 mb-2">
        Categories
      </p>
      <div className="flex-1 overflow-y-auto space-y-1 pr-1 scrollbar-thin">
        <button
          type="button"
          onClick={() => onCategoryChange("All")}
          className={`relative w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-colors ${
            activeCategory === "All"
              ? "text-white"
              : "text-slate-400 hover:bg-white/5"
          }`}
        >
          {activeCategory === "All" && (
            <motion.div
              layoutId="cat-active"
              className="absolute inset-0 rounded-xl bg-white/10 border border-accent/30"
            />
          )}
          <span className="relative z-10 font-medium">All Items</span>
        </button>
        {sorted.map((cat) => {
          const Icon = getCategoryIcon(cat);
          return (
            <button
              key={cat}
              type="button"
              onClick={() => onCategoryChange(cat)}
              className={`relative w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-colors ${
                activeCategory === cat
                  ? "text-white"
                  : "text-slate-400 hover:bg-white/5"
              }`}
            >
              {activeCategory === cat && (
                <motion.div
                  layoutId="cat-active"
                  className="absolute inset-0 rounded-xl bg-white/10 border border-accent/30 shadow-glow"
                />
              )}
              <Icon size={18} className="relative z-10 text-accent" />
              <span className="relative z-10">{cat}</span>
            </button>
          );
        })}
      </div>
    </aside>
  );
}
