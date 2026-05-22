"use client";

import { useEffect, useMemo, useState } from "react";
import { api } from "@/lib/api";
import { sortCategories } from "@/lib/categories";
import FoodCard from "@/components/FoodCard";

export default function OrderPanel({ menu, onOrderPlaced, setError }) {
  const [customerName, setCustomerName] = useState("");
  const [cart, setCart] = useState({});
  const [invoice, setInvoice] = useState(null);
  const [activeCategory, setActiveCategory] = useState("");

  const available = menu.filter((m) => m.is_available);

  const categories = useMemo(
    () => sortCategories([...new Set(available.map((m) => m.category))]),
    [available]
  );

  useEffect(() => {
    if (categories.length && !categories.includes(activeCategory)) {
      setActiveCategory(categories[0]);
    }
  }, [categories, activeCategory]);

  const itemsInCategory = useMemo(
    () => available.filter((m) => m.category === activeCategory),
    [available, activeCategory]
  );

  const cartCount = Object.values(cart).reduce((n, q) => n + q, 0);

  const updateQty = (id, qty) => {
    setCart((prev) => {
      const next = { ...prev };
      if (qty <= 0) delete next[id];
      else next[id] = qty;
      return next;
    });
  };

  const subtotal = available.reduce((sum, item) => {
    const qty = cart[item.id] || 0;
    return sum + item.price * qty;
  }, 0);

  const gstRate = 0.18;
  const tax = Math.round(subtotal * gstRate * 100) / 100;
  const total = Math.round((subtotal + tax) * 100) / 100;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    const items = Object.entries(cart).map(([menu_item_id, quantity]) => ({
      menu_item_id: Number(menu_item_id),
      quantity,
    }));
    if (!customerName.trim() || items.length === 0) {
      setError("Enter customer name and add at least one item.");
      return;
    }
    try {
      const order = await api.placeOrder({
        customer_name: customerName,
        items,
      });
      setInvoice(order);
      setCart({});
      setCustomerName("");
      onOrderPlaced();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section className="panel">
      <h2>Place Order</h2>
      <form className="card" onSubmit={handleSubmit}>
        <input
          placeholder="Customer name"
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
          required
        />

        {categories.length > 0 ? (
          <>
            <nav className="category-tabs" aria-label="Menu categories">
              {categories.map((cat) => {
                const count = available
                  .filter((m) => m.category === cat)
                  .reduce((n, m) => n + (cart[m.id] || 0), 0);
                return (
                  <button
                    key={cat}
                    type="button"
                    className={activeCategory === cat ? "active" : ""}
                    onClick={() => setActiveCategory(cat)}
                  >
                    {cat}
                    {count > 0 && <span className="tab-badge">{count}</span>}
                  </button>
                );
              })}
            </nav>

            <p className="category-heading">{activeCategory}</p>
            {itemsInCategory.length === 0 ? (
              <p className="muted">No items in this category.</p>
            ) : (
              <div className="food-grid food-grid--order">
                {itemsInCategory.map((item) => (
                  <FoodCard
                    key={item.id}
                    item={item}
                    variant="order"
                    quantity={cart[item.id] || 0}
                    onQuantityChange={updateQty}
                  />
                ))}
              </div>
            )}
          </>
        ) : (
          <p className="muted">No menu items available.</p>
        )}

        {cartCount > 0 && (
          <p className="cart-hint">
            {cartCount} item{cartCount !== 1 ? "s" : ""} in cart (all categories)
          </p>
        )}
        <div className="bill-preview">
          <p>Subtotal: ₹{subtotal.toFixed(2)}</p>
          <p>GST (18%): ₹{tax.toFixed(2)}</p>
          <p>
            <strong>Total: ₹{total.toFixed(2)}</strong>
          </p>
        </div>
        <button type="submit">Place Order & Generate Bill</button>
      </form>

      {invoice && (
        <div className="card invoice">
          <h3>Invoice #{invoice.id}</h3>
          <p>Customer: {invoice.customer_name}</p>
          <ul>
            {invoice.items.map((line) => (
              <li key={line.id}>
                {line.item_name} × {line.quantity} = ₹
                {line.line_total.toFixed(2)}
              </li>
            ))}
          </ul>
          <p>Subtotal: ₹{invoice.subtotal.toFixed(2)}</p>
          <p>Tax: ₹{invoice.tax_amount.toFixed(2)}</p>
          <p>
            <strong>Total: ₹{invoice.total_amount.toFixed(2)}</strong>
          </p>
        </div>
      )}
    </section>
  );
}
