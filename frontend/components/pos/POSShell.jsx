"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { api } from "@/lib/api";
import Sidebar from "./Sidebar";
import MenuArea from "./MenuArea";
import OrderSummary from "./OrderSummary";
import OrdersView from "./OrdersView";
import AnalyticsView from "./AnalyticsView";
import ManageMenu from "./ManageMenu";
import BillModal from "./BillModal";
import SuccessModal from "./SuccessModal";
import { NAV_ITEMS } from "@/lib/categories";

export default function POSShell() {
  const [menu, setMenu] = useState([]);
  const [orders, setOrders] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeView, setActiveView] = useState("pos");
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [customerName, setCustomerName] = useState("Guest");
  const [cart, setCart] = useState({});
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [invoice, setInvoice] = useState(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const [isLight, setIsLight] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const [menuData, ordersData, analyticsData] = await Promise.all([
        api.getMenu(),
        api.getOrders(),
        api.getAnalytics(),
      ]);
      setMenu(menuData);
      setOrders(ordersData);
      setAnalytics(analyticsData);
    } catch (e) {
      setError(e.message || "Failed to load data");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => {
    document.documentElement.classList.toggle("light", isLight);
    document.documentElement.classList.toggle("dark", !isLight);
  }, [isLight]);

  const categories = useMemo(
    () => [...new Set(menu.filter((m) => m.is_available).map((m) => m.category))],
    [menu]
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

  const handleCheckout = async () => {
    setError("");
    const items = Object.entries(cart).map(([menu_item_id, quantity]) => ({
      menu_item_id: Number(menu_item_id),
      quantity,
    }));
    if (!customerName.trim() || items.length === 0) {
      setError("Enter customer name and add at least one item.");
      return;
    }
    setCheckoutLoading(true);
    try {
      const order = await api.placeOrder({
        customer_name: customerName.trim(),
        items,
      });
      setInvoice(order);
      setCart({});
      setShowSuccess(true);
      await load();
      setTimeout(() => setShowSuccess(false), 2200);
    } catch (err) {
      setError(err.message);
    } finally {
      setCheckoutLoading(false);
    }
  };

  const mobileNav = (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-30 glass-strong border-t border-white/10 px-2 py-2 flex justify-around">
      {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
        <button
          key={id}
          type="button"
          onClick={() => setActiveView(id)}
          className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-xl text-xs ${
            activeView === id ? "text-accent" : "text-slate-500"
          }`}
        >
          <Icon size={20} />
          {label}
        </button>
      ))}
    </div>
  );

  return (
    <div
      className={`min-h-screen p-3 sm:p-4 pb-24 lg:pb-4 ${
        isLight ? "bg-slate-100" : "bg-black"
      }`}
    >
      {error && (
        <div className="mb-3 px-4 py-2 rounded-xl bg-red-500/20 border border-red-500/40 text-red-300 text-sm">
          {error}
        </div>
      )}

      <div className="flex gap-4 max-w-[1800px] mx-auto">
        <Sidebar
          categories={categories}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          activeView={activeView}
          onViewChange={setActiveView}
          cartCount={cartCount}
        />

        {activeView === "pos" && (
          <>
            <MenuArea
              menu={menu}
              loading={loading}
              search={search}
              onSearchChange={setSearch}
              activeCategory={activeCategory}
              onCategoryChange={setActiveCategory}
              categories={categories}
              cart={cart}
              onQuantityChange={updateQty}
              customerName={customerName}
              onCustomerNameChange={setCustomerName}
              isLight={isLight}
              onToggleTheme={() => setIsLight((v) => !v)}
            />
            <div className="hidden xl:block">
              <OrderSummary
                menu={menu}
                cart={cart}
                onQuantityChange={updateQty}
                onClearCart={() => setCart({})}
                onCheckout={handleCheckout}
                checkoutLoading={checkoutLoading}
              />
            </div>
          </>
        )}

        {activeView === "orders" && <OrdersView orders={orders} />}
        {activeView === "analytics" && (
          <AnalyticsView analytics={analytics} />
        )}
        {activeView === "manage" && (
          <ManageMenu menu={menu} onRefresh={load} setError={setError} />
        )}
      </div>

      {activeView === "pos" && (
        <div className="xl:hidden mt-4">
          <OrderSummary
            menu={menu}
            cart={cart}
            onQuantityChange={updateQty}
            onClearCart={() => setCart({})}
            onCheckout={handleCheckout}
            checkoutLoading={checkoutLoading}
          />
        </div>
      )}

      {mobileNav}

      <AnimatePresence>
        {invoice && (
          <BillModal key="bill" invoice={invoice} onClose={() => setInvoice(null)} />
        )}
        {showSuccess && (
          <SuccessModal key="success" show onClose={() => setShowSuccess(false)} />
        )}
      </AnimatePresence>
    </div>
  );
}
