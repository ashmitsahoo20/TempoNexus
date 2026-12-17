import parseDomain from "@/utils/siteParser";
import { categoryMatcher } from "@/utils/categoryMatcher";
import {
  isTemporarilyUnlocked,
  cleanupExpiredUnlocks,
} from "@/utils/temporaryUnlock";
const isBlocked = (url, blockingState) => {
  if (!blockingState?.guardEnabled) return false;
  const cleanedunlocks = cleanupExpiredUnlocks(
    blockingState.temporaryUnlocks || [],
  );
  const currMode = blockingState.activeMode;
  const parsedURL = parseDomain(url);
  if (isTemporarilyUnlocked(parsedURL, cleanedunlocks)) return false;
  const category = categoryMatcher(parsedURL);
  const blockedCategories = blockingState.blockedCategories || [];
  const blockedSites = blockingState.blockedSites || [];
  const deepFocusSites = blockingState.deepFocusSites || [];
  const strictWhitelist = blockingState.strictWhitelist || [];

  const isCategoryBlocked =
    category !== null && blockedCategories.includes(category);

  if (
    currMode === "normal" &&
    (blockedSites.includes(parsedURL) || isCategoryBlocked)
  ) {
    return true;
  }

  if (
    currMode === "deep" &&
    (blockedSites.includes(parsedURL) ||
      deepFocusSites.includes(parsedURL) ||
      isCategoryBlocked)
  ) {
    return true;
  }

  if (currMode === "strict" && !strictWhitelist.includes(parsedURL)) {
    return true;
  }

  return false;
};

export default isBlocked;
