import React, { useEffect } from 'react';

const MessageList = ({ messages, loading, currentUserId, scrollRef }) => {
    
    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollIntoView({ behavior: "smooth" });
        }
    }, [messages]);

    if (loading) return (
        <div className="card-body d-flex justify-content-center align-items-center py-5">
            <div className="spinner-border text-success" role="status"></div>
        </div>
    );

    return (
        <div className="card-body overflow-auto px-3 py-3" style={{ backgroundColor: '#f0f2f5', height: '100%' }}>
            {messages.map((msg, index) => {
                // Ép kiểu về String để so sánh ID chính xác tuyệt đối
                const isMine = String(msg.senderId) === String(currentUserId);
                const isAnnouncement = msg.type === 'ANNOUNCEMENT';
                
                // Logic nhận diện Teacher: Ưu tiên Role từ BE, nếu không thì check Type hoặc Name
                const isTeacherMsg = msg.senderRole === 'ROLE_TEACHER' || isAnnouncement || msg.senderName?.includes("Teacher");

                return (
                    <div key={msg.id || index} className={`d-flex mb-3 ${isMine ? 'justify-content-end' : 'justify-content-start'}`}>
                        
                        {/* Avatar cho người khác */}
                        {!isMine && (
                            <div className="me-2 mt-auto">
                                <div className="rounded-circle d-flex align-items-center justify-content-center text-white fw-bold shadow-sm"
                                     style={{ 
                                         width: '35px', 
                                         height: '35px', 
                                         fontSize: '0.9rem',
                                         backgroundColor: isTeacherMsg ? '#d9534f' : '#adb5bd' 
                                     }}>
                                    {msg.senderName?.charAt(0).toUpperCase() || 'U'}
                                </div>
                            </div>
                        )}

                        <div className={`p-3 shadow-sm ${isAnnouncement ? 'border-2 border-danger' : ''}`}
                            style={{ 
                                maxWidth: '80%', 
                                borderRadius: isMine ? '20px 20px 4px 20px' : '20px 20px 20px 4px', 
                                backgroundColor: isAnnouncement ? '#fff9db' : (isMine ? '#006D5B' : '#ffffff'),
                                color: isMine && !isAnnouncement ? '#ffffff' : '#212529',
                                border: isAnnouncement ? '1px solid #ffc107' : 'none'
                            }}>
                            
                            {/* Header tin nhắn: Tên + Badge */}
                            {!isMine && (
                                <div className="d-flex align-items-center mb-1">
                                    <span className="fw-bold me-2" style={{ fontSize: '0.8rem', color: isTeacherMsg ? '#d9534f' : '#495057' }}>
                                        {msg.senderName}
                                    </span>
                                    {isTeacherMsg && (
                                        <span className="badge bg-danger rounded-pill" style={{ fontSize: '0.6rem', padding: '3px 8px' }}>
                                            <i className="bi bi-patch-check-fill me-1"></i>INSTRUCTOR
                                        </span>
                                    )}
                                </div>
                            )}

                            {/* Nội dung chính */}
                            {isAnnouncement && (
                                <div className="text-danger fw-bold small mb-1">
                                    <i className="bi bi-megaphone-fill me-1"></i> IMPORTANT ANNOUNCEMENT
                                </div>
                            )}
                            
                            <div className="text-break" style={{ fontSize: '0.95rem' }}>
                                {msg.content}
                            </div>

                            {/* Thời gian: Xử lý vụ hiện "Sending..." */}
                            <div className={`mt-1 opacity-75 small ${isMine && !isAnnouncement ? 'text-white' : 'text-muted'}`} 
                                 style={{ fontSize: '0.65rem', textAlign: 'right' }}>
                                {msg.createdAt 
                                    ? new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) 
                                    : new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) // Fallback nếu null
                                }
                            </div>
                        </div>
                    </div>
                );
            })}
            <div ref={scrollRef} />
        </div>
    );
};

export default MessageList;