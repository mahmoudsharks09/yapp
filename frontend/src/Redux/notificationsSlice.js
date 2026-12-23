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
    markAllAsRead: (state) => {
      state.items.forEach((item) => {
        item.isRead = true;
      });
      state.unreadCount = 0;
    },
  },
});
