import React from 'react';

const ChatHeader = ({ isConnected }) => (
    <div className="card-header bg-white border-bottom py-3 d-flex justify-content-between align-items-center">
        <h5 className="mb-0 fw-bold" style={{ color: '#006D5B' }}>
            <i className="fa-solid fa-comments me-2"></i> Class Discussion
        </h5>
        <span className={`badge rounded-pill ${isConnected ? 'bg-success' : 'bg-danger'}`}>
            {isConnected ? '● Connected' : '○ Disconnected'}
        </span>
    </div>
);

export default ChatHeader;