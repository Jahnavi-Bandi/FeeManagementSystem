package com.antigravity.feesystem.dto;

import com.antigravity.feesystem.enums.PaymentMode;
import javax.validation.constraints.NotNull;
import javax.validation.constraints.Positive;

public class PaymentRequestDTO {

    @NotNull(message = "Student fee assignment ID is required")
    private Long studentFeeId;

    @NotNull(message = "Payment amount is required")
    @Positive(message = "Payment amount must be greater than zero")
    private Double amountPaid;

    @NotNull(message = "Payment mode is required")
    private PaymentMode paymentMode;

    private String transactionReference;
    private String remarks;

    // Default Constructor
    public PaymentRequestDTO() {
    }

    // Parameterized Constructor
    public PaymentRequestDTO(Long studentFeeId, Double amountPaid, PaymentMode paymentMode,
                             String transactionReference, String remarks) {
        this.studentFeeId = studentFeeId;
        this.amountPaid = amountPaid;
        this.paymentMode = paymentMode;
        this.transactionReference = transactionReference;
        this.remarks = remarks;
    }

    // Getters and Setters
    public Long getStudentFeeId() {
        return studentFeeId;
    }

    public void setStudentFeeId(Long studentFeeId) {
        this.studentFeeId = studentFeeId;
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
