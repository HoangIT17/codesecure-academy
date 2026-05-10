import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, Tabs, Button, Tag, Typography, Row, Col, Descriptions, Spin, message, Space } from 'antd';
import { ArrowLeft, Users, Calendar, Info, Video, ExternalLink } from 'lucide-react';
import classRoomService from '../../../services/classRoomService';
import StudentTab from './components/StudentTab'; 
import ScheduleTab from './components/ScheduleTab'; 

const { Title, Text } = Typography;

const ClassRoomDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [classDetail, setClassDetail] = useState(null);
  const [activeTab, setActiveTab] = useState('1');

  const fetchDetail = async () => {
    if (!id || id === 'undefined') {
      message.error("ID lớp học không hợp lệ!");
      navigate('/admin/class-rooms');
      return;
    }

    try {
      setLoading(true);
      const res = await classRoomService.getById(id);
      const data = res.data?.data || res.data;
      setClassDetail(data);
    } catch (err) {
      console.error("Fetch detail error:", err);
      message.error("FAILED TO LOAD CLASSROOM DETAIL");
      navigate('/admin/class-rooms');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDetail();
  }, [id]);

  if (loading || !classDetail) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '80vh' }}>
        <Spin size="large" tip="LOADING CLASSROOM DATA..." />
      </div>
    );
  }

  

const tabItems = [
  {
    key: '1',
    label: <Space><Info size={16}/>OVERVIEWS</Space>,
    children: (
      <div className="p-3">
        <Descriptions bordered column={2}>
          <Descriptions.Item label="COURSE">{classDetail.courseTitle}</Descriptions.Item>
          <Descriptions.Item label="INSTRUCTOR">{classDetail.teacherName}</Descriptions.Item>
          <Descriptions.Item label="DURATION">{classDetail.startDate} ~ {classDetail.endDate}</Descriptions.Item>
          <Descriptions.Item label="CAPACITY">
              <Tag color="blue">{classDetail.currentStudents || 0} / {classDetail.maxStudents} Students</Tag>
          </Descriptions.Item>
          
          <Descriptions.Item label="STUDY SCHEDULE" span={2}>
             <ScheduleTab schedules={classDetail.schedules} />
          </Descriptions.Item>

          <Descriptions.Item label="MEETING URL" span={2}>
            {classDetail.meetingUrl ? (
              <a href={classDetail.meetingUrl} target="_blank" rel="noreferrer">
                {classDetail.meetingUrl} <ExternalLink size={14} className="ms-1" />
              </a>
            ) : <Text type="secondary">Not set</Text>}
          </Descriptions.Item>
          <Descriptions.Item label="PASSWORD">{classDetail.meetingPassword || "N/A"}</Descriptions.Item>
          <Descriptions.Item label="STATUS">
            <Tag color="processing">{classDetail.status}</Tag>
          </Descriptions.Item>
          <Descriptions.Item label="DESCRIPTION" span={2}>
            <div style={{ whiteSpace: 'pre-line' }}>{classDetail.description || "No description provided."}</div>
          </Descriptions.Item>
        </Descriptions>
      </div>
    ),
  },
  {
    key: '2',
    // ✅ ĐỔI TÊN TAB CHO HAY HƠN
    label: <Space><Users size={16}/>CLASS MEMBERS</Space>, 
    children: <StudentTab classId={id} maxStudents={classDetail.maxStudents} onDataChange={fetchDetail} />,
  },
  // 🗑️ XÓA TAB SCHEDULE CŨ ĐI CHO GỌN
];

  return (
    <div className="p-4">
      <Button 
        icon={<ArrowLeft size={16} />} 
        onClick={() => navigate('/admin/class-rooms')} 
        className="mb-3 border-0 shadow-sm"
      >
        BACK TO LIST
      </Button>

      <Card className="shadow-sm border-0 mb-4">
        <Row align="middle" justify="space-between">
          <Col>
            <Title level={2} className="mb-1 text-primary">{classDetail.name?.toUpperCase()}</Title>
            <Text type="secondary">
              ID: #{classDetail.id} | Created at: {classDetail.createdAt ? new Date(classDetail.createdAt).toLocaleDateString() : 'N/A'}
            </Text>
          </Col>
          <Col>
             <Button 
                type="primary" 
                size="large"
                icon={<Video size={18} />} 
                disabled={!classDetail.meetingUrl} 
                onClick={() => window.open(classDetail.meetingUrl, '_blank')}
                className="rounded-pill"
             >
                Join Meeting
             </Button>
          </Col>
        </Row>
      </Card>

      <Card className="shadow-sm border-0">
        <Tabs 
          activeKey={activeTab} 
          onChange={(key) => setActiveTab(key)}
          items={tabItems} 
          size="large" 
        />
      </Card>
    </div>
  );
};

export default ClassRoomDetailPage;