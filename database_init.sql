-- Create Database
CREATE DATABASE IF NOT EXISTS hospital_db;
USE hospital_db;

-- The tables will be automatically created by Hibernate (spring.jpa.hibernate.ddl-auto=update)
-- But for interview readiness, here are the manual SQL scripts:

/*
CREATE TABLE patients (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255),
    age INT,
    gender VARCHAR(20),
    phone VARCHAR(20)
);

CREATE TABLE doctors (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255),
    specialization VARCHAR(255),
    available_time VARCHAR(255)
);

CREATE TABLE appointments (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    patient_id BIGINT,
    doctor_id BIGINT,
    appointment_date DATETIME,
    FOREIGN KEY (patient_id) REFERENCES patients(id),
    FOREIGN KEY (doctor_id) REFERENCES doctors(id)
);

CREATE TABLE billing (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    appointment_id BIGINT,
    amount DOUBLE,
    billing_date DATETIME,
    FOREIGN KEY (appointment_id) REFERENCES appointments(id)
);
*/

-- Seed Initial Doctors
INSERT INTO doctors (name, specialization, available_time) VALUES 
('Dr. Smith', 'Cardiology', '10:00 AM - 01:00 PM'),
('Dr. Johnson', 'Neurology', '02:00 PM - 05:00 PM'),
('Dr. Williams', 'Pediatrics', '09:00 AM - 12:00 PM');
