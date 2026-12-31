import { useEffect, useMemo, useState } from "react";

const starterItems = [
  {
    id: 1,
    name: "Dell Latitude 5420",
    category: "Laptops",
    quantity: 24,
    location: "Warehouse A",
    status: "Ready to recycle",
    date: "Today",
  },
  {
    id: 2,
    name: "iPhone 12",
    category: "Mobile phones",
    quantity: 18,
    location: "Warehouse B",
    status: "Needs inspection",
    date: "Today",
  },
  {
    id: 3,
    name: "Samsung 24-inch Monitor",
    category: "Monitors",
    quantity: 12,
    location: "Warehouse A",
    status: "In storage",
    date: "Yesterday",
  },
  {
    id: 4,
    name: "HP LaserJet Pro",
    category: "Printers",
    quantity: 7,
    location: "Warehouse C",
    status: "Ready to recycle",
    date: "Yesterday",
  },
  {
    id: 5,
    name: "Lenovo ThinkPad T480",
    category: "Laptops",
    quantity: 5,
    location: "Warehouse B",
    status: "Needs inspection",
    date: "Dec 28, 2026",
  },
];

const navigation = [
  { label: "Overview", icon: "grid" },
  { label: "Inventory", icon: "box" },
  { label: "Collections", icon: "truck" },
  { label: "Reports", icon: "chart" },
];

const categoryColors = {
  Laptops: "#638f7d",
  "Mobile phones": "#91b38f",
  Monitors: "#d2a96d",
  Printers: "#8a9db7",
  "Small appliances": "#bd8b83",
};

function Icon({ name, size = 20 }) {
  const paths = {
    grid: <><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></>,
    box: <><path d="m3 7 9-4 9 4v10l-9 4-9-4z" /><path d="m3 7 9 4 9-4M12 21V11" /></>,
    truck: <><path d="M3 6h11v12H3zM14 10h4l3 3v5h-7z" /><circle cx="7.5" cy="18" r="1.5" /><circle cx="17.5" cy="18" r="1.5" /></>,
    chart: <><path d="M4 19V5M4 19h17" /><path d="m7 15 4-4 3 2 6-7" /></>,
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" /><path d="M10 21h4" /></>,
    plus: <><path d="M12 5v14M5 12h14" /></>,
    down: <path d="m7 10 5 5 5-5" />,
    arrow: <><path d="M7 17 17 7M7 7h10v10" /></>,
    leaf: <><path d="M20 4c-8 0-14 3-14 10a6 6 0 0 0 6 6c7 0 10-6 8-16Z" /><path d="M4 21c3-5 7-8 12-11" /></>,
    close: <><path d="m18 6-12 12M6 6l12 12" /></>,
    menu: <><path d="M4 6h16M4 12h16M4 18h16" /></>,
  };

  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  );
}

function loadItems() {
  try {
    const savedItems = window.localStorage.getItem("greencycle-items");
    return savedItems ? JSON.parse(savedItems) : starterItems;
  } catch (error) {
    console.error("Could not load saved inventory.", error);
    return starterItems;
  }
}

