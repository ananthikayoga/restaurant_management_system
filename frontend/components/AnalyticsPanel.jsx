export default function AnalyticsPanel({ analytics }) {
  return (
    <section className="panel">
      <h2>Admin Analytics</h2>
      <div className="stats">
        <div className="card stat">
          <span>Total Orders</span>
          <strong>{analytics.total_orders}</strong>
        </div>
        <div className="card stat">
          <span>Today&apos;s Revenue</span>
          <strong>₹{analytics.daily_revenue.toFixed(2)}</strong>
        </div>
        <div className="card stat">
          <span>Total Revenue</span>
          <strong>₹{analytics.total_revenue.toFixed(2)}</strong>
        </div>
      </div>

      <h3>Top Selling Items</h3>
      {analytics.top_selling_items.length === 0 ? (
        <p className="muted">No sales data yet.</p>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>Item</th>
              <th>Qty Sold</th>
              <th>Revenue</th>
            </tr>
          </thead>
          <tbody>
            {analytics.top_selling_items.map((row) => (
              <tr key={row.item_name}>
                <td>{row.item_name}</td>
                <td>{row.total_quantity}</td>
                <td>₹{row.revenue.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}
