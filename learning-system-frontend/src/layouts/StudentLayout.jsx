import React from 'react';
import { Outlet } from 'react-router-dom';
import StudentSidebar from '../components/student/StudentSidebar';
import Header from '../components/shared/Header';
import StudentFooter from '../components/student/StudentFooter';
import ChatBox from '../components/specific/ChatBox';
import styles from './AdminLayout.module.css'; // Dùng chung file CSS của Admin cho đồng bộ

const StudentLayout = () => {
  return (
    <div className={styles.wrapper}>
      {/* Sidebar Student - Đã sửa CSS tông Indigo */}
      <StudentSidebar />

      <div className={styles.mainContent}>
        {/* Header - Hiện đúng tên Portal */}
        <Header portalName="Student Learning Hub" />

        <main className={styles.scrollArea}>
          <div className={`container-fluid ${styles.contentCard}`}>
            <Outlet />
          </div>
        </main>

        <StudentFooter />
        
        {/* 🤖 ChatBox luôn nằm trong mainContent để nổi lên góc phải */}
        <ChatBox />
      </div>
    </div>
  );
};

export default StudentLayout;