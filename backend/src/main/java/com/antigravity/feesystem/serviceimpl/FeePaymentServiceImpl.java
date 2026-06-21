package com.antigravity.feesystem.serviceimpl;

import com.antigravity.feesystem.dto.FeePaymentDTO;
import com.antigravity.feesystem.dto.PaymentRequestDTO;
import com.antigravity.feesystem.entity.FeePayment;
import com.antigravity.feesystem.entity.StudentFee;
import com.antigravity.feesystem.exception.BadRequestException;
import com.antigravity.feesystem.exception.ResourceNotFoundException;
import com.antigravity.feesystem.repository.FeePaymentRepository;
import com.antigravity.feesystem.repository.StudentFeeRepository;
import com.antigravity.feesystem.service.AuditLogService;
import com.antigravity.feesystem.service.FeePaymentService;
import com.antigravity.feesystem.service.NotificationService;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;

@Service
@Transactional
public class FeePaymentServiceImpl implements FeePaymentService {

    private final FeePaymentRepository feePaymentRepository;
    private final StudentFeeRepository studentFeeRepository;
    private final AuditLogService auditLogService;
    private final NotificationService notificationService;

    // Constructor Injection
    public FeePaymentServiceImpl(FeePaymentRepository feePaymentRepository, StudentFeeRepository studentFeeRepository,
                                 AuditLogService auditLogService, NotificationService notificationService) {
        this.feePaymentRepository = feePaymentRepository;
        this.studentFeeRepository = studentFeeRepository;
        this.auditLogService = auditLogService;
        this.notificationService = notificationService;
    }

    @Override
    public FeePaymentDTO collectPayment(PaymentRequestDTO request) {
        StudentFee studentFee = studentFeeRepository.findById(request.getStudentFeeId())
                .orElseThrow(() -> new ResourceNotFoundException("Student fee assignment not found with ID: " + request.getStudentFeeId()));

        if (studentFee.getRemainingAmount() <= 0.0) {
            throw new BadRequestException("This fee assignment is already fully paid.");
        }

        if (request.getAmountPaid() > studentFee.getRemainingAmount()) {
            throw new BadRequestException("Payment amount of " + request.getAmountPaid() +
                    " exceeds outstanding remaining balance of " + studentFee.getRemainingAmount());
        }

        // Apply payment
        double newPaidAmount = studentFee.getPaidAmount() + request.getAmountPaid();
        studentFee.setPaidAmount(newPaidAmount); // This triggers automatic recalculation of status and remaining balance

        StudentFee updatedFee = studentFeeRepository.save(studentFee);

        // Record payment transaction
        FeePayment payment = new FeePayment();
        payment.setStudentFee(updatedFee);
        payment.setAmountPaid(request.getAmountPaid());
        payment.setPaymentDate(LocalDateTime.now());
        payment.setPaymentMode(request.getPaymentMode());
        payment.setTransactionReference(request.getTransactionReference());
        payment.setRemarks(request.getRemarks());

        FeePayment savedPayment = feePaymentRepository.save(payment);

        // Audit Logging
        String studentName = updatedFee.getStudent().getFirstName() + " " + updatedFee.getStudent().getLastName();
        auditLogService.log("Payment Completed", "Recorded payment of " + request.getAmountPaid() +
                " for student " + studentName + " (" + updatedFee.getStudent().getRollNumber() + "). Transaction Ref: " + request.getTransactionReference());

        // Send Notification
        String message = "Payment of " + request.getAmountPaid() + " was successful. Outstanding balance for " +
                updatedFee.getFeeStructure().getCourseName() + " (" + updatedFee.getFeeStructure().getSemester() + ") is now " + updatedFee.getRemainingAmount();
        notificationService.sendNotification(updatedFee.getStudent().getStudentId(), "Payment Success Message", message);

        return convertToDTO(savedPayment);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<FeePaymentDTO> getAllPayments(Pageable pageable) {
        return feePaymentRepository.findAll(pageable).map(this::convertToDTO);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<FeePaymentDTO> getPaymentsByStudentId(Long studentId, Pageable pageable) {
        return feePaymentRepository.findByStudentFeeStudentStudentId(studentId, pageable).map(this::convertToDTO);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<FeePaymentDTO> getPaymentsByRollNumber(String rollNumber, Pageable pageable) {
        return feePaymentRepository.findByStudentFeeStudentRollNumber(rollNumber, pageable).map(this::convertToDTO);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<FeePaymentDTO> getPaymentsByDateRange(LocalDateTime start, LocalDateTime end, Pageable pageable) {
        return feePaymentRepository.findByPaymentDateBetween(start, end, pageable).map(this::convertToDTO);
    }

    private FeePaymentDTO convertToDTO(FeePayment fp) {
        Long studentFeeId = fp.getStudentFee() != null ? fp.getStudentFee().getStudentFeeId() : null;
        Long studentId = null;
        String studentName = "N/A";
        String rollNumber = "N/A";

        if (fp.getStudentFee() != null && fp.getStudentFee().getStudent() != null) {
            studentId = fp.getStudentFee().getStudent().getStudentId();
            studentName = fp.getStudentFee().getStudent().getFirstName() + " " + fp.getStudentFee().getStudent().getLastName();
            rollNumber = fp.getStudentFee().getStudent().getRollNumber();
        }

        return new FeePaymentDTO(
                fp.getPaymentId(),
                studentFeeId,
                studentId,
                studentName,
                rollNumber,
                fp.getPaymentDate(),
                fp.getAmountPaid(),
                fp.getPaymentMode(),
                fp.getTransactionReference(),
                fp.getRemarks()
        );
    }
}
