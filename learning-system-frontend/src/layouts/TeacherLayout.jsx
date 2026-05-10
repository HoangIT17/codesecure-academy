import React from 'react';
import { Outlet } from 'react-router-dom';
import TeacherSidebar from '../components/teacher/TeacherSidebar';
import Header from '../components/shared/Header';
import TeacherFooter from '../components/teacher/TeacherFooter';
import ChatBox from '../components/specific/ChatBox';
import styles from './AdminLayout.module.css'; 


// TeacherLayout.js
const TeacherLayout = () => {
  return (
    <div className={styles.wrapper} style={{ display: 'flex', height: '100vh' }}>
      <TeacherSidebar />
      <div className={styles.mainContent} style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <Header portalName="Instructor Workspace" />
        <main style={{ flex: 1, overflowY: 'auto', padding: '20px', backgroundColor: '#f8f9fa' }}>
          <div className="card shadow-sm border-0 p-4" style={{ borderRadius: '15px' }}>
            <Outlet />
          </div>
        </main>
        <TeacherFooter />

        {/* 🤖 Thêm vào đây để giáo viên cũng có Bot hỗ trợ */}
        <ChatBox /> 
      </div>
    </div>
  );
};

export default TeacherLayout;