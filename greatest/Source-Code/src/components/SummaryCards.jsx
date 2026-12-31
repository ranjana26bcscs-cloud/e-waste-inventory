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
      label: "Total devices",
      value: summary.totalDevices,
      note: "Across all inventory",
      icon: "box",
      accent: "green",
      trend: "Tracked",
    },
    {
      label: "Pending disposal",
      value: summary.pendingDisposal,
      note: "Ready for recycling pickup",
      icon: "leaf",
      accent: "sage",
      trend: "Awaiting pickup",
    },
    {
      label: "Recycled devices",
      value: summary.recycledDevices,
      note: "Marked as recycled",
      icon: "leaf",
      accent: "blue",
      trend: "Processed",
    },
    {
      label: "Damaged devices",
      value: summary.damagedDevices,
      note: "Marked as damaged",
      icon: "search",
      accent: "amber",
      trend: "Needs attention",
    },
  ];

  return (
    <section className="summary-grid" aria-label="Inventory summary">
      {cards.map((card) => <SummaryCard key={card.label} {...card} />)}
    </section>
  );
}

export default SummaryCards;
