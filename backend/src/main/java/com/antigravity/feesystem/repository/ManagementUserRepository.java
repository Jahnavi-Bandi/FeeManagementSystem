package com.antigravity.feesystem.repository;

import com.antigravity.feesystem.entity.ManagementUser;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface ManagementUserRepository extends JpaRepository<ManagementUser, Long> {

    Optional<ManagementUser> findByEmail(String email);

    boolean existsByEmail(String email);
}
