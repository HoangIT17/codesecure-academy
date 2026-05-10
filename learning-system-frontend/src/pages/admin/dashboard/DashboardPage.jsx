import React from 'react';
import { Users, BookOpen, GraduationCap, DollarSign } from 'lucide-react';

const DashboardPage = () => {
  const stats = [
    { label: 'Total Students', value: '1,250', icon: <Users size={24}/>, color: 'text-primary', bg: 'bg-primary-subtle' },
    { label: 'Total Teachers', value: '45', icon: <GraduationCap size={24}/>, color: 'text-success', bg: 'bg-success-subtle' },
    { label: 'Active Courses', value: '32', icon: <BookOpen size={24}/>, color: 'text-info', bg: 'bg-info-subtle' },
    { label: 'Revenue (VNPAY)', value: '$15,200', icon: <DollarSign size={24}/>, color: 'text-warning', bg: 'bg-warning-subtle' },
  ];

  return (
    <div className="container-fluid p-0">
      <h1 className="h3 mb-4 fw-bold text-dark">System Overview</h1>
      
      {/* Quan trọng: Phải có div class "row" bọc ngoài */}
      <div className="row g-4">
        {stats.map((item, i) => (
          <div key={i} className="col-12 col-sm-6 col-xl-3">
            <div className="card border-0 shadow-sm h-100 py-2" style={{ borderRadius: '15px' }}>
              <div className="card-body">
                <div className="d-flex align-items-center justify-content-between">
                  <div>
                    <div className="text-muted small fw-bold text-uppercase mb-1">
                      {item.label}
                    </div>
                    <div className="h4 mb-0 fw-bold text-dark">{item.value}</div>
                  </div>
                  <div className={`p-3 rounded-3 ${item.bg} ${item.color}`}>
                    {item.icon}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Khu vực biểu đồ bên dưới */}
      <div className="row mt-4">
        <div className="col-12">
          <div className="card border-0 shadow-sm p-5 text-center bg-light rounded-4" style={{ minHeight: '300px' }}>
            <div className="my-auto">
              <i className="fa-solid fa-chart-line fa-3x text-muted mb-3"></i>
              <p className="text-muted italic">Revenue & Enrollment Charts will be integrated here</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;