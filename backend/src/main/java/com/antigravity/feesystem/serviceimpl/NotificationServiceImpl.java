package com.antigravity.feesystem.serviceimpl;

import com.antigravity.feesystem.dto.NotificationDTO;
import com.antigravity.feesystem.entity.Notification;
import com.antigravity.feesystem.entity.Student;
import com.antigravity.feesystem.enums.NotificationStatus;
import com.antigravity.feesystem.exception.ResourceNotFoundException;
import com.antigravity.feesystem.repository.NotificationRepository;
import com.antigravity.feesystem.repository.StudentRepository;
import com.antigravity.feesystem.service.NotificationService;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;

@Service
@Transactional
public class NotificationServiceImpl implements NotificationService {

    private final NotificationRepository notificationRepository;
    private final StudentRepository studentRepository;

    // Constructor Injection
    public NotificationServiceImpl(NotificationRepository notificationRepository, StudentRepository studentRepository) {
        this.notificationRepository = notificationRepository;
        this.studentRepository = studentRepository;
    }

    @Override
    public void sendNotification(Long studentId, String title, String message) {
        Student student = studentRepository.findById(studentId)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found with ID: " + studentId));

        Notification notification = new Notification();
        notification.setStudent(student);
        notification.setTitle(title);
        notification.setMessage(message);
        notification.setNotificationDate(LocalDateTime.now());
        notification.setStatus(NotificationStatus.SENT); // Set to SENT as it's saved in audit logs

        notificationRepository.save(notification);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<NotificationDTO> getNotificationsByStudentId(Long studentId, Pageable pageable) {
        return notificationRepository.findByStudentStudentId(studentId, pageable).map(this::convertToDTO);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<NotificationDTO> getNotificationsByRollNumber(String rollNumber, Pageable pageable) {
        return notificationRepository.findByStudentRollNumber(rollNumber, pageable).map(this::convertToDTO);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<NotificationDTO> getAllNotifications(Pageable pageable) {
        return notificationRepository.findAll(pageable).map(this::convertToDTO);
    }

    private NotificationDTO convertToDTO(Notification notification) {
        String studentName = (notification.getStudent() != null) ? (notification.getStudent().getFirstName() + " " + notification.getStudent().getLastName()) : "N/A";
        return new NotificationDTO(
                notification.getNotificationId(),
                notification.getStudent() != null ? notification.getStudent().getStudentId() : null,
                studentName,
                notification.getTitle(),
                notification.getMessage(),
                notification.getNotificationDate(),
                notification.getStatus()
        );
    }
}
