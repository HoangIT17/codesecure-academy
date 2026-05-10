import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Table, Button, Input, Tag, Space, Card, Typography, Tooltip, Select, InputNumber } from 'antd';
import { Plus, Search, Edit, Trash2, Eye, RefreshCw, ChevronLeft, ChevronRight, BookOpen } from 'lucide-react';
import Swal from 'sweetalert2';

import { fetchAllCourses } from '../../../redux/slices/courseSlice';
import courseService from '../../../services/courseService';

const { Title } = Typography;

const CourseListPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  const { courses, loading, pagination } = useSelector((state) => state.course);
  
  const [searchText, setSearchText] = useState('');
  const [statusFilter, setStatusFilter] = useState(null); 
  const [minPrice, setMinPrice] = useState(null);
  const [maxPrice, setMaxPrice] = useState(null);
  
  const loadData = (page, size = 10) => {
    dispatch(fetchAllCourses({ 
      page, 
      size, 
      keyword: searchText,
      status: statusFilter,   
      minPrice: minPrice,     
      maxPrice: maxPrice,     
      sortBy: 'createdAt',
      direction: 'desc' 
    }));
  };
  
  const currentPage = pagination.current - 1; 
  const totalPages = Math.ceil(pagination.total / 10); 

  useEffect(() => {
    loadData(0);
  }, [dispatch]);

  const handleDelete = (id, title) => {
    Swal.fire({
      title: 'Are you sure?',
      text: `Course "${title}" will be deleted!`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, delete it!',
      reverseButtons: true
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await courseService.deleteCourse(id);
          Swal.fire('Deleted!', 'Course has been removed.', 'success');
          loadData(currentPage);
        } catch {
          Swal.fire('Error!', 'Action failed.', 'error');
        }
      }
    });
  };

  const handleReset = () => {
    setSearchText('');
    setStatusFilter(null);
    setMinPrice(null);
    setMaxPrice(null);
    dispatch(fetchAllCourses({ 
      page: 0, size: 10, keyword: '', status: null, minPrice: null, maxPrice: null, sortBy: 'createdAt', direction: 'desc' 
    }));
  };

  const columns = [
    {
      title: 'Preview',
      dataIndex: 'thumbnail',
      width: 100,
      render: (url) => (
        <img 
          src={url || 'https://placehold.co/600x400?text=No+Image'} 
          alt="thumb" 
          style={{ width: '60px', height: '40px', objectFit: 'cover', borderRadius: '4px' }} 
        />
      ),
    },
    { title: 'Course Title', dataIndex: 'title', key: 'title', render: (text) => <span className="fw-bold">{text}</span> },
    {
      title: 'Price',
      dataIndex: 'price',
      render: (price) => <span className="text-primary fw-bold">{new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price || 0)}</span>,
    },
    {
      title: 'Status',
      dataIndex: 'status',
      render: (status) => <Tag color={status === 'ACTIVE' ? 'green' : 'orange'}>{status}</Tag>,
    },
    { title: 'Instructor', dataIndex: 'creatorName' },
    {
      title: 'Actions',
      align: 'center',
      width: 220, // Tăng độ rộng để chứa thêm nút mới
      render: (_, record) => (
        <Space>
          <Tooltip title="Manage Lessons">
            <Button 
              className="d-flex align-items-center justify-content-center"
              icon={<BookOpen size={16} />} 
              onClick={() => navigate(`/admin/courses/${record.id}/lessons`)} 
              style={{ backgroundColor: '#f0f0f0' }}
            />
          </Tooltip>
          <Tooltip title="View"><Button icon={<Eye size={16} />} onClick={() => navigate(`/admin/courses/${record.id}`)} /></Tooltip>
          <Tooltip title="Edit"><Button type="primary" ghost icon={<Edit size={16} />} onClick={() => navigate(`/admin/courses/edit/${record.id}`)} /></Tooltip>
          <Tooltip title="Delete"><Button danger icon={<Trash2 size={16} />} onClick={() => handleDelete(record.id, record.title)} /></Tooltip>
        </Space>
      ),
    },
  ];

  return (
   <Card 
  className="shadow-sm border-0"
  title={<Title level={4} className="mb-0" style={{ fontSize: '20px', fontWeight: 600 }}>Course Management</Title>}
  extra={
    <Button 
      type="primary" 
      icon={<Plus size={18} />} 
      onClick={() => navigate('/admin/courses/new')}
      style={{ height: 40, padding: '0 20px', borderRadius: '10px', fontWeight: 500 }}
    >
      Add New Course
    </Button>
  }
  styles={{ 
    header: { padding: '16px 24px', borderBottom: '1px solid #f0f0f0' },
    body: { padding: 0 } 
  }} 
>
     <div className="p-4 bg-light border-bottom">
      <div className="d-flex flex-wrap gap-3 justify-content-between align-items-center">
        <div className="d-flex flex-wrap gap-3 align-items-center">
          <Input 
            placeholder="Search by title..." 
            prefix={<Search size={18} />} 
            style={{ width: 260, height: 42 }} 
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            onPressEnter={() => loadData(0)}
          />
          <Select
            placeholder="Filter by Status"
            style={{ width: 180, height: 42 }}
            allowClear
            value={statusFilter}
            onChange={(value) => setStatusFilter(value)}
            options={[
              { value: 'ACTIVE', label: 'ACTIVE' },
              { value: 'INACTIVE', label: 'INACTIVE' },
              { value: 'DRAFT', label: 'DRAFT' },
            ]}
          />
          <InputNumber
            placeholder="Min Price (₫)"
            style={{ width: 160, height: 42 }}
            min={0}
            value={minPrice}
            onChange={(value) => setMinPrice(value)}
            onPressEnter={() => loadData(0)}
          />
          <span className="text-muted fw-bold">-</span>
          <InputNumber
            placeholder="Max Price (₫)"
            style={{ width: 160, height: 42 }}
            min={0}
            value={maxPrice}
            onChange={(value) => setMaxPrice(value)}
            onPressEnter={() => loadData(0)}
          />
          <Button type="primary" icon={<Search size={16} />} onClick={() => loadData(0)} style={{ height: 42, padding: '0 20px' }}>
            Filter
          </Button>
        </div>
        
        <Button icon={<RefreshCw size={18} />} onClick={handleReset} style={{ height: 42, padding: '0 20px' }}>
          Reset Filters
        </Button>
      </div>
    </div>

    {/* TABLE SECTION */}
<Table
  columns={columns}
  dataSource={courses}
  rowKey="id"
  loading={loading}
  pagination={false}
/>

{/* CUSTOM PAGINATION SECTION - CHỈ HIỆN KHI CÓ TỪ 2 TRANG TRỞ LÊN */}
{totalPages > 1 && (
  <div className="d-flex justify-content-between align-items-center p-3 bg-white border-top">
    <small className="text-muted fw-medium">
      Showing page <strong>{currentPage + 1}</strong> of <strong>{totalPages}</strong>
    </small>
    <nav aria-label="Course navigation">
      <ul className="pagination mb-0 shadow-sm">
        <li className={`page-item ${currentPage === 0 ? 'disabled' : ''}`}>
          <button className="page-link" onClick={() => loadData(currentPage - 1)} disabled={currentPage === 0}>
            Previous
          </button>
        </li>
        
        {[...Array(totalPages)].map((_, index) => (
          <li key={index} className={`page-item ${currentPage === index ? 'active' : ''}`}>
            <button className="page-link" onClick={() => loadData(index)}>
              {index + 1}
            </button>
          </li>
        ))}

        <li className={`page-item ${currentPage + 1 >= totalPages ? 'disabled' : ''}`}>
          <button className="page-link" onClick={() => loadData(currentPage + 1)} disabled={currentPage + 1 >= totalPages}>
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

export default CourseListPage;