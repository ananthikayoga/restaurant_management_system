"use client";

import { motion } from "framer-motion";
import { Minus, Plus, Sparkles } from "lucide-react";
import { getMenuImage } from "@/lib/menuImages";

export default function FoodCardPremium({ item, quantity = 0, onQuantityChange }) {
  const imageSrc = getMenuImage(item);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -6, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300, damping: 24 }}
      className="group rounded-2xl overflow-hidden glass shadow-card hover:shadow-glow border border-white/5"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-neutral-900">
        <img
          src={imageSrc}
          alt={item.name}
          className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
        <span
          className={`absolute top-3 right-3 px-2.5 py-1 rounded-full text-xs font-semibold ${
            item.is_available
              ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
              : "bg-red-500/20 text-red-400 border border-red-500/30"
          }`}
        >
          {item.is_available ? "Available" : "Sold out"}
        </span>
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-1">
          <h3 className="font-bold text-slate-100 leading-tight">{item.name}</h3>
          <span className="text-accent font-bold text-lg shrink-0">
            ₹{item.price.toFixed(0)}
          </span>
        </div>
        <p className="text-xs text-accent/80 font-medium mb-1">{item.category}</p>
        <p className="text-sm text-slate-400 line-clamp-2 mb-4 min-h-[2.5rem]">
          {item.description || "Chef's special — freshly prepared."}
        </p>

        {item.is_available && onQuantityChange && (
          <div className="flex items-center justify-between gap-2">
            <motion.div
              className="flex items-center rounded-xl glass-strong p-1"
              whileTap={{ scale: 0.98 }}
            >
              <button
                type="button"
                onClick={() => onQuantityChange(item.id, Math.max(0, quantity - 1))}
                className="w-9 h-9 flex items-center justify-center rounded-lg hover:bg-white/10 text-slate-300 transition-colors"
                aria-label="Decrease"
              >
                <Minus size={16} />
              </button>
              <motion.span
                key={quantity}
                initial={{ scale: 1.3 }}
                animate={{ scale: 1 }}
                className="w-8 text-center font-bold text-accent"
              >
                {quantity}
              </motion.span>
              <button
                type="button"
                onClick={() => onQuantityChange(item.id, quantity + 1)}
                className="w-9 h-9 flex items-center justify-center rounded-lg bg-gradient-to-r from-accent to-accent-glow text-white shadow-glow hover:opacity-90 transition-opacity"
                aria-label="Increase"
              >
                <Plus size={16} />
              </button>
            </motion.div>
            {quantity > 0 && (
              <motion.span
                initial={{ opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center gap-1 text-xs text-accent"
              >
                <Sparkles size={12} /> In cart
              </motion.span>
            )}
          </div>
        )}
      </div>
    </motion.article>
  );
}
