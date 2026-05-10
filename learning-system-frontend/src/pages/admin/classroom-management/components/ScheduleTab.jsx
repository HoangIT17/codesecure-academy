import React from 'react';
import { List, Tag, Card, Empty, Typography } from 'antd';
import { Clock, Calendar } from 'lucide-react';

const { Text } = Typography;

const SLOT_MAP = {
  'SLOT_1': '07:30 - 09:30',
  'SLOT_2': '09:45 - 11:45',
  'SLOT_3': '12:30 - 14:30',
  'SLOT_4': '14:45 - 16:45',
  'SLOT_5': '19:30 - 21:30', 
};

const ScheduleTab = ({ schedules }) => {
  if (!schedules || schedules.length === 0) {
    return <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description="No schedule set" />;
  }

  return (
    <div className="p-3">
      <List
        grid={{ gutter: 16, xs: 1, sm: 2, md: 3, lg: 3, xl: 3 }}
        dataSource={schedules}
        renderItem={item => (
          <List.Item>
            <Card 
              size="small" 
              className="text-center shadow-sm border-0 bg-light"
              style={{ borderRadius: '10px' }}
            >
              {/* Hiển thị Thứ (Day of Week) */}
              <div className="mb-2">
                <Tag 
                  color="processing" 
                  icon={<Calendar size={12} className="me-1" />}
                  style={{ fontSize: '13px', padding: '2px 10px', borderRadius: '4px' }}
                >
                  {item.dayOfWeek?.toUpperCase()}
                </Tag>
              </div>

              {/* Hiển thị Slot và Khung giờ */}
              <div className="d-flex flex-column align-items-center">
                <Space direction="vertical" size={0}>
                  <div className="fw-bold text-primary" style={{ fontSize: '15px' }}>
                    <Clock size={14} className="me-1" />
                    {/* Kiểm tra slotName hoặc slotNumber tùy theo DTO Backend trả về */}
                    {item.slotName || `SLOT ${item.slotNumber}`}
                  </div>
                  
                  {/* Hiển thị khung giờ từ Map */}
                  <Text type="secondary" style={{ fontSize: '12px' }}>
                    {SLOT_MAP[item.slotName] || SLOT_MAP[`SLOT_${item.slotNumber}`] || 'N/A'}
                  </Text>
                </Space>
              </div>
            </Card>
          </List.Item>
        )}
      />
    </div>
  );
};

import { Space } from 'antd';

export default ScheduleTab;