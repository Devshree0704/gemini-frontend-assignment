import { configureStore } from "@reduxjs/toolkit";
import chatSlice from "./chatSlice";
import chatRoomSlice from "./chatRoomSlice";

export const store = configureStore({
  reducer: {
    chat: chatSlice,
    chatRoom: chatRoomSlice,
  },
});
