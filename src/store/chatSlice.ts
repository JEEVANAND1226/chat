// store/chatSlice.ts
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

// ----------------------------
// Message Interface
// ----------------------------
export interface Message {
  sender: "user" | "bot";
  text?: string;
  reasoning?: string;
  fileUrl?: string;
  fileName?: string;
}

// ----------------------------
// Chat State Interface
// ----------------------------
export interface ChatState {
  chats: Message[][];
  titles: string[];
  activeChatIndex: number;
  loading: boolean;
}

// ----------------------------
// Initial State
// ----------------------------
const initialState: ChatState = {
  chats: [[]],
  titles: ["Chat 1"],
  activeChatIndex: 0,
  loading: false,
};

// ----------------------------
// chatSlice
// ----------------------------
const chatSlice = createSlice({
  name: "chat",
  initialState,
  reducers: {
    // Create a new Chat
    newChat(state) {
      state.chats.push([]);
      state.titles.push(`Chat ${state.chats.length}`);
      state.activeChatIndex = state.chats.length - 1;
    },

    // Load a Chat by Index
    loadChat(state, action: PayloadAction<number>) {
      state.activeChatIndex = action.payload;
    },

    // Delete a Chat by Index
    deleteChat(state, action: PayloadAction<number>) {
      const idx = action.payload;
      state.chats.splice(idx, 1);
      state.titles.splice(idx, 1);
      state.activeChatIndex = Math.max(0, state.chats.length - 1);
    },

    // Add a Message to a Chat
    addMessage(
      state,
      action: PayloadAction<{ chatIndex: number; message: Message }>
    ) {
      const { chatIndex, message } = action.payload;
      state.chats[chatIndex].push(message);

      // Auto-update chat title with first message text
      if (
        state.chats[chatIndex].length === 1 &&
        state.titles[chatIndex].startsWith("Chat ")
      ) {
        state.titles[chatIndex] = message.text || state.titles[chatIndex];
      }
    },

    // Set Global Loading State
    setLoading(state, action: PayloadAction<boolean>) {
      state.loading = action.payload;
    },

    // Rename Chat Title
    renameChat(
      state,
      action: PayloadAction<{ index: number; newTitle: string }>
    ) {
      const { index, newTitle } = action.payload;
      state.titles[index] = newTitle;
    },

    // --- NEW: Update Reasoning for a Specific Message ---
    updateMessageReasoning(
      state,
      action: PayloadAction<{ chatIndex: number; messageIndex: number; reasoning: string }>
    ) {
      const { chatIndex, messageIndex, reasoning } = action.payload;
      const message = state.chats[chatIndex]?.[messageIndex];
      if (message) {
        message.reasoning = reasoning;
      }
    },
 appendBotMessage(
  state,
  action: PayloadAction<{ chatIndex: number; text: string }>
) {
  const { chatIndex, text } = action.payload;
  const messages = state.chats[chatIndex];
  const lastMsg = messages[messages.length - 1];
  if (lastMsg && lastMsg.sender === "bot") {
    lastMsg.text = (lastMsg.text || "") + text;
  }
}
,

  },
});


// ----------------------------
// Export Actions & Reducer
// ----------------------------
export const {
  newChat,
  loadChat,
  deleteChat,
  addMessage,
  setLoading,
  renameChat,
  appendBotMessage,  
  updateMessageReasoning,  // <-- Exported new action
} = chatSlice.actions;

export default chatSlice.reducer;
