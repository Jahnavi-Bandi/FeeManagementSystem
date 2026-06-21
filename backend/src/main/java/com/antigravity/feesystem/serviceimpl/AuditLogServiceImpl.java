package com.antigravity.feesystem.serviceimpl;

import com.antigravity.feesystem.dto.AuditLogDTO;
import com.antigravity.feesystem.entity.AuditLog;
import com.antigravity.feesystem.repository.AuditLogRepository;
import com.antigravity.feesystem.service.AuditLogService;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;

@Service
@Transactional
public class AuditLogServiceImpl implements AuditLogService {

    private final AuditLogRepository auditLogRepository;

    // Constructor Injection
    public AuditLogServiceImpl(AuditLogRepository auditLogRepository) {
        this.auditLogRepository = auditLogRepository;
    }

    @Override
    public void log(String action, String description) {
        AuditLog log = new AuditLog();
        log.setAction(action);
        log.setDescription(description);
        log.setActionDate(LocalDateTime.now());
        auditLogRepository.save(log);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<AuditLogDTO> getAllLogs(Pageable pageable) {
        return auditLogRepository.findAll(pageable).map(this::convertToDTO);
    }

    private AuditLogDTO convertToDTO(AuditLog log) {
        return new AuditLogDTO(
                log.getLogId(),
                log.getAction(),
                log.getDescription(),
                log.getActionDate()
        );
    }
}
