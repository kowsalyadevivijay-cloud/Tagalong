import { Link } from "react-router-dom";
import AddToCartButton from "./AddToCartButton";
import formatPrice from "../utils/formatPrice";

export default function HeroTag({ product, stringLength, className = "" }) {
  const productUrl = `/product/${product.id}`;
  const cordHeight = stringLength + 18;

  return (
    <div className={`hang relative w-[7.85rem] ${className}`} style={{ paddingTop: stringLength }}>
      <span
        aria-hidden="true"
        className="absolute left-1/2 top-0 w-px -translate-x-1/2 bg-gradient-to-b from-white/15 to-white/70"
        style={{ height: cordHeight }}
      />

      <div
        className="tag"
        style={{ "--hole": "#1f1c60", filter: "drop-shadow(0 10px 12px rgb(0 0 0 / 0.35))" }}
      >
        <span className="tag-hole" aria-hidden="true" />

        <div className="tag-body tag-body--cut overflow-hidden text-ink">
          <Link
            to={productUrl}
            tabIndex={-1}
            className="grid h-24 w-full shrink-0 place-items-center overflow-hidden bg-white px-2 pt-7 pb-1"
          >
            <img src={product.image} alt={product.title} className="max-h-full max-w-full object-contain" />
          </Link>

          <div className="border-t border-dashed border-cocoa/15 bg-[#fbf5e8] px-2.5 pb-2.5 pt-1.5">
            <p className="line-clamp-2 min-h-[1.9rem] font-mono text-[0.62rem] font-semibold leading-[0.95rem]">
              {product.title}
            </p>

            <div className="mt-1.5 flex items-center justify-between gap-1">
              <span className="text-[1.05rem] font-extrabold leading-none">{formatPrice(product.price)}</span>
              <Link
                to={productUrl}
                aria-label={`View ${product.title}`}
                className="rounded-full bg-paper-deep px-2 py-0.5 text-[0.6rem] font-bold tracking-wide text-cocoa hover:bg-gold"
              >
                VIEW
              </Link>
            </div>

            <AddToCartButton product={product} variant="quick" className="mt-2 w-full" />
          </div>
        </div>
      </div>
    </div>
  );
}