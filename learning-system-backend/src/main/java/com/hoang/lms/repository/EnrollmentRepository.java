package com.hoang.lms.repository;

import com.hoang.lms.entity.Enrollment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor; // <--- Thêm import này
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface EnrollmentRepository extends JpaRepository<Enrollment, Long>,
        JpaSpecificationExecutor<Enrollment> {

    Optional<Enrollment> findByClassRoomIdAndStudentId(Long classRoomId, Long studentId);

    boolean existsByClassRoomIdAndStudentId(Long classRoomId, Long studentId);
}