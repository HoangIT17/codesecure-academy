import React from 'react';
import { Form, Input, DatePicker, Select, InputNumber, Button, Space, Card, Row, Col, Typography } from 'antd';
import { Plus, Trash2, Clock, Info, Settings, Calendar } from 'lucide-react';

const { RangePicker } = DatePicker;
const { TextArea } = Input;
const { Text } = Typography;

// Khai báo khung giờ khớp với Enum Slot ở Backend
const SLOT_OPTIONS = [
  { value: 'SLOT_1', label: 'Slot 1 (07:30 - 09:30)' },
  { value: 'SLOT_2', label: 'Slot 2 (09:45 - 11:45)' },
  { value: 'SLOT_3', label: 'Slot 3 (12:30 - 14:30)' },
  { value: 'SLOT_4', label: 'Slot 4 (14:45 - 16:45)' },
  { value: 'SLOT_5', label: 'Slot 5 (19:30 - 21:30)' }, 
];

const DAY_OPTIONS = [
  { value: 'MONDAY', label: 'Monday' },
  { value: 'TUESDAY', label: 'Tuesday' },
  { value: 'WEDNESDAY', label: 'Wednesday' },
  { value: 'THURSDAY', label: 'Thursday' },
  { value: 'FRIDAY', label: 'Friday' },
  { value: 'SATURDAY', label: 'Saturday' },
  { value: 'SUNDAY', label: 'Sunday' },
];

const STATUS_OPTIONS = [
  { value: 'UPCOMING', label: 'UPCOMING' },
  { value: 'ONGOING', label: 'ONGOING' },
  { value: 'FINISHED', label: 'FINISHED' },
  { value: 'CANCELLED', label: 'CANCELLED' }, // ✅ Đã thêm CANCELLED
];

const ClassRoomForm = ({ form, onFinish, loading, initialValues, courses, teachers }) => {
  return (
    <Form
      form={form}
      layout="vertical"
      onFinish={onFinish}
      // ✅ Đã bỏ giá trị mặc định cho maxStudents và status
      initialValues={initialValues} 
      scrollToFirstError
    >
      <Row gutter={24}>
        {/* CỘT TRÁI: THÔNG TIN CHÍNH */}
        <Col xs={24} lg={16}>
          <Card 
            title={<Space><Info size={18} className="text-primary"/> BASIC INFORMATION</Space>} 
            className="shadow-sm border-0 mb-4"
          >
            <Form.Item 
              name="name" 
              label="CLASS NAME" 
              rules={[{ required: true, message: 'Please enter class name' }]}
            >
              <Input placeholder="Enter class name" />
            </Form.Item>
            
            <Row gutter={16}>
              <Col span={12}>
                <Form.Item 
                  name="courseId" 
                  label="COURSE" 
                  rules={[{ required: true, message: 'Please select a course' }]}
                >
                  <Select 
                    placeholder="Select Course" 
                    options={courses} 
                    showSearch
                    allowClear
                    filterOption={(input, option) =>
                      (option?.label ?? '').toLowerCase().includes(input.toLowerCase())
                    }
                  />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item 
                  name="teacherId" 
                  label="INSTRUCTOR" 
                  rules={[{ required: true, message: 'Please select an instructor' }]}
                >
                  <Select 
                    placeholder="Select Teacher" 
                    options={teachers} 
                    showSearch
                    allowClear
                    filterOption={(input, option) =>
                      (option?.label ?? '').toLowerCase().includes(input.toLowerCase())
                    }
                  />
                </Form.Item>
              </Col>
            </Row>

            <Form.Item 
              name="dateRange" 
              label="DURATION (START ~ END)" 
              rules={[{ required: true, message: 'Please select date range' }]}
            >
              <RangePicker className="w-100" format="YYYY-MM-DD" placeholder={['Start Date', 'End Date']} />
            </Form.Item>

            <Form.Item name="description" label="DESCRIPTION">
              <TextArea rows={4} placeholder="Summarize course content..." showCount maxLength={1000} />
            </Form.Item>
          </Card>
        </Col>

        {/* CỘT PHẢI: CẤU HÌNH PHỤ */}
        <Col xs={24} lg={8}>
          <Card 
            title={<Space><Settings size={18} className="text-primary"/> SETTINGS</Space>} 
            className="shadow-sm border-0 mb-4"
          >
            <Form.Item 
              name="maxStudents" 
              label="MAX CAPACITY" 
              rules={[{ required: true, message: 'Required' }]}
            >
              <InputNumber min={1} max={200} className="w-100" placeholder="Enter max students" />
            </Form.Item>
            
            <Form.Item 
              name="status" 
              label="STATUS" 
              rules={[{ required: true, message: 'Required' }]}
            >
              <Select placeholder="Select Status" options={STATUS_OPTIONS} />
            </Form.Item>

            <hr className="my-4 opacity-10" />
            <Text type="secondary" className="d-block mb-3">ONLINE MEETING INFO (OPTIONAL)</Text>

            <Form.Item name="meetingUrl" label="MEETING URL">
              <Input placeholder="Zoom, Meet link..." prefix={<Info size={14}/>} />
            </Form.Item>
            <Form.Item name="meetingPassword" label="PASSCODE">
              <Input placeholder="Room passcode" />
            </Form.Item>
          </Card>
        </Col>
      </Row>

      {/* PHẦN LỊCH HỌC */}
      <Card 
        title={<Space><Calendar size={18} className="text-primary"/> STUDY SCHEDULE</Space>} 
        className="shadow-sm border-0 mb-4"
      >
        <Form.List 
          name="schedules"
          rules={[
            {
              validator: async (_, names) => {
                if (!names || names.length < 1) {
                  return Promise.reject(new Error('At least 1 study session is required'));
                }
              },
            },
          ]}
        >
          {(fields, { add, remove }, { errors }) => (
            <>
              {fields.map(({ key, name, ...restField }) => (
                <Row key={key} gutter={16} align="middle" className="mb-3 p-3 bg-light rounded-3 position-relative">
                  <Col xs={24} md={10}>
                    <Form.Item
                      {...restField}
                      label="Day of week"
                      name={[name, 'dayOfWeek']}
                      rules={[{ required: true, message: 'Select Day' }]}
                    >
                      <Select placeholder="Select Day" options={DAY_OPTIONS} />
                    </Form.Item>
                  </Col>
                  <Col xs={20} md={10}>
                    <Form.Item
                      {...restField}
                      label="Study Slot"
                      name={[name, 'slot']}
                      rules={[{ required: true, message: 'Select Slot' }]}
                    >
                      <Select placeholder="Select Slot" options={SLOT_OPTIONS} />
                    </Form.Item>
                  </Col>
                  <Col xs={4} md={4} className="text-center pt-2">
                    <Button 
                      type="text" 
                      danger 
                      icon={<Trash2 size={20} />} 
                      onClick={() => remove(name)} 
                      className="mt-2"
                    />
                  </Col>
                </Row>
              ))}
              <Form.ErrorList errors={errors} className="mb-3 text-danger" />
              <Button type="dashed" onClick={() => add()} block icon={<Plus size={16} />} className="py-3">
                ADD STUDY SESSION
              </Button>
            </>
          )}
        </Form.List>
      </Card>

      <div className="text-end mb-5">
        <Space size="middle">
          <Button size="large" onClick={() => window.history.back()} className="px-5">
            CANCEL
          </Button>
          <Button 
            type="primary" 
            size="large" 
            htmlType="submit" 
            loading={loading}
            className="px-5 shadow"
          >
            {initialValues?.id ? 'SAVE CHANGES' : 'CREATE CLASSROOM'}
          </Button>
        </Space>
      </div>
    </Form>
  );
};

export default ClassRoomForm;