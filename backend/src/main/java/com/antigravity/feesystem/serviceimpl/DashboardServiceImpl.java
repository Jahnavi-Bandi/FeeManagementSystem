package com.antigravity.feesystem.serviceimpl;

import com.antigravity.feesystem.dto.DashboardResponseDTO;
import com.antigravity.feesystem.enums.FeeStatus;
import com.antigravity.feesystem.enums.StudentStatus;
import com.antigravity.feesystem.repository.FeePaymentRepository;
import com.antigravity.feesystem.repository.StudentFeeRepository;
import com.antigravity.feesystem.repository.StudentRepository;
import com.antigravity.feesystem.service.DashboardService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.time.temporal.TemporalAdjusters;

@Service
@Transactional(readOnly = true)
public class DashboardServiceImpl implements DashboardService {

    private final StudentRepository studentRepository;
    private final StudentFeeRepository studentFeeRepository;
    private final FeePaymentRepository feePaymentRepository;

    // Constructor Injection
    public DashboardServiceImpl(StudentRepository studentRepository,
                                StudentFeeRepository studentFeeRepository,
                                FeePaymentRepository feePaymentRepository) {
        this.studentRepository = studentRepository;
        this.studentFeeRepository = studentFeeRepository;
        this.feePaymentRepository = feePaymentRepository;
    }

    @Override
    public DashboardResponseDTO getDashboardStats() {
        Long totalStudents = studentRepository.count();
        Long activeStudents = studentRepository.countByStatus(StudentStatus.ACTIVE);

        Double totalFeesAssigned = studentFeeRepository.sumTotalFeesAssigned();
        totalFeesAssigned = (totalFeesAssigned != null) ? totalFeesAssigned : 0.0;

        Double totalFeesCollected = studentFeeRepository.sumTotalFeesCollected();
        totalFeesCollected = (totalFeesCollected != null) ? totalFeesCollected : 0.0;

        Double totalPendingFees = studentFeeRepository.sumTotalRemainingFees();
        totalPendingFees = (totalPendingFees != null) ? totalPendingFees : 0.0;

        Double totalOverdueFees = studentFeeRepository.sumTotalOverdueFees(LocalDate.now());
        totalOverdueFees = (totalOverdueFees != null) ? totalOverdueFees : 0.0;

        Long totalFullyPaidStudents = studentFeeRepository.countByFeeStatus(FeeStatus.PAID);
        Long totalPartiallyPaidStudents = studentFeeRepository.countByFeeStatus(FeeStatus.PARTIALLY_PAID);
        Long totalDefaulters = studentFeeRepository.countDefaulters(LocalDate.now());

        // Calculate Today's Collections
        LocalDateTime todayStart = LocalDate.now().atStartOfDay();
        LocalDateTime todayEnd = LocalDate.now().atTime(LocalTime.MAX);
        Double todayCollections = feePaymentRepository.sumCollectionsInPeriod(todayStart, todayEnd);
        todayCollections = (todayCollections != null) ? todayCollections : 0.0;

        // Calculate Monthly Collections (Revenue)
        LocalDateTime monthStart = LocalDate.now().withDayOfMonth(1).atStartOfDay();
        LocalDateTime monthEnd = LocalDate.now().with(TemporalAdjusters.lastDayOfMonth()).atTime(LocalTime.MAX);
        Double monthlyRevenue = feePaymentRepository.sumCollectionsInPeriod(monthStart, monthEnd);
        monthlyRevenue = (monthlyRevenue != null) ? monthlyRevenue : 0.0;

        return new DashboardResponseDTO(
                totalStudents,
                activeStudents,
                totalFeesAssigned,
                totalFeesCollected,
                totalPendingFees,
                totalOverdueFees,
                totalFullyPaidStudents,
                totalPartiallyPaidStudents,
                totalDefaulters,
                todayCollections,
                monthlyRevenue
        );
    }
}
