import React, { useState } from 'react';
import { Card, message } from 'antd';
import { useParams, useNavigate } from 'react-router-dom';
import LessonForm from './LessonForm';
import courseLessonService from '../../../services/courseLessonService';

const CreateLesson = () => {
    const { courseId } = useParams();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);

    const handleCreate = async (values) => {
        setLoading(true);
        try {
            // Payload bao gồm cả attachmentUrl từ Form
            const payload = { ...values, courseId: parseInt(courseId) };
            await courseLessonService.create(payload);
            message.success("New lesson created successfully!");
            navigate(`/admin/courses/${courseId}/lessons`);
        } catch (error) {
            message.error(error.response?.data?.message || "Failed to create lesson");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Card title="Create New Lesson">
            <LessonForm onFinish={handleCreate} loading={loading} />
        </Card>
    );
};

export default CreateLesson;