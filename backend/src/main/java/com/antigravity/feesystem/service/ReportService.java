package com.antigravity.feesystem.service;

import com.antigravity.feesystem.dto.*;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;

public interface ReportService {

    Page<StudentFeeSummaryDTO> getStudentFeeSummaryReport(Pageable pageable);

    List<CourseCollectionDTO> getCourseWiseCollectionReport();

    List<DeptCollectionDTO> getDepartmentWiseCollectionReport();

    List<MonthlyCollectionDTO> getMonthlyCollectionReport();

    Page<StudentFeeDTO> getPendingFeeReport(Pageable pageable);

    Page<StudentFeeDTO> getDefaulterReport(Pageable pageable);
}
