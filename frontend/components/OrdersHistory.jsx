export default function OrdersHistory({ orders }) {
  return (
    <section className="panel">
      <h2>Order History</h2>
      {orders.length === 0 ? (
        <p className="muted">No orders yet.</p>
      ) : (
        <div className="grid">
          {orders.map((order) => (
            <article key={order.id} className="card">
              <h3>Order #{order.id}</h3>
              <p>{order.customer_name}</p>
              <p className="muted">
                {new Date(order.created_at).toLocaleString()}
              </p>
              <ul>
                {order.items.map((line) => (
                  <li key={line.id}>
                    {line.item_name} × {line.quantity}
                  </li>
                ))}
              </ul>
              <p>
                <strong>₹{order.total_amount.toFixed(2)}</strong> (incl. GST)
              </p>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
