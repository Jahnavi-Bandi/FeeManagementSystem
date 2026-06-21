package com.antigravity.feesystem.dto;

import com.antigravity.feesystem.enums.PaymentMode;
import java.time.LocalDateTime;

public class FeePaymentDTO {

    private Long paymentId;
    private Long studentFeeId;
    private Long studentId;
    private String studentName;
    private String rollNumber;
    private LocalDateTime paymentDate;
    private Double amountPaid;
    private PaymentMode paymentMode;
    private String transactionReference;
    private String remarks;

    // Default Constructor
    public FeePaymentDTO() {
    }

    // Parameterized Constructor
    public FeePaymentDTO(Long paymentId, Long studentFeeId, Long studentId, String studentName, String rollNumber,
                         LocalDateTime paymentDate, Double amountPaid, PaymentMode paymentMode,
                         String transactionReference, String remarks) {
        this.paymentId = paymentId;
        this.studentFeeId = studentFeeId;
        this.studentId = studentId;
        this.studentName = studentName;
        this.rollNumber = rollNumber;
        this.paymentDate = paymentDate;
        this.amountPaid = amountPaid;
        this.paymentMode = paymentMode;
        this.transactionReference = transactionReference;
        this.remarks = remarks;
    }

    // Getters and Setters
    public Long getPaymentId() {
        return paymentId;
    }

    public void setPaymentId(Long paymentId) {
        this.paymentId = paymentId;
    }

    public Long getStudentFeeId() {
        return studentFeeId;
    }

    public void setStudentFeeId(Long studentFeeId) {
        this.studentFeeId = studentFeeId;
    }

    public Long getStudentId() {
        return studentId;
    }

    public void setStudentId(Long studentId) {
        this.studentId = studentId;
    }

    public String getStudentName() {
        return studentName;
    }

    public void setStudentName(String studentName) {
        this.studentName = studentName;
    }

    public String getRollNumber() {
        return rollNumber;
    }

    public void setRollNumber(String rollNumber) {
        this.rollNumber = rollNumber;
    }

    public LocalDateTime getPaymentDate() {
        return paymentDate;
    }

    public void setPaymentDate(LocalDateTime paymentDate) {
        this.paymentDate = paymentDate;
    }

    public Double getAmountPaid() {
        return amountPaid;
    }

    public void setAmountPaid(Double amountPaid) {
        this.amountPaid = amountPaid;
    }

    public PaymentMode getPaymentMode() {
        return paymentMode;
    }

    public void setPaymentMode(PaymentMode paymentMode) {
        this.paymentMode = paymentMode;
    }

    public String getTransactionReference() {
        return transactionReference;
    }

    public void setTransactionReference(String transactionReference) {
        this.transactionReference = transactionReference;
    }

    public String getRemarks() {
        return remarks;
    }

    public void setRemarks(String remarks) {
        this.remarks = remarks;
    }
}
