const ACCESS_TOKEN_KEY = "accessToken";
const REFRESH_TOKEN_KEY = "refreshToken";

export const getAccessToken = () => {
  const token = localStorage.getItem(ACCESS_TOKEN_KEY);
  // 🛡️ Kiểm tra nếu token là null thật hoặc là chuỗi "null"/"undefined" do lỗi logic lưu trữ
  if (!token || token === "null" || token === "undefined") {
    return null;
  }
  return token;
};

export const getRefreshToken = () => {
  const token = localStorage.getItem(REFRESH_TOKEN_KEY);
  if (!token || token === "null" || token === "undefined") {
    return null;
  }
  return token;
};

export const setTokens = (accessToken, refreshToken) => {
  // Đảm bảo chỉ set khi giá trị thực sự tồn tại và không phải null
  if (accessToken && accessToken !== "null") {
    localStorage.setItem(ACCESS_TOKEN_KEY, accessToken);
  }
  if (refreshToken && refreshToken !== "null") {
    localStorage.setItem(REFRESH_TOKEN_KEY, refreshToken);
  }
};

export const clearTokens = () => {
  localStorage.removeItem(ACCESS_TOKEN_KEY);
  localStorage.removeItem(REFRESH_TOKEN_KEY);
};

export const isAuthenticated = () => {
  return !!getAccessToken(); // Bây giờ cái này sẽ trả về false chuẩn xác nếu token là "null"
};

const tokenUtils = {
  getAccessToken,
  getRefreshToken,
  setTokens,
  clearTokens,
  isAuthenticated,
};

export default tokenUtils;