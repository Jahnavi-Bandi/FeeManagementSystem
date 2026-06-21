package com.antigravity.feesystem.service;

import com.antigravity.feesystem.dto.ManagementUserDTO;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface ManagementUserService {

    ManagementUserDTO addUser(ManagementUserDTO userDTO);

    ManagementUserDTO updateUser(Long id, ManagementUserDTO userDTO);

    void deleteUser(Long id);

    ManagementUserDTO getUserById(Long id);

    Page<ManagementUserDTO> getAllUsers(Pageable pageable);
}
