package com.hoang.lms.enums;

public enum EnrollmentStatus {
    PENDING,   // Đăng ký nhưng chờ Admin duyệt hoặc chờ thanh toán
    ACTIVE,    // Đang trong danh sách học viên chính thức của lớp
    COMPLETED, // Đã hoàn thành khóa học (Đủ điều kiện nhận chứng chỉ)
    DROPPED,   // Học viên tự nghỉ ngang hoặc bảo lưu giữa chừng
    CANCELLED  // Hủy đăng ký (Thường là lỗi nhập liệu hoặc đổi ý trước khi lớp mở)
}