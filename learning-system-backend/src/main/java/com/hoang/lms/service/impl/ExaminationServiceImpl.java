package com.hoang.lms.service.impl;

import com.hoang.lms.dto.request.ExamConfigDTO;
import com.hoang.lms.dto.request.QuestionDTO;
import com.hoang.lms.dto.response.ExamDetailResponse;
import com.hoang.lms.dto.response.ExamResponse;
import com.hoang.lms.entity.ClassRoom;
import com.hoang.lms.entity.Exam;
import com.hoang.lms.entity.Question;
import com.hoang.lms.entity.StudentExam;
import com.hoang.lms.enums.QuestionType;
import com.hoang.lms.exception.ResourceNotFoundException;
import com.hoang.lms.mapper.ExamMapper;
import com.hoang.lms.mapper.QuestionMapper;
import com.hoang.lms.repository.ClassRoomRepository;
import com.hoang.lms.repository.ExamRepository;
import com.hoang.lms.repository.QuestionRepository;
import com.hoang.lms.repository.StudentExamRepository;
import com.hoang.lms.service.ExaminationService;
import com.hoang.lms.specification.ExamSpecification;
import com.hoang.lms.specification.QuestionSpecification;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
@Transactional
public class ExaminationServiceImpl implements ExaminationService {

    private final QuestionRepository questionRepository;
    private final ExamRepository examRepository;
    private final QuestionMapper questionMapper;
    private final ExamMapper examMapper;
    private final StudentExamRepository studentExamRepository;
    private final ClassRoomRepository classRoomRepository;
    // --- QUẢN LÝ CÂU HỎI (CRUD) ---

    @Override
    public QuestionDTO addQuestionToBank(QuestionDTO dto) {
        log.info("Adding new question to bank");

        // 1. Map sang Entity trước để validate thống nhất
        Question question = questionMapper.toEntity(dto);

        // 2. Thiết lập liên kết bi-directional (Quan trọng để không bị NULL question_id)
        if (question.getOptions() != null) {
            question.getOptions().forEach(option -> option.setQuestion(question));
        }

        // 3. Validation
        if (QuestionType.MULTIPLE_CHOICE.equals(question.getType())) {
            validateMultipleChoice(question);
        }

        // 🌟 4. LƯU VÀO DB VÀ HỨNG LẤY KẾT QUẢ
        Question savedQuestion = questionRepository.save(question);

        // 🌟 5. MAP KẾT QUẢ SANG DTO RỒI TRẢ VỀ (Để Frontend nhận được ID mới)
        return questionMapper.toDto(savedQuestion);
    }

    @Override
    public QuestionDTO updateQuestion(Long id, QuestionDTO dto) {
        Question question = questionRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Question not found"));

        // 🌟 Xóa options cũ để tránh rác dữ liệu (Orphan Removal sẽ xóa trong DB)
        question.getOptions().clear();

        // Map dữ liệu mới từ DTO vào Entity hiện tại
        questionMapper.updateEntityFromDto(dto, question);

        // Re-link bi-directional cho các option mới vừa được map vào
        if (question.getOptions() != null) {
            question.getOptions().forEach(option -> option.setQuestion(question));
        }

        // Validation
        if (QuestionType.MULTIPLE_CHOICE.equals(question.getType())) {
            validateMultipleChoice(question);
        }

        // 🌟 LƯU VÀ TRẢ VỀ DỮ LIỆU ĐÃ CẬP NHẬT
        Question savedQuestion = questionRepository.save(question);
        return questionMapper.toDto(savedQuestion);
    }

    @Override
    public void deleteQuestion(Long id) {
        if (!questionRepository.existsById(id)) {
            throw new RuntimeException("Question not found");
        }
        questionRepository.deleteById(id);
    }

    @Override
    public QuestionDTO getQuestionDetails(Long id) {
        Question question = questionRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Question not found with id: " + id));

        // Map từ Entity sang DTO (MapStruct sẽ lo phần id, content, type và options)
        return questionMapper.toDto(question);
    }

    @Override
    public List<QuestionDTO> searchBank(String keyword, String type, Long examId) {
        QuestionType qType = null;
        if (type != null && !type.isEmpty()) {
            try {
                qType = QuestionType.valueOf(type.toUpperCase());
            } catch (IllegalArgumentException e) {
                log.error("Invalid type: {}", type);
            }
        }

        Specification<Question> spec = QuestionSpecification.filter(keyword, qType, examId);

        return questionRepository.findAll(spec).stream()
                .map(questionMapper::toDto)
                .collect(Collectors.toList());
    }

    /**
     * Sửa lại: Nhận vào Question (Entity) để dùng chung cho cả Add và Update
     */
    private void validateMultipleChoice(Question question) {
        if (question.getOptions() == null || question.getOptions().size() != 4) {
            throw new RuntimeException("BTEC Standard: Multiple choice must have exactly 4 options (A, B, C, D).");
        }

        boolean hasCorrect = question.getOptions().stream()
                .anyMatch(opt -> opt.isCorrect());

        if (!hasCorrect) {
            throw new RuntimeException("Please mark at least one option as CORRECT.");
        }
    }

    // --- QUẢN LÝ BÀI KIỂM TRA (EXAM CRUD) ---

