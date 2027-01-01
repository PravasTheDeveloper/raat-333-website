import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { EpisodeFilter } from "@/lib/types";

/** How many cards /episodes shows at first, and adds with each "show more". */
export const EPISODES_PER_STEP = 12;

interface EpisodesState {
  filter: EpisodeFilter;
  visibleCount: number;
  /** Kept after closing so the dialog can animate out with its content. */
  activeSlug: string | null;
  dialogOpen: boolean;
}

const initialState: EpisodesState = {
  filter: "all",
  visibleCount: EPISODES_PER_STEP,
  activeSlug: null,
  dialogOpen: false,
};

const episodesSlice = createSlice({
  name: "episodes",
  initialState,
  reducers: {
    setFilter(state, action: PayloadAction<EpisodeFilter>) {
      state.filter = action.payload;
      state.visibleCount = EPISODES_PER_STEP;
    },
    showMoreEpisodes(state) {
      state.visibleCount += EPISODES_PER_STEP;
    },
    openEpisode(state, action: PayloadAction<string>) {
      state.activeSlug = action.payload;
      state.dialogOpen = true;
    },
    closeEpisode(state) {
      state.dialogOpen = false;
    },
  },
});

export const { setFilter, showMoreEpisodes, openEpisode, closeEpisode } = episodesSlice.actions;
export default episodesSlice.reducer;
