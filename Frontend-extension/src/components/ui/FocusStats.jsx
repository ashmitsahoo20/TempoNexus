import { analyticsTime } from "@/utils/formatTime";
import { Clock, CheckCircle2, Hourglass, Flame } from "lucide-react";

function FocusStats({ focus, overview }) {
  const streakCount = overview?.currentStreak ?? 0;

  return (
    <>
      <h2 className="text-lg sm:text-xl font-bold text-text mb-4 sm:mb-6">
        Today's Focus
      </h2>
      <div className="grid grid-cols-2 gap-3 sm:gap-4">
        <div className="flex p-4 bg-surface-muted hover:border-accent-blue/40 transition-colors rounded-xl border border-border-default flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="text-xs sm:text-sm font-semibold text-text-soft">
              Focused Time
            </span>
            <span className="p-1.5 rounded-lg bg-accent-blue-soft text-accent-blue">
              <Clock className="size-4" />
            </span>
          </div>
          <span className="text-2xl sm:text-3xl font-bold tabular-nums text-text">
            {overview?.focusedTime ? analyticsTime(overview.focusedTime) : "0m"}
          </span>
        </div>

        <div className="flex p-4 bg-surface-muted hover:border-accent-indigo/40 transition-colors border border-border-default rounded-xl flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="text-xs sm:text-sm font-semibold text-text-soft">
              Sessions
            </span>
            <span className="p-1.5 rounded-lg bg-accent-indigo-soft text-accent-indigo">
              <CheckCircle2 className="size-4" />
            </span>
          </div>
          <span className="text-2xl sm:text-3xl font-bold tabular-nums text-text">
            {overview?.focusSessions ?? 0}
          </span>
        </div>

        <div className="flex p-4 bg-surface-muted hover:border-accent-teal/40 transition-colors border border-border-default rounded-xl flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="text-xs sm:text-sm font-semibold text-text-soft">
              Longest Session
            </span>
            <span className="p-1.5 rounded-lg bg-accent-teal-soft text-accent-teal">
              <Hourglass className="size-4" />
            </span>
          </div>
          <span className="text-2xl sm:text-3xl font-bold tabular-nums text-text">
            {focus?.longestSession ? analyticsTime(focus.longestSession) : "0m"}
          </span>
        </div>

        <div className="flex p-4 bg-accent-amber-soft hover:border-accent-amber/50 transition-colors border border-accent-amber/25 rounded-xl flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="text-xs sm:text-sm font-semibold text-text-muted">
              Streak
            </span>
            <span className="p-1.5 rounded-lg bg-surface/80 text-accent-amber">
              <Flame className="size-4" />
            </span>
          </div>
          <span className="flex items-center text-2xl sm:text-3xl gap-1.5 text-accent-amber font-bold tabular-nums">
            {`${streakCount} Day${streakCount === 1 ? "" : "s"}`}
          </span>
        </div>
      </div>
    </>
  );
}

export default FocusStats;
