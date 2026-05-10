package com.hoang.lms.service.impl;

import com.hoang.lms.dto.response.ExamResultSummaryResponse;
import com.hoang.lms.dto.response.ExamResultDetailResponse;
import com.hoang.lms.entity.ExamResult;
import com.hoang.lms.mapper.ExamResultMapper;
import com.hoang.lms.repository.ExamResultRepository;
import com.hoang.lms.repository.specification.ExamResultSpecification;
import com.hoang.lms.service.ExamResultService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ExamResultServiceImpl implements ExamResultService {

    private final ExamResultRepository examResultRepository;
    private final ExamResultMapper examResultMapper;

    @Override
    @Transactional(readOnly = true)
    public List<ExamResultSummaryResponse> searchResults(Long examId, String studentName, Double minScore) {

        // 1. Khởi tạo Specification cơ bản theo ExamID (Bắt buộc phải có ExamId)
        Specification<ExamResult> spec = Specification.where(ExamResultSpecification.hasExamId(examId));

        // 2. Nếu giáo viên có nhập tên, thêm điều kiện lọc tên (AND)
        if (studentName != null && !studentName.trim().isEmpty()) {
            spec = spec.and(ExamResultSpecification.hasStudentName(studentName));
        }

        // 3. Nếu giáo viên lọc theo điểm sàn (AND)
        if (minScore != null) {
            spec = spec.and(ExamResultSpecification.hasScoreGreaterEqual(minScore));
        }

        // 4. Truy vấn DB với Specification
        List<ExamResult> results = examResultRepository.findAll(spec);

        // 5. Map sang DTO để trả về
        return results.stream()
                .map(examResultMapper::toSummaryResponse)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public ExamResultDetailResponse getResultDetail(Long resultId) {
        ExamResult result = examResultRepository.findById(resultId)
                .orElseThrow(() -> new RuntimeException("No test results found for ID: " + resultId));

        // 1. Dùng Mapper chuyển các thông tin cơ bản
        ExamResultDetailResponse response = examResultMapper.toDetailResponse(result);

        // 2. Xử lý logic nghiệp vụ: Parse kết quả bài làm (JSON -> Object)
        // Giả sử Hoàng lưu kết quả bài làm trong bảng khác hoặc parse từ String
        // Ở đây mình tạm thời để placeholder, Hoàng có thể xử lý tùy theo cách lưu trữ bài làm nhé.

        return response;
    }
}