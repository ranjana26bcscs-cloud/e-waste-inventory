import { inventoryStatuses } from "../utils/inventory.js";

function SettingsPage({ defaultStatus, onDefaultStatusChange }) {
  return (
    <section className="panel settings-panel">
      <div className="panel-heading">
        <div>
          <h2>Inventory preferences</h2>
          <p>Choose the starting status for new e-waste items.</p>
        </div>
      </div>
      <label className="settings-field">
        Default item status
        <select
          value={defaultStatus}
          onChange={(event) => onDefaultStatusChange(event.target.value)}
        >
          {inventoryStatuses.map((status) => <option key={status}>{status}</option>)}
        </select>
      </label>
      <p className="settings-note">
        This status is preselected when you add an item. Existing inventory stays unchanged.
      </p>
    </section>
  );
}

export default SettingsPage;
