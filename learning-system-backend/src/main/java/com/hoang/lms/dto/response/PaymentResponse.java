package com.hoang.lms.dto.response;
import lombok.*;


@Data
@Builder
public class PaymentResponse {
    private String paymentUrl;
    private String vnpTxnRef; // Mã đơn hàng để đối soát
}