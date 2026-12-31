import Icon from "./Icon.jsx";

function SummaryCard({ label, value, note, icon, accent, trend }) {
  return (
    <article className="summary-card">
      <div className="summary-top">
        <span>{label}</span>
        <span className={`summary-icon ${accent}`}><Icon name={icon} size={19} /></span>
      </div>
      <div className="summary-value">{value.toLocaleString()}</div>
      <div className="summary-bottom">
        <span>{note}</span>
        <span className={`summary-trend ${accent}`}>
          <Icon name="arrow" size={13} /> {trend}
        </span>
      </div>
    </article>
  );
}

function SummaryCards({ summary }) {
  const cards = [
    {
      label: "Total items",
      value: summary.totalUnits,
      note: "Across all categories",
      icon: "box",
      accent: "green",
      trend: "+12.8%",
    },
    {
      label: "Ready to recycle",
      value: summary.readyItems,
      note: "Batches ready for pickup",
      icon: "leaf",
      accent: "sage",
      trend: "+4 this week",
    },
    {
      label: "Needs inspection",
      value: summary.needsInspection,
      note: "Items awaiting review",
      icon: "search",
      accent: "amber",
      trend: "Needs attention",
    },
    {
      label: "Active categories",
      value: summary.activeCategories,
      note: "Unique item types tracked",
      icon: "grid",
      accent: "blue",
      trend: "View all",
    },
  ];

  return (
    <section className="summary-grid" aria-label="Inventory summary">
      {cards.map((card) => <SummaryCard key={card.label} {...card} />)}
    </section>
  );
}

export default SummaryCards;
