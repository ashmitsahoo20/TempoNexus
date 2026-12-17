import isBlocked from "./blockingManager";
import { getData, setData, getAuth, STORAGE_KEY } from "@/utils/chromeStorage";
import { focusApi } from "@/api/focus.api";
import {
  startTracking,
  switchTracking,
  getCurrentTracking,
  stopTracking,
} from "./usageTracker";
import parseDomain from "@/utils/siteParser";
import { recoverFocusSession } from "@/utils/SessionRecove.js";
import { recoverCompletedSession } from "@/utils/completeFocusSession";
import { showFocusCompleteNotification } from "@/utils/notification.js";
import { websiteApi } from "@/api/website.api";
import { blockingApi } from "@/api/blocking.api";

const FOCUS_END_ALARM = "focus-session-end";
let lastScheduledEndAt = null;
let isCompletingFocus = false;

const safeRuntimeSend = (payload) => {
  try {
    const result = chrome.runtime.sendMessage(payload);
    if (result && typeof result.catch === "function") {
      result.catch(() => {});
    }
  } catch {
    // Ignore when no UI listeners are active
  }
};

const syncFocusAlarm = (focusState) => {
  const targetEndAt =
    focusState?.isActive &&
    typeof focusState.remainingTime === "number" &&
    typeof focusState.lastResumedAt === "number"
      ? Math.max(Date.now() + 500, focusState.lastResumedAt + focusState.remainingTime)
      : null;

  if (targetEndAt === lastScheduledEndAt) {
    return;
  }

  lastScheduledEndAt = targetEndAt;

  if (targetEndAt !== null) {
    chrome.alarms.create(FOCUS_END_ALARM, { when: targetEndAt });
  } else {
    chrome.alarms.clear(FOCUS_END_ALARM);
  }
};

async function initializeBackground() {
  const recovery = await recoverFocusSession();

  switch (recovery.status) {
    case "active":
      syncFocusAlarm(recovery.state?.focus);
      break;
    case "expired": {
      if (isCompletingFocus) break;
      isCompletingFocus = true;
      try {
        try {
          const auth = await getAuth();
          if (auth?.accessToken) {
            await focusApi.endFocus("expired");
          }
        } catch (err) {
          console.error("Failed to expire recovered focus session:", err);
        }

        const updatedState = recoverCompletedSession(recovery.state);

        await setData(updatedState);
        lastScheduledEndAt = null;
        chrome.alarms.clear(FOCUS_END_ALARM);
      } finally {
        isCompletingFocus = false;
      }

      break;
    }
    default:
      break;
  }
}

initializeBackground();
chrome.runtime.onStartup.addListener(() => {
  initializeBackground();
});
chrome.tabs
  .query({
    active: true,
    lastFocusedWindow: true,
  })
  .then((tab) => {
    if (tab.length !== 0) {
      if (tab[0].url) {
        if (
          !tab[0].url.startsWith("chrome-extension://") &&
          !tab[0].url.startsWith("chrome://") &&
          !tab[0].url.startsWith("about:blank")
        ) {
          startTracking(tab[0]);
        }
      }
    }
  });

