package com.hoang.lms.service.impl;

import com.hoang.lms.config.VNPayConfig;
import com.hoang.lms.dto.response.CourseResponse;
import com.hoang.lms.dto.response.PaymentResponse;
import com.hoang.lms.entity.Course;
import com.hoang.lms.entity.Enrollment; // 🌟 Đảm bảo đã import
import com.hoang.lms.entity.Payment;
import com.hoang.lms.entity.User;
import com.hoang.lms.exception.AppException;
import com.hoang.lms.exception.ErrorCode;
import com.hoang.lms.mapper.ShoppingMapper;
import com.hoang.lms.repository.CourseRepository;
import com.hoang.lms.repository.EnrollmentRepository;
import com.hoang.lms.repository.PaymentRepository;
import com.hoang.lms.repository.UserRepository;
import com.hoang.lms.service.ShoppingService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.hoang.lms.enums.EnrollmentStatus;

import java.io.UnsupportedEncodingException;
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.text.SimpleDateFormat;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class ShoppingServiceImpl implements ShoppingService {

    private final CourseRepository courseRepository;
    private final PaymentRepository paymentRepository;
    private final EnrollmentRepository enrollmentRepository;
    private final UserRepository userRepository;
    private final ShoppingMapper shoppingMapper;

    @Override
    public List<CourseResponse> getShopCourses(Long studentId) {
        return courseRepository.findAvailableCoursesForStudent(studentId).stream()
                .map(shoppingMapper::toCourseResponse)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public PaymentResponse initiatePayment(Long courseId, Long studentId, String ipAddress) throws UnsupportedEncodingException {
        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> new AppException(ErrorCode.COURSE_NOT_FOUND));
        User student = userRepository.findById(studentId)
                .orElseThrow(() -> new AppException(ErrorCode.USER_NOT_FOUND));

        String vnp_TxnRef = VNPayConfig.getRandomNumber(8);

        Payment payment = new Payment();
        payment.setVnpTxnRef(vnp_TxnRef);
        payment.setAmount(course.getPrice().doubleValue());
        payment.setStatus("PENDING");
        payment.setStudent(student);
        payment.setCourse(course);
        paymentRepository.save(payment);

        // 🌟 GỌI HÀM HELPER ĐÃ ĐƯỢC ĐỊNH NGHĨA PHÍA DƯỚI
        String paymentUrl = buildVNPayUrl(course, vnp_TxnRef, ipAddress);

        return PaymentResponse.builder()
                .paymentUrl(paymentUrl)
                .vnpTxnRef(vnp_TxnRef)
                .build();
    }

    @Override
    public String completePayment(Map<String, String> vnpParams) {
        String vnp_ResponseCode = vnpParams.get("vnp_ResponseCode");
        String vnp_TxnRef = vnpParams.get("vnp_TxnRef");

        Payment payment = paymentRepository.findByVnpTxnRef(vnp_TxnRef)
                .orElseThrow(() -> new AppException(ErrorCode.PAYMENT_NOT_FOUND));

        if ("00".equals(vnp_ResponseCode)) {
            payment.setStatus("SUCCESS");
            payment.setPaymentDate(LocalDateTime.now());
            paymentRepository.save(payment);

            // 🚀 KÍCH HOẠT KHÓA HỌC
            Enrollment enrollment = new Enrollment();
            enrollment.setStudent(payment.getStudent());
            enrollment.setCourse(payment.getCourse());

            // 🌟 FIX 1: Kiểm tra lại tên trường trong Entity Enrollment của bạn.
            // Nếu không phải setEnrollDate, hãy thử setEnrolledAt hoặc setCreatedAt
            enrollment.setEnrolledAt(LocalDateTime.now());

            // 🌟 FIX 2: Dùng Enum thay vì String
            enrollment.setStatus(EnrollmentStatus.ACTIVE);

            enrollmentRepository.save(enrollment);

            return "SUCCESS";
        }

        payment.setStatus("FAILED");
        paymentRepository.save(payment);
        return "FAILED";
    }

    // 🌟 HÀM HELPER GIẢI QUYẾT LỖI "Cannot resolve method buildVNPayUrl"
    private String buildVNPayUrl(Course course, String vnp_TxnRef, String ipAddress) throws UnsupportedEncodingException {
        long amount = (long) (course.getPrice().doubleValue() * 100);

        Map<String, String> vnp_Params = new HashMap<>();
        vnp_Params.put("vnp_Version", VNPayConfig.vnp_Version);
        vnp_Params.put("vnp_Command", VNPayConfig.vnp_Command);
        vnp_Params.put("vnp_TmnCode", VNPayConfig.vnp_TmnCode);
        vnp_Params.put("vnp_Amount", String.valueOf(amount));
        vnp_Params.put("vnp_CurrCode", "VND");
        vnp_Params.put("vnp_TxnRef", vnp_TxnRef);
        vnp_Params.put("vnp_OrderInfo", "Thanh toan khoa hoc: " + course.getTitle());
        vnp_Params.put("vnp_OrderType", "other");
        vnp_Params.put("vnp_Locale", "vn");
        vnp_Params.put("vnp_ReturnUrl", VNPayConfig.vnp_ReturnUrl);
        vnp_Params.put("vnp_IpAddr", ipAddress);

        Calendar cld = Calendar.getInstance(TimeZone.getTimeZone("Etc/GMT+7"));
        SimpleDateFormat formatter = new SimpleDateFormat("yyyyMMddHHmmss");
        String vnp_CreateDate = formatter.format(cld.getTime());
        vnp_Params.put("vnp_CreateDate", vnp_CreateDate);

        List fieldNames = new ArrayList(vnp_Params.keySet());
        Collections.sort(fieldNames);
        StringBuilder hashData = new StringBuilder();
        StringBuilder query = new StringBuilder();
        Iterator itr = fieldNames.iterator();
        while (itr.hasNext()) {
            String fieldName = (String) itr.next();
            String fieldValue = (String) vnp_Params.get(fieldName);
            if ((fieldValue != null) && (fieldValue.length() > 0)) {
                // Build hash data
                hashData.append(fieldName);
                hashData.append('=');
                hashData.append(URLEncoder.encode(fieldValue, StandardCharsets.US_ASCII.toString()));
                // Build query
                query.append(URLEncoder.encode(fieldName, StandardCharsets.US_ASCII.toString()));
                query.append('=');
                query.append(URLEncoder.encode(fieldValue, StandardCharsets.US_ASCII.toString()));
                if (itr.hasNext()) {
                    query.append('&');
                    hashData.append('&');
                }
            }
        }
        String queryUrl = query.toString();
        String vnp_SecureHash = VNPayConfig.hmacSHA512(VNPayConfig.vnp_HashSecret, hashData.toString());
        queryUrl += "&vnp_SecureHash=" + vnp_SecureHash;

        return VNPayConfig.vnp_PayUrl + "?" + queryUrl;
    }
}