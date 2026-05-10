package com.hoang.lms.repository;

import com.hoang.lms.dto.response.AttendanceResponseDTO;
import com.hoang.lms.entity.Attendance;
import com.hoang.lms.enums.AttendanceStatus; // Import Enum của bạn vào đây
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
public interface AttendanceRepository extends JpaRepository<Attendance, Long>, JpaSpecificationExecutor<Attendance> {

    Optional<Attendance> findByScheduleIdAndStudentIdAndAttendanceDate(
            Long scheduleId, Long studentId, LocalDate attendanceDate);

    @Query("SELECT new com.hoang.lms.dto.response.AttendanceResponseDTO(u.id, u.fullName, u.studentCode, a.status, a.note) " +
            "FROM ClassSchedule cs " +
            "JOIN Enrollment e ON e.classRoom.id = cs.classRoom.id AND e.course.id = cs.course.id " +
            "JOIN e.student u " +
            "LEFT JOIN Attendance a ON a.student.id = u.id AND a.schedule.id = cs.id AND a.attendanceDate = :date " +
            "WHERE cs.id = :scheduleId AND e.status = 'ACTIVE'")
    List<AttendanceResponseDTO> getAttendanceHistoryForUI(@Param("scheduleId") Long scheduleId, @Param("date") LocalDate date);

    // Interface dùng để hứng dữ liệu trả về từ Query
    public interface AttendanceUIProjection {
        Long getStudentId();
        String getStudentName();
        String getStudentCode();
        AttendanceStatus getStatus(); // Dùng Enum AttendanceStatus ở đây luôn
    }
}