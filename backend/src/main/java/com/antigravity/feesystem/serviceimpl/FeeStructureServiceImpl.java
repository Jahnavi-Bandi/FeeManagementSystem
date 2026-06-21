package com.antigravity.feesystem.serviceimpl;

import com.antigravity.feesystem.dto.FeeStructureDTO;
import com.antigravity.feesystem.entity.FeeStructure;
import com.antigravity.feesystem.exception.DuplicateResourceException;
import com.antigravity.feesystem.exception.ResourceNotFoundException;
import com.antigravity.feesystem.repository.FeeStructureRepository;
import com.antigravity.feesystem.service.AuditLogService;
import com.antigravity.feesystem.service.FeeStructureService;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
public class FeeStructureServiceImpl implements FeeStructureService {

    private final FeeStructureRepository feeStructureRepository;
    private final AuditLogService auditLogService;

    // Constructor Injection
    public FeeStructureServiceImpl(FeeStructureRepository feeStructureRepository, AuditLogService auditLogService) {
        this.feeStructureRepository = feeStructureRepository;
        this.auditLogService = auditLogService;
    }

    @Override
    public FeeStructureDTO createFeeStructure(FeeStructureDTO dto) {
        // Check duplication
        feeStructureRepository.findByCourseNameAndDepartmentAndAcademicYearAndSemester(
                dto.getCourseName(), dto.getDepartment(), dto.getAcademicYear(), dto.getSemester()
        ).ifPresent(fs -> {
            throw new DuplicateResourceException("Fee structure already exists for Course: " + dto.getCourseName() +
                    ", Dept: " + dto.getDepartment() + ", Year: " + dto.getAcademicYear() + ", Sem: " + dto.getSemester());
        });

        FeeStructure feeStructure = new FeeStructure();
        copyDtoToEntity(dto, feeStructure);
        feeStructure.calculateTotalFee(); // ensure total is calculated

        FeeStructure saved = feeStructureRepository.save(feeStructure);
        auditLogService.log("Fee Structure Created", "Created fee structure ID: " + saved.getFeeStructureId() + " for " + saved.getCourseName() + " (" + saved.getSemester() + ")");
        return convertToDTO(saved);
    }

    @Override
    public FeeStructureDTO updateFeeStructure(Long id, FeeStructureDTO dto) {
        FeeStructure feeStructure = feeStructureRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Fee structure not found with ID: " + id));

        // Check duplication conflicts
        feeStructureRepository.findByCourseNameAndDepartmentAndAcademicYearAndSemester(
                dto.getCourseName(), dto.getDepartment(), dto.getAcademicYear(), dto.getSemester()
        ).ifPresent(fs -> {
            if (!fs.getFeeStructureId().equals(id)) {
                throw new DuplicateResourceException("Another Fee structure already exists for Course: " + dto.getCourseName() +
                        ", Dept: " + dto.getDepartment() + ", Year: " + dto.getAcademicYear() + ", Sem: " + dto.getSemester());
            }
        });

        copyDtoToEntity(dto, feeStructure);
        feeStructure.calculateTotalFee();

        FeeStructure updated = feeStructureRepository.save(feeStructure);
        auditLogService.log("Fee Structure Updated", "Updated fee structure ID: " + updated.getFeeStructureId() + " for " + updated.getCourseName() + " (" + updated.getSemester() + ")");
        return convertToDTO(updated);
    }

    @Override
    public void deleteFeeStructure(Long id) {
        FeeStructure feeStructure = feeStructureRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Fee structure not found with ID: " + id));
        feeStructureRepository.delete(feeStructure);
        auditLogService.log("Fee Structure Deleted", "Deleted fee structure ID: " + id + " for " + feeStructure.getCourseName() + " (" + feeStructure.getSemester() + ")");
    }

    @Override
    @Transactional(readOnly = true)
    public FeeStructureDTO getFeeStructureById(Long id) {
        FeeStructure feeStructure = feeStructureRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Fee structure not found with ID: " + id));
        return convertToDTO(feeStructure);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<FeeStructureDTO> getAllFeeStructures(Pageable pageable) {
        return feeStructureRepository.findAll(pageable).map(this::convertToDTO);
    }

    private FeeStructureDTO convertToDTO(FeeStructure fs) {
        return new FeeStructureDTO(
                fs.getFeeStructureId(),
                fs.getCourseName(),
                fs.getDepartment(),
                fs.getAcademicYear(),
                fs.getSemester(),
                fs.getTuitionFee(),
                fs.getLaboratoryFee(),
                fs.getLibraryFee(),
                fs.getExaminationFee(),
                fs.getTransportFee(),
                fs.getHostelFee(),
                fs.getMiscellaneousFee(),
                fs.getTotalFee()
        );
    }

    private void copyDtoToEntity(FeeStructureDTO dto, FeeStructure fs) {
        fs.setCourseName(dto.getCourseName());
        fs.setDepartment(dto.getDepartment());
        fs.setAcademicYear(dto.getAcademicYear());
        fs.setSemester(dto.getSemester());
        fs.setTuitionFee(dto.getTuitionFee());
        fs.setLaboratoryFee(dto.getLaboratoryFee());
        fs.setLibraryFee(dto.getLibraryFee());
        fs.setExaminationFee(dto.getExaminationFee());
        fs.setTransportFee(dto.getTransportFee());
        fs.setHostelFee(dto.getHostelFee());
        fs.setMiscellaneousFee(dto.getMiscellaneousFee());
    }
}
