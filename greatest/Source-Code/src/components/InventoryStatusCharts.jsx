const chartColors = {
  amber: "#d2a96d",
  green: "#638f7d",
  sage: "#91b38f",
  blue: "#8a9db7",
};

function StatusBarChart({ title, description, items, color }) {
  const largestValue = Math.max(1, ...items.map((item) => item.quantity));

  return (
    <section className="panel status-chart-panel">
      <div className="panel-heading">
        <div>
          <h2>{title}</h2>
          <p>{description}</p>
        </div>
      </div>
      <div className="status-chart-list">
        {items.map((item) => (
          <div className="status-chart-row" key={item.name}>
            <div className="status-chart-label">
              <span>{item.name}</span>
              <strong>{item.quantity.toLocaleString()}</strong>
            </div>
            <div
              className="status-chart-track"
              role="img"
              aria-label={`${item.name}: ${item.quantity} devices`}
            >
              <span
                className="status-chart-fill"
                style={{
                  width: `${(item.quantity / largestValue) * 100}%`,
                  backgroundColor: chartColors[color],
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function InventoryStatusCharts({ conditionBreakdown, disposalBreakdown }) {
  return (
    <section className="status-charts-grid" aria-label="Inventory status charts">
      <StatusBarChart
        title="Device conditions"
        description="Grouped by damage and inspection status"
        items={conditionBreakdown}
        color="amber"
      />
      <StatusBarChart
        title="Disposal status"
        description="Progress from pickup queue to recycling"
        items={disposalBreakdown}
        color="green"
      />
    </section>
  );
}

export default InventoryStatusCharts;
