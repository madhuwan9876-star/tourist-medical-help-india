const WHATSAPP_URL =
  "https://wa.me/919999999999?text=Hi%2C%20I%20need%20medical%20help%20in%20India%21";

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
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#25D366] hover:text-[#128C7E] transition-smooth"
              data-ocid="footer.whatsapp_link"
            >
              {WA_ICON}
              WhatsApp: +91 9999 999 999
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
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-foreground transition-smooth"
                  data-ocid="footer.contact_whatsapp_link"
                >
                  <span aria-hidden="true">💬</span>
                  Chat on WhatsApp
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
