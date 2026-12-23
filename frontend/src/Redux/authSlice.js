import { createSlice } from "@reduxjs/toolkit";

const authState = {
  token: localStorage.getItem("token"),
  user: JSON.parse(localStorage.getItem("user")),
};

export const authSlice = createSlice({
  name: "auth",
  initialState: authState,
  reducers: {
    login: (state, action) => {
      state.token = action.payload.token;
      state.user = action.payload.user;
    },
    updateUser: (state, action) => {
      state.user = action.payload;
    },
    logout: (state) => {
      state.token = null;
      state.user = null;
    },
  },
});
