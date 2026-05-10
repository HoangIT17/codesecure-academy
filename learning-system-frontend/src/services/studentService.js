import axiosInstance from "./axiosInstance"; // Đường dẫn tới file chứa axios.create của bạn

export const studentService = {
    // Lấy danh sách lớp đã tham gia
    getJoinedClasses: () => axiosInstance.get("/student/classrooms/joined"),
    
    // Lấy lịch học cá nhân
    getStudentSchedule: () => axiosInstance.get("/student/schedules/my-schedule"),
};