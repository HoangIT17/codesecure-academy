import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, message, Spin } from 'antd';
import ClassRoomForm from './components/ClassRoomForm';
import classRoomService from '../../../services/classRoomService';
import courseService from '../../../services/courseService'; // Cần thêm service này
import userService from '../../../services/userService';     // Cần thêm service này

const ClassRoomCreatePage = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  
  // 1. Tạo State để lưu danh sách đổ vào Select
  const [courses, setCourses] = useState([]);
  const [teachers, setTeachers] = useState([]);

  useEffect(() => {
    // TRONG FILE ClassRoomCreatePage.jsx
const loadInitialData = async () => {
  try {
    setFetching(true);
    // 1. Gọi đúng tên hàm bạn đã định nghĩa trong file Service
    const [courseRes, userRes] = await Promise.all([
      courseService.getAllCourses({ size: 100 }), // Đổi từ .getAll thành .getAllCourses
      userService.getAllUsers({ role: 'TEACHER', size: 100 }) // Gọi getAllUsers kèm filter role
    ]);

    // 2. Map dữ liệu (Lưu ý: Backend của Hoàng thường bọc trong data.data)
    const courseOptions = (courseRes.data?.data?.content || courseRes.data?.content || []).map(c => ({
      value: c.id,
      label: c.title?.toUpperCase()
    }));

    // Vì userService chưa có hàm lọc riêng Teacher, ta lọc tạm ở FE hoặc dùng getAllUsers
    const teacherOptions = (userRes.data?.data?.content || userRes.data?.content || []).map(t => ({
      value: t.id,
      label: t.fullName?.toUpperCase()
    }));

    setCourses(courseOptions);
    setTeachers(teacherOptions);
  } catch (err) {
    console.error("Fetch error:", err);
    message.error("FAILED TO LOAD COURSE/TEACHER DATA");
  } finally {
    setFetching(false);
  }
};

    loadInitialData();
  }, []);

  const handleCreate = async (values) => {
    setLoading(true);
    try {
      // Format payload trước khi gửi lên Backend
      const payload = {
        ...values,
        startDate: values.dateRange[0].format('YYYY-MM-DD'),
        endDate: values.dateRange[1].format('YYYY-MM-DD'),
        schedules: (values.schedules || []).map(s => ({
          dayOfWeek: s.dayOfWeek,
          slot: s.slot
        }))
      };
      delete payload.dateRange;

      await classRoomService.create(payload);
      message.success("CLASSROOM CREATED SUCCESSFULLY!");
      navigate('/admin/class-rooms');
    } catch (err) {
      message.error(err.response?.data?.message || "Error creating classroom");
    } finally {
      setLoading(false);
    }
  };

  if (fetching) return <div className="text-center p-5"><Spin size="large" description="LOADING DATA..." /></div>;
  return (
    <Card title={<strong className="text-uppercase">Create New Classroom</strong>} className="shadow-sm border-0">
      <ClassRoomForm 
        onFinish={handleCreate} 
        loading={loading}
        courses={courses}
        teachers={teachers}
      />
    </Card>
  );
};

export default ClassRoomCreatePage;