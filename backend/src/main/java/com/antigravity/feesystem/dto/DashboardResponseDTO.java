package com.antigravity.feesystem.dto;

public class DashboardResponseDTO {

    private Long totalStudents;
    private Long activeStudents;
    private Double totalFeesAssigned;
    private Double totalFeesCollected;
    private Double totalPendingFees;
    private Double totalOverdueFees;
    private Long totalFullyPaidStudents;
    private Long totalPartiallyPaidStudents;
    private Long totalDefaulters;
    private Double todayCollections;
    private Double monthlyRevenue;

    // Default Constructor
    public DashboardResponseDTO() {
    }

    // Parameterized Constructor
    public DashboardResponseDTO(Long totalStudents, Long activeStudents, Double totalFeesAssigned,
                                Double totalFeesCollected, Double totalPendingFees, Double totalOverdueFees,
                                Long totalFullyPaidStudents, Long totalPartiallyPaidStudents, Long totalDefaulters,
                                Double todayCollections, Double monthlyRevenue) {
        this.totalStudents = totalStudents;
        this.activeStudents = activeStudents;
        this.totalFeesAssigned = totalFeesAssigned;
        this.totalFeesCollected = totalFeesCollected;
        this.totalPendingFees = totalPendingFees;
        this.totalOverdueFees = totalOverdueFees;
        this.totalFullyPaidStudents = totalFullyPaidStudents;
        this.totalPartiallyPaidStudents = totalPartiallyPaidStudents;
        this.totalDefaulters = totalDefaulters;
        this.todayCollections = todayCollections;
        this.monthlyRevenue = monthlyRevenue;
    }

    // Getters and Setters
    public Long getTotalStudents() {
        return totalStudents;
    }

    public void setTotalStudents(Long totalStudents) {
        this.totalStudents = totalStudents;
    }

    public Long getActiveStudents() {
        return activeStudents;
    }

    public void setActiveStudents(Long activeStudents) {
        this.activeStudents = activeStudents;
    }

    public Double getTotalFeesAssigned() {
        return totalFeesAssigned;
    }

    public void setTotalFeesAssigned(Double totalFeesAssigned) {
        this.totalFeesAssigned = totalFeesAssigned;
    }

    public Double getTotalFeesCollected() {
        return totalFeesCollected;
    }

    public void setTotalFeesCollected(Double totalFeesCollected) {
        this.totalFeesCollected = totalFeesCollected;
    }

    public Double getTotalPendingFees() {
        return totalPendingFees;
    }

    public void setTotalPendingFees(Double totalPendingFees) {
        this.totalPendingFees = totalPendingFees;
    }

    public Double getTotalOverdueFees() {
        return totalOverdueFees;
    }

    public void setTotalOverdueFees(Double totalOverdueFees) {
        this.totalOverdueFees = totalOverdueFees;
    }

    public Long getTotalFullyPaidStudents() {
        return totalFullyPaidStudents;
    }

    public void setTotalFullyPaidStudents(Long totalFullyPaidStudents) {
        this.totalFullyPaidStudents = totalFullyPaidStudents;
    }

    public Long getTotalPartiallyPaidStudents() {
        return totalPartiallyPaidStudents;
    }

    public void setTotalPartiallyPaidStudents(Long totalPartiallyPaidStudents) {
        this.totalPartiallyPaidStudents = totalPartiallyPaidStudents;
    }

    public Long getTotalDefaulters() {
        return totalDefaulters;
    }

    public void setTotalDefaulters(Long totalDefaulters) {
        this.totalDefaulters = totalDefaulters;
    }

    public Double getTodayCollections() {
        return todayCollections;
    }

    public void setTodayCollections(Double todayCollections) {
        this.todayCollections = todayCollections;
    }

    public Double getMonthlyRevenue() {
        return monthlyRevenue;
    }

    public void setMonthlyRevenue(Double monthlyRevenue) {
        this.monthlyRevenue = monthlyRevenue;
    }
}
