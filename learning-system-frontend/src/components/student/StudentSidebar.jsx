import React from 'react';
import { NavLink } from 'react-router-dom';
import styles from './StudentSidebar.module.css'; 
import logoImg from '../../assets/images/logo.png'; 
import authService from '../../services/authService';

const StudentSidebar = () => {
  const onLogout = async () => {
    await authService.logout();
  };

  return (
    <div className={styles.sidebarWrapper}>
      <div className={styles.logoArea}>
        <img src={logoImg} alt="BTEC FPT Logo" className={styles.logoImg} />
        <span className="fw-bold ms-2 text-dark" style={{ whiteSpace: 'nowrap' }}>
          CodeSecure Academy
        </span>
      </div>

      <nav className={`${styles.navArea} nav nav-pills flex-column`}>
        {/* --- DASHBOARD --- */}
        <NavLink to="/student/dashboard" className={({ isActive }) => `${styles.navLink} ${isActive ? styles.navLinkActive : ""}`}>
          <i className="fa-solid fa-gauge-high"></i> Dashboard
        </NavLink>

        {/* --- MY CLASS --- */}
        <NavLink to="/student/courses" className={({ isActive }) => `${styles.navLink} ${isActive ? styles.navLinkActive : ""}`}>
          <i className="fa-solid fa-chalkboard-user"></i> My Class
        </NavLink>

        {/* --- 🛒 🌟 MARKETPLACE (CỬA HÀNG KHÓA HỌC) --- */}
        <NavLink to="/student/marketplace" className={({ isActive }) => `${styles.navLink} ${isActive ? styles.navLinkActive : ""}`}>
          <i className="fa-solid fa-cart-shopping"></i> Marketplace
        </NavLink>

        {/* --- MY SCHEDULE --- */}
        <NavLink to="/student/my-schedule" className={({ isActive }) => `${styles.navLink} ${isActive ? styles.navLinkActive : ""}`}>
          <i className="fa-solid fa-calendar-days"></i> My Schedule
        </NavLink>

        {/* --- KỲ THI --- */}
        <NavLink to="/student/exams" className={({ isActive }) => `${styles.navLink} ${isActive ? styles.navLinkActive : ""}`}>
          <i className="fa-solid fa-file-signature"></i> Online Exams
        </NavLink>

        {/* --- THẢO LUẬN --- */}
        <NavLink to="/student/chat-room" className={({ isActive }) => `${styles.navLink} ${isActive ? styles.navLinkActive : ""}`}>
          <i className="fa-solid fa-comments"></i> Discussion
        </NavLink>
        
        {/* --- KẾT QUẢ HỌC TẬP --- */}
        <NavLink to="/student/results" className={({ isActive }) => `${styles.navLink} ${isActive ? styles.navLinkActive : ""}`}>
          <i className="fa-solid fa-trophy"></i> My Results
        </NavLink>

        {/* --- LỊCH SỬ THANH TOÁN --- */}
        <NavLink to="/student/payments" className={({ isActive }) => `${styles.navLink} ${isActive ? styles.navLinkActive : ""}`}>
          <i className="fa-solid fa-credit-card"></i> Payments
        </NavLink>
      </nav>

      <div className={styles.logoutArea}>
        <hr className={styles.footerHr} />
        <button className={styles.logoutBtn} onClick={onLogout}>
          <i className="fa-solid fa-right-from-bracket"></i> <span>Sign Out</span>
        </button>
      </div>
    </div>
  );
};

export default StudentSidebar;