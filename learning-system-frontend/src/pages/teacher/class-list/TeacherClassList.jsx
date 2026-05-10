import React, { useState, useEffect } from 'react';
import ClassCard from './components/ClassCard';
// Nhớ đổi đường dẫn service cho đúng với folder của bạn
import attendanceService from '../../../services/attendanceService'; 

const TeacherClassList = () => {
    const [classes, setClasses] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchClasses = async () => {
            try {
                setLoading(true);
                // Gọi API lấy lịch dạy của giáo viên hiện tại
                const res = await attendanceService.getMySchedules();
                const rawData = res.data || [];

                // 🌟 LỌC LỚP TRÙNG LẶP: 1 lớp có nhiều lịch dạy, ta chỉ lấy 1 card cho 1 lớp
                // Lưu ý: Đảm bảo Backend DTO của bạn có trả về `classId` nhé!
                const uniqueClasses = rawData.reduce((acc, current) => {
                    const x = acc.find(item => item.className === current.className);
                    if (!x) {
                        return acc.concat([current]);
                    } else {
                        return acc;
                    }
                }, []);

                setClasses(uniqueClasses);
            } catch (error) {
                console.error("LMS_LOG: Lỗi tải danh sách lớp:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchClasses();
    }, []);

    return (
        <div className="container py-4">
            <div className="mb-4 pb-3 border-bottom">
                <h2 className="fw-bold fs-3 mb-1" style={{ color: '#065f46' }}>
                    <i className="fa-solid fa-chalkboard-user me-3"></i> Class Management
                </h2>
                <p className="text-muted mb-0">Select a class to manage messages, attendance, and materials.</p>
            </div>

            {loading ? (
                <div className="text-center py-5">
                    <div className="spinner-border text-success" style={{ width: '3rem', height: '3rem' }}></div>
                    <p className="mt-3 text-muted fw-bold">Loading your classes...</p>
                </div>
            ) : classes.length === 0 ? (
                <div className="text-center text-muted mt-5 bg-light p-5 rounded-4 border">
                    <i className="fa-solid fa-bed fs-1 mb-3"></i>
                    <h4>You have no active classes.</h4>
                </div>
            ) : (
                <div className="row g-4">
                    {classes.map((item, index) => (
                        // Dùng classId hoặc className làm key tùy theo dữ liệu backend trả về
                        <ClassCard key={item.classId || index} classItem={item} />
                    ))}
                </div>
            )}
        </div>
    );
};

export default TeacherClassList;