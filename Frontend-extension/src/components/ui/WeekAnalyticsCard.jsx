function WeekAnalyticsCard({ icon, iconBg = "bg-surface-soft", heading, value, variant = "default" }) {
  const isDanger = variant === "danger" || heading === "Distraction Blocked";

  return (
    <div
      className={`flex p-4 sm:p-5 md:p-6 flex-1 rounded-xl border flex-col gap-2 transition-colors ${isDanger
          ? "bg-danger-soft/60 border-danger/25"
          : "bg-surface-muted border-border-default hover:border-border-strong"
        }`}
    >
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-1 ${iconBg}`}>
        {icon}
      </div>
      <span className="text-xs sm:text-sm font-semibold tracking-wide text-text-soft">
        {heading}
      </span>
      <span className="text-2xl sm:text-3xl font-bold tabular-nums text-text">
        {value}
      </span>
    </div>
  );
}

export default WeekAnalyticsCard;