function App() {
  const [items, setItems] = useState(loadItems);
  const [activePage, setActivePage] = useState("Overview");
  const [searchText, setSearchText] = useState("");
  const [statusFilter, setStatusFilter] = useState("All statuses");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [storageMessage, setStorageMessage] = useState("");

  useEffect(() => {
    try {
      window.localStorage.setItem("greencycle-items", JSON.stringify(items));
      setStorageMessage("");
    } catch (error) {
      console.error("Could not save inventory.", error);
      setStorageMessage("Your changes could not be saved in this browser.");
    }
  }, [items]);

  const filteredItems = useMemo(() => {
    const normalizedSearch = searchText.trim().toLowerCase();
    return items.filter((item) => {
      const matchesSearch =
        item.name.toLowerCase().includes(normalizedSearch) ||
        item.category.toLowerCase().includes(normalizedSearch) ||
        item.location.toLowerCase().includes(normalizedSearch);
      const matchesStatus =
        statusFilter === "All statuses" || item.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [items, searchText, statusFilter]);

  const totalUnits = items.reduce((total, item) => total + item.quantity, 0);
  const readyItems = items.filter((item) => item.status === "Ready to recycle").length;
  const needsInspection = items.filter((item) => item.status === "Needs inspection").length;
  const categories = ["Laptops", "Mobile phones", "Monitors", "Printers", "Small appliances"];
  const categoryTotals = categories.map((category) => ({
    name: category,
    quantity: items
      .filter((item) => item.category === category)
      .reduce((total, item) => total + item.quantity, 0),
  }));
  const largestCategory = Math.max(1, ...categoryTotals.map((category) => category.quantity));
  const todayLabel = new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date()).toUpperCase();

  function addItem(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const newItem = {
      id: Date.now(),
      name: formData.get("name").trim(),
      category: formData.get("category"),
      quantity: Number(formData.get("quantity")),
      location: formData.get("location").trim(),
      status: formData.get("status"),
      date: "Just now",
    };

    setItems((currentItems) => [newItem, ...currentItems]);
    setIsFormOpen(false);
    event.currentTarget.reset();
  }

  function changeStatus(itemId, newStatus) {
    setItems((currentItems) =>
      currentItems.map((item) =>
        item.id === itemId ? { ...item, status: newStatus } : item,
      ),
    );
  }

  const pageTitle = activePage === "Overview" ? "Good morning, Alex" : activePage;

  return (
    <div className="app-shell">
      {isSidebarOpen && (
        <button
          className="sidebar-backdrop"
          aria-label="Close navigation"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
      <aside className={`sidebar ${isSidebarOpen ? "sidebar-open" : ""}`}>
        <a className="brand" href="#" onClick={() => setActivePage("Overview")}>
          <span className="brand-mark"><Icon name="leaf" size={22} /></span>
          <span>green<span className="brand-light">cycle</span></span>
        </a>

        <div className="workspace-label">WORKSPACE</div>
        <button className="workspace-switcher">
          <span className="workspace-avatar">EC</span>
          <span className="workspace-copy"><strong>EcoCycle Center</strong><small>Recycling facility</small></span>
          <Icon name="down" size={16} />
        </button>

        <div className="nav-heading">MENU</div>
        <nav className="main-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <button
              key={item.label}
              className={`nav-link ${activePage === item.label ? "nav-link-active" : ""}`}
              onClick={() => {
                setActivePage(item.label);
                setIsSidebarOpen(false);
              }}
            >
              <Icon name={item.icon} size={19} />
              <span>{item.label}</span>
              {item.label === "Inventory" && <span className="nav-count">{items.length}</span>}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="impact-card">
            <span className="impact-icon"><Icon name="leaf" size={19} /></span>
            <strong>Making an impact</strong>
            <p>Your team has diverted <b>{totalUnits} items</b> from landfill.</p>
            <div className="impact-progress"><span style={{ width: `${Math.min(100, totalUnits)}%` }} /></div>
            <small>{Math.min(100, totalUnits)}% of monthly goal</small>
          </div>
          <button className="profile-button">
            <span className="profile-avatar">AM</span>
            <span className="workspace-copy"><strong>Alex Morgan</strong><small>Facility manager</small></span>
            <Icon name="down" size={16} />
          </button>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <button className="mobile-menu" aria-label="Open navigation" onClick={() => setIsSidebarOpen(true)}>
            <Icon name="menu" />
          </button>
          <div className="breadcrumbs">Workspace <span>/</span> <b>{activePage}</b></div>
          <div className="topbar-actions">
            <div className="today-label"><span className="today-dot" /> Facility open</div>
            <button className="icon-button notification-button" aria-label="Notifications">
              <Icon name="bell" />
              <span className="notification-dot" />
            </button>
            <span className="topbar-avatar">AM</span>
          </div>
        </header>

        <div className="page-content">
          <section className="welcome-row">
            <div>
              <div className="eyebrow">{activePage === "Overview" ? todayLabel : "ECOCYCLE CENTER"}</div>
              <h1>{pageTitle}<span className="wave">✳</span></h1>
              <p className="welcome-subtitle">
                {activePage === "Overview"
                  ? "Here’s what’s happening with your e-waste today."
                  : `Manage your ${activePage.toLowerCase()} and keep materials moving.`}
              </p>
            </div>
            <button className="primary-button" onClick={() => setIsFormOpen(true)}>
              <Icon name="plus" size={18} /> Add e-waste
            </button>
          </section>

          {storageMessage && <div className="storage-message" role="alert">{storageMessage}</div>}

          <section className="summary-grid" aria-label="Inventory summary">
            <SummaryCard
              label="Total items"
              value={totalUnits}
              note="Across all categories"
              icon="box"
              accent="green"
              trend="+12.8%"
            />
            <SummaryCard
              label="Ready to recycle"
              value={readyItems}
              note="Batches ready for pickup"
              icon="leaf"
              accent="sage"
              trend="+4 this week"
            />
            <SummaryCard
              label="Needs inspection"
              value={needsInspection}
              note="Items awaiting review"
              icon="search"
              accent="amber"
              trend="Needs attention"
            />
            <SummaryCard
              label="Active categories"
              value={new Set(items.map((item) => item.category)).size}
              note="Unique item types tracked"
              icon="grid"
              accent="blue"
              trend="View all"
            />
          </section>

          {activePage === "Overview" && (
            <section className="insights-grid">
              <div className="panel category-panel">
                <div className="panel-heading">
                  <div><h2>Items by category</h2><p>Inventory breakdown by device type</p></div>
                  <button className="subtle-select">This month <Icon name="down" size={15} /></button>
                </div>
                <div className="category-chart">
                  <div className="chart-y-labels"><span>100</span><span>75</span><span>50</span><span>25</span><span>0</span></div>
                  <div className="chart-bars">
                    {[...categoryTotals].reverse().map((category) => (
                      <div className="chart-column" key={category.name}>
                        <div className="bar-track">
                          <span
                            className="bar-fill"
                            style={{
                              height: `${Math.max(3, (category.quantity / largestCategory) * 100)}%`,
                              backgroundColor: categoryColors[category.name],
                            }}
                            title={`${category.quantity} ${category.name.toLowerCase()}`}
                          />
                        </div>
                        <span className="bar-label">{category.name === "Small appliances" ? "Small" : category.name.split(" ")[0]}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="category-legend">
                  {categoryTotals.slice(0, 4).map((category) => (
                    <span key={category.name}><i style={{ backgroundColor: categoryColors[category.name] }} />{category.name}</span>
                  ))}
                </div>
              </div>

              <div className="panel activity-panel">
                <div className="panel-heading">
                  <div><h2>Recent activity</h2><p>Latest inventory updates</p></div>
                  <button className="text-button" onClick={() => setActivePage("Inventory")}>View all <Icon name="arrow" size={15} /></button>
                </div>
                <div className="activity-list">
                  <Activity icon="plus" tone="green" title="New items added" detail="Dell Latitude 5420 · 24 units" time="10:42 AM" />
                  <Activity icon="search" tone="amber" title="Inspection needed" detail="iPhone 12 · 18 units" time="9:18 AM" />
                  <Activity icon="leaf" tone="blue" title="Ready for recycling" detail="HP LaserJet Pro · 7 units" time="Yesterday" />
                  <Activity icon="box" tone="gray" title="Inventory updated" detail="Samsung monitor · 12 units" time="Yesterday" />
                </div>
                <button className="activity-footer" onClick={() => setActivePage("Collections")}>See collection schedule <Icon name="arrow" size={15} /></button>
              </div>
            </section>
          )}

          {activePage === "Collections" && (
            <section className="panel collections-panel">
              <div className="panel-heading"><div><h2>Collection schedule</h2><p>Plan pickups for e-waste ready to recycle.</p></div></div>
              <div className="collection-card">
                <span className="collection-date"><b>05</b><small>JAN</small></span>
                <span><strong>Green Earth Recycling</strong><small>Monday, January 5 · 9:00 AM</small></span>
                <span className="status-pill status-ready">Scheduled</span>
              </div>
              <div className="collection-card">
                <span className="collection-date"><b>12</b><small>JAN</small></span>
                <span><strong>City E-Waste Services</strong><small>Monday, January 12 · 11:30 AM</small></span>
                <span className="status-pill status-storage">Planning</span>
              </div>
              <p className="empty-note">Need a pickup? Mark inventory as “Ready to recycle” and contact your recycling partner.</p>
            </section>
          )}

          {activePage === "Reports" && (
            <section className="panel reports-panel">
              <div className="panel-heading"><div><h2>Environmental impact</h2><p>A quick look at your tracked e-waste.</p></div></div>
              <div className="report-stats">
                <div><span className="report-icon"><Icon name="leaf" /></span><strong>{totalUnits}</strong><span>items kept in circulation</span></div>
                <div><span className="report-icon"><Icon name="box" /></span><strong>{readyItems}</strong><span>batches ready to recycle</span></div>
                <div><span className="report-icon"><Icon name="grid" /></span><strong>{new Set(items.map((item) => item.category)).size}</strong><span>device categories tracked</span></div>
              </div>
              <p className="empty-note">Add and update inventory to keep your impact report current.</p>
            </section>
          )}

          <section className="panel inventory-panel">
            <div className="panel-heading inventory-heading">
              <div><h2>{activePage === "Overview" ? "Recent inventory" : "Inventory items"}</h2><p>Track, review and manage your collected devices</p></div>
              {activePage === "Overview" && <button className="text-button" onClick={() => setActivePage("Inventory")}>View inventory <Icon name="arrow" size={15} /></button>}
            </div>
            <div className="table-controls">
              <label className="search-field">
                <Icon name="search" size={18} />
                <input
                  type="search"
                  placeholder="Search items..."
                  aria-label="Search inventory"
                  value={searchText}
                  onChange={(event) => setSearchText(event.target.value)}
                />
              </label>
              <label className="filter-field">
                <span className="sr-only">Filter by status</span>
                <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
                  <option>All statuses</option>
                  <option>Ready to recycle</option>
                  <option>Needs inspection</option>
                  <option>In storage</option>
                </select>
                <Icon name="down" size={15} />
              </label>
            </div>
            <div className="table-scroll">
              <table>
                <thead>
                  <tr><th>ITEM NAME</th><th>CATEGORY</th><th>QUANTITY</th><th>LOCATION</th><th>STATUS</th><th>ADDED</th></tr>
                </thead>
                <tbody>
                  {filteredItems.slice(0, activePage === "Overview" ? 4 : undefined).map((item) => (
                    <tr key={item.id}>
                      <td><span className="item-avatar">{item.category === "Laptops" ? "LT" : item.category === "Mobile phones" ? "PH" : item.category === "Monitors" ? "MN" : "PR"}</span><strong>{item.name}</strong></td>
                      <td>{item.category}</td>
                      <td><b className="quantity">{item.quantity}</b> units</td>
                      <td>{item.location}</td>
                      <td>
                        <select
                          className={`status-select ${item.status === "Ready to recycle" ? "status-ready" : item.status === "Needs inspection" ? "status-inspection" : "status-storage"}`}
                          aria-label={`Status for ${item.name}`}
                          value={item.status}
                          onChange={(event) => changeStatus(item.id, event.target.value)}
                        >
                          <option>Ready to recycle</option>
                          <option>Needs inspection</option>
                          <option>In storage</option>
                        </select>
                      </td>
                      <td>{item.date}</td>
                    </tr>
                  ))}
                  {filteredItems.length === 0 && (
                    <tr><td className="no-results" colSpan="6">No inventory items match your search.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
            <div className="table-footer">
              <span>Showing <b>{filteredItems.length === 0 ? 0 : Math.min(activePage === "Overview" ? 4 : filteredItems.length, filteredItems.length)}</b> of <b>{filteredItems.length}</b> items</span>
              <button className="text-button" onClick={() => setActivePage("Inventory")}>View all inventory <Icon name="arrow" size={15} /></button>
            </div>
          </section>

          <footer className="page-footer"><span>© 2026 GreenCycle</span><span>Small steps, greener tomorrow <Icon name="leaf" size={14} /></span></footer>
        </div>
      </main>

      {isFormOpen && (
        <div className="modal-backdrop" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setIsFormOpen(false);
        }}>
          <section className="item-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
            <div className="modal-heading">
              <div><span className="modal-icon"><Icon name="box" /></span><div><h2 id="modal-title">Add e-waste</h2><p>Add collected devices to your inventory.</p></div></div>
              <button className="icon-button" aria-label="Close form" onClick={() => setIsFormOpen(false)}><Icon name="close" /></button>
            </div>
            <form onSubmit={addItem}>
              <label>Item name<input name="name" placeholder="e.g. Dell Latitude 5420" required maxLength="70" /></label>
              <div className="form-row">
                <label>Category<select name="category" defaultValue="Laptops">{categories.map((category) => <option key={category}>{category}</option>)}</select></label>
                <label>Quantity<input name="quantity" type="number" min="1" max="100000" defaultValue="1" required /></label>
              </div>
              <label>Storage location<input name="location" placeholder="e.g. Warehouse A" required maxLength="50" /></label>
              <label>Status<select name="status" defaultValue="Needs inspection"><option>Needs inspection</option><option>Ready to recycle</option><option>In storage</option></select></label>
              <div className="modal-actions"><button type="button" className="secondary-button" onClick={() => setIsFormOpen(false)}>Cancel</button><button type="submit" className="primary-button"><Icon name="plus" size={17} /> Add to inventory</button></div>
            </form>
          </section>
        </div>
      )}
    </div>
  );
}

function SummaryCard({ label, value, note, icon, accent, trend }) {
  return (
    <article className="summary-card">
      <div className="summary-top"><span>{label}</span><span className={`summary-icon ${accent}`}><Icon name={icon} size={19} /></span></div>
      <div className="summary-value">{value.toLocaleString()}</div>
      <div className="summary-bottom"><span>{note}</span><span className={`summary-trend ${accent}`}><Icon name="arrow" size={13} />{trend}</span></div>
    </article>
  );
}

function Activity({ icon, tone, title, detail, time }) {
  return (
    <div className="activity-item">
      <span className={`activity-icon ${tone}`}><Icon name={icon} size={17} /></span>
      <span className="activity-copy"><strong>{title}</strong><small>{detail}</small></span>
      <time>{time}</time>
    </div>
  );
}

export default App;
