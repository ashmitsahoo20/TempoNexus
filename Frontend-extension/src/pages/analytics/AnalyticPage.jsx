import AnalyticsCards from "@/components/ui/AnalyticsCards";
import MostBlocked from "@/components/ui/MostBlocked";
import MostUsed from "@/components/ui/MostUsed";
import FocusChart from "@/components/ui/FocusChart";
import FocusInsight from "@/components/ui/FocusInsight";
import FocusForest from "@/components/ui/FocusForest";
import SanctuaryCard from "@/components/ui/SanctuaryCard";
import { useSelector } from "react-redux";
import { useMemo } from "react";
import { buildAnalyticsData } from "@/utils/analyticService";

function AnalyticPage() {
  const { focus, overview, websites, lifetime } = useSelector(
    (state) => state.analytics,
  );

  const dashboard = useMemo(() => buildAnalyticsData(lifetime), [lifetime]);

  return (
    <main className="min-h-screen w-full mt-6 md:mt-10 p-4 md:p-8 lg:p-6 xl:p-4 pb-10">
      <section className="flex flex-col items-center max-w-2xl mx-auto justify-center px-2 text-center">
        <span className="inline-flex items-center rounded-full bg-surface-soft px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-brand mb-3">
          Mindful Insights
        </span>
        <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-text leading-snug">
          Understand your focus habits without the pressure of traditional
          productivity metrics.
        </h1>
      </section>

      <section className="relative mt-6 md:mt-8 border border-border-default bg-surface shadow-primary p-4 sm:p-6 md:p-8 rounded-2xl flex flex-col items-center mx-auto justify-center">
        <h2 className="text-xl md:text-2xl font-bold tracking-tight text-brand mb-4 md:mb-6 text-center">
          Today's Analytics
        </h2>
        <AnalyticsCards overview={overview} />
      </section>

      {/* Stack vertically on mobile, side-by-side on md+ */}
      <section className="mt-6 md:mt-8 rounded-2xl flex flex-col md:flex-row items-stretch md:items-start gap-6 md:gap-8">
        <MostUsed websites={websites?.usage ?? []} />
        <MostBlocked blocked={websites?.blocked ?? []} />
      </section>

      <section className="mt-6 md:mt-8 rounded-2xl flex flex-col md:flex-row items-start gap-6 md:gap-8">
        <FocusChart focus={focus} overview={overview} />
      </section>

      {/* Stack cards vertically on mobile, side-by-side on md+ */}
      <section className="mt-6 md:mt-8 rounded-2xl flex flex-col md:flex-row items-stretch gap-6 md:gap-8">
        <div className="w-full md:flex-1 border border-border-default bg-surface shadow-primary rounded-2xl p-5 sm:p-6">
          <FocusForest dashboardData={dashboard.sanctuary} />
        </div>
        <div className="w-full md:flex-1 border border-border-default bg-surface shadow-primary rounded-2xl p-5 sm:p-6">
          <FocusInsight focus={focus} overview={overview} />
        </div>
      </section>

      <section className="w-full border border-border-default bg-surface shadow-primary rounded-2xl flex flex-col justify-center items-center mt-6 md:mt-8">
        <SanctuaryCard dashboardData={dashboard.sanctuary} />
      </section>
    </main>
  );
}

export default AnalyticPage;
