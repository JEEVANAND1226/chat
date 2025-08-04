
// store/chatSlice.ts

import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface Message {
  thinkText: any;
  reasoning: string | undefined;
  sender: "user" | "bot";
  text?: string;
  fileUrl?: string;
  fileName?: string;
}

export interface ChatState {
  chats: Message[][];
  titles: string[];
  activeChatIndex: number;
  loading: boolean;
}

const initialState: ChatState = {
  chats: [[]],
  titles: ["Chat 1"],
  activeChatIndex: 0,
  loading: false,
};

const chatSlice = createSlice({
  name: "chat",
  initialState,
  reducers: {
    newChat(state) {
      state.chats.push([]);
      state.titles.push(`Chat ${state.chats.length}`);
      state.activeChatIndex = state.chats.length - 1;
    },
    loadChat(state, action: PayloadAction<number>) {
      state.activeChatIndex = action.payload;
    },
    deleteChat(state, action: PayloadAction<number>) {
      const idx = action.payload;
      state.chats.splice(idx, 1);
      state.titles.splice(idx, 1);
      state.activeChatIndex = Math.max(0, state.chats.length - 1);
    },
    addMessage(
      state,
      action: PayloadAction<{ chatIndex: number; message: Message }>
    ) {
      const { chatIndex, message } = action.payload;
      state.chats[chatIndex].push(message);
      // If it's the first message and title wasn't manually renamed:
      if (
        state.chats[chatIndex].length === 1 &&
        state.titles[chatIndex].startsWith("Chat ")
      ) {
        state.titles[chatIndex] = message.text || state.titles[chatIndex];
      }
    },
    setLoading(state, action: PayloadAction<boolean>) {
      state.loading = action.payload;
    },
    renameChat(
      state,
      action: PayloadAction<{ index: number; newTitle: string }>
    ) {
      const { index, newTitle } = action.payload;
      state.titles[index] = newTitle;
    },
  },
});

export const {
  newChat,
  loadChat,
  deleteChat,
  addMessage,
  setLoading,
  renameChat,
} = chatSlice.actions;

export default chatSlice.reducer;



