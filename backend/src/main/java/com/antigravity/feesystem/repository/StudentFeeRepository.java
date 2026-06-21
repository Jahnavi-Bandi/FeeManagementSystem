package com.antigravity.feesystem.repository;

import com.antigravity.feesystem.entity.StudentFee;
import com.antigravity.feesystem.enums.FeeStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface StudentFeeRepository extends JpaRepository<StudentFee, Long> {

    Page<StudentFee> findByStudentStudentId(Long studentId, Pageable pageable);

    Page<StudentFee> findByStudentRollNumber(String rollNumber, Pageable pageable);

    @Query(value = "SELECT sf FROM StudentFee sf JOIN FETCH sf.student s JOIN FETCH sf.feeStructure fs WHERE sf.dueDate < :currentDate AND sf.remainingAmount > 0",
           countQuery = "SELECT COUNT(sf) FROM StudentFee sf WHERE sf.dueDate < :currentDate AND sf.remainingAmount > 0")
    Page<StudentFee> findDefaulters(@Param("currentDate") LocalDate currentDate, Pageable pageable);

    @Query(value = "SELECT sf FROM StudentFee sf JOIN FETCH sf.student s JOIN FETCH sf.feeStructure fs WHERE sf.remainingAmount > 0",
           countQuery = "SELECT COUNT(sf) FROM StudentFee sf WHERE sf.remainingAmount > 0")
    Page<StudentFee> findPendingFees(Pageable pageable);

    // Dashboard Calculations
    @Query("SELECT SUM(sf.totalFee) FROM StudentFee sf")
    Double sumTotalFeesAssigned();

    @Query("SELECT SUM(sf.paidAmount) FROM StudentFee sf")
    Double sumTotalFeesCollected();

    @Query("SELECT SUM(sf.remainingAmount) FROM StudentFee sf")
    Double sumTotalRemainingFees();

    @Query("SELECT SUM(sf.remainingAmount) FROM StudentFee sf WHERE sf.dueDate < :currentDate AND sf.remainingAmount > 0")
    Double sumTotalOverdueFees(@Param("currentDate") LocalDate currentDate);

    Long countByFeeStatus(FeeStatus status);

    @Query("SELECT COUNT(DISTINCT sf.student.studentId) FROM StudentFee sf WHERE sf.dueDate < :currentDate AND sf.remainingAmount > 0")
    Long countDefaulters(@Param("currentDate") LocalDate currentDate);

    // Report Queries
    @Query("SELECT fs.courseName, SUM(sf.totalFee), SUM(sf.paidAmount), SUM(sf.remainingAmount) FROM StudentFee sf JOIN sf.feeStructure fs GROUP BY fs.courseName")
    List<Object[]> getCourseWiseCollectionReport();

    @Query("SELECT fs.department, SUM(sf.totalFee), SUM(sf.paidAmount), SUM(sf.remainingAmount) FROM StudentFee sf JOIN sf.feeStructure fs GROUP BY fs.department")
    List<Object[]> getDepartmentWiseCollectionReport();

    @Query(value = "SELECT sf FROM StudentFee sf JOIN FETCH sf.student s JOIN FETCH sf.feeStructure fs",
           countQuery = "SELECT COUNT(sf) FROM StudentFee sf")
    Page<StudentFee> findAllWithStudentAndStructure(Pageable pageable);
}
