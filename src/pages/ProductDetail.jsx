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
    getProduct(id)
      .then((data) => {
        setProduct(data);
        setLoading(false);
      })
      .catch(() => {
        setFailed(true);
        setLoading(false);
      });
  }, [id]);

  useEffect(() => {
    getProducts()
      .then((data) => setAllProducts(data))
      .catch(() => {});
  }, []);

  if (loading) {
    return (
      <div className="mx-auto max-w-5xl px-5 py-6">
        <div className="h-5 w-32 animate-pulse rounded bg-sand-deep" />
        <div className="mt-6 grid gap-10 md:grid-cols-2">
          <div className="h-96 animate-pulse rounded-3xl bg-sand-deep" />
          <div className="space-y-4">
            <div className="h-6 w-24 animate-pulse rounded-full bg-sand-deep" />
            <div className="h-10 animate-pulse rounded bg-sand-deep" />
            <div className="h-10 w-1/2 animate-pulse rounded bg-sand-deep" />
            <div className="h-32 animate-pulse rounded bg-sand-deep" />
          </div>
        </div>
      </div>
    );
  }

  if (failed || !product) {
    return (
      <div className="mx-auto max-w-xl px-5 py-16 text-center">
        <h1 className="text-3xl font-extrabold">We couldn&rsquo;t find that product</h1>
        <p className="mt-2 text-muted">It may have been removed, or the link is wrong.</p>
        <Link to="/" className="btn-copper mt-6 inline-block rounded-full px-6 py-3 text-sm font-bold">
          Back to all products
        </Link>
      </div>
    );
  }

  const cartItem = cart.find((item) => item.id === product.id);
  const related = allProducts
    .filter((item) => item.category === product.category && item.id !== product.id)
    .slice(0, 4);

  return (
    <div className="mx-auto max-w-5xl px-5 py-6">
      <Link to="/" className="inline-flex items-center gap-2 text-sm font-bold text-cocoa hover:underline">
        <ArrowLeftIcon /> All products
      </Link>

      <div className="mt-6 grid items-start gap-10 md:grid-cols-2">
        <div className="tag">
          <span className="tag-hole" aria-hidden="true" />
          <div className="tag-body grid min-h-[26rem] place-items-center p-10 pt-14">
            <img src={product.image} alt={product.title} className="max-h-80 w-full object-contain mix-blend-multiply" />
          </div>
        </div>

        <div>
          <span className="rounded-full bg-lagoon-soft px-3 py-1 text-sm font-semibold text-lagoon">
            {titleCase(product.category)}
          </span>
          <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">{product.title}</h1>
          <div className="mt-3">
            <Rating rate={product.rating.rate} count={product.rating.count} showValue />
          </div>

          <p className="mt-5 text-5xl font-extrabold text-cocoa">{formatPrice(product.price)}</p>
          <p className="mt-1 text-sm text-muted">Your cart takes 10% off the total. Shipping is free.</p>

          <p className="mt-6 max-w-prose leading-relaxed text-ink/80">{product.description}</p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <AddToCartButton product={product} variant="large" />
            {cartItem && <QuantityStepper item={cartItem} />}
            {cartItem && (
              <Link to="/cart" className="text-sm font-bold text-cocoa underline underline-offset-4">
                Go to cart
              </Link>
            )}
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="text-2xl font-bold">More in {titleCase(product.category)}</h2>
          <ul className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {related.map((item) => (
              <li key={item.id}>
                <Link
                  to={`/product/${item.id}`}
                  className="block rounded-2xl bg-paper p-3 shadow-[0_6px_14px_-8px_rgb(60_35_20_/_0.4)] transition hover:-translate-y-1"
                >
                  <div className="grid h-28 place-items-center">
                    <img src={item.image} alt="" loading="lazy" className="h-full w-full object-contain mix-blend-multiply" />
                  </div>
                  <p className="mt-2 line-clamp-1 text-sm font-semibold">{item.title}</p>
                  <p className="text-lg font-extrabold text-cocoa">{formatPrice(item.price)}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
