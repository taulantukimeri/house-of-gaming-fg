"use client";

import { Icon } from "@/components/icon";
import { useCart } from "@/context/cart-context";

export function ToastStack() {
  const { toasts } = useCart();
  return (
    <div className="toast-stack" role="status">
      {toasts.map((t) => (
        <div key={t.id} className="toast-msg">
          <Icon name="check" size={16} />
          <div>
            {t.title}
            {t.sub && <small>{t.sub}</small>}
          </div>
        </div>
      ))}
    </div>
  );
}
