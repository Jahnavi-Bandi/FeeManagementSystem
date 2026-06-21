package com.antigravity.feesystem.repository;

import com.antigravity.feesystem.entity.Student;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface StudentRepository extends JpaRepository<Student, Long> {

    Optional<Student> findByRollNumber(String rollNumber);

    boolean existsByRollNumber(String rollNumber);

    boolean existsByEmail(String email);

    boolean existsByAdmissionNumber(String admissionNumber);

    @Query("SELECT s FROM Student s WHERE LOWER(s.firstName) LIKE LOWER(CONCAT('%', :name, '%')) OR LOWER(s.lastName) LIKE LOWER(CONCAT('%', :name, '%'))")
    Page<Student> searchByName(@Param("name") String name, Pageable pageable);

    Page<Student> findByRollNumberContainingIgnoreCase(String rollNumber, Pageable pageable);

    Page<Student> findByCourseContainingIgnoreCase(String course, Pageable pageable);

    Page<Student> findByDepartmentContainingIgnoreCase(String department, Pageable pageable);

    long countByStatus(com.antigravity.feesystem.enums.StudentStatus status);
}
