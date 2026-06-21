package com.antigravity.feesystem.repository;

import com.antigravity.feesystem.entity.Notification;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface NotificationRepository extends JpaRepository<Notification, Long> {

    Page<Notification> findByStudentStudentId(Long studentId, Pageable pageable);

    Page<Notification> findByStudentRollNumber(String rollNumber, Pageable pageable);
}
