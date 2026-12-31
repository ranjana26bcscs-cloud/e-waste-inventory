import { useEffect, useMemo, useState } from "react";
import AddItemModal from "./components/AddItemModal.jsx";
import Icon from "./components/Icon.jsx";
import Sidebar from "./components/Sidebar.jsx";
import SummaryCards from "./components/SummaryCards.jsx";
import TopBar from "./components/TopBar.jsx";
import CollectionsPage from "./pages/CollectionsPage.jsx";
import InventoryPage from "./pages/InventoryPage.jsx";
import OverviewPage from "./pages/OverviewPage.jsx";
import ReportsPage from "./pages/ReportsPage.jsx";
import SettingsPage from "./pages/SettingsPage.jsx";
import {
  filterInventory,
  getInventorySummary,
  loadItems,
  saveItems,
} from "./utils/inventory.js";

function App() {
  const [items, setItems] = useState(loadItems);
  const [activePage, setActivePage] = useState("Dashboard");
  const [searchText, setSearchText] = useState("");
  const [statusFilter, setStatusFilter] = useState("All statuses");
  const [defaultStatus, setDefaultStatus] = useState("Needs inspection");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [storageMessage, setStorageMessage] = useState("");

  useEffect(() => {
    try {
      saveItems(items);
      setStorageMessage("");
    } catch (error) {
      console.error("Could not save inventory.", error);
      setStorageMessage("Your changes could not be saved in this browser.");
    }
  }, [items]);

  const summary = getInventorySummary(items);
  const filteredItems = useMemo(
    () => filterInventory(items, searchText, statusFilter),
    [items, searchText, statusFilter],
  );
  const inventoryTableProps = {
    activePage,
    items: filteredItems,
    onNavigate: navigateTo,
    onSearchChange: setSearchText,
    onStatusChange: (itemId, newStatus) => {
      setItems((currentItems) =>
        currentItems.map((item) =>
          item.id === itemId ? { ...item, status: newStatus } : item,
        ),
      );
    },
    onStatusFilterChange: setStatusFilter,
    searchText,
    statusFilter,
  };
  const pageTitle = activePage === "Dashboard" ? "Good morning, Alex" : activePage;
  const todayLabel = new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date()).toUpperCase();

  function navigateTo(page) {
    setActivePage(page);
    setIsSidebarOpen(false);
  }

  function addItem(newItem) {
    setItems((currentItems) => [newItem, ...currentItems]);
    setIsFormOpen(false);
  }

  function openAddItem() {
    setIsFormOpen(true);
    setIsSidebarOpen(false);
  }

  function renderPage() {
    if (activePage === "Dashboard") {
      return (
        <OverviewPage
          categoryTotals={summary.categoryTotals}
          conditionBreakdown={summary.conditionBreakdown}
          disposalBreakdown={summary.disposalBreakdown}
          inventoryTableProps={inventoryTableProps}
          largestCategory={summary.largestCategory}
          onNavigate={navigateTo}
        />
      );
    }

    if (activePage === "Inventory") {
      return <InventoryPage inventoryTableProps={inventoryTableProps} />;
    }

    if (activePage === "Collections") {
      return <CollectionsPage inventoryTableProps={inventoryTableProps} />;
    }

    if (activePage === "Reports") {
      return (
        <ReportsPage
          inventoryTableProps={inventoryTableProps}
          summary={summary}
        />
      );
    }

    return (
      <SettingsPage
        defaultStatus={defaultStatus}
        onDefaultStatusChange={setDefaultStatus}
      />
    );
  }

  return (
    <div className="app-shell">
      <Sidebar
        activePage={activePage}
        isOpen={isSidebarOpen}
        onAddItem={openAddItem}
        onClose={() => setIsSidebarOpen(false)}
        onNavigate={navigateTo}
        totalItems={items.length}
        totalUnits={summary.totalDevices}
      />

      <main className="main-area">
        <TopBar activePage={activePage} onOpenSidebar={() => setIsSidebarOpen(true)} />

        <div className="page-content">
          <section className="welcome-row">
            <div>
              <div className="eyebrow">
                {activePage === "Dashboard" ? todayLabel : "ECOCYCLE CENTER"}
              </div>
              <h1>
                {pageTitle}
                <span className="wave">✳</span>
              </h1>
              <p className="welcome-subtitle">
                {activePage === "Dashboard"
                  ? "Here’s what’s happening with your e-waste today."
                  : `Manage your ${activePage.toLowerCase()} and keep materials moving.`}
              </p>
            </div>
            <button className="primary-button" onClick={openAddItem}>
              <Icon name="plus" size={18} /> Add e-waste
            </button>
          </section>

          {storageMessage && (
            <div className="storage-message" role="alert">
              {storageMessage}
            </div>
          )}

          <SummaryCards summary={summary} />
          {renderPage()}

          <footer className="page-footer">
            <span>© 2026 GreenCycle</span>
            <span>
              Small steps, greener tomorrow <Icon name="leaf" size={14} />
            </span>
          </footer>
        </div>
      </main>

      {isFormOpen && (
        <AddItemModal
          defaultStatus={defaultStatus}
          onAdd={addItem}
          onClose={() => setIsFormOpen(false)}
        />
      )}
    </div>
  );
}

export default App;
