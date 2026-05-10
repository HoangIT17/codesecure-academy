import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, Button, Descriptions, Tag, Divider, Space, Spin, Typography, Empty } from 'antd';
import { ArrowLeft, Edit, PlayCircle, BookOpen, Clock, DollarSign } from 'lucide-react';
import courseService from '../../../services/courseService';

const { Title, Text } = Typography;

const CourseDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDetail = async () => {
      try {
        const res = await courseService.getCourseById(id);
        setCourse(res.data);
      } catch (error) {
        console.error("Failed to fetch course:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchDetail();
  }, [id]);

  if (loading) return <div className="text-center mt-5"><Spin size="large" /></div>;
  if (!course) return <Empty description="Course not found" />;

  return (
    <div className="animate__animated animate__fadeIn">
      {/* Header Actions */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <Button icon={<ArrowLeft size={18} />} onClick={() => navigate('/admin/courses')}>
          Back to List
        </Button>
        <Button type="primary" icon={<Edit size={18} />} onClick={() => navigate(`/admin/courses/edit/${id}`)}>
          Edit Course Information
        </Button>
      </div>

      <div className="row">
        {/* Left Side: Basic Info */}
        <div className="col-md-8">
          <Card bordered={false} className="shadow-sm mb-4">
            <Title level={3}>{course.title}</Title>
            <Text type="secondary" className="d-block mb-4">
              Created by: <b className="text-dark">{course.creatorName}</b>
            </Text>
            
            <Divider orientation="left">Course Description</Divider>
            <div style={{ whiteSpace: 'pre-line', color: '#555', lineHeight: '1.8' }}>
              {course.description || "No description provided."}
            </div>
          </Card>

          {/* Sau này Hoàng sẽ code phần Lesson List ở đây */}
          <Card bordered={false} className="shadow-sm" title={<><BookOpen size={18} className="me-2"/>Curriculum / Lessons</>}>
             <Empty description="No lessons uploaded yet." />
             <Button type="dashed" block icon={<PlayCircle size={18} />} className="mt-3">
                Add First Lesson
             </Button>
          </Card>
        </div>

        {/* Right Side: Stats & Thumbnail */}
        <div className="col-md-4">
          <Card bordered={false} className="shadow-sm overflow-hidden p-0 mb-4">
            <img 
              src={course.thumbnail || 'https://placehold.co/600x400?text=No+Thumbnail'} 
              alt="thumbnail" 
              className="w-100" 
              style={{ objectFit: 'cover', height: '200px' }}
            />
            <div className="p-3">
               <div className="d-flex justify-content-between align-items-center mb-3">
                  <Tag color={course.status === 'ACTIVE' ? 'green' : 'orange'}>{course.status}</Tag>
                  <Title level={4} className="m-0 text-primary">
                    {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(course.price)}
                  </Title>
               </div>
               
               <Descriptions column={1} size="small" bordered>
                  <Descriptions.Item label={<><Clock size={14}/> Duration</>}>TBD</Descriptions.Item>
                  <Descriptions.Item label={<><BookOpen size={14}/> Lessons</>}>0 Lessons</Descriptions.Item>
                  <Descriptions.Item label={<><DollarSign size={14}/> ID</>}>{course.id}</Descriptions.Item>
               </Descriptions>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default CourseDetailsPage;