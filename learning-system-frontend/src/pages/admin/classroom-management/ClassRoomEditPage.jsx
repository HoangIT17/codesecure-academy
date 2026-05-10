import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, message, Spin, Button } from 'antd';
import { ArrowLeft } from 'lucide-react';
import dayjs from 'dayjs'; 
import ClassRoomForm from './components/ClassRoomForm';
import classRoomService from '../../../services/classRoomService';
import courseService from '../../../services/courseService'; 
import userService from '../../../services/userService';     

const ClassRoomEditPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(true);
    const [initialData, setInitialData] = useState(null);
    
    const [courses, setCourses] = useState([]);
    const [teachers, setTeachers] = useState([]);

    useEffect(() => {
        const loadAllData = async () => {
            try {
                setFetching(true);
                // 1. Sửa lại tên hàm gọi Service cho khớp (getAllCourses và getAllUsers)
                const [classRes, courseRes, userRes] = await Promise.all([
                    classRoomService.getById(id),
                    courseService.getAllCourses({ size: 100 }), // ✅ Đã sửa tên hàm
                    userService.getAllUsers({ role: 'TEACHER', size: 100 }) // ✅ Đã sửa tên hàm
                ]);

                const classDetail = classRes.data?.data || classRes.data;

                // 2. Format dữ liệu cho Form
                const formattedData = {
                    ...classDetail,
                    dateRange: [
                        dayjs(classDetail.startDate),
                        dayjs(classDetail.endDate)
                    ],
                    schedules: (classDetail.schedules || []).map(s => ({
                    dayOfWeek: s.dayOfWeek,
                    // Nếu Backend trả về slotName thì lấy slotName, nếu trả về slot thì lấy slot
                    slot: s.slotName || s.slot 
                }))
                };

                setInitialData(formattedData);
                
                setCourses(
                    (courseRes.data?.data?.content || courseRes.data?.content || []).map(c => ({ 
                        value: c.id, 
                        label: c.title?.toUpperCase() 
                    }))
                );
                
                setTeachers(
                    (userRes.data?.data?.content || userRes.data?.content || []).map(t => ({ 
                        value: t.id, 
                        label: t.fullName?.toUpperCase() 
                    }))
                );

            } catch (err) {
                console.error(err);
                message.error("COULD NOT LOAD DATA!");
                navigate('/admin/class-rooms');
            } finally {
                setFetching(false);
            }
        };
        loadAllData();
    }, [id, navigate]);

    const handleUpdate = async (values) => {
        setLoading(true);
        try {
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

            await classRoomService.update(id, payload);
            message.success("CLASSROOM UPDATED SUCCESSFULLY!");
            navigate('/admin/class-rooms');
        } catch (err) {
            // SỬA Ở ĐÂY: Bắt chính xác thông báo lỗi từ Spring Boot (BaseResponse)
            const errorMsg = err.response?.data?.message 
                                || err.response?.data 
                                || "UPDATE FAILED: Cannot save changes.";
                    
            // Dùng message.error của Ant Design, set thời gian hiển thị là 5 giây (để Admin kịp đọc)
            message.error(errorMsg, 5);
        } finally {
            setLoading(false);
        }
    };

    if (fetching) {
        return (
            <div className="text-center p-5" style={{ marginTop: '100px' }}>
                {/* ✅ Đã sửa tip -> description */}
                <Spin size="large" description="FETCHING CLASSROOM DATA..." />
            </div>
        );
    }

    return (
        <div className="p-4">
            <Button 
                icon={<ArrowLeft size={16} />} 
                onClick={() => navigate('/admin/class-rooms')}
                className="mb-3 border-0 shadow-sm"
            >
                BACK TO LIST
            </Button>
            
            <Card 
                title={<strong className="text-uppercase text-primary">EDIT CLASSROOM: {initialData?.name}</strong>} 
                className="shadow-sm border-0"
            >
                <ClassRoomForm 
                    initialValues={initialData} 
                    onFinish={handleUpdate} 
                    loading={loading}
                    courses={courses}
                    teachers={teachers}
                />
            </Card>
        </div>
    );
};

export default ClassRoomEditPage;