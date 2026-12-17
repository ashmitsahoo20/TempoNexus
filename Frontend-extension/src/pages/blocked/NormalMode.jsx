import NormalBlocked from "@/assets/NormalBlocked.webp";
import { CircleAlert } from "lucide-react";
import parseDomain from "@/utils/siteParser";
import { useSelector } from "react-redux";

function NormalMode() {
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
        className="h-full flex items-center justify-center bg-cover bg-top px-4"
        style={{ backgroundImage: `url(${NormalBlocked})` }}
      >
        <div className="flex w-full max-w-md flex-col items-center gap-4 rounded-2xl border border-sky-200/80 bg-white/90 dark:bg-slate-900/90 dark:border-sky-800/60 backdrop-blur-md p-6 sm:p-8 shadow-2xl">
          <div className="p-3 rounded-full bg-sky-100 dark:bg-sky-900/50">
            <CircleAlert className="size-16 text-sky-600 dark:text-sky-400" />
          </div>

          <h1 className="text-3xl font-bold text-slate-900 dark:text-white text-center">
            This Site is Blocked
          </h1>

          {domain && (
            <p className="rounded-full bg-sky-100 dark:bg-sky-900/60 px-3 py-1 text-sm font-semibold text-sky-700 dark:text-sky-300">
              {domain}
            </p>
          )}

          <p className="text-center text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
            You're in Normal Focus Mode.
            <br />
            Balance productivity and freedom.
            <br />
            Return to what matters most.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 w-full mt-2">
            <button
              className="flex-1 rounded-xl bg-sky-600 hover:bg-sky-700 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors cursor-pointer"
              onClick={OpenDashboard}
            >
              Go To Dashboard
            </button>

            <button
              className="flex-1 rounded-xl border border-sky-600/30 bg-sky-50 hover:bg-sky-100 dark:bg-sky-950/60 dark:hover:bg-sky-900/60 px-4 py-2.5 text-sm font-semibold text-sky-700 dark:text-sky-300 transition-colors cursor-pointer"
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

export default NormalMode;