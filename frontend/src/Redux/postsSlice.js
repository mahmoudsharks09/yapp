import { createSlice } from "@reduxjs/toolkit";

// The posts of the page that is open now (home, profile, search or single post)
const postsState = {
  items: [],
};

export const postsSlice = createSlice({
  name: "posts",
  initialState: postsState,
  reducers: {
    setPosts: (state, action) => {
      state.items = action.payload;
    },
    // "Load more": skip the posts that are already on the page
    addMorePosts: (state, action) => {
      const newPosts = action.payload.filter(
        (post) => !state.items.some((item) => item._id === post._id),
      );
      state.items.push(...newPosts);
    },
    addPost: (state, action) => {
      state.items.unshift(action.payload);
    },
    updatePost: (state, action) => {
      state.items = state.items.map((post) =>
        post._id === action.payload._id ? action.payload : post,
      );
    },
    deletePost: (state, action) => {
      state.items = state.items.filter((post) => post._id !== action.payload);
    },
    toggleLike: (state, action) => {
      const { postId, userId } = action.payload;
      const post = state.items.find((item) => item._id === postId);
      if (!post) return;
      if (post.likes.includes(userId)) {
        post.likes = post.likes.filter((id) => id !== userId);
      } else {
        post.likes.push(userId);
      }
    },
    increaseComments: (state, action) => {
      const post = state.items.find((item) => item._id === action.payload);
      if (post) post.commentsCount++;
    },
  },
});