chrome.tabs.onActivated.addListener(async (activeInfo) => {
  const auth = await getAuth();
  let tab;
  try {
    tab = await chrome.tabs.get(activeInfo.tabId);
  } catch {
    return;
  }
  if (!tab?.url) return;
  if (
    tab.url.startsWith("chrome-extension://") ||
    tab.url.startsWith("chrome://") ||
    tab.url.startsWith("about:blank")
  ) {
    return;
  }
  const session = switchTracking(tab);
  if (session) {
    try {
      if (session.duration > 0) {
        if (!auth?.accessToken) {
          return;
        }
        await websiteApi.createWebsiteSession(session);
      }
    } catch (err) {
      console.error("Failed to save website session", err);
    }
  }
});
chrome.tabs.onUpdated.addListener(async (tabId, changeInfo, tab) => {
  const auth = await getAuth();
  if (changeInfo.status !== "complete" || !tab.url) {
    return;
  }
  if (
    tab.url.startsWith("chrome-extension://") ||
    tab.url.startsWith("chrome://") ||
    tab.url.startsWith("about:blank")
  ) {
    return;
  }
  const state = await getData();
  if (!state || !state.blocking) {
    return;
  }

  if (isBlocked(tab.url, state.blocking)) {
    if (auth?.accessToken) {
      try {
        await websiteApi.createBlockedAttempt({
          domain: parseDomain(tab.url),
          mode: state.blocking.activeMode || "normal",
          blockedAt: new Date(),
        });
      } catch (err) {
        console.error("Failed to save blocked attempt", err);
      }
    }
    await chrome.tabs.update(tabId, {
      url:
        chrome.runtime.getURL("blocked.html") +
        `?url=${encodeURIComponent(tab.url)}`,
    });
    return;
  }
  const tracking = getCurrentTracking();
  if (tracking.activeTabId === tabId) {
    const currentDomain = tracking.activeDomain;
    const newDomain = parseDomain(tab.url);
    if (currentDomain !== newDomain) {
      const previousSession = switchTracking(tab);
      if (previousSession) {
        try {
          if (previousSession.duration > 0) {
            if (!auth?.accessToken) {
              return;
            }
            await websiteApi.createWebsiteSession(previousSession);
          }
        } catch (err) {
          console.error("Failed to save website session", err);
        }
      }
    }
  }
});

chrome.idle.setDetectionInterval(60);

chrome.idle.onStateChanged.addListener(async (state) => {
  const auth = await getAuth();
  if (state === "locked") {
    const session = stopTracking();

    if (session && session.duration > 0) {
      try {
        if (!auth?.accessToken) {
          return;
        }

        await websiteApi.createWebsiteSession(session);
      } catch (e) {
        console.error("Failed to save website session on idle lock:", e);
      }
    }

    return;
  }

  if (state === "active") {
    const tabs = await chrome.tabs.query({
      active: true,
      lastFocusedWindow: true,
    });

    if (tabs.length === 0) return;

    const tab = tabs[0];

    if (
      !tab.url ||
      tab.url.startsWith("chrome://") ||
      tab.url.startsWith("chrome-extension://") ||
      tab.url.startsWith("about:blank")
    ) {
      return;
    }

    const tracking = getCurrentTracking();

    if (!tracking.activeTabId) {
      startTracking(tab);
    }
  }
});

chrome.runtime.onMessage.addListener((message, sender) => {
  (async () => {
    switch (message.type) {
      case "AUDIO_STATE":
      case "AUDIO_ENDED":
      case "FOCUS_SESSION_COMPLETED":
        // Broadcast directly by offscreen/background to extension views
        break;
      case "PLAY":
        await ensureOffscreenDocument();
        safeRuntimeSend({
          type: "OFFSCREEN_PLAY",
          src: message.src,
        });
        break;
      case "SET_TRACK":
        await ensureOffscreenDocument();
        safeRuntimeSend({
          type: "SET_TRACK",
          src: message.src,
        });
        break;
      case "PAUSE":
        await ensureOffscreenDocument();
        safeRuntimeSend({
          type: "PAUSE",
        });
        break;
      case "SET_VOLUME":
        await ensureOffscreenDocument();
        safeRuntimeSend({
          type: "SET_VOLUME",
          volume: message.volume,
        });
        break;
      case "SET_LOOP":
        await ensureOffscreenDocument();
        safeRuntimeSend({
          type: "SET_LOOP",
          loop: message.loop,
        });
        break;
      case "SEEK":
        await ensureOffscreenDocument();
        safeRuntimeSend({
          type: "SEEK",
          currentTime: message.currentTime,
        });
        break;

      case "FOCUS_COMPLETED":
        showFocusCompleteNotification(message.duration);
        break;

      case "TEMP_UNLOCK": {
        const state = await getData();

        if (!state || !state.blocking) {
          return;
        }

        let tempunlock = state.blocking.temporaryUnlocks || [];

        tempunlock = tempunlock.filter(
          (unlock) => unlock.domain !== message.domain,
        );

        const domain = message.domain;
        const expiresAt = Date.now() + message.minutes * 60 * 1000;

        try {
          await blockingApi.addUnlock({
            domain,
            expiresAt: new Date(expiresAt).toISOString(),
          });
        } catch (err) {
          console.error("Failed to persist temporary unlock", err);
          return;
        }

        tempunlock.push({ domain, expiresAt });

        state.blocking.temporaryUnlocks = tempunlock;

        await setData(state);

        chrome.alarms.create(`unlock-${domain}`, {
          when: expiresAt,
        });

        if (sender.tab?.id && message.originalUrl) {
          await chrome.tabs.update(sender.tab.id, {
            url: message.originalUrl,
          });
        }

        break;
      }

      default:
        console.warn("Unknown message:", message.type);
        break;
    }
  })().catch((err) => {
    console.error("Background message handler error:", err);
  });
});

