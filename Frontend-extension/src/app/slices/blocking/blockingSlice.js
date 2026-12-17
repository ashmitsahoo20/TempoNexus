import { createSlice } from "@reduxjs/toolkit";
import {
  loadBlockingConfig,
  createBlockedSite,
  removeBlockedSite,
  updateBlockingSettings,
  addBlockedCategory,
  removeBlockedCategory,
} from "./blockingThunk";

const initialState = {
  guardEnabled: false,
  activeMode: "normal",
  blockedSites: [],
  deepFocusSites: [],
  strictWhitelist: [],
  blockedCategories: [],
  temporaryUnlocks: [],

  loading: false,
  error: null,
};
const pending = (state) => {
  state.loading = true;
  state.error = null;
};

const fulfilled = (state, action) => {
  state.loading = false;
  state.error = null;

  hydrateBlocking(state, action.payload);
};

const rejected = (state, action) => {
  state.loading = false;
  state.error = action.payload;
};

const hydrateBlocking = (state, blocking) => {
  state.guardEnabled = blocking.guardEnabled;
  state.activeMode = blocking.activeMode;

  state.blockedSites = (blocking.normal ?? []).map(site => site.domain);
  state.deepFocusSites = (blocking.deep ?? []).map(site => site.domain);
  state.strictWhitelist = (blocking.strict ?? []).map(site => site.domain);

  state.blockedCategories = blocking.blockedCategories;

  const now = Date.now();
  const mergedUnlocks = new Map();
  for (const unlock of state.temporaryUnlocks ?? []) {
    if (unlock?.domain && unlock.expiresAt > now) {
      mergedUnlocks.set(unlock.domain, unlock);
    }
  }
  for (const unlock of blocking.tempUnlock ?? []) {
    if (unlock?.domain && new Date(unlock.expiresAt).getTime() > now) {
      mergedUnlocks.set(unlock.domain, {
        domain: unlock.domain,
        expiresAt: new Date(unlock.expiresAt).getTime(),
      });
    }
  }
  state.temporaryUnlocks = Array.from(mergedUnlocks.values());
};

const blockingSlice = createSlice({
  name: "blocking",
  initialState,

  reducers: {
    syncTemporaryUnlocks: (state, action) => {
      state.temporaryUnlocks = action.payload ?? [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadBlockingConfig.pending, pending)
      .addCase(loadBlockingConfig.fulfilled, fulfilled)
      .addCase(loadBlockingConfig.rejected, rejected)

      .addCase(createBlockedSite.pending, pending)
      .addCase(createBlockedSite.fulfilled, fulfilled)
      .addCase(createBlockedSite.rejected, rejected)

      .addCase(removeBlockedSite.pending, pending)
      .addCase(removeBlockedSite.fulfilled, fulfilled)
      .addCase(removeBlockedSite.rejected, rejected)

      .addCase(updateBlockingSettings.pending, pending)
      .addCase(updateBlockingSettings.fulfilled, fulfilled)
      .addCase(updateBlockingSettings.rejected, rejected)

      .addCase(addBlockedCategory.pending, pending)
      .addCase(addBlockedCategory.fulfilled, fulfilled)
      .addCase(addBlockedCategory.rejected, rejected)

      .addCase(removeBlockedCategory.pending, pending)
      .addCase(removeBlockedCategory.fulfilled, fulfilled)
      .addCase(removeBlockedCategory.rejected, rejected)
  },
});


export const { syncTemporaryUnlocks } = blockingSlice.actions;

export default blockingSlice.reducer;
