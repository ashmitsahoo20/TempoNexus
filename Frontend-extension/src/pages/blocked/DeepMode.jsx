import DeepBlocked from "@/assets/DeepBlocked.webp";
import { CircleAlert } from "lucide-react";
import parseDomain from "@/utils/siteParser";
import { useSelector } from "react-redux";

function DeepMode() {
  const params = new URLSearchParams(window.location.search);
  const originalUrl = params.get("url");
  const domain = originalUrl ? parseDomain(originalUrl) : null;
  const guardToggle = useSelector((state) => state.blocking.guardEnabled)

  const OpenDashboard = () => {
    try {
      const url = chrome.runtime.getURL("index.html");

      chrome.tabs.create({
        url,
      });
    } catch (error) {
      console.error("Failed to open dashboard:", error);
      window.open("/", "_blank");
    }
  };

  const handleTemporaryUnlock = () => {
    if (!domain) return;

    chrome.runtime.sendMessage({
      type: "TEMP_UNLOCK",
      domain,
      minutes: 5,
      originalUrl,
    });
  };
  return (
    <div className="relative h-screen max-h-screen overflow-hidden">
      <div
        className="h-full flex items-center justify-center bg-cover bg-center px-4"
        style={{ backgroundImage: `url(${DeepBlocked})` }}
      >
        <div className="w-full max-w-md p-6 sm:p-8 rounded-2xl border border-emerald-200/80 bg-white/90 dark:bg-slate-900/90 dark:border-emerald-800/60 backdrop-blur-md shadow-2xl flex items-center flex-col gap-4">
          <div className="p-3 rounded-full bg-emerald-100 dark:bg-emerald-900/50">
            <CircleAlert className="size-16 text-emerald-700 dark:text-emerald-400" />
          </div>
          <h1 className="text-3xl text-slate-900 dark:text-white font-bold text-center">
            This Site is Blocked
          </h1>
          {domain && (
            <p className="rounded-full bg-emerald-100 dark:bg-emerald-900/60 px-3 py-1 text-sm font-semibold text-emerald-800 dark:text-emerald-300">
              {domain}
            </p>
          )}
          <p className="text-center text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
            You're in Deep Focus Mode.
            <br />
            The noise has been quieted.
            <br />
            Now it's time for meaningful work.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 w-full mt-2">
            <button
              className="flex-1 px-4 py-2.5 bg-emerald-700 hover:bg-emerald-800 cursor-pointer text-white text-sm font-semibold rounded-xl shadow-sm transition-colors"
              onClick={OpenDashboard}
            >
              Go To Dashboard
            </button>
            <button
              className="flex-1 rounded-xl border border-emerald-700/30 bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-950/60 dark:hover:bg-emerald-900/60 px-4 py-2.5 text-sm font-semibold text-emerald-800 dark:text-emerald-300 transition-colors cursor-pointer"
              onClick={handleTemporaryUnlock}
            >
              {guardToggle ? "Unlock for 5 min" : "Go Back to Site"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DeepMode;
