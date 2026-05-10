import React from 'react';
import styles from './StudentFooter.module.css';

const StudentFooter = () => (
  <footer className={styles.footer}>
    <div className="fw-medium text-muted">
      © 2026 <span className="text-primary fw-bold">Student Hub</span> | BTEC FPT Heritage
    </div>
    
    <div className="d-flex align-items-center gap-4">
      <div className="d-flex align-items-center gap-2">
        <span className={styles.statusIndicator}></span>
        <span className="text-primary fw-bold" style={{fontSize: '10px'}}>STUDENT MODE</span>
      </div>
      <div className="vr h-50 my-auto mx-1"></div>
      <span className="badge bg-primary-subtle text-primary border border-primary-secondary">Hotline: 1900 xxxx</span>
    </div>
  </footer>
);

export default StudentFooter;