package com.hoang.lms.service;

import com.hoang.lms.dto.request.ExamConfigDTO;
import com.hoang.lms.dto.request.QuestionDTO;
import com.hoang.lms.dto.response.ExamDetailResponse;
import com.hoang.lms.dto.response.ExamResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.web.multipart.MultipartFile;
import java.util.List;

public interface ExaminationService {
    // --- QUẢN LÝ CÂU HỎI & ĐỀ THI ---
    QuestionDTO addQuestionToBank(QuestionDTO dto);
    QuestionDTO updateQuestion(Long id, QuestionDTO dto);
    void deleteQuestion(Long id);
    QuestionDTO getQuestionDetails(Long id);
    List<QuestionDTO> searchBank(String keyword, String type, Long examId);


    // Exam
    ExamResponse createExam(Long classId, ExamConfigDTO dto);
    ExamResponse updateExam(Long examId, ExamConfigDTO dto);
    void deleteExam(Long examId);
    void toggleLockdownBrowser(Long examId, boolean status);
    // View chi tiết (bao gồm cả danh sách câu hỏi trong đề)
    public ExamDetailResponse getExamDetails(Long examId);
    // Lấy tất cả có phân trang và lọc
    Page<ExamResponse> getAllExams(String keyword, Long classId, Boolean isLockdown, Pageable pageable);

    // --- LOGIC GIÁM SÁT THI (PROCTORING) ---

}