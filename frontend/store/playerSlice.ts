import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

/**
 * Watching happens on Facebook for now, so the player only remembers which
 * episodes were opened. An on-site player can extend this slice later.
 */
interface PlayerState {
  currentSlug: string | null;
  watchedSlugs: string[];
}

const initialState: PlayerState = { currentSlug: null, watchedSlugs: [] };

const playerSlice = createSlice({
  name: "player",
  initialState,
  reducers: {
    watchEpisode(state, action: PayloadAction<string>) {
      state.currentSlug = action.payload;
      if (!state.watchedSlugs.includes(action.payload)) {
        state.watchedSlugs.push(action.payload);
      }
    },
    restoreWatched(state, action: PayloadAction<string[]>) {
      state.watchedSlugs = action.payload;
    },
  },
});

export const { watchEpisode, restoreWatched } = playerSlice.actions;
export default playerSlice.reducer;
