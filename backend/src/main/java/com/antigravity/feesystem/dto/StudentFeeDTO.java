package com.antigravity.feesystem.dto;

import com.antigravity.feesystem.enums.FeeStatus;
import javax.validation.constraints.NotNull;
import java.time.LocalDate;

public class StudentFeeDTO {

    private Long studentFeeId;

    @NotNull(message = "Student ID is required")
    private Long studentId;

    private String studentName;
    private String rollNumber;

    @NotNull(message = "Fee Structure ID is required")
    private Long feeStructureId;

    private String feeStructureDetails;

    @NotNull(message = "Assigned date is required")
    private LocalDate assignedDate;

    @NotNull(message = "Due date is required")
    private LocalDate dueDate;

    private Double totalFee;
    private Double paidAmount;
    private Double remainingAmount;
    private FeeStatus feeStatus;

    // Default Constructor
    public StudentFeeDTO() {
    }

    // Parameterized Constructor
    public StudentFeeDTO(Long studentFeeId, Long studentId, String studentName, String rollNumber,
                         Long feeStructureId, String feeStructureDetails, LocalDate assignedDate, LocalDate dueDate,
                         Double totalFee, Double paidAmount, Double remainingAmount, FeeStatus feeStatus) {
        this.studentFeeId = studentFeeId;
        this.studentId = studentId;
        this.studentName = studentName;
        this.rollNumber = rollNumber;
        this.feeStructureId = feeStructureId;
        this.feeStructureDetails = feeStructureDetails;
        this.assignedDate = assignedDate;
        this.dueDate = dueDate;
        this.totalFee = totalFee;
        this.paidAmount = paidAmount;
        this.remainingAmount = remainingAmount;
        this.feeStatus = feeStatus;
    }

    // Getters and Setters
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

    public Long getFeeStructureId() {
        return feeStructureId;
    }

    public void setFeeStructureId(Long feeStructureId) {
        this.feeStructureId = feeStructureId;
    }

    public String getFeeStructureDetails() {
        return feeStructureDetails;
    }

    public void setFeeStructureDetails(String feeStructureDetails) {
        this.feeStructureDetails = feeStructureDetails;
    }

    public LocalDate getAssignedDate() {
        return assignedDate;
    }

    public void setAssignedDate(LocalDate assignedDate) {
        this.assignedDate = assignedDate;
    }

    public LocalDate getDueDate() {
        return dueDate;
    }

    public void setDueDate(LocalDate dueDate) {
        this.dueDate = dueDate;
    }

    public Double getTotalFee() {
        return totalFee;
    }

    public void setTotalFee(Double totalFee) {
        this.totalFee = totalFee;
    }

    public Double getPaidAmount() {
        return paidAmount;
    }

    public void setPaidAmount(Double paidAmount) {
        this.paidAmount = paidAmount;
    }

    public Double getRemainingAmount() {
        return remainingAmount;
    }

    public void setRemainingAmount(Double remainingAmount) {
        this.remainingAmount = remainingAmount;
    }

    public FeeStatus getFeeStatus() {
        return feeStatus;
    }

    public void setFeeStatus(FeeStatus feeStatus) {
        this.feeStatus = feeStatus;
    }
}
