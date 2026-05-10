import React, { useEffect, useState } from 'react';
import { Form, Input, Button, InputNumber, Space, Row, Col, Select, Tag, message } from 'antd';
import { LinkOutlined, CloudUploadOutlined, FileTextOutlined } from '@ant-design/icons';

const { Option } = Select;

const LessonForm = ({ initialValues, onFinish, loading }) => {
    const [form] = Form.useForm();
    const [attachmentType, setAttachmentType] = useState('url');

    const getNiceFileName = (fullPath) => {
        if (!fullPath || typeof fullPath !== 'string') return "";
        const fileName = fullPath.split('/').pop(); 
        return fileName.includes('_') ? fileName.substring(fileName.indexOf('_') + 1) : fileName;
    };

    useEffect(() => {
        if (initialValues) {
            const attachmentUrl = initialValues.attachmentUrl || initialValues.attachment_url;
            form.resetFields(); 
            form.setFieldsValue({
                title: initialValues.title,
                orderIndex: initialValues.orderIndex ?? initialValues.order_index,
                videoUrl: initialValues.videoUrl ?? initialValues.video_url,
                attachmentUrl: attachmentUrl || "", 
                content: initialValues.content,
            });
        }
    }, [initialValues, form]);

    const labelStyle = { fontWeight: 'bold', color: '#333', marginBottom: '8px', display: 'inline-block' };

    return (
        <Form form={form} layout="vertical" onFinish={onFinish} disabled={loading}>
            <Row gutter={16}>
                <Col span={24}>
                    <Form.Item name="title" label={<span style={labelStyle}>Lesson Title:</span>} rules={[{ required: true, message: 'Please enter title' }]}><Input size="large" /></Form.Item>
                </Col>
            </Row>

            <Row gutter={16}>
                <Col span={8}>
                    <Form.Item name="orderIndex" label={<span style={labelStyle}>Display Order:</span>}><InputNumber min={1} className="w-100" size="large" /></Form.Item>
                </Col>
                <Col span={16}>
                    <Form.Item name="videoUrl" label={<span style={labelStyle}>Video URL (YouTube):</span>}><Input size="large" prefix={<LinkOutlined />} /></Form.Item>
                </Col>
            </Row>

            <Row gutter={16} align="top">
                <Col span={8}>
                    <Form.Item label={<span style={labelStyle}>Resource Method:</span>}>
                        <Select size="large" value={attachmentType} onChange={setAttachmentType} className="w-100">
                            <Option value="url">External Link (URL)</Option>
                            <Option value="file">Upload Local File</Option>
                        </Select>
                    </Form.Item>
                </Col>

                <Col span={16}>
                    {attachmentType === 'url' ? (
                        <Form.Item name="attachmentUrl" label={<span style={labelStyle}>Resource Link:</span>}>
                            <Input size="large" prefix={<LinkOutlined />} placeholder="Paste link here..." />
                        </Form.Item>
                    ) : (
                        <Form.Item label={<span style={labelStyle}>Select Local File:</span>}>
                            <input 
                                type="file" 
                                id="lessonFile" // ✅ BẮT BUỘC để EditLesson.jsx lấy được file
                                className="form-control" 
                                onChange={(e) => message.success(`Selected: ${e.target.files[0]?.name}`)}
                            />
                            {form.getFieldValue('attachmentUrl') && (
                                <div className="mt-2">
                                    <Tag color="blue" icon={<FileTextOutlined />}>
                                        Current: {getNiceFileName(form.getFieldValue('attachmentUrl'))}
                                    </Tag>
                                </div>
                            )}
                        </Form.Item>
                    )}
                </Col>
            </Row>

            <Form.Item name="content" label={<span style={labelStyle}>Lesson Content:</span>}><Input.TextArea rows={6} /></Form.Item>

            <div className="mt-4 border-top pt-4 d-flex justify-content-end">
                <Space size="middle">
                    <Button onClick={() => window.history.back()} size="large">Cancel</Button>
                    <Button type="primary" htmlType="submit" loading={loading} size="large" icon={<CloudUploadOutlined />}>Save Changes</Button>
                </Space>
            </div>
        </Form>
    );
};

export default LessonForm;