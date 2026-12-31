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
  const [conditionFilter, setConditionFilter] = useState("All conditions");
  const [disposalFilter, setDisposalFilter] = useState("All disposal statuses");
  const [defaultCondition, setDefaultCondition] = useState("Needs inspection");
  const [defaultDisposalStatus, setDefaultDisposalStatus] = useState("Scheduled");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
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
  const pendingDisposalItems = useMemo(
    () => items.filter((item) => item.disposalStatus === "Pending"),
    [items],
  );
  const filteredItems = useMemo(
    () => filterInventory(items, searchText, conditionFilter, disposalFilter),
    [items, searchText, conditionFilter, disposalFilter],
  );
  const inventoryTableProps = {
    activePage,
    items: filteredItems,
    onNavigate: navigateTo,
    onSearchChange: setSearchText,
    onConditionChange: (itemId, condition) => {
      setItems((currentItems) =>
        currentItems.map((item) =>
          item.id === itemId ? { ...item, condition } : item,
        ),
      );
    },
    onDisposalStatusChange: (itemId, disposalStatus) => {
      setItems((currentItems) =>
        currentItems.map((item) =>
          item.id === itemId ? { ...item, disposalStatus } : item,
        ),
      );
    },
    onEdit: openEditItem,
    onDelete: deleteItem,
    onConditionFilterChange: setConditionFilter,
    onDisposalFilterChange: setDisposalFilter,
    onClearFilters: () => {
      setSearchText("");
      setConditionFilter("All conditions");
      setDisposalFilter("All disposal statuses");
    },
    hasActiveFilters:
      Boolean(searchText.trim()) ||
      conditionFilter !== "All conditions" ||
      disposalFilter !== "All disposal statuses",
    searchText,
    conditionFilter,
    disposalFilter,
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

  function saveItem(savedItem) {
    if (editingItem) {
      setItems((currentItems) =>
        currentItems.map((item) =>
          item.id === editingItem.id ? savedItem : item,
        ),
      );
    } else {
      setItems((currentItems) => [savedItem, ...currentItems]);
    }
    setIsFormOpen(false);
    setEditingItem(null);
  }

  function openAddItem() {
    setEditingItem(null);
    setIsFormOpen(true);
    setIsSidebarOpen(false);
  }

  function openEditItem(item) {
    setEditingItem(item);
    setIsFormOpen(true);
  }

  function deleteItem(item) {
    if (!window.confirm(`Delete "${item.name}" from inventory? This action cannot be undone.`)) {
      return;
    }

    setItems((currentItems) =>
      currentItems.filter((currentItem) => currentItem.id !== item.id),
    );
  }

  function closeItemForm() {
    setIsFormOpen(false);
    setEditingItem(null);
  }

  function renderPage() {
    if (activePage === "Dashboard") {
      return (
        <OverviewPage
          categoryTotals={summary.categoryTotals}
          conditionBreakdown={summary.conditionBreakdown}
          disposalBreakdown={summary.disposalBreakdown}
          inventoryTableProps={inventoryTableProps}
          pendingDisposalItems={pendingDisposalItems}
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
          conditionBreakdown={summary.conditionBreakdown}
          disposalBreakdown={summary.disposalBreakdown}
          inventoryTableProps={inventoryTableProps}
          summary={summary}
        />
      );
    }

    return (
      <SettingsPage
        defaultCondition={defaultCondition}
        defaultDisposalStatus={defaultDisposalStatus}
        onDefaultConditionChange={setDefaultCondition}
        onDefaultDisposalStatusChange={setDefaultDisposalStatus}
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
          defaultCondition={defaultCondition}
          defaultDisposalStatus={defaultDisposalStatus}
          item={editingItem}
          onSave={saveItem}
          onClose={closeItemForm}
        />
      )}
    </div>
  );
}

export default App;
