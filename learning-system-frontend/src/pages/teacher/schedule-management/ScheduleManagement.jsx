import React, { useState, useEffect } from 'react';
import ScheduleTable from './components/ScheduleTable';
import scheduleTeacherService from '../../../services/scheduleTeacherService';
const ScheduleManagement = () => {
    const [schedules, setSchedules] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchSchedules = async () => {
            setLoading(true);
            try {
                // Gọi API lấy dữ liệu thô từ Backend
                const response = await scheduleTeacherService.getMySchedules();
                
                // Gán dữ liệu vào state (Tùy theo cấu trúc Backend trả về có bọc trong 'result' hay không)
                const data = response.result || response.data || response;
                setSchedules(data);
                
            } catch (error) {
                console.error("Error when loading the teaching schedule:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchSchedules();
    }, []);

    return (
        <div className="container mt-4">
            <div className="d-flex justify-content-between align-items-center mb-4 border-bottom pb-3">
                <h2 className="fw-bold mb-0 fs-3" style={{ color: '#006D5B' }}>
                    {/* Đã bỏ text-success để icon ăn theo màu xanh thẫm của h2, đổi me-2 thành me-3 cho thoáng */}
                    <i className="fa-solid fa-calendar-days me-3"></i>
                    Teaching Schedule
                </h2>
                
                {/* Thêm một cái Badge cho xịn, nếu không thích Hoàng có thể xóa thẻ span này */}
                <span className="badge bg-light rounded-pill px-3 py-2 shadow-sm border" style={{ color: '#006D5B', borderColor: '#006D5B' }}>
                    <i className="fa-regular fa-clock me-1"></i> Timetable
                </span>
            </div>
            
            <ScheduleTable schedules={schedules} loading={loading} />
        </div>
    );
};

export default ScheduleManagement;