package com.antigravity.feesystem.dto;

import com.antigravity.feesystem.enums.NotificationStatus;
import java.time.LocalDateTime;

public class NotificationDTO {

    private Long notificationId;
    private Long studentId;
    private String studentName;
    private String title;
    private String message;
    private LocalDateTime notificationDate;
    private NotificationStatus status;

    // Default Constructor
    public NotificationDTO() {
    }

    // Parameterized Constructor
    public NotificationDTO(Long notificationId, Long studentId, String studentName, String title,
                           String message, LocalDateTime notificationDate, NotificationStatus status) {
        this.notificationId = notificationId;
        this.studentId = studentId;
        this.studentName = studentName;
        this.title = title;
        this.message = message;
        this.notificationDate = notificationDate;
        this.status = status;
    }

    // Getters and Setters
    public Long getNotificationId() {
        return notificationId;
    }

    public void setNotificationId(Long notificationId) {
        this.notificationId = notificationId;
    }

    public Long getStudentId() {
        return studentId;
    }

    public void setStudentId(Long studentId) {
        this.studentId = studentId;
    }

    public String getStudentName() {
        return studentName;
    }

    public void setStudentName(String studentName) {
        this.studentName = studentName;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public LocalDateTime getNotificationDate() {
        return notificationDate;
    }

    public void setNotificationDate(LocalDateTime notificationDate) {
        this.notificationDate = notificationDate;
    }

    public NotificationStatus getStatus() {
        return status;
    }

    public void setStatus(NotificationStatus status) {
        this.status = status;
    }
}
