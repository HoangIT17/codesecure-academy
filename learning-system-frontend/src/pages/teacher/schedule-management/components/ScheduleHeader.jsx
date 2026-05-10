import React from 'react';

const ScheduleHeader = () => {
    return (
        <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
            <h3 className="fw-bold mb-1" style={{ color: '#065f46' }}>
            <i className="fa-solid fa-calendar-week me-2"></i>
            Teaching Schedule
            </h3>
            <p className="text-muted small mb-0">View and manage assigned teaching sessions for the week</p>
        </div>
        </div>
    );
};

export default ScheduleHeader;