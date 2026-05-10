import axiosInstance from "./axiosInstance"; // Đường dẫn tới file chứa instance của bạn

const EXAM_PATH = "/teacher/exams";

const examService = {
  // 🌟 Lấy danh sách (Phân trang, Keyword, Filter)
    getAll: async (params) => {
        const response = await axiosInstance.get(EXAM_PATH, { params });
        return response.data; // Trả về BaseResponse { status, message, data }
    },

    // 🌟 Xem chi tiết đề thi (Kèm danh sách câu hỏi)
    getDetails: async (examId) => {
        const response = await axiosInstance.get(`${EXAM_PATH}/${examId}`);
        return response.data;
    },

    // 🌟 Tạo đề thi mới cho một lớp học cụ thể
    create: async (classId, data) => {
        const response = await axiosInstance.post(`${EXAM_PATH}/class/${classId}/create`, data);
        return response.data;
    },

    // 🌟 Cập nhật thông tin đề thi
    update: async (examId, data) => {
        const response = await axiosInstance.put(`${EXAM_PATH}/${examId}`, data);
        return response.data;
    },

    // 🌟 Xóa đề thi
    delete: async (examId) => {
        const response = await axiosInstance.delete(`${EXAM_PATH}/${examId}`);
        return response.data;
    },

    // 🌟 Bật/Tắt Lockdown mode (Dùng PatchMapping)
    toggleLockdown: async (examId, status) => {
        const response = await axiosInstance.patch(`${EXAM_PATH}/${examId}/lockdown`, null, {
        params: { status }
        });
        return response.data;
    }
};

export default examService;