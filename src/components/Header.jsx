import { Link, NavLink, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import useCart from "../hooks/useCart";
import CountUp from "./CountUp";
import { BagIcon, SearchIcon } from "./icons";
import LogoGif from "./LogoGif";

export default function Header() {
  const { totals } = useCart();
  const [searchParams] = useSearchParams();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const search = searchParams.get("q") || "";

  function handleSearch(e) {
    const value = e.target.value;
    const params = new URLSearchParams(pathname === "/" ? searchParams : undefined);
    if (value === "") {
      params.delete("q");
    } else {
      params.set("q", value);
    }
    const query = params.toString();
    navigate({ pathname: "/", search: query ? `?${query}` : "" }, { replace: pathname === "/" });
  }

  function linkStyle({ isActive }) {
    return `flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold transition ${
      isActive ? "btn-bronze" : "text-cocoa hover:bg-white/40"
    }`;
  }

  return (
    <header className="sticky top-0 z-50 h-0">
      <div className="mx-auto max-w-[1240px] px-3 pt-3 sm:px-5">
        <div className="pill-metal flex items-center gap-2 rounded-full py-2 pl-4 pr-2 sm:gap-4">
          <Link to="/" className="flex shrink-0 items-center" aria-label="Tagalong home">
            <LogoGif className="h-12 w-auto rounded-2xl object-cover shadow-md ring-1 ring-black/10 sm:h-14" />
          </Link>

          <div className="relative mx-auto hidden w-full max-w-[19rem] md:block">
            <label htmlFor="quick-search" className="sr-only">
              Quick search
            </label>
            <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 z-10 h-4 w-4 -translate-y-1/2 text-[#26354a]/70" />
            <input
              id="quick-search"
              type="search"
              value={search}
              onChange={handleSearch}
              placeholder="Quick search..."
              className="quick-search w-full rounded-full py-2 pl-10 pr-11 text-sm font-medium"
            />
            <kbd className="kbd absolute right-2.5 top-1/2 -translate-y-1/2 bg-gold text-cocoa" aria-hidden="true">
              /
            </kbd>
          </div>

          <nav className="ml-auto flex items-center gap-1 sm:gap-2">
            <NavLink to="/" end className={linkStyle}>
              Shop
            </NavLink>
            <NavLink to="/cart" data-cart-target className={linkStyle}>
              <BagIcon />
              Cart
              <span
                key={totals.itemCount}
                className="grid h-5 min-w-5 animate-pop place-items-center rounded-full bg-ember px-1 text-xs font-extrabold text-white"
              >
                {totals.itemCount}
              </span>
            </NavLink>
            <p
              aria-live="polite"
              className="hidden items-center gap-2 whitespace-nowrap rounded-full bg-cocoa-deep px-4 py-2 text-sm font-bold text-gold lg:flex"
            >
              <span className="h-2 w-2 rounded-full bg-copper-light" aria-hidden="true" />
              {totals.itemCount > 0 ? (
                <>
                  10% Saved: <CountUp value={totals.discount} />
                </>
              ) : (
                "10% off in your cart"
              )}
            </p>
          </nav>
        </div>
      </div>
    </header>
  );
}
