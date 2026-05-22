const API_BASE = process.env.NEXT_PUBLIC_API_URL || "";

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { "Content-Type": "application/json", ...options.headers },
    ...options,
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    const detail = err.detail;
    const message =
      typeof detail === "string"
        ? detail
        : Array.isArray(detail)
          ? detail.map((d) => d.msg).join(", ")
          : res.statusText;
    throw new Error(message);
  }
  if (res.status === 204) return null;
  return res.json();
}

export const api = {
  getMenu: () => request("/api/menu?available_only=false"),
  createMenuItem: (body) =>
    request("/api/menu", { method: "POST", body: JSON.stringify(body) }),
  deleteMenuItem: (id) => request(`/api/menu/${id}`, { method: "DELETE" }),
  getOrders: () => request("/api/orders"),
  placeOrder: (body) =>
    request("/api/orders", { method: "POST", body: JSON.stringify(body) }),
  getAnalytics: () => request("/api/analytics/summary"),
};
