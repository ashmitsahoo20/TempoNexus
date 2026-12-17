import { usageTime } from "@/utils/formatTime";
import { GhostIllustration } from "../Card";
import { Globe } from "lucide-react";

const MostUsed = ({ websites = [] }) => {
  return (
    <div className="p-5 sm:p-6 min-h-72 sm:h-80 flex-1 md:flex-2 flex flex-col rounded-2xl w-full md:w-sm bg-surface shadow-primary border border-border-default overflow-hidden">
      <div className="flex items-center gap-2.5 mb-4">
        <span className="p-2 rounded-xl bg-accent-blue-soft text-accent-blue">
          <Globe className="size-4 sm:size-5" />
        </span>
        <h2 className="text-lg sm:text-xl font-bold text-text">Most Used</h2>
      </div>
      <div className="overflow-y-auto max-h-75 space-y-2.5 pr-1">
        {websites.length === 0 ? (
          <span className="flex flex-col flex-1 items-center justify-center p-2 mt-6 sm:mt-10">
            <GhostIllustration />
          </span>
        ) : (
          websites.slice(0, 5).map((site) => (
            <div
              className="w-full flex justify-between items-center rounded-xl bg-surface-muted px-3.5 py-2.5 text-sm sm:text-base font-medium text-text transition-colors hover:bg-surface-hover border border-border-light"
              key={site.domain}
            >
              <span className="truncate max-w-[60%]">{site.domain}</span>

              <span className="rounded-full bg-accent-blue-soft px-2.5 py-0.5 text-xs sm:text-sm text-accent-blue font-semibold tabular-nums whitespace-nowrap">
                {usageTime(site.duration)}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default MostUsed;
