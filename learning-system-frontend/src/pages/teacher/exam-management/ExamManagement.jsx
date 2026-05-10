import React, { useEffect, useState, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
// 🌟 Đã Import đầy đủ các actions cần thiết
import { 
    getExamsAction, 
    getExamDetailsAction, 
    createExamAction, 
    updateExamAction 
} from '../../../redux/slices/examSlice';

import ExamList from './components/ExamList';
import ExamFilter from './components/ExamFilter';
import ExamModal from './components/ExamModal';
import Pagination from './components/Pagination';
import ExamDetailsModal from './components/ExamDetailsModal';

import Swal from 'sweetalert2';

const ExamManagement = () => {
    const dispatch = useDispatch();
    
    const { 
        list = [], 
        loading = false, 
        pagination = { totalElements: 0, totalPages: 0, size: 10, number: 0 }, 
        error = null,
        examDetails = null,
        detailsLoading = false
    } = useSelector(state => state.exams || {});

    const [showModal, setShowModal] = useState(false);
    const [showDetailsModal, setShowDetailsModal] = useState(false);
    const [selectedExam, setSelectedExam] = useState(null);
    const [params, setParams] = useState({ 
        page: 0, 
        size: 10,
        keyword: '',
        classId: '',
        useLockdownBrowser: ''
    });

    useEffect(() => {
        dispatch(getExamsAction(params));
    }, [dispatch, params]);

    const handleFilter = useCallback((filterData) => {
        setParams(prev => ({ ...prev, ...filterData, page: 0 }));
    }, []);

    const handlePageChange = (newPage) => {
        setParams(prev => ({ ...prev, page: newPage }));
    };

    // 🌟 HÀM XỬ LÝ LƯU (Đã sử dụng payload)
    const handleSave = async (payload) => {
        try {
            if (selectedExam) {
                // Sửa đề thi
                await dispatch(updateExamAction({ id: selectedExam.id, data: payload })).unwrap();
                Swal.fire('Updated!', 'Exam has been updated.', 'success');
            } else {
                // Tạo mới đề thi
                const targetClassId = params.classId || 3; // Lấy classId từ params hoặc mặc định
                await dispatch(createExamAction({ classId: targetClassId, data: payload })).unwrap();
                Swal.fire('Created!', 'New exam added successfully.', 'success');
            }
            
            setShowModal(false);
            dispatch(getExamsAction(params)); // Tải lại danh sách
        } catch (err) {
            Swal.fire('Error!', err.message || 'Action failed', 'error');
        }
    };

    const handleEdit = async (exam) => {
    // 1. Gọi API lấy chi tiết (Để có đầy đủ questionIds từ Backend mới)
    const resultAction = await dispatch(getExamDetailsAction(exam.id));

    if (getExamDetailsAction.fulfilled.match(resultAction)) {
        // 2. Khi lấy được full data rồi mới set vào Selected và mở Modal
        setSelectedExam(resultAction.payload); 
        setShowModal(true);
    } else {
        Swal.fire('Error', 'No exam details found', 'error');
    }
};

    const handleAddNew = () => {
        setSelectedExam(null);
        setShowModal(true);
    };

    const handleViewDetails = (examId) => {
        dispatch(getExamDetailsAction(examId));
        setShowDetailsModal(true);
    };

    return (
        <div className="container-fluid p-4" style={{ minHeight: '100vh', backgroundColor: '#f4f7f6' }}>
            
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h2 className="text-primary fw-bold mb-1">🎓 Exam Management</h2>
                    <p className="text-muted small mb-0">Manage and configure class examinations</p>
                </div>
                <button className="btn btn-primary shadow px-4 py-2 fw-bold" onClick={handleAddNew}>
                    <i className="bi bi-plus-lg me-2"></i>New Exam
                </button>
            </div>

            <ExamFilter onFilter={handleFilter} />

            <div className="card border-0 shadow-sm rounded-3">
                <div className="card-body p-0">
                    {loading ? (
                        <div className="d-flex justify-content-center align-items-center" style={{ height: '300px' }}>
                            <div className="spinner-border text-primary" role="status"></div>
                        </div>
                    ) : (
                        <>
                            <ExamList 
                                exams={list} 
                                onEdit={handleEdit} 
                                onView={handleViewDetails} 
                            />
                            
                            <div className="p-3 border-top bg-light rounded-bottom">
                                <Pagination pagination={pagination} onPageChange={handlePageChange} />
                            </div>
                        </>
                    )}
                </div>
            </div>

            <ExamModal 
                key={selectedExam?.id || 'new-exam'} 
                show={showModal} 
                onClose={() => setShowModal(false)} 
                editData={selectedExam}
                onSave={handleSave}
            />

            <ExamDetailsModal 
                show={showDetailsModal} 
                onClose={() => setShowDetailsModal(false)} 
                details={examDetails} 
                loading={detailsLoading}
            />

            {error && !loading && (
                <div className="alert alert-danger mt-3 shadow-sm border-0">
                    <i className="bi bi-exclamation-octagon-fill me-2"></i>{error}
                </div>
            )}
        </div>
    );
};

export default ExamManagement;