
// store/store.ts

import { configureStore } from "@reduxjs/toolkit";
import chatReducer from "./chatSlice";
import userReducer from "./userSlice";
import sidebarReducer from "./sidebarSlice";

export const store = configureStore({
  reducer: {
    chat: chatReducer,
    user: userReducer,
    sidebar: sidebarReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
