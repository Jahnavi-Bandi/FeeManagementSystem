package com.antigravity.feesystem.serviceimpl;

import com.antigravity.feesystem.dto.StudentFeeDTO;
import com.antigravity.feesystem.entity.FeeStructure;
import com.antigravity.feesystem.entity.Student;
import com.antigravity.feesystem.entity.StudentFee;
import com.antigravity.feesystem.exception.ResourceNotFoundException;
import com.antigravity.feesystem.repository.FeeStructureRepository;
import com.antigravity.feesystem.repository.StudentFeeRepository;
import com.antigravity.feesystem.repository.StudentRepository;
import com.antigravity.feesystem.service.AuditLogService;
import com.antigravity.feesystem.service.StudentFeeService;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
public class StudentFeeServiceImpl implements StudentFeeService {

    private final StudentFeeRepository studentFeeRepository;
    private final StudentRepository studentRepository;
    private final FeeStructureRepository feeStructureRepository;
    private final AuditLogService auditLogService;

    // Constructor Injection
    public StudentFeeServiceImpl(StudentFeeRepository studentFeeRepository, StudentRepository studentRepository,
                                 FeeStructureRepository feeStructureRepository, AuditLogService auditLogService) {
        this.studentFeeRepository = studentFeeRepository;
        this.studentRepository = studentRepository;
        this.feeStructureRepository = feeStructureRepository;
        this.auditLogService = auditLogService;
    }

    @Override
    public StudentFeeDTO assignFeeToStudent(StudentFeeDTO dto) {
        Student student = studentRepository.findById(dto.getStudentId())
                .orElseThrow(() -> new ResourceNotFoundException("Student not found with ID: " + dto.getStudentId()));

        FeeStructure feeStructure = feeStructureRepository.findById(dto.getFeeStructureId())
                .orElseThrow(() -> new ResourceNotFoundException("Fee structure not found with ID: " + dto.getFeeStructureId()));

        StudentFee studentFee = new StudentFee();
        studentFee.setStudent(student);
        studentFee.setFeeStructure(feeStructure);
        studentFee.setAssignedDate(dto.getAssignedDate());
        studentFee.setDueDate(dto.getDueDate());
        
        // Populate fee amounts from the fee structure config
        studentFee.setTotalFee(feeStructure.getTotalFee());
        studentFee.setPaidAmount(0.0);
        studentFee.calculateRemainingAndStatus();

        StudentFee saved = studentFeeRepository.save(studentFee);

        auditLogService.log("Fee Assigned", "Assigned Fee Structure ID: " + feeStructure.getFeeStructureId() +
                " to student " + student.getFirstName() + " " + student.getLastName() + " (Fee Amount: " + saved.getTotalFee() + ")");

        return convertToDTO(saved);
    }

    @Override
    @Transactional(readOnly = true)
    public StudentFeeDTO getStudentFeeById(Long id) {
        StudentFee studentFee = studentFeeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Student fee assignment not found with ID: " + id));
        return convertToDTO(studentFee);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<StudentFeeDTO> getFeesByStudentId(Long studentId, Pageable pageable) {
        return studentFeeRepository.findByStudentStudentId(studentId, pageable).map(this::convertToDTO);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<StudentFeeDTO> getFeesByRollNumber(String rollNumber, Pageable pageable) {
        return studentFeeRepository.findByStudentRollNumber(rollNumber, pageable).map(this::convertToDTO);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<StudentFeeDTO> getAllStudentFees(Pageable pageable) {
        return studentFeeRepository.findAllWithStudentAndStructure(pageable).map(this::convertToDTO);
    }

    private StudentFeeDTO convertToDTO(StudentFee sf) {
        String studentName = (sf.getStudent() != null) ? (sf.getStudent().getFirstName() + " " + sf.getStudent().getLastName()) : "N/A";
        String rollNumber = (sf.getStudent() != null) ? sf.getStudent().getRollNumber() : "N/A";
        String feeStructureDetails = (sf.getFeeStructure() != null) ? (sf.getFeeStructure().getCourseName() + " - " + sf.getFeeStructure().getSemester()) : "N/A";

        return new StudentFeeDTO(
                sf.getStudentFeeId(),
                sf.getStudent() != null ? sf.getStudent().getStudentId() : null,
                studentName,
                rollNumber,
                sf.getFeeStructure() != null ? sf.getFeeStructure().getFeeStructureId() : null,
                feeStructureDetails,
                sf.getAssignedDate(),
                sf.getDueDate(),
                sf.getTotalFee(),
                sf.getPaidAmount(),
                sf.getRemainingAmount(),
                sf.getFeeStatus()
        );
    }
}
