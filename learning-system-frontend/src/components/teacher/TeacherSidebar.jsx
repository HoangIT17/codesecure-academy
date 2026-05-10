import React, { useState } from 'react'; // 🌟 Thêm useState để quản lý đóng mở menu
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import styles from './TeacherSidebar.module.css'; 
import logoImg from '../../assets/images/logo.png'; 
import authService from '../../services/authService'; 
import { clearAttendance } from "../../redux/slices/attendanceSlice";

const TeacherSidebar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation(); // Để kiểm tra active cho menu cha

  // 🌟 State quản lý đóng/mở menu Examination
  const [examOpen, setExamOpen] = useState(location.pathname.includes('exam-management'));

  const onLogout = async () => {
    try {
      dispatch(clearAttendance());
      await authService.logout();
      navigate('/login');
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  const menuItems = [
    { name: 'Dashboard', icon: 'fa-gauge-high', path: '/teacher/dashboard' },
    { name: 'My Schedule', icon: 'fa-calendar-days', path: '/teacher/schedule-management' }, 
    { name: 'Class Management', icon: 'fa-chalkboard-user', path: '/teacher/classes' },
    { name: 'Attendance', icon: 'fa-clipboard-check', path: '/teacher/attendance' },
    { name: 'Materials', icon: 'fa-book-open-reader', path: '/teacher/materials' },
    { 
      name: 'Examination', 
      icon: 'fa-file-signature', 
      isParent: true, 
      path: '/teacher/exam-management',
      children: [
        { name: 'Question Bank', icon: 'fa-database', path: '/teacher/questions' },
        { name: 'Exam Management', icon: 'fa-list-check', path: '/teacher/exams'},
      ]
    },
    { name: 'Class Discussion', icon: 'fa-comments', path: '/teacher/chat-room' }, 
    { name: 'Grading', icon: 'fa-graduation-cap', path: '/teacher/grades' },
  ];

  return (
    <div className={styles.sidebarWrapper}>
      <div className={styles.logoArea}>
        <img src={logoImg} alt="Logo" className={styles.logoImg} />
        <span className="fw-bold ms-2">CodeSecure Academy</span>
      </div>

      <nav className="nav flex-column gap-1 mt-3">
        {menuItems.map((item) => {
          if (item.isParent) {
            return (
              <div key={item.name} className="w-100">
                {/* 🌟 Menu Cha */}
                <div 
                  className={`${styles.navLink} ${location.pathname.includes(item.path) ? styles.navLinkActive : ""}`} 
                  onClick={() => setExamOpen(!examOpen)}
                  style={{ cursor: 'pointer' }}
                >
                  <i className={`fa-solid ${item.icon} ${styles.menuIcon}`}></i> 
                  <span className={styles.linkText}>{item.name}</span>
                  <i className={`fa-solid fa-chevron-right ms-auto small transition-all ${examOpen ? 'rotate-90' : ''}`} 
                     style={{ transform: examOpen ? 'rotate(90deg)' : 'none', fontSize: '12px' }}></i>
                </div>
                
                {/* 🌟 Menu Con (Sub-menu) */}
                {examOpen && (
                  <div className="ps-3 animate-fade-in">
                    {item.children.map((child) => (
                      <NavLink 
                        key={child.path}
                        to={child.path} 
                        className={({ isActive }) => 
                          `${styles.navLink} ${styles.subNavLink} ${isActive ? styles.navLinkActive : ""}`
                        }
                      >
                        <i className={`fa-solid ${child.icon} ${styles.menuIcon}`} style={{ fontSize: '13px' }}></i> 
                        <span className={styles.linkText} style={{ fontSize: '13px' }}>{child.name}</span>
                      </NavLink>
                    ))}
                  </div>
                )}
              </div>
            );
          }

          // Render menu bình thường
          return (
            <NavLink 
              key={item.path}
              to={item.path} 
              className={({ isActive }) => 
                `${styles.navLink} ${isActive ? styles.navLinkActive : ""}`
              }
            >
              <i className={`fa-solid ${item.icon} ${styles.menuIcon}`}></i> 
              <span className={styles.linkText}>{item.name}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="mt-auto pt-3 border-top">
        <button className={styles.logoutBtn} onClick={onLogout}>
          <i className="fa-solid fa-right-from-bracket me-2"></i> Sign Out
        </button>
      </div>
    </div>
  );
};

export default TeacherSidebar;