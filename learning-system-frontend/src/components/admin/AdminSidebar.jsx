import React from 'react';
import { NavLink } from 'react-router-dom';
import styles from './Sidebar.module.css'; 
import logoImg from '../../assets/images/logo.png'; 
import authService from '../../services/authService'; 

const AdminSidebar = () => {
  
  const onLogout = async () => {
  await authService.logout();
};

  const menuItems = [
    { path: '/admin/dashboard', icon: 'fa-gauge-high', label: 'Dashboard' },
    { path: '/admin/users', icon: 'fa-users', label: 'User Management' },
    { path: '/admin/courses', icon: 'fa-book', label: 'Course Management' },
    { path: '/admin/class-rooms', icon: 'fa-chalkboard-user', label: 'Classroom Management' },
    { path: '/admin/chatbot', icon: 'fa-robot', label: 'Chatbot Management' },
  ];

  return (
    <div className={styles.sidebarWrapper}>
      {/* AREA 1: LOGO */}
      <div className={styles.logoArea}>
        <img src={logoImg} alt="BTEC FPT Logo" className={styles.logoImg} />
        <span>CodeSecure Academy</span>
      </div>

      {/* AREA 2: NAVIGATION */}
      <nav className={`${styles.navArea} nav nav-pills flex-column`}>
        {menuItems.map((item) => (
          <NavLink 
            key={item.path}
            to={item.path} 
            className={({ isActive }) => 
              `${styles.navLink} ${isActive ? styles.navLinkActive : ""}`
            }
          >
            <i className={`fa-solid ${item.icon}`}></i> 
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      {/* AREA 3: LOGOUT (NẰM DƯỚI CÙNG) */}
      <div className={styles.logoutArea}>
        <hr className={styles.footerHr} />
        <button className={styles.logoutBtn} onClick={onLogout}>
          <i className="fa-solid fa-right-from-bracket"></i> Sign Out
        </button>
      </div>
    </div>
  );
};

export default AdminSidebar;