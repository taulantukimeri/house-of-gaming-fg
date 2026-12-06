"use client";

import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/components/icon";
import { ProductArt } from "@/components/product-art";
import { ProductCard } from "@/components/product-card";
import { hasConnection, isWireless, type ArtLook } from "@/lib/art-look";
import { discountOf } from "@/lib/format";
import type { Category, Product } from "@/lib/types";

const INTRO: Record<string, { text: string; look?: Partial<ArtLook> }> = {
  chairs: { text: "Racing shapes, soft fabric and full ergonomic seats, for every height and budget." },
  mice: { text: "Lightweight, wireless, wired or packed with buttons. Pick the shape first, then the sensor.", look: { body: "#F4F6FA" } },
  keyboards: { text: "60%, 75%, tenkeyless and full size, with linear, tactile or magnetic switches.", look: { variant: "75", body: "#2B4480" } },
  headsets: { text: "Wired and wireless, from plug-and-play to studio-grade drivers.", look: { variant: "band", accent: "#F7C948" } },
  desks: { text: "Sit-stand desks with room for the whole setup." },
  accessories: { text: "Mousepads, keycaps, stream decks and charging mats." },
};

const PRICES = [
  { label: "Under 100 €", min: 0, max: 100 },
  { label: "100 to 200 €", min: 100, max: 200 },
  { label: "200 to 400 €", min: 200, max: 400 },
  { label: "400 € and up", min: 400, max: Infinity },
];

const SORTS: Record<string, { label: string; by: (a: Product, b: Product) => number }> = {
  name: { label: "Name, A to Z", by: (a, b) => a.fullName.localeCompare(b.fullName) },
  low: { label: "Price, low to high", by: (a, b) => a.price - b.price },
  high: { label: "Price, high to low", by: (a, b) => b.price - a.price },
  new: { label: "Newest first", by: (a, b) => (b.addedAt ?? "").localeCompare(a.addedAt ?? "") },
  off: { label: "Biggest discount", by: (a, b) => discountOf(b) - discountOf(a) },
};

const PAGE_SIZE = 12;

type Option = { id: string; label: string; test: (p: Product) => boolean };

export function PLPScreen({
  category,
  categories,
  products,
  offersOnly = false,
}: {
  category?: Category;
  categories: Category[];
  products: Product[];
  offersOnly?: boolean;
}) {
  const [sort, setSort] = useState(offersOnly ? "off" : "name");
  const [pages, setPages] = useState(1);
  const [active, setActive] = useState<string[]>(offersOnly ? ["offer"] : []);
  const [showFilters, setShowFilters] = useState(false);

  const brands = [...new Set(products.map((p) => p.brand))].sort((a, b) => a.localeCompare(b));
  const groups: { title: string; options: Option[] }[] = [
    {
      title: "Category",
      options: category ? [] : categories.map((c) => ({ id: `cat:${c.id}`, label: c.name, test: (p) => p.cat === c.id })),
    },
    {
      title: "Connection",
      options: [
        { id: "wireless", label: "Wireless", test: isWireless },
        { id: "wired", label: "Wired only", test: (p) => hasConnection(p) && !isWireless(p) },
      ],
    },
    { title: "Price", options: PRICES.map((r) => ({ id: `price:${r.min}`, label: r.label, test: (p) => p.price >= r.min && p.price < r.max })) },
    { title: "Offers", options: [{ id: "offer", label: "Reduced price", test: (p) => discountOf(p) > 0 }] },
    { title: "Availability", options: [{ id: "stock", label: "In stock", test: (p) => p.stock !== "err" }] },
    { title: "Brand", options: brands.map((b) => ({ id: `brand:${b}`, label: b, test: (p) => p.brand === b })) },
  ];

  // Any match within a group, and every group must match.
  const shown = products
    .filter((p) =>
      groups.every((g) => {
        const on = g.options.filter((o) => active.includes(o.id));
        return on.length === 0 || on.some((o) => o.test(p));
      })
    )
    .sort(SORTS[sort].by);
  const visible = shown.slice(0, pages * PAGE_SIZE);

  const toggle = (id: string) => {
    setActive((a) => (a.includes(id) ? a.filter((x) => x !== id) : [...a, id]));
    setPages(1);
  };
  const clear = () => setActive([]);
  const intro = category && INTRO[category.id];

  return (
    <div data-room={category?.id}>
      <header className="plp-head">
        <div className="container">
          <div>
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              {category && <Link href="/catalog">All products</Link>}
            </nav>
            <h1>{category?.name ?? "All products"}</h1>
            <p>{category ? intro?.text : "Everything in the house, from chairs to keycaps."}</p>
          </div>
          <ProductArt kind={category?.art ?? "controller"} look={intro?.look} />
        </div>
      </header>

      <div className="container plp">
        <div className="plp-bar">
          <p aria-live="polite">{shown.length} {shown.length === 1 ? "product" : "products"}</p>
          <button
            type="button"
            className="btn btn--ghost plp-filter-btn"
            aria-expanded={showFilters}
            onClick={() => setShowFilters((v) => !v)}
          >
            <Icon name="filter" size={18} /> Filters{active.length > 0 && ` (${active.length})`}
          </button>
          <label className="plp-sort">
            <span>Sort by</span>
            <select className="input" value={sort} onChange={(e) => setSort(e.target.value)}>
              {Object.entries(SORTS).map(([id, s]) => <option key={id} value={id}>{s.label}</option>)}
            </select>
          </label>
        </div>

        <aside className={`filters${showFilters ? " is-open" : ""}`} aria-label="Filters">
          {groups.map((g) => {
            const options = g.options
              .map((o) => ({ ...o, count: products.filter(o.test).length }))
              .filter((o) => o.count > 0);
            // A filter that matches everything is no use.
            if (!options.some((o) => o.count < products.length)) return null;
            return (
              <fieldset key={g.title}>
                <legend>{g.title}</legend>
                {options.map((o) => (
                  <label key={o.id}>
                    <input type="checkbox" checked={active.includes(o.id)} onChange={() => toggle(o.id)} />
                    <span>{o.label}</span>
                    <small>{o.count}</small>
                  </label>
                ))}
              </fieldset>
            );
          })}
          {active.length > 0 && (
            <button type="button" className="btn btn--ghost btn--block" onClick={clear}>Clear filters</button>
          )}
        </aside>

        <div>
          {shown.length > 0 ? (
            <div className="grid grid--plp">
              {visible.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          ) : (
            <div className="empty">
              <h2>{products.length ? "Nothing matches those filters" : "Nothing here yet"}</h2>
              {products.length ? (
                <button type="button" className="btn btn--primary" onClick={clear}>Clear filters</button>
              ) : (
                <Link href="/" className="btn btn--primary">Back to the homepage</Link>
              )}
            </div>
          )}
          {visible.length < shown.length && (
            <div className="plp-more">
              <button type="button" className="btn btn--ghost btn--lg" onClick={() => setPages((n) => n + 1)}>
                Show more products
              </button>
              <p>Showing {visible.length} of {shown.length}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
