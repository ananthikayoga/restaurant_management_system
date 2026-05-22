"use client";

import { useMemo, useState } from "react";
import { api } from "@/lib/api";
import { sortCategories } from "@/lib/categories";
import FoodCard from "@/components/FoodCard";

export default function MenuPanel({ menu, onRefresh, setError }) {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [showAdmin, setShowAdmin] = useState(false);
  const [form, setForm] = useState({
    name: "",
    category: "",
    price: "",
    description: "",
    image_url: "",
  });

  const available = menu.filter((m) => m.is_available);

  const categories = useMemo(
    () => sortCategories([...new Set(available.map((m) => m.category))]),
    [available]
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return available.filter((item) => {
      const matchCat =
        activeCategory === "All" || item.category === activeCategory;
      const matchSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        (item.description || "").toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [available, activeCategory, search]);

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
    setError("");
    try {
      await api.deleteMenuItem(id);
      onRefresh();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section className="menu-page">
      <header className="menu-page__header">
        <h2 className="menu-page__brand">Restaurant Menu</h2>
        <input
          type="search"
          className="menu-page__search"
          placeholder="Search dishes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button
          type="button"
          className="menu-page__admin-toggle"
          onClick={() => setShowAdmin((v) => !v)}
        >
          {showAdmin ? "Hide" : "Manage"} menu
        </button>
      </header>

      <nav className="menu-page__categories" aria-label="Categories">
        <button
          type="button"
          className={activeCategory === "All" ? "active" : ""}
          onClick={() => setActiveCategory("All")}
        >
          All
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            className={activeCategory === cat ? "active" : ""}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </nav>

      {showAdmin && (
        <form className="menu-admin-form" onSubmit={handleAdd}>
          <input
            placeholder="Item name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />
          <input
            placeholder="Category"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            required
          />
          <input
            type="number"
            step="0.01"
            placeholder="Price"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
            required
          />
          <input
            placeholder="Description"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
          <input
            placeholder="Image URL (optional)"
            value={form.image_url}
            onChange={(e) => setForm({ ...form, image_url: e.target.value })}
          />
          <button type="submit">Add item</button>
        </form>
      )}

      {filtered.length === 0 ? (
        <p className="menu-page__empty">No dishes found.</p>
      ) : (
        <div className="food-grid">
          {filtered.map((item) => (
            <FoodCard
              key={item.id}
              item={item}
              variant="menu"
              onDelete={showAdmin ? handleDelete : undefined}
            />
          ))}
        </div>
      )}
    </section>
  );
}
