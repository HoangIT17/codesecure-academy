import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import AttendanceFilter from './components/AttendanceFilter';
import AttendanceTable from './components/AttendanceTable';
import { fetchAttendance } from "../../../redux/slices/attendanceSlice";
import attendanceService from "../../../services/attendanceService";

const AttendanceManagement = () => {
    const dispatch = useDispatch();
    const { students, loading } = useSelector((state) => state.attendance);
    const [currentFilter, setCurrentFilter] = useState({ scheduleId: '', date: '' });
    
    // State quản lý chế độ: false = Xem, true = Sửa
    const [isEditing, setIsEditing] = useState(false); 

    const handleSearch = (filterData) => {
        if (!filterData.scheduleId || isNaN(filterData.scheduleId)) return;
        const cleanFilter = { ...filterData, scheduleId: parseInt(filterData.scheduleId, 10) };
        setCurrentFilter(cleanFilter);
        dispatch(fetchAttendance(cleanFilter)); 
        
        // Khi tải lớp mới -> Tự động đưa về chế độ Xem
        setIsEditing(false); 
    };

    const handleSave = async () => {
        try {
            const payload = {
                scheduleId: currentFilter.scheduleId,
                attendanceDate: currentFilter.date,
                records: students.map(s => ({
                    studentId: s.studentId,
                    status: s.status,
                    note: s.note || "" 
                }))
            };
            await attendanceService.submitAttendance(payload);
            alert("Attendance saved successfully!");
            
            // Lưu xong -> Tắt chế độ sửa
            setIsEditing(false); 
        } catch {
            alert(" Error saving attendance data");
        }
    };

    const handleCancel = () => {
        setIsEditing(false);
        dispatch(fetchAttendance(currentFilter));
    };

    return (
        <div className="container py-4">
            <h2 className="fw-bold mb-0 fs-3" style={{ color: '#006D5B' }}>
            <i className="fa-solid fa-user me-3"></i>
            Attendance Management
        </h2>
            <AttendanceFilter onSearch={handleSearch} />
            
            {loading ? (
                <div className="text-center my-5">
                    <div className="spinner-border text-primary" role="status"></div>
                    <p className="mt-2 text-muted">Loading student list...</p>
                </div>
            ) : (
                <>
                    <AttendanceTable isEditing={isEditing} />
                    
                    {students.length > 0 && (
                        <div className="mt-4 d-flex justify-content-end gap-3">
                            {!isEditing ? (
                                // CHẾ ĐỘ XEM: Chỉ hiện nút Edit màu xanh dương
                                <button 
                                    onClick={() => setIsEditing(true)} 
                                    className="btn btn-primary px-4 py-2 shadow-sm fw-bold rounded-pill d-inline-flex align-items-center"
                                    style={{ fontSize: '0.85rem' }}
                                >
                                    <i className="bi bi-pencil-square me-2 fs-6"></i> 
                                    Edit Attendance
                                </button>
                            ) : (
                                // CHẾ ĐỘ SỬA: Hiện nút Cancel và Save
                                <>
                                    <button 
                                        onClick={handleCancel} 
                                        className="btn btn-light border px-4 py-2 shadow-sm fw-bold rounded-pill d-inline-flex align-items-center text-secondary"
                                        style={{ fontSize: '0.85rem' }}
                                    >
                                        <i className="bi bi-x-circle me-2 fs-6"></i>
                                        Cancel
                                    </button>
                                    <button 
                                        onClick={handleSave} 
                                        className="btn btn-success px-4 py-2 shadow-sm fw-bold rounded-pill d-inline-flex align-items-center"
                                        style={{ fontSize: '0.85rem' }}
                                    >
                                        <i className="bi bi-cloud-check-fill me-2 fs-6"></i> 
                                        Save Results
                                    </button>
                                </>
                            )}
                        </div>
                    )}
                </>
            )}
        </div>
    );
};

export default AttendanceManagement;