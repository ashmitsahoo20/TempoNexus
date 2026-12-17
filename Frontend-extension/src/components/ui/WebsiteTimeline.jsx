import { useMemo } from "react";
import { useSelector } from "react-redux";
import {
  getWebsiteTimeline,
  getWebsiteTimelineChartData,
} from "@/utils/analyticsHelpers";

const WebsiteTimeline = ({ period }) => {
  const analytics = useSelector((state) => state.analytics);

  const sessions = getWebsiteTimeline(analytics, period);
  const chartData = getWebsiteTimelineChartData(sessions);

  const hours = Array.from({ length: 24 }, (_, i) =>
    i.toString().padStart(2, "0"),
  );

  const grouped = useMemo(() => {
    const groups = {};

    chartData.forEach((session) => {
      if (!groups[session.website]) {
        groups[session.website] = [];
      }

      groups[session.website].push(session);
    });

    return groups;
  }, [chartData]);




  return (
    <div className="w-full rounded-2xl border border-border-default max-h-150 bg-surface shadow-primary p-6">
      <h2 className="text-xl sm:text-2xl font-bold text-text mb-6">Website Activity</h2>

      {Object.keys(grouped).length > 0 && (
        <div className="flex mb-6">
          <div className="w-40" />

          <div className="flex-1 grid grid-cols-24 border-b border-border-default pb-2 text-xs text-text-soft">
            {hours.map((hour) => (
              <div key={hour} className="text-center tabular-nums">
                {hour}
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="space-y-5 max-h-50 overflow-y-auto">
        {Object.entries(grouped).map(([website, websiteSessions]) => (
          <div key={website} className="flex items-center">
            <div className="w-40 truncate pr-4 text-sm font-semibold text-text">
              {website}
            </div>

            <div className="relative h-5 flex-1 rounded-lg border border-border-default bg-surface-muted overflow-hidden">
              {/* Hour Grid */}
              <div className="absolute inset-0 grid grid-cols-24">
                {hours.map((hour) => (
                  <div
                    key={hour}
                    className="border-r flex items-center justify-center border-border-light last:border-r-0"
                  />
                ))}
              </div>

              {/* Sessions */}
              {websiteSessions.map((session, index) => {
                const left = (session.startHour / 24) * 100;

                const width = Math.max(
                  ((session.endHour - session.startHour) / 24) * 100,
                  0.5,
                );

                return (
                  <div
                    key={index}
                    className="absolute h-full rounded-none bg-brand-muted"
                    style={{
                      left: `${left}%`,
                      width: `${width}%`,
                    }}
                    title={`${session.website} • ${session.duration} min`}
                  />
                );
              })}
            </div>
          </div>
        ))}

        {Object.keys(grouped).length === 0 && (
          <div className="flex h-40 items-center justify-center text-text-soft">
            No website activity found.
          </div>
        )}
      </div>
    </div>
  );
};

export default WebsiteTimeline;
