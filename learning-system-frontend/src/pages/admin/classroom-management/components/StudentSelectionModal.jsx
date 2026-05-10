import React, { useEffect, useState } from 'react';
import { Modal, Table, Input, message, Button } from 'antd'; 
import { Search, UserPlus } from 'lucide-react';
import userService from '../../../../services/userService';

const StudentSelectionModal = ({ visible, onCancel, onSelect, enrolledStudentIds }) => {
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(false);
    const [keyword, setKeyword] = useState('');

    const fetchAllStudents = async () => {
        setLoading(true);
        try {
            const res = await userService.getAllUsers({ 
                size: 100, 
                keyword: keyword 
            });
            
            const allUsers = res.data?.data?.content || res.data?.content || [];
            
            const onlyStudents = allUsers.filter(user => 
                (user.role === 'STUDENT' || user.role?.name === 'STUDENT') &&
                !enrolledStudentIds.includes(user.id)
            );
            setStudents(onlyStudents);
        } catch (err) {
            console.error("Fetch students error:", err);
            message.error("Failed to load students");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (visible) {
            const delayDebounceFn = setTimeout(() => {
                fetchAllStudents();
            }, 300); 

            return () => clearTimeout(delayDebounceFn);
        }
    }, [visible, keyword]); 

    const columns = [
        { 
            title: 'FULL NAME', 
            dataIndex: 'fullName', 
            render: (text) => <strong className="text-uppercase">{text}</strong> 
        },
        { title: 'EMAIL', dataIndex: 'email' },
        { 
            title: 'ACTION', 
            align: 'center',
            render: (_, record) => (
                <Button 
                    type="primary" 
                    size="small" 
                    icon={<UserPlus size={14} />} 
                    onClick={() => onSelect(record.id)}
                >
                    ADD
                </Button>
            )
        }
    ];

    return (
        <Modal
            title={<strong className="text-uppercase">Select Student to Enroll</strong>}
            open={visible}
            onCancel={onCancel}
            footer={null}
            width={700}
            centered
             
        >
            <Input 
                placeholder="Search by name or email..." 
                prefix={<Search size={16} className="text-muted" />} 
                className="mb-3"
                allowClear
                value={keyword}
                onChange={e => setKeyword(e.target.value)}
            />
            <Table 
                dataSource={students} 
                columns={columns} 
                rowKey="id" 
                loading={loading} 
                pagination={{ pageSize: 6 }} 
                size="small"
                locale={{ emptyText: "No students found" }}
            />
        </Modal>
    );
};

export default StudentSelectionModal;