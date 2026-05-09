-- Create database
CREATE DATABASE internship_tracker;
USE internship_tracker;

-- USERS TABLE
CREATE TABLE users (
    username VARCHAR(255) PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    pwd VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- APPLICATION TABLE
CREATE TABLE application (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(255) NOT NULL,
    company VARCHAR(255) NOT NULL,
    role VARCHAR(255),
    location VARCHAR(255),
    status ENUM('listed','applied', 'interview', 'offer', 'rejected', 'accepted') DEFAULT 'listed',
    applied_date DATE,
    deadline DATE,
    notes TEXT,

    FOREIGN KEY (username)
        REFERENCES users(username)
        ON DELETE CASCADE
        ON UPDATE CASCADE
);