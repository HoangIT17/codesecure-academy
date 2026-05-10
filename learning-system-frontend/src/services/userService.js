import axiosInstance from "./axiosInstance"; 

export const userService = {
  
  getAllUsers: async (params) => {
   
    return await axiosInstance.get("/users", { params });
  },

  /**
   * Lấy chi tiết 1 user theo ID
   */
  getUserById: async (id) => {
    return await axiosInstance.get(`/users/${id}`);
  },

  /**
   * Tạo mới User
   */
  createUser: async (userData) => {
    return await axiosInstance.post("/users", userData);
  },

  /**
   * Cập nhật thông tin User
   */
  updateUser: async (id, userData) => {
    return await axiosInstance.put(`/users/${id}`, userData);
  },

  /**
   * Xóa User
   */
  deleteUser: async (id) => {
    return await axiosInstance.delete(`/users/${id}`);
  },

  importExcel: async (file) => {
    const formData = new FormData();
    formData.append("file", file);
    return await axiosInstance.post("/users/import", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
  },
};

export default userService;