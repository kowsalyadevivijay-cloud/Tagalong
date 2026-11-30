import useCart from "../hooks/useCart";

export default function QuantityStepper({ item }) {
  const { increaseQty, decreaseQty } = useCart();

  const buttonStyle =
    "grid h-9 w-9 place-items-center rounded-full text-lg font-bold text-cocoa transition hover:bg-paper-deep disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-transparent";

  return (
    <div className="inline-flex items-center rounded-full border-2 border-cocoa/15 bg-white/70">
      <button
        onClick={() => decreaseQty(item.id)}
        disabled={item.quantity <= 1}
        aria-label="Decrease quantity"
        className={buttonStyle}
      >
        −
      </button>
      <span key={item.quantity} className="min-w-8 animate-pop text-center font-bold">
        {item.quantity}
      </span>
      <button
        onClick={() => increaseQty(item.id)}
        disabled={item.quantity >= 10}
        aria-label="Increase quantity"
        className={buttonStyle}
      >
        +
      </button>
    </div>
  );
}
