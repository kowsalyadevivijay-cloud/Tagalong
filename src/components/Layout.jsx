import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import Header from "./Header";
import Footer from "./Footer";

function focusSearch() {
  const heroSearch = document.getElementById("hero-search");
  if (heroSearch) {
    const box = heroSearch.getBoundingClientRect();
    const isVisible = box.width > 0 && box.top >= 0 && box.bottom <= window.innerHeight;
    if (isVisible) {
      heroSearch.focus();
      return;
    }
  }
  document.getElementById("quick-search")?.focus();
}

export default function Layout() {
  const { pathname } = useLocation();
  const isHome = pathname === "/";

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    function handleKey(e) {
      if (e.key !== "/" || e.metaKey || e.ctrlKey || e.altKey) return;
      const active = document.activeElement;
      const isTyping = active && (["INPUT", "TEXTAREA", "SELECT"].includes(active.tagName) || active.isContentEditable);
      if (isTyping) return;
      e.preventDefault();
      focusSearch();
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  return (
    <div className="relative flex min-h-screen flex-col">
      <Toaster
        position="bottom-center"
        toastOptions={{
          duration: 1800,
          style: { background: "#34200f", color: "#f8f0df", fontWeight: 600, borderRadius: "999px" },
          iconTheme: { primary: "#e0a77c", secondary: "#34200f" },
        }}
      />

      {!isHome && <div aria-hidden="true" className="hero-gradient absolute inset-x-0 top-0 h-[6.5rem]" />}

      <Header />
      <main className={`relative flex-1 ${isHome ? "" : "pt-[7.5rem]"}`}>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
