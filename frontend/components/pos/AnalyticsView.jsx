"use client";

import { motion } from "framer-motion";
import { IndianRupee, ShoppingCart, TrendingUp } from "lucide-react";

export default function AnalyticsView({ analytics }) {
  if (!analytics) return null;

  const stats = [
    {
      label: "Total Orders",
      value: analytics.total_orders,
      icon: ShoppingCart,
    },
    {
      label: "Today's Revenue",
      value: `₹${analytics.daily_revenue.toFixed(0)}`,
      icon: TrendingUp,
    },
    {
      label: "Total Revenue",
      value: `₹${analytics.total_revenue.toFixed(0)}`,
      icon: IndianRupee,
    },
  ];

  return (
    <div className="flex-1 glass-strong rounded-3xl p-6 overflow-y-auto max-h-[calc(100vh-2rem)]">
      <h2 className="text-2xl font-bold mb-6">Analytics</h2>
      <div className="grid sm:grid-cols-3 gap-4 mb-8">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="glass rounded-2xl p-5 border border-accent/10"
          >
            <s.icon className="text-accent mb-2" size={24} />
            <p className="text-xs text-slate-400 uppercase tracking-wide">
              {s.label}
            </p>
            <p className="text-2xl font-bold text-accent mt-1">{s.value}</p>
          </motion.div>
        ))}
      </div>

      <h3 className="font-semibold mb-3">Top Selling Items</h3>
      {analytics.top_selling_items.length === 0 ? (
        <p className="text-slate-500">No sales data yet.</p>
      ) : (
        <div className="space-y-2">
          {analytics.top_selling_items.map((row, i) => (
            <motion.div
              key={row.item_name}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className="flex justify-between items-center glass rounded-xl px-4 py-3"
            >
              <span>{row.item_name}</span>
              <span className="text-slate-400 text-sm">
                {row.total_quantity} sold · ₹{row.revenue.toFixed(0)}
              </span>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
