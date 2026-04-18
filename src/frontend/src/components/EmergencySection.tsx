export default function EmergencySection() {
  return (
    <section
      id="emergency"
      className="bg-destructive py-14 md:py-20"
      data-ocid="emergency.section"
    >
      <div className="max-w-3xl mx-auto px-4 text-center">
        <span
          className="text-5xl mb-4 block animate-pulse-gentle"
          role="img"
          aria-label="Emergency siren"
        >
          🚨
        </span>
        <h2 className="font-display text-3xl md:text-4xl font-bold text-destructive-foreground mb-3">
          Life-Threatening Emergency?
        </h2>
        <p className="text-destructive-foreground/90 text-lg md:text-xl mb-8 leading-relaxed max-w-lg mx-auto">
          For life-threatening emergencies, call 108 immediately. Free to dial
          from any phone in India — 24 hours a day.
        </p>

        <a
          href="tel:108"
          className="inline-flex items-center justify-center gap-3 bg-destructive-foreground text-destructive font-bold text-xl px-10 py-5 rounded-2xl shadow-elevated transition-smooth hover:opacity-90 active:scale-95 min-h-[64px] w-full sm:w-auto mb-3"
          data-ocid="emergency.call_ambulance_button"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2.5}
              d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
            />
          </svg>
          📞 Call Ambulance (108)
        </a>

        <p className="text-destructive-foreground/70 text-sm mb-8">
          108 is the national emergency ambulance number · Free from any phone
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href="tel:112"
            className="inline-flex items-center justify-center gap-2 bg-destructive-foreground/20 text-destructive-foreground border border-destructive-foreground/30 font-semibold text-base px-6 py-3 rounded-xl transition-smooth hover:bg-destructive-foreground/30 min-h-[52px]"
            data-ocid="emergency.call_police_button"
          >
            <svg
              className="w-5 h-5"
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
            Police: 112
          </a>
          <a
            href="tel:1800111555"
            className="inline-flex items-center justify-center gap-2 bg-destructive-foreground/20 text-destructive-foreground border border-destructive-foreground/30 font-semibold text-base px-6 py-3 rounded-xl transition-smooth hover:bg-destructive-foreground/30 min-h-[52px]"
            data-ocid="emergency.tourist_helpline_button"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"
              />
            </svg>
            Tourist Helpline: 1800-111-555
          </a>
        </div>
      </div>
    </section>
  );
}
