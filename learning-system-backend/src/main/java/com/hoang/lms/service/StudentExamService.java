package com.hoang.lms.service;

import com.hoang.lms.dto.request.ViolationReportRequest;
import com.hoang.lms.dto.response.ViolationCountResponse;

public interface StudentExamService {
    ViolationCountResponse reportViolation(Long studentExamId, ViolationReportRequest request);
    void submitExam(Long studentExamId, boolean isForced);
}