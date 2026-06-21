package com.antigravity.feesystem.repository;

import com.antigravity.feesystem.entity.FeeStructure;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface FeeStructureRepository extends JpaRepository<FeeStructure, Long> {
    
    Optional<FeeStructure> findByCourseNameAndDepartmentAndAcademicYearAndSemester(
            String courseName, String department, String academicYear, String semester
    );
}
