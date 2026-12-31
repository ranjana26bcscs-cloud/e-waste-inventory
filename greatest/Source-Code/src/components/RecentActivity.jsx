import Icon from "./Icon.jsx";

const activityItems = [
  { icon: "plus", tone: "green", title: "New items added", detail: "Dell Latitude 5420 · 24 units", time: "10:42 AM" },
  { icon: "search", tone: "amber", title: "Inspection needed", detail: "iPhone 12 · 18 units", time: "9:18 AM" },
  { icon: "leaf", tone: "blue", title: "Ready for recycling", detail: "HP LaserJet Pro · 7 units", time: "Yesterday" },
  { icon: "box", tone: "gray", title: "Inventory updated", detail: "Samsung monitor · 12 units", time: "Yesterday" },
];

function RecentActivity({ onNavigate }) {
  return (
    <div className="panel activity-panel">
      <div className="panel-heading">
        <div>
          <h2>Recent activity</h2>
          <p>Latest inventory updates</p>
        </div>
        <button className="text-button" onClick={() => onNavigate("Inventory")}>
          View all <Icon name="arrow" size={15} />
        </button>
      </div>
      <div className="activity-list">
        {activityItems.map((item) => (
          <div className="activity-item" key={item.title}>
            <span className={`activity-icon ${item.tone}`}>
              <Icon name={item.icon} size={17} />
            </span>
            <span className="activity-copy">
              <strong>{item.title}</strong>
              <small>{item.detail}</small>
            </span>
            <time>{item.time}</time>
          </div>
        ))}
      </div>
      <button className="activity-footer" onClick={() => onNavigate("Collections")}>
        See collection schedule <Icon name="arrow" size={15} />
      </button>
    </div>
  );
}

export default RecentActivity;
