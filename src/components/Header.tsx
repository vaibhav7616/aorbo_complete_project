// src/components/Header.tsx
import React, { useEffect, useRef, useState } from "react";
import type { Page } from "../App";

interface HeaderProps {
  // match App: accept optional payload
  onNavigate: (page: Page, payload?: any) => void;
  currentPage: Page;
}

const Header: React.FC<HeaderProps> = ({ onNavigate, currentPage }) => {
  const headerRef = useRef<HTMLElement | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [headerHeight, setHeaderHeight] = useState<number | null>(null);

  // measure header height (to insert spacer to avoid layout jump)
  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;
    const measure = () => setHeaderHeight(el.getBoundingClientRect().height);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // track scroll to toggle backdrop/shadow
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY || window.pageYOffset;
      setScrolled(y > 6);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // helper to navigate with optional payload
  const nav = (page: Page, payload?: any) => {
    onNavigate(page, payload);
    // small UX: close other overlays if any - you can add logic here
  };

  return (
    <>
      {/* Header wrapper is fixed. We set pointer-events-none here so transparent parts
          don't intercept clicks; the inner container has pointer-events-auto to keep buttons interactive */}
      <header
        ref={headerRef}
        className={`fixed inset-x-0 top-0 z-50 pointer-events-none transition-all duration-200 ${
          scrolled ? "backdrop-blur-sm bg-white/90 shadow-md" : "bg-transparent"
        }`}
        aria-label="Main navigation"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* inner container must accept pointer events */}
          <div className="pointer-events-auto flex items-center justify-between h-16">
            {/* branding */}
            <div className="flex items-center">
              <button
  onClick={() => nav("home")}
  className="focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-primary rounded"
  aria-label="AORBO TREKS Home"
>
  <img
    src="assets/_/assets/updated_logo.png"
    alt="AORBO TREKS Logo"
    className="h-12 w-auto object-contain"
  />
</button>

            </div>

            {/* Desktop nav */}
            <nav className="hidden md:flex items-center gap-6">
              <button
                onClick={() => nav("home")}
                className={`text-sm font-medium focus:outline-none ${
                  currentPage === "home" ? "text-brand-primary" : "text-gray-700"
                }`}
              >
                Home
              </button>

              <button
                onClick={() => nav("explore")}
                className={`text-sm font-medium focus:outline-none ${
                  currentPage === "explore" ? "text-brand-primary" : "text-gray-700"
                }`}
              >
                Explore
              </button>

              <button
                onClick={() => nav("styles")}
                className={`text-sm font-medium focus:outline-none ${
                  currentPage === "styles" ? "text-brand-primary" : "text-gray-700"
                }`}
              >
                Styles
              </button>


              
            </nav>

            {/* right side (CTA / mobile) */}
            <div className="flex items-center gap-3">


              {/* mobile menu icon (simple) */}
              <div className="md:hidden">
                <button
                  onClick={() => nav("explore")}
                  aria-label="Open menu"
                  className="p-2 rounded-md bg-white/90 text-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary"
                >
                  ☰
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* spacer equals header height to avoid page jump */}
      {headerHeight ? (
        <div style={{ height: headerHeight }} aria-hidden="true" />
      ) : (
        <div className="h-16" aria-hidden="true" />
      )}
    </>
  );
};

export default Header;
