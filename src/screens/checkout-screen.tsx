"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ProductPicture } from "@/components/product-art";
import { useCart } from "@/context/cart-context";
import { euro, shippingFor } from "@/lib/format";

const ADDRESS = [
  { name: "email", label: "Email", type: "email", auto: "email", wide: true },
  { name: "first", label: "First name", auto: "given-name" },
  { name: "last", label: "Last name", auto: "family-name" },
  { name: "street", label: "Street and number", auto: "street-address", wide: true },
  { name: "postcode", label: "Postal code", auto: "postal-code" },
  { name: "city", label: "City", auto: "address-level2" },
  { name: "country", label: "Country", auto: "country-name" },
  { name: "phone", label: "Phone", type: "tel", auto: "tel" },
];

const METHODS = [
  { id: "card", label: "Card" },
  { id: "klarna", label: "Klarna" },
  { id: "paypal", label: "PayPal" },
];

/* Demo flow: nothing typed here is sent or stored, and no payment is taken. */
export function CheckoutScreen() {
  const router = useRouter();
  const { cart: items } = useCart();
  const [address, setAddress] = useState<Record<string, string>>({});
  const [step, setStep] = useState<"address" | "payment">("address");
  const [pay, setPay] = useState("card");

  const subtotal = items.reduce((s, it) => s + it.product.price * it.qty, 0);
  const shipping = shippingFor(subtotal);
  const tax = Math.round(subtotal * 0.19);
  const total = subtotal + shipping + tax;

  if (items.length === 0) {
    return (
      <div className="container empty empty--page">
        <h1>Your cart is empty</h1>
        <Link href="/catalog" className="btn btn--primary btn--lg">Shop all products</Link>
      </div>
    );
  }

  return (
    <div className="container checkout">
      <h1>Checkout</h1>
      <div>
        {step === "address" ? (
          <form onSubmit={(e) => { e.preventDefault(); setStep("payment"); }}>
            <h2>Where should we send it?</h2>
            <div className="fields">
              {ADDRESS.map((f) => (
                <label key={f.name} className={f.wide ? "wide" : undefined}>
                  {f.label}
                  <input
                    className="input"
                    type={f.type ?? "text"}
                    autoComplete={f.auto}
                    required
                    value={address[f.name] ?? ""}
                    onChange={(e) => setAddress({ ...address, [f.name]: e.target.value })}
                  />
                </label>
              ))}
            </div>
            <button type="submit" className="btn btn--primary btn--lg">Continue to payment</button>
          </form>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); router.push("/order/confirmed"); }}>
            <p className="ship-to">
              <span>Sending to {address.first} {address.last}, {address.street}, {address.postcode} {address.city}</span>
              <button type="button" className="link-btn" onClick={() => setStep("address")}>Change</button>
            </p>
            <h2>How do you want to pay?</h2>
            <fieldset className="choice">
              <legend className="sr-only">Payment method</legend>
              {METHODS.map((m) => (
                <label key={m.id}>
                  <input type="radio" name="pay" checked={pay === m.id} onChange={() => setPay(m.id)} />
                  <span>{m.label}</span>
                </label>
              ))}
            </fieldset>
            <p className="hint">This is a demo checkout. No payment is taken.</p>
            <button type="submit" className="btn btn--primary btn--lg">Place order</button>
          </form>
        )}
      </div>

      <aside className="summary">
        <h2>Your order</h2>
        <ul className="lines">
          {items.map((it) => (
            <li key={it.key} data-room={it.product.cat}>
              <div className="thumb"><ProductPicture product={it.product} options={it.options} /></div>
              <div>
                {it.product.fullName}
                <p>{[`Quantity ${it.qty}`, ...Object.values(it.options ?? {})].join(", ")}</p>
              </div>
              <strong>{euro(it.product.price * it.qty)}</strong>
            </li>
          ))}
        </ul>
        <dl className="sums">
          <div><dt>Subtotal</dt><dd>{euro(subtotal)}</dd></div>
          <div><dt>Shipping</dt><dd>{shipping ? euro(shipping) : "Free"}</dd></div>
          <div><dt>VAT (19%)</dt><dd>{euro(tax)}</dd></div>
          <div className="sums-total"><dt>Total</dt><dd>{euro(total)}</dd></div>
        </dl>
      </aside>
    </div>
  );
}
