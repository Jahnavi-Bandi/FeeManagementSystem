package com.antigravity.feesystem.service;

import com.antigravity.feesystem.dto.FeePaymentDTO;
import com.antigravity.feesystem.dto.PaymentRequestDTO;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.time.LocalDateTime;

public interface FeePaymentService {

    FeePaymentDTO collectPayment(PaymentRequestDTO paymentRequestDTO);

    Page<FeePaymentDTO> getAllPayments(Pageable pageable);

    Page<FeePaymentDTO> getPaymentsByStudentId(Long studentId, Pageable pageable);

    Page<FeePaymentDTO> getPaymentsByRollNumber(String rollNumber, Pageable pageable);

    Page<FeePaymentDTO> getPaymentsByDateRange(LocalDateTime start, LocalDateTime end, Pageable pageable);
}
