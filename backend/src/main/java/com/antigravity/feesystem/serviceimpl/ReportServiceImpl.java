package com.antigravity.feesystem.serviceimpl;

import com.antigravity.feesystem.dto.*;
import com.antigravity.feesystem.entity.StudentFee;
import com.antigravity.feesystem.repository.FeePaymentRepository;
import com.antigravity.feesystem.repository.StudentFeeRepository;
import com.antigravity.feesystem.service.ReportService;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@Service
@Transactional(readOnly = true)
public class ReportServiceImpl implements ReportService {

    private final StudentFeeRepository studentFeeRepository;
    private final FeePaymentRepository feePaymentRepository;

    // Constructor Injection
    public ReportServiceImpl(StudentFeeRepository studentFeeRepository, FeePaymentRepository feePaymentRepository) {
        this.studentFeeRepository = studentFeeRepository;
        this.feePaymentRepository = feePaymentRepository;
    }

    @Override
    public Page<StudentFeeSummaryDTO> getStudentFeeSummaryReport(Pageable pageable) {
        return studentFeeRepository.findAllWithStudentAndStructure(pageable).map(sf -> {
            String studentName = (sf.getStudent() != null) ? (sf.getStudent().getFirstName() + " " + sf.getStudent().getLastName()) : "N/A";
            return new StudentFeeSummaryDTO(
                    sf.getStudent() != null ? sf.getStudent().getStudentId() : null,
                    studentName,
                    sf.getTotalFee(),
                    sf.getPaidAmount(),
                    sf.getRemainingAmount(),
                    sf.getFeeStatus().name()
            );
        });
    }

    @Override
    public List<CourseCollectionDTO> getCourseWiseCollectionReport() {
        List<Object[]> data = studentFeeRepository.getCourseWiseCollectionReport();
        List<CourseCollectionDTO> report = new ArrayList<>();
        for (Object[] row : data) {
            String courseName = (String) row[0];
            Double totalAssigned = row[1] != null ? ((Number) row[1]).doubleValue() : 0.0;
            Double totalCollected = row[2] != null ? ((Number) row[2]).doubleValue() : 0.0;
            Double totalPending = row[3] != null ? ((Number) row[3]).doubleValue() : 0.0;
            report.add(new CourseCollectionDTO(courseName, totalAssigned, totalCollected, totalPending));
        }
        return report;
    }

    @Override
    public List<DeptCollectionDTO> getDepartmentWiseCollectionReport() {
        List<Object[]> data = studentFeeRepository.getDepartmentWiseCollectionReport();
        List<DeptCollectionDTO> report = new ArrayList<>();
        for (Object[] row : data) {
            String department = (String) row[0];
            Double totalAssigned = row[1] != null ? ((Number) row[1]).doubleValue() : 0.0;
            Double totalCollected = row[2] != null ? ((Number) row[2]).doubleValue() : 0.0;
            Double totalPending = row[3] != null ? ((Number) row[3]).doubleValue() : 0.0;
            report.add(new DeptCollectionDTO(department, totalAssigned, totalCollected, totalPending));
        }
        return report;
    }

    @Override
    public List<MonthlyCollectionDTO> getMonthlyCollectionReport() {
        List<Object[]> data = feePaymentRepository.getMonthlyCollectionReport();
        List<MonthlyCollectionDTO> report = new ArrayList<>();
        for (Object[] row : data) {
            Integer year = row[0] != null ? ((Number) row[0]).intValue() : 0;
            Integer month = row[1] != null ? ((Number) row[1]).intValue() : 0;
            Double totalCollected = row[2] != null ? ((Number) row[2]).doubleValue() : 0.0;
            report.add(new MonthlyCollectionDTO(year, month, totalCollected));
        }
        return report;
    }

    @Override
    public Page<StudentFeeDTO> getPendingFeeReport(Pageable pageable) {
        return studentFeeRepository.findPendingFees(pageable).map(this::convertToDTO);
    }

    @Override
    public Page<StudentFeeDTO> getDefaulterReport(Pageable pageable) {
        return studentFeeRepository.findDefaulters(LocalDate.now(), pageable).map(this::convertToDTO);
    }

    private StudentFeeDTO convertToDTO(StudentFee sf) {
        String studentName = (sf.getStudent() != null) ? (sf.getStudent().getFirstName() + " " + sf.getStudent().getLastName()) : "N/A";
        String rollNumber = (sf.getStudent() != null) ? sf.getStudent().getRollNumber() : "N/A";
        String feeStructureDetails = (sf.getFeeStructure() != null) ? (sf.getFeeStructure().getCourseName() + " - " + sf.getFeeStructure().getSemester()) : "N/A";

        return new StudentFeeDTO(
                sf.getStudentFeeId(),
                sf.getStudent() != null ? sf.getStudent().getStudentId() : null,
                studentName,
                rollNumber,
                sf.getFeeStructure() != null ? sf.getFeeStructure().getFeeStructureId() : null,
                feeStructureDetails,
                sf.getAssignedDate(),
                sf.getDueDate(),
                sf.getTotalFee(),
                sf.getPaidAmount(),
                sf.getRemainingAmount(),
                sf.getFeeStatus()
        );
    }
}
