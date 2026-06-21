package com.antigravity.feesystem.dto;

public class StudentFeeSummaryDTO {

    private Long studentId;
    private String studentName;
    private Double totalFee;
    private Double paidAmount;
    private Double remainingAmount;
    private String status;

    // Default Constructor
    public StudentFeeSummaryDTO() {
    }

    // Parameterized Constructor
    public StudentFeeSummaryDTO(Long studentId, String studentName, Double totalFee,
                                 Double paidAmount, Double remainingAmount, String status) {
        this.studentId = studentId;
        this.studentName = studentName;
        this.totalFee = totalFee;
        this.paidAmount = paidAmount;
        this.remainingAmount = remainingAmount;
        this.status = status;
    }

    // Getters and Setters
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

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }
}
