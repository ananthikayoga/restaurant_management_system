import {
  Coffee,
  Beef,
  Soup,
  CakeSlice,
  Flame,
  ChefHat,
  Pizza,
  Drumstick,
  Cookie,
  LayoutGrid,
  ClipboardList,
  BarChart3,
  Settings2,
} from "lucide-react";

export const CATEGORY_ORDER = [
  ["indian"],
  ["chinese"],
  ["fast food"],
  ["pizza"],
  ["burger"],
  ["shawarma"],
  ["beverage", "beverages"],
  ["dessert"],
  ["italian"],
  ["snacks"],
];

export const CATEGORY_ICONS = {
  indian: Flame,
  chinese: Soup,
  "fast food": Beef,
  pizza: Pizza,
  burger: Beef,
  shawarma: Drumstick,
  beverage: Coffee,
  beverages: Coffee,
  dessert: CakeSlice,
  italian: ChefHat,
  snacks: Cookie,
};

export const NAV_ITEMS = [
  { id: "pos", label: "POS", icon: LayoutGrid },
  { id: "orders", label: "Orders", icon: ClipboardList },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
  { id: "manage", label: "Manage", icon: Settings2 },
];

export function getCategoryIcon(category) {
  const key = category?.toLowerCase().trim();
  return CATEGORY_ICONS[key] || ChefHat;
}

export function categorySortIndex(name) {
  const n = name.toLowerCase().trim();
  for (let i = 0; i < CATEGORY_ORDER.length; i++) {
    if (CATEGORY_ORDER[i].some((alias) => alias === n)) return i;
  }
  return CATEGORY_ORDER.length;
}

export function sortCategories(cats) {
  return [...cats].sort((a, b) => {
    const diff = categorySortIndex(a) - categorySortIndex(b);
    return diff !== 0 ? diff : a.localeCompare(b);
  });
}
