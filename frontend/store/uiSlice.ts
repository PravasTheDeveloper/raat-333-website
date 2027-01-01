import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface UiState {
  mobileMenuOpen: boolean;
  /** null = the first character in the list */
  selectedCharacterId: string | null;
}

const initialState: UiState = {
  mobileMenuOpen: false,
  selectedCharacterId: null,
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    setMobileMenuOpen(state, action: PayloadAction<boolean>) {
      state.mobileMenuOpen = action.payload;
    },
    selectCharacter(state, action: PayloadAction<string>) {
      state.selectedCharacterId = action.payload;
    },
  },
});

export const { setMobileMenuOpen, selectCharacter } = uiSlice.actions;
export default uiSlice.reducer;