    @Override
    @Transactional // 🌟 Luôn thêm Transactional cho Create/Update
    public ExamResponse createExam(Long classId, ExamConfigDTO dto) {
        // 1. Map các trường cơ bản từ DTO sang Entity
        Exam exam = examMapper.toEntity(dto);

        // 2. Tìm Classroom thực sự từ DB (Thay vì chỉ set ID)
        ClassRoom classroom = classRoomRepository.findById(classId)
                .orElseThrow(() -> new ResourceNotFoundException("Classroom not found with id: " + classId));
        exam.setClassroom(classroom);

        // 3. 🌟 QUAN TRỌNG: Lấy danh sách câu hỏi thực tế từ Database dựa trên mảng ID
        if (dto.getQuestionIds() != null && !dto.getQuestionIds().isEmpty()) {
            List<Question> questions = questionRepository.findAllById(dto.getQuestionIds());
            exam.setQuestions(questions);
        }

        Exam savedExam = examRepository.save(exam);
        return examMapper.toResponse(savedExam);
    }

    @Override
    @Transactional
    public ExamResponse updateExam(Long examId, ExamConfigDTO dto) {
        Exam exam = examRepository.findById(examId)
                .orElseThrow(() -> new ResourceNotFoundException("Exam not found with id: " + examId));

        // 1. Cập nhật các trường title, startTime, endTime...
        examMapper.updateEntityFromDto(dto, exam);

        // 2. 🌟 Cập nhật lại danh sách câu hỏi nếu DTO có gửi lên mảng mới
        if (dto.getQuestionIds() != null) {
            List<Question> questions = questionRepository.findAllById(dto.getQuestionIds());
            exam.setQuestions(questions);
        }

        return examMapper.toResponse(examRepository.save(exam));
    }

    @Override
    public void toggleLockdownBrowser(Long examId, boolean status) {
        // 🌟 Dùng ResourceNotFoundException đồng bộ với toàn hệ thống
        Exam exam = examRepository.findById(examId)
                .orElseThrow(() -> new ResourceNotFoundException("Exam not found with id: " + examId));

        exam.setUseLockdownBrowser(status);
        examRepository.save(exam);
    }

    @Override
    public ExamDetailResponse getExamDetails(Long examId) {
        // 1. Tìm đề thi trong DB, không thấy thì bắn lỗi
        Exam exam = examRepository.findById(examId)
                .orElseThrow(() -> new ResourceNotFoundException("Exam not found with id: " + examId));

        // 2. Map thông tin cơ bản sang DetailResponse
        ExamDetailResponse response = examMapper.toDetailResponse(exam);

        // 3. 🌟 Xử lý mảng questionIds (Dùng cho Modal Edit bên React)
        List<Long> questionIds = exam.getQuestions().stream()
                .map(Question::getId) // Giả sử Entity Question của bạn có getId()
                .toList();
        response.setQuestionIds(questionIds);

        // 4. 🌟 Xử lý danh sách câu hỏi chi tiết (Dùng cho Modal View Details)
        // Lưu ý: examMapper.toQuestionResponseList là hàm bạn cần định nghĩa trong Mapper
        // Hoặc bạn có thể map thủ công ở đây nếu chưa có Mapper.
        // response.setQuestions(examMapper.toQuestionResponseList(exam.getQuestions()));

        return response;
    }

    @Override
    public Page<ExamResponse> getAllExams(String keyword, Long classId, Boolean useLockdownBrowser, Pageable pageable) {
        Specification<Exam> spec = ExamSpecification.filterExams(keyword, classId, useLockdownBrowser);
        Page<Exam> examPage = examRepository.findAll(spec, pageable);

        return examPage.map(exam -> {
            // Map các thông tin cơ bản
            ExamResponse response = examMapper.toResponse(exam);

            // 🌟 LOGIC QUAN TRỌNG: Lấy size của list câu hỏi trong Entity ném vào DTO
            if (exam.getQuestions() != null) {
                response.setTotalQuestions(exam.getQuestions().size());
            } else {
                response.setTotalQuestions(0);
            }

            return response;
        });
    }

    @Override
    public void deleteExam(Long examId) {
        if (!examRepository.existsById(examId)) {
            throw new ResourceNotFoundException("Exam not found with id: " + examId);
        }
        examRepository.deleteById(examId);
    }



//    // --- GIÁM SÁT THI & TÌM KIẾM ---
//
//    @Override
//    public Integer reportViolation(Long studentExamId, String violationType) {
//        // 1. Tìm lượt thi của sinh viên
//        StudentExam studentExam = studentExamRepository.findById(studentExamId)
//                .orElseThrow(() -> new RuntimeException("Student exam session not found"));
//
//        // 2. Nếu đã bị đình chỉ rồi thì không xử lý nữa
//        if ("DISQUALIFIED".equals(studentExam.getStatus())) {
//            return studentExam.getViolationCount();
//        }
//
//        // 3. Tăng số lần vi phạm
//        int newCount = studentExam.getViolationCount() + 1;
//        studentExam.setViolationCount(newCount);
//
//        // Lưu lý do vi phạm gần nhất vào note
//        String currentNote = studentExam.getNote() != null ? studentExam.getNote() : "";
//        studentExam.setNote(currentNote + " | Violation: " + violationType);
//
//        // 4. Kiểm tra ngưỡng đình chỉ (3 lần)
//        if (newCount >= 3) {
//            studentExam.setStatus("DISQUALIFIED");
//            studentExam.setScore(0.0); // Đình chỉ là 0 điểm
//            log.warn("Student {} has been DISQUALIFIED after 3 violations.", studentExamId);
//        }
//
//        studentExamRepository.save(studentExam);
//        return newCount;
//    }



}