"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Trash2 } from "lucide-react";
import { api } from "@/lib/api";
import { getMenuImage } from "@/lib/menuImages";

export default function ManageMenu({ menu, onRefresh, setError }) {
  const [form, setForm] = useState({
    name: "",
    category: "",
    price: "",
    description: "",
    image_url: "",
  });

  const handleAdd = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await api.createMenuItem({
        name: form.name,
        category: form.category,
        price: parseFloat(form.price),
        description: form.description || null,
        image_url: form.image_url.trim() || null,
      });
      setForm({
        name: "",
        category: "",
        price: "",
        description: "",
        image_url: "",
      });
      onRefresh();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Remove this item?")) return;
    try {
      await api.deleteMenuItem(id);
      onRefresh();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="flex-1 glass-strong rounded-3xl p-6 overflow-y-auto max-h-[calc(100vh-2rem)]">
      <h2 className="text-2xl font-bold mb-6">Manage Menu</h2>

      <form
        onSubmit={handleAdd}
        className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-8 glass rounded-2xl p-4"
      >
        <input
          placeholder="Item name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
          className="px-3 py-2 rounded-xl bg-black/50 border border-white/10 focus:ring-2 focus:ring-accent/50 outline-none"
        />
        <input
          placeholder="Category"
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
          required
          className="px-3 py-2 rounded-xl bg-black/50 border border-white/10 focus:ring-2 focus:ring-accent/50 outline-none"
        />
        <input
          type="number"
          step="0.01"
          placeholder="Price"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
          required
          className="px-3 py-2 rounded-xl bg-black/50 border border-white/10 focus:ring-2 focus:ring-accent/50 outline-none"
        />
        <input
          placeholder="Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          className="px-3 py-2 rounded-xl bg-black/50 border border-white/10 focus:ring-2 focus:ring-accent/50 outline-none sm:col-span-2"
        />
        <input
          placeholder="Image URL (optional)"
          value={form.image_url}
          onChange={(e) => setForm({ ...form, image_url: e.target.value })}
          className="px-3 py-2 rounded-xl bg-black/50 border border-white/10 focus:ring-2 focus:ring-accent/50 outline-none"
        />
        <button
          type="submit"
          className="flex items-center justify-center gap-2 py-2 rounded-xl bg-gradient-to-r from-accent to-accent-dark font-bold sm:col-span-2 lg:col-span-1"
        >
          <Plus size={18} /> Add item
        </button>
      </form>

      <div className="grid sm:grid-cols-2 gap-3">
        {menu.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: i * 0.03 }}
            className="flex gap-3 glass rounded-2xl p-3"
          >
            <img
              src={getMenuImage(item)}
              alt=""
              className="w-20 h-14 object-cover rounded-xl"
            />
            <div className="flex-1 min-w-0">
              <p className="font-semibold truncate">{item.name}</p>
              <p className="text-xs text-slate-400">
                {item.category} · ₹{item.price}
              </p>
            </div>
            <button
              type="button"
              onClick={() => handleDelete(item.id)}
              className="text-red-400 hover:bg-red-500/10 p-2 rounded-lg"
            >
              <Trash2 size={16} />
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
