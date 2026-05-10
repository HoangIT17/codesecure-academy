import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Swal from 'sweetalert2';
import { fetchQuestions, saveQuestion, removeQuestion } from '../../../redux/slices/questionSlice';
import QuestionList from './components/QuestionList';
import QuestionFilter from './components/QuestionFilter';
import QuestionModal from './components/QuestionModal';

// 🌟 Import CSS Module
import styles from './QuestionManagement.module.css';

const QuestionManagement = () => {
    const dispatch = useDispatch();
    const { list, loading } = useSelector((state) => state.question);
    
    const [showModal, setShowModal] = useState(false);
    const [editingData, setEditingData] = useState(null);
    const [isViewOnly, setIsViewOnly] = useState(false);
    const [filters, setFilters] = useState({ keyword: '', type: '' });

    useEffect(() => {
        const promise = dispatch(fetchQuestions(filters));
        return () => promise.abort();
    }, [dispatch, filters]);

    const handleFilterChange = (key, value) => {
        setFilters(prev => ({ ...prev, [key]: value }));
    };

    const handleCreate = () => {
        setEditingData(null);
        setIsViewOnly(false);
        setShowModal(true);
    };

    const handleEdit = (question) => {
        setEditingData(question);
        setIsViewOnly(false);
        setShowModal(true);
    };

    const handleView = (question) => {
        setEditingData(question);
        setIsViewOnly(true);
        setShowModal(true);
    };

    const handleCloseModal = () => {
        setShowModal(false);
        setEditingData(null);
    };

    const handleSave = async (payload) => {
        try {
            // 🌟 GIẢI THÍCH: Nhờ Backend đã trả về Object kèm ID, 
            // nên Redux Action 'saveQuestion' sẽ chạy cực mượt.
            await dispatch(saveQuestion({ id: editingData?.id, data: payload })).unwrap();
            
            handleCloseModal();
            
            Swal.fire({
                icon: 'success',
                title: 'Success!',
                text: editingData ? 'Question updated successfully.' : 'New question added to bank.',
                timer: 1500,
                showConfirmButton: false,
                color: '#006D5B'
            });

            // Refresh list để đảm bảo thứ tự hiển thị chuẩn từ Database
            dispatch(fetchQuestions(filters));
        } catch (error) {
            // Lỗi 400/500 từ Backend sẽ rơi vào đây
            console.error("Save Error:", error);
        }
    };

    const handleDelete = async (id) => {
        try {
            await dispatch(removeQuestion(id)).unwrap();
            Swal.fire({
                icon: 'success',
                title: 'Deleted!',
                timer: 1200,
                showConfirmButton: false
            });
        } catch {
            Swal.fire('Error', 'Could not delete the question.', 'error');
        }
    };

    return (
        <div className={`container-fluid px-4 py-4 ${styles.pageContainer}`}>
            
            <div className="d-flex justify-content-between align-items-end mb-4">
                <div>
                    <nav aria-label="breadcrumb">
                        <ol className="breadcrumb mb-1">
                            <li className="breadcrumb-item text-muted small">Examination</li>
                            <li className={`breadcrumb-item active small ${styles.breadcrumbActive}`}>Question Bank</li>
                        </ol>
                    </nav>
                    <h2 className={`fw-bold mb-0 ${styles.headerTitle}`}>
                        <i className="fa-solid fa-database me-2"></i>Question Bank
                    </h2>
                </div>
                
                <button 
                    className={`btn shadow-sm px-4 rounded-pill d-flex align-items-center gap-2 ${styles.btnCreate}`} 
                    onClick={handleCreate}
                >
                    <i className="fa-solid fa-plus-circle fs-5"></i> 
                    <span>New Question</span>
                </button>
            </div>

            <hr className="mb-4 opacity-10" />

            {/* --- Bộ lọc --- */}
            <QuestionFilter onFilterChange={handleFilterChange} />

            {/* --- Danh sách dữ liệu --- */}
            <div className="card border-0 shadow-sm overflow-hidden" style={{ borderRadius: '15px' }}>
                {loading ? (
                    <div className={styles.loadingWrapper}>
                        <div className={`spinner-border ${styles.spinner}`} role="status">
                            <span className="visually-hidden">Loading...</span>
                        </div>
                        <p className="mt-3 text-muted fw-bold italic">Synchronizing with Database...</p>
                    </div>
                ) : (
                    <QuestionList 
                        questions={list} 
                        onEdit={handleEdit}
                        onDelete={handleDelete}
                        onView={handleView}
                    />
                )}
            </div>

            {/* --- Modal Đa Năng --- */}
            <QuestionModal 
                show={showModal} 
                onClose={handleCloseModal} 
                onSave={handleSave}
                editingData={editingData}
                isViewOnly={isViewOnly}
            />
        </div>
    );
};

export default QuestionManagement;