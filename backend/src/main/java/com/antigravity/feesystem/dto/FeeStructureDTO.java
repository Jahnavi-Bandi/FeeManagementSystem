package com.antigravity.feesystem.dto;

import javax.validation.constraints.*;

public class FeeStructureDTO {

    private Long feeStructureId;

    @NotBlank(message = "Course name is required")
    private String courseName;

    @NotBlank(message = "Department is required")
    private String department;

    @NotBlank(message = "Academic year is required")
    private String academicYear;

    @NotBlank(message = "Semester is required")
    private String semester;

    @PositiveOrZero(message = "Tuition fee cannot be negative")
    private Double tuitionFee = 0.0;

    @PositiveOrZero(message = "Laboratory fee cannot be negative")
    private Double laboratoryFee = 0.0;

    @PositiveOrZero(message = "Library fee cannot be negative")
    private Double libraryFee = 0.0;

    @PositiveOrZero(message = "Examination fee cannot be negative")
    private Double examinationFee = 0.0;

    @PositiveOrZero(message = "Transport fee cannot be negative")
    private Double transportFee = 0.0;

    @PositiveOrZero(message = "Hostel fee cannot be negative")
    private Double hostelFee = 0.0;

    @PositiveOrZero(message = "Miscellaneous fee cannot be negative")
    private Double miscellaneousFee = 0.0;

    private Double totalFee = 0.0;

    // Default Constructor
    public FeeStructureDTO() {
    }

    // Parameterized Constructor
    public FeeStructureDTO(Long feeStructureId, String courseName, String department, String academicYear, String semester,
                           Double tuitionFee, Double laboratoryFee, Double libraryFee, Double examinationFee,
                           Double transportFee, Double hostelFee, Double miscellaneousFee, Double totalFee) {
        this.feeStructureId = feeStructureId;
        this.courseName = courseName;
        this.department = department;
        this.academicYear = academicYear;
        this.semester = semester;
        this.tuitionFee = tuitionFee != null ? tuitionFee : 0.0;
        this.laboratoryFee = laboratoryFee != null ? laboratoryFee : 0.0;
        this.libraryFee = libraryFee != null ? libraryFee : 0.0;
        this.examinationFee = examinationFee != null ? examinationFee : 0.0;
        this.transportFee = transportFee != null ? transportFee : 0.0;
        this.hostelFee = hostelFee != null ? hostelFee : 0.0;
        this.miscellaneousFee = miscellaneousFee != null ? miscellaneousFee : 0.0;
        this.totalFee = totalFee != null ? totalFee : 0.0;
        calculateTotalFee();
    }

    // Helper to calculate total
    public void calculateTotalFee() {
        this.totalFee = (this.tuitionFee != null ? this.tuitionFee : 0.0) +
                (this.laboratoryFee != null ? this.laboratoryFee : 0.0) +
                (this.libraryFee != null ? this.libraryFee : 0.0) +
                (this.examinationFee != null ? this.examinationFee : 0.0) +
                (this.transportFee != null ? this.transportFee : 0.0) +
                (this.hostelFee != null ? this.hostelFee : 0.0) +
                (this.miscellaneousFee != null ? this.miscellaneousFee : 0.0);
    }

    // Getters and Setters
    public Long getFeeStructureId() {
        return feeStructureId;
    }

    public void setFeeStructureId(Long feeStructureId) {
        this.feeStructureId = feeStructureId;
    }

    public String getCourseName() {
        return courseName;
    }

    public void setCourseName(String courseName) {
        this.courseName = courseName;
    }

    public String getDepartment() {
        return department;
    }

    public void setDepartment(String department) {
        this.department = department;
    }

    public String getAcademicYear() {
        return academicYear;
    }

    public void setAcademicYear(String academicYear) {
        this.academicYear = academicYear;
    }

    public String getSemester() {
        return semester;
    }

    public void setSemester(String semester) {
        this.semester = semester;
    }

    public Double getTuitionFee() {
        return tuitionFee;
    }

    public void setTuitionFee(Double tuitionFee) {
        this.tuitionFee = tuitionFee;
        calculateTotalFee();
    }

    public Double getLaboratoryFee() {
        return laboratoryFee;
    }

    public void setLaboratoryFee(Double laboratoryFee) {
        this.laboratoryFee = laboratoryFee;
        calculateTotalFee();
    }

    public Double getLibraryFee() {
        return libraryFee;
    }

    public void setLibraryFee(Double libraryFee) {
        this.libraryFee = libraryFee;
        calculateTotalFee();
    }

    public Double getExaminationFee() {
        return examinationFee;
    }

    public void setExaminationFee(Double examinationFee) {
        this.examinationFee = examinationFee;
        calculateTotalFee();
    }

    public Double getTransportFee() {
        return transportFee;
    }

    public void setTransportFee(Double transportFee) {
        this.transportFee = transportFee;
        calculateTotalFee();
    }

    public Double getHostelFee() {
        return hostelFee;
    }

    public void setHostelFee(Double hostelFee) {
        this.hostelFee = hostelFee;
        calculateTotalFee();
    }

    public Double getMiscellaneousFee() {
        return miscellaneousFee;
    }

    public void setMiscellaneousFee(Double miscellaneousFee) {
        this.miscellaneousFee = miscellaneousFee;
        calculateTotalFee();
    }

    public Double getTotalFee() {
        return totalFee;
    }

    public void setTotalFee(Double totalFee) {
        this.totalFee = totalFee;
    }
}
