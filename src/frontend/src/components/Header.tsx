import { Link } from "@tanstack/react-router";
import { useState } from "react";

const WHATSAPP_URL =
  "https://wa.me/919999999999?text=Hi%2C%20I%20need%20medical%20help%20in%20India%21";

const WA_ICON = (
  <svg
    className="w-4 h-4"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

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
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-2 inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#128C7E] text-white text-sm font-semibold px-4 py-2 rounded-lg transition-smooth min-h-[44px]"
            data-ocid="nav.whatsapp_cta_button"
          >
            {WA_ICON}
            Get Help on WhatsApp
          </a>
        </nav>

        {/* Mobile actions */}
        <div className="flex md:hidden items-center gap-2">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 bg-[#25D366] hover:bg-[#128C7E] text-white text-xs font-semibold px-3 py-2 rounded-lg transition-smooth min-h-[44px]"
            data-ocid="nav.mobile_whatsapp_button"
          >
            {WA_ICON}
            WhatsApp
          </a>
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
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#128C7E] text-white text-sm font-semibold px-3 py-3 rounded-md transition-smooth min-h-[44px] mt-1"
            data-ocid="nav.mobile_whatsapp_cta_button"
          >
            {WA_ICON}
            Get Help on WhatsApp
          </a>
        </div>
      )}
    </header>
  );
}
