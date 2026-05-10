import React, { useState, useEffect } from 'react';
import attendanceService from '../../../../services/attendanceService';

const AttendanceFilter = ({ onSearch }) => {
    const [schedules, setSchedules] = useState([]);
    const [filter, setFilter] = useState({ 
        scheduleId: '', 
        date: new Date().toISOString().split('T')[0] 
    });

    useEffect(() => {
        attendanceService.getMySchedules()
            .then(res => {
                const data = res.data || [];
                setSchedules(data);
            })
            .catch(err => console.error("Error loading schedules:", err));
    }, []);

    useEffect(() => {
        if (filter.scheduleId) {
            onSearch(filter);
        }
    }, [filter.scheduleId, filter.date]);

    const handleSelectChange = (e) => {
        const val = e.target.value;
        setFilter(prev => ({ ...prev, scheduleId: val }));
    };

    return (
        <div className="card border-0 shadow-sm mb-4">
            <div className="card-body p-4">
                <div className="row g-3 align-items-end">
                    <div className="col-md-8">
                        <label className="form-label fw-bold text-muted small uppercase">Class & Session</label>
                        <select 
                            className="form-select border-2" 
                            style={{ borderColor: '#e9ecef' }}
                            value={filter.scheduleId}
                            onChange={handleSelectChange}
                        >
                            <option value="">--- Select a class to take attendance ---</option>
                            {schedules.map((item, index) => (
                                <option key={item.scheduleId || index} value={item.scheduleId}>
                                    {item.className} | {item.courseName} ({item.slotName})
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="col-md-2">
                        <label className="form-label fw-bold text-muted small uppercase">Date</label>
                        <input 
                            type="date" 
                            className="form-control border-2" 
                            value={filter.date} 
                            onChange={(e) => setFilter({...filter, date: e.target.value})} 
                        />
                    </div>

                    <div className="col-md-2">
                        <button 
                            className="btn btn-primary w-100 fw-bold py-2 shadow-sm" 
                            onClick={() => onSearch(filter)}
                        >
                            Refresh
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AttendanceFilter;