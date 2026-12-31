import InventoryTable from "../components/InventoryTable.jsx";

function CollectionsPage({ inventoryTableProps }) {
  return (
    <>
      <section className="panel collections-panel">
        <div className="panel-heading">
          <div>
            <h2>Collection schedule</h2>
            <p>Plan pickups for e-waste ready to recycle.</p>
          </div>
        </div>
        <div className="collection-card">
          <span className="collection-date"><b>05</b><small>JAN</small></span>
          <span>
            <strong>Green Earth Recycling</strong>
            <small>Monday, January 5 · 9:00 AM</small>
          </span>
          <span className="status-pill status-ready">Scheduled</span>
        </div>
        <div className="collection-card">
          <span className="collection-date"><b>12</b><small>JAN</small></span>
          <span>
            <strong>City E-Waste Services</strong>
            <small>Monday, January 12 · 11:30 AM</small>
          </span>
          <span className="status-pill status-storage">Planning</span>
        </div>
        <p className="empty-note">
          Need a pickup? Mark inventory as “Ready to recycle” and contact your recycling partner.
        </p>
      </section>
      <InventoryTable {...inventoryTableProps} />
    </>
  );
}

export default CollectionsPage;
