import { Lightbulb, Brain } from "lucide-react";
import { useSelector } from "react-redux";

function Insight() {
  const { focus } = useSelector((state) => state.analytics);
  const peak = focus?.peakFocusHour ?? {
    hour: 0,
    label: "12 AM - 1 AM",
  };
  return (
    <div className="relative bg-linear-to-br from-emerald-700 to-teal-800 text-white p-4 overflow-hidden rounded-2xl shadow-sm font-sans mt-4 z-0">
      <div className="absolute -right-3 -bottom-2 opacity-15 pointer-events-none text-white overflow-hidden">
        <Brain size={64} strokeWidth={1.5} />
      </div>
      <div className="relative z-10 flex flex-col gap-1.5">
        <div className="flex items-center gap-2 text-emerald-100">
          <Lightbulb size={18} strokeWidth={2.5} className="text-amber-300" />
          <span className="text-xs font-bold tracking-[0.14em] uppercase">
            Insight
          </span>
        </div>

        <p className="text-white/95 text-sm leading-relaxed font-medium pr-2">
          You're most productive between{" "}
          <span className="font-bold text-amber-300">
            {peak.label}
          </span>
          . Schedule deep work then!
        </p>
      </div>
    </div>
  );
}

export default Insight;
