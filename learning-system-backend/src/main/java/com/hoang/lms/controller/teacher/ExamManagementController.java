package com.hoang.lms.controller.teacher;

import com.hoang.lms.dto.response.ExamDetailResponse;
import lombok.extern.slf4j.Slf4j;
import com.hoang.lms.common.BaseResponse;
import com.hoang.lms.dto.request.ExamConfigDTO;
import com.hoang.lms.dto.request.QuestionDTO;
import com.hoang.lms.dto.response.ExamResponse;
import com.hoang.lms.dto.response.ExamResultDetailResponse;
import com.hoang.lms.dto.response.ExamResultSummaryResponse;
import com.hoang.lms.service.ExamResultService;
import com.hoang.lms.service.ExaminationService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@Slf4j
@RestController
@RequestMapping("/v1/teacher/exams")
@RequiredArgsConstructor
public class ExamManagementController {

    private final ExaminationService examinationService;
    private final ExamResultService examResultService;
    // --- QUẢN LÝ BÀI THI (EXAM) ---

    @PostMapping("/class/{classId}/create")
    public ResponseEntity<BaseResponse<ExamResponse>> createExam(
            @PathVariable Long classId,
            @RequestBody ExamConfigDTO dto) {
        ExamResponse data = examinationService.createExam(classId, dto);
        return ResponseEntity.ok(BaseResponse.success(data, "Exam created successfully"));
    }

    @PutMapping("/{id}")
    public ResponseEntity<BaseResponse<ExamResponse>> updateExam(
            @PathVariable Long id,
            @RequestBody ExamConfigDTO dto) {
        ExamResponse data = examinationService.updateExam(id, dto);
        return ResponseEntity.ok(BaseResponse.success(data, "Exam updated successfully"));
    }

    @GetMapping("/{examId}")
    public ResponseEntity<BaseResponse<ExamDetailResponse>> getExamDetails(@PathVariable Long examId) {
        log.info("Fetching FULL details for exam ID: {}", examId);

        // Gọi Service đã nâng cấp để lấy cục dữ liệu "siêu to khổng lồ"
        ExamDetailResponse response = examinationService.getExamDetails(examId);

        return ResponseEntity.ok(BaseResponse.success(response, "Exam details retrieved successfully!"));
    }

    // 🌟 2. LẤY DANH SÁCH ĐỀ THI (Có lọc Specification & Phân trang)
    @GetMapping
    public ResponseEntity<BaseResponse<Page<ExamResponse>>> getAllExams(
            @RequestParam(required = false) String keyword,
            @RequestParam(required = false) Long classId,
            @RequestParam(required = false) Boolean useLockdownBrowser,
            @PageableDefault(
                    size = 10,
                    sort = "createdAt",
                    direction = Sort.Direction.DESC
            ) Pageable pageable
    ) {
        log.info("Filtering exams with keyword: {}, classId: {}, useLockdownBrowser: {}", keyword, classId, useLockdownBrowser);

        Page<ExamResponse> responses = examinationService.getAllExams(keyword, classId, useLockdownBrowser, pageable);

        return ResponseEntity.ok(BaseResponse.success(responses, "Exams list retrieved successfully!"));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<BaseResponse<Void>> deleteExam(@PathVariable Long id) {
        examinationService.deleteExam(id);
        return ResponseEntity.ok(BaseResponse.success(null, "Exam deleted successfully"));
    }

    @PatchMapping("/{id}/lockdown")
    public ResponseEntity<BaseResponse<Void>> toggleLockdown(
            @PathVariable Long id,
            @RequestParam boolean status) {
        examinationService.toggleLockdownBrowser(id, status);
        String message = status ? "Lockdown mode ENABLED" : "Lockdown mode DISABLED";
        return ResponseEntity.ok(BaseResponse.success(null, message));
    }

    // --- QUẢN LÝ NGÂN HÀNG CÂU HỎI (QUESTION BANK) ---

    @PostMapping("/questions")
    public ResponseEntity<BaseResponse<QuestionDTO>> addQuestion(@RequestBody QuestionDTO dto) {
        // 🌟 Hứng dữ liệu từ Service (lúc này DTO đã có chứa ID mới toanh từ Database)
        QuestionDTO savedQuestion = examinationService.addQuestionToBank(dto);

        return ResponseEntity.ok(BaseResponse.success(savedQuestion, "Question added to bank successfully!"));
    }

    @PutMapping("/questions/{id}")
    public ResponseEntity<BaseResponse<QuestionDTO>> updateQuestion(@PathVariable Long id, @RequestBody QuestionDTO dto) {
        // 🌟 Hứng dữ liệu sau khi update (đã cập nhật nội dung và ID của 4 đáp án mới)
        QuestionDTO updatedQuestion = examinationService.updateQuestion(id, dto);

        // 🌟 Truyền updatedQuestion vào thay vì 'null'
        return ResponseEntity.ok(BaseResponse.success(updatedQuestion, "Question updated successfully!"));
    }

    @DeleteMapping("/questions/{id}")
    public ResponseEntity<BaseResponse<Void>> deleteQuestion(@PathVariable Long id) {
        examinationService.deleteQuestion(id);
        return ResponseEntity.ok(BaseResponse.success(null, "Question deleted successfully!"));
    }

    @GetMapping("/questions/search")
    public ResponseEntity<BaseResponse<List<QuestionDTO>>> searchQuestions(
            @RequestParam(required = false) String keyword,
            @RequestParam(required = false) String type,
            @RequestParam(required = false) Long examId) {
        List<QuestionDTO> data = examinationService.searchBank(keyword, type, examId);
        return ResponseEntity.ok(BaseResponse.success(data, "Search completed successfully!"));
    }

    @GetMapping("/questions/{id}")
    public ResponseEntity<BaseResponse<QuestionDTO>> getDetails(@PathVariable Long id) {
        QuestionDTO details = examinationService.getQuestionDetails(id);
        return ResponseEntity.ok(BaseResponse.success(details, "Question details retrieved successfully!"));
    }


    // Result Exam
    @GetMapping("/{examId}/results")
    public ResponseEntity<BaseResponse<List<ExamResultSummaryResponse>>> searchResults(
            @PathVariable Long examId,
            @RequestParam(required = false) String name,
            @RequestParam(required = false) Double minScore) {

        List<ExamResultSummaryResponse> data = examResultService.searchResults(examId, name, minScore);
        return ResponseEntity.ok(BaseResponse.success(data, "Exam results retrieved"));
    }

    @GetMapping("/results/{resultId}/detail")
    public ResponseEntity<BaseResponse<ExamResultDetailResponse>> getDetail(@PathVariable Long resultId) {
        ExamResultDetailResponse data = examResultService.getResultDetail(resultId);
        return ResponseEntity.ok(BaseResponse.success(data, "Detail retrieved"));
    }
}