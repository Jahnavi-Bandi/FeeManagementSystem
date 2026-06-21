package com.antigravity.feesystem.dto;

public class CourseCollectionDTO {

    private String courseName;
    private Double totalAssigned;
    private Double totalCollected;
    private Double totalPending;

    // Default Constructor
    public CourseCollectionDTO() {
    }

    // Parameterized Constructor
    public CourseCollectionDTO(String courseName, Double totalAssigned, Double totalCollected, Double totalPending) {
        this.courseName = courseName;
        this.totalAssigned = totalAssigned;
        this.totalCollected = totalCollected;
        this.totalPending = totalPending;
    }

    // Getters and Setters
    public String getCourseName() {
        return courseName;
    }

    public void setCourseName(String courseName) {
        this.courseName = courseName;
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
