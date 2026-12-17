import { Trees } from "lucide-react";

function FocusForest({ dashboardData }) {
  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between gap-2 mb-5">
        <div className="flex items-center gap-2.5">
          <span className="p-2 rounded-xl bg-surface-soft text-brand">
            <Trees className="size-4 sm:size-5" />
          </span>
          <h2 className="text-lg sm:text-xl font-bold text-text">
            Your Focus Forest
          </h2>
        </div>
        <span className="rounded-full bg-accent-amber-soft px-2.5 py-1 text-xs font-semibold text-accent-amber whitespace-nowrap">
          1 min = 5 XP
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:gap-4">
        <div className="flex p-4 rounded-xl bg-surface-muted hover:border-border-strong transition-colors border border-border-default flex-col gap-1.5">
          <span className="text-xs sm:text-sm font-semibold text-text-soft">
            Tree Lvl
          </span>
          <span className="text-2xl sm:text-3xl font-bold tabular-nums text-text">
            {dashboardData.lvl}
          </span>
        </div>

        <div className="flex p-4 rounded-xl bg-surface-muted hover:border-border-strong transition-colors border border-border-default flex-col gap-1.5">
          <span className="text-xs sm:text-sm font-semibold text-text-soft">
            Current Stage
          </span>
          <span className="text-lg sm:text-2xl font-bold text-brand truncate">
            {dashboardData.stage}
          </span>
        </div>

        <div className="flex p-4 rounded-xl bg-surface-muted hover:border-border-strong transition-colors border border-border-default flex-col gap-1.5">
          <span className="text-xs sm:text-sm font-semibold text-text-soft">
            Total Focus Time
          </span>
          <span className="text-2xl sm:text-3xl font-bold tabular-nums text-accent-blue">
            {Math.floor(dashboardData.totalFocusTime / 60)} m
          </span>
        </div>

        <div className="flex p-4 rounded-xl bg-surface-soft/70 hover:border-border-brand transition-colors border border-brand/25 flex-col gap-1.5">
          <span className="text-xs sm:text-sm font-semibold text-text-muted">
            Total XP
          </span>
          <span className="flex items-center gap-2 text-2xl sm:text-3xl font-bold tabular-nums text-brand">
            {dashboardData.xp}
          </span>
        </div>
      </div>
    </div>
  );
}

export default FocusForest;
