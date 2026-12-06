import { Icon } from "@/components/icon";
import type { StockStatus } from "@/lib/types";

export function StockPill({ stock, label }: { stock: StockStatus; label: string }) {
  return (
    <span className={`stock ${stock}`}>
      <span className="stock-dot" />
      {label}
    </span>
  );
}

export function QtyStepper({
  qty,
  max = Infinity,
  onChange,
}: {
  qty: number;
  max?: number;
  onChange: (qty: number) => void;
}) {
  return (
    <div className="qty" role="group" aria-label="Quantity">
      <button type="button" aria-label="One less" onClick={() => onChange(qty - 1)}>
        <Icon name="minus" size={16} />
      </button>
      <span aria-live="polite">{qty}</span>
      <button type="button" aria-label="One more" disabled={qty >= max} onClick={() => onChange(qty + 1)}>
        <Icon name="plus" size={16} />
      </button>
    </div>
  );
}
