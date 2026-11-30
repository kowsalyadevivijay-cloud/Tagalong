import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { getProducts } from "../services/api";
import ProductCard from "../components/ProductCard";
import HeroTag from "../components/HeroTag";
import HeroBackdrop from "../components/HeroBackdrop";
import { SearchIcon } from "../components/icons";
import titleCase from "../utils/titleCase";

const suggestions = ["backpacks", "rings", "monitors", "jackets", "hard drives"];

const stringLengths = [26, 14, 34, 20, 30];

const gridStyle = "grid grid-cols-2 gap-x-3.5 gap-y-6 sm:gap-x-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [suggestionIndex, setSuggestionIndex] = useState(0);

  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get("q") || "";
  const category = searchParams.get("category") || "all";
  const sort = searchParams.get("sort") || "featured";

  useEffect(() => {
    getProducts()
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch(() => {
        setError("We couldn't load the products. Check your connection and try again.");
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setSuggestionIndex((index) => (index + 1) % suggestions.length);
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  function updateParam(key, value, defaultValue) {
    const params = new URLSearchParams(searchParams);
    if (value === "" || value === defaultValue) {
      params.delete(key);
    } else {
      params.set(key, value);
    }
    setSearchParams(params, { replace: true });
  }

  function clearFilters() {
    setSearchParams({}, { replace: true });
  }

  const categoryCounts = {};
  products.forEach((product) => {
    categoryCounts[product.category] = (categoryCounts[product.category] || 0) + 1;
  });

  let visibleProducts = products.filter((product) => {
    const matchesCategory = category === "all" || product.category === category;
    const matchesSearch = product.title.toLowerCase().includes(search.trim().toLowerCase());
    return matchesCategory && matchesSearch;
  });

  if (sort === "price-asc") {
    visibleProducts = [...visibleProducts].sort((a, b) => a.price - b.price);
  } else if (sort === "price-desc") {
    visibleProducts = [...visibleProducts].sort((a, b) => b.price - a.price);
  } else if (sort === "rating") {
    visibleProducts = [...visibleProducts].sort((a, b) => b.rating.rate - a.rating.rate);
  }

  const filtersActive = search !== "" || category !== "all" || sort !== "featured";

  function categoryButtonStyle(isActive) {
    return `shrink-0 rounded-full px-4 py-2 text-sm font-bold transition ${
      isActive ? "btn-bronze" : "border border-cocoa/10 bg-white/60 text-lagoon hover:bg-white"
    }`;
  }

  let content;

  if (error) {
    content = (
      <div className="rounded-3xl bg-paper px-6 py-14 text-center">
        <h2 className="text-2xl font-extrabold">Products didn&rsquo;t load</h2>
        <p className="mx-auto mt-2 max-w-sm text-muted">{error}</p>
        <button
          onClick={() => window.location.reload()}
          className="btn-bronze mt-5 rounded-full px-6 py-2.5 text-sm font-bold"
        >
          Try again
        </button>
      </div>
    );
  } else if (loading) {
    content = (
      <div className={gridStyle}>
        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((n) => (
          <div key={n} className="tag animate-pulse">
            <span className="tag-hole" aria-hidden="true" />
            <div className="tag-body space-y-3 px-3 pb-3 pt-8">
              <div className="h-32 rounded-xl bg-paper-deep" />
              <div className="h-4 w-1/2 rounded-full bg-paper-deep" />
              <div className="h-4 rounded bg-paper-deep" />
              <div className="h-4 w-2/3 rounded bg-paper-deep" />
              <div className="h-8 rounded-full bg-paper-deep" />
            </div>
          </div>
        ))}
      </div>
    );
  } else if (visibleProducts.length === 0) {
    content = (
      <div className="rounded-3xl bg-paper px-6 py-14 text-center">
        <h2 className="text-2xl font-extrabold">Nothing matches that search</h2>
        <p className="mx-auto mt-2 max-w-sm text-muted">Try a different word, or pick another category.</p>
        <button onClick={clearFilters} className="btn-bronze mt-5 rounded-full px-6 py-2.5 text-sm font-bold">
          Clear search and filters
        </button>
      </div>
    );
  } else {
    content = (
      <ul className={gridStyle}>
        {visibleProducts.map((product, index) => (
          <li key={product.id} className="animate-rise" style={{ animationDelay: `${Math.min(index, 8) * 40}ms` }}>
            <ProductCard product={product} />
          </li>
        ))}
      </ul>
    );
  }

  return (
    <>
      <section className="relative text-white">
        <HeroBackdrop />

        <div className="relative mx-auto grid max-w-[1240px] items-start gap-10 px-5 pb-10 pt-[4.5rem] lg:grid-cols-[minmax(0,1fr)_auto]">
          <div className="pt-10 sm:pt-12">
            <h1 className="silver-text text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
              Pick it. Tag it. Bag it.
            </h1>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-white/85">
              Add anything to your cart in one tap. Your cart takes 10% off the total automatically.
            </p>

            <div className="relative mt-7 max-w-md">
              <label htmlFor="hero-search" className="sr-only">
                Search products
              </label>
              <SearchIcon className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" />
              <input
                id="hero-search"
                type="search"
                value={search}
                onChange={(e) => updateParam("q", e.target.value, "")}
                placeholder={`Search ${suggestions[suggestionIndex]}...`}
                className="w-full rounded-full bg-white py-3.5 pl-12 pr-14 text-ink shadow-[0_10px_30px_-12px_rgb(0_0_0_/_0.6)] placeholder:text-muted focus:outline-copper-light"
              />
              <kbd className="kbd absolute right-4 top-1/2 -translate-y-1/2 border border-cocoa/15 bg-sand text-muted" aria-hidden="true">
                /
              </kbd>
            </div>
          </div>

          <div className="hidden items-start gap-3.5 lg:flex">
            {products.slice(0, 5).map((product, index) => (
              <HeroTag
                key={product.id}
                product={product}
                stringLength={stringLengths[index]}
                className={index >= 3 ? "hidden xl:block" : ""}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1240px] px-5 pt-8">
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
          <div className="-mx-5 flex gap-2 overflow-x-auto px-5 py-1 sm:mx-0 sm:px-0">
            <button onClick={() => updateParam("category", "all", "all")} className={categoryButtonStyle(category === "all")}>
              All ({products.length})
            </button>
            {Object.keys(categoryCounts).map((name) => (
              <button
                key={name}
                onClick={() => updateParam("category", name, "all")}
                className={categoryButtonStyle(category === name)}
              >
                {titleCase(name)} ({categoryCounts[name]})
              </button>
            ))}
          </div>

          <label className="flex shrink-0 items-center gap-2 self-end text-sm font-semibold text-cocoa sm:self-auto">
            Sort by
            <select
              value={sort}
              onChange={(e) => updateParam("sort", e.target.value, "featured")}
              aria-label="Sort by"
              className="rounded-full border border-cocoa/15 bg-white/70 px-4 py-2 text-sm font-semibold text-ink"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: low to high</option>
              <option value="price-desc">Price: high to low</option>
              <option value="rating">Top rated</option>
            </select>
          </label>
        </div>

        <p className="mb-6 text-sm text-muted">
          {loading ? "Loading products..." : `${visibleProducts.length} of ${products.length} products`}
          {filtersActive && (
            <button onClick={clearFilters} className="ml-3 font-bold text-cocoa underline underline-offset-4">
              Clear filters
            </button>
          )}
        </p>

        {content}
      </section>
    </>
  );
}
