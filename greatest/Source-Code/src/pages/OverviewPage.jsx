import CategoryChart from "../components/CategoryChart.jsx";
import InventoryTable from "../components/InventoryTable.jsx";
import InventoryStatusCharts from "../components/InventoryStatusCharts.jsx";
import PendingDisposalSection from "../components/PendingDisposalSection.jsx";
import RecentActivity from "../components/RecentActivity.jsx";

function OverviewPage({
  categoryTotals,
  conditionBreakdown,
  disposalBreakdown,
  inventoryTableProps,
  pendingDisposalItems,
  largestCategory,
  onNavigate,
}) {
  return (
    <>
      <section className="insights-grid">
        <CategoryChart categories={categoryTotals} largestCategory={largestCategory} />
        <RecentActivity onNavigate={onNavigate} />
      </section>
      <InventoryStatusCharts
        conditionBreakdown={conditionBreakdown}
        disposalBreakdown={disposalBreakdown}
      />
      <PendingDisposalSection items={pendingDisposalItems} />
      <InventoryTable {...inventoryTableProps} />
    </>
  );
}

export default OverviewPage;
