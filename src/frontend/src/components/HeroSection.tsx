const WHATSAPP_URL =
  "https://wa.me/919999999999?text=Hi%2C%20I%20need%20medical%20help%20in%20India";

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
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 font-bold text-base px-8 py-4 rounded-xl shadow-elevated transition-smooth hover:opacity-90 active:scale-95 min-h-[56px] w-full sm:w-auto text-white"
                style={{ backgroundColor: "#25D366" }}
                data-ocid="hero.whatsapp_cta_button"
              >
                <svg
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Get Help on WhatsApp
              </a>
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
