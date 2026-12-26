import { createSlice } from "@reduxjs/toolkit";

// Redux loses its data when we refresh the page, but localStorage doesn't.
// So the initial state comes from localStorage.
// (localStorage saves strings only, so JSON.parse changes it to an object)
const authState = {
  token: localStorage.getItem("token"),
  user: JSON.parse(localStorage.getItem("user")),
};

export const authSlice = createSlice({
  name: "auth",
  initialState: authState,
  reducers: {
    // action.payload is the data that we send with dispatch
    login: (state, action) => {
      state.token = action.payload.token;
      state.user = action.payload.user;
      localStorage.setItem("token", action.payload.token);
      localStorage.setItem("user", JSON.stringify(action.payload.user));
    },
    // after the user edits his profile
    updateUser: (state, action) => {
      state.user = action.payload;
      localStorage.setItem("user", JSON.stringify(action.payload));
    },
  },
});
