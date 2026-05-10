import axios from "axios";
import tokenUtils from "../utils/tokenUtils";

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:8080",
  timeout: 30000,
  headers: {
    "Content-Type": "application/json",
  },
});

// ==========================================
// 1. REQUEST INTERCEPTOR: Xử lý trước khi gửi
// ==========================================
axiosInstance.interceptors.request.use(
  (config) => {
    const token = tokenUtils.getAccessToken();
    
    // 🛡️ Chỉ đính kèm nếu token là chuỗi hợp lệ (Không phải rỗng, null, undefined)
    if (token && token !== "null" && token !== "undefined" && token.trim() !== "") {
      config.headers.Authorization = `Bearer ${token}`;
    } else {
      delete config.headers.Authorization; // Dọn dẹp header nếu không có token
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ==========================================
// 2. RESPONSE INTERCEPTOR: Xử lý khi nhận Data
// ==========================================
axiosInstance.interceptors.response.use(
  (response) => {
    // Trả về thẳng data để các Service dùng cho tiện
    return response.data;
  },
  async (error) => {
    const originalRequest = error.config;

    // --- A. Xử lý 403 (Sai quyền, bị cấm) ---
    if (error.response?.status === 403) {
      console.error("LMS_AUTH_ERROR: Quyền truy cập bị từ chối (403).");
      // Gợi ý: Có thể dùng react-toastify ở đây để hiện thông báo đỏ cho người dùng
      return Promise.reject(error);
    }

    // --- B. Xử lý 401 (Token hết hạn / Không hợp lệ) ---
    if (error.response?.status === 401 && !originalRequest._retry) {
      // Bỏ qua vòng lặp vô hạn nếu chính API auth bị 401
      if (originalRequest.url?.includes("/auth/")) {
        return Promise.reject(error);
      }

      originalRequest._retry = true; // Đánh dấu đã thử refresh

      try {
        const refreshToken = tokenUtils.getRefreshToken();
        
        if (!refreshToken || refreshToken === "null" || refreshToken === "undefined") {
          throw new Error("Không tìm thấy Refresh Token");
        }

        // Gọi API cấp lại Token (Dùng axios gốc để không dính interceptor này)
        const refreshResponse = await axios.post(
          `${axiosInstance.defaults.baseURL}/v1/auth/refresh-token`,
          { refreshToken }
        );

        // 🛡️ FIX AN TOÀN: Bắt dữ liệu linh hoạt đề phòng Backend bọc trong 'result' hoặc trả trực tiếp
        const newAccessToken = refreshResponse.data?.result?.accessToken || refreshResponse.data?.accessToken;
        const newRefreshToken = refreshResponse.data?.result?.refreshToken || refreshResponse.data?.refreshToken;

        if (!newAccessToken) {
          throw new Error("Backend không trả về Access Token mới");
        }

        // ✅ Cập nhật Storage
        tokenUtils.setTokens(newAccessToken, newRefreshToken || refreshToken);

        // ✅ Cập nhật Header và gọi lại Request ban đầu
        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
        return axiosInstance(originalRequest);

      } catch (refreshError) {
        // Đứt gánh (Refresh Token cũng tèo) -> Đuổi ra trang Login
        console.warn("LMS_AUTH: Phiên đăng nhập hết hạn. Đang đăng xuất...");
        tokenUtils.clearTokens();
        // localStorage.removeItem("user"); // Mở comment nếu bạn có lưu thông tin user
        window.location.href = "/login";
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;