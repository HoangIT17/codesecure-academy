package com.hoang.lms.repository;

import com.hoang.lms.entity.ClassSchedule;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ClassScheduleRepository extends JpaRepository<ClassSchedule, Long> {

    @Query("SELECT COUNT(s) > 0 FROM ClassSchedule s " +
            "WHERE s.classRoom.teacher.id = :teacherId " +
            "AND s.dayOfWeek = :day " +
            "AND s.slot = :slot") // 's.slot' vì Entity đã đổi tên trường
    boolean existsConflict(
            @Param("teacherId") Long teacherId,
            @Param("day") java.time.DayOfWeek day,
            @Param("slot") com.hoang.lms.enums.Slot slot
    );

    @Query("SELECT COUNT(s) > 0 FROM ClassSchedule s " +
            "WHERE s.classRoom.teacher.id = :teacherId " +
            "AND s.dayOfWeek = :day " +
            "AND s.slot = :slot " +
            "AND s.classRoom.id <> :classId")
    boolean existsConflictExcludingSelf(
            @Param("teacherId") Long teacherId,
            @Param("day") java.time.DayOfWeek day,
            @Param("slot") com.hoang.lms.enums.Slot slot,
            @Param("classId") Long classId
    );


    @Query("SELECT cs FROM ClassSchedule cs JOIN cs.classRoom cr WHERE cr.teacher.id = :teacherId")
    List<ClassSchedule> findAllByTeacherId(@Param("teacherId") Long teacherId);

    @Query("SELECT cs FROM ClassSchedule cs " +
            "JOIN FETCH cs.classRoom c " +
            "JOIN FETCH c.course " +
            "WHERE cs.teacher.id = :teacherId")
    List<ClassSchedule> findAllByTeacherIdWithEagerRelationships(@Param("teacherId") Long teacherId);


    @Query("SELECT cs FROM ClassSchedule cs " +
            "JOIN FETCH cs.classRoom cr " +
            "JOIN cr.enrollments e " +
            "WHERE e.student.id = :studentId")
    List<ClassSchedule> findSchedulesByStudentId(@Param("studentId") Long studentId);
}