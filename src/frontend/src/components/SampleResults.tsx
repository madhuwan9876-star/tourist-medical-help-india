const providers = [
  {
    name: "Apollo Hospitals, Connaught Place",
    location: "Connaught Place, New Delhi",
    languages: "English, Hindi",
    cost: "₹500 – ₹2,000 per consultation",
    tel: "tel:+911147444444",
    maps: "https://maps.google.com/?q=Apollo+Hospitals+Connaught+Place+Delhi",
  },
  {
    name: "Max Super Speciality Hospital, Saket",
    location: "Press Enclave Marg, Saket, New Delhi",
    languages: "English, Hindi, Punjabi",
    cost: "₹600 – ₹2,500 per consultation",
    tel: "tel:+911126515050",
    maps: "https://maps.google.com/?q=Max+Super+Speciality+Hospital+Saket+Delhi",
  },
  {
    name: "Fortis Memorial Research Institute, Gurugram",
    location: "Sector 44, Gurugram, Haryana",
    languages: "English, Hindi",
    cost: "₹700 – ₹3,000 per consultation",
    tel: "tel:+911244962200",
    maps: "https://maps.google.com/?q=Fortis+Memorial+Research+Institute+Gurugram",
  },
];

export default function SampleResults() {
  return (
    <section
      id="sample-results"
      className="bg-background border-t border-border py-14 md:py-20"
      data-ocid="sample_results.section"
    >
      <div className="max-w-5xl mx-auto px-4">
        <div className="text-center mb-10">
          <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-2">
            Sample Providers
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
            Verified Hospitals Near You
          </h2>
          <p className="text-muted-foreground text-lg max-w-md mx-auto">
            Here's an example of what we find for you{" "}
            <span className="font-medium text-foreground">(demo)</span>
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
          {providers.map((p, idx) => (
            <div
              key={p.name}
              className="bg-card rounded-2xl p-5 shadow-subtle border border-border border-l-4 border-l-primary flex flex-col gap-3"
              data-ocid={`sample_results.item.${idx + 1}`}
            >
              <div>
                <h3 className="font-display font-bold text-foreground text-base leading-snug mb-1">
                  {p.name}
                </h3>
                <p className="text-muted-foreground text-sm flex items-start gap-1.5">
                  <svg
                    className="w-3.5 h-3.5 text-primary flex-shrink-0 mt-0.5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                  {p.location}
                </p>
              </div>
              <div className="space-y-1 text-sm">
                <p className="text-foreground">
                  <span className="text-muted-foreground">Languages:</span>{" "}
                  <span className="font-medium">{p.languages}</span>
                </p>
                <p className="text-foreground">
                  <span className="text-muted-foreground">Est. Cost:</span>{" "}
                  <span className="font-medium">{p.cost}</span>
                </p>
              </div>
              <div className="flex gap-2 mt-auto pt-2">
                <a
                  href={p.tel}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 border border-primary text-primary font-semibold text-sm py-2.5 rounded-lg hover:bg-primary/5 transition-smooth min-h-[44px]"
                  data-ocid={`sample_results.call_button.${idx + 1}`}
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                  Call
                </a>
                <a
                  href={p.maps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 border border-secondary text-secondary font-semibold text-sm py-2.5 rounded-lg hover:bg-secondary/5 transition-smooth min-h-[44px]"
                  data-ocid={`sample_results.directions_button.${idx + 1}`}
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"
                    />
                  </svg>
                  Directions
                </a>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-sm text-muted-foreground bg-muted/50 border border-border rounded-xl px-4 py-3 max-w-2xl mx-auto">
          ℹ️ These are demo examples. Contact us to find verified providers near
          your actual location.
        </p>

        <div className="text-center mt-8">
          <a
            href="/hospitals"
            className="btn-primary inline-flex items-center gap-2 text-base"
            data-ocid="sample_results.browse_all_hospitals_link"
          >
            Browse All 300+ Hospitals →
          </a>
        </div>
      </div>
    </section>
  );
}
