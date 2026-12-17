import { getData } from "./chromeStorage";

export const recoverFocusSession = async () => {
  const state = await getData();
  if (!state || !state.focus?.isActive) {
    return { status: "none" };
  }

  if (
    typeof state.focus.remainingTime !== "number" ||
    typeof state.focus.lastResumedAt !== "number"
  ) {
    return { status: "none" };
  }

  const remaining =
    state.focus.remainingTime - (Date.now() - state.focus.lastResumedAt);

  if (remaining > 0) {
    return { status: "active", state };
  }

  return { status: "expired", state };
};