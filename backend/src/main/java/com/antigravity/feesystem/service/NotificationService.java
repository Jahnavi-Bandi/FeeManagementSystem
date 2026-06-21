package com.antigravity.feesystem.service;

import com.antigravity.feesystem.dto.NotificationDTO;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface NotificationService {

    void sendNotification(Long studentId, String title, String message);

    Page<NotificationDTO> getNotificationsByStudentId(Long studentId, Pageable pageable);

    Page<NotificationDTO> getNotificationsByRollNumber(String rollNumber, Pageable pageable);

    Page<NotificationDTO> getAllNotifications(Pageable pageable);
}
