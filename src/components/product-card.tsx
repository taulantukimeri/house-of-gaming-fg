import Link from "next/link";
import { ProductPicture } from "@/components/product-picture";
import { toHex } from "@/lib/product-facts";
import { discountOf, euro } from "@/lib/format";
import type { Product } from "@/lib/types";

/** Small two-tone dot for options such as "Black / Red". */
export function ColourDot({ name }: { name: string }) {
  const [a, b] = name.split("/");
  const main = toHex(a);
  if (!main) return null;
  return (
    <i
      className="dot"
      style={{ background: `linear-gradient(135deg, ${main} 50%, ${toHex(b) ?? main} 50%)` }}
    />
  );
}

export function ProductCard({ product: p }: { product: Product }) {
  const discount = discountOf(p);
  const colours = p.swatches?.Color ?? [];

  return (
    <Link href={`/product/${p.id}`} className="pcard">
      <div className="pcard-tile">
        <ProductPicture product={p} />
        <span className="tags">
          {p.badge && p.badge.label.toUpperCase() !== "SALE" && <span className="tag">{p.badge.label}</span>}
          {discount > 0 && <span className="tag tag--sale">-{discount}%</span>}
        </span>
      </div>
      <h3 className="pcard-name">{p.fullName}</h3>
      <p className="pcard-blurb">{p.blurb}</p>
      {p.stock === "warn" && <p className="pcard-low">Only {p.quantity} left</p>}
      {p.stock === "err" && <p className="pcard-low">Out of stock</p>}
      <div className="pcard-foot">
        <span className="price">
          {euro(p.price)}
          {discount > 0 && <s>{euro(p.msrp!)}</s>}
        </span>
        {colours.length > 1 && (
          <span className="dots" role="img" aria-label={`${colours.length} colours`}>
            {colours.map((c) => <ColourDot key={c} name={c} />)}
          </span>
        )}
      </div>
    </Link>
  );
}
