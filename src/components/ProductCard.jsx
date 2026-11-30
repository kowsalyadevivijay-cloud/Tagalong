import { Link, useNavigate } from "react-router-dom";
import Rating from "./Rating";
import AddToCartButton from "./AddToCartButton";
import useCart from "../hooks/useCart";
import formatPrice from "../utils/formatPrice";
import titleCase from "../utils/titleCase";

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function updateHoverGlow(event) {
  if (prefersReducedMotion()) return;

  const card = event.currentTarget;
  const rect = card.getBoundingClientRect();
  const offsetX = (event.clientX - rect.left) / rect.width - 0.5;
  const offsetY = (event.clientY - rect.top) / rect.height - 0.5;

  card.style.setProperty("--mx", `${(offsetX + 0.5) * 100}%`);
  card.style.setProperty("--my", `${(offsetY + 0.5) * 100}%`);
  card.style.transform = `translateY(-7px) scale(1.02) rotate(${offsetX * 2.2}deg)`;
}

function clearHoverGlow(event) {
  const card = event.currentTarget;
  card.style.transform = "";
  card.style.removeProperty("--mx");
  card.style.removeProperty("--my");
}

export default function ProductCard({ product }) {
  const navigate = useNavigate();
  const { isInCart } = useCart();

  const alreadyInCart = isInCart(product.id);
  const productUrl = `/product/${product.id}`;

  function openProductPage(event) {
    if (event.target.closest("button, a")) return;
    navigate(productUrl);
  }

  const cardSurfaceStyle = alreadyInCart
    ? "ring-2 ring-lagoon shadow-[0_14px_26px_-10px_rgb(29_90_82_/_0.35)]"
    : "group-hover:brightness-105 group-hover:ring-2 group-hover:ring-copper-light/80 group-hover:shadow-[0_18px_34px_-8px_rgb(224_167_124_/_0.65)]";

  return (
    <article
      onClick={openProductPage}
      onMouseMove={updateHoverGlow}
      onMouseLeave={clearHoverGlow}
      className="tag group relative h-full cursor-pointer select-none transition-transform duration-200 ease-out active:scale-[0.98]"
    >
      <span
        className="tag-hole transition-transform duration-300 group-hover:scale-125"
        aria-hidden="true"
      />

      <div
        className={`tag-body relative flex h-full flex-col overflow-hidden px-3.5 pb-3.5 pt-8 brightness-100 transition-all duration-200 ${cardSurfaceStyle}`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(220px circle at var(--mx, 50%) var(--my, 25%), rgb(255 248 214 / 0.8), rgb(240 138 60 / 0.14) 55%, transparent 75%)",
          }}
        />

        {alreadyInCart && (
          <span className="animate-pop absolute right-3 top-3 z-10 -rotate-6 rounded-full bg-lagoon px-2.5 py-0.5 font-mono text-[0.62rem] font-extrabold tracking-wider text-white shadow-sm">
            TAGGED ✓
          </span>
        )}

        <Link
          to={productUrl}
          tabIndex={-1}
          className="relative grid h-36 w-full shrink-0 place-items-center overflow-hidden rounded-xl border border-cocoa/10 bg-white p-2.5 transition-all duration-200 group-hover:border-copper/40 group-hover:bg-[#fffdf9] group-hover:shadow-[0_8px_18px_-6px_rgb(185_105_63_/_0.3)]"
        >
          <img
            src={product.image}
            alt={product.title}
            loading="lazy"
            className="max-h-full max-w-full object-contain transition-transform duration-300 ease-out group-hover:scale-110 group-hover:-rotate-2"
          />

          <span className="pointer-events-none absolute bottom-2 right-2 translate-y-1.5 rounded-full bg-ember px-2.5 py-0.5 text-[0.65rem] font-extrabold text-white opacity-0 shadow-md transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100">
            Open tag →
          </span>
        </Link>

        <span className="mt-3 w-fit rounded-full bg-lagoon-soft px-2.5 py-0.5 text-[0.68rem] font-bold text-lagoon transition-colors duration-200 group-hover:bg-lagoon group-hover:text-white">
          {titleCase(product.category)}
        </span>

        <h3 className="mt-1.5 line-clamp-2 min-h-10 text-[0.88rem] font-bold leading-snug text-ink">
          <Link
            to={productUrl}
            className="transition-colors duration-200 group-hover:text-copper-deep"
          >
            {product.title}
          </Link>
        </h3>

        <p className="mt-1 line-clamp-2 min-h-[2.1rem] text-[0.73rem] leading-snug text-muted">
          {product.description}
        </p>

        <div className="mt-2">
          <Rating rate={product.rating.rate} count={product.rating.count} />
        </div>

        <div className="mt-auto border-t border-dashed border-cocoa/15 pt-3">
          <div className="mb-2.5 flex items-baseline justify-between gap-2">
            <p className="text-[1.1rem] font-extrabold leading-none text-cocoa transition-transform duration-200 group-hover:scale-105 group-hover:text-copper-deep">
              {formatPrice(product.price)}
            </p>
            <span className="rounded-full bg-paper-deep px-2 py-0.5 text-[0.62rem] font-bold tracking-wide text-cocoa/80 transition-colors duration-200 group-hover:bg-gold group-hover:text-cocoa-deep">
              FREE SHIP
            </span>
          </div>

          <AddToCartButton product={product} />
        </div>
      </div>
    </article>
  );
}