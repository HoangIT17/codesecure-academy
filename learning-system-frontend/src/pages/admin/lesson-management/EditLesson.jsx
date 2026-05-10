import React, { useEffect, useState } from 'react';
import { Card, message, Spin, Empty } from 'antd';
import { useParams, useNavigate } from 'react-router-dom';
import LessonForm from './LessonForm';
import courseLessonService from '../../../services/courseLessonService';

const EditLesson = () => {
    const { courseId, lessonId } = useParams();
    const navigate = useNavigate();
    const [initialData, setInitialData] = useState(null);
    const [fetching, setFetching] = useState(true);
    const [loading, setLoading] = useState(false);

    // 1. Load dữ liệu bài học cũ để đổ vào Form
    useEffect(() => {
        const loadLesson = async () => {
            try {
                setFetching(true);
                const res = await courseLessonService.getById(lessonId);
                // Xử lý linh hoạt cấu trúc response của bạn
                const dataFromApi = res.data?.data || res.data;
                
                if (dataFromApi) {
                    setInitialData(dataFromApi);
                } else {
                    message.error("Lesson data not found!");
                }
            } catch (error) {
                console.error("Fetch Error:", error);
                message.error("Failed to fetch lesson details!");
                navigate(`/admin/courses/${courseId}/lessons`);
            } finally {
                setFetching(false);
            }
        };
        if (lessonId) loadLesson();
    }, [lessonId, courseId, navigate]);

    // 2. Hàm xử lý khi nhấn nút Save (Update)
    const handleUpdate = async (values) => {
        setLoading(true);
        try {
            const formData = new FormData();

            // Đưa các trường text vào FormData
            formData.append('title', values.title);
            formData.append('content', values.content || "");
            formData.append('videoUrl', values.videoUrl || "");
            formData.append('orderIndex', values.orderIndex);
            formData.append('courseId', courseId);
            
            // Nếu người dùng chọn nhập link thủ công
            if (values.attachmentUrl) {
                formData.append('attachmentUrl', values.attachmentUrl);
            }

            // Lấy file từ input (Yêu cầu bên LessonForm.jsx có id="lessonFile")
            const fileInput = document.getElementById('lessonFile'); 
            if (fileInput && fileInput.files[0]) {
                formData.append('file', fileInput.files[0]);
            }

            // Gọi service (Sử dụng hàm updateWithFile đã thêm vào service)
            await courseLessonService.updateWithFile(lessonId, formData);

            message.success("Lesson updated successfully!");
            // Quay về danh sách bài học
            navigate(`/admin/courses/${courseId}/lessons`);
        } catch (error) {
            console.error("Update Error:", error);
            if (error.response?.status === 401 || error.response?.status === 403) {
                message.error("Phiên đăng nhập hết hạn hoặc không có quyền (403 Forbidden)!");
            } else {
                message.error(error.response?.data?.message || "Update failed!");
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <Card title={<span className="fw-bold">Edit Lesson Information</span>} className="shadow-sm">
            {fetching ? (
                <div style={{ textAlign: 'center', padding: '50px' }}>
                    {/* Sửa: tip -> description để hết warning antd 5.x */}
                    <Spin size="large" description="Loading lesson data..." />
                </div>
            ) : initialData ? (
                <LessonForm 
                    initialValues={initialData} 
                    onFinish={handleUpdate} 
                    loading={loading} 
                />
            ) : (
                <Empty description="No data available" />
            )}
        </Card>
    );
};

export default EditLesson;