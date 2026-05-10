import React, { useEffect, useState, useCallback } from 'react';
import { Table, Input, Button, Tag, message, Modal, Space, Typography, Card, Empty, Progress, Row, Col } from 'antd';
import { Search, UserPlus, Trash2, UserCheck, Users } from 'lucide-react';
import classRoomService from '../../../../services/classRoomService';
import StudentSelectionModal from './StudentSelectionModal';
import _ from 'lodash'; // Hoàng nhớ install lodash nhé: npm install lodash

const { Text, Title } = Typography;

const StudentTab = ({ classId, maxStudents, onDataChange }) => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [keyword, setKeyword] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const fetchStudents = async (searchValue) => {
    setLoading(true);
    try {
      const res = await classRoomService.getStudents(classId, { 
        keyword: searchValue, 
        size: 100 
      });
      // Backend trả về mảng lồng trong data.data hoặc data tùy cấu trúc
      const data = res.data?.data?.content || res.data?.content || res.data || [];
      setStudents(data);
    } catch  {
      message.error("COULD NOT LOAD STUDENTS");
    } finally {
      setLoading(false);
    }
  };

  // ✅ Dùng useCallback + debounce để tránh spam API khi gõ search
  const delayedSearch = useCallback(
    _.debounce((val) => fetchStudents(val), 500),
    [classId]
  );

  useEffect(() => {
    fetchStudents(''); 
  }, [classId]);

  const handleSearchChange = (e) => {
    const val = e.target.value;
    setKeyword(val);
    delayedSearch(val); // Chỉ gọi API sau khi người dùng ngừng gõ 0.5s
  };

  const handleAdd = async (studentId) => {
    try {
      await classRoomService.addStudent(classId, studentId);
      message.success("STUDENT ENROLLED!");
      setIsModalOpen(false);
      fetchStudents(keyword); // Load lại danh sách với keyword hiện tại
      if (onDataChange) onDataChange(); // Báo cho trang Detail cập nhật sĩ số ở Header
    } catch (err) {
      message.error(err.response?.data?.message || "ENROLL FAILED");
    }
  };

  const handleRemove = (studentId, name) => {
    Modal.confirm({
      title: 'REMOVE STUDENT',
      icon: <Trash2 size={22} className="text-danger me-2" />,
      content: `Are you sure you want to remove ${name?.toUpperCase()} from this class?`,
      okText: 'REMOVE',
      okType: 'danger',
      cancelText: 'CANCEL',
      onOk: async () => {
        try {
          await classRoomService.removeStudent(classId, studentId);
          message.success("REMOVED SUCCESSFULLY");
          fetchStudents(keyword);
          if (onDataChange) onDataChange();
        } catch { 
          message.error("REMOVE FAILED"); 
        }
      }
    });
  };

  const columns = [
    { 
      title: 'STUDENT NAME', 
      dataIndex: 'studentFullName', 
      key: 'name',
      render: (t) => <Text>{t}</Text> 
    },
    { 
      title: 'EMAIL', 
      dataIndex: 'studentEmail',
      key: 'email'
    },
    { 
      title: 'STATUS', 
      key: 'status',
      render: () => <Tag color="blue" >ACTIVE</Tag> 
    },
    { 
      title: 'ACTION', 
      align: 'center',
      key: 'action',
      render: (_, record) => (
        <Button 
          type="text" 
          danger 
          icon={<Trash2 size={18} />} 
          onClick={() => handleRemove(record.studentId, record.studentFullName)} 
        />
      )
    }
  ];

  const percent = Math.round((students.length / maxStudents) * 100);

  return (
    <div className="p-3">
      <Card className="mb-4 border-0 shadow-sm bg-white">
        <Row align="middle" gutter={[16, 16]}>
          <Col xs={24} md={12}>
            <Space align="center">
              <Users size={24} className="text-primary" />
              <div>
                <Title level={4} className="mb-0">
                  {students.length} / {maxStudents} Students
                </Title>
                <Progress 
                    percent={percent} 
                    size="small" 
                    status={percent >= 100 ? "exception" : "active"} 
                    showInfo={false}
                    style={{ width: 200 }}
                />
              </div>
            </Space>
          </Col>
          <Col xs={24} md={12} className="text-md-end">
            <Space flex-wrap="wrap">
              <Input 
                placeholder="Search by name or email..." 
                prefix={<Search size={16} className="text-muted"/>} 
                allowClear
                value={keyword}
                onChange={handleSearchChange}
                style={{ width: 250 }}
              />
              <Button 
                type="primary" 
                icon={<UserPlus size={18}/>} 
                disabled={students.length >= maxStudents}
                onClick={() => setIsModalOpen(true)}
              >
                Add Student
              </Button>
            </Space>
          </Col>
        </Row>
      </Card>

      <Table 
        dataSource={students} 
        columns={columns} 
        rowKey="studentId" 
        loading={loading}
        pagination={{ pageSize: 10 }}
        className="shadow-sm"
        locale={{ 
          emptyText: <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description="No students found" /> 
        }}
      />

      <StudentSelectionModal 
        visible={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        onSelect={handleAdd}
        enrolledStudentIds={students.map(s => s.studentId)}
        classId={classId} 
      />
    </div>
  );
};

export default StudentTab;