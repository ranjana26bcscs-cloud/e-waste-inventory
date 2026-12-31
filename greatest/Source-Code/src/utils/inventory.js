export const categories = [
  "Laptops",
  "Mobile phones",
  "Monitors",
  "Printers",
  "Small appliances",
];

export const conditions = [
  "Good",
  "Fair",
  "Damaged",
  "Needs inspection",
  "Not recorded",
];

export const disposalStatuses = [
  "Pending",
  "Scheduled",
  "Recycled",
];

export const categoryColors = {
  Laptops: "#638f7d",
  "Mobile phones": "#91b38f",
  Monitors: "#d2a96d",
  Printers: "#8a9db7",
  "Small appliances": "#bd8b83",
};

const storageKey = "greencycle-items";

const starterItems = [
  {
    id: 1,
    name: "Dell Latitude 5420",
    category: "Laptops",
    quantity: 24,
    location: "Warehouse A",
    condition: "Good",
    purchaseDate: "",
    disposalStatus: "Pending",
  },
  {
    id: 2,
    name: "iPhone 12",
    category: "Mobile phones",
    quantity: 18,
    location: "Warehouse B",
    condition: "Needs inspection",
    purchaseDate: "",
    disposalStatus: "Scheduled",
  },
  {
    id: 3,
    name: "Samsung 24-inch Monitor",
    category: "Monitors",
    quantity: 12,
    location: "Warehouse A",
    condition: "Not recorded",
    purchaseDate: "",
    disposalStatus: "Scheduled",
  },
  {
    id: 4,
    name: "HP LaserJet Pro",
    category: "Printers",
    quantity: 7,
    location: "Warehouse C",
    condition: "Good",
    purchaseDate: "",
    disposalStatus: "Pending",
  },
  {
    id: 5,
    name: "Lenovo ThinkPad T480",
    category: "Laptops",
    quantity: 5,
    location: "Warehouse B",
    condition: "Needs inspection",
    purchaseDate: "",
    disposalStatus: "Scheduled",
  },
];

export function loadItems() {
  try {
    const savedItems = window.localStorage.getItem(storageKey);
    if (!savedItems) return starterItems.map(migrateInventoryItem);

    const parsedItems = JSON.parse(savedItems);
    if (!Array.isArray(parsedItems)) {
      throw new Error("Saved inventory must be a list.");
    }
    return parsedItems.map(migrateInventoryItem);
  } catch (error) {
    console.error("Could not load saved inventory.", error);
    return starterItems;
  }
}

function migrateInventoryItem(item) {
  const { status, date, ...savedItem } = item;
  const legacyCondition =
    status === "Damaged"
      ? "Damaged"
      : status === "Needs inspection"
        ? "Needs inspection"
        : "Not recorded";
  const legacyDisposalStatus =
    status === "Ready to recycle"
      ? "Pending"
      : status === "Recycled"
        ? "Recycled"
        : "Scheduled";
  const savedDisposalStatus =
    item.disposalStatus === "Pending disposal"
      ? "Pending"
      : item.disposalStatus === "Not disposed"
        ? "Scheduled"
        : item.disposalStatus;

  return {
    ...savedItem,
    condition: item.condition || legacyCondition,
    purchaseDate: item.purchaseDate || "",
    disposalStatus: savedDisposalStatus || legacyDisposalStatus,
  };
}

export function saveItems(items) {
  window.localStorage.setItem(storageKey, JSON.stringify(items));
}

export function filterInventory(items, searchText, conditionFilter, disposalFilter) {
  const normalizedSearch = searchText.trim().toLowerCase();
  return items.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(normalizedSearch) ||
      item.category.toLowerCase().includes(normalizedSearch) ||
      item.location.toLowerCase().includes(normalizedSearch);
    const matchesCondition =
      conditionFilter === "All conditions" || item.condition === conditionFilter;
    const matchesDisposal =
      disposalFilter === "All disposal statuses" ||
      item.disposalStatus === disposalFilter;
    return matchesSearch && matchesCondition && matchesDisposal;
  });
}

export function getInventorySummary(items) {
  const categoryTotals = categories.map((category) => ({
    name: category,
    quantity: items
      .filter((item) => item.category === category)
      .reduce((total, item) => total + item.quantity, 0),
  }));
  const conditionBreakdown = [
    ...conditions.map((condition) => ({
      name: condition,
      quantity: getQuantityForCondition(items, condition),
    })),
  ];
  const disposalBreakdown = [
    ...disposalStatuses.map((status) => ({
      name: status,
      quantity: getQuantityForDisposalStatus(items, status),
    })),
  ];

  return {
    totalDevices: items.reduce((total, item) => total + item.quantity, 0),
    pendingDisposal: getQuantityForDisposalStatus(items, "Pending"),
    recycledDevices: getQuantityForDisposalStatus(items, "Recycled"),
    damagedDevices: getQuantityForCondition(items, "Damaged"),
    activeCategories: new Set(items.map((item) => item.category)).size,
    categoryTotals,
    conditionBreakdown,
    disposalBreakdown,
    largestCategory: Math.max(1, ...categoryTotals.map((category) => category.quantity)),
  };
}

function getQuantityForCondition(items, condition) {
  return items
    .filter((item) => item.condition === condition)
    .reduce((total, item) => total + item.quantity, 0);
}

function getQuantityForDisposalStatus(items, status) {
  return items
    .filter((item) => item.disposalStatus === status)
    .reduce((total, item) => total + item.quantity, 0);
}
