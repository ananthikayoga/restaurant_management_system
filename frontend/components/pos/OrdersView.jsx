"use client";

import { motion } from "framer-motion";
import { Clock } from "lucide-react";

export default function OrdersView({ orders }) {
  return (
    <div className="flex-1 glass-strong rounded-3xl p-6 overflow-y-auto max-h-[calc(100vh-2rem)]">
      <h2 className="text-2xl font-bold mb-6">Order History</h2>
      {orders.length === 0 ? (
        <p className="text-slate-500 text-center py-12">No orders yet.</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {orders.map((order, i) => (
            <motion.article
              key={order.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="glass rounded-2xl p-4 border border-white/5 hover:border-accent/30 transition-colors"
            >
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-bold">Order #{order.id}</h3>
                <span className="text-accent font-bold">
                  ₹{order.total_amount.toFixed(0)}
                </span>
              </div>
              <p className="text-sm text-slate-300">{order.customer_name}</p>
              <p className="text-xs text-slate-500 flex items-center gap-1 mt-1">
                <Clock size={12} />
                {new Date(order.created_at).toLocaleString()}
              </p>
              <ul className="mt-3 text-sm text-slate-400 space-y-0.5">
                {order.items.map((line) => (
                  <li key={line.id}>
                    {line.item_name} × {line.quantity}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      )}
    </div>
  );
}
