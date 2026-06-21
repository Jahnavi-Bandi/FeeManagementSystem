package com.antigravity.feesystem.dto;

public class MonthlyCollectionDTO {

    private Integer year;
    private Integer month;
    private Double totalCollected;

    // Default Constructor
    public MonthlyCollectionDTO() {
    }

    // Parameterized Constructor
    public MonthlyCollectionDTO(Integer year, Integer month, Double totalCollected) {
        this.year = year;
        this.month = month;
        this.totalCollected = totalCollected;
    }

    // Getters and Setters
    public Integer getYear() {
        return year;
    }

    public void setYear(Integer year) {
        this.year = year;
    }

    public Integer getMonth() {
        return month;
    }

    public void setMonth(Integer month) {
        this.month = month;
    }

    public Double getTotalCollected() {
        return totalCollected;
    }

    public void setTotalCollected(Double totalCollected) {
        this.totalCollected = totalCollected;
    }
}
