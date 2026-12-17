import { analyticsTime } from "@/utils/formatTime";
import { Flame, Sparkles } from "lucide-react";

function FocusInsight({ focus, overview }) {
  const peakLabel = focus?.peakFocusHour?.label ?? "--";
  const longestStreak = overview?.longestStreak ?? 0;

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center gap-2.5 mb-5">
        <span className="p-2 rounded-xl bg-accent-indigo-soft text-accent-indigo">
          <Sparkles className="size-4 sm:size-5" />
        </span>
        <h2 className="text-lg sm:text-xl font-bold text-text">
          Consistency Over Intensity
        </h2>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:gap-4">
        <div className="flex p-4 rounded-xl bg-surface-muted hover:border-border-strong transition-colors border border-border-default border-l-accent-blue border-l-4 flex-col gap-1.5">
          <span className="text-xs sm:text-sm font-semibold text-text-soft">
            Longest Focus Session
          </span>
          <span className="text-xl sm:text-2xl md:text-3xl tracking-tight text-text font-bold tabular-nums">
            {focus?.longestSession
              ? analyticsTime(focus?.longestSession)
              : "0m"}
          </span>
        </div>

        <div className="flex p-4 rounded-xl bg-surface-muted hover:border-border-strong transition-colors border border-border-default border-l-accent-indigo border-l-4 flex-col gap-1.5">
          <span className="text-xs sm:text-sm font-semibold text-text-soft">
            Average Focus Sessions
          </span>
          <span className="text-xl sm:text-2xl md:text-3xl tracking-tight text-text font-bold tabular-nums">
            {focus?.averageSession
              ? analyticsTime(focus?.averageSession)
              : "0m"}
          </span>
        </div>

        <div className="flex p-4 rounded-xl bg-surface-muted hover:border-border-strong transition-colors border border-border-default border-l-brand border-l-4 flex-col gap-1.5">
          <span className="text-xs sm:text-sm font-semibold text-text-soft">
            Peak Focus Hour
          </span>
          <span className="text-base sm:text-xl md:text-2xl tracking-tight text-brand font-bold truncate">
            {peakLabel}
          </span>
        </div>

        <div className="flex p-4 rounded-xl bg-accent-amber-soft/70 hover:border-accent-amber/50 transition-colors border border-accent-amber/25 border-l-accent-amber border-l-4 flex-col gap-1.5">
          <span className="text-xs sm:text-sm font-semibold text-text-muted">
            Longest Streak
          </span>
          <span className="flex items-center gap-1.5 text-xl sm:text-2xl md:text-3xl tracking-tight text-accent-amber font-bold tabular-nums">
            {`${longestStreak} Day${longestStreak === 1 ? "" : "s"}`}
            <Flame className="size-5 sm:size-6 text-accent-amber" />
          </span>
        </div>
      </div>
    </div>
  );
}

export default FocusInsight;
