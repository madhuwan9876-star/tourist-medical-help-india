const scrollTo = (id: string) =>
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

const actions = [
  {
    emoji: "🚨",
    label: "Emergency Help",
    desc: "Life-threatening situation",
    scrollId: "emergency",
    variant: "emergency" as const,
    ocid: "quick_actions.emergency_button",
  },
  {
    emoji: "🩺",
    label: "Find a Doctor",
    desc: "General or specialist care",
    scrollId: "help-form",
    variant: "primary" as const,
    ocid: "quick_actions.find_doctor_button",
  },
  {
    emoji: "💊",
    label: "Find a Pharmacy",
    desc: "Medicines & prescriptions",
    scrollId: "help-form",
    variant: "secondary" as const,
    ocid: "quick_actions.find_pharmacy_button",
  },
];

const variantClasses = {
  emergency:
    "bg-destructive text-destructive-foreground hover:opacity-90 shadow-elevated",
  primary:
    "bg-primary text-primary-foreground hover:opacity-90 shadow-elevated",
  secondary:
    "bg-secondary text-secondary-foreground hover:opacity-90 shadow-elevated",
};

export default function QuickActionButtons() {
  return (
    <section
      className="bg-background border-t border-border py-12 md:py-16"
      data-ocid="quick_actions.section"
    >
      <div className="max-w-5xl mx-auto px-4">
        <div className="text-center mb-8">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-2">
            What do you need right now?
          </h2>
          <p className="text-muted-foreground">
            Select the type of help — we'll get you sorted fast.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {actions.map((action) => (
            <button
              key={action.label}
              type="button"
              onClick={() => scrollTo(action.scrollId)}
              className={`w-full flex flex-col items-center justify-center gap-2 rounded-2xl py-8 px-6 font-bold text-lg transition-smooth active:scale-95 min-h-[120px] ${variantClasses[action.variant]}`}
              data-ocid={action.ocid}
            >
              <span
                className="text-4xl leading-none"
                role="img"
                aria-hidden="true"
              >
                {action.emoji}
              </span>
              <span className="text-lg font-bold">{action.label}</span>
              <span className="text-sm font-normal opacity-80">
                {action.desc}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
