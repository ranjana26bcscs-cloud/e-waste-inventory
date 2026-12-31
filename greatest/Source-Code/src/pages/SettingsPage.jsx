import { conditions, disposalStatuses } from "../utils/inventory.js";

function SettingsPage({
  defaultCondition,
  defaultDisposalStatus,
  onDefaultConditionChange,
  onDefaultDisposalStatusChange,
}) {
  return (
    <section className="panel settings-panel">
      <div className="panel-heading">
        <div>
          <h2>Inventory preferences</h2>
          <p>Choose starting values for newly added devices.</p>
        </div>
      </div>
      <div className="settings-fields">
        <label className="settings-field">
          Default condition
          <select
            value={defaultCondition}
            onChange={(event) => onDefaultConditionChange(event.target.value)}
          >
            {conditions.filter((condition) => condition !== "Not recorded").map((condition) => (
              <option key={condition}>{condition}</option>
            ))}
          </select>
        </label>
        <label className="settings-field">
          Default disposal status
          <select
            value={defaultDisposalStatus}
            onChange={(event) => onDefaultDisposalStatusChange(event.target.value)}
          >
            {disposalStatuses.map((status) => <option key={status}>{status}</option>)}
          </select>
        </label>
      </div>
      <p className="settings-note">
        These values are preselected when you add a device. Existing inventory stays unchanged.
      </p>
    </section>
  );
}

export default SettingsPage;
