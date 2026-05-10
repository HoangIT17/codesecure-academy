import React, { useState } from 'react';

const ExamModal = ({ show, onClose, onSave, editData }) => {
    
    // 🌟 KHỞI TẠO STATE: Lấy trực tiếp từ editData. 
    // State này sẽ tự động cập nhật nhờ thuộc tính 'key' ở component cha.
    const [formData, setFormData] = useState({
        title: editData?.title || '',
        description: editData?.description || '',
        
        // Cắt chuỗi để phù hợp định dạng input datetime-local (YYYY-MM-DDThh:mm)
        startTime: editData?.startTime ? editData.startTime.substring(0, 16) : '',
        endTime: editData?.endTime ? editData.endTime.substring(0, 16) : '',
        
        passScore: editData?.passScore || 6.5,
        useLockdownBrowser: editData?.useLockdownBrowser || false,
        
        // 🌟 XỬ LÝ ID CÂU HỎI: Chuyển mảng [1, 2] thành chuỗi "1, 2" để hiển thị
        questionIds: Array.isArray(editData?.questionIds) 
                     ? editData.questionIds.join(', ') 
                     : ''
    });

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        
        // 🛠️ CHUẨN HÓA PAYLOAD TRƯỚC KHI GỬI VỀ BACKEND
        const payload = {
            ...formData,
            passScore: parseFloat(formData.passScore),
            
            // Chuyển ngược chuỗi "1, 2, 5" thành mảng số nguyên [1, 2, 5] cho DTO Java
            questionIds: formData.questionIds
                ? formData.questionIds
                    .split(',')
                    .map(id => parseInt(id.trim()))
                    .filter(id => !isNaN(id) && id !== 0)
                : []
        };

        onSave(payload);
    };

    if (!show) return null;

    return (
        <>
            <div className="modal-backdrop fade show"></div>
            
            <div className="modal d-block fade show" tabIndex="-1" role="dialog">
                <div className="modal-dialog modal-lg modal-dialog-centered" role="document">
                    <div className="modal-content border-0 shadow-lg">
                        
                        {/* Header thay đổi theo mode Create/Edit */}
                        <div className={`modal-header ${editData ? 'bg-info' : 'bg-primary'} text-white`}>
                            <h5 className="modal-title fw-bold">
                                {editData ? '✏️ Edit Examination' : '🆕 Create New Exam'}
                            </h5>
                            <button type="button" className="btn-close btn-close-white" onClick={onClose}></button>
                        </div>

                        <form onSubmit={handleSubmit}>
                            <div className="modal-body p-4 bg-light">
                                <div className="row g-3">
                                    <div className="col-12">
                                        <label className="form-label fw-bold">Exam Title</label>
                                        <input type="text" name="title" className="form-control" 
                                            placeholder="e.g., Java Spring Boot Final Exam" required
                                            value={formData.title} onChange={handleChange} />
                                    </div>

                                    <div className="col-12">
                                        <label className="form-label fw-bold">Description</label>
                                        <textarea name="description" className="form-control" rows="2"
                                            placeholder="Brief instructions for students..."
                                            value={formData.description} onChange={handleChange}></textarea>
                                    </div>

                                    <div className="col-md-6">
                                        <label className="form-label fw-bold">Start Time</label>
                                        <input type="datetime-local" name="startTime" className="form-control" required
                                            value={formData.startTime} onChange={handleChange} />
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label fw-bold">End Time</label>
                                        <input type="datetime-local" name="endTime" className="form-control" required
                                            value={formData.endTime} onChange={handleChange} />
                                    </div>

                                    <div className="col-md-6">
                                        <label className="form-label fw-bold">Question IDs (split by comma)</label>
                                        <input type="text" name="questionIds" className="form-control" 
                                            placeholder="Ex: 101, 102, 105..." 
                                            value={formData.questionIds} onChange={handleChange} />
                                        <small className="text-muted">Enter IDs from your Question Bank</small>
                                    </div>
                                    
                                    <div className="col-md-3">
                                        <label className="form-label fw-bold">Pass Score</label>
                                        <input type="number" name="passScore" step="0.1" min="0" max="10" className="form-control"
                                            value={formData.passScore} onChange={handleChange} />
                                    </div>

                                    <div className="col-md-3 d-flex align-items-end">
                                        <div className="form-check form-switch mb-2">
                                            <input className="form-check-input" type="checkbox" name="useLockdownBrowser"
                                                id="lockdownSwitch" checked={formData.useLockdownBrowser} onChange={handleChange} />
                                            <label className="form-check-label fw-bold ms-2" htmlFor="lockdownSwitch">Lockdown</label>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="modal-footer bg-white border-top-0 px-4">
                                <button type="button" className="btn btn-outline-secondary px-4 fw-bold" onClick={onClose}>
                                    Cancel
                                </button>
                                <button type="submit" className="btn btn-primary px-5 fw-bold shadow-sm">
                                    {editData ? 'Save Changes' : 'Create Exam'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </>
    );
};

export default ExamModal;