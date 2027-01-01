import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { EpisodeFilter } from "@/lib/types";

interface EpisodesState {
  filter: EpisodeFilter;
  /** Kept after closing so the dialog can animate out with its content. */
  activeSlug: string | null;
  dialogOpen: boolean;
}

const initialState: EpisodesState = {
  filter: "all",
  activeSlug: null,
  dialogOpen: false,
};

const episodesSlice = createSlice({
  name: "episodes",
  initialState,
  reducers: {
    setFilter(state, action: PayloadAction<EpisodeFilter>) {
      state.filter = action.payload;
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

export const { setFilter, openEpisode, closeEpisode } = episodesSlice.actions;
export default episodesSlice.reducer;
