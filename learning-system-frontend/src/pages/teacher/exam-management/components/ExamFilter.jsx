import React, { useState } from 'react';

const ExamFilter = ({ onFilter }) => {
    // 🌟 Đổi tên key cho khớp 100% với Backend
    const [filter, setFilter] = useState({
        keyword: '',
        classId: '',
        useLockdownBrowser: '' 
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        const newFilter = { ...filter, [name]: value };
        setFilter(newFilter);
        // Gửi filter ra ngoài cho cha xử lý
        onFilter(newFilter);
    };

    return (
        <div className="card shadow-sm mb-4 border-0">
            <div className="card-body bg-light rounded">
                <div className="row g-3">
                    <div className="col-md-5">
                        <input type="text" name="keyword" className="form-control" placeholder="Search by title..."
                            value={filter.keyword} onChange={handleChange} />
                    </div>
                    <div className="col-md-3">
                        <input type="number" name="classId" className="form-control" placeholder="Class ID..."
                            value={filter.classId} onChange={handleChange} />
                    </div>
                    <div className="col-md-3">
                        {/* 🌟 Đổi name thành useLockdownBrowser */}
                        <select name="useLockdownBrowser" className="form-select" value={filter.useLockdownBrowser} onChange={handleChange}>
                            <option value="">-- Lockdown Browser? --</option>
                            <option value="true">Enabled</option>
                            <option value="false">Disabled</option>
                        </select>
                    </div>
                    <div className="col-md-1">
                        <button className="btn btn-outline-secondary w-100" 
                            onClick={() => { 
                                // 🌟 Đổi tên ở hàm Reset
                                setFilter({keyword: '', classId: '', useLockdownBrowser: ''}); 
                                onFilter({}); 
                            }}>
                            Reset
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ExamFilter;