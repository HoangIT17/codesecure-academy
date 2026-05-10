import axiosInstance from "./axiosInstance";

const LESSON_URL = '/lessons';

const courseLessonService = {
    // 1. Lấy danh sách bài học theo Course ID
    // Backend: GET /v1/lessons/course/{courseId}
    getByCourseId: (courseId, params) => {
        return axiosInstance.get(`${LESSON_URL}/course/${courseId}`, { params });
    },

    // 2. Lấy chi tiết một bài học
    // Backend: GET /v1/lessons/{id}
    getById: (id) => {
        return axiosInstance.get(`${LESSON_URL}/${id}`);
    },

    // 3. Thêm bài học mới (Create)
    // Backend: POST /v1/lessons
    create: (data) => {
        return axiosInstance.post(LESSON_URL, data);
    },

    // 4. Cập nhật bài học (Update)
    // Backend: PUT /v1/lessons/{id}
    update: (id, data) => {
        return axiosInstance.put(`${LESSON_URL}/${id}`, data);
    },

    // 5. Xóa bài học (Delete)
    // Backend: DELETE /v1/lessons/{id}
    delete: (id) => {
        return axiosInstance.delete(`${LESSON_URL}/${id}`);
    },

    // --- ✅ NGHIỆP VỤ ĐẶC BIỆT: HOÀN THÀNH & VERIFY ---

    // 6. Hoàn thành bài học (Kích hoạt ký RSA ở bài cuối)
    // Backend: POST /v1/lessons/{id}/complete?userId=...
    complete: (lessonId, userId) => {
        return axiosInstance.post(`${LESSON_URL}/${lessonId}/complete`, null, {
            params: { userId }
        });
    },

    // 7. Xác minh chứng chỉ (Verify RSA)
    // Backend: POST /v1/lessons/verify-certificate (Gửi JSON Body)
    verifyCertificate: (verifyData) => {
        // verifyData: { userId, courseId, signature }
        return axiosInstance.post(`${LESSON_URL}/verify-certificate`, verifyData);
    },

    updateWithFile: (id, formData) => {
    return axiosInstance.put(`/lessons/${id}`, formData, {
        headers: {
            'Content-Type': 'multipart/form-data'
        }
    });
}
};

export default courseLessonService;