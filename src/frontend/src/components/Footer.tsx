const CROSS_ICON = (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    className="w-3.5 h-3.5 text-primary-foreground"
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

export default function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";

  return (
    <footer
      className="bg-card border-t border-border py-10"
      data-ocid="footer.section"
    >
      <div className="max-w-5xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 bg-primary rounded-md flex items-center justify-center">
                {CROSS_ICON}
              </div>
              <span className="font-display font-bold text-foreground text-sm">
                Tourist Medical Help India
              </span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed mb-4">
              Helping tourists find trusted, English-speaking healthcare
              providers across India, 24/7.
            </p>
            <a
              href="mailto:help@touristmedicalhelp.in"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary/80 transition-smooth"
              data-ocid="footer.email_brand_link"
            >
              <span aria-hidden="true">📧</span>
              help@touristmedicalhelp.in
            </a>
          </div>

          {/* Emergency numbers */}
          <div>
            <h3 className="text-foreground font-semibold text-sm mb-3 flex items-center gap-1.5">
              <span
                className="w-2 h-2 bg-destructive rounded-full inline-block"
                aria-hidden="true"
              />
              Emergency Numbers
            </h3>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              <li>
                <a
                  href="tel:108"
                  className="flex items-center gap-2 hover:text-foreground transition-smooth group"
                  data-ocid="footer.ambulance_link"
                >
                  <span className="text-base" aria-hidden="true">
                    🚑
                  </span>
                  <span>
                    Ambulance —{" "}
                    <strong className="text-destructive font-bold group-hover:underline">
                      108
                    </strong>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href="tel:112"
                  className="flex items-center gap-2 hover:text-foreground transition-smooth group"
                  data-ocid="footer.police_link"
                >
                  <span className="text-base" aria-hidden="true">
                    🚒
                  </span>
                  <span>
                    Police / Fire —{" "}
                    <strong className="font-semibold group-hover:underline">
                      112
                    </strong>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href="tel:1800111555"
                  className="flex items-center gap-2 hover:text-foreground transition-smooth group"
                  data-ocid="footer.tourist_helpline_link"
                >
                  <span className="text-base" aria-hidden="true">
                    ✈️
                  </span>
                  <span>
                    Tourist Helpline —{" "}
                    <strong className="font-semibold group-hover:underline">
                      1800-111-555
                    </strong>
                  </span>
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-foreground font-semibold text-sm mb-3">
              Contact Us
            </h3>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              <li>
                <a
                  href="mailto:help@touristmedicalhelp.in"
                  className="flex items-center gap-2 hover:text-foreground transition-smooth"
                  data-ocid="footer.email_link"
                >
                  <span aria-hidden="true">📧</span>
                  help@touristmedicalhelp.in
                </a>
              </li>
              <li>
                <a
                  href="tel:1800111555"
                  className="flex items-center gap-2 hover:text-foreground transition-smooth"
                  data-ocid="footer.contact_helpline_link"
                >
                  <span aria-hidden="true">📞</span>
                  Tourist Helpline: 1800-111-555
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-6 space-y-3">
          <p className="text-muted-foreground text-xs text-center leading-relaxed max-w-2xl mx-auto bg-muted/50 border border-border rounded-lg px-4 py-3">
            <strong className="text-foreground">Disclaimer:</strong> We are not
            a hospital. We connect you with verified healthcare providers. In
            emergencies, always call{" "}
            <a href="tel:108" className="text-destructive font-bold">
              108
            </a>{" "}
            immediately.
          </p>
          <p className="text-muted-foreground text-xs text-center">
            © {year} Tourist Medical Help India.{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground transition-smooth"
            >
              Built with love using caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
