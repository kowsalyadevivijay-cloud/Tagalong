import { Link } from "react-router-dom";
import Rating from "./Rating";
import AddToCartButton from "./AddToCartButton";
import formatPrice from "../utils/formatPrice";
import titleCase from "../utils/titleCase";

function tiltCard(event) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const card = event.currentTarget;
  const box = card.getBoundingClientRect();
  const x = (event.clientX - box.left) / box.width - 0.5;
  const y = (event.clientY - box.top) / box.height - 0.5;
  card.style.transform = `perspective(800px) rotateX(${-y * 7}deg) rotateY(${x * 7}deg) translateY(-4px)`;
}

function resetCard(event) {
  event.currentTarget.style.transform = "";
}

export default function ProductCard({ product }) {
  const detailPath = `/product/${product.id}`;

  return (
    <article className="tag h-full transition-transform duration-200 ease-out" onMouseMove={tiltCard} onMouseLeave={resetCard}>
      <span className="tag-hole" aria-hidden="true" />
      <div className="tag-body flex h-full flex-col px-3 pb-3 pt-8">
        <Link to={detailPath} tabIndex={-1} className="grid h-32 place-items-center">
          <img src={product.image} alt="" loading="lazy" className="max-h-full max-w-full object-contain mix-blend-multiply" />
        </Link>

        <span className="mt-3 w-fit rounded-full bg-lagoon-soft px-2.5 py-0.5 text-[0.68rem] font-semibold text-lagoon">
          {titleCase(product.category)}
        </span>

        <h3 className="mt-1.5 line-clamp-2 min-h-10 text-[0.9rem] font-bold leading-snug text-ink">
          <Link to={detailPath} className="hover:underline">
            {product.title}
          </Link>
        </h3>

        <p className="mt-1 line-clamp-2 text-[0.75rem] leading-snug text-muted">{product.description}</p>

        <div className="mt-1.5">
          <Rating rate={product.rating.rate} count={product.rating.count} />
        </div>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-x-2 gap-y-2 pt-3">
          <p className="text-[1.05rem] font-extrabold leading-none text-ink">{formatPrice(product.price)}</p>
          <AddToCartButton product={product} />
        </div>

        <p className="mt-2 text-[0.68rem] leading-tight text-muted">Add to Cart for Free Shipping</p>
      </div>
    </article>
  );
}
