package com.hoang.lms.controller.student;

import com.hoang.lms.common.BaseResponse;
import com.hoang.lms.dto.response.CourseResponse;
import com.hoang.lms.dto.response.PaymentResponse;
import com.hoang.lms.service.ShoppingService;
import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.io.UnsupportedEncodingException;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/v1/shopping")
@RequiredArgsConstructor
@Slf4j
public class ShoppingController {

    private final ShoppingService shoppingService;

    /**
     * 🛒 1. Display Shop: List courses that the student hasn't purchased yet.
     * GET /v1/shopping/courses?studentId=11
     */
    @GetMapping("/courses")
    public ResponseEntity<BaseResponse<List<CourseResponse>>> getAvailableCourses(
            @RequestParam Long studentId) {
        log.info("LMS_LOG: Fetching shop courses for student ID: {}", studentId);
        List<CourseResponse> courses = shoppingService.getShopCourses(studentId);
        return ResponseEntity.ok(BaseResponse.success(courses, "Available courses loaded successfully"));
    }

    /**
     * 💳 2. Checkout: Click "Buy Now" to get the VNPay Payment URL.
     * POST /v1/shopping/pay
     */
    @PostMapping("/pay")
    public ResponseEntity<BaseResponse<PaymentResponse>> createPayment(
            @RequestParam Long courseId,
            @RequestParam Long studentId,
            HttpServletRequest request) throws UnsupportedEncodingException {

        // 🌟 Lấy IP Address của client - VNPay bắt buộc cần thông tin này để bảo mật
        String ipAddress = request.getRemoteAddr();
        log.info("LMS_LOG: Initiating payment for course {} by student {} from IP {}", courseId, studentId, ipAddress);

        PaymentResponse response = shoppingService.initiatePayment(courseId, studentId, ipAddress);
        return ResponseEntity.ok(BaseResponse.success(response, "VNPay URL generated successfully"));
    }

    /**
     * 🔄 3. Callback: Handled after VNPay transaction is completed.
     * GET /v1/shopping/vnpay-callback
     */
    @GetMapping("/vnpay-callback")
    public ResponseEntity<BaseResponse<String>> handleVNPayCallback(
            @RequestParam Map<String, String> allParams) {

        log.info("LMS_LOG: Received VNPay callback with params: {}", allParams);

        String result = shoppingService.completePayment(allParams);

        if ("SUCCESS".equals(result)) {
            return ResponseEntity.ok(BaseResponse.success(null, "Payment successful! Your course is now activated."));
        } else {
            return ResponseEntity.badRequest().body(BaseResponse.error(400, "Payment failed or was canceled by user."));
        }
    }
}