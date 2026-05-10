import axiosInstance from "./axiosInstance";

const COURSE_URL = '/courses';

const courseService = {
    // Lấy danh sách kèm Search, Filter, Pagination
    // params có thể chứa: keyword, status, minPrice, maxPrice, page, size, sortBy, direction
    getAllCourses: (params) => {
        return axiosInstance.get(COURSE_URL, { params });
    },

    // Lấy chi tiết 1 khóa học
    getCourseById: (id) => {
        return axiosInstance.get(`${COURSE_URL}/${id}`);
    },
    // Admin tạo khóa học mới
    createCourse: (formData) => {
        return axiosInstance.post(COURSE_URL, formData, {
            headers: { 'Content-Type': 'multipart/form-data' } 
        });
    },

    // Admin cập nhật khóa học
    updateCourse: (id, formData) => {
        return axiosInstance.put(`${COURSE_URL}/${id}`, formData, {
            headers: { 'Content-Type': 'multipart/form-data' } 
        });
    },

    // Admin xóa khóa học
    deleteCourse: (id) => {
        return axiosInstance.delete(`${COURSE_URL}/${id}`);
    },

    uploadThumbnail: (file) => {
        const formData = new FormData();
        formData.append('file', file); 
        return axiosInstance.post(`${COURSE_URL}/upload`, formData, {
            headers: { 'Content-Type': 'multipart/form-data' }
        });
    }
};

export default courseService;