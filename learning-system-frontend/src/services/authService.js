import api from "./axiosInstance";

const authService = {
  login: (data) => api.post("/auth/login", data),

  logout: async () => {
    try {
      // Interceptor will handle token refresh and retry
      await api.post("/auth/logout"); 
    } finally {
      // Delete tokens from local storage and redirect to login page
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
      localStorage.removeItem("user");
      window.location.href = "/login";
    }
  },

  changePassword: (data) => api.post("/auth/change-password", data),
  
  forgotPassword: (data) => api.post("/auth/forgot-password", data),
  
  resetPassword: (data) => api.post("/auth/reset-password", data),

  // keep first login if you want to test first login flow, otherwise remove it
  firstLogin: (username, data) => 
    api.post(`/auth/first-login?username=${username}`, data),
};

export default authService;