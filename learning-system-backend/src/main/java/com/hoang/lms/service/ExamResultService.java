package com.hoang.lms.service;

import com.hoang.lms.dto.response.ExamResultSummaryResponse;
import com.hoang.lms.dto.response.ExamResultDetailResponse;
import java.util.List;

public interface ExamResultService {
    // Tìm kiếm và lọc danh sách kết quả bài thi
    List<ExamResultSummaryResponse> searchResults(Long examId, String studentName, Double minScore);

    // Xem chi tiết bài làm của một sinh viên (để biết họ chọn câu nào đúng/sai)
    ExamResultDetailResponse getResultDetail(Long resultId);
}