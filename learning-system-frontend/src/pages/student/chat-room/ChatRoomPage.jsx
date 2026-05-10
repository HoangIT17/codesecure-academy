import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import ChatRoom from '../../../components/shared/ChatRoom/ChatRoom';
import { fetchJoinedClassesAction } from '../../../redux/slices/studentClassSlice';
import { Spinner, Alert, Row, Col } from 'react-bootstrap';

const ChatRoomPage = () => {
    const dispatch = useDispatch();
    const [selectedClass, setSelectedClass] = useState(null);

    // 🌟 LẤY DỮ LIỆU TỪ REDUX (Dùng chung với trang JoinedClassList)
    const { classes = [], loading, error } = useSelector(state => state.studentClass);

    // 🌟 LẤY THÔNG TIN USER THỰC TẾ ĐỂ CHAT
    const userString = localStorage.getItem('user');
    const currentUser = userString ? JSON.parse(userString) : { id: 0, fullName: "Student", role: "ROLE_STUDENT" };

    useEffect(() => {
        // Nếu Redux chưa có dữ liệu thì mới gọi fetch, tránh gọi lại thừa thãi
        if (classes.length === 0) {
            dispatch(fetchJoinedClassesAction());
        }
    }, [dispatch, classes.length]);

    if (loading) return (
        <div className="text-center mt-5 py-5">
            <Spinner animation="grow" variant="primary" />
            <p className="mt-2 text-muted">Opening discussion portal...</p>
        </div>
    );

    if (error) return <Alert variant="danger" className="m-4">{error}</Alert>;

    return (
        <div className="p-4 min-vh-100">
            {/* --- HEADER --- */}
            <div className="mb-4 border-bottom pb-3 d-flex justify-content-between align-items-center">
                <h3 className="fw-bold text-primary mb-0">
                    <i className="fa-solid fa-comments-dots me-2"></i>
                    {selectedClass ? `Discussion: ${selectedClass.name}` : "Class Discussions"}
                </h3>
                {selectedClass && (
                    <button 
                        className="btn btn-sm btn-outline-secondary rounded-pill px-3 shadow-sm"
                        onClick={() => setSelectedClass(null)}
                    >
                        <i className="fa-solid fa-circle-arrow-left me-1"></i> Back to Rooms
                    </button>
                )}
            </div>

            {!selectedClass ? (
                // --- ROOM LOBBY: LIST OF CLASSES FROM REDUX ---
                <Row className="g-4 animate__animated animate__fadeIn">
                    {classes.length > 0 ? (
                        classes.map((item) => (
                            <Col md={6} lg={4} key={item.id}>
                                <div 
                                    className="card h-100 shadow-sm border-0 transition-all" 
                                    style={{ 
                                        cursor: 'pointer', 
                                        borderLeft: '5px solid #0d6efd',
                                        borderRadius: '12px',
                                        transition: '0.3s'
                                    }}
                                    onClick={() => setSelectedClass({ id: item.id, name: item.name })}
                                >
                                    <div className="card-body p-4 d-flex flex-column">
                                        <div className="mb-3">
                                            <h5 className="fw-bold text-dark mb-1">{item.name}</h5>
                                            <p className="text-muted small mb-0">
                                                <i className="fa-solid fa-user-tie me-1"></i> Instructor: {item.teacherName}
                                            </p>
                                        </div>
                                        
                                        <div className="mt-auto d-flex justify-content-between align-items-center">
                                            <span className="badge bg-success-subtle text-success border border-success">Active</span>
                                            <span className="fw-bold small text-primary">
                                                Join Chat <i className="fa-solid fa-chevron-right ms-1"></i>
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </Col>
                        ))
                    ) : (
                        <Col xs={12} className="text-center py-5">
                            <i className="fa-solid fa-comment-slash text-muted mb-3 display-4"></i>
                            <h5 className="text-muted">You are not enrolled in any discussion groups yet.</h5>
                        </Col>
                    )}
                </Row>
            ) : (
                // --- CHAT INTERFACE ---
                <div className="animate__animated animate__zoomIn animate__faster">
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