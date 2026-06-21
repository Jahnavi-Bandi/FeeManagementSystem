package com.antigravity.feesystem.service;

import com.antigravity.feesystem.dto.FeeStructureDTO;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface FeeStructureService {

    FeeStructureDTO createFeeStructure(FeeStructureDTO feeStructureDTO);

    FeeStructureDTO updateFeeStructure(Long id, FeeStructureDTO feeStructureDTO);

    void deleteFeeStructure(Long id);

    FeeStructureDTO getFeeStructureById(Long id);

    Page<FeeStructureDTO> getAllFeeStructures(Pageable pageable);
}
