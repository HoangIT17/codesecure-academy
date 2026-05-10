import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const attendanceService = {
    // 1. Lấy khung lịch dạy của tôi
    getMySchedules: async () => {
        const token = localStorage.getItem('accessToken');
        
        // Nếu không có token, không gọi API để đỡ tốn tài nguyên và bị lỗi 401
        if (!token) return { data: [] };

        return await axios.get(`${API_BASE_URL}/teacher/schedules/my-schedules`, {
            headers: { 'Authorization': `Bearer ${token}` }
        }).then(res => res.data);
    },

    // 2. Lấy danh sách SV
    getAttendanceHistory: async (scheduleId, date) => {
        const token = localStorage.getItem('accessToken');
        if (!token || !scheduleId || isNaN(scheduleId)) return { data: [] };

        return await axios.get(`${API_BASE_URL}/teacher/attendance/history`, {
            params: { scheduleId: parseInt(scheduleId), date },
            headers: { 'Authorization': `Bearer ${token}` }
        }).then(res => res.data);
    },

    // 3. Gửi điểm danh
    submitAttendance: async (payload) => {
        const token = localStorage.getItem('accessToken');
        return await axios.post(`${API_BASE_URL}/teacher/attendance/submit`, payload, {
            headers: { 'Authorization': `Bearer ${token}` }
        }).then(res => res.data);
    }
};

export default attendanceService;