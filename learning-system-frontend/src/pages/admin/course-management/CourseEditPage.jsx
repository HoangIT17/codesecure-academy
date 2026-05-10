import React, { useEffect, useState } from 'react';
import { Spin, message } from 'antd';
import { useParams, useNavigate } from 'react-router-dom';
import courseService from '../../../services/courseService';
import CourseForm from './CourseForm';

const CourseEditPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [loading, setLoading] = useState(true);
  const [courseData, setCourseData] = useState(null);

  useEffect(() => {
    const fetchDetail = async () => {
      try {
        const res = await courseService.getCourseById(id);
        
        // Tùy theo cấu trúc BaseResponse của Backend, dữ liệu thật thường nằm ở res.data.data
        // Nếu Backend trả thẳng Object thì là res.data
        const data = res.data?.data || res.data; 
        
        setCourseData(data);
      } catch {
        message.error("Course not found!");
        navigate('/admin/courses');
      } finally {
        setLoading(false);
      }
    };
    
    fetchDetail();
  }, [id, navigate]);

  return (
    // Hiển thị vòng xoay loading trong lúc chờ API trả về dữ liệu
    <Spin spinning={loading} tip="Loading course details...">
      
      {/* QUAN TRỌNG: Chỉ render Form khi đã có dữ liệu (courseData khác null) 
          Thì react-hook-form mới lấy được defaultValues để in ra màn hình */}
      {!loading && courseData && (
        <CourseForm initialData={courseData} isEdit={true} />
      )}
      
    </Spin>
  );
};

export default CourseEditPage;