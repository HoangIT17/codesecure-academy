import React from 'react';
import styles from './AdminFooter.module.css';

const AdminFooter = () => (
  <footer className={styles.footer}>
    <div className="fw-medium">
      © 2026 <span className="text-dark fw-bold">CodeSecure</span> Admin Panel
    </div>
    
    <div className="d-flex align-items-center gap-4">
      <div className="d-flex align-items-center">
        <span className={styles.statusIndicator}></span>
        <span className="text-muted">System Status: </span>
        <span className="text-success fw-bold ms-1">Stable</span>
      </div>
      <div className="vr h-50 my-auto mx-1"></div> {/* Đường kẻ dọc Bootstrap */}
      <span className="font-monospace text-uppercase">v1.0.2-release</span>
    </div>
  </footer>
);

export default AdminFooter;