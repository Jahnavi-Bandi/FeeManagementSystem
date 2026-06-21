package com.antigravity.feesystem.entity;

import javax.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "audit_logs")
public class AuditLog {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "log_id")
    private Long logId;

    @Column(name = "action", nullable = false)
    private String action;

    @Column(name = "description", nullable = false, length = 500)
    private String description;

    @Column(name = "action_date", nullable = false)
    private LocalDateTime actionDate;

    // Default Constructor
    public AuditLog() {
    }

    // Parameterized Constructor
    public AuditLog(Long logId, String action, String description, LocalDateTime actionDate) {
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

    @Override
    public String toString() {
        return "AuditLog{" +
                "logId=" + logId +
                ", action='" + action + '\'' +
                ", description='" + description + '\'' +
                ", actionDate=" + actionDate +
                '}';
    }
}
