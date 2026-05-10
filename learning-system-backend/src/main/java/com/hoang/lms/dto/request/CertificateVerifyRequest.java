package com.hoang.lms.dto.request;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class CertificateVerifyRequest {
    private String signature;
    private Long userId;
    private Long courseId;
}
