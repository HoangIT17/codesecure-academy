package com.hoang.lms.service;

import com.hoang.lms.dto.response.CourseResponse;
import com.hoang.lms.dto.response.PaymentResponse;

import java.io.UnsupportedEncodingException;
import java.util.List;
import java.util.Map;

public interface ShoppingService {
    // Lấy danh sách khóa học học viên chưa sở hữu để hiển thị ở Store
    List<CourseResponse> getShopCourses(Long studentId);

    // BƯỚC 1: Tạo giao dịch và lấy URL VNPay
    PaymentResponse initiatePayment(Long courseId, Long studentId, String ipAddress) throws UnsupportedEncodingException;

    // BƯỚC 2: Xử lý kết quả khi VNPay gọi lại (IPN/Callback)
    String completePayment(Map<String, String> vnpParams);
}
