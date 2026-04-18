import { Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import WhatsAppButton from "../components/WhatsAppButton";
import { HOSPITALS, type Hospital } from "../data/hospitals";

// ─── Constants ───────────────────────────────────────────────────────────────

const LANGUAGES = [
  "All Languages",
  "English",
  "Hindi",
  "Bengali",
  "Tamil",
  "Telugu",
  "Kannada",
  "Marathi",
  "Gujarati",
  "Malayalam",
  "Punjabi",
  "Odia",
  "Assamese",
  "Urdu",
];

const TYPES = ["All", "Private", "Government", "Trust", "AIIMS"] as const;
type TypeFilter = (typeof TYPES)[number];

// ─── Helpers ─────────────────────────────────────────────────────────────────

function getHospitalDisplayType(h: Hospital): TypeFilter {
  if (h.name.toLowerCase().includes("aiims")) return "AIIMS";
  return h.type;
}

function typeBadgeStyle(displayType: TypeFilter): string {
  const base = "text-xs px-2.5 py-0.5 rounded-full font-semibold";
  if (displayType === "AIIMS")
    return `${base} bg-secondary/15 text-secondary border border-secondary/30`;
  if (displayType === "Private")
    return `${base} bg-primary/10 text-primary border border-primary/20`;
  if (displayType === "Government")
    return `${base} bg-accent/15 text-accent border border-accent/20`;
  return `${base} bg-muted text-muted-foreground border border-border`;
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

function getUrlParam(key: string): string {
  return new URLSearchParams(window.location.search).get(key) ?? "";
}

function syncUrlParams(
  q: string,
  city: string,
  lang: string,
  type: TypeFilter,
) {
  const params = new URLSearchParams();
  if (q) params.set("q", q);
  if (city !== "All Cities") params.set("city", city);
  if (lang !== "All Languages") params.set("lang", lang);
  if (type !== "All") params.set("type", type);
  const qs = params.toString();
  const url = qs ? `?${qs}` : window.location.pathname;
  window.history.replaceState(null, "", url);
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function HospitalsPage() {
  // Init from URL params
  const [searchInput, setSearchInput] = useState<string>(() =>
    getUrlParam("q"),
  );
  const [debouncedSearch, setDebouncedSearch] = useState<string>(() =>
    getUrlParam("q"),
  );
  const [selectedCity, setSelectedCity] = useState<string>(
    () => getUrlParam("city") || "All Cities",
  );
  const [selectedLanguage, setSelectedLanguage] = useState<string>(
    () => getUrlParam("lang") || "All Languages",
  );
  const [selectedType, setSelectedType] = useState<TypeFilter>(
    () => (getUrlParam("type") as TypeFilter) || "All",
  );
  const [filtersOpen, setFiltersOpen] = useState(false);

  // Debounce search
  useEffect(() => {
    const t = setTimeout(() => {
      setDebouncedSearch(searchInput);
      syncUrlParams(searchInput, selectedCity, selectedLanguage, selectedType);
    }, 300);
    return () => clearTimeout(t);
  }, [searchInput, selectedCity, selectedLanguage, selectedType]);

  // Unique sorted cities
  const cities = useMemo(() => {
    const set = new Set(
      HOSPITALS.map((h) => h.city?.trim()).filter(Boolean) as string[],
    );
    return ["All Cities", ...Array.from(set).sort()];
  }, []);

  // Active filter count (excluding "All" defaults)
  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (debouncedSearch) count++;
    if (selectedCity !== "All Cities") count++;
    if (selectedLanguage !== "All Languages") count++;
    if (selectedType !== "All") count++;
    return count;
  }, [debouncedSearch, selectedCity, selectedLanguage, selectedType]);

  // Filtered hospitals
  const filtered = useMemo(() => {
    const q = debouncedSearch.toLowerCase();
    return HOSPITALS.filter((h) => {
      if (
        q &&
        !h.name.toLowerCase().includes(q) &&
        !h.city.toLowerCase().includes(q) &&
        !h.address.toLowerCase().includes(q) &&
        !h.state.toLowerCase().includes(q)
      )
        return false;
      if (
        selectedCity !== "All Cities" &&
        (!h.city || h.city.trim() !== selectedCity.trim())
      )
        return false;
      if (
        selectedLanguage !== "All Languages" &&
        !h.languages.includes(selectedLanguage)
      )
        return false;
      if (selectedType !== "All") {
        if (selectedType === "AIIMS" && !h.name.toLowerCase().includes("aiims"))
          return false;
        if (selectedType !== "AIIMS" && h.type !== selectedType) return false;
      }
      return true;
    });
  }, [debouncedSearch, selectedCity, selectedLanguage, selectedType]);

  function clearFilters() {
    setSearchInput("");
    setDebouncedSearch("");
    setSelectedCity("All Cities");
    setSelectedLanguage("All Languages");
    setSelectedType("All");
    window.history.replaceState(null, "", window.location.pathname);
  }

  function handleCityChange(city: string) {
    setSelectedCity(city);
    syncUrlParams(debouncedSearch, city, selectedLanguage, selectedType);
  }

  function handleLanguageChange(lang: string) {
    setSelectedLanguage(lang);
    syncUrlParams(debouncedSearch, selectedCity, lang, selectedType);
  }

  function handleTypeChange(type: TypeFilter) {
    setSelectedType(type);
    syncUrlParams(debouncedSearch, selectedCity, selectedLanguage, type);
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* ── Page Header ── */}
      <header className="bg-card border-b border-border shadow-subtle">
        <div className="max-w-6xl mx-auto px-4 py-5">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm text-primary hover:text-primary/80 font-medium transition-colors mb-3"
            data-ocid="hospitals.back_link"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M10 12L6 8L10 4"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Back to Home
          </Link>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-foreground font-display leading-tight">
                Find a Hospital in India
              </h1>
              <p className="text-muted-foreground mt-1 text-sm sm:text-base max-w-xl">
                Browse 300+ verified hospitals across India. Filter by city and
                language for the right care.
              </p>
            </div>
            <span
              className="inline-flex items-center gap-1 bg-primary/10 text-primary text-sm font-semibold px-3 py-1.5 rounded-full self-start sm:self-auto shrink-0"
              data-ocid="hospitals.result_count"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
              >
                <circle
                  cx="8"
                  cy="8"
                  r="6"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <path
                  d="M8 5v3l2 2"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
              {filtered.length} hospitals
            </span>
          </div>
        </div>
      </header>

      {/* ── Sticky Filter Bar ── */}
      <div
        className="sticky top-0 z-40 bg-background/95 backdrop-blur-sm border-b border-border shadow-subtle"
        data-ocid="hospitals.filter_bar"
      >
        <div className="max-w-6xl mx-auto px-4 py-3">
          {/* Search + mobile toggle row */}
          <div className="flex gap-2">
            <div className="relative flex-1">
              <svg
                className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
              >
                <circle
                  cx="6.5"
                  cy="6.5"
                  r="4.5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <path
                  d="M10 10l3 3"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
              <input
                type="text"
                placeholder="Search hospital, city, or state..."
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 border border-input rounded-xl text-sm bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 min-h-[44px] transition-shadow"
                data-ocid="hospitals.search_input"
                aria-label="Search hospitals"
              />
            </div>

            {/* Mobile filter toggle */}
            <button
              type="button"
              onClick={() => setFiltersOpen((v) => !v)}
              className={`sm:hidden flex items-center gap-1.5 px-3 py-2 rounded-xl border text-sm font-medium min-h-[44px] transition-colors ${
                filtersOpen || activeFilterCount > 0
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-background text-foreground border-input hover:bg-muted"
              }`}
              aria-expanded={filtersOpen}
              aria-label="Toggle filters"
              data-ocid="hospitals.toggle_filters_button"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M2 4h12M4 8h8M6 12h4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
              Filters
              {activeFilterCount > 0 && (
                <span className="bg-primary-foreground text-primary rounded-full text-xs w-4 h-4 flex items-center justify-center font-bold leading-none">
                  {activeFilterCount}
                </span>
              )}
            </button>

            {/* Desktop selects (always visible ≥ sm) */}
            <div className="hidden sm:flex gap-2">
              <select
                value={selectedCity}
                onChange={(e) => handleCityChange(e.target.value)}
                className="border border-input rounded-xl px-3 py-2 text-sm bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 min-h-[44px] w-40 transition-shadow"
                data-ocid="hospitals.city_select"
                aria-label="Filter by city"
              >
                {cities.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
              <select
                value={selectedLanguage}
                onChange={(e) => handleLanguageChange(e.target.value)}
                className="border border-input rounded-xl px-3 py-2 text-sm bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 min-h-[44px] w-44 transition-shadow"
                data-ocid="hospitals.language_select"
                aria-label="Filter by language"
              >
                {LANGUAGES.map((l) => (
                  <option key={l} value={l}>
                    {l}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Mobile collapsible selects */}
          {filtersOpen && (
            <div className="sm:hidden flex flex-col gap-2 mt-2 pt-2 border-t border-border">
              <select
                value={selectedCity}
                onChange={(e) => handleCityChange(e.target.value)}
                className="border border-input rounded-xl px-3 py-2 text-sm bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 min-h-[44px] w-full"
                data-ocid="hospitals.city_select_mobile"
                aria-label="Filter by city"
              >
                {cities.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
              <select
                value={selectedLanguage}
                onChange={(e) => handleLanguageChange(e.target.value)}
                className="border border-input rounded-xl px-3 py-2 text-sm bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 min-h-[44px] w-full"
                data-ocid="hospitals.language_select_mobile"
                aria-label="Filter by language"
              >
                {LANGUAGES.map((l) => (
                  <option key={l} value={l}>
                    {l}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Type pills (always visible) */}
          <div
            className="flex gap-1.5 mt-2 flex-wrap"
            aria-label="Hospital type filter"
          >
            {TYPES.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => handleTypeChange(t)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all min-h-[34px] ${
                  selectedType === t
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "bg-muted text-muted-foreground hover:bg-muted/70 hover:text-foreground"
                }`}
                data-ocid={`hospitals.type_filter.${t.toLowerCase()}`}
                aria-pressed={selectedType === t}
              >
                {t}
              </button>
            ))}
            {activeFilterCount > 0 && (
              <button
                type="button"
                onClick={clearFilters}
                className="px-3.5 py-1.5 rounded-full text-xs font-semibold text-destructive border border-destructive/30 hover:bg-destructive/10 transition-all min-h-[34px]"
                data-ocid="hospitals.clear_filters_button"
              >
                ✕ Clear all
              </button>
            )}
          </div>
        </div>
      </div>

      {/* ── Hospital Grid ── */}
      <main className="flex-1 px-4 py-6">
        <div className="max-w-6xl mx-auto">
          {filtered.length === 0 ? (
            <div
              className="flex flex-col items-center justify-center py-24 text-center"
              data-ocid="hospitals.empty_state"
            >
              <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center text-4xl mb-5">
                🏥
              </div>
              <h2 className="text-xl font-bold text-foreground mb-2 font-display">
                No hospitals found
              </h2>
              <p className="text-muted-foreground text-sm mb-6 max-w-sm">
                No hospitals match your current filters. Try a different city,
                language, or search term.
              </p>
              <button
                type="button"
                onClick={clearFilters}
                className="bg-primary text-primary-foreground px-6 py-2.5 rounded-xl text-sm font-semibold hover:opacity-90 transition-smooth min-h-[44px]"
                data-ocid="hospitals.clear_filters_button"
              >
                Clear All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filtered.map((h, idx) => (
                <HospitalCard
                  key={`${h.name}-${h.city}`}
                  hospital={h}
                  index={idx}
                />
              ))}
            </div>
          )}
        </div>
      </main>

      {/* ── Footer ── */}
      <footer className="bg-card border-t border-border py-6 px-4 text-center">
        <p className="text-xs text-muted-foreground">
          We connect tourists with verified healthcare providers. Not a medical
          service.
        </p>
        <p className="text-xs text-muted-foreground mt-1">
          © {new Date().getFullYear()}. Built with love using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-foreground transition-colors"
          >
            caffeine.ai
          </a>
        </p>
      </footer>

      <WhatsAppButton />
    </div>
  );
}

// ─── Hospital Card ─────────────────────────────────────────────────────────

function HospitalCard({
  hospital: h,
  index,
}: {
  hospital: Hospital;
  index: number;
}) {
  const displayType = getHospitalDisplayType(h);
  const visibleLangs = h.languages.slice(0, 3);
  const extraLangCount = h.languages.length - 3;
  const visibleSpecs = h.specializations.slice(0, 3);
  const extraSpecCount = h.specializations.length - 3;
  const waMessage = encodeURIComponent(
    `Hi! I'm a tourist in India and need help finding care at ${h.name} in ${h.city}. Can you assist?`,
  );
  const mapsUrl = `https://maps.google.com/?q=${encodeURIComponent(`${h.name} ${h.city}`)}`;

  return (
    <article
      className="bg-card rounded-2xl border-l-4 border-l-primary border border-border/50 shadow-subtle flex flex-col overflow-hidden transition-smooth hover:shadow-elevated group"
      data-ocid={`hospitals.item.${index + 1}`}
    >
      {/* Card body */}
      <div className="p-4 flex flex-col gap-3 flex-1">
        {/* Name & location */}
        <div>
          <h3 className="text-base font-bold text-foreground font-display leading-snug group-hover:text-primary transition-colors">
            {h.name}
          </h3>
          <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
            <span aria-hidden="true">📍</span>
            <span className="font-medium">{h.city}</span>
            <span className="text-border">·</span>
            <span>{h.state}</span>
          </p>
          <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">
            {h.address}
          </p>
        </div>

        {/* Badge row */}
        <div className="flex flex-wrap gap-1.5 items-center">
          <span className={typeBadgeStyle(displayType)}>{displayType}</span>
          {h.nabh && (
            <span className="text-xs px-2 py-0.5 rounded-full font-semibold bg-primary/10 text-primary border border-primary/20">
              NABH ✓
            </span>
          )}
          {h.emergencyAvailable && (
            <span className="text-xs px-2 py-0.5 rounded-full font-semibold bg-destructive/10 text-destructive border border-destructive/20">
              24/7 ER
            </span>
          )}
          <span className="text-xs text-muted-foreground ml-auto shrink-0">
            {h.beds} beds
          </span>
        </div>

        {/* Specializations */}
        <div className="flex flex-wrap gap-1">
          {visibleSpecs.map((s) => (
            <span
              key={s}
              className="bg-muted text-xs px-2 py-0.5 rounded-md text-foreground font-medium"
            >
              {s}
            </span>
          ))}
          {extraSpecCount > 0 && (
            <span className="text-xs px-2 py-0.5 rounded-md text-muted-foreground bg-muted">
              +{extraSpecCount}
            </span>
          )}
        </div>

        {/* Languages */}
        <div className="flex flex-wrap gap-1 items-center">
          <span className="text-xs text-muted-foreground font-medium shrink-0">
            Languages:
          </span>
          {visibleLangs.map((l) => (
            <span
              key={l}
              className="text-xs px-1.5 py-0.5 rounded bg-secondary/10 text-secondary font-medium"
            >
              {l}
            </span>
          ))}
          {extraLangCount > 0 && (
            <span className="text-xs text-muted-foreground">
              +{extraLangCount}
            </span>
          )}
        </div>
      </div>

      {/* Action row */}
      <div className="grid grid-cols-3 border-t border-border divide-x divide-border">
        <a
          href={`tel:${h.phone.replace(/[\s-]/g, "")}`}
          className="min-h-[48px] text-xs bg-primary/5 hover:bg-primary/15 flex flex-col items-center justify-center font-semibold text-primary transition-colors gap-0.5 py-2"
          data-ocid={`hospitals.call_button.${index + 1}`}
          aria-label={`Call ${h.name}`}
        >
          <span className="text-base leading-none" aria-hidden="true">
            📞
          </span>
          <span>Call</span>
        </a>
        <a
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[48px] text-xs bg-secondary/5 hover:bg-secondary/15 flex flex-col items-center justify-center font-semibold text-secondary transition-colors gap-0.5 py-2"
          data-ocid={`hospitals.directions_button.${index + 1}`}
          aria-label={`Get directions to ${h.name}`}
        >
          <span className="text-base leading-none" aria-hidden="true">
            🗺️
          </span>
          <span>Directions</span>
        </a>
        <a
          href={`https://wa.me/919999999999?text=${waMessage}`}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[48px] text-xs bg-[#25D366]/10 hover:bg-[#25D366]/20 flex flex-col items-center justify-center font-semibold text-[#128c3e] transition-colors gap-0.5 py-2"
          data-ocid={`hospitals.whatsapp_button.${index + 1}`}
          aria-label={`WhatsApp help for ${h.name}`}
        >
          <span className="text-base leading-none" aria-hidden="true">
            💬
          </span>
          <span>WhatsApp</span>
        </a>
      </div>
    </article>
  );
}
