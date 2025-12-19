import { createSlice } from "@reduxjs/toolkit";
import {
  deleteUserThunk,
  getAllUsersPaginatedThunk,
  getAllUsersThunk,
  getUserThunk,
  loginThunk,
  registerThunk,
  updateUserThunk,
} from "./authThunk";

const initialState = {
  loading: false,
  user: null,
  error: null,
  token: localStorage.getItem("loginToken") || null,
  users: [],
  totalUsers: [],
  totalRecords: 0,
  isFetched: false,
  isDashboardFetched: false,
};

const authSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.users = [];
      localStorage.removeItem("loginToken");
      localStorage.removeItem("loggedInUser");
    },
    resetUser: (state) => {
      state.user = null;
    },
    flagInvert: (state) => {
      state.isFetched = false;
    },
  },
  extraReducers: (builder) => {
    builder
      // Register
      .addCase(registerThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.error = null;
      })
      .addCase(registerThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Login
      .addCase(loginThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.user = action.payload;
        state.token = action.payload.token;
      })
      .addCase(loginThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Get All Users
      .addCase(getAllUsersThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getAllUsersThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.totalUsers = action.payload.data || [];
        state.totalRecords = action.payload.totalRecords || 0;
        state.isDashboardFetched = true;
      })
      .addCase(getAllUsersThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Get All Users paginated of users component
      .addCase(getAllUsersPaginatedThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getAllUsersPaginatedThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.users = action.payload.data || [];
        state.totalRecords = action.payload.totalRecords || 0;
        state.isFetched = true;
      })
      .addCase(getAllUsersPaginatedThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Get user
      .addCase(getUserThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getUserThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.user = action.payload.user;
      })
      .addCase(getUserThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      //Update user
      .addCase(updateUserThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateUserThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        const updated = action.payload.data;
        state.user = updated;
        const index = state.users.findIndex((user) => user._id === updated._id);
        if (index !== -1) state.users[index] = updated;
      })
      .addCase(updateUserThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      //Delete user
      .addCase(deleteUserThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteUserThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.user = action.payload.user;
      })
      .addCase(deleteUserThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { logout, resetUser, flagInvert } = authSlice.actions;
export default authSlice.reducer;
