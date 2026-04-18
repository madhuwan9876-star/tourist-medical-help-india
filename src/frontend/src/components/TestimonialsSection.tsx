const testimonials = [
  {
    quote:
      "I was so scared when my son had a fever in Jaipur. This service connected me to an English-speaking doctor in minutes! Absolutely lifesaving for a tourist.",
    name: "Sarah M.",
    origin: "UK Tourist",
    flag: "🇬🇧",
  },
  {
    quote:
      "Found a specialist for my back pain in Mumbai same day. Professional service, clear pricing, and no surprises. I felt completely taken care of.",
    name: "David K.",
    origin: "US Visitor",
    flag: "🇺🇸",
  },
  {
    quote:
      "The WhatsApp help was instant. The doctor spoke perfect English and was very reassuring. I knew exactly what to do and where to go.",
    name: "Priya S.",
    origin: "Bangalore Tourist",
    flag: "🇮🇳",
  },
];

const Star = () => (
  <svg
    className="w-4 h-4 text-accent"
    fill="currentColor"
    viewBox="0 0 20 20"
    aria-hidden="true"
  >
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
  </svg>
);

export default function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="bg-background border-t border-border py-14 md:py-20"
      data-ocid="testimonials.section"
    >
      <div className="max-w-5xl mx-auto px-4">
        <div className="text-center mb-12">
          <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-2">
            Social Proof
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
            Tourists We've Helped
          </h2>
          <p className="text-muted-foreground text-lg max-w-md mx-auto">
            Real stories from travelers we've helped across India.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, idx) => (
            <div
              key={t.name}
              className="bg-card rounded-2xl p-6 shadow-subtle border border-border flex flex-col"
              data-ocid={`testimonials.item.${idx + 1}`}
            >
              <div className="flex gap-0.5 mb-4" aria-label="5 stars">
                {[1, 2, 3, 4, 5].map((n) => (
                  <Star key={n} />
                ))}
              </div>
              <blockquote className="text-foreground text-sm leading-relaxed flex-1 mb-5 italic">
                "{t.quote}"
              </blockquote>
              <div className="border-t border-border pt-4 flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-lg border border-primary/20 flex-shrink-0">
                  {t.flag}
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    {t.name}
                  </p>
                  <p className="text-xs text-muted-foreground">{t.origin}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
