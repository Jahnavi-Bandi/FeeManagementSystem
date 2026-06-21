package com.antigravity.feesystem.entity;

import com.antigravity.feesystem.enums.FeeStatus;
import javax.persistence.*;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "student_fees")
public class StudentFee {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "student_fee_id")
    private Long studentFeeId;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "student_id", nullable = false)
    private Student student;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "fee_structure_id", nullable = false)
    private FeeStructure feeStructure;

    @Column(name = "assigned_date", nullable = false)
    private LocalDate assignedDate;

    @Column(name = "due_date", nullable = false)
    private LocalDate dueDate;

    @Column(name = "total_fee", nullable = false)
    private Double totalFee = 0.0;

    @Column(name = "paid_amount", nullable = false)
    private Double paidAmount = 0.0;

    @Column(name = "remaining_amount", nullable = false)
    private Double remainingAmount = 0.0;

    @Enumerated(EnumType.STRING)
    @Column(name = "fee_status", nullable = false)
    private FeeStatus feeStatus = FeeStatus.PENDING;

    @OneToMany(mappedBy = "studentFee", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<FeePayment> feePayments = new ArrayList<>();

    // Default Constructor
    public StudentFee() {
    }

    // Parameterized Constructor
    public StudentFee(Long studentFeeId, Student student, FeeStructure feeStructure, LocalDate assignedDate,
                      LocalDate dueDate, Double totalFee, Double paidAmount, Double remainingAmount,
                      FeeStatus feeStatus) {
        this.studentFeeId = studentFeeId;
        this.student = student;
        this.feeStructure = feeStructure;
        this.assignedDate = assignedDate;
        this.dueDate = dueDate;
        this.totalFee = totalFee != null ? totalFee : 0.0;
        this.paidAmount = paidAmount != null ? paidAmount : 0.0;
        this.remainingAmount = remainingAmount != null ? remainingAmount : 0.0;
        this.feeStatus = feeStatus != null ? feeStatus : FeeStatus.PENDING;
    }

    // Helper method to automatically calculate remaining amount and status
    public void calculateRemainingAndStatus() {
        if (this.totalFee == null) {
            this.totalFee = 0.0;
        }
        if (this.paidAmount == null) {
            this.paidAmount = 0.0;
        }
        
        this.remainingAmount = this.totalFee - this.paidAmount;
        if (this.remainingAmount < 0.0) {
            this.remainingAmount = 0.0;
        }

        if (this.paidAmount == 0) {
            if (this.dueDate != null && this.dueDate.isBefore(LocalDate.now())) {
                this.feeStatus = FeeStatus.OVERDUE;
            } else {
                this.feeStatus = FeeStatus.PENDING;
            }
        } else if (this.remainingAmount == 0) {
            this.feeStatus = FeeStatus.PAID;
        } else {
            if (this.dueDate != null && this.dueDate.isBefore(LocalDate.now())) {
                this.feeStatus = FeeStatus.OVERDUE;
            } else {
                this.feeStatus = FeeStatus.PARTIALLY_PAID;
            }
        }
    }

    // Getters and Setters
    public Long getStudentFeeId() {
        return studentFeeId;
    }

    public void setStudentFeeId(Long studentFeeId) {
        this.studentFeeId = studentFeeId;
    }

    public Student getStudent() {
        return student;
    }

    public void setStudent(Student student) {
        this.student = student;
    }

    public FeeStructure getFeeStructure() {
        return feeStructure;
    }

    public void setFeeStructure(FeeStructure feeStructure) {
        this.feeStructure = feeStructure;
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
        calculateRemainingAndStatus();
    }

    public Double getPaidAmount() {
        return paidAmount;
    }

    public void setPaidAmount(Double paidAmount) {
        this.paidAmount = paidAmount;
        calculateRemainingAndStatus();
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

    public List<FeePayment> getFeePayments() {
        return feePayments;
    }

    public void setFeePayments(List<FeePayment> feePayments) {
        this.feePayments = feePayments;
    }

    @Override
    public String toString() {
        return "StudentFee{" +
                "studentFeeId=" + studentFeeId +
                ", assignedDate=" + assignedDate +
                ", dueDate=" + dueDate +
                ", totalFee=" + totalFee +
                ", paidAmount=" + paidAmount +
                ", remainingAmount=" + remainingAmount +
                ", feeStatus=" + feeStatus +
                '}';
    }
}
