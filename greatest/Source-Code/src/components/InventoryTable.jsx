import Icon from "./Icon.jsx";
import { inventoryStatuses } from "../utils/inventory.js";

function getItemLabel(category) {
  if (category === "Laptops") return "LT";
  if (category === "Mobile phones") return "PH";
  if (category === "Monitors") return "MN";
  return "PR";
}

function getStatusClass(status) {
  if (status === "Ready to recycle") return "status-ready";
  if (status === "Needs inspection" || status === "Damaged") return "status-inspection";
  if (status === "Recycled") return "status-recycled";
  return "status-storage";
}

function InventoryTable({
  activePage,
  items,
  onNavigate,
  onSearchChange,
  onStatusChange,
  onStatusFilterChange,
  searchText,
  statusFilter,
}) {
  const isDashboard = activePage === "Dashboard";
  const visibleItems = isDashboard ? items.slice(0, 4) : items;

  return (
    <section className="panel inventory-panel">
      <div className="panel-heading inventory-heading">
        <div>
          <h2>{isDashboard ? "Recent inventory" : "Inventory items"}</h2>
          <p>Track, review and manage your collected devices</p>
        </div>
        {isDashboard && (
          <button className="text-button" onClick={() => onNavigate("Inventory")}>
            View inventory <Icon name="arrow" size={15} />
          </button>
        )}
      </div>
      <div className="table-controls">
        <label className="search-field">
          <Icon name="search" size={18} />
          <input
            type="search"
            placeholder="Search items..."
            aria-label="Search inventory"
            value={searchText}
            onChange={(event) => onSearchChange(event.target.value)}
          />
        </label>
        <label className="filter-field">
          <span className="sr-only">Filter by status</span>
          <select
            value={statusFilter}
            onChange={(event) => onStatusFilterChange(event.target.value)}
          >
            <option>All statuses</option>
            {inventoryStatuses.map((status) => <option key={status}>{status}</option>)}
          </select>
          <Icon name="down" size={15} />
        </label>
      </div>
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th>ITEM NAME</th>
              <th>CATEGORY</th>
              <th>QUANTITY</th>
              <th>LOCATION</th>
              <th>STATUS</th>
              <th>ADDED</th>
            </tr>
          </thead>
          <tbody>
            {visibleItems.map((item) => (
              <tr key={item.id}>
                <td>
                  <span className="item-avatar">{getItemLabel(item.category)}</span>
                  <strong>{item.name}</strong>
                </td>
                <td>{item.category}</td>
                <td><b className="quantity">{item.quantity}</b> units</td>
                <td>{item.location}</td>
                <td>
                  <select
                    className={`status-select ${getStatusClass(item.status)}`}
                    aria-label={`Status for ${item.name}`}
                    value={item.status}
                    onChange={(event) => onStatusChange(item.id, event.target.value)}
                  >
                    {inventoryStatuses.map((status) => <option key={status}>{status}</option>)}
                  </select>
                </td>
                <td>{item.date}</td>
              </tr>
            ))}
            {items.length === 0 && (
              <tr><td className="no-results" colSpan="6">No inventory items match your search.</td></tr>
            )}
          </tbody>
        </table>
      </div>
      <div className="table-footer">
        <span>
          Showing <b>{visibleItems.length}</b> of <b>{items.length}</b> items
        </span>
        <button className="text-button" onClick={() => onNavigate("Inventory")}>
          View all inventory <Icon name="arrow" size={15} />
        </button>
      </div>
    </section>
  );
}

export default InventoryTable;
