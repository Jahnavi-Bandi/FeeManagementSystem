package com.antigravity.feesystem.service;

import com.antigravity.feesystem.dto.StudentFeeDTO;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface StudentFeeService {

    StudentFeeDTO assignFeeToStudent(StudentFeeDTO studentFeeDTO);

    StudentFeeDTO getStudentFeeById(Long id);

    Page<StudentFeeDTO> getFeesByStudentId(Long studentId, Pageable pageable);

    Page<StudentFeeDTO> getFeesByRollNumber(String rollNumber, Pageable pageable);

    Page<StudentFeeDTO> getAllStudentFees(Pageable pageable);
}
