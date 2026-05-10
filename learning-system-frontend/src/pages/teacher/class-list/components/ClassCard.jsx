import React from 'react';
import { useNavigate } from 'react-router-dom';

const ClassCard = ({ classItem }) => {
    const navigate = useNavigate();

    return (
        <div className="col-md-6 col-lg-4 mb-4">
            <div className="card border-0 shadow-sm h-100 transition-all hover-shadow" style={{ borderRadius: '15px', overflow: 'hidden' }}>
                <div style={{ height: '8px', backgroundColor: '#10b981' }}></div>
                <div className="card-body p-4">
                    <div className="d-flex justify-content-between align-items-start mb-3">
                        <span className="badge bg-success-subtle text-success border border-success-subtle px-3 py-2">
                            {classItem.semester || 'Spring 2026'}
                        </span>
                        <i className="fa-solid fa-ellipsis-vertical text-muted cursor-pointer"></i>
                    </div>
                    
                    <h5 className="card-title fw-bold mb-1" style={{ color: '#065f46' }}>
                        {classItem.className}
                    </h5>
                    <p className="text-muted small mb-3 text-truncate" title={classItem.courseName}>
                        {classItem.courseName}
                    </p>

                    <div className="d-flex align-items-center gap-3 mb-4 text-muted small">
                        <span><i className="fa-solid fa-user-group me-1"></i> {classItem.studentCount || 'N/A'} Students</span>
                        {/* Nếu API chưa có trường room thì để dự phòng */}
                        <span><i className="fa-solid fa-door-open me-1"></i> {classItem.room || 'Online'}</span>
                    </div>

                    {/* Lưới Nút Bấm Tối Ưu */}
                    <div className="d-flex flex-column gap-2">
                        <button 
                            onClick={() => navigate(`/teacher/chat-room?classId=${classItem.classId}`)}
                            className="btn text-white d-flex align-items-center justify-content-center gap-2"
                            style={{ backgroundColor: '#10b981', border: 'none', borderRadius: '8px' }}
                        >
                            <i className="fa-solid fa-comments"></i> Enter Class Chat
                        </button>
                        
                        <div className="d-flex gap-2">
                            <button 
                                className="btn btn-outline-secondary btn-sm border-1 flex-grow-1"
                                onClick={() => navigate(`/teacher/attendance?classId=${classItem.classId}`)}
                                style={{ borderRadius: '8px' }}
                            >
                                <i className="fa-solid fa-clipboard-user"></i> Attendance
                            </button>
                            {/* 🌟 NÚT MỚI: QUẢN LÝ TÀI LIỆU */}
                            <button 
                                className="btn btn-outline-primary btn-sm border-1 flex-grow-1"
                                onClick={() => navigate(`/teacher/materials?classId=${classItem.classId}`)}
                                style={{ borderRadius: '8px' }}
                            >
                                <i className="fa-solid fa-folder-open"></i> Materials
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ClassCard;