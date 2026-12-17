function OpenDashboard() {
  const openFocus = () => {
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
  return (
    <div className="w-full flex items-center justify-center mt-4 z-0">
      <button
        className="w-full px-4 py-3 text-sm font-semibold bg-brand-solid hover:bg-brand-solid-hover transition-colors duration-200 text-white rounded-xl shadow-sm cursor-pointer"
        onClick={openFocus}
      >
        Open Dashboard
      </button>
    </div>
  );
}

export default OpenDashboard;
