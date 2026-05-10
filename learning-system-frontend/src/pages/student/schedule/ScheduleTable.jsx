import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchStudentScheduleAction } from '../../../redux/slices/studentScheduleSlice';
import { Table, Button, Badge, Spinner } from 'react-bootstrap';

const ScheduleTable = () => {
    const dispatch = useDispatch();
    // 🌟 Fix: Default value là [] để không bị lỗi undefined
    const { schedule = [], loading } = useSelector(state => state.studentSchedule);

    useEffect(() => { 
        dispatch(fetchStudentScheduleAction()); 
    }, [dispatch]);

    if (loading) return (
        <div className="text-center mt-5">
            <Spinner animation="border" variant="info" />
            <p className="mt-2 text-muted">Fetching your schedule...</p>
        </div>
    );

    return (
        <div className="p-4">
            <h2 className="fw-bold mb-4 text-dark">📅 Personal Study Schedule</h2>
            <div className="bg-white p-3 rounded shadow-sm border">
                <Table hover responsive className="align-middle mb-0">
                    <thead className="table-light">
                        <tr className="text-secondary">
                            <th>Day</th>
                            <th>Slot</th>
                            <th>Time Range</th>
                            <th>Class Name</th>
                            <th>Instructor</th>
                            <th className="text-center">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {/* 🌟 Fix: Optional chaining ?.length */}
                        {schedule?.length > 0 ? (
                            schedule.map((s, idx) => (
                                <tr key={idx}>
                                    <td>
                                        <Badge bg="primary" className="p-2 px-3">
                                            {s.dayOfWeek}
                                        </Badge>
                                    </td>
                                    <td className="fw-bold text-dark">{s.slotName}</td>
                                    <td className="text-muted small">{s.timeRange}</td>
                                    <td>
                                        <span className="fw-bold text-truncate d-inline-block" style={{maxWidth: '200px'}}>
                                            {s.className}
                                        </span>
                                    </td>
                                    <td>{s.teacherName}</td>
                                    <td className="text-center">
                                        <Button 
                                            variant="outline-success" 
                                            size="sm" 
                                            href={s.meetingUrl} 
                                            target="_blank"
                                            className="rounded-pill px-3"
                                        >
                                            <i className="bi bi-camera-video-fill me-1"></i> Join Now
                                        </Button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="6" className="text-center py-5 text-muted">
                                    <i className="bi bi-calendar-x me-2"></i>
                                    No classes scheduled for today.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </Table>
            </div>
        </div>
    );
};

export default ScheduleTable;