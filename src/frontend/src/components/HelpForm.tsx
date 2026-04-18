import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";

const WHATSAPP_BASE = "https://wa.me/919999999999";

const QUICK_OPTIONS = ["Fever", "Stomach Pain", "Injury", "Allergy", "Other"];

const HELP_TYPES = [
  { id: "general", label: "General Doctor" },
  { id: "specialist", label: "Specialist" },
  { id: "pharmacy", label: "Pharmacy" },
  { id: "emergency", label: "Emergency" },
];

const LANGUAGES = [
  "English",
  "Hindi",
  "Bengali",
  "Tamil",
  "Telugu",
  "Kannada",
  "Marathi",
  "Other",
];

export default function HelpForm() {
  const [location, setLocation] = useState("");
  const [problem, setProblem] = useState("");
  const [helpType, setHelpType] = useState("general");
  const [language, setLanguage] = useState("English");
  const [submitted, setSubmitted] = useState(false);
  const [locating, setLocating] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<{
    location?: string;
    problem?: string;
  }>({});

  const detectLocation = () => {
    if (!navigator.geolocation) return;
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocation(
          `${pos.coords.latitude.toFixed(4)}, ${pos.coords.longitude.toFixed(4)}`,
        );
        setLocating(false);
      },
      () => {
        setLocating(false);
      },
    );
  };

  const validate = () => {
    const errs: { location?: string; problem?: string } = {};
    if (!location.trim()) errs.location = "Please enter your current location.";
    if (!problem.trim()) errs.problem = "Please describe your problem.";
    setFieldErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const typeLabel =
      HELP_TYPES.find((t) => t.id === helpType)?.label ?? helpType;
    const msg = `Hi, I need medical help in India. Location: ${location}. Problem: ${problem}. Need: ${typeLabel}. Language: ${language}. Please help!`;
    window.open(`${WHATSAPP_BASE}?text=${encodeURIComponent(msg)}`, "_blank");
    setSubmitted(true);
    setTimeout(() => {
      setLocation("");
      setProblem("");
      setHelpType("general");
      setLanguage("English");
      setFieldErrors({});
      setSubmitted(false);
    }, 10000);
  };

  const whatsappInstant = `${WHATSAPP_BASE}?text=${encodeURIComponent("Hi, I need medical help in India")}`;

  return (
    <section
      id="help-form"
      className="bg-muted/30 border-t border-border py-14 md:py-20"
      data-ocid="help_form.section"
    >
      <div className="max-w-2xl mx-auto px-4">
        <div className="text-center mb-10">
          <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-2">
            Fast Assistance
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
            Get Help Now
          </h2>
          <p className="text-muted-foreground text-lg">
            Fill in details and we'll connect you with the right help instantly
            via WhatsApp.
          </p>
        </div>

        {submitted ? (
          <div
            className="bg-primary/10 border-2 border-primary rounded-2xl p-8 text-center shadow-elevated"
            data-ocid="help_form.success_state"
          >
            <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
              <svg
                className="w-8 h-8 text-primary-foreground"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.5}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <h3 className="font-display text-2xl font-bold text-foreground mb-2">
              ✅ Request Sent via WhatsApp!
            </h3>
            <p className="text-foreground text-base leading-relaxed">
              We're finding the best options for you.{" "}
              <strong>Expect a response within minutes on WhatsApp.</strong>
            </p>
            <p className="text-muted-foreground text-sm mt-3">
              For immediate life-threatening emergencies, call 108 for
              ambulance.
            </p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="bg-card rounded-2xl p-6 md:p-8 border border-border shadow-subtle space-y-5"
            data-ocid="help_form.form"
          >
            {/* Location */}
            <div className="space-y-1.5">
              <Label
                htmlFor="location"
                className="text-sm font-medium text-foreground"
              >
                Your Location <span className="text-destructive">*</span>
              </Label>
              <div className="flex gap-2">
                <Input
                  id="location"
                  value={location}
                  onChange={(e) => {
                    setLocation(e.target.value);
                    if (fieldErrors.location)
                      setFieldErrors((p) => ({ ...p, location: undefined }));
                  }}
                  placeholder="City, area, or landmark (e.g. Connaught Place, Delhi)"
                  className={`bg-background min-h-[44px] flex-1 ${fieldErrors.location ? "border-destructive" : ""}`}
                  data-ocid="help_form.location_input"
                />
                <button
                  type="button"
                  onClick={detectLocation}
                  disabled={locating}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-primary border border-primary/30 bg-primary/5 hover:bg-primary/10 px-3 py-2 rounded-lg transition-smooth min-h-[44px] flex-shrink-0 disabled:opacity-50"
                  data-ocid="help_form.detect_location_button"
                  aria-label="Detect my location"
                >
                  {locating ? (
                    <svg
                      className="w-4 h-4 animate-spin"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                      />
                    </svg>
                  ) : (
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
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                  )}
                  Detect
                </button>
              </div>
              {fieldErrors.location && (
                <p
                  className="text-destructive text-xs mt-1"
                  data-ocid="help_form.location_field_error"
                >
                  {fieldErrors.location}
                </p>
              )}
            </div>

            {/* Problem */}
            <div className="space-y-1.5">
              <Label
                htmlFor="problem"
                className="text-sm font-medium text-foreground"
              >
                What's wrong? <span className="text-destructive">*</span>
              </Label>
              <Textarea
                id="problem"
                value={problem}
                onChange={(e) => {
                  setProblem(e.target.value);
                  if (fieldErrors.problem)
                    setFieldErrors((p) => ({ ...p, problem: undefined }));
                }}
                placeholder="Describe your symptoms in simple words..."
                rows={3}
                className={`bg-background resize-none ${fieldErrors.problem ? "border-destructive" : ""}`}
                data-ocid="help_form.problem_textarea"
              />
              {fieldErrors.problem && (
                <p
                  className="text-destructive text-xs mt-1"
                  data-ocid="help_form.problem_field_error"
                >
                  {fieldErrors.problem}
                </p>
              )}
              {/* Quick chips */}
              <div className="flex flex-wrap gap-2 pt-1">
                {QUICK_OPTIONS.map((opt) => (
                  <button
                    type="button"
                    key={opt}
                    onClick={() =>
                      setProblem((prev) => (prev ? `${prev}, ${opt}` : opt))
                    }
                    className="text-xs border border-border bg-background hover:border-primary/50 hover:bg-primary/5 text-foreground px-3 py-1.5 rounded-full transition-smooth min-h-[32px]"
                    data-ocid={`help_form.chip.${opt.toLowerCase().replace(/[^a-z0-9]/g, "_")}`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            {/* Type */}
            <div className="space-y-2">
              <p className="text-sm font-medium text-foreground">
                Type of Help
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {HELP_TYPES.map((t) => (
                  <button
                    type="button"
                    key={t.id}
                    onClick={() => setHelpType(t.id)}
                    aria-pressed={helpType === t.id}
                    className={`px-3 py-3 rounded-lg text-sm font-medium border transition-smooth min-h-[44px] ${helpType === t.id ? "bg-primary text-primary-foreground border-primary" : "bg-background text-foreground border-border hover:border-primary/50"}`}
                    data-ocid={`help_form.type.${t.id}`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Language */}
            <div className="space-y-1.5">
              <Label
                htmlFor="language"
                className="text-sm font-medium text-foreground"
              >
                Preferred Language
              </Label>
              <Select value={language} onValueChange={setLanguage}>
                <SelectTrigger
                  id="language"
                  className="bg-background min-h-[44px]"
                  data-ocid="help_form.language_select"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {LANGUAGES.map((lang) => (
                    <SelectItem key={lang} value={lang}>
                      {lang}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <button
              type="submit"
              className="w-full btn-primary text-base rounded-xl py-4 text-lg shadow-elevated"
              data-ocid="help_form.submit_button"
            >
              Get Help Now →
            </button>

            <p className="text-center text-sm text-muted-foreground">
              Prefer chat?{" "}
              <a
                href={whatsappInstant}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary font-semibold hover:underline"
                data-ocid="help_form.whatsapp_inline_link"
              >
                Contact us instantly on WhatsApp →
              </a>
            </p>
          </form>
        )}
      </div>
    </section>
  );
}
