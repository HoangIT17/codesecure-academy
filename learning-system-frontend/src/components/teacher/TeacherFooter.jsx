import React from 'react';
import styles from './TeacherFooter.module.css';

const TeacherFooter = () => (
  <footer className={styles.footer}>
    <div className="fw-medium text-muted">
      © 2026 <span className="text-success fw-bold">Instructor Portal</span> | CodeSecure Academy
    </div>
    
    <div className="d-flex align-items-center gap-4">
      <div className="d-flex align-items-center gap-2">
        <span className={styles.statusIndicator}></span>
        <span className="text-success fw-bold" style={{fontSize: '10px'}}>TEACHING MODE</span>
      </div>
      <div className="vr h-50 my-auto mx-1"></div>
      <span className="text-muted small">IT Support: <b className="text-dark">ext 113</b></span>
    </div>
  </footer>
);

export default TeacherFooter;