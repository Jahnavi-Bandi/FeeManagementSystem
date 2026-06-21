package com.antigravity.feesystem.controller;

import com.antigravity.feesystem.dto.*;
import com.antigravity.feesystem.entity.ManagementUser;
import com.antigravity.feesystem.entity.Student;
import com.antigravity.feesystem.entity.User;
import com.antigravity.feesystem.enums.UserRole;
import com.antigravity.feesystem.repository.ManagementUserRepository;
import com.antigravity.feesystem.repository.StudentRepository;
import com.antigravity.feesystem.repository.UserRepository;
import com.antigravity.feesystem.security.JwtTokenUtil;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import javax.validation.Valid;
import java.security.Principal;
import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
@Validated
public class AuthController {

    private final AuthenticationManager authenticationManager;
    private final UserRepository userRepository;
    private final StudentRepository studentRepository;
    private final ManagementUserRepository managementUserRepository;
    private final JwtTokenUtil jwtTokenUtil;
    private final PasswordEncoder passwordEncoder;

    public AuthController(AuthenticationManager authenticationManager, UserRepository userRepository,
                          StudentRepository studentRepository, ManagementUserRepository managementUserRepository,
                          JwtTokenUtil jwtTokenUtil, PasswordEncoder passwordEncoder) {
        this.authenticationManager = authenticationManager;
        this.userRepository = userRepository;
        this.studentRepository = studentRepository;
        this.managementUserRepository = managementUserRepository;
        this.jwtTokenUtil = jwtTokenUtil;
        this.passwordEncoder = passwordEncoder;
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@Valid @RequestBody AuthRequestDTO request) {
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword())
        );

        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("User details not found for email: " + request.getEmail()));

        UserDetails userDetails = new org.springframework.security.core.userdetails.User(
                user.getEmail(),
                user.getPassword(),
                java.util.Collections.emptyList()
        );

        String token = jwtTokenUtil.generateToken(userDetails, user.getRole().name());

        UserDTO userDTO = convertToDTO(user);
        return ResponseEntity.ok(new AuthResponseDTO(token, userDTO));
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(@Valid @RequestBody RegisterRequestDTO request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body("Email already registered: " + request.getEmail());
        }

        if (request.getRole() == UserRole.STUDENT) {
            if (request.getReferenceId() == null || !studentRepository.existsById(request.getReferenceId())) {
                return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                        .body("Invalid Student reference ID: " + request.getReferenceId());
            }
        } else {
            if (request.getReferenceId() == null || !managementUserRepository.existsById(request.getReferenceId())) {
                return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                        .body("Invalid Management User reference ID: " + request.getReferenceId());
            }
        }

        User user = new User(
                request.getEmail(),
                passwordEncoder.encode(request.getPassword()),
                request.getRole(),
                request.getReferenceId()
        );

        User saved = userRepository.save(user);
        return new ResponseEntity<>(convertToDTO(saved), HttpStatus.CREATED);
    }

    @GetMapping("/me")
    public ResponseEntity<?> getProfile(Principal principal) {
        if (principal == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Not authenticated");
        }
        User user = userRepository.findByEmail(principal.getName())
                .orElseThrow(() -> new RuntimeException("Authenticated user not found"));

        return ResponseEntity.ok(convertToDTO(user));
    }

    private UserDTO convertToDTO(User user) {
        String fullName = "System User";
        String extraInfo = "";

        if (user.getRole() == UserRole.STUDENT && user.getReferenceId() != null) {
            Optional<Student> student = studentRepository.findById(user.getReferenceId());
            if (student.isPresent()) {
                fullName = student.get().getFirstName() + " " + student.get().getLastName();
                extraInfo = student.get().getRollNumber();
            }
        } else if (user.getReferenceId() != null) {
            Optional<ManagementUser> mgmt = managementUserRepository.findById(user.getReferenceId());
            if (mgmt.isPresent()) {
                fullName = mgmt.get().getFullName();
                extraInfo = mgmt.get().getDesignation();
            }
        }

        return new UserDTO(
                user.getUserId(),
                user.getEmail(),
                user.getRole(),
                user.getReferenceId(),
                fullName,
                extraInfo
        );
    }
}
