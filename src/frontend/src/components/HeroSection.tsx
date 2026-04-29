const TRUST_BADGES = [
  { icon: "🏥", label: "NABH Accredited" },
  { icon: "🌐", label: "English Doctors" },
  { icon: "⚡", label: "< 5 min Response" },
  { icon: "✅", label: "Verified Providers" },
];

export default function HeroSection() {
  const scrollToHelp = () => {
    document
      .getElementById("help-form")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="bg-background py-12 md:py-20"
      data-ocid="hero.section"
    >
      <div className="max-w-5xl mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center gap-10">
          {/* Text */}
          <div className="flex-1 text-center md:text-left">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-3 py-1.5 rounded-full text-sm font-medium mb-5 border border-primary/20">
              <span className="w-2 h-2 bg-primary rounded-full animate-pulse-gentle inline-block" />
              Available 24/7 · No Login Required
            </div>

            <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground leading-tight mb-4">
              Need a Doctor in India?{" "}
              <span className="text-primary">Get Help in Minutes</span>
            </h1>

            <p className="text-muted-foreground text-lg md:text-xl leading-relaxed mb-8 max-w-lg mx-auto md:mx-0">
              Fast, trusted medical help for international tourists.
              English-speaking doctors, verified hospitals, and clear pricing —
              anywhere in India.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start mb-8">
              <button
                type="button"
                onClick={scrollToHelp}
                className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-base px-8 py-4 rounded-xl shadow-elevated transition-smooth active:scale-95 min-h-[56px] w-full sm:w-auto"
                data-ocid="hero.get_help_button"
              >
                Get Help Now
              </button>
              <button
                type="button"
                onClick={scrollToHelp}
                className="inline-flex items-center justify-center gap-2 border-2 border-primary text-primary font-bold text-base px-8 py-4 rounded-xl transition-smooth hover:bg-primary/5 active:scale-95 min-h-[56px] w-full sm:w-auto"
                data-ocid="hero.find_doctor_button"
              >
                Find a Doctor Now
              </button>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap justify-center md:justify-start gap-2">
              {TRUST_BADGES.map((badge) => (
                <span
                  key={badge.label}
                  className="inline-flex items-center gap-1.5 bg-primary/8 text-primary text-sm font-medium px-3 py-1.5 rounded-full border border-primary/20"
                >
                  <span aria-hidden="true">{badge.icon}</span>
                  {badge.label}
                </span>
              ))}
            </div>
          </div>

          {/* Hero image */}
          <div className="flex-shrink-0 w-full md:w-80 lg:w-96">
            <div className="relative rounded-2xl overflow-hidden shadow-elevated bg-primary/5 border border-primary/10">
              <img
                src="/assets/generated/hero-doctor.dim_800x600.png"
                alt="Friendly English-speaking doctor consulting a tourist in India"
                className="w-full h-64 md:h-80 object-cover"
              />
              <div className="absolute bottom-4 left-4 right-4">
                <div className="bg-card/95 backdrop-blur-sm rounded-xl p-3 shadow-elevated border border-border flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                    <svg
                      className="w-5 h-5 text-primary-foreground"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-foreground">
                      Verified & Trusted
                    </p>
                    <p className="text-xs text-muted-foreground">
                      500+ verified doctors across India
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
