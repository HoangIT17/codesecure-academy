import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Table, Button, Input, Tag, Space, Card, Typography, Tooltip, Select, Pagination } from 'antd';
import { Plus, Search, Edit, Trash2, Eye, RotateCcw, ChevronLeft, ChevronRight } from 'lucide-react';
import Swal from 'sweetalert2';
import { fetchAllClassRooms } from '../../../redux/slices/classRoomSlice';
import classRoomService from '../../../services/classRoomService';
import AppPagination from '../../../components/common/AppPagination';

const { Title } = Typography;

const ClassRoomListPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  // Lấy dữ liệu từ Redux Store
  const { classRooms, loading, pagination } = useSelector((state) => state.classRoom);

  const [searchText, setSearchText] = useState('');
  const [statusFilter, setStatusFilter] = useState(null);

  // Hàm load dữ liệu từ API thông qua Redux Thunk
  const loadData = (page = 0) => {
    dispatch(fetchAllClassRooms({ 
      page, 
      size: 10, 
      keyword: searchText, 
      status: statusFilter 
    }));
  };

  // Load lại khi đổi trạng thái Filter
  useEffect(() => {
    loadData(0);
  }, [statusFilter]);

  const handleDelete = (record) => {

  if (record.currentStudents > 0) {
    Swal.fire({
      title: 'Action Denied!',
      text: `This class has ${record.currentStudents} students. Remove them before deleting.`,
      icon: 'error',
      width: 400,
      confirmButtonColor: '#6c757d'
    });
    return; 
  }

  Swal.fire({
    title: 'Are you sure?',
    text: "Data will be permanently deleted!",
    icon: 'warning',
    width: 400,
    showCancelButton: true,
    confirmButtonColor: '#dc3545',
    cancelButtonColor: '#6c757d',
    confirmButtonText: 'Yes, delete it!',
    cancelButtonText: 'Cancel'
  }).then(async (result) => {
    if (result.isConfirmed) {
      try {
        await classRoomService.delete(record.id);
        Swal.fire({ title: 'Deleted!', icon: 'successfully!', width: 350, timer: 1000, showConfirmButton: false });
        loadData(pagination.current - 1); 
      } catch (err) {
        const errorMsg = err.response?.data?.message || "Failed to delete classroom.";
        Swal.fire({ title: 'ERROR!', text: errorMsg, icon: 'error', width: 350 });
      }
    }
  });
};

  const columns = [
    { 
      title: 'Class Name', 
      dataIndex: 'name', 
      key: 'name',
      render: (text) => <strong style={{ color: '#0d6efd' }}>{text?.toUpperCase()}</strong> 
    },
    { 
      title: 'Course', 
      dataIndex: 'courseTitle', 
      key: 'course',
      render: (text) => <Tag color="blue">{text?.toUpperCase()}</Tag>
    },
    { 
      title: 'Instructor', 
      dataIndex: 'teacherName', 
      key: 'teacher',
      render: (text) => <span className="fw-medium text-muted">{text?.toUpperCase()}</span>
    },
    { 
      title: 'Max Students', 
      align: 'center',
      key: 'capacity',
      render: (_, record) => (
        <Tag color={record.currentStudents >= record.maxStudents ? 'volcano' : 'default'}>
          {record.currentStudents || 0} / {record.maxStudents}
        </Tag>
      )
    },
    {
      title: 'Status',
      dataIndex: 'status',
      align: 'center',
      key: 'status',
      render: (status) => {
        const colors = { 
          UPCOMING: 'cyan', 
          ONGOING: 'processing', 
          FINISHED: 'default', 
          CANCELLED: 'error' 
        };
        return <Tag color={colors[status]} style={{ fontWeight: '700' }}>{status}</Tag>;
      },
    },
    {
      title: 'Actions',
      align: 'center',
      key: 'actions',
      render: (_, record) => (
        <Space size="small">
          <Tooltip title="View Details">
            <Button 
              type="text" 
              shape="circle" 
              icon={<Eye size={18} className="text-muted" />} 
              onClick={() => navigate(`/admin/class-rooms/${record.id}`)} 
            />
          </Tooltip>
          <Tooltip title="Edit">
            <Button 
              type="text" 
              shape="circle" 
              icon={<Edit size={18} style={{ color: '#0d6efd' }} />} 
              onClick={() => navigate(`/admin/class-rooms/edit/${record.id}`)} 
            />
          </Tooltip>
         <Tooltip title={record.currentStudents > 0 ? "Cannot delete class with students" : "Delete"}>
          <Button 
            type="text" 
            shape="circle" 
            onClick={() => handleDelete(record)} 
            disabled={record.currentStudents > 0} 
            icon={
              <Trash2 
                size={18} 
                style={{ color: record.currentStudents > 0 ? '#ccc' : '#dc3545' }} 
              />
            } 
          />
        </Tooltip>
        </Space>
      ),
    },
  ];

  return (
    <Card 
  className="shadow-sm border-0 rounded-xl"
  title={
    <span style={{ fontSize: '20px', fontWeight: 600, margin: 0 }}>
      CLASSROOM MANAGEMENT
    </span>
  }
  extra={
    <Button 
      type="primary" 
      icon={<Plus size={18} />} 
      onClick={() => navigate('/admin/class-rooms/new')}
      style={{ height: 40, padding: '0 24px', borderRadius: '10px', fontWeight: 500 }}
    >
      NEW CLASS
    </Button>
  }
  styles={{ header: { padding: '16px 24px', borderBottom: '1px solid #f0f0f0' } }}
>
  {/* FILTER BAR */}
  <div className="p-4 bg-light border-bottom">
  <div className="d-flex flex-wrap gap-3 align-items-center">
    <Input 
      placeholder="Search by class name..." 
      style={{ width: 420, height: 42 }} 
      prefix={<Search size={16} className="text-muted"/>}
      value={searchText}
      onChange={e => setSearchText(e.target.value)}
      onPressEnter={() => loadData(0)}
      allowClear
    />
    <Select
      placeholder="Filter by Status"
      style={{ width: 150, height: 42 }}
      allowClear
      value={statusFilter}
      onChange={v => setStatusFilter(v)}
      options={[
        { value: 'UPCOMING', label: 'UPCOMING' },
        { value: 'ONGOING', label: 'ONGOING' },
        { value: 'FINISHED', label: 'FINISHED' },
        { value: 'CANCELLED', label: 'CANCELLED' },
      ]}
    />
    <Button 
      type="primary" 
      onClick={() => loadData(0)} 
      style={{ height: 42, padding: '0 30px', borderRadius: '10px' }}
    >
      SEARCH
    </Button>
    <Button 
      onClick={() => {
        setSearchText('');
        setStatusFilter(null);
        loadData(0);
      }} 
      style={{ height: 42, padding: '0 28px', borderRadius: '10px' }}
      icon={<RotateCcw size={16} />}
    >
      Reset
    </Button>
  </div>
</div>

{/* TABLE SECTION */}
<Table 
  columns={columns} 
  dataSource={classRooms} 
  rowKey="id" 
  loading={loading} 
  pagination={false} 
  className="classroom-table"
/>

{/* CUSTOM PAGINATION SECTION - CHỈ HIỆN KHI CÓ TỪ 2 TRANG TRỞ LÊN */}
{pagination.totalPages > 1 && (
  <div className="d-flex justify-content-between align-items-center p-3 bg-white border-top">
    <small className="text-muted fw-medium">
      Showing page <strong>{pagination.current + 1}</strong> of <strong>{pagination.totalPages}</strong>
    </small>
    <nav aria-label="Page navigation example">
      <ul className="pagination mb-0 shadow-sm">
        <li className={`page-item ${pagination.current === 0 ? 'disabled' : ''}`}>
          <button className="page-link" onClick={() => loadData(pagination.current - 1)} disabled={pagination.current === 0}>
            Previous
          </button>
        </li>
        
        {[...Array(pagination.totalPages)].map((_, index) => (
          <li key={index} className={`page-item ${pagination.current === index ? 'active' : ''}`}>
            <button className="page-link" onClick={() => loadData(index)}>
              {index + 1}
            </button>
          </li>
        ))}

        <li className={`page-item ${pagination.current + 1 >= pagination.totalPages ? 'disabled' : ''}`}>
          <button className="page-link" onClick={() => loadData(pagination.current + 1)} disabled={pagination.current + 1 >= pagination.totalPages}>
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

export default ClassRoomListPage;