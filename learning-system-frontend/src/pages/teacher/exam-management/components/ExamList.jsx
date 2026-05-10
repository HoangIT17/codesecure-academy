import React from 'react';
import Swal from 'sweetalert2';
import { useDispatch } from 'react-redux';
import { deleteExamAction } from '../../../../redux/slices/examSlice';

// 🌟 THÊM onView vào props
const ExamList = ({ exams, onEdit, onView }) => {
    const dispatch = useDispatch();

    const handleDelete = (id) => {
        Swal.fire({
            title: 'Are you sure?',
            text: "You won't be able to revert this!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#dc3545',
            cancelButtonColor: '#6c757d',
            confirmButtonText: 'Yes, delete it!'
        }).then((result) => {
            if (result.isConfirmed) {
                dispatch(deleteExamAction(id));
                Swal.fire('Deleted!', 'Exam has been deleted.', 'success');
            }
        });
    };

    if (!exams || exams.length === 0) {
        return <div className="p-4 text-center text-muted">No exams found.</div>;
    }

    return (
        <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
                <thead className="table-dark">
                    <tr>
                        <th>ID</th>
                        <th>Exam Title</th>
                        <th>Class</th>
                        <th>Pass Score</th>
                        <th>Status</th>
                        <th className="text-center">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {exams.map((exam) => (
                        <tr key={exam.id}>
                            <td className="fw-bold text-secondary">#{exam.id}</td>
                            <td className="fw-bold">{exam.title}</td>
                            <td><span className="badge bg-secondary">Class {exam.classId}</span></td>
                            <td className="text-danger fw-bold">{exam.passScore}</td>
                            <td>
                                {exam.useLockdownBrowser ? (
                                    <span className="badge bg-danger"><i className="bi bi-lock-fill"></i> Lockdown On</span>
                                ) : (
                                    <span className="badge bg-success"><i className="bi bi-unlock-fill"></i> Normal</span>
                                )}
                            </td>
                            <td className="text-center">
                                {/* 🌟 NÚT VIEW DETAILS MỚI THÊM VÀO ĐÂY */}
                                <button 
                                    className="btn btn-sm btn-info text-white me-2 shadow-sm" 
                                    onClick={() => onView(exam.id)}
                                    title="View Details"
                                >
                                    <i className="bi bi-eye-fill"></i> View
                                </button>

                                {/* Nút Edit cũ */}
                                <button 
                                    className="btn btn-sm btn-primary me-2 shadow-sm" 
                                    onClick={() => onEdit(exam)}
                                >
                                    <i className="bi bi-pencil-square"></i> Edit
                                </button>
                                
                                {/* Nút Delete cũ */}
                                <button 
                                    className="btn btn-sm btn-danger shadow-sm" 
                                    onClick={() => handleDelete(exam.id)}
                                >
                                    <i className="bi bi-trash-fill"></i> Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default ExamList;