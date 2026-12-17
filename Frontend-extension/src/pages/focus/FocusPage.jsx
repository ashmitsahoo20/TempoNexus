import { Timer } from "@/components/ui/Timer";
import DurationSelector from "@/components/ui/DurationSelector";
import FocusStats from "@/components/ui/FocusStats";
import AudioPlayer from "@/components/ui/AudioPlayer";
import DailyGoal from "@/components/ui/DailyGoal";
import { useSelector } from "react-redux";
import Loader from "@/components/Loader";

function FocusPage() {
  const { overview, focus, loading } = useSelector((state) => state.analytics);
  if (loading || !overview || !focus) {
    return <Loader />;
  }
  return (
    <main className="w-full mt-6 md:mt-10 px-3 sm:px-6 lg:px-6 xl:px-4 pb-8">
      <section>
        <Timer />
      </section>
      <section className="mt-6 md:mt-8 flex flex-col md:flex-row gap-5 md:gap-7 justify-between">
        <div className="w-full md:flex-2 border border-border-default bg-surface shadow-primary rounded-2xl p-4 sm:p-6">
          <DurationSelector />
        </div>
        <div className="w-full md:flex-1 border border-border-default bg-surface shadow-primary rounded-2xl p-4 sm:p-6">
          <FocusStats focus={focus} overview={overview} />
        </div>
      </section>
      <section className="flex mt-5 md:mt-7 flex-col md:flex-row gap-5 md:gap-7 justify-between">
        <div className="w-full md:flex-2 border border-border-default bg-surface shadow-primary rounded-2xl p-4 sm:p-6">
          <DailyGoal />
        </div>
        <div className="w-full md:flex-4 border border-border-default bg-surface shadow-primary rounded-2xl p-4 sm:p-6">
          <AudioPlayer />
        </div>
      </section>
    </main>
  );
}

export default FocusPage;
