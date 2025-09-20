import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  selectedUser: null,
};

const chatRoomSlice = createSlice({
  name: "chatRoom",
  initialState,
  reducers: {
    addSelectedUser(state, action) {
      state.selectedUser = action.payload;
    },
  },
});

export const { addSelectedUser } = chatRoomSlice.actions;
export default chatRoomSlice.reducer;
