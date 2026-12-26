import { createSlice } from "@reduxjs/toolkit";

const postState = {
  items: [], // the posts that are on the screen now
};

export const postSlice = createSlice({
  name: "posts",
  initialState: postState,
  reducers: {
    // replace all the posts
    setPosts: (state, action) => {
      state.items = action.payload;
    },
    // add more posts at the end (the "Load more" button)
    addPosts: (state, action) => {
      // a new post can push an old one to the next page,
      // so I remove the posts that I already have
      const newPosts = action.payload.filter(
        (post) => !state.items.find((item) => item._id === post._id)
      );
      state.items = [...state.items, ...newPosts];
    },
    // add my new post at the top
    addPost: (state, action) => {
      state.items = [action.payload, ...state.items];
    },
    // after editing a post
    updatePost: (state, action) => {
      state.items = state.items.map((post) =>
        post._id === action.payload._id ? action.payload : post
      );
    },
    removePost: (state, action) => {
      state.items = state.items.filter((post) => post._id !== action.payload);
    },
    // like or unlike in the UI
    toggleLike: (state, action) => {
      const { postId, userId } = action.payload;
      const post = state.items.find((item) => item._id === postId);
      if (!post) {
        return;
      }
      if (post.likes.includes(userId)) {
        post.likes = post.likes.filter((id) => id !== userId);
      } else {
        post.likes = [...post.likes, userId];
      }
    },
    // increase the comments number by 1
    commentAdded: (state, action) => {
      const post = state.items.find((item) => item._id === action.payload);
      if (post) {
        post.commentsCount++;
      }
    },
  },
});
