package com.antigravity.feesystem.dto;

import java.time.LocalDateTime;

public class AuditLogDTO {

    private Long logId;
    private String action;
    private String description;
    private LocalDateTime actionDate;

    // Default Constructor
    public AuditLogDTO() {
    }

    // Parameterized Constructor
    public AuditLogDTO(Long logId, String action, String description, LocalDateTime actionDate) {
        this.logId = logId;
        this.action = action;
        this.description = description;
        this.actionDate = actionDate;
    }

    // Getters and Setters
    public Long getLogId() {
        return logId;
    }

    public void setLogId(Long logId) {
        this.logId = logId;
    }

    public String getAction() {
        return action;
    }

    public void setAction(String action) {
        this.action = action;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public LocalDateTime getActionDate() {
        return actionDate;
    }

    public void setActionDate(LocalDateTime actionDate) {
        this.actionDate = actionDate;
    }
}
