import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { getProduct, getProducts } from "../services/api";
import useCart from "../hooks/useCart";
import Rating from "../components/Rating";
import AddToCartButton from "../components/AddToCartButton";
import QuantityStepper from "../components/QuantityStepper";
import { ArrowLeftIcon } from "../components/icons";
import formatPrice from "../utils/formatPrice";
import titleCase from "../utils/titleCase";

function LoadingSkeleton() {
  return (
    <div className="mx-auto max-w-5xl px-5 py-8">
      <div className="h-9 w-36 animate-pulse rounded-full bg-sand-deep" />
      <div className="mt-8 grid gap-10 md:grid-cols-2">
        <div className="h-96 animate-pulse rounded-3xl bg-sand-deep" />
        <div className="space-y-4">
          <div className="h-6 w-28 animate-pulse rounded-full bg-sand-deep" />
          <div className="h-10 animate-pulse rounded-xl bg-sand-deep" />
          <div className="h-12 w-40 animate-pulse rounded-xl bg-sand-deep" />
          <div className="h-32 animate-pulse rounded-2xl bg-sand-deep" />
        </div>
      </div>
    </div>
  );
}

function ProductNotFound() {
  return (
    <div className="mx-auto max-w-xl px-5 py-20 text-center">
      <div className="rounded-3xl border border-cocoa/10 bg-paper px-6 py-12 shadow-sm">
        <h1 className="text-3xl font-extrabold text-ink">We couldn&rsquo;t find that product</h1>
        <p className="mt-2 text-sm text-muted">
          It may have been removed, or the link may be incorrect.
        </p>
        <Link
          to="/"
          className="btn-copper mt-6 inline-block rounded-full px-6 py-3 text-sm font-bold"
        >
          Back to all products
        </Link>
      </div>
    </div>
  );
}

export default function ProductDetail() {
  const { id } = useParams();
  return <ProductPage key={id} id={id} />;
}

function ProductPage({ id }) {
  const { cart } = useCart();

  const [product, setProduct] = useState(null);
  const [allProducts, setAllProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    setFailed(false);

    getProduct(id)
      .then((itemData) => {
        if (!isMounted) return;
        setProduct(itemData);
        setLoading(false);
      })
      .catch(() => {
        if (!isMounted) return;
        setFailed(true);
        setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [id]);

  useEffect(() => {
    let isMounted = true;

    getProducts()
      .then((items) => {
        if (isMounted) setAllProducts(items);
      })
      .catch(() => {});

    return () => {
      isMounted = false;
    };
  }, []);

  if (loading) {
    return <LoadingSkeleton />;
  }

  if (failed || !product) {
    return <ProductNotFound />;
  }

  const cartItem = cart.find((item) => item.id === product.id);
  const relatedProducts = allProducts
    .filter((item) => item.category === product.category && item.id !== product.id)
    .slice(0, 4);

  return (
    <div className="mx-auto max-w-5xl px-5 py-6">
      <Link
        to="/"
        className="inline-flex items-center gap-2 rounded-full border border-cocoa/15 bg-paper px-4 py-2 text-sm font-bold text-cocoa transition hover:-translate-x-0.5 hover:bg-paper-deep"
      >
        <ArrowLeftIcon /> All products
      </Link>

      <div className="mt-6 grid items-start gap-10 md:grid-cols-2">
        <div className="tag">
          <span className="tag-hole" aria-hidden="true" />
          <div className="tag-body grid min-h-[26rem] place-items-center overflow-hidden p-8 pt-14">
            <div className="grid h-80 w-full place-items-center overflow-hidden rounded-2xl border border-cocoa/10 bg-white p-5">
              <img
                src={product.image}
                alt={product.title}
                className="max-h-full max-w-full object-contain transition-transform duration-300 hover:scale-105"
              />
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-cocoa/10 bg-paper/80 p-6 shadow-xs sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="rounded-full bg-lagoon-soft px-3 py-1 text-xs font-extrabold tracking-wide text-lagoon">
              {titleCase(product.category)}
            </span>
            <span className="rounded-full bg-paper-deep px-3 py-1 text-xs font-bold text-cocoa">
              Free Shipping
            </span>
          </div>

          <h1 className="mt-4 text-2xl font-extrabold leading-tight tracking-tight text-ink sm:text-3xl">
            {product.title}
          </h1>

          <div className="mt-3">
            <Rating rate={product.rating.rate} count={product.rating.count} showValue />
          </div>

          <div className="mt-6 rounded-2xl border border-cocoa/10 bg-white/70 p-4">
            <p className="text-4xl font-extrabold text-cocoa">{formatPrice(product.price)}</p>
            <p className="mt-1 text-xs font-semibold text-lagoon">
              10% discount applies automatically in your cart
            </p>
          </div>

          <p className="mt-6 text-sm leading-relaxed text-ink/85 sm:text-base">
            {product.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <AddToCartButton product={product} variant="large" />
            {cartItem && <QuantityStepper item={cartItem} />}
            {cartItem && (
              <Link
                to="/cart"
                className="rounded-full bg-paper-deep px-4 py-2.5 text-sm font-bold text-cocoa transition hover:bg-gold"
              >
                Go to cart →
              </Link>
            )}
          </div>
        </div>
      </div>

      {relatedProducts.length > 0 && (
        <section className="mt-16">
          <div className="flex items-baseline justify-between gap-4">
            <h2 className="text-2xl font-extrabold text-ink">
              More in {titleCase(product.category)}
            </h2>
            <Link
              to={`/?category=${encodeURIComponent(product.category)}`}
              className="text-sm font-bold text-cocoa underline underline-offset-4 hover:text-copper-deep"
            >
              View category
            </Link>
          </div>

          <ul className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {relatedProducts.map((item) => (
              <li key={item.id} className="h-full">
                <Link
                  to={`/product/${item.id}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-cocoa/10 bg-paper p-3 shadow-[0_6px_14px_-8px_rgb(60_35_20_/_0.35)] transition-all duration-200 hover:-translate-y-1 hover:border-copper-light hover:bg-[#fffaf0]"
                >
                  <div className="grid h-32 w-full shrink-0 place-items-center overflow-hidden rounded-xl border border-cocoa/10 bg-white p-2.5">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>

                  <p className="mt-2.5 line-clamp-2 min-h-9 text-sm font-bold leading-snug text-ink transition-colors group-hover:text-copper-deep">
                    {item.title}
                  </p>

                  <div className="mt-auto flex items-center justify-between gap-2 pt-2">
                    <p className="text-base font-extrabold text-cocoa">
                      {formatPrice(item.price)}
                    </p>
                    <span className="rounded-full bg-paper-deep px-2 py-0.5 text-[0.65rem] font-bold text-cocoa transition-colors group-hover:bg-ember group-hover:text-white">
                      View →
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}