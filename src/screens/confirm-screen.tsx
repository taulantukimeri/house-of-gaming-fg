import Link from "next/link";
import { Icon } from "@/components/icon";

export function ConfirmScreen() {
  return (
    <div className="container empty empty--page">
      <span className="confirm-mark"><Icon name="check" size={34} /></span>
      <h1>That&apos;s the whole checkout</h1>
      <p>This is a demo, so nothing was charged and nothing will be shipped.</p>
      <Link href="/catalog" className="btn btn--primary btn--lg">Keep shopping</Link>
    </div>
  );
}
