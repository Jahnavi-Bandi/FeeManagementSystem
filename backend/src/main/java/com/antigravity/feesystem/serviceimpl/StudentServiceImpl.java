package com.antigravity.feesystem.serviceimpl;

import com.antigravity.feesystem.dto.StudentDTO;
import com.antigravity.feesystem.entity.Student;
import com.antigravity.feesystem.enums.StudentStatus;
import com.antigravity.feesystem.exception.DuplicateResourceException;
import com.antigravity.feesystem.exception.ResourceNotFoundException;
import com.antigravity.feesystem.repository.StudentRepository;
import com.antigravity.feesystem.service.AuditLogService;
import com.antigravity.feesystem.service.StudentService;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
public class StudentServiceImpl implements StudentService {

    private final StudentRepository studentRepository;
    private final AuditLogService auditLogService;

    // Constructor Injection
    public StudentServiceImpl(StudentRepository studentRepository, AuditLogService auditLogService) {
        this.studentRepository = studentRepository;
        this.auditLogService = auditLogService;
    }

    @Override
    public StudentDTO addStudent(StudentDTO dto) {
        if (studentRepository.existsByRollNumber(dto.getRollNumber())) {
            throw new DuplicateResourceException("Roll number already exists: " + dto.getRollNumber());
        }
        if (studentRepository.existsByEmail(dto.getEmail())) {
            throw new DuplicateResourceException("Email already exists: " + dto.getEmail());
        }
        if (studentRepository.existsByAdmissionNumber(dto.getAdmissionNumber())) {
            throw new DuplicateResourceException("Admission number already exists: " + dto.getAdmissionNumber());
        }

        Student student = new Student();
        copyDtoToEntity(dto, student);
        student.setStatus(StudentStatus.ACTIVE); // Default status for new students

        Student savedStudent = studentRepository.save(student);
        auditLogService.log("Student Created", "Registered student: " + savedStudent.getFirstName() + " " + savedStudent.getLastName() + " (" + savedStudent.getRollNumber() + ")");
        return convertToDTO(savedStudent);
    }

    @Override
    public StudentDTO updateStudent(Long id, StudentDTO dto) {
        Student student = studentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found with ID: " + id));

        // Check conflicts if email or roll or admission number is changing
        if (!student.getRollNumber().equals(dto.getRollNumber()) && studentRepository.existsByRollNumber(dto.getRollNumber())) {
            throw new DuplicateResourceException("Roll number already exists: " + dto.getRollNumber());
        }
        if (!student.getEmail().equals(dto.getEmail()) && studentRepository.existsByEmail(dto.getEmail())) {
            throw new DuplicateResourceException("Email already exists: " + dto.getEmail());
        }
        if (!student.getAdmissionNumber().equals(dto.getAdmissionNumber()) && studentRepository.existsByAdmissionNumber(dto.getAdmissionNumber())) {
            throw new DuplicateResourceException("Admission number already exists: " + dto.getAdmissionNumber());
        }

        copyDtoToEntity(dto, student);
        if (dto.getStatus() != null) {
            student.setStatus(dto.getStatus());
        }

        Student updatedStudent = studentRepository.save(student);
        auditLogService.log("Student Updated", "Updated student: " + updatedStudent.getFirstName() + " " + updatedStudent.getLastName() + " (" + updatedStudent.getRollNumber() + ")");
        return convertToDTO(updatedStudent);
    }

    @Override
    public void deleteStudent(Long id) {
        Student student = studentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found with ID: " + id));
        studentRepository.delete(student);
        auditLogService.log("Student Deleted", "Deleted student: " + student.getFirstName() + " " + student.getLastName() + " (" + student.getRollNumber() + ")");
    }

    @Override
    @Transactional(readOnly = true)
    public StudentDTO getStudentById(Long id) {
        Student student = studentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found with ID: " + id));
        return convertToDTO(student);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<StudentDTO> getAllStudents(Pageable pageable) {
        return studentRepository.findAll(pageable).map(this::convertToDTO);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<StudentDTO> searchStudentByName(String name, Pageable pageable) {
        return studentRepository.searchByName(name, pageable).map(this::convertToDTO);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<StudentDTO> searchStudentByRollNumber(String rollNumber, Pageable pageable) {
        return studentRepository.findByRollNumberContainingIgnoreCase(rollNumber, pageable).map(this::convertToDTO);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<StudentDTO> searchStudentByCourse(String course, Pageable pageable) {
        return studentRepository.findByCourseContainingIgnoreCase(course, pageable).map(this::convertToDTO);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<StudentDTO> searchStudentByDepartment(String department, Pageable pageable) {
        return studentRepository.findByDepartmentContainingIgnoreCase(department, pageable).map(this::convertToDTO);
    }

    private StudentDTO convertToDTO(Student student) {
        return new StudentDTO(
                student.getStudentId(),
                student.getRollNumber(),
                student.getAdmissionNumber(),
                student.getFirstName(),
                student.getLastName(),
                student.getEmail(),
                student.getPhoneNumber(),
                student.getGender(),
                student.getDateOfBirth(),
                student.getCourse(),
                student.getDepartment(),
                student.getAcademicYear(),
                student.getJoiningDate(),
                student.getAddress(),
                student.getCity(),
                student.getState(),
                student.getPincode(),
                student.getParentName(),
                student.getParentPhone(),
                student.getParentEmail(),
                student.getStatus()
        );
    }

    private void copyDtoToEntity(StudentDTO dto, Student student) {
        student.setRollNumber(dto.getRollNumber());
        student.setAdmissionNumber(dto.getAdmissionNumber());
        student.setFirstName(dto.getFirstName());
        student.setLastName(dto.getLastName());
        student.setEmail(dto.getEmail());
        student.setPhoneNumber(dto.getPhoneNumber());
        student.setGender(dto.getGender());
        student.setDateOfBirth(dto.getDateOfBirth());
        student.setCourse(dto.getCourse());
        student.setDepartment(dto.getDepartment());
        student.setAcademicYear(dto.getAcademicYear());
        student.setJoiningDate(dto.getJoiningDate());
        student.setAddress(dto.getAddress());
        student.setCity(dto.getCity());
        student.setState(dto.getState());
        student.setPincode(dto.getPincode());
        student.setParentName(dto.getParentName());
        student.setParentPhone(dto.getParentPhone());
        student.setParentEmail(dto.getParentEmail());
    }
}
