-- Sample Data Seed Script for Student Fee Management System

-- 1. Seed Management Users
INSERT INTO management_users (full_name, email, phone_number, designation, department) VALUES
('Alice Admin', 'alice.admin@antigravity.com', '1234567890', 'Finance Registrar', 'Accounts'),
('Bob Controller', 'bob.controller@antigravity.com', '9876543210', 'Dean of Administration', 'Administration');

-- 2. Seed Fee Structures
INSERT INTO fee_structures (course_name, department, academic_year, semester, tuition_fee, laboratory_fee, library_fee, examination_fee, transport_fee, hostel_fee, miscellaneous_fee, total_fee) VALUES
('B.Tech Computer Science', 'Computer Science', '2025-2026', 'Semester 1', 60000.0, 10000.0, 5000.0, 3000.0, 8000.0, 0.0, 4000.0, 90000.0),
('B.Tech Computer Science', 'Computer Science', '2025-2026', 'Semester 2', 60000.0, 10000.0, 5000.0, 3000.0, 8000.0, 0.0, 4000.0, 90000.0),
('M.Tech Data Science', 'Information Technology', '2025-2026', 'Semester 1', 80000.0, 15000.0, 6000.0, 4000.0, 0.0, 25000.0, 5000.0, 135000.0);

-- 3. Seed Students
INSERT INTO students (roll_number, admission_number, first_name, last_name, email, phone_number, gender, date_of_birth, course, department, academic_year, joining_date, address, city, state, pincode, parent_name, parent_phone, parent_email, status) VALUES
('CS2025001', 'ADM-2025-001', 'John', 'Doe', 'john.doe@email.com', '5550199', 'MALE', '2005-04-12', 'B.Tech Computer Science', 'Computer Science', '2025-2026', '2025-07-01', '123 Main St', 'Chicago', 'Illinois', '60601', 'Richard Doe', '5550198', 'richard.doe@email.com', 'ACTIVE'),
('CS2025002', 'ADM-2025-002', 'Jane', 'Smith', 'jane.smith@email.com', '5550200', 'FEMALE', '2005-09-22', 'B.Tech Computer Science', 'Computer Science', '2025-2026', '2025-07-01', '456 Oak Ave', 'Chicago', 'Illinois', '60602', 'Mary Smith', '5550201', 'mary.smith@email.com', 'ACTIVE'),
('DS2025001', 'ADM-2025-003', 'Alex', 'Johnson', 'alex.j@email.com', '5550300', 'OTHER', '2003-01-15', 'M.Tech Data Science', 'Information Technology', '2025-2026', '2025-07-05', '789 Pine Rd', 'Chicago', 'Illinois', '60603', 'David Johnson', '5550301', 'david.j@email.com', 'ACTIVE');

-- 4. Assign Fees to Students
-- Assign CSE Sem 1 to John Doe (Paid some)
INSERT INTO student_fees (student_id, fee_structure_id, assigned_date, due_date, total_fee, paid_amount, remaining_amount, fee_status) VALUES
(1, 1, '2025-07-10', '2025-08-31', 90000.0, 30000.0, 60000.0, 'PARTIALLY_PAID'),
-- Assign CSE Sem 1 to Jane Smith (Fully paid)
(2, 1, '2025-07-10', '2025-08-31', 90000.0, 90000.0, 0.0, 'PAID'),
-- Assign M.Tech Sem 1 to Alex Johnson (Unpaid / pending)
(3, 3, '2025-07-10', '2025-08-31', 135000.0, 0.0, 135000.0, 'PENDING');

-- 5. Seed Payments
INSERT INTO fee_payments (student_fee_id, payment_date, amount_paid, payment_mode, transaction_reference, remarks) VALUES
(1, '2025-07-15 10:30:00', 30000.0, 'UPI', 'TXN-9823489234', 'First installment paid'),
(2, '2025-07-14 14:15:00', 90000.0, 'NET_BANKING', 'TXN-7234892348', 'Full payment of Sem 1 fees');

-- 6. Seed Notifications
INSERT INTO notifications (student_id, title, message, notification_date, status) VALUES
(1, 'Payment Confirmation', 'We received payment of 30000.00 for your Sem 1 fees.', '2025-07-15 10:30:00', 'SENT'),
(3, 'Fee Payment Due Reminder', 'Your Sem 1 fee of 135000.00 is due by 2025-08-31. Please pay on time.', '2025-07-12 09:00:00', 'SENT');

-- 7. Seed Audit Logs
INSERT INTO audit_logs (action, description, action_date) VALUES
('Student Registered', 'Registered student John Doe (CS2025001)', '2025-07-01 10:00:00'),
('Student Registered', 'Registered student Jane Smith (CS2025002)', '2025-07-01 11:00:00'),
('Student Registered', 'Registered student Alex Johnson (DS2025001)', '2025-07-05 14:00:00'),
('Fee Assignment', 'Assigned Sem 1 Fee structure to student John Doe', '2025-07-10 09:30:00'),
('Payment Received', 'Recorded payment of 30000.00 for Student ID: 1', '2025-07-15 10:30:00');
