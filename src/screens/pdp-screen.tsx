"use client";

import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/components/icon";
import { ProductPicture } from "@/components/product-art";
import { ColourDot, ProductCard } from "@/components/product-card";
import { QtyStepper } from "@/components/ui-primitives";
import { useCart } from "@/context/cart-context";
import { CATEGORIES } from "@/lib/data";
import { discountOf, euro } from "@/lib/format";
import type { Product } from "@/lib/types";

export function PDPScreen({ product: p, related }: { product: Product; related: Product[] }) {
  const { addToCart } = useCart();
  const groups = Object.entries(p.swatches ?? {});
  const [options, setOptions] = useState<Record<string, string>>(() =>
    Object.fromEntries(groups.map(([k, v]) => [k, v[0]]))
  );
  const [qty, setQty] = useState(1);
  const discount = discountOf(p);
  const soldOut = p.stock === "err";
  const catName = CATEGORIES.find((c) => c.id === p.cat)?.name ?? p.catLabel;

  return (
    <div className="container" data-room={p.cat}>
      <nav className="crumbs crumbs--page" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <Link href={`/catalog/${p.cat}`}>{catName}</Link>
      </nav>

      <div className="pdp">
        <div className="pdp-stage">
          <ProductPicture product={p} options={options} />
          {!p.imageUrl && <p>Illustration. The real product may look different.</p>}
        </div>

        <div className="pdp-info">
          <h1>{p.fullName}</h1>
          <p className="pdp-blurb">{p.blurb}</p>
          <p className="price price--lg">
            {euro(p.price)}
            {discount > 0 && <><s>{euro(p.msrp!)}</s><span className="tag tag--sale">-{discount}%</span></>}
          </p>

          {groups.map(([group, values]) => (
            <fieldset key={group} className="choice">
              <legend>{group === "Color" ? "Colour" : group}</legend>
              {values.map((v) => (
                <label key={v}>
                  <input
                    type="radio"
                    name={group}
                    checked={options[group] === v}
                    onChange={() => setOptions({ ...options, [group]: v })}
                  />
                  <span>
                    {(group === "Color" || group === "Top") && <ColourDot name={v} />}
                    {v}
                  </span>
                </label>
              ))}
            </fieldset>
          ))}

          <p className={`stock ${p.stock}`}>
            <span className="stock-dot" />
            {p.stock === "warn" ? `Only ${p.quantity} left` : p.stockLabel}
          </p>

          <div className="pdp-buy">
            <QtyStepper qty={qty} max={p.quantity || undefined} onChange={(n) => setQty(Math.max(1, n))} />
            <button
              type="button"
              className="btn btn--primary btn--lg"
              disabled={soldOut}
              onClick={() => addToCart(p, qty, groups.length ? options : undefined)}
            >
              {soldOut ? "Out of stock" : "Add to cart"}
            </button>
          </div>

          <ul className="pdp-facts">
            <li><Icon name="truck" size={20} /> Free EU shipping over 150 €</li>
            <li><Icon name="return" size={20} /> 30-day returns</li>
            <li><Icon name="shield" size={20} /> Manufacturer warranty</li>
          </ul>
        </div>
      </div>

      <div className="pdp-detail">
        <section>
          <h2>About it</h2>
          <p>{p.long}</p>
        </section>
        <section>
          <h2>Specifications</h2>
          <dl className="specs">
            {p.specs.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
          </dl>
        </section>
      </div>

      {related.length > 0 && (
        <section className="section">
          <div className="section-head">
            <h2>Close in price</h2>
            <Link href={`/catalog/${p.cat}`}>See all {catName.toLowerCase()}</Link>
          </div>
          <div className="grid">{related.map((r) => <ProductCard key={r.id} product={r} />)}</div>
        </section>
      )}
    </div>
  );
}
