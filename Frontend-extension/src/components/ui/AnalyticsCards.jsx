import { Clock, BadgeCheck, Flame, ShieldBan } from "lucide-react";
import WeekAnalyticsCard from "./WeekAnalyticsCard";
import { analyticsTime } from "@/utils/formatTime";

function AnalyticsCards({ overview }) {
  const streakCount = overview?.currentStreak ?? 0;

  return (
    <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
      <WeekAnalyticsCard
        icon={<Clock className="text-accent-blue size-5 sm:size-6" />}
        iconBg="bg-accent-blue-soft"
        heading="Focused Time"
        value={
          overview?.focusedTime ? analyticsTime(overview.focusedTime) : "0m"
        }
      />
      <WeekAnalyticsCard
        icon={<BadgeCheck className="text-brand size-5 sm:size-6" />}
        iconBg="bg-surface-soft"
        heading="Focus Sessions"
        value={overview?.focusSessions ?? 0}
      />
      <WeekAnalyticsCard
        icon={<Flame className="text-accent-amber size-5 sm:size-6" />}
        iconBg="bg-accent-amber-soft"
        heading="Streak"
        value={`${streakCount} Day${streakCount === 1 ? "" : "s"}`}
      />
      <WeekAnalyticsCard
        icon={<ShieldBan className="text-danger size-5 sm:size-6" />}
        iconBg="bg-danger-soft"
        heading="Distraction Blocked"
        value={overview?.blockedAttempts ?? 0}
        variant="danger"
      />
    </div>
  );
}

export default AnalyticsCards;
