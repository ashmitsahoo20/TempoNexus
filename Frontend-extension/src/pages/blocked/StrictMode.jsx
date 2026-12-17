import StrictBlocked from "@/assets/StrictBlocked.webp";
import { CircleAlert } from "lucide-react";
import { useSelector } from "react-redux";
import parseDomain from "@/utils/siteParser";
function Strict() {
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
    <div className="relative h-screen max-h-screen overflow-hidden bg-red-950">
      <div
        className="h-full flex items-center justify-center bg-cover bg-top px-4"
        style={{ backgroundImage: `url(${StrictBlocked})` }}
      >
        <div className="w-full max-w-md p-6 sm:p-8 rounded-2xl border border-orange-200/80 bg-white/90 dark:bg-slate-900/90 dark:border-orange-800/60 backdrop-blur-md shadow-2xl flex items-center flex-col gap-4">
          <div className="p-3 rounded-full bg-orange-100 dark:bg-orange-950/70">
            <CircleAlert className="size-16 text-orange-600 dark:text-orange-400" />
          </div>
          <h1 className="text-3xl text-slate-900 dark:text-white font-bold text-center">
            This Site is Blocked
          </h1>
          {domain && (
            <p className="rounded-full bg-orange-100 dark:bg-orange-900/60 px-3 py-1 text-sm font-semibold text-orange-800 dark:text-orange-300">
              {domain}
            </p>
          )}
          <p className="text-center text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
            You're in Strict Mode.
            <br />
            Every distraction has been removed.
            <br />
            Stay on the path you've chosen.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 w-full mt-2">
            <button
              className="flex-1 px-4 py-2.5 bg-orange-600 hover:bg-orange-700 cursor-pointer text-white text-sm font-semibold rounded-xl shadow-sm transition-colors"
              onClick={OpenDashboard}
            >
              Go To Dashboard
            </button>
            {!guardToggle && (
              <button
                className="flex-1 px-4 py-2.5 border border-orange-600/30 bg-orange-50 hover:bg-orange-100 dark:bg-orange-950/60 dark:hover:bg-orange-900/60 cursor-pointer text-orange-700 dark:text-orange-300 text-sm font-semibold rounded-xl transition-colors"
                onClick={handleTemporaryUnlock}
              >
                Go Back to Site
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Strict;
