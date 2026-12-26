import { configureStore } from "@reduxjs/toolkit";
import { authSlice } from "./authSlice";
import { postSlice } from "./postSlice";
import { notificationSlice } from "./notificationSlice";
import { themeSlice } from "./themeSlice";

// The store has all the global states of the project
export const store = configureStore({
  reducer: {
    auth: authSlice.reducer,
    posts: postSlice.reducer,
    notifications: notificationSlice.reducer,
    theme: themeSlice.reducer,
  },
});
