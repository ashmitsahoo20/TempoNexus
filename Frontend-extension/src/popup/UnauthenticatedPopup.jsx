function UnauthenticatedPopup() {
  const openSignIn = () => {
    try {
      const baseUrl = chrome.runtime.getURL("index.html");
      const url = `${baseUrl}#/auth/login`;
      chrome.tabs.create({ url });
    } catch {
      window.open("/#/auth/login", "_blank");
    }
  };

  return (
    <div className="p-6 flex min-h-48 w-full flex-col items-center justify-center text-center">
      <div className="mb-4 flex max-h-12 w-full items-center justify-center border-b border-border-default bg-surface p-2">
        <h2 className="text-xl font-bold text-brand">TempoNexus</h2>
      </div>
      <h3 className="text-lg font-semibold text-text">
        You're not signed in.
      </h3>
      <p className="mt-3 max-w-xs text-sm text-text-soft">
        Sign in to sync your focus sessions, analytics and settings.
      </p>

      <button
        onClick={openSignIn}
        className="mt-6 inline-flex items-center rounded-xl bg-brand-solid px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-solid-hover cursor-pointer"
      >
        Sign In
      </button>
    </div>
  );
}

export default UnauthenticatedPopup;
