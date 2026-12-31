import Icon from "./Icon.jsx";
import { conditions, disposalStatuses } from "../utils/inventory.js";

function getItemLabel(category) {
  if (category === "Laptops") return "LT";
  if (category === "Mobile phones") return "PH";
  if (category === "Monitors") return "MN";
  return "PR";
}

function getConditionClass(condition) {
  if (condition === "Good") return "status-ready";
  if (condition === "Fair") return "status-storage";
  if (condition === "Damaged") return "status-inspection";
  if (condition === "Needs inspection") return "status-warning";
  return "status-storage";
}

function getDisposalClass(status) {
  if (status === "Pending disposal") return "status-inspection";
  if (status === "Recycled") return "status-recycled";
  return "status-storage";
}

function formatPurchaseDate(date) {
  if (!date) return "Not recorded";
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(new Date(`${date}T00:00:00`));
}

function InventoryTable({
  activePage,
  items,
  onNavigate,
  onSearchChange,
  onConditionChange,
  onDisposalStatusChange,
  onEdit,
  onDelete,
  onConditionFilterChange,
  onDisposalFilterChange,
  onClearFilters,
  hasActiveFilters,
  searchText,
  conditionFilter,
  disposalFilter,
}) {
  const isDashboard = activePage === "Dashboard";
  const visibleItems = items;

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
            placeholder="Search by device name or category..."
            aria-label="Search by device name or category"
            value={searchText}
            onChange={(event) => onSearchChange(event.target.value)}
          />
        </label>
        <div className="table-filter-group">
          <label className="filter-field condition-filter">
            <span className="sr-only">Filter by condition</span>
            <select
              aria-label="Filter by condition"
              value={conditionFilter}
              onChange={(event) => onConditionFilterChange(event.target.value)}
            >
              <option>All conditions</option>
              {conditions.map((condition) => <option key={condition}>{condition}</option>)}
            </select>
            <Icon name="down" size={15} />
          </label>
          <label className="filter-field disposal-filter">
            <span className="sr-only">Filter by disposal status</span>
            <select
              aria-label="Filter by disposal status"
              value={disposalFilter}
              onChange={(event) => onDisposalFilterChange(event.target.value)}
            >
              <option>All disposal statuses</option>
              {disposalStatuses.map((status) => <option key={status}>{status}</option>)}
            </select>
            <Icon name="down" size={15} />
          </label>
          <button
            className="text-button table-clear-button"
            onClick={onClearFilters}
            disabled={!hasActiveFilters}
          >
            Clear filters
          </button>
        </div>
      </div>
      <div className="table-scroll" role="region" aria-label="Inventory table" tabIndex="0">
        <table>
          <thead>
            <tr>
              <th>DEVICE NAME</th>
              <th>CATEGORY</th>
              <th>QUANTITY</th>
              <th>LOCATION</th>
              <th>CONDITION</th>
              <th>PURCHASE DATE</th>
              <th>DISPOSAL STATUS</th>
              <th>ACTIONS</th>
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
                    className={`status-select ${getConditionClass(item.condition)}`}
                    aria-label={`Condition for ${item.name}`}
                    value={item.condition}
                    onChange={(event) => onConditionChange(item.id, event.target.value)}
                  >
                    {conditions.map((condition) => <option key={condition}>{condition}</option>)}
                  </select>
                </td>
                <td>{formatPurchaseDate(item.purchaseDate)}</td>
                <td>
                  <select
                    className={`status-select ${getDisposalClass(item.disposalStatus)}`}
                    aria-label={`Disposal status for ${item.name}`}
                    value={item.disposalStatus}
                    onChange={(event) => onDisposalStatusChange(item.id, event.target.value)}
                  >
                    {disposalStatuses.map((status) => <option key={status}>{status}</option>)}
                  </select>
                </td>
                <td>
                  <div className="device-actions">
                    <button
                      className="text-button edit-device-button"
                      aria-label={`Edit ${item.name}`}
                      onClick={() => onEdit(item)}
                    >
                      <Icon name="edit" size={14} /> Edit
                    </button>
                    <button
                      className="text-button delete-device-button"
                      aria-label={`Delete ${item.name}`}
                      onClick={() => onDelete(item)}
                    >
                      <Icon name="trash" size={14} /> Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {items.length === 0 && (
              <tr><td className="no-results" colSpan="8">No inventory items match your search or filters.</td></tr>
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
