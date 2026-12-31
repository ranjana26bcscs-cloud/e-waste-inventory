import InventoryTable from "../components/InventoryTable.jsx";
import Icon from "../components/Icon.jsx";

function ReportsPage({ inventoryTableProps, summary }) {
  return (
    <>
      <section className="panel reports-panel">
        <div className="panel-heading">
          <div>
            <h2>Environmental impact</h2>
            <p>A quick look at your tracked e-waste.</p>
          </div>
        </div>
        <div className="report-stats">
          <div>
            <span className="report-icon"><Icon name="leaf" /></span>
            <strong>{summary.totalDevices}</strong>
            <span>items kept in circulation</span>
          </div>
          <div>
            <span className="report-icon"><Icon name="box" /></span>
            <strong>{summary.pendingDisposal}</strong>
            <span>devices pending disposal</span>
          </div>
          <div>
            <span className="report-icon"><Icon name="grid" /></span>
            <strong>{summary.activeCategories}</strong>
            <span>device categories tracked</span>
          </div>
        </div>
        <p className="empty-note">
          Add and update inventory to keep your impact report current.
        </p>
      </section>
      <InventoryTable {...inventoryTableProps} />
    </>
  );
}

export default ReportsPage;
