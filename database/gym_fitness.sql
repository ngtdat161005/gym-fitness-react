-- =============================================================
-- Gym & Fitness Center (T1) - database + sample data
-- Import: XAMPP Control Panel -> Start Apache + MySQL
--         -> http://localhost/phpmyadmin -> tab Import -> chon file nay
-- Import lai se xoa va tao lai 8 bang (du lieu mau tro ve ban dau).
-- Tat ca du lieu ben duoi la du lieu mau, khong phai thong tin that.
-- =============================================================

CREATE DATABASE IF NOT EXISTS gym_fitness
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE gym_fitness;

-- Xoa bang con truoc, bang cha sau (vi co khoa ngoai)
DROP TABLE IF EXISTS bookings;
DROP TABLE IF EXISTS class_sessions;
DROP TABLE IF EXISTS fitness_classes;
DROP TABLE IF EXISTS class_categories;
DROP TABLE IF EXISTS trainers;
DROP TABLE IF EXISTS memberships;
DROP TABLE IF EXISTS membership_plans;
DROP TABLE IF EXISTS users;

-- -------------------------------------------------------------
-- 1. Tai khoan: role = member (hoi vien) hoac admin
-- -------------------------------------------------------------
CREATE TABLE users (
  user_id       INT AUTO_INCREMENT PRIMARY KEY,
  full_name     VARCHAR(100) NOT NULL,
  email         VARCHAR(150) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,          
  phone         VARCHAR(20),
  role          ENUM('member', 'admin') NOT NULL DEFAULT 'member',
  created_at    DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- -------------------------------------------------------------
-- 2. Goi hoi vien = hang (Gold/Diamond/VIP) x thoi han (3/12 thang)
--    can_book_classes: Gold = FALSE (khong duoc dat lop nhom)
-- -------------------------------------------------------------
CREATE TABLE membership_plans (
  plan_id          INT AUTO_INCREMENT PRIMARY KEY,
  tier             VARCHAR(30)  NOT NULL,
  description      VARCHAR(255) NOT NULL,
  duration_months  INT NOT NULL,
  price            INT NOT NULL,                -- VND
  can_book_classes BOOLEAN NOT NULL DEFAULT FALSE,
  status           ENUM('active', 'inactive') NOT NULL DEFAULT 'active',
  UNIQUE (tier, duration_months)
);

-- -------------------------------------------------------------
-- 3. Goi da gan cho hoi vien (admin gan)
--    end_date = start_date + duration_months
-- -------------------------------------------------------------
CREATE TABLE memberships (
  membership_id INT AUTO_INCREMENT PRIMARY KEY,
  user_id       INT NOT NULL,
  plan_id       INT NOT NULL,
  start_date    DATE NOT NULL,
  end_date      DATE NOT NULL,
  status        ENUM('active', 'cancelled') NOT NULL DEFAULT 'active',
  FOREIGN KEY (user_id) REFERENCES users (user_id),
  FOREIGN KEY (plan_id) REFERENCES membership_plans (plan_id),
  CHECK (end_date >= start_date)
);

-- -------------------------------------------------------------
-- 4. Huan luyen vien
-- -------------------------------------------------------------
CREATE TABLE trainers (
  trainer_id     INT AUTO_INCREMENT PRIMARY KEY,
  full_name      VARCHAR(100) NOT NULL,
  photo_url      VARCHAR(255),
  specialization VARCHAR(120) NOT NULL,
  bio            TEXT NOT NULL
);

-- -------------------------------------------------------------
-- 5. Danh muc lop (ten viet thuong phai co mau trong theme.js:
--    yoga, strength, cardio)
-- -------------------------------------------------------------
CREATE TABLE class_categories (
  category_id INT AUTO_INCREMENT PRIMARY KEY,
  name        VARCHAR(60) NOT NULL UNIQUE
);

-- -------------------------------------------------------------
-- 6. Lop tap (chi la noi dung lop, chua co gio va HLV)
-- -------------------------------------------------------------
CREATE TABLE fitness_classes (
  class_id    INT AUTO_INCREMENT PRIMARY KEY,
  category_id INT NOT NULL,
  name        VARCHAR(100) NOT NULL UNIQUE,
  description TEXT NOT NULL,
  FOREIGN KEY (category_id) REFERENCES class_categories (category_id)
);

-- -------------------------------------------------------------
-- 7. Buoi tap cu the: lop nao, HLV nao, luc nao, suc chua bao nhieu
--    capacity chi hien cho admin; PHP kiem tra khi dat lop
-- -------------------------------------------------------------
CREATE TABLE class_sessions (
  session_id INT AUTO_INCREMENT PRIMARY KEY,
  class_id   INT NOT NULL,
  trainer_id INT NOT NULL,
  facility   VARCHAR(20) NULL,
  starts_at  DATETIME NOT NULL,
  ends_at    DATETIME NOT NULL,
  capacity   INT NOT NULL,
  status     ENUM('scheduled', 'cancelled') NOT NULL DEFAULT 'scheduled',
  FOREIGN KEY (class_id)   REFERENCES fitness_classes (class_id),
  FOREIGN KEY (trainer_id) REFERENCES trainers (trainer_id),
  CHECK (ends_at > starts_at),
  CHECK (capacity > 0)
);

-- -------------------------------------------------------------
-- 8. Dat lop: bang trung gian users <-> class_sessions (nhieu-nhieu)
--    Moi nguoi chi co 1 dong cho 1 buoi (UNIQUE)
-- -------------------------------------------------------------
CREATE TABLE bookings (
  booking_id   INT AUTO_INCREMENT PRIMARY KEY,
  user_id      INT NOT NULL,
  session_id   INT NOT NULL,
  status       ENUM('booked', 'cancelled') NOT NULL DEFAULT 'booked',
  booked_at    DATETIME DEFAULT CURRENT_TIMESTAMP,
  cancelled_at DATETIME,
  FOREIGN KEY (user_id)    REFERENCES users (user_id),
  FOREIGN KEY (session_id) REFERENCES class_sessions (session_id),
  UNIQUE (user_id, session_id)
);

-- =============================================================
-- DU LIEU MAU
-- =============================================================

-- Mat khau: admin = Admin@123, cac member = Member@123
INSERT INTO users (user_id, full_name, email, password_hash, phone, role) VALUES
  (1, 'Gym Admin',      'admin@gymfitness.test',     '$2y$10$C7AOEOX1CbQp9JSWRtdQJuFBATmYuVG0spiptIo2SUshje7PYNPxa', '0900000001', 'admin'),
  (2, 'Nguyen Van An',  'an.nguyen@gymfitness.test', '$2y$10$jm0JAT8umzD3vt1ku6Br0.M/.0Epprq9iOtE3cfBQvdTOZRz6STjC', '0900000002', 'member'),
  (3, 'Tran Thi Binh',  'binh.tran@gymfitness.test', '$2y$10$jm0JAT8umzD3vt1ku6Br0.M/.0Epprq9iOtE3cfBQvdTOZRz6STjC', '0900000003', 'member'),
  (4, 'Le Minh Chi',    'chi.le@gymfitness.test',    '$2y$10$jm0JAT8umzD3vt1ku6Br0.M/.0Epprq9iOtE3cfBQvdTOZRz6STjC', '0900000004', 'member'),
  (5, 'Pham Quoc Dung', 'dung.pham@gymfitness.test', '$2y$10$jm0JAT8umzD3vt1ku6Br0.M/.0Epprq9iOtE3cfBQvdTOZRz6STjC', NULL,         'member'),
  (6, 'Vo Thi Em',      'em.vo@gymfitness.test',     '$2y$10$jm0JAT8umzD3vt1ku6Br0.M/.0Epprq9iOtE3cfBQvdTOZRz6STjC', '0900000006', 'member');

-- Giong src/data/membershipPlans.js
INSERT INTO membership_plans (plan_id, tier, description, duration_months, price, can_book_classes) VALUES
  (1, 'Gold',    'Gym essentials',         3,   2999000, FALSE),
  (2, 'Gold',    'Gym essentials',         12,  9999000, FALSE),
  (3, 'Diamond', 'Gym & group classes',    3,   5999000, TRUE),
  (4, 'Diamond', 'Gym & group classes',    12, 19999000, TRUE),
  (5, 'VIP',     'Private gym & wellness', 3,   7499000, TRUE),
  (6, 'VIP',     'Private gym & wellness', 12, 24999000, TRUE);

-- An: Diamond con han | Binh: VIP con han | Chi: Diamond HET HAN
-- Em: Gold con han (nhung Gold khong duoc dat lop) | Dung: chua co goi
INSERT INTO memberships (user_id, plan_id, start_date, end_date) VALUES
  (2, 4, '2026-10-29', '2027-10-29'),
  (3, 5, '2026-11-18', '2027-02-18'),
  (4, 3, '2026-07-31', '2026-10-31'),
  (6, 2, '2026-11-23', '2027-11-23');

-- Giong src/data/trainers.js
INSERT INTO trainers (trainer_id, full_name, photo_url, specialization, bio) VALUES
  (1, 'Alex Nguyen', 'images/trainers/alex-nguyen.jpg', 'Yoga',              'Alex leads yoga classes that connect steady breathing with controlled movement. Sessions include posture practice, balance work and gentle stretches, with clear demonstrations and options for different levels. His teaching style encourages members to take their time, understand each movement and build a regular yoga practice.'),
  (2, 'Minh Tran',   'images/trainers/minh-tran.jpg', 'Strength Training', 'Minh focuses on strength training with clear instructions and attention to exercise technique. His classes introduce resistance exercises for the major muscle groups, from setting up equipment to controlling each repetition. Members are encouraged to choose manageable weights and develop strength through consistent, well-paced practice.'),
  (3, 'Linh Pham',   'images/trainers/linh-pham.jpg', 'Group Cardio',      'Linh brings a lively, welcoming approach to group cardio. Her sessions combine rhythmic movement, simple exercise combinations and intervals, with time for a warm-up and cool-down. She demonstrates lower-impact options and helps members follow the pace, improve coordination and enjoy training together.');

INSERT INTO class_categories (category_id, name) VALUES
  (1, 'Yoga'), (2, 'Strength'), (3, 'Cardio');

-- Giong src/data/classes.js
INSERT INTO fitness_classes (class_id, category_id, name, description) VALUES
  (1, 1, 'Morning Yoga',      'Practise breathing, balance and flexibility in a calm two-hour session. Poses are demonstrated step by step, with easier options for beginners.'),
  (2, 2, 'Strength Training', 'Build strength with guided resistance exercises for the major muscle groups. The trainer checks your technique before you add weight.'),
  (3, 3, 'Group Cardio',      'A lively group workout of rhythmic movement and intervals to build endurance. Every class starts with a warm-up and ends with a cool-down.');

-- Lich theo tuan giong src/data/sessions.js, moi buoi 2 tieng:
-- T2 Yoga 07:00 | T3 Strength 09:00 | T4 Cardio 16:00 | T5 Yoga 07:00
-- T6 Strength 18:00 | T7 Yoga 09:00 | CN Cardio 09:00
-- Buoi 32 (27/12): suc chua 2, da du 2 nguoi -> dung de demo "het cho"
-- Buoi 29 (24/12): phong tap huy
-- Co so theo thu: T2/T5 Quan 1 | T3/T6/CN Quan 7 | T4/T7 Thu Duc
INSERT INTO class_sessions (session_id, class_id, trainer_id, facility, starts_at, ends_at, capacity, status) VALUES
  ( 1, 1, 1, 'district-1', '2026-11-26 07:00:00', '2026-11-26 09:00:00', 20, 'scheduled'),  -- Thu
  ( 2, 2, 2, 'district-7', '2026-11-27 18:00:00', '2026-11-27 20:00:00', 16, 'scheduled'),  -- Fri
  ( 3, 1, 1, 'thu-duc',    '2026-11-28 09:00:00', '2026-11-28 11:00:00', 20, 'scheduled'),  -- Sat
  ( 4, 3, 3, 'district-7', '2026-11-29 09:00:00', '2026-11-29 11:00:00', 24, 'scheduled'),  -- Sun
  ( 5, 1, 1, 'district-1', '2026-11-30 07:00:00', '2026-11-30 09:00:00', 20, 'scheduled'),  -- Mon
  ( 6, 2, 2, 'district-7', '2026-12-01 09:00:00', '2026-12-01 11:00:00', 16, 'scheduled'),  -- Tue
  ( 7, 3, 3, 'thu-duc',    '2026-12-02 16:00:00', '2026-12-02 18:00:00', 24, 'scheduled'),  -- Wed
  ( 8, 1, 1, 'district-1', '2026-12-03 07:00:00', '2026-12-03 09:00:00', 20, 'scheduled'),  -- Thu
  ( 9, 2, 2, 'district-7', '2026-12-04 18:00:00', '2026-12-04 20:00:00', 16, 'scheduled'),  -- Fri
  (10, 1, 1, 'thu-duc',    '2026-12-05 09:00:00', '2026-12-05 11:00:00', 20, 'scheduled'),  -- Sat
  (11, 3, 3, 'district-7', '2026-12-06 09:00:00', '2026-12-06 11:00:00', 24, 'scheduled'),  -- Sun
  (12, 1, 1, 'district-1', '2026-12-07 07:00:00', '2026-12-07 09:00:00', 20, 'scheduled'),  -- Mon
  (13, 2, 2, 'district-7', '2026-12-08 09:00:00', '2026-12-08 11:00:00', 16, 'scheduled'),  -- Tue
  (14, 3, 3, 'thu-duc',    '2026-12-09 16:00:00', '2026-12-09 18:00:00', 24, 'scheduled'),  -- Wed
  (15, 1, 1, 'district-1', '2026-12-10 07:00:00', '2026-12-10 09:00:00', 20, 'scheduled'),  -- Thu
  (16, 2, 2, 'district-7', '2026-12-11 18:00:00', '2026-12-11 20:00:00', 16, 'scheduled'),  -- Fri
  (17, 1, 1, 'thu-duc',    '2026-12-12 09:00:00', '2026-12-12 11:00:00', 20, 'scheduled'),  -- Sat
  (18, 3, 3, 'district-7', '2026-12-13 09:00:00', '2026-12-13 11:00:00', 24, 'scheduled'),  -- Sun
  (19, 1, 1, 'district-1', '2026-12-14 07:00:00', '2026-12-14 09:00:00', 20, 'scheduled'),  -- Mon
  (20, 2, 2, 'district-7', '2026-12-15 09:00:00', '2026-12-15 11:00:00', 16, 'scheduled'),  -- Tue
  (21, 3, 3, 'thu-duc',    '2026-12-16 16:00:00', '2026-12-16 18:00:00', 24, 'scheduled'),  -- Wed
  (22, 1, 1, 'district-1', '2026-12-17 07:00:00', '2026-12-17 09:00:00', 20, 'scheduled'),  -- Thu
  (23, 2, 2, 'district-7', '2026-12-18 18:00:00', '2026-12-18 20:00:00', 16, 'scheduled'),  -- Fri
  (24, 1, 1, 'thu-duc',    '2026-12-19 09:00:00', '2026-12-19 11:00:00', 20, 'scheduled'),  -- Sat
  (25, 3, 3, 'district-7', '2026-12-20 09:00:00', '2026-12-20 11:00:00', 24, 'scheduled'),  -- Sun
  (26, 1, 1, 'district-1', '2026-12-21 07:00:00', '2026-12-21 09:00:00', 20, 'scheduled'),  -- Mon
  (27, 2, 2, 'district-7', '2026-12-22 09:00:00', '2026-12-22 11:00:00', 16, 'scheduled'),  -- Tue
  (28, 3, 3, 'thu-duc',    '2026-12-23 16:00:00', '2026-12-23 18:00:00', 24, 'scheduled'),  -- Wed
  (29, 1, 1, 'district-1', '2026-12-24 07:00:00', '2026-12-24 09:00:00', 20, 'cancelled'),  -- Thu
  (30, 2, 2, 'district-7', '2026-12-25 18:00:00', '2026-12-25 20:00:00', 16, 'scheduled'),  -- Fri
  (31, 1, 1, 'thu-duc',    '2026-12-26 09:00:00', '2026-12-26 11:00:00', 20, 'scheduled'),  -- Sat
  (32, 3, 3, 'district-7', '2026-12-27 09:00:00', '2026-12-27 11:00:00',  2, 'scheduled'),  -- Sun
  (33, 1, 1, 'district-1', '2026-12-28 07:00:00', '2026-12-28 09:00:00', 20, 'scheduled'),  -- Mon
  (34, 2, 2, 'district-7', '2026-12-29 09:00:00', '2026-12-29 11:00:00', 16, 'scheduled'),  -- Tue
  (35, 3, 3, 'thu-duc',    '2026-12-30 16:00:00', '2026-12-30 18:00:00', 24, 'scheduled'),  -- Wed
  (36, 1, 1, 'district-1', '2026-12-31 07:00:00', '2026-12-31 09:00:00', 20, 'scheduled');  -- Thu

INSERT INTO bookings (user_id, session_id, status, booked_at, cancelled_at) VALUES
  (2, 32, 'booked',    '2026-11-25 10:00:00', NULL),                   -- An  -> buoi 32
  (3, 32, 'booked',    '2026-11-25 11:00:00', NULL),                   -- Binh -> buoi 32 (du cho)
  (2,  5, 'booked',    '2026-11-26 08:00:00', NULL),                   -- An  -> buoi sap toi
  (3,  5, 'cancelled', '2026-11-24 09:00:00', '2026-11-25 09:00:00'),  -- Binh da huy
  (2,  2, 'booked',    '2026-11-20 09:00:00', NULL);                   -- An  -> buoi da qua (lich su)
