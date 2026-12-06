import type { Category, Order, Product } from "./types";

export const PRODUCTS: Product[] = [];

/** Shop order: the four main categories first. Counts are read from the database. */
export const CATEGORIES: Category[] = [
  { id: "chairs", name: "Gaming Chairs", count: 0, art: "chair" },
  { id: "mice", name: "Gaming Mice", count: 0, art: "mouse" },
  { id: "keyboards", name: "Keyboards", count: 0, art: "keyboard" },
  { id: "headsets", name: "Headsets", count: 0, art: "headset" },
  { id: "desks", name: "Desks", count: 0, art: "desk" },
  { id: "accessories", name: "Accessories", count: 0, art: "controller" },
];

export const ORDERS: Order[] = [
  {
    id: "0029",
    date: "12 May 2026",
    status: "Shipped",
    total: 488,
    items: 2,
    tracking: "DHL EA-2087-91X",
    preview: ["mouse", "headset"],
  },
  {
    id: "0014",
    date: "02 Apr 2026",
    status: "Delivered",
    total: 1495,
    items: 1,
    tracking: "—",
    preview: ["chair"],
  },
  {
    id: "0007",
    date: "18 Feb 2026",
    status: "Delivered",
    total: 199,
    items: 1,
    tracking: "—",
    preview: ["keyboard"],
  },
];

export function byId(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

export function byCat(cat: string): Product[] {
  return PRODUCTS.filter((p) => p.cat === cat);
}

export const INITIAL_CART_IDS: string[] = [];
