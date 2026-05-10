import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import authService from "../../services/authService";
import tokenUtils from "../../utils/tokenUtils";

const getInitialUser = () => {
    const savedUser = localStorage.getItem("user");
    try {
        return savedUser ? JSON.parse(savedUser) : null;
    } catch (error) {
        console.error("Failed to parse user from localStorage:", error);
        return null;
    }
};

export const loginThunk = createAsyncThunk(
  "auth/login",
  async ({ username, password }, { rejectWithValue }) => {
    try {
      const response = await authService.login({ username, password });
      
      
      const userData = response.data.data || response.data; 

      if (userData.token) localStorage.setItem("token", userData.token);
      if (userData.fullName) localStorage.setItem("fullName", userData.fullName);
      if (userData.role) localStorage.setItem("role", userData.role);
      if (userData.email) localStorage.setItem("email", userData.email);

      return response.data; 
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Login failed");
    }
  }
);

// REFRESH TOKEN THUNK
export const refreshTokenThunk = createAsyncThunk(
  "auth/refreshToken",
  async (_, { rejectWithValue }) => {
    try {
      const refreshToken = tokenUtils.getRefreshToken();
      const response = await authService.refreshToken({ refreshToken });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Token refresh failed");
    }
  }
);

// LOGOUT THUNK
export const logoutThunk = createAsyncThunk(
  "auth/logout",
  async () => {
    try {
      const accessToken = tokenUtils.getAccessToken();
      if (accessToken) {
        await authService.logout(accessToken);
      }
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      // ✅ Xóa sạch token và user thông tin khi logout
      tokenUtils.clearTokens();
      localStorage.removeItem("user");
    }
  }
);

// FIRST LOGIN THUNK
export const firstLoginThunk = createAsyncThunk(
  "auth/firstLogin",
  async ({ newPassword, confirmPassword }, { getState, rejectWithValue }) => {
    try {
      const { auth } = getState();
      const response = await authService.firstLogin(
        auth.user?.username,
        { newPassword, confirmPassword }
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "First login failed");
    }
  }
);

// SLICE
const authSlice = createSlice({
  name: "auth",
  initialState: {
    // ✅ Hồi phục dữ liệu khi F5
    user: getInitialUser(),
    accessToken: tokenUtils.getAccessToken(),
    refreshToken: tokenUtils.getRefreshToken(),
    isAuthenticated: !!tokenUtils.getAccessToken(), 
    loading: false,
    error: null,
  },
  reducers: {
    setUser: (state, action) => {
      state.user = action.payload;
      state.isAuthenticated = true;
      // ✅ Cập nhật cả localStorage khi dùng setUser
      localStorage.setItem("user", JSON.stringify(action.payload));
    },
    clearError: (state) => {
      state.error = null;
    },
    resetAuth: (state) => {
      state.user = null;
      state.accessToken = null;
      state.refreshToken = null;
      state.isAuthenticated = false;
      state.loading = false;
      state.error = null;
      tokenUtils.clearTokens();
      localStorage.removeItem("user");
    },
  },
  extraReducers: (builder) => {
    builder
      // LOGIN
      .addCase(loginThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.isAuthenticated = true;
        state.accessToken = action.payload.accessToken;
        state.refreshToken = action.payload.refreshToken;
        
        const userData = {
          id: action.payload.userId,
          username: action.payload.username,
          email: action.payload.email,
          fullName: action.payload.fullName,
          role: action.payload.role,
          isFirstLogin: action.payload.isFirstLogin,
        };
        
        state.user = userData;

        // ✅ Lưu vào localStorage vĩnh viễn
        tokenUtils.setTokens(action.payload.accessToken, action.payload.refreshToken);
        localStorage.setItem("user", JSON.stringify(userData));
      })
      .addCase(loginThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      
      // FIRST LOGIN
      .addCase(firstLoginThunk.fulfilled, (state) => {
        if (state.user) {
          state.user.isFirstLogin = false;
          localStorage.setItem("user", JSON.stringify(state.user));
        }
      })
      
      // REFRESH TOKEN
      .addCase(refreshTokenThunk.fulfilled, (state, action) => {
        state.accessToken = action.payload.accessToken;
        state.refreshToken = action.payload.refreshToken;
        tokenUtils.setTokens(action.payload.accessToken, action.payload.refreshToken);
      })
      
      // LOGOUT
      .addCase(logoutThunk.fulfilled, (state) => {
        state.user = null;
        state.accessToken = null;
        state.refreshToken = null;
        state.isAuthenticated = false;
        state.loading = false;
        state.error = null;
      });
  },
});

export const { setUser, clearError, resetAuth } = authSlice.actions;
export default authSlice.reducer;