import axiosInstance from './axiosInstance';

// Vì trong .env đã có /v1, nên ở đây mình CHỈ ghi phần đuôi còn lại thôi
const API_BASE = '/teacher/materials';

const materialService = {
    // 1. Lấy danh sách tài liệu theo lớp
    getMaterialsByClass: (classId) => {
        return axiosInstance.get(`${API_BASE}/class/${classId}`);
    },

    // 2. Xem chi tiết tài liệu
    getById: (id) => {
        return axiosInstance.get(`${API_BASE}/${id}`);
    },

    // 3. Thêm mới tài liệu
    addMaterial: (classId, formData) => {
        // Axios sẽ tự nối: BaseURL (có /v1) + /teacher/materials/...
        return axiosInstance.post(`${API_BASE}/class/${classId}`, formData, {
            headers: { 
                'Content-Type': 'multipart/form-data' 
            }
        });
    },

    // 4. Cập nhật tài liệu
    updateMaterial: (id, formData) => {
        return axiosInstance.put(`${API_BASE}/${id}`, formData, {
            headers: { 
                'Content-Type': 'multipart/form-data' 
            }
        });
    },

    // 5. Xóa tài liệu
    deleteMaterial: (id) => {
        return axiosInstance.delete(`${API_BASE}/${id}`);
    }
};

export default materialService;