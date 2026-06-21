package com.antigravity.feesystem.dto;

import com.antigravity.feesystem.enums.UserRole;

public class UserDTO {
    private Long userId;
    private String email;
    private UserRole role;
    private Long referenceId;
    private String fullName;
    private String extraInfo;

    public UserDTO() {
    }

    public UserDTO(Long userId, String email, UserRole role, Long referenceId) {
        this.userId = userId;
        this.email = email;
        this.role = role;
        this.referenceId = referenceId;
    }

    public UserDTO(Long userId, String email, UserRole role, Long referenceId, String fullName, String extraInfo) {
        this.userId = userId;
        this.email = email;
        this.role = role;
        this.referenceId = referenceId;
        this.fullName = fullName;
        this.extraInfo = extraInfo;
    }

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public UserRole getRole() {
        return role;
    }

    public void setRole(UserRole role) {
        this.role = role;
    }

    public Long getReferenceId() {
        return referenceId;
    }

    public void setReferenceId(Long referenceId) {
        this.referenceId = referenceId;
    }

    public String getFullName() {
        return fullName;
    }

    public void setFullName(String fullName) {
        this.fullName = fullName;
    }

    public String getExtraInfo() {
        return extraInfo;
    }

    public void setExtraInfo(String extraInfo) {
        this.extraInfo = extraInfo;
    }
}
