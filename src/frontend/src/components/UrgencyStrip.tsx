export default function UrgencyStrip() {
  return (
    <div
      className="bg-secondary text-secondary-foreground py-4 px-4"
      data-ocid="urgency_strip.section"
    >
      <div className="max-w-5xl mx-auto flex items-start sm:items-center gap-3">
        <span
          className="text-xl flex-shrink-0 mt-0.5 sm:mt-0"
          role="img"
          aria-label="heart with medical cross"
        >
          💙
        </span>
        <p className="text-secondary-foreground text-sm sm:text-base font-medium leading-snug">
          We understand you may be stressed.{" "}
          <span className="font-bold">Help is just a message away.</span> —
          Available 24/7 for tourists across India.
        </p>
      </div>
    </div>
  );
}
