  import React from 'react';
  import { Link } from 'react-router-dom';
  import { Bell, UserCircle, LogOut, User, Key } from 'lucide-react';
  import styles from './Header.module.css';
import authService from '../../services/authService'; 

  const Header = ({ portalName }) => {
    // 1. Lấy đúng Key từ localStorage (Phải khớp với authSlice.js)
    const fullName = localStorage.getItem('fullName') || 'User';
    const role = localStorage.getItem('role') || 'Guest';
    const email = localStorage.getItem('email') || 'No Email';

    const onLogout = async () => {
      await authService.logout();
    };

    return (
      <header className={styles.header}>
        {/* Cụm bên trái: Tên cổng (Admin/Teacher/Student) */}
        <div className="d-flex align-items-center">
          <span className={`badge rounded-pill bg-light text-dark border ${styles.badgeCustom}`}>
            <i className="fa-solid fa-layer-group me-2 text-primary"></i>
            {portalName}
          </span>
        </div>

        {/* Cụm bên phải: Thông báo & Thông tin User */}
        <div className="d-flex align-items-center gap-3">
          {/* Nút thông báo (Tạm thời để cứng số 3) */}
          <button className={`${styles.notificationBtn} position-relative`}>
            <Bell size={20} />
            <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger border border-white" style={{ fontSize: '10px' }}>3</span>
          </button>

          {/* Dropdown thông tin tài khoản */}
          <div className="dropdown">
            <div 
              className={`${styles.userSection} dropdown-toggle border-0 bg-transparent`} 
              id="userDropdown" 
              data-bs-toggle="dropdown" 
              aria-expanded="false"
              style={{ cursor: 'pointer' }}
            >
              <div className="text-end d-none d-sm-block me-2">
                <p className="mb-0 fw-bold text-dark small">{fullName}</p>
                <p className="mb-0 text-muted" style={{ fontSize: '10px', fontWeight: '600', textTransform: 'uppercase' }}>{role}</p>
              </div>
              <div className={styles.avatarCircle}>
                {/* Nếu sau này có link ảnh avatar thì thay UserCircle bằng thẻ <img /> */}
                <UserCircle size={26} />
              </div>
            </div>

            {/* Menu xổ xuống (Dropdown Menu) */}
            <ul className="dropdown-menu dropdown-menu-end shadow border-0 mt-2 p-0" aria-labelledby="userDropdown" style={{ minWidth: '240px', overflow: 'hidden' }}>
              {/* Header của Menu: Hiện Profile tóm tắt */}
              <li className="bg-primary p-3 text-white text-center">
                  <UserCircle size={40} className="mb-2" />
                  <h6 className="mb-0">{fullName}</h6>
                  <small style={{ fontSize: '11px', opacity: 0.8 }}>{email}</small>
              </li>
              
              <div className="p-2">
                  <li>
                    <Link className="dropdown-item d-flex align-items-center gap-3 py-2 rounded" to="/admin/profile">
                      <User size={18} className="text-primary" />
                      <span>View Profile</span>
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item d-flex align-items-center gap-3 py-2 rounded" to="/change-password">
                      <Key size={18} className="text-warning" />
                      <span>Change Password</span>
                    </Link>
                  </li>
                  
                  <li><hr className="dropdown-divider" /></li>
                  
                  <li>
                    {/* Nút đăng xuất */}
                    <div className={styles.logoutArea}>
  <button className={styles.logoutBtn} onClick={onLogout}>
    {/* Icon FontAwesome giữ nguyên, đóng vai trò như <LogOut size={18} /> */}
    <i className="fa-solid fa-right-from-bracket"></i>
    <span>Sign Out</span>
  </button>
</div>
                    
                  </li>
              </div>
            </ul>
          </div>
        </div>
      </header>
    );
  };

  export default Header;