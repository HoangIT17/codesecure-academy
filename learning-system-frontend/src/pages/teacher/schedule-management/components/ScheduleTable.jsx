import React from 'react';
import styles from '../ScheduleManagement.module.css';

const ScheduleTable = ({ schedules, loading }) => {
    // 1. Hiển thị loading khi đang tải dữ liệu
    if (loading) return (
        <div className="text-center py-5">
            <div className="spinner-border text-success"></div>
        </div>
    );

    // 2. Kiểm tra nếu mảng schedules rỗng hoặc null
    if (!schedules || schedules.length === 0) {
        return (
            <div className="table-responsive shadow-sm rounded-4 bg-white p-5 text-center text-muted">
                Không có lịch dạy nào được tìm thấy.
            </div>
        );
    }

    return (
        <div className="table-responsive shadow-sm rounded-4 bg-white">
            <table className="table table-hover align-middle mb-0">
                <thead className={styles.tableHeader}>
                    <tr>
                        <th className="py-3 px-4">Day of Week</th>
                        <th className="py-3">Time Range</th>
                        <th className="py-3">Class</th>
                        <th className="py-3">Subject</th>
                    </tr>
                </thead>
                <tbody>
                    {schedules.map((item) => (
                        <tr key={item.scheduleId}>
                            {/* Cột Thứ */}
                            <td className="px-4 fw-bold text-dark">
                                {item.dayOfWeek}
                            </td>
                            
                            {/* Cột Thời gian */}
                            <td className="text-muted small">
                                <i className="fa-regular fa-clock me-1 text-success"></i> 
                                {item.timeRange}
                            </td>

                            {/* Cột Lớp học */}
                            <td>
                                <span className="fw-bold" style={{ color: '#10b981' }}>
                                    {item.className}
                                </span>
                            </td>

                            {/* Cột Môn học */}
                            <td>{item.courseName}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default ScheduleTable;