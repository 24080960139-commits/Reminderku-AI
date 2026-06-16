-- ===========================
-- REMINDERKU AI DATABASE
-- ===========================

CREATE DATABASE IF NOT EXISTS reminderku_ai;
USE reminderku_ai;

-- ===========================
-- USERS TABLE
-- ===========================

CREATE TABLE IF NOT EXISTS users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nama VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ===========================
-- TASKS TABLE
-- ===========================

CREATE TABLE IF NOT EXISTS tasks (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    nama_tugas VARCHAR(255) NOT NULL,
    mata_kuliah VARCHAR(100) NOT NULL,
    deskripsi TEXT,
    deadline DATE NOT NULL,
    kesulitan ENUM('Mudah', 'Sedang', 'Sulit') NOT NULL,
    status ENUM('Belum Selesai', 'Selesai') DEFAULT 'Belum Selesai',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_user_id (user_id),
    INDEX idx_deadline (deadline),
    INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ===========================
-- AI RECOMMENDATIONS TABLE
-- ===========================

CREATE TABLE IF NOT EXISTS ai_recommendations (
    id INT PRIMARY KEY AUTO_INCREMENT,
    task_id INT NOT NULL,
    hasil_ai LONGTEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (task_id) REFERENCES tasks(id) ON DELETE CASCADE,
    INDEX idx_task_id (task_id),
    INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ===========================
-- CREATE INDEXES
-- ===========================

CREATE INDEX idx_users_created_at ON users(created_at);
CREATE INDEX idx_tasks_created_at ON tasks(created_at);
CREATE INDEX idx_tasks_user_deadline ON tasks(user_id, deadline);
CREATE INDEX idx_recommendations_created_at ON ai_recommendations(created_at);

-- ===========================
-- DATA SEED (OPTIONAL - FOR TESTING)
-- ===========================

-- Insert sample users (passwords are hashed with bcrypt, these are examples)
INSERT INTO users (nama, email, password, created_at) VALUES 
('John Doe', 'john@example.com', '$2a$10$example_hash', NOW()),
('Jane Smith', 'jane@example.com', '$2a$10$example_hash', NOW());

-- Insert sample tasks
INSERT INTO tasks (user_id, nama_tugas, mata_kuliah, deskripsi, deadline, kesulitan, status, created_at) VALUES 
(1, 'Tugas Algoritma', 'Struktur Data', 'Implementasi binary tree', DATE_ADD(NOW(), INTERVAL 7 DAY), 'Sulit', 'Belum Selesai', NOW()),
(1, 'Quiz Database', 'Basis Data', 'Quiz chapter 5-6', DATE_ADD(NOW(), INTERVAL 3 DAY), 'Sedang', 'Belum Selesai', NOW()),
(2, 'Tugas Web Development', 'Web Development', 'Buat halaman login', DATE_ADD(NOW(), INTERVAL 5 DAY), 'Mudah', 'Belum Selesai', NOW());
