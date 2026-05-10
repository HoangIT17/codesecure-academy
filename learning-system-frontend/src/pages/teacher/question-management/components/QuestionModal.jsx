import React, { useState, useEffect } from 'react';
import Swal from 'sweetalert2';
import { QUESTION_TYPE_OPTIONS, QUESTION_TYPES } from '../../../../constants/questionTypes';
import styles from './QuestionModal.module.css';

const QuestionModal = ({ show, onClose, onSave, editingData, isViewOnly = false }) => {
    const initialOptions = [
        { content: '', isCorrect: true },
        { content: '', isCorrect: false },
        { content: '', isCorrect: false },
        { content: '', isCorrect: false }
    ];

    const [formData, setFormData] = useState({
        content: '',
        type: 'MULTIPLE_CHOICE',
        options: initialOptions
    });

    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        if (!show) return;

        if (editingData) {
            const backendOptions = editingData.options || [];
            
            // 🌟 FIX QUAN TRỌNG: Map thêm trường 'id' từ Backend về State để tí nữa gửi lên lại
            const initialOptionsForEdit = backendOptions.length === 4 
                ? backendOptions.map(opt => ({
                    id: opt.id, // Giữ lại ID của option
                    content: opt.optionText || '', 
                    isCorrect: opt.correct || false
                }))
                : initialOptions;

            setFormData({
                content: editingData.content || '',
                type: editingData.type || 'MULTIPLE_CHOICE',
                options: initialOptionsForEdit
            });
        } else {
            setFormData({ content: '', type: 'MULTIPLE_CHOICE', options: initialOptions });
        }
    }, [editingData, show]);

    if (!show) return null;

    const handleOptionChange = (index, value) => {
        if (isViewOnly) return; 
        const updated = [...formData.options];
        updated[index] = { ...updated[index], content: value };
        setFormData({ ...formData, options: updated });
    };

    const handleCorrectToggle = (index) => {
        if (isViewOnly) return;
        const updated = formData.options.map((opt, i) => ({
            ...opt,
            isCorrect: i === index
        }));
        setFormData({ ...formData, options: updated });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (isViewOnly) return;

        // Validation bằng Swal cho đồng bộ
        const hasCorrect = formData.options.some(opt => opt.isCorrect);
        const hasEmpty = formData.options.some(opt => !opt.content.trim());
        
        if (!hasCorrect || hasEmpty) {
            Swal.fire({
                icon: 'warning',
                title: 'BTEC Standard Validation',
                text: 'Please provide all 4 options and mark the CORRECT one.',
                confirmButtonColor: '#006D5B'
            });
            return;
        }

        const payload = {
            id: editingData?.id, 
            content: formData.content,
            type: formData.type,
            points: 1.0,
            options: formData.options.map(opt => ({
                id: opt.id, // 🌟 GỬI KÈM ID OPTION: Backend sẽ Update thay vì Insert mới
                optionText: opt.content,
                correct: opt.isCorrect
            }))
        };

        setIsSubmitting(true);
        try {
            await onSave(payload); 
        } finally {
            setIsSubmitting(false);
        }
    };

    const currentTheme = QUESTION_TYPES[formData.type] || QUESTION_TYPES.MULTIPLE_CHOICE;
    const headerColor = isViewOnly ? '#006D5B' : (editingData ? '#0d6efd' : '#10b981');

    return (
        <div className={`modal fade show d-block ${styles.modalOverlay}`}>
            <div className="modal-dialog modal-lg modal-dialog-centered">
                <form className={`modal-content ${styles.modalContent}`} onSubmit={handleSubmit}>
                    
                    <div className="modal-header text-white border-0 py-3" style={{ backgroundColor: headerColor }}>
                        <h5 className="modal-title fw-bold d-flex align-items-center">
                            {isViewOnly ? <i className="fa-solid fa-eye me-2"></i> : (editingData ? <i className="fa-solid fa-pen-to-square me-2"></i> : <i className="fa-solid fa-plus-circle me-2"></i>)} 
                            {isViewOnly ? 'Question Details' : (editingData ? `Edit ${currentTheme.label}` : `Add New ${currentTheme.label}`)}
                        </h5>
                        <button type="button" className="btn-close btn-close-white" onClick={onClose}></button>
                    </div>

                    <div className="modal-body p-4 bg-white">
                        <div className="mb-4">
                            <label className="form-label fw-bold text-secondary small text-uppercase">Question Type</label>
                            <select 
                                className={`form-select ${styles.inputField}`}
                                value={formData.type}
                                disabled={isViewOnly || editingData} // Thường không cho đổi type khi edit
                                onChange={(e) => setFormData({...formData, type: e.target.value})}
                            >
                                {QUESTION_TYPE_OPTIONS.map(opt => (
                                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                                ))}
                            </select>
                        </div>

                        <div className="mb-4">
                            <label className="form-label fw-bold text-secondary small text-uppercase">Question Content</label>
                            <textarea 
                                className={`form-control ${styles.inputField}`} 
                                style={{ backgroundColor: isViewOnly ? '#f8fafc' : 'white' }}
                                rows="3" 
                                readOnly={isViewOnly}
                                required
                                value={formData.content}
                                onChange={(e) => setFormData({...formData, content: e.target.value})} 
                            />
                        </div>

                        {formData.type === 'MULTIPLE_CHOICE' && (
                            <div className="row g-3">
                                <label className="form-label fw-bold text-secondary small text-uppercase mb-1">Answer Options</label>
                                {formData.options.map((opt, index) => (
                                    <div key={index} className="col-md-6">
                                        <div className={`input-group ${styles.optionWrapper} ${opt.isCorrect ? styles.optionCorrect : ''}`}>
                                            <div className="input-group-text bg-white border-0 ps-3">
                                                <input 
                                                    className="form-check-input mt-0" 
                                                    type="radio" 
                                                    name="correctOption"
                                                    checked={opt.isCorrect} 
                                                    disabled={isViewOnly}
                                                    onChange={() => handleCorrectToggle(index)} 
                                                />
                                            </div>
                                            <span className={`input-group-text border-0 ${styles.optionLabel}`}>
                                                {String.fromCharCode(65 + index)}
                                            </span>
                                            <input 
                                                type="text" 
                                                className={`form-control border-0 bg-transparent ${opt.isCorrect ? 'fw-bold text-success' : ''}`}
                                                placeholder={`Option ${String.fromCharCode(65 + index)}`}
                                                readOnly={isViewOnly}
                                                required
                                                value={opt.content} 
                                                onChange={(e) => handleOptionChange(index, e.target.value)} 
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    <div className="modal-footer bg-light border-0 p-3">
                        <button type="button" className="btn px-4 rounded-pill fw-bold btn-outline-secondary" onClick={onClose}>
                            {isViewOnly ? 'Close' : 'Cancel'}
                        </button>
                        {!isViewOnly && (
                            <button 
                                type="submit" 
                                className={`btn px-5 rounded-pill fw-bold ${styles.btnSave}`} // Đảm bảo styles.btnSave viết đúng
                                disabled={isSubmitting}
                            >
                                {isSubmitting ? (
                                    <span className="spinner-border spinner-border-sm me-2"></span>
                                ) : null}
                                {editingData ? 'Update Question' : 'Save Question'}
                            </button>
                        )}
                    </div>
                </form>
            </div>
        </div>
    );
};

export default QuestionModal;