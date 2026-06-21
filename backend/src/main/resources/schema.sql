-- Schema Definition for Student Fee Management System

-- Drop tables if they exist (in correct dependency order)
DROP TABLE IF EXISTS audit_logs;
DROP TABLE IF EXISTS notifications;
DROP TABLE IF EXISTS fee_payments;
DROP TABLE IF EXISTS student_fees;
DROP TABLE IF EXISTS fee_structures;
DROP TABLE IF EXISTS students;
DROP TABLE IF EXISTS management_users;
DROP TABLE IF EXISTS users;

-- 0. Users Table (Authentication)
CREATE TABLE users (
    user_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(20) NOT NULL,
    reference_id BIGINT
);

-- 1. Management Users Table
CREATE TABLE management_users (
    management_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    phone_number VARCHAR(15),
    designation VARCHAR(50),
    department VARCHAR(50)
);

-- 2. Students Table
CREATE TABLE students (
    student_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    roll_number VARCHAR(50) NOT NULL UNIQUE,
    admission_number VARCHAR(50) NOT NULL UNIQUE,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    phone_number VARCHAR(15),
    gender VARCHAR(10),
    date_of_birth DATE,
    course VARCHAR(100) NOT NULL,
    department VARCHAR(100) NOT NULL,
    academic_year VARCHAR(20) NOT NULL,
    joining_date DATE,
    address VARCHAR(255),
    city VARCHAR(50),
    state VARCHAR(50),
    pincode VARCHAR(10),
    parent_name VARCHAR(100),
    parent_phone VARCHAR(15),
    parent_email VARCHAR(100),
    status VARCHAR(20) NOT NULL DEFAULT 'ACTIVE'
);

-- 3. Fee Structures Table
CREATE TABLE fee_structures (
    fee_structure_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    course_name VARCHAR(100) NOT NULL,
    department VARCHAR(100) NOT NULL,
    academic_year VARCHAR(20) NOT NULL,
    semester VARCHAR(10) NOT NULL,
    tuition_fee DOUBLE NOT NULL DEFAULT 0.0,
    laboratory_fee DOUBLE NOT NULL DEFAULT 0.0,
    library_fee DOUBLE NOT NULL DEFAULT 0.0,
    examination_fee DOUBLE NOT NULL DEFAULT 0.0,
    transport_fee DOUBLE NOT NULL DEFAULT 0.0,
    hostel_fee DOUBLE NOT NULL DEFAULT 0.0,
    miscellaneous_fee DOUBLE NOT NULL DEFAULT 0.0,
    total_fee DOUBLE NOT NULL DEFAULT 0.0
);

-- 4. Student Fees Table (Assignment)
CREATE TABLE student_fees (
    student_fee_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    student_id BIGINT NOT NULL,
    fee_structure_id BIGINT NOT NULL,
    assigned_date DATE NOT NULL,
    due_date DATE NOT NULL,
    total_fee DOUBLE NOT NULL DEFAULT 0.0,
    paid_amount DOUBLE NOT NULL DEFAULT 0.0,
    remaining_amount DOUBLE NOT NULL DEFAULT 0.0,
    fee_status VARCHAR(20) NOT NULL DEFAULT 'PENDING',
    FOREIGN KEY (student_id) REFERENCES students(student_id) ON DELETE CASCADE,
    FOREIGN KEY (fee_structure_id) REFERENCES fee_structures(fee_structure_id)
);

-- 5. Fee Payments Table
CREATE TABLE fee_payments (
    payment_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    student_fee_id BIGINT NOT NULL,
    payment_date DATETIME NOT NULL,
    amount_paid DOUBLE NOT NULL,
    payment_mode VARCHAR(20) NOT NULL,
    transaction_reference VARCHAR(100) UNIQUE,
    remarks VARCHAR(255),
    FOREIGN KEY (student_fee_id) REFERENCES student_fees(student_fee_id) ON DELETE CASCADE
);

-- 6. Notifications Table
CREATE TABLE notifications (
    notification_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    student_id BIGINT NOT NULL,
    title VARCHAR(100) NOT NULL,
    message VARCHAR(500) NOT NULL,
    notification_date DATETIME NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'PENDING',
    FOREIGN KEY (student_id) REFERENCES students(student_id) ON DELETE CASCADE
);

-- 7. Audit Logs Table
CREATE TABLE audit_logs (
    log_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    action VARCHAR(100) NOT NULL,
    description VARCHAR(500) NOT NULL,
    action_date DATETIME NOT NULL
);