chrome.storage.onChanged.addListener((changes, area) => {
  if (area !== "local") return;
  const change = changes[STORAGE_KEY];
  if (!change) return;

  if (!change.newValue) {
    lastScheduledEndAt = null;
    chrome.alarms.clear(FOCUS_END_ALARM);
    return;
  }

  try {
    const newState = JSON.parse(change.newValue);
    syncFocusAlarm(newState?.focus);
  } catch (err) {
    console.error("Failed to sync focus alarm from storage:", err);
  }
});

chrome.alarms.onAlarm.addListener(async (alarm) => {
  if (alarm.name === FOCUS_END_ALARM) {
    await timerFunction();
    return;
  }

  if (!alarm.name.startsWith("unlock-")) return;

  const domain = alarm.name.replace("unlock-", "");

  try {
    const auth = await getAuth();
    if (auth?.accessToken) {
      await blockingApi.removeUnlock({ domain });
    }
  } catch (err) {
    console.error("Failed to remove expired temporary unlock", err);
  }

  const state = await getData();

  if (!state || !state.blocking) return;

  state.blocking.temporaryUnlocks = (
    state.blocking.temporaryUnlocks || []
  ).filter((unlock) => unlock.domain !== domain);

  await setData(state);
});

const OFFSCREEN_DOCUMENT_PATH = "offscreen.html";

let creatingOffscreen = null;

async function ensureOffscreenDocument() {
  const offscreenUrl = chrome.runtime.getURL(OFFSCREEN_DOCUMENT_PATH);

  if (creatingOffscreen) {
    return creatingOffscreen;
  }

  if ("getContexts" in chrome.runtime) {
    const contexts = await chrome.runtime.getContexts({
      contextTypes: ["OFFSCREEN_DOCUMENT"],
      documentUrls: [offscreenUrl],
    });

    if (contexts.length > 0) return;
  }

  creatingOffscreen = chrome.offscreen
    .createDocument({
      url: OFFSCREEN_DOCUMENT_PATH,
      reasons: ["AUDIO_PLAYBACK"],
      justification: "Play ambient audio.",
    })
    .catch((err) => {
      if (!err.message.includes("Only a single offscreen document")) {
        throw err;
      }
    })
    .finally(() => {
      creatingOffscreen = null;
    });

  return creatingOffscreen;
}

async function timerFunction() {
  if (isCompletingFocus) return;
  const state = await getData();

  if (!state?.focus?.isActive) return;

  const remaining =
    state.focus.remainingTime - (Date.now() - state.focus.lastResumedAt);

  if (remaining > 0) return;

  isCompletingFocus = true;
  try {
    const auth = await getAuth();
    if (auth?.accessToken) {
      await focusApi.endFocus("completed");
    }
    const duration = state.focus.sessionDuration;
    const completedSessionId = state.focus.currentSessionId;
    const completedStartTime = state.focus.startTime;
    const updatedState = recoverCompletedSession(state);

    await setData(updatedState);
    lastScheduledEndAt = null;
    chrome.alarms.clear(FOCUS_END_ALARM);

    safeRuntimeSend({
      type: "FOCUS_SESSION_COMPLETED",
      session: {
        id: completedSessionId,
        startTime: completedStartTime,
        duration,
      },
    });

    showFocusCompleteNotification(duration);
  } catch (err) {
    console.error("Failed to complete focus session:", err);
  } finally {
    isCompletingFocus = false;
  }
}

setInterval(timerFunction, 1000);
