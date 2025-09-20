import { createSlice } from "@reduxjs/toolkit";

const initialState = [
  {
    id: Date.now(),
    user: "User1",
    chats: [
      {
        id: Date.now(),
        type: "text",
        prompt: "Where are you now?",
      },
    ],
  },
];

const chatSlice = createSlice({
  name: "chats",
  initialState,
  reducers: {
    addChat(state, action) {
      state.unshift(action.payload);
    },
    removeChat(state, action) {
      return state.filter((el) => el.id !== action.payload);
    },
    continueChat(state, action) {
      return (state = action.payload);
    },
  },
});

export const { addChat, removeChat, continueChat } = chatSlice.actions;
export default chatSlice.reducer;
