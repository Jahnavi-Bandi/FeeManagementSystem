package com.antigravity.feesystem.controller;

import com.antigravity.feesystem.dto.StudentFeeDTO;
import com.antigravity.feesystem.service.StudentFeeService;
import javax.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/student-fees")
@Validated
public class StudentFeeController {

    private final StudentFeeService studentFeeService;

    // Constructor Injection
    public StudentFeeController(StudentFeeService studentFeeService) {
        this.studentFeeService = studentFeeService;
    }

    @PostMapping
    public ResponseEntity<StudentFeeDTO> assignFeeToStudent(@Valid @RequestBody StudentFeeDTO studentFeeDTO) {
        StudentFeeDTO created = studentFeeService.assignFeeToStudent(studentFeeDTO);
        return new ResponseEntity<>(created, HttpStatus.CREATED);
    }

    @GetMapping("/{id}")
    public ResponseEntity<StudentFeeDTO> getStudentFeeById(@PathVariable Long id) {
        StudentFeeDTO studentFee = studentFeeService.getStudentFeeById(id);
        return ResponseEntity.ok(studentFee);
    }

    @GetMapping
    public ResponseEntity<Page<StudentFeeDTO>> getAllStudentFees(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "studentFeeId") String sortBy,
            @RequestParam(defaultValue = "asc") String sortDir) {

        Sort sort = sortDir.equalsIgnoreCase(Sort.Direction.ASC.name()) ?
                Sort.by(sortBy).ascending() : Sort.by(sortBy).descending();
        Pageable pageable = PageRequest.of(page, size, sort);

        return ResponseEntity.ok(studentFeeService.getAllStudentFees(pageable));
    }

    @GetMapping("/student/{studentId}")
    public ResponseEntity<Page<StudentFeeDTO>> getFeesByStudentId(
            @PathVariable Long studentId,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "studentFeeId") String sortBy,
            @RequestParam(defaultValue = "asc") String sortDir) {

        Sort sort = sortDir.equalsIgnoreCase(Sort.Direction.ASC.name()) ?
                Sort.by(sortBy).ascending() : Sort.by(sortBy).descending();
        Pageable pageable = PageRequest.of(page, size, sort);

        return ResponseEntity.ok(studentFeeService.getFeesByStudentId(studentId, pageable));
    }

    @GetMapping("/roll/{rollNumber}")
    public ResponseEntity<Page<StudentFeeDTO>> getFeesByRollNumber(
            @PathVariable String rollNumber,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "studentFeeId") String sortBy,
            @RequestParam(defaultValue = "asc") String sortDir) {

        Sort sort = sortDir.equalsIgnoreCase(Sort.Direction.ASC.name()) ?
                Sort.by(sortBy).ascending() : Sort.by(sortBy).descending();
        Pageable pageable = PageRequest.of(page, size, sort);

        return ResponseEntity.ok(studentFeeService.getFeesByRollNumber(rollNumber, pageable));
    }
}
