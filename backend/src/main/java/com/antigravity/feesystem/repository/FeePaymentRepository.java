package com.antigravity.feesystem.repository;

import com.antigravity.feesystem.entity.FeePayment;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface FeePaymentRepository extends JpaRepository<FeePayment, Long> {

    Page<FeePayment> findByStudentFeeStudentFeeId(Long studentFeeId, Pageable pageable);

    Page<FeePayment> findByStudentFeeStudentStudentId(Long studentId, Pageable pageable);

    Page<FeePayment> findByStudentFeeStudentRollNumber(String rollNumber, Pageable pageable);

    Page<FeePayment> findByPaymentDateBetween(LocalDateTime start, LocalDateTime end, Pageable pageable);

    @Query("SELECT YEAR(fp.paymentDate), MONTH(fp.paymentDate), SUM(fp.amountPaid) FROM FeePayment fp GROUP BY YEAR(fp.paymentDate), MONTH(fp.paymentDate) ORDER BY YEAR(fp.paymentDate) DESC, MONTH(fp.paymentDate) DESC")
    List<Object[]> getMonthlyCollectionReport();

    @Query("SELECT SUM(fp.amountPaid) FROM FeePayment fp WHERE fp.paymentDate >= :start AND fp.paymentDate <= :end")
    Double sumCollectionsInPeriod(@Param("start") LocalDateTime start, @Param("end") LocalDateTime end);
}
