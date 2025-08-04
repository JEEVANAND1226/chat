
// store/sidebarSlice.ts

import { createSlice } from "@reduxjs/toolkit";

interface SidebarState {
  isDarkMode: boolean;
  isHelpOpen: boolean;
  isFeedbackOpen: boolean;
}

const initialState: SidebarState = {
  isDarkMode: false,
  isHelpOpen: false,
  isFeedbackOpen: false,
};

const sidebarSlice = createSlice({
  name: "sidebar",
  initialState,
  reducers: {
    toggleTheme(state) {
      state.isDarkMode = !state.isDarkMode;
    },
    openHelp(state) {
      state.isHelpOpen = true;
    },
    closeHelp(state) {
      state.isHelpOpen = false;
    },
    openFeedback(state) {
      state.isFeedbackOpen = true;
    },
    closeFeedback(state) {
      state.isFeedbackOpen = false;
    },
  },
});

export const {
  toggleTheme,
  openHelp,
  closeHelp,
  openFeedback,
  closeFeedback,
} = sidebarSlice.actions;

export default sidebarSlice.reducer;
