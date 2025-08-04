
// store/userSlice.ts

import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface UserState {
  username: string | null;
  isProfileOpen: boolean;
}

const initialState: UserState = {
  username: null,
  isProfileOpen: false,
};

export const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setUsername(state, action: PayloadAction<string>) {
      state.username = action.payload;
    },
    clearUsername(state) {
      state.username = null;
    },
    openProfile(state) {
      state.isProfileOpen = true;
    },
    closeProfile(state) {
      state.isProfileOpen = false;
    },
  },
});

export const { setUsername, clearUsername, openProfile, closeProfile } = userSlice.actions;
export default userSlice.reducer;
