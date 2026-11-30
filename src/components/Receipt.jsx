import CountUp from "./CountUp";
import formatPrice from "../utils/formatPrice";

function Divider() {
  return <hr className="my-4 border-t-2 border-dashed border-cocoa/20" />;
}

function Row({ label, value, className = "" }) {
  return (
    <div className={`flex items-baseline justify-between gap-4 ${className}`}>
      <dt>{label}</dt>
      <dd>{value}</dd>
    </div>
  );
}

export default function Receipt({ items, totals, paid = false, orderNumber, orderDate, children }) {
  return (
    <div className="receipt font-mono text-sm text-ink">
      <div className="px-6 pb-7 pt-6">
        <h2 className="font-sans text-2xl font-extrabold text-cocoa">Tagalong</h2>
        <p className="mt-1 text-muted">{paid ? `Order ${orderNumber}, ${orderDate}` : "Order summary"}</p>

        <Divider />

        <ul className="space-y-2">
          {items.map((item) => (
            <li key={item.id} className="flex items-baseline justify-between gap-3">
              <span className="min-w-0 truncate">
                {item.quantity} × {item.title}
              </span>
              <span className="shrink-0">{formatPrice(item.price * item.quantity)}</span>
            </li>
          ))}
        </ul>

        <Divider />

        <dl className="space-y-1.5">
          <Row label={`Subtotal (${totals.itemCount} ${totals.itemCount === 1 ? "item" : "items"})`} value={<CountUp value={totals.subtotal} />} />
          <Row label="Discount (10%)" value={<>-<CountUp value={totals.discount} /></>} className="font-semibold text-berry" />
          <Row label="Shipping" value="Free" />
        </dl>

        <Divider />

        <dl>
          <Row
            label="Total to pay"
            value={<CountUp value={totals.total} />}
            className="font-sans text-2xl font-extrabold text-cocoa"
          />
        </dl>

        <p className="mt-4 inline-block -rotate-2 rounded-sm bg-gold px-3 py-1 font-sans text-sm font-bold text-cocoa">
          You saved <CountUp value={totals.discount} />
        </p>

        {paid && (
          <p className="absolute right-5 top-3 animate-stamp rounded-md border-4 border-berry px-3 py-1 font-sans text-3xl font-extrabold tracking-widest text-berry">
            PAID
          </p>
        )}

        {children}
      </div>
    </div>
  );
}
