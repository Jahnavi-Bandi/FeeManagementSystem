package com.antigravity.feesystem.service;

import com.antigravity.feesystem.dto.StudentDTO;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface StudentService {

    StudentDTO addStudent(StudentDTO studentDTO);

    StudentDTO updateStudent(Long id, StudentDTO studentDTO);

    void deleteStudent(Long id);

    StudentDTO getStudentById(Long id);

    Page<StudentDTO> getAllStudents(Pageable pageable);

    Page<StudentDTO> searchStudentByName(String name, Pageable pageable);

    Page<StudentDTO> searchStudentByRollNumber(String rollNumber, Pageable pageable);

    Page<StudentDTO> searchStudentByCourse(String course, Pageable pageable);

    Page<StudentDTO> searchStudentByDepartment(String department, Pageable pageable);
}
