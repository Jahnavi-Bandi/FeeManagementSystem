package com.antigravity.feesystem.dto;

public class DeptCollectionDTO {

    private String department;
    private Double totalAssigned;
    private Double totalCollected;
    private Double totalPending;

    // Default Constructor
    public DeptCollectionDTO() {
    }

    // Parameterized Constructor
    public DeptCollectionDTO(String department, Double totalAssigned, Double totalCollected, Double totalPending) {
        this.department = department;
        this.totalAssigned = totalAssigned;
        this.totalCollected = totalCollected;
        this.totalPending = totalPending;
    }

    // Getters and Setters
    public String getDepartment() {
        return department;
    }

    public void setDepartment(String department) {
        this.department = department;
    }

    public Double getTotalAssigned() {
        return totalAssigned;
    }

    public void setTotalAssigned(Double totalAssigned) {
        this.totalAssigned = totalAssigned;
    }

    public Double getTotalCollected() {
        return totalCollected;
    }

    public void setTotalCollected(Double totalCollected) {
        this.totalCollected = totalCollected;
    }

    public Double getTotalPending() {
        return totalPending;
    }

    public void setTotalPending(Double totalPending) {
        this.totalPending = totalPending;
    }
}
