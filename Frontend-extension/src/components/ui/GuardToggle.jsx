import { easeIn, motion } from "framer-motion";
import { Unlock, Lock } from "lucide-react";
import { useSelector, useDispatch } from "react-redux";

import DeepFocus from "@/assets/DeepFocusBg.webp";
import GentleGuard from "@/assets/GentleGuardBg.webp";
import StrictMode from "@/assets/StrictBg.webp";
import { updateBlockingSettings } from "@/app/slices/blocking/blockingThunk";

export default function GuardToggle() {
  const bgImages = {
    normal: GentleGuard,
    deep: DeepFocus,
    strict: StrictMode,
  };
  const dispatch = useDispatch();
  const isLockdown = useSelector((state) => state.blocking.guardEnabled);
  const activeMode = useSelector((state) => state.blocking.activeMode);

  const modeOptions = [
    { value: "normal", label: "Normal" },
    { value: "deep", label: "Deep Focus" },
    { value: "strict", label: "Strict" },
  ];

  const handleModeChange = async (newMode) => {
    await dispatch(
      updateBlockingSettings({
        activeMode: newMode,
      }),
    ).unwrap();
  };

  const handleLockdownToggle = async () => {
    await dispatch(
      updateBlockingSettings({
        guardEnabled: !isLockdown,
      }),
    ).unwrap();
  };

  return (
    <section className="relative w-full h-64 sm:h-72 md:h-80 mx-auto rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl flex items-center justify-center md:justify-start border border-border-default">
      <motion.img
        key={activeMode}
        initial={{ opacity: 0.5 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3, ease: easeIn }}
        src={bgImages[activeMode] || GentleGuard}
        alt={`${activeMode} background`}
        className="absolute inset-0 w-full md:mask-l-from-20% h-full object-cover select-none"
      />

      {/* Backdrop overlay for readability */}
      <div className="absolute inset-0 md:inset-y-0 md:left-0 md:w-2/3 pointer-events-none bg-slate-950/35 md:bg-transparent md:bg-linear-to-r md:from-app/90 md:via-app/45 md:to-transparent" />

      <div className="relative z-10 flex flex-col gap-4 sm:gap-5 items-center md:items-start px-4 md:px-0 md:pl-12 max-w-md w-full">
        <SegmentedControl
          options={modeOptions}
          selected={activeMode}
          onChange={handleModeChange}
        />

        <div className="flex w-full items-center justify-between p-3.5 sm:p-4 bg-surface/92 backdrop-blur-md border border-border-default rounded-2xl max-w-xs sm:max-w-85 shadow-md">
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-xl shadow-sm ${isLockdown ? "bg-surface-soft" : "bg-surface-muted"}`}>
              {isLockdown ? (
                <Lock className="w-5 h-5 text-brand" strokeWidth={2.5} />
              ) : (
                <Unlock className="w-5 h-5 text-text-soft" strokeWidth={2.5} />
              )}
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-bold tracking-wide text-text uppercase">
                Website Blocking
              </span>
              <span className="text-[11px] font-medium text-text-soft">
                {isLockdown ? "Active protection" : "Currently paused"}
              </span>
            </div>
          </div>

          <ToggleSwitch checked={isLockdown} onChange={handleLockdownToggle} />
        </div>
      </div>
    </section>
  );
}

const SegmentedControl = ({ options, selected, onChange }) => {
  return (
    <div className="flex bg-surface/92 backdrop-blur-md p-1.5 rounded-xl w-full max-w-xs shadow-md border border-border-default">
      {options.map((option) => (
        <button
          key={option.value}
          onClick={() => onChange(option.value)}
          className={`relative flex-1 py-1.5 sm:py-2 text-xs font-semibold transition-colors z-10 cursor-pointer ${selected === option.value
              ? "text-white"
              : "text-text-muted hover:text-text"
            }`}
        >
          {selected === option.value && (
            <motion.div
              layoutId="active-tab"
              className="absolute inset-0 bg-brand-solid rounded-lg shadow-sm"
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
            />
          )}

          <span className="relative z-20">{option.label}</span>
        </button>
      ))}
    </div>
  );
};

export const ToggleSwitch = ({ checked, onChange, type = "Site" }) => {
  return (
    <button
      onClick={onChange}
      className={`flex ${type === "Site" ? "w-12 h-7" : "w-20 h-10"
        } rounded-full p-1 transition-colors cursor-pointer ${checked ? "bg-brand-solid" : "bg-border-strong"
        }`}
      aria-pressed={checked}
    >
      <motion.div
        layout
        className={`bg-white ${type === "Site" ? "w-5 h-5" : "w-8 h-8"
          } rounded-full shadow-sm`}
        animate={{ x: checked ? (type === "Site" ? 20 : 40) : 0 }}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
      />
    </button>
  );
};