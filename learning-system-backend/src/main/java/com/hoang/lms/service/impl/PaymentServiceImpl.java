package com.hoang.lms.service.impl;

import com.hoang.lms.entity.Payment;
import com.hoang.lms.repository.PaymentRepository;
import com.hoang.lms.service.PaymentService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.LocalDateTime;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class PaymentServiceImpl implements PaymentService {

    private final PaymentRepository paymentRepository;

    @Override
    @Transactional
    public void processPaymentCallback(Map<String, String> vnpayData) {
        String txnRef = vnpayData.get("vnp_TxnRef");
        String responseCode = vnpayData.get("vnp_ResponseCode");

        // Tìm giao dịch dựa trên mã Ref
        Payment payment = paymentRepository.findByVnpTxnRef(txnRef)
                .orElseThrow(() -> new RuntimeException("Payment record not found for Ref: " + txnRef));

        if ("00".equals(responseCode)) {
            payment.setStatus("SUCCESS");
            payment.setPaymentDate(LocalDateTime.now());
        } else {
            payment.setStatus("FAILED");
        }

        // Lưu lại trạng thái mới vào DB
        paymentRepository.save(payment);
    }
}