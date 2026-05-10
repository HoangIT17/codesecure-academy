// src/services/shoppingService.js
import axiosInstance from "./axiosInstance";

const shoppingService = {
    // 🛒 Lấy danh sách khóa học (Dùng cho trang Shop)
    // Đường dẫn thực tế sẽ là: BaseURL + "/shopping/courses"
    getAvailableCourses: (studentId) => {
        return axiosInstance.get('/shopping/courses', {
            params: { studentId }
        });
    },

    // 💳 Khởi tạo thanh toán VNPay
    // Path: /shopping/pay
    initiatePayment: (courseId, studentId) => {
        return axiosInstance.post('/shopping/pay', null, {
            params: { courseId, studentId }
        });
    }
};

export default shoppingService;