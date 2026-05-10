package com.hoang.lms.repository;

import com.hoang.lms.entity.ClassRoom;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ClassRoomRepository extends JpaRepository<ClassRoom, Long>, JpaSpecificationExecutor<ClassRoom> {


    @Query("SELECT c FROM ClassRoom c JOIN c.enrollments e WHERE e.student.id = :studentId")
    List<ClassRoom> findJoinedClasses(@Param("studentId") Long studentId);
}