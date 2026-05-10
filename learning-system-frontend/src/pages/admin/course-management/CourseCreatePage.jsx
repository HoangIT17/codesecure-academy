import React, { useState } from 'react';
import { Card, message, Form } from 'antd';
import { useNavigate } from 'react-router-dom';
import courseService from '../../../services/courseService';
import CourseForm from './CourseForm';

const CourseCreatePage = () => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleFinish = async (values) => {
    setLoading(true);
    try {
      await courseService.createCourse(values);
      message.success("Course created successfully!");
      navigate('/admin/courses');
    } catch (error) {
      message.error(error.response?.data?.message || "Failed to create course");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card title={<h4 className="mb-0">Create New Course</h4>}>
      <CourseForm form={form} onFinish={handleFinish} loading={loading} isEdit={false} />
    </Card>
  );
};

export default CourseCreatePage;