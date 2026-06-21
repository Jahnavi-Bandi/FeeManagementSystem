package com.antigravity.feesystem.controller;

import com.antigravity.feesystem.dto.*;
import com.antigravity.feesystem.service.ReportService;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/reports")
public class ReportController {

    private final ReportService reportService;

    // Constructor Injection
    public ReportController(ReportService reportService) {
        this.reportService = reportService;
    }

    @GetMapping("/student-summary")
    public ResponseEntity<Page<StudentFeeSummaryDTO>> getStudentFeeSummaryReport(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        Pageable pageable = PageRequest.of(page, size);
        return ResponseEntity.ok(reportService.getStudentFeeSummaryReport(pageable));
    }

    @GetMapping("/course-collection")
    public ResponseEntity<List<CourseCollectionDTO>> getCourseWiseCollectionReport() {
        return ResponseEntity.ok(reportService.getCourseWiseCollectionReport());
    }

    @GetMapping("/department-collection")
    public ResponseEntity<List<DeptCollectionDTO>> getDepartmentWiseCollectionReport() {
        return ResponseEntity.ok(reportService.getDepartmentWiseCollectionReport());
    }

    @GetMapping("/monthly-collection")
    public ResponseEntity<List<MonthlyCollectionDTO>> getMonthlyCollectionReport() {
        return ResponseEntity.ok(reportService.getMonthlyCollectionReport());
    }

    @GetMapping("/pending-fees")
    public ResponseEntity<Page<StudentFeeDTO>> getPendingFeeReport(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "remainingAmount") String sortBy,
            @RequestParam(defaultValue = "desc") String sortDir) {

        Sort sort = sortDir.equalsIgnoreCase(Sort.Direction.ASC.name()) ?
                Sort.by(sortBy).ascending() : Sort.by(sortBy).descending();
        Pageable pageable = PageRequest.of(page, size, sort);

        return ResponseEntity.ok(reportService.getPendingFeeReport(pageable));
    }

    @GetMapping("/defaulters")
    public ResponseEntity<Page<StudentFeeDTO>> getDefaultersReport(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "dueDate") String sortBy,
            @RequestParam(defaultValue = "asc") String sortDir) {

        Sort sort = sortDir.equalsIgnoreCase(Sort.Direction.ASC.name()) ?
                Sort.by(sortBy).ascending() : Sort.by(sortBy).descending();
        Pageable pageable = PageRequest.of(page, size, sort);

        return ResponseEntity.ok(reportService.getDefaulterReport(pageable));
    }
}
