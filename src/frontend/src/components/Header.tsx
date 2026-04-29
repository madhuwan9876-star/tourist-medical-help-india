import { Link } from "@tanstack/react-router";
import { useState } from "react";

const CROSS_ICON = (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    className="w-4 h-4"
    stroke="currentColor"
    strokeWidth={2.5}
    aria-hidden="true"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 2L12 22M2 12L22 12"
    />
  </svg>
);

const scrollTo = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
};

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-card border-b border-border shadow-subtle">
      <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between gap-3">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2 flex-shrink-0 group"
          data-ocid="nav.logo_link"
        >
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center transition-smooth group-hover:opacity-90">
            {CROSS_ICON}
          </div>
          <div className="leading-tight">
            <span className="font-display font-bold text-foreground text-sm block">
              Tourist Medical Help
            </span>
            <span className="text-muted-foreground text-xs block">
              India · 24/7
            </span>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav
          className="hidden md:flex items-center gap-1"
          aria-label="Primary navigation"
        >
          <button
            type="button"
            onClick={() => scrollTo("how-it-works")}
            className="text-sm text-muted-foreground hover:text-foreground transition-smooth px-3 py-2 rounded-md hover:bg-muted/50 min-h-[44px]"
            data-ocid="nav.how_it_works_link"
          >
            How it works
          </button>
          <button
            type="button"
            onClick={() => scrollTo("get-help")}
            className="text-sm text-muted-foreground hover:text-foreground transition-smooth px-3 py-2 rounded-md hover:bg-muted/50 min-h-[44px]"
            data-ocid="nav.find_doctor_link"
          >
            Find a Doctor
          </button>
          <button
            type="button"
            onClick={() => scrollTo("emergency")}
            className="text-sm text-destructive hover:text-destructive/80 transition-smooth px-3 py-2 rounded-md hover:bg-destructive/5 min-h-[44px] font-medium"
            data-ocid="nav.emergency_link"
          >
            Emergency
          </button>
          <Link
            to="/hospitals"
            className="text-sm text-muted-foreground hover:text-foreground transition-smooth px-3 py-2 rounded-md hover:bg-muted/50 min-h-[44px] flex items-center"
            data-ocid="nav.find_hospitals_link"
          >
            Find Hospitals
          </Link>
          <button
            type="button"
            onClick={() => scrollTo("help-form")}
            className="ml-2 inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground text-sm font-semibold px-4 py-2 rounded-lg transition-smooth min-h-[44px]"
            data-ocid="nav.get_help_button"
          >
            Get Help
          </button>
        </nav>

        {/* Mobile actions */}
        <div className="flex md:hidden items-center gap-2">
          <button
            type="button"
            onClick={() => scrollTo("help-form")}
            className="inline-flex items-center gap-1.5 bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-semibold px-3 py-2 rounded-lg transition-smooth min-h-[44px]"
            data-ocid="nav.mobile_get_help_button"
          >
            Get Help
          </button>
          <button
            type="button"
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
            className="w-10 h-10 flex items-center justify-center rounded-md hover:bg-muted/50 transition-smooth"
            onClick={() => setMenuOpen((v) => !v)}
            data-ocid="nav.mobile_menu_toggle"
          >
            <svg
              className="w-5 h-5 text-foreground"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              {menuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div
          className="md:hidden border-t border-border bg-card px-4 py-3 space-y-1"
          data-ocid="nav.mobile_menu"
        >
          <button
            type="button"
            onClick={() => {
              scrollTo("how-it-works");
              setMenuOpen(false);
            }}
            className="w-full text-left text-sm text-foreground px-3 py-3 rounded-md hover:bg-muted/50 transition-smooth min-h-[44px]"
            data-ocid="nav.mobile_how_it_works_link"
          >
            How it works
          </button>
          <button
            type="button"
            onClick={() => {
              scrollTo("get-help");
              setMenuOpen(false);
            }}
            className="w-full text-left text-sm text-foreground px-3 py-3 rounded-md hover:bg-muted/50 transition-smooth min-h-[44px]"
            data-ocid="nav.mobile_find_doctor_link"
          >
            Find a Doctor
          </button>
          <button
            type="button"
            onClick={() => {
              scrollTo("emergency");
              setMenuOpen(false);
            }}
            className="w-full text-left text-sm text-destructive font-medium px-3 py-3 rounded-md hover:bg-destructive/5 transition-smooth min-h-[44px]"
            data-ocid="nav.mobile_emergency_link"
          >
            🆘 Emergency
          </button>
          <Link
            to="/hospitals"
            onClick={() => setMenuOpen(false)}
            className="w-full text-left text-sm text-foreground px-3 py-3 rounded-md hover:bg-muted/50 transition-smooth min-h-[44px] flex items-center"
            data-ocid="nav.mobile_find_hospitals_link"
          >
            🏥 Find Hospitals
          </Link>
          <button
            type="button"
            onClick={() => {
              scrollTo("help-form");
              setMenuOpen(false);
            }}
            className="w-full inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground text-sm font-semibold px-3 py-3 rounded-md transition-smooth min-h-[44px] mt-1"
            data-ocid="nav.mobile_get_help_cta_button"
          >
            Get Help Now
          </button>
        </div>
      )}
    </header>
  );
}
