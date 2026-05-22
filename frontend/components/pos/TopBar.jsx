"use client";

import { motion } from "framer-motion";
import { Moon, Search, Sun, User } from "lucide-react";

export default function TopBar({
  search,
  onSearchChange,
  customerName,
  onCustomerNameChange,
  isLight,
  onToggleTheme,
}) {
  return (
    <motion.header
      initial={{ y: -12, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="glass-strong rounded-2xl px-4 py-3 mb-4 flex flex-wrap items-center gap-3 sticky top-0 z-20 shadow-glass"
    >
      <div className="relative flex-1 min-w-[200px] max-w-md">
        <Search
          className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          size={18}
        />
        <input
          type="search"
          placeholder="Search dishes, categories..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-black/50 border border-white/10 text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-accent/50 transition-shadow"
        />
      </div>

      <div className="flex items-center gap-2 px-3 py-2 rounded-xl glass border border-white/10">
        <User size={16} className="text-accent" />
        <input
          type="text"
          placeholder="Customer name"
          value={customerName}
          onChange={(e) => onCustomerNameChange(e.target.value)}
          className="bg-transparent border-none outline-none text-sm w-28 sm:w-36 placeholder:text-slate-500"
        />
      </div>

      <button
        type="button"
        onClick={onToggleTheme}
        className="p-2.5 rounded-xl glass hover:bg-white/10 transition-colors"
        aria-label="Toggle theme"
      >
        {isLight ? <Moon size={18} /> : <Sun size={18} className="text-accent" />}
      </button>
    </motion.header>
  );
}
