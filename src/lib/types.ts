export type StockStatus = "ok" | "warn" | "err";

export type ProductArt =
  | "mouse"
  | "keyboard"
  | "headset"
  | "chair"
  | "desk"
  | "controller";

export interface ProductBadge {
  type: "volt" | "ignit" | "ok" | "warn" | "mute" | "live";
  label: string;
}

export interface Product {
  id: string;
  sku: string;
  cat: string;
  catLabel: string;
  brand: string;
  name: string;
  fullName: string;
  blurb: string;
  long: string;
  price: number;
  msrp: number | null;
  stock: StockStatus;
  stockLabel: string;
  quantity: number;
  imageUrl?: string | null;
  verified: boolean;
  badge?: ProductBadge | null;
  art: ProductArt;
  specs: [string, string][];
  swatches?: Record<string, string[]>;
  addedAt?: string;
}

export interface Category {
  id: string;
  name: string;
  count: number;
  art: ProductArt;
}

export interface Order {
  id: string;
  date: string;
  status: string;
  total: number;
  items: number;
  tracking: string;
  preview: ProductArt[];
}

export interface CartItem {
  /** Product id plus chosen options, so two colours are two lines. */
  key: string;
  options?: Record<string, string>;
  product: Product;
  qty: number;
}

export interface Toast {
  id: number;
  title: string;
  sub?: string;
}

// Mirror of the Prisma BannerSlide model — safe to import in client components
export interface BannerSlide {
  id:       number;
  position: number;
  active:   boolean;
  tag:      string;
  title:    string;
  sub:      string;
  cta:      string;
  href:     string;
  imageUrl: string | null;
  bg:       string;
  accent:   string;
}
