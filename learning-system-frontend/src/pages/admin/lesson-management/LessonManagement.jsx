import React, { useEffect, useState, useMemo } from 'react';
import { Button, Input, Popconfirm, message, Card } from 'antd';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchLessonsByCourse } from '../../../redux/slices/courseLessonSlice';
import courseLessonService from '../../../services/courseLessonService';
import { PlusOutlined, EditOutlined, DeleteOutlined, EyeOutlined, SearchOutlined } from '@ant-design/icons';
import { RotateCcw } from 'lucide-react';

const LessonManagement = () => {
    const { courseId } = useParams();
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { lessons, loading } = useSelector((state) => state.courseLesson);
    const [searchText, setSearchText] = useState('');
    const [currentPage, setCurrentPage] = useState(0);

    useEffect(() => {
        dispatch(fetchLessonsByCourse(courseId));
    }, [dispatch, courseId]);

    // Filter lessons based on search text
    const filteredLessons = useMemo(() => {
        if (!searchText) return lessons;
        return lessons.filter(lesson =>
            lesson.title.toLowerCase().includes(searchText.toLowerCase())
        );
    }, [lessons, searchText]);

    // Calculate pagination
    const pageSize = 10;
    const totalPages = Math.ceil(filteredLessons.length / pageSize);

    // Get current page data
    const getCurrentPageData = () => {
        const start = currentPage * pageSize;
        const end = start + pageSize;
        return filteredLessons.slice(start, end);
    };

    const handleDelete = async (id) => {
        try {
            await courseLessonService.delete(id);
            message.success("Lesson deleted successfully!");
            dispatch(fetchLessonsByCourse(courseId));
        } catch {
            message.error("Failed to delete lesson.");
        }
    };

    const handleSearch = () => {
        setCurrentPage(0);
    };

    const handleReset = () => {
        setSearchText('');
        setCurrentPage(0);
    };

    const handleSearchChange = (e) => {
        setSearchText(e.target.value);
        setCurrentPage(0); 
    };

    

    return (
        <Card 
            title={<span style={{ fontSize: '20px', fontWeight: 600 }}>Lesson Management - Course ID: {courseId}</span>}
            extra={
                <button 
                    onClick={() => navigate('create')}
                    style={{
                        height: '40px',
                        padding: '0 24px',
                        borderRadius: '10px',
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        border: 'none',
                        color: 'white',
                        fontWeight: 500,
                        cursor: 'pointer',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '8px',
                        transition: 'all 0.2s'
                    }}
                    onMouseEnter={e => {
                        e.currentTarget.style.transform = 'translateY(-1px)';
                        e.currentTarget.style.boxShadow = '0 4px 12px rgba(102, 126, 234, 0.4)';
                    }}
                    onMouseLeave={e => {
                        e.currentTarget.style.transform = 'translateY(0)';
                        e.currentTarget.style.boxShadow = 'none';
                    }}
                >
                    <PlusOutlined /> Add New Lesson
                </button>
            }
            styles={{ 
                header: { padding: '16px 24px', borderBottom: '1px solid #f0f0f0' },
                body: { padding: 0 }
            }}
        >
            {/* FILTER BAR */}
            <div style={{ padding: '16px 24px', background: '#f8f9fa', borderBottom: '1px solid #f0f0f0' }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center' }}>
                    <Input
                        placeholder="Search by lesson title..."
                        prefix={<SearchOutlined />}
                        value={searchText}
                        onChange={handleSearchChange}
                        onPressEnter={handleSearch}
                        style={{ width: 400, height: 42 }}
                        allowClear
                    />
                    <button 
                        onClick={handleSearch} 
                        style={{
                            height: '42px',
                            padding: '0 40px',
                            borderRadius: '10px',
                            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                            border: 'none',
                            color: 'white',
                            fontWeight: 500,
                            cursor: 'pointer',
                            transition: 'all 0.2s'
                        }}
                        onMouseEnter={e => {
                            e.currentTarget.style.transform = 'translateY(-1px)';
                            e.currentTarget.style.boxShadow = '0 4px 12px rgba(102, 126, 234, 0.4)';
                        }}
                        onMouseLeave={e => {
                            e.currentTarget.style.transform = 'translateY(0)';
                            e.currentTarget.style.boxShadow = 'none';
                        }}
                    >
                        Search
                    </button>
                    <button 
                        onClick={handleReset}
                        style={{
                            height: '42px',
                            padding: '0 30px',
                            borderRadius: '10px',
                            background: 'white',
                            border: '1px solid #053b71ff',
                            color: '#0b4f9dff',
                            cursor: 'pointer',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '8px',
                            transition: 'all 0.2s'
                        }}
                        onMouseEnter={e => {
                            e.currentTarget.style.background = '#f8f9fa';
                            e.currentTarget.style.borderColor = '#667eea';
                            e.currentTarget.style.color = '#667eea';
                            e.currentTarget.style.transform = 'translateY(-1px)';
                        }}
                        onMouseLeave={e => {
                            e.currentTarget.style.background = 'white';
                            e.currentTarget.style.borderColor = '#e9ecef';
                            e.currentTarget.style.color = '#6c757d';
                            e.currentTarget.style.transform = 'translateY(0)';
                        }}
                    >
                        <RotateCcw size={16} /> Reset
                    </button>
                </div>
            </div>

            {/* TABLE SECTION */}
            <div className="table-responsive">
                <table className="table table-hover align-middle mb-0" style={{ width: '100%' }}>
                    <thead className="table-light">
                        <tr>
                            <th style={{ padding: '12px 16px', width: '80px' }}>Order</th>
                            <th style={{ padding: '12px 16px' }}>Lesson Title</th>
                            <th style={{ padding: '12px 16px', width: '100px' }}>Type</th>
                            <th style={{ padding: '12px 16px', width: '150px', textAlign: 'right' }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
    {loading ? (
        <tr>
            <td colSpan="4" style={{ textAlign: 'center', padding: '40px' }}>
                Loading...
            </td>
        </tr>
    ) : getCurrentPageData().length === 0 ? (
        <tr>
            <td colSpan="4" style={{ textAlign: 'center', padding: '40px' }}>
                No lessons found
            </td>
        </tr>
    ) : (
        getCurrentPageData().map((record) => (
            <tr key={record.id}>
                <td style={{ padding: '12px 16px' }}>{record.orderIndex}</td>
                <td style={{ padding: '12px 16px' }}>{record.title}</td>
                <td style={{ padding: '12px 16px' }}>
                    <span style={{
                        background: '#e6f4ff',
                        color: '#1677ff',
                        padding: '4px 12px',
                        borderRadius: '20px',
                        fontSize: '12px',
                        fontWeight: 500
                    }}>
                        {record.type || 'VIDEO'}
                    </span>
                </td>
                <td style={{ padding: '12px 16px', textAlign: 'right' }}>
                    <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                        <button 
                            onClick={() => navigate(`/admin/courses/${courseId}/lessons/details/${record.id}`)}
                            style={{
                                width: '32px',
                                height: '32px',
                                borderRadius: '8px',
                                border: '1px solid #e9ecef',
                                background: 'white',
                                display: 'inline-flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                cursor: 'pointer',
                                transition: 'all 0.2s'
                            }}
                            onMouseEnter={e => {
                                e.currentTarget.style.background = '#f8f9fa';
                                e.currentTarget.style.transform = 'translateY(-1px)';
                            }}
                            onMouseLeave={e => {
                                e.currentTarget.style.background = 'white';
                                e.currentTarget.style.transform = 'translateY(0)';
                            }}
                        >
                            <EyeOutlined style={{ fontSize: '16px', color: '#0d6efd' }} />
                        </button>
                        <button 
                            onClick={() => navigate(`/admin/courses/${courseId}/lessons/edit/${record.id}`)}
                            style={{
                                width: '32px',
                                height: '32px',
                                borderRadius: '8px',
                                border: '1px solid #e9ecef',
                                background: 'white',
                                display: 'inline-flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                cursor: 'pointer',
                                transition: 'all 0.2s'
                            }}
                            onMouseEnter={e => {
                                e.currentTarget.style.background = '#f8f9fa';
                                e.currentTarget.style.transform = 'translateY(-1px)';
                            }}
                            onMouseLeave={e => {
                                e.currentTarget.style.background = 'white';
                                e.currentTarget.style.transform = 'translateY(0)';
                            }}
                        >
                            <EditOutlined style={{ fontSize: '16px', color: '#ffc107' }} />
                        </button>
                        <Popconfirm 
                            title="Are you sure to delete this lesson?" 
                            onConfirm={() => handleDelete(record.id)}
                            okText="Yes"
                            cancelText="No"
                        >
                            <button
                                style={{
                                    width: '32px',
                                    height: '32px',
                                    borderRadius: '8px',
                                    border: '1px solid #e9ecef',
                                    background: 'white',
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    cursor: 'pointer',
                                    transition: 'all 0.2s'
                                }}
                                onMouseEnter={e => {
                                    e.currentTarget.style.background = '#fee2e2';
                                    e.currentTarget.style.transform = 'translateY(-1px)';
                                }}
                                onMouseLeave={e => {
                                    e.currentTarget.style.background = 'white';
                                    e.currentTarget.style.transform = 'translateY(0)';
                                }}
                            >
                                <DeleteOutlined style={{ fontSize: '16px', color: '#dc3545' }} />
                            </button>
                        </Popconfirm>
                    </div>
                </td>
            </tr>
        ))
    )}
</tbody>
                </table>
            </div>

            {/* CUSTOM PAGINATION SECTION - CHỈ HIỆN KHI CÓ TỪ 2 TRANG TRỞ LÊN */}
            {totalPages > 1 && (
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 16px', background: 'white', borderTop: '1px solid #f0f0f0' }}>
                    <small style={{ color: '#6c757d' }}>
                        Showing page <strong>{currentPage + 1}</strong> of <strong>{totalPages}</strong>
                    </small>
                    <nav>
                        <ul style={{ display: 'flex', gap: '5px', margin: 0, padding: 0, listStyle: 'none' }}>
                            <li>
                                <button 
                                    style={{ padding: '8px 16px', borderRadius: '8px', border: '1px solid #dee2e6', background: 'white', cursor: currentPage === 0 ? 'not-allowed' : 'pointer', opacity: currentPage === 0 ? 0.5 : 1 }}
                                    onClick={() => setCurrentPage(currentPage - 1)} 
                                    disabled={currentPage === 0}
                                >
                                    Previous
                                </button>
                            </li>
                            
                            {[...Array(totalPages)].map((_, index) => (
                                <li key={index}>
                                    <button 
                                        style={{ 
                                            minWidth: '40px', 
                                            padding: '8px 0', 
                                            borderRadius: '8px', 
                                            border: currentPage === index ? '1px solid #667eea' : '1px solid #dee2e6',
                                            background: currentPage === index ? '#667eea' : 'white',
                                            color: currentPage === index ? 'white' : '#333',
                                            cursor: 'pointer',
                                            textAlign: 'center'
                                        }}
                                        onClick={() => setCurrentPage(index)}
                                    >
                                        {index + 1}
                                    </button>
                                </li>
                            ))}

                            <li>
                                <button 
                                    style={{ padding: '8px 16px', borderRadius: '8px', border: '1px solid #dee2e6', background: 'white', cursor: currentPage + 1 >= totalPages ? 'not-allowed' : 'pointer', opacity: currentPage + 1 >= totalPages ? 0.5 : 1 }}
                                    onClick={() => setCurrentPage(currentPage + 1)} 
                                    disabled={currentPage + 1 >= totalPages}
                                >
                                    Next
                                </button>
                            </li>
                        </ul>
                    </nav>
                </div>
            )}
        </Card>
    );
};

export default LessonManagement;