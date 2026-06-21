package com.antigravity.feesystem.controller;

import com.antigravity.feesystem.dto.FeeStructureDTO;
import com.antigravity.feesystem.service.FeeStructureService;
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
@RequestMapping("/api/fee-structures")
@Validated
public class FeeStructureController {

    private final FeeStructureService feeStructureService;

    // Constructor Injection
    public FeeStructureController(FeeStructureService feeStructureService) {
        this.feeStructureService = feeStructureService;
    }

    @PostMapping
    public ResponseEntity<FeeStructureDTO> createFeeStructure(@Valid @RequestBody FeeStructureDTO feeStructureDTO) {
        FeeStructureDTO created = feeStructureService.createFeeStructure(feeStructureDTO);
        return new ResponseEntity<>(created, HttpStatus.CREATED);
    }

    @PutMapping("/{id}")
    public ResponseEntity<FeeStructureDTO> updateFeeStructure(@PathVariable Long id, @Valid @RequestBody FeeStructureDTO feeStructureDTO) {
        FeeStructureDTO updated = feeStructureService.updateFeeStructure(id, feeStructureDTO);
        return ResponseEntity.ok(updated);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteFeeStructure(@PathVariable Long id) {
        feeStructureService.deleteFeeStructure(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/{id}")
    public ResponseEntity<FeeStructureDTO> getFeeStructureById(@PathVariable Long id) {
        FeeStructureDTO feeStructure = feeStructureService.getFeeStructureById(id);
        return ResponseEntity.ok(feeStructure);
    }

    @GetMapping
    public ResponseEntity<Page<FeeStructureDTO>> getAllFeeStructures(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "feeStructureId") String sortBy,
            @RequestParam(defaultValue = "asc") String sortDir) {

        Sort sort = sortDir.equalsIgnoreCase(Sort.Direction.ASC.name()) ?
                Sort.by(sortBy).ascending() : Sort.by(sortBy).descending();
        Pageable pageable = PageRequest.of(page, size, sort);

        return ResponseEntity.ok(feeStructureService.getAllFeeStructures(pageable));
    }
}
