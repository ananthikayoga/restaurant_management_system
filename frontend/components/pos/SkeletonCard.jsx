"use client";

import { motion } from "framer-motion";

export default function SkeletonCard() {
  return (
    <motion.div
      className="rounded-2xl overflow-hidden glass animate-pulse"
      initial={{ opacity: 0.4 }}
      animate={{ opacity: [0.4, 0.7, 0.4] }}
      transition={{ duration: 1.5, repeat: Infinity }}
    >
      <div className="aspect-video bg-neutral-700/50" />
      <div className="p-4 space-y-3">
        <div className="h-4 bg-neutral-700/50 rounded-lg w-3/4" />
        <div className="h-3 bg-neutral-700/40 rounded w-1/2" />
        <div className="h-8 bg-neutral-700/40 rounded-xl w-full" />
      </div>
    </motion.div>
  );
}
