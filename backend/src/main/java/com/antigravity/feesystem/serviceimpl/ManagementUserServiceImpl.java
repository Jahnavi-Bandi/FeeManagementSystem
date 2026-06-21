package com.antigravity.feesystem.serviceimpl;

import com.antigravity.feesystem.dto.ManagementUserDTO;
import com.antigravity.feesystem.entity.ManagementUser;
import com.antigravity.feesystem.exception.DuplicateResourceException;
import com.antigravity.feesystem.exception.ResourceNotFoundException;
import com.antigravity.feesystem.repository.ManagementUserRepository;
import com.antigravity.feesystem.service.AuditLogService;
import com.antigravity.feesystem.service.ManagementUserService;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
public class ManagementUserServiceImpl implements ManagementUserService {

    private final ManagementUserRepository managementUserRepository;
    private final AuditLogService auditLogService;

    // Constructor Injection
    public ManagementUserServiceImpl(ManagementUserRepository managementUserRepository, AuditLogService auditLogService) {
        this.managementUserRepository = managementUserRepository;
        this.auditLogService = auditLogService;
    }

    @Override
    public ManagementUserDTO addUser(ManagementUserDTO dto) {
        if (managementUserRepository.existsByEmail(dto.getEmail())) {
            throw new DuplicateResourceException("Management User with email " + dto.getEmail() + " already exists.");
        }

        ManagementUser user = new ManagementUser();
        copyDtoToEntity(dto, user);

        ManagementUser saved = managementUserRepository.save(user);
        auditLogService.log("User Created", "Added management user: " + saved.getFullName() + " (" + saved.getDesignation() + ")");
        return convertToDTO(saved);
    }

    @Override
    public ManagementUserDTO updateUser(Long id, ManagementUserDTO dto) {
        ManagementUser user = managementUserRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Management User not found with ID: " + id));

        if (!user.getEmail().equalsIgnoreCase(dto.getEmail()) && managementUserRepository.existsByEmail(dto.getEmail())) {
            throw new DuplicateResourceException("Management User with email " + dto.getEmail() + " already exists.");
        }

        copyDtoToEntity(dto, user);

        ManagementUser updated = managementUserRepository.save(user);
        auditLogService.log("User Updated", "Updated management user ID: " + id + " - " + updated.getFullName());
        return convertToDTO(updated);
    }

    @Override
    public void deleteUser(Long id) {
        ManagementUser user = managementUserRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Management User not found with ID: " + id));
        managementUserRepository.delete(user);
        auditLogService.log("User Deleted", "Deleted management user: " + user.getFullName());
    }

    @Override
    @Transactional(readOnly = true)
    public ManagementUserDTO getUserById(Long id) {
        ManagementUser user = managementUserRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Management User not found with ID: " + id));
        return convertToDTO(user);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<ManagementUserDTO> getAllUsers(Pageable pageable) {
        return managementUserRepository.findAll(pageable).map(this::convertToDTO);
    }

    private ManagementUserDTO convertToDTO(ManagementUser user) {
        return new ManagementUserDTO(
                user.getManagementId(),
                user.getFullName(),
                user.getEmail(),
                user.getPhoneNumber(),
                user.getDesignation(),
                user.getDepartment()
        );
    }

    private void copyDtoToEntity(ManagementUserDTO dto, ManagementUser user) {
        user.setFullName(dto.getFullName());
        user.setEmail(dto.getEmail());
        user.setPhoneNumber(dto.getPhoneNumber());
        user.setDesignation(dto.getDesignation());
        user.setDepartment(dto.getDepartment());
    }
}
