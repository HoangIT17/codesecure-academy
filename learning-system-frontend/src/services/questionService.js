import axiosInstance from './axiosInstance';

/**
 * 🌟 ĐỊNH NGHĨA PATH GỐC
 * Vì .env đã có /v1 nên ở đây mình chỉ bắt đầu từ /teacher
 */
const API_BASE = '/teacher/exams/questions';

const questionService = {
    // 🔍 Tìm kiếm/Lấy danh sách câu hỏi (phân trang)
    searchQuestions: (params) => {
        return axiosInstance.get(`${API_BASE}/search`, { params });
    },

    //  Thêm mới câu hỏi
    addQuestion: (data) => {
        return axiosInstance.post(API_BASE, data);
    },

    //  Cập nhật câu hỏi
    updateQuestion: (id, data) => {
        return axiosInstance.put(`${API_BASE}/${id}`, data);
    },

    /**
     * URL: [baseURL]/teacher/exams/questions/{id}
     */
    getQuestionById: (id) => {
        return axiosInstance.get(`${API_BASE}/${id}`);
    },

    //  Xóa câu hỏi
    deleteQuestion: (id) => {
        return axiosInstance.delete(`${API_BASE}/${id}`);
    }
};

export default questionService;