import Icon from "./Icon.jsx";

const navigation = [
  { label: "Dashboard", icon: "grid" },
  { label: "Inventory", icon: "box" },
  { label: "Add E-Waste", icon: "plus", action: "add" },
  { label: "Reports", icon: "chart" },
  { label: "Settings", icon: "settings" },
];

function Sidebar({
  activePage,
  isOpen,
  onAddItem,
  onClose,
  onNavigate,
  totalItems,
  totalUnits,
}) {
  return (
    <>
      {isOpen && (
        <button
          className="sidebar-backdrop"
          aria-label="Close navigation"
          onClick={onClose}
        />
      )}
      <aside className={`sidebar ${isOpen ? "sidebar-open" : ""}`}>
        <a className="brand" href="#" onClick={() => onNavigate("Dashboard")}>
          <span className="brand-mark"><Icon name="leaf" size={22} /></span>
          <span>green<span className="brand-light">cycle</span></span>
        </a>

        <div className="workspace-label">WORKSPACE</div>
        <button className="workspace-switcher">
          <span className="workspace-avatar">EC</span>
          <span className="workspace-copy">
            <strong>EcoCycle Center</strong>
            <small>Recycling facility</small>
          </span>
          <Icon name="down" size={16} />
        </button>

        <div className="nav-heading">MENU</div>
        <nav className="main-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <button
              key={item.label}
              className={`nav-link ${activePage === item.label ? "nav-link-active" : ""}`}
              onClick={() => {
                if (item.action === "add") {
                  onAddItem();
                } else {
                  onNavigate(item.label);
                }
              }}
            >
              <Icon name={item.icon} size={19} />
              <span>{item.label}</span>
              {item.label === "Inventory" && (
                <span className="nav-count">{totalItems}</span>
              )}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="impact-card">
            <span className="impact-icon"><Icon name="leaf" size={19} /></span>
            <strong>Making an impact</strong>
            <p>Your team has diverted <b>{totalUnits} items</b> from landfill.</p>
            <div className="impact-progress">
              <span style={{ width: `${Math.min(100, totalUnits)}%` }} />
            </div>
            <small>{Math.min(100, totalUnits)}% of monthly goal</small>
          </div>
          <button className="profile-button">
            <span className="profile-avatar">AM</span>
            <span className="workspace-copy">
              <strong>Alex Morgan</strong>
              <small>Facility manager</small>
            </span>
            <Icon name="down" size={16} />
          </button>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
