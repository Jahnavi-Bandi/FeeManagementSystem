package com.antigravity.feesystem.service;

import com.antigravity.feesystem.dto.AuditLogDTO;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface AuditLogService {

    void log(String action, String description);

    Page<AuditLogDTO> getAllLogs(Pageable pageable);
}
