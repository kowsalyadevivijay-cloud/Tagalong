import { Link } from "react-router-dom";
import useCart from "../hooks/useCart";
import formatPrice from "../utils/formatPrice";
import { BagIcon } from "./icons";
import logoGif from "../assets/logo.gif";

const quickCategories = [
  { label: "All Products", to: "/" },
  { label: "Men's Clothing", to: "/?category=men%27s+clothing" },
  { label: "Jewelry", to: "/?category=jewelery" },
  { label: "Electronics", to: "/?category=electronics" },
  { label: "Women's Clothing", to: "/?category=women%27s+clothing" },
];

export default function Footer() {
  const { totals } = useCart();

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <footer className="hero-gradient relative mt-24 overflow-hidden text-white">
      <div
        aria-hidden="true"
        className="h-1 w-full bg-gradient-to-r from-transparent via-gold/70 to-transparent"
      />

      <div className="mx-auto max-w-[1240px] px-5 py-12">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <Link
              to="/"
              className="group inline-flex items-center gap-3 text-2xl font-extrabold tracking-tight text-white"
            >
              <img
                src={logoGif}
                alt="Tagalong logo"
                className="h-10 w-10 rounded-full object-cover ring-2 ring-gold/60 transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-6"
              />
              <span className="silver-text">Tagalong</span>
            </Link>

            <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/75">
              Pick it. Tag it. Bag it. Every item hangs like a store tag, and your cart automatically unlocks{" "}
              <span className="font-bold text-gold">10% off</span> your total.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <Link
                to="/cart"
                className="btn-copper inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-extrabold tracking-wide transition hover:-translate-y-0.5"
              >
                <BagIcon className="h-4 w-4" />
                {totals.itemCount > 0
                  ? `View Cart (${totals.itemCount}) • Saved ${formatPrice(totals.discount)}`
                  : "Open Cart • 10% Auto-Discount"}
              </Link>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium text-white/80">
                Press <kbd className="kbd bg-gold text-cocoa">/</kbd> to search
              </span>
            </div>
          </div>

          <div>
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-gold">
              Browse Tags
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {quickCategories.map((item) => (
                <Link
                  key={item.label}
                  to={item.to}
                  className="rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-bold text-white/90 transition hover:-translate-y-0.5 hover:border-gold/60 hover:bg-gold hover:text-cocoa-deep"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-between">
            <div>
              <h2 className="text-xs font-extrabold uppercase tracking-wider text-gold">
                Store Perks
              </h2>
              <ul className="mt-3.5 space-y-2 text-xs text-white/80">
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-ember" aria-hidden="true" />
                  Automatic 10% discount on every cart order
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />
                  Free shipping on all tagged items
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-copper-light" aria-hidden="true" />
                  Cart saved automatically across page refreshes
                </li>
              </ul>
            </div>

            <div className="mt-6">
              <button
                type="button"
                onClick={scrollToTop}
                className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-white/10 px-4 py-2 text-xs font-bold text-gold transition hover:-translate-y-0.5 hover:bg-gold hover:text-cocoa-deep active:scale-95"
              >
                <span>Back to top</span>
                <span aria-hidden="true">↑</span>
              </button>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-6 text-xs text-white/65">
          <p>© {new Date().getFullYear()} Tagalong. All rights reserved.</p>
          <p>
            Built with React, React Router & Tailwind CSS · Product data from{" "}
            <a
              href="https://fakestoreapi.com"
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-gold underline underline-offset-4 hover:text-white"
            >
              Fake Store API
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}