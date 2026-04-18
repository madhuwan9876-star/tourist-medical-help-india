const trustItems = [
  {
    emoji: "🏥",
    title: "NABH Accredited Hospitals",
    desc: "We connect you only with hospitals following NABH-accredited quality and safety standards.",
  },
  {
    emoji: "🌐",
    title: "English-Speaking Doctors",
    desc: "All partner providers have English-speaking staff so you're always understood.",
  },
  {
    emoji: "💰",
    title: "Transparent Pricing",
    desc: "We guide you on expected costs upfront — no hidden fees, no surprises.",
  },
  {
    emoji: "✅",
    title: "Verified Providers Only",
    desc: "Every hospital and clinic is independently verified before being listed.",
  },
];

const stats = [
  { value: "500+", label: "Verified doctors" },
  { value: "40+", label: "Cities covered" },
  { value: "< 5 min", label: "Avg. response" },
  { value: "24/7", label: "Always available" },
];

export default function TrustSection() {
  return (
    <section
      id="trust"
      className="bg-muted/30 border-t border-border py-14 md:py-20"
      data-ocid="trust.section"
    >
      <div className="max-w-5xl mx-auto px-4">
        <div className="text-center mb-12">
          <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-2">
            Trust & Safety
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
            Safe and Verified Medical Help
          </h2>
          <p className="text-muted-foreground text-lg max-w-md mx-auto">
            We take the stress out of finding healthcare in a new country.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5 mb-10">
          {trustItems.map((item, idx) => (
            <div
              key={item.title}
              className="bg-card rounded-2xl p-5 shadow-subtle border border-border border-l-4 border-l-primary"
              data-ocid={`trust.item.${idx + 1}`}
            >
              <div className="text-3xl mb-3" role="img" aria-hidden="true">
                {item.emoji}
              </div>
              <h3 className="font-display font-bold text-foreground text-base mb-1.5 leading-snug">
                {item.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="bg-primary/5 border border-primary/20 rounded-2xl p-6 md:p-8">
          <p className="text-center text-sm font-semibold text-primary uppercase tracking-widest mb-6">
            Our reach in numbers
          </p>
          <div className="flex flex-wrap justify-center gap-8 text-foreground">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <div className="font-display text-3xl md:text-4xl font-bold text-primary">
                  {s.value}
                </div>
                <div className="text-sm text-muted-foreground mt-1">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
