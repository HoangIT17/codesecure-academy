import axiosInstance from "./axiosInstance";

const CLASSROOM_URL = '/class-rooms';

const classRoomService = {
    // 1. Lấy danh sách lớp (đã có của Hoàng)
    getAll: (params) => {
        return axiosInstance.get(CLASSROOM_URL, { params });
    },

    getById: (id) => {
        return axiosInstance.get(`${CLASSROOM_URL}/${id}`);
    },

    create: (data) => {
        return axiosInstance.post(CLASSROOM_URL, data);
    },

    update: (id, data) => {
        return axiosInstance.put(`${CLASSROOM_URL}/${id}`, data);
    },

    delete: (id) => {
        return axiosInstance.delete(`${CLASSROOM_URL}/${id}`);
    },

    // --- ✅ BỔ SUNG: QUẢN LÝ HỌC VIÊN TRONG LỚP ---

    // 2. Lấy danh sách học viên (Có phân trang, search, filter status)
    getStudents: (classId, params) => {
        // params: page, size, keyword, status
        return axiosInstance.get(`${CLASSROOM_URL}/${classId}/students`, { params });
    },

    // 3. Thêm học viên vào lớp (Enroll)
    // Lưu ý: data ở đây chính là studentId (một con số thuần túy)
    addStudent: (classId, studentId) => {
        return axiosInstance.post(`${CLASSROOM_URL}/${classId}/students`, studentId, {
            headers: {
                'Content-Type': 'application/json'
            }
        });
    },

    // 4. Xóa học viên khỏi lớp (Unenroll)
    removeStudent: (classId, studentId) => {
        return axiosInstance.delete(`${CLASSROOM_URL}/${classId}/students/${studentId}`);
    }
};

export default classRoomService;