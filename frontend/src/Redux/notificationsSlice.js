import { createSlice } from "@reduxjs/toolkit";

const notificationsState = {
  items: [],
  unreadCount: 0,
};

export const notificationsSlice = createSlice({
  name: "notifications",
  initialState: notificationsState,
  reducers: {
    setNotifications: (state, action) => {
      state.items = action.payload.notifications;
      state.unreadCount = action.payload.unreadCount;
    },
    markAsRead: (state, action) => {
      const item = state.items.find((el) => el._id === action.payload);
      if (item && !item.isRead) {
        item.isRead = true;
        state.unreadCount--;
      }
    },
    // A person can have more than one notification in the list
    setFollowing: (state, action) => {
      state.items.forEach((item) => {
        if (item.type === "follow" && item.sender._id === action.payload) item.isFollowing = true;
      });
    },
    markAllAsRead: (state) => {
      state.items.forEach((item) => {
        item.isRead = true;
      });
      state.unreadCount = 0;
    },
  },
});
