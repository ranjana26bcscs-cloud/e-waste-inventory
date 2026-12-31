import CategoryChart from "../components/CategoryChart.jsx";
import InventoryTable from "../components/InventoryTable.jsx";
import RecentActivity from "../components/RecentActivity.jsx";

function OverviewPage({
  categoryTotals,
  inventoryTableProps,
  largestCategory,
  onNavigate,
}) {
  return (
    <>
      <section className="insights-grid">
        <CategoryChart categories={categoryTotals} largestCategory={largestCategory} />
        <RecentActivity onNavigate={onNavigate} />
      </section>
      <InventoryTable {...inventoryTableProps} />
    </>
  );
}

export default OverviewPage;
