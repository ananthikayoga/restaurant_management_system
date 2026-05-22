"use client";

import { motion } from "framer-motion";
import { QrCode, X } from "lucide-react";

export default function BillModal({ invoice, onClose }) {
  if (!invoice) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, y: 24 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 24 }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md glass-strong rounded-3xl p-6 shadow-glow border border-accent/20"
      >
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-xl font-bold">Invoice #{invoice.id}</h3>
            <p className="text-slate-400 text-sm">{invoice.customer_name}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl hover:bg-white/10"
          >
            <X size={20} />
          </button>
        </div>

        <ul className="space-y-2 mb-4 max-h-48 overflow-y-auto">
          {invoice.items.map((line) => (
            <li
              key={line.id}
              className="flex justify-between text-sm py-1 border-b border-white/5"
            >
              <span>
                {line.item_name} × {line.quantity}
              </span>
              <span className="text-accent font-medium">
                ₹{line.line_total.toFixed(2)}
              </span>
            </li>
          ))}
        </ul>

        <div className="space-y-1 text-sm mb-4">
          <div className="flex justify-between text-slate-400">
            <span>Subtotal</span>
            <span>₹{invoice.subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-slate-400">
            <span>GST</span>
            <span>₹{invoice.tax_amount.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-lg font-bold pt-2">
            <span>Total</span>
            <span className="text-accent">₹{invoice.total_amount.toFixed(2)}</span>
          </div>
        </div>

        <div className="flex flex-col items-center p-4 rounded-2xl glass mb-4">
          <QrCode size={120} className="text-accent opacity-90" />
          <p className="text-xs text-slate-400 mt-2">Scan to pay · UPI / Card</p>
          <p className="text-lg font-mono font-bold text-accent mt-1">
            ₹{invoice.total_amount.toFixed(2)}
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="w-full py-3 rounded-2xl bg-gradient-to-r from-accent to-accent-dark font-bold text-white"
        >
          Done
        </button>
      </motion.div>
    </motion.div>
  );
}
