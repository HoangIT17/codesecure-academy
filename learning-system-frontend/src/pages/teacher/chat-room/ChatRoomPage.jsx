import React, { useState, useEffect } from 'react';
import ChatRoom from '../../../components/shared/ChatRoom/ChatRoom';
import attendanceService from '../../../services/attendanceService';

const ChatRoomPage = () => {
    const [schedules, setSchedules] = useState([]);
    const [selectedClass, setSelectedClass] = useState(null);
    const [pageLoading, setPageLoading] = useState(true);
    
    const currentUser = { id: 11, fullName: "Pham Van Hoang", role: "ROLE_TEACHER" };

    useEffect(() => {
        attendanceService.getMySchedules()
            .then(res => {
                console.log("LMS_DEBUG: Dữ liệu lịch học gốc:", res.data);
                
                // 🌟 BƯỚC 1: LỌC TRÙNG - Chỉ lấy mỗi lớp 1 Card duy nhất
                const rawData = res.data || [];
                const uniqueClasses = rawData.reduce((acc, current) => {
                    const x = acc.find(item => item.classId === current.classId);
                    if (!x) {
                        return acc.concat([current]);
                    } else {
                        return acc;
                    }
                }, []);

                setSchedules(uniqueClasses);
            })
            .catch(err => {
                console.error("Lỗi tải danh sách lớp:", err);
            })
            .finally(() => {
                setPageLoading(false);
            });
    }, []);

    return (
        <div className="container py-4">
            <div className="mb-4 border-bottom pb-3 d-flex justify-content-between align-items-center">
                <h2 className="fw-bold fs-3 mb-0" style={{ color: '#006D5B' }}>
                    <i className="fa-solid fa-comments me-3"></i>
                    {selectedClass ? `Discussion: ${selectedClass.name}` : "Class Discussion"}
                </h2>
                {selectedClass && (
                    <button 
                        className="btn btn-sm btn-outline-secondary rounded-pill px-3"
                        onClick={() => setSelectedClass(null)}
                    >
                        <i className="fa-solid fa-arrow-left me-1"></i> Back to List
                    </button>
                )}
            </div>

            {pageLoading ? (
                <div className="text-center py-5">
                    <div className="spinner-border text-success" role="status"></div>
                    <p className="mt-2 text-muted">Loading your classes...</p>
                </div>
            ) : !selectedClass ? (
                <div className="row g-4">
                    {schedules.length > 0 ? (
                        schedules.map((item) => (
                            <div className="col-md-6 col-lg-4" key={item.classId}> {/* Dùng classId làm key */}
                                <div 
                                    className="card h-100 shadow-sm border-0 transition-all hover-shadow" 
                                    style={{ 
                                        cursor: 'pointer', 
                                        borderLeft: '5px solid #006D5B',
                                        transition: '0.3s'
                                    }}
                                    onClick={() => {
                                        // 🌟 BƯỚC 2: TRUYỀN classId CHUẨN (7, 8, 9) VÀO ĐÂY
                                        const actualClassId = item.classId; 
                                        if (actualClassId) {
                                            setSelectedClass({ 
                                                id: actualClassId, 
                                                name: item.className 
                                            });
                                        } else {
                                            alert("Lỗi: Không tìm thấy ID lớp học!");
                                        }
                                    }}
                                >
                                    <div className="card-body p-4">
                                        <div className="d-flex justify-content-between align-items-start mb-2">
                                            <h5 className="fw-bold text-dark mb-0">{item.className}</h5>
                                            <span className="badge bg-light text-success border border-success-subtle">Active</span>
                                        </div>
                                        <p className="text-muted small mb-3">
                                            <i className="fa-solid fa-book me-1"></i> {item.courseName}
                                        </p>
                                        <div className="text-end">
                                            <span className="fw-bold small" style={{ color: '#006D5B' }}>
                                                Join Conversation <i className="fa-solid fa-chevron-right ms-1"></i>
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="text-center py-5">
                            <i className="fa-solid fa-calendar-xmark text-muted" style={{ fontSize: '3rem' }}></i>
                            <p className="mt-3 text-muted">You don't have any classes assigned.</p>
                        </div>
                    )}
                </div>
            ) : (
                <div className="animate__animated animate__fadeIn">
                    <ChatRoom 
                        classId={selectedClass.id} 
                        currentUser={currentUser} 
                    />
                </div>
            )}
        </div>
    );
};

export default ChatRoomPage;