import React, { useEffect, useState } from 'react';
import { Card, Button, Typography, Divider, Spin, Empty, message, Space, Tag } from 'antd';
import { useParams, useNavigate } from 'react-router-dom';
import { 
    ArrowLeftOutlined, 
    EditOutlined, 
    FileTextOutlined, 
    YoutubeOutlined, 
    ReadOutlined,
    PaperClipOutlined 
} from '@ant-design/icons';
import courseLessonService from '../../../services/courseLessonService';

const { Title, Text } = Typography;

const LessonDetails = () => {
    const { courseId, lessonId } = useParams();
    const navigate = useNavigate();
    const [lesson, setLesson] = useState(null);
    const [loading, setLoading] = useState(true);

    // ✅ Hàm làm đẹp tên file (Bỏ UUID)
    const getNiceFileName = (fullPath) => {
        if (!fullPath || typeof fullPath !== 'string') return "Attached Resource";
        const fileName = fullPath.split('/').pop(); 
        if (fileName.includes('_')) {
            return fileName.substring(fileName.indexOf('_') + 1);
        }
        return fileName;
    };

    const formatYoutubeUrl = (url) => {
        if (!url) return "";
        if (url.includes("watch?v=")) return url.replace("watch?v=", "embed/");
        if (url.includes("youtu.be/")) return url.replace("youtu.be/", "www.youtube.com/embed/");
        return url;
    };

    useEffect(() => {
        const fetchDetail = async () => {
            try {
                setLoading(true);
                const res = await courseLessonService.getById(lessonId);
                const data = res.data?.data || res.data;
                if (data) setLesson(data);
            } catch  {
                message.error("Failed to load lesson details!");
            } finally {
                setLoading(false);
            }
        };
        if (lessonId) fetchDetail();
    }, [lessonId]);

    if (loading) return <div style={{ textAlign: 'center', marginTop: 100 }}><Spin size="large" description="Loading lesson data..." /></div>;
    if (!lesson) return <Empty description="Lesson not found" />;

    const rawAttachment = lesson.attachmentUrl || lesson.attachment_url;
    const hasAttachment = rawAttachment && (typeof rawAttachment === 'string' ? rawAttachment.trim() !== "" : true);
    const isFileObject = typeof rawAttachment === 'object' && rawAttachment !== null;

    return (
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 20 }}>
                <Button icon={<ArrowLeftOutlined />} onClick={() => navigate(`/admin/courses/${courseId}/lessons`)}>Back to List</Button>
                <Button type="primary" icon={<EditOutlined />} onClick={() => navigate(`/admin/courses/${courseId}/lessons/edit/${lessonId}`)}>Edit Lesson</Button>
            </div>

            <Card title={<span style={{ fontWeight: 'bold' }}>Lesson Information Preview</span>} variant="outlined" className="shadow-sm">
                <div style={{ marginBottom: 20 }}>
                    <Title level={2} style={{ marginBottom: 8 }}>{lesson.title}</Title>
                    <Space>
                        <Tag color="blue">Order Index: {lesson.orderIndex || lesson.order_index}</Tag>
                        <Tag color="cyan">Course ID: {courseId}</Tag>
                    </Space>
                </div>

                {lesson.videoUrl && (
                    <div style={{ marginBottom: 30, textAlign: 'center' }}>
                        <div style={{ position: 'relative', paddingBottom: '56.25%', height: 0, borderRadius: 12, overflow: 'hidden', background: '#000' }}>
                            <iframe style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }} src={formatYoutubeUrl(lesson.videoUrl)} title="Video Tutorial" frameBorder="0" allowFullScreen></iframe>
                        </div>
                    </div>
                )}

                {hasAttachment ? (
                    <div style={{ marginBottom: 30, padding: '20px', background: '#e6f7ff', borderRadius: 10, border: '1px solid #91d5ff', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <Space size="large">
                            <div style={{ background: '#1890ff', width: 45, height: 45, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><FileTextOutlined style={{ fontSize: '22px', color: '#fff' }} /></div>
                            <div>
                                <Text strong style={{ fontSize: '16px', display: 'block' }}>Learning Resources</Text>
                                <Text type="secondary" italic>{isFileObject ? rawAttachment.name : getNiceFileName(rawAttachment)}</Text>
                            </div>
                        </Space>
                        <Button type="primary" size="large" href={isFileObject ? "#" : `http://localhost:8080${rawAttachment}`} target="_blank" icon={<FileTextOutlined />}>Download Now</Button>
                    </div>
                ) : (
                    <div style={{ marginBottom: 30, padding: '15px', background: '#fafafa', borderRadius: 8, border: '1px dashed #d9d9d9', textAlign: 'center' }}>
                        <Text type="secondary"><PaperClipOutlined /> No attached resources.</Text>
                    </div>
                )}

                <Title level={4}><ReadOutlined /> Detailed Description</Title>
                <div style={{ padding: '20px', background: '#fff', borderRadius: 8, border: '1px solid #f0f0f0' }} dangerouslySetInnerHTML={{ __html: lesson.content || "No description provided." }} />
            </Card>
        </div>
    );
};

export default LessonDetails;