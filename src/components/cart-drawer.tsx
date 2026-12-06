"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { Icon } from "@/components/icon";
import { ProductPicture } from "@/components/product-art";
import { QtyStepper } from "@/components/ui-primitives";
import { useCart } from "@/context/cart-context";
import { euro, FREE_SHIPPING_OVER, shippingFor } from "@/lib/format";

export function CartDrawer() {
  const { cart: items, cartOpen, closeCart, updateQty, removeFromCart } = useCart();
  const ref = useRef<HTMLDialogElement>(null);

  // A native dialog gives us focus trapping and Escape to close.
  useEffect(() => {
    const dialog = ref.current;
    if (cartOpen && !dialog?.open) dialog?.showModal();
    if (!cartOpen) dialog?.close();
  }, [cartOpen]);

  const subtotal = items.reduce((s, it) => s + it.product.price * it.qty, 0);
  const shipping = shippingFor(subtotal);

  return (
    <dialog
      ref={ref}
      className="drawer"
      aria-label="Cart"
      onClose={closeCart}
      onClick={(e) => e.target === ref.current && closeCart()}
    >
      <div className="drawer-inner">
        <header>
          <h2>Your cart</h2>
          <button type="button" className="icon-btn" onClick={closeCart} aria-label="Close cart">
            <Icon name="x" size={20} />
          </button>
        </header>

        {items.length === 0 ? (
          <div className="empty">
            <h3>Your cart is empty</h3>
            <Link href="/catalog" className="btn btn--primary" onClick={closeCart}>Shop all products</Link>
          </div>
        ) : (
          <>
            <ul className="lines">
              {items.map((it) => (
                <li key={it.key} data-room={it.product.cat}>
                  <div className="thumb"><ProductPicture product={it.product} options={it.options} /></div>
                  <div>
                    <Link href={`/product/${it.product.id}`} onClick={closeCart}>{it.product.fullName}</Link>
                    {it.options && <p>{Object.values(it.options).join(", ")}</p>}
                    <div className="line-foot">
                      <QtyStepper qty={it.qty} max={it.product.quantity || undefined} onChange={(n) => updateQty(it.key, n)} />
                      <button type="button" className="link-btn" onClick={() => removeFromCart(it.key)}>Remove</button>
                    </div>
                  </div>
                  <strong>{euro(it.product.price * it.qty)}</strong>
                </li>
              ))}
            </ul>
            <footer>
              <dl className="sums">
                <div><dt>Subtotal</dt><dd>{euro(subtotal)}</dd></div>
                <div><dt>Shipping</dt><dd>{shipping ? euro(shipping) : "Free"}</dd></div>
              </dl>
              <p className="hint">
                {shipping > 0 && `Orders over ${FREE_SHIPPING_OVER} € ship free. `}VAT is added at checkout.
              </p>
              <Link href="/checkout" className="btn btn--primary btn--lg btn--block" onClick={closeCart}>
                Go to checkout
              </Link>
            </footer>
          </>
        )}
      </div>
    </dialog>
  );
}
