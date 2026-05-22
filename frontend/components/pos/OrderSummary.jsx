"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Minus, Plus, Receipt, ShoppingBag, Trash2 } from "lucide-react";

const GST_RATE = 0.18;

export default function OrderSummary({
  menu,
  cart,
  onQuantityChange,
  onClearCart,
  onCheckout,
  checkoutLoading,
}) {
  const lines = menu
    .filter((m) => cart[m.id] > 0)
    .map((m) => ({
      ...m,
      qty: cart[m.id],
      lineTotal: m.price * cart[m.id],
    }));

  const subtotal = lines.reduce((s, l) => s + l.lineTotal, 0);
  const tax = Math.round(subtotal * GST_RATE * 100) / 100;
  const total = Math.round((subtotal + tax) * 100) / 100;

  return (
    <aside className="w-full lg:w-80 xl:w-96 shrink-0 flex flex-col glass-strong rounded-3xl shadow-glass overflow-hidden sticky top-4 max-h-[calc(100vh-2rem)]">
      <div className="p-4 border-b border-white/10 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ShoppingBag className="text-accent" size={20} />
          <h2 className="font-bold text-lg">Order Summary</h2>
        </div>
        {lines.length > 0 && (
          <button
            type="button"
            onClick={onClearCart}
            className="text-slate-400 hover:text-red-400 p-1 transition-colors"
            aria-label="Clear cart"
          >
            <Trash2 size={16} />
          </button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3 min-h-[120px]">
        <AnimatePresence mode="popLayout">
          {lines.length === 0 ? (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-slate-500 text-sm text-center py-8"
            >
              Cart is empty. Add items from the menu.
            </motion.p>
          ) : (
            lines.map((line) => (
              <motion.div
                key={line.id}
                layout
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                className="flex gap-3 p-3 rounded-xl glass"
              >
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm truncate">{line.name}</p>
                  <p className="text-xs text-slate-400">
                    ₹{line.price} × {line.qty}
                  </p>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      onQuantityChange(line.id, Math.max(0, line.qty - 1))
                    }
                    className="w-7 h-7 rounded-lg bg-white/5 flex items-center justify-center hover:bg-white/10"
                  >
                    <Minus size={14} />
                  </button>
                  <span className="w-5 text-center text-sm font-bold text-accent">
                    {line.qty}
                  </span>
                  <button
                    type="button"
                    onClick={() => onQuantityChange(line.id, line.qty + 1)}
                    className="w-7 h-7 rounded-lg bg-accent/20 flex items-center justify-center text-accent hover:bg-accent/30"
                  >
                    <Plus size={14} />
                  </button>
                </div>
                <p className="text-sm font-semibold text-accent shrink-0">
                  ₹{line.lineTotal.toFixed(0)}
                </p>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>

      <div className="p-4 border-t border-white/10 space-y-2 glass-strong">
        <div className="flex justify-between text-sm text-slate-400">
          <span>Subtotal</span>
          <span>₹{subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-sm text-slate-400">
          <span>GST (18%)</span>
          <span>₹{tax.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-lg font-bold pt-2 border-t border-white/10">
          <span>Total</span>
          <span className="text-accent">₹{total.toFixed(2)}</span>
        </div>

        <motion.button
          type="button"
          disabled={lines.length === 0 || checkoutLoading}
          onClick={onCheckout}
          whileHover={{ scale: lines.length ? 1.02 : 1 }}
          whileTap={{ scale: lines.length ? 0.98 : 1 }}
          className="w-full mt-3 py-3.5 rounded-2xl font-bold text-white bg-gradient-to-r from-accent via-accent-glow to-accent-dark shadow-glow disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2 animate-pulse-glow"
        >
          <Receipt size={18} />
          {checkoutLoading ? "Processing..." : "Checkout & Bill"}
        </motion.button>
      </div>
    </aside>
  );
}
