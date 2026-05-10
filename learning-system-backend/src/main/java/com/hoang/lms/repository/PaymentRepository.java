package com.hoang.lms.repository;

import com.hoang.lms.entity.Course;
import com.hoang.lms.entity.Payment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface PaymentRepository extends JpaRepository<Payment, Long> {

    // Khai báo hàm này để Spring Data JPA tự tạo câu Query:
    // SELECT * FROM payments WHERE vnp_txn_ref = ?
    Optional<Payment> findByVnpTxnRef(String vnpTxnRef);

    public interface CourseRepository extends JpaRepository<Course, Long> {
        @Query("SELECT c FROM Course c WHERE c.id NOT IN " +
                "(SELECT e.course.id FROM Enrollment e WHERE e.student.id = :studentId)")
        List<Course> findAvailableCoursesForStudent(@Param("studentId") Long studentId);
    }

    // Hàm tính tổng doanh thu cho Dashboard (như đã nói ở trên)
    @org.springframework.data.jpa.repository.Query("SELECT SUM(p.amount) FROM Payment p WHERE p.status = 'SUCCESS'")
    Double sumSuccessfulPayments();
}
