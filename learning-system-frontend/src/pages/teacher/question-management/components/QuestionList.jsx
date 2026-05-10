import React from 'react';
import Swal from 'sweetalert2';
import { QUESTION_TYPES } from '../../../../constants/questionTypes';
// 🌟 Import CSS Module
import styles from './QuestionList.module.css';

const QuestionList = ({ questions = [], onEdit, onDelete, onView }) => {
    
    const confirmDelete = (id) => {
        Swal.fire({
            title: 'Are you sure?',
            text: "This question will be permanently removed from the bank!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            cancelButtonColor: '#6c757d',
            confirmButtonText: '<i class="fa-solid fa-trash-can me-2"></i> Yes, delete it!',
            cancelButtonText: 'Cancel',
            reverseButtons: true,
            customClass: {
                confirmButton: 'rounded-pill px-4',
                cancelButton: 'rounded-pill px-4'
            }
        }).then((result) => {
            if (result.isConfirmed) {
                onDelete(id);
            }
        });
    };

    return (
        <div className={`table-responsive ${styles.tableContainer}`}>
            <table className="table table-hover align-middle mb-0">
                <thead className="table-light">
                    <tr className={styles.tableHeader}>
                        <th className={`ps-4 py-3 ${styles.questionId}`}>ID</th>
                        <th className={`py-3 ${styles.questionContent}`}>Question Content</th>
                        <th className="py-3" style={{ color: '#065f46' }}>Type</th>
                        <th className="text-end pe-4 py-3" style={{ color: '#065f46' }}>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {questions?.length > 0 ? (
                        questions.map((q) => {
                            const typeInfo = (q.type && QUESTION_TYPES[q.type]) 
                                ? QUESTION_TYPES[q.type] 
                                : { label: 'Unknown', badgeClass: 'bg-secondary', icon: 'fa-question' };

                            return (
                                <tr key={q.id}>
                                    <td className="ps-4 text-muted fw-medium">{q.id}</td>
                                    <td>
                                        {/* 🌟 Sử dụng style truncate từ CSS Module */}
                                        <div className={`fw-semibold text-dark ${styles.textTruncate2}`} style={{ maxWidth: '550px' }}>
                                            {q.content}
                                        </div>
                                    </td>
                                    <td>
                                        <span className={`badge rounded-pill ${typeInfo.badgeClass} px-3 py-2 shadow-sm`} 
                                            style={{ fontSize: '0.75rem', letterSpacing: '0.3px' }}>
                                            <i className={`fa-solid ${typeInfo.icon} me-2`}></i>
                                            {typeInfo.label.toUpperCase()}
                                        </span>
                                    </td>
                                    <td className="text-end pe-4">
                                        <div className={`btn-group ${styles.actionGroup}`}>
                                            <button 
                                                className="btn btn-sm btn-white border-0 text-info px-3" 
                                                title="View Details"
                                                onClick={() => onView(q)}
                                            >
                                                <i className="fa-solid fa-eye"></i>
                                            </button>
                                            
                                            <button 
                                                className="btn btn-sm btn-white border-0 text-primary px-3" 
                                                title="Edit"
                                                onClick={() => onEdit(q)}
                                            >
                                                <i className="fa-solid fa-pen-to-square"></i>
                                            </button>
                                            
                                            <button 
                                                className="btn btn-sm btn-white border-0 text-danger px-3" 
                                                title="Delete"
                                                onClick={() => confirmDelete(q.id)}
                                            >
                                                <i className="fa-solid fa-trash"></i>
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            );
                        })
                    ) : (
                        <tr>
                            <td colSpan="4" className="text-center py-5">
                                <div className="py-5">
                                    <i className="fa-regular fa-folder-open mb-3" style={{ fontSize: '3rem', color: '#cbd5e1' }}></i>
                                    <h5 className="text-secondary fw-bold">No Questions Found</h5>
                                    <p className="text-muted mb-0">Your question bank is empty or no matches found.</p>
                                </div>
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
};

export default QuestionList;