import type { CSSProperties } from "react";
import { keyFigure } from "@/lib/product-facts";
import type { Product } from "@/lib/types";

/** The product photo or, until one is uploaded in /admin, a plate with its key figure. */
export function ProductPicture({ product: p }: { product: Product }) {
  if (p.imageUrl) {
    // Uploads are usually cut-outs on white; our own photography fills the frame.
    const full = p.imageUrl.startsWith("/assets/photo/");
    return <img className={full ? "photo photo--full" : "photo"} src={p.imageUrl} alt={p.fullName} loading="lazy" />;
  }

  const fig = keyFigure(p);
  return (
    <span className="plate" aria-hidden="true">
      <span className="plate-brand">{p.brand}</span>
      <span className="plate-figure" style={{ "--n": fig.value.length + (fig.unit?.length ?? 0) * 0.5 } as CSSProperties}>
        {fig.value}
        {fig.unit && <small>{fig.unit}</small>}
      </span>
      <span className="plate-label">{fig.label}</span>
    </span>
  );
}
