import { configureStore } from "@reduxjs/toolkit";
import { authSlice } from "./authSlice";
import { postsSlice } from "./postsSlice";
import { notificationsSlice } from "./notificationsSlice";
import { themeSlice } from "./themeSlice";

export const store = configureStore({
  reducer: {
    auth: authSlice.reducer,
    posts: postsSlice.reducer,
    notifications: notificationsSlice.reducer,
    theme: themeSlice.reducer,
  },
});

// Save the session and the theme in localStorage after every change
store.subscribe(() => {
  const { auth, theme } = store.getState();
  if (auth.token) {
    localStorage.setItem("token", auth.token);
    localStorage.setItem("user", JSON.stringify(auth.user));
  } else {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  }
  localStorage.setItem("theme", theme.mode);
});
