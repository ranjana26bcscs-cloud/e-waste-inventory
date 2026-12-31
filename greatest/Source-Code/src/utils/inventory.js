export const categories = [
  "Laptops",
  "Mobile phones",
  "Monitors",
  "Printers",
  "Small appliances",
];

export const inventoryStatuses = [
  "Needs inspection",
  "Ready to recycle",
  "Recycled",
  "Damaged",
  "In storage",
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
    status: "Ready to recycle",
    date: "Today",
  },
  {
    id: 2,
    name: "iPhone 12",
    category: "Mobile phones",
    quantity: 18,
    location: "Warehouse B",
    status: "Needs inspection",
    date: "Today",
  },
  {
    id: 3,
    name: "Samsung 24-inch Monitor",
    category: "Monitors",
    quantity: 12,
    location: "Warehouse A",
    status: "In storage",
    date: "Yesterday",
  },
  {
    id: 4,
    name: "HP LaserJet Pro",
    category: "Printers",
    quantity: 7,
    location: "Warehouse C",
    status: "Ready to recycle",
    date: "Yesterday",
  },
  {
    id: 5,
    name: "Lenovo ThinkPad T480",
    category: "Laptops",
    quantity: 5,
    location: "Warehouse B",
    status: "Needs inspection",
    date: "Dec 28, 2026",
  },
];

export function loadItems() {
  try {
    const savedItems = window.localStorage.getItem(storageKey);
    if (!savedItems) return starterItems;

    const parsedItems = JSON.parse(savedItems);
    if (!Array.isArray(parsedItems)) {
      throw new Error("Saved inventory must be a list.");
    }
    return parsedItems;
  } catch (error) {
    console.error("Could not load saved inventory.", error);
    return starterItems;
  }
}

export function saveItems(items) {
  window.localStorage.setItem(storageKey, JSON.stringify(items));
}

export function filterInventory(items, searchText, statusFilter) {
  const normalizedSearch = searchText.trim().toLowerCase();
  return items.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(normalizedSearch) ||
      item.category.toLowerCase().includes(normalizedSearch) ||
      item.location.toLowerCase().includes(normalizedSearch);
    const matchesStatus =
      statusFilter === "All statuses" || item.status === statusFilter;
    return matchesSearch && matchesStatus;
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
    { name: "Damaged", quantity: getQuantityForStatus(items, "Damaged") },
    { name: "Needs inspection", quantity: getQuantityForStatus(items, "Needs inspection") },
    {
      name: "Other statuses",
      quantity: getQuantityForStatuses(items, [
        "In storage",
        "Ready to recycle",
        "Recycled",
      ]),
    },
  ];
  const disposalBreakdown = [
    { name: "Pending disposal", quantity: getQuantityForStatus(items, "Ready to recycle") },
    { name: "Recycled", quantity: getQuantityForStatus(items, "Recycled") },
    {
      name: "Not yet disposed",
      quantity: getQuantityForStatuses(items, [
        "Needs inspection",
        "Damaged",
        "In storage",
      ]),
    },
  ];

  return {
    totalDevices: items.reduce((total, item) => total + item.quantity, 0),
    pendingDisposal: getQuantityForStatus(items, "Ready to recycle"),
    recycledDevices: getQuantityForStatus(items, "Recycled"),
    damagedDevices: getQuantityForStatus(items, "Damaged"),
    activeCategories: new Set(items.map((item) => item.category)).size,
    categoryTotals,
    conditionBreakdown,
    disposalBreakdown,
    largestCategory: Math.max(1, ...categoryTotals.map((category) => category.quantity)),
  };
}

function getQuantityForStatus(items, status) {
  return items
    .filter((item) => item.status === status)
    .reduce((total, item) => total + item.quantity, 0);
}

function getQuantityForStatuses(items, statuses) {
  return items
    .filter((item) => statuses.includes(item.status))
    .reduce((total, item) => total + item.quantity, 0);
}
