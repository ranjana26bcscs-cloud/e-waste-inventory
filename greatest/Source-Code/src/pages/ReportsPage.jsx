import InventoryTable from "../components/InventoryTable.jsx";
import Icon from "../components/Icon.jsx";
import InventoryStatusCharts from "../components/InventoryStatusCharts.jsx";

function ReportsPage({
  conditionBreakdown,
  disposalBreakdown,
  inventoryTableProps,
  summary,
}) {
  return (
    <>
      <section className="panel reports-panel">
        <div className="panel-heading">
          <div>
            <h2>Inventory report</h2>
            <p>A current overview of your tracked e-waste.</p>
          </div>
        </div>
        <div className="report-stats">
          <div>
            <span className="report-icon"><Icon name="leaf" /></span>
            <strong>{summary.totalDevices}</strong>
            <span>total devices in inventory</span>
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
          Report totals update automatically as inventory changes.
        </p>
      </section>
      <InventoryStatusCharts
        conditionBreakdown={conditionBreakdown}
        disposalBreakdown={disposalBreakdown}
      />
      <InventoryTable {...inventoryTableProps} />
    </>
  );
}

export default ReportsPage;
