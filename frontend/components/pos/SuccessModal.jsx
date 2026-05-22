"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export default function SuccessModal({ show, onClose }) {
  if (!show) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[60] flex items-center justify-center pointer-events-none"
    >
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        className="glass-strong rounded-3xl px-8 py-6 flex flex-col items-center shadow-glow border border-emerald-500/30 pointer-events-auto"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", delay: 0.1 }}
        >
          <CheckCircle2 size={56} className="text-emerald-400" />
        </motion.div>
        <p className="font-bold text-xl mt-3">Order placed!</p>
        <p className="text-slate-400 text-sm">Bill generated successfully</p>
      </motion.div>
    </motion.div>
  );
}
