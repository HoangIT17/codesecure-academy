package com.hoang.lms.repository;

import com.hoang.lms.entity.StudentExam;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface StudentExamRepository extends JpaRepository<StudentExam, Long> {

    // Spring sẽ tự dịch hàm này
    Optional<StudentExam> findByIdAndStudentId(Long id, Long studentId);

    // Hàm này bạn thêm vào rất chuẩn, dùng để check xem học sinh đã có bài thi cho đề này chưa
    Optional<StudentExam> findByStudentIdAndExamId(Long studentId, Long examId);
}