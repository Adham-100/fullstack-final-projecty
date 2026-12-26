import { createSlice } from "@reduxjs/toolkit";

// if there is nothing saved in localStorage, start with light
const themeState = {
  mode: localStorage.getItem("theme") || "light",
};

export const themeSlice = createSlice({
  name: "theme",
  initialState: themeState,
  reducers: {
    toggleTheme: (state) => {
      state.mode = state.mode === "light" ? "dark" : "light";
      localStorage.setItem("theme", state.mode); // stays after refresh
    },
  },
});
