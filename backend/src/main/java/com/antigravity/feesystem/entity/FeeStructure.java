package com.antigravity.feesystem.entity;

import javax.persistence.*;

@Entity
@Table(name = "fee_structures")
public class FeeStructure {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "fee_structure_id")
    private Long feeStructureId;

    @Column(name = "course_name", nullable = false)
    private String courseName;

    @Column(name = "department", nullable = false)
    private String department;

    @Column(name = "academic_year", nullable = false)
    private String academicYear;

    @Column(name = "semester", nullable = false)
    private String semester;

    @Column(name = "tuition_fee", nullable = false)
    private Double tuitionFee = 0.0;

    @Column(name = "laboratory_fee", nullable = false)
    private Double laboratoryFee = 0.0;

    @Column(name = "library_fee", nullable = false)
    private Double libraryFee = 0.0;

    @Column(name = "examination_fee", nullable = false)
    private Double examinationFee = 0.0;

    @Column(name = "transport_fee", nullable = false)
    private Double transportFee = 0.0;

    @Column(name = "hostel_fee", nullable = false)
    private Double hostelFee = 0.0;

    @Column(name = "miscellaneous_fee", nullable = false)
    private Double miscellaneousFee = 0.0;

    @Column(name = "total_fee", nullable = false)
    private Double totalFee = 0.0;

    // Default Constructor
    public FeeStructure() {
    }

    // Parameterized Constructor
    public FeeStructure(Long feeStructureId, String courseName, String department, String academicYear, String semester,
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
    }

    // Helper to calculate total fee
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
    }

    public Double getLaboratoryFee() {
        return laboratoryFee;
    }

    public void setLaboratoryFee(Double laboratoryFee) {
        this.laboratoryFee = laboratoryFee;
    }

    public Double getLibraryFee() {
        return libraryFee;
    }

    public void setLibraryFee(Double libraryFee) {
        this.libraryFee = libraryFee;
    }

    public Double getExaminationFee() {
        return examinationFee;
    }

    public void setExaminationFee(Double examinationFee) {
        this.examinationFee = examinationFee;
    }

    public Double getTransportFee() {
        return transportFee;
    }

    public void setTransportFee(Double transportFee) {
        this.transportFee = transportFee;
    }

    public Double getHostelFee() {
        return hostelFee;
    }

    public void setHostelFee(Double hostelFee) {
        this.hostelFee = hostelFee;
    }

    public Double getMiscellaneousFee() {
        return miscellaneousFee;
    }

    public void setMiscellaneousFee(Double miscellaneousFee) {
        this.miscellaneousFee = miscellaneousFee;
    }

    public Double getTotalFee() {
        return totalFee;
    }

    public void setTotalFee(Double totalFee) {
        this.totalFee = totalFee;
    }

    @Override
    public String toString() {
        return "FeeStructure{" +
                "feeStructureId=" + feeStructureId +
                ", courseName='" + courseName + '\'' +
                ", department='" + department + '\'' +
                ", academicYear='" + academicYear + '\'' +
                ", semester='" + semester + '\'' +
                ", tuitionFee=" + tuitionFee +
                ", laboratoryFee=" + laboratoryFee +
                ", libraryFee=" + libraryFee +
                ", examinationFee=" + examinationFee +
                ", transportFee=" + transportFee +
                ", hostelFee=" + hostelFee +
                ", miscellaneousFee=" + miscellaneousFee +
                ", totalFee=" + totalFee +
                '}';
    }
}
