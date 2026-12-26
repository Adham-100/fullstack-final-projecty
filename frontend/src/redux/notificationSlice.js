import { createSlice } from "@reduxjs/toolkit";

const notificationState = {
  items: [],
  unread: 0, // the number inside the red badge
};

export const notificationSlice = createSlice({
  name: "notifications",
  initialState: notificationState,
  reducers: {
    setNotifications: (state, action) => {
      state.items = action.payload.notifications;
      state.unread = action.payload.unread;
    },
    readOne: (state, action) => {
      const item = state.items.find((el) => el._id === action.payload);
      if (item && !item.read) {
        item.read = true;
        state.unread--;
      }
    },
    readAll: (state) => {
      state.items = state.items.map((item) => ({ ...item, read: true }));
      state.unread = 0;
    },
  },
});
