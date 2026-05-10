package com.hoang.lms.service;

import java.util.Map;

public interface PaymentService {
    void processPaymentCallback(Map<String, String> vnpayData);
}