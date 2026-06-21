package com.antigravity.feesystem.controller;

import com.antigravity.feesystem.dto.ManagementUserDTO;
import com.antigravity.feesystem.service.ManagementUserService;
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
@RequestMapping("/api/users")
@Validated
public class ManagementUserController {

    private final ManagementUserService managementUserService;

    // Constructor Injection
    public ManagementUserController(ManagementUserService managementUserService) {
        this.managementUserService = managementUserService;
    }

    @PostMapping
    public ResponseEntity<ManagementUserDTO> createUser(@Valid @RequestBody ManagementUserDTO userDTO) {
        ManagementUserDTO created = managementUserService.addUser(userDTO);
        return new ResponseEntity<>(created, HttpStatus.CREATED);
    }

    @PutMapping("/{id}")
    public ResponseEntity<ManagementUserDTO> updateUser(@PathVariable Long id, @Valid @RequestBody ManagementUserDTO userDTO) {
        ManagementUserDTO updated = managementUserService.updateUser(id, userDTO);
        return ResponseEntity.ok(updated);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteUser(@PathVariable Long id) {
        managementUserService.deleteUser(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/{id}")
    public ResponseEntity<ManagementUserDTO> getUserById(@PathVariable Long id) {
        ManagementUserDTO user = managementUserService.getUserById(id);
        return ResponseEntity.ok(user);
    }

    @GetMapping
    public ResponseEntity<Page<ManagementUserDTO>> getAllUsers(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "fullName") String sortBy,
            @RequestParam(defaultValue = "asc") String sortDir) {

        Sort sort = sortDir.equalsIgnoreCase(Sort.Direction.ASC.name()) ?
                Sort.by(sortBy).ascending() : Sort.by(sortBy).descending();
        Pageable pageable = PageRequest.of(page, size, sort);

        return ResponseEntity.ok(managementUserService.getAllUsers(pageable));
    }
}
