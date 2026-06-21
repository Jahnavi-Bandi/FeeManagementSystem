package com.antigravity.feesystem.config;

import com.antigravity.feesystem.entity.ManagementUser;
import com.antigravity.feesystem.entity.Student;
import com.antigravity.feesystem.entity.User;
import com.antigravity.feesystem.enums.UserRole;
import com.antigravity.feesystem.repository.ManagementUserRepository;
import com.antigravity.feesystem.repository.StudentRepository;
import com.antigravity.feesystem.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.Optional;

@Component
public class DatabaseSeeder implements CommandLineRunner {

    private final UserRepository userRepository;
    private final StudentRepository studentRepository;
    private final ManagementUserRepository managementUserRepository;
    private final PasswordEncoder passwordEncoder;

    public DatabaseSeeder(UserRepository userRepository, StudentRepository studentRepository,
                          ManagementUserRepository managementUserRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.studentRepository = studentRepository;
        this.managementUserRepository = managementUserRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) throws Exception {
        if (userRepository.count() == 0) {
            System.out.println("Seeding default security users...");

            Optional<ManagementUser> bob = managementUserRepository.findAll().stream()
                    .filter(u -> u.getEmail().equalsIgnoreCase("bob.controller@antigravity.com"))
                    .findFirst();
            if (bob.isPresent()) {
                User admin = new User(
                        bob.get().getEmail(),
                        passwordEncoder.encode("admin123"),
                        UserRole.ADMIN,
                        bob.get().getManagementId()
                );
                userRepository.save(admin);
                System.out.println("Seeded Admin: " + admin.getEmail());
            }

            Optional<ManagementUser> alice = managementUserRepository.findAll().stream()
                    .filter(u -> u.getEmail().equalsIgnoreCase("alice.admin@antigravity.com"))
                    .findFirst();
            if (alice.isPresent()) {
                User accountant = new User(
                        alice.get().getEmail(),
                        passwordEncoder.encode("accountant123"),
                        UserRole.ACCOUNTANT,
                        alice.get().getManagementId()
                );
                userRepository.save(accountant);
                System.out.println("Seeded Accountant: " + accountant.getEmail());
            }

            List<Student> students = studentRepository.findAll();
            for (Student s : students) {
                User studentUser = new User(
                        s.getEmail(),
                        passwordEncoder.encode("student123"),
                        UserRole.STUDENT,
                        s.getStudentId()
                );
                userRepository.save(studentUser);
                System.out.println("Seeded Student User: " + studentUser.getEmail());
            }

            System.out.println("Security seeding completed successfully.");
        }
    }
}
