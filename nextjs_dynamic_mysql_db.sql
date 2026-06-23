-- Create and select the database
CREATE DATABASE IF NOT EXISTS `next_dynamic_mysql`;
USE `next_dynamic_mysql`;

-- Create admins table
CREATE TABLE `admins` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `name` varchar(100) NOT NULL,
  `email` varchar(100) NOT NULL,
  `password` varchar(255) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 AUTO_INCREMENT=3;

-- Insert admin data
INSERT INTO `admins` (`id`, `name`, `email`, `password`, `created_at`) VALUES
(1, 'Super Admin Boss', 'admin@gmail.com', 'admin123', '2026-06-23 05:55:26');


-- Create users table
CREATE TABLE `users` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `name` varchar(100) NOT NULL,
  `email` varchar(100) NOT NULL,
  `password` varchar(255) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 AUTO_INCREMENT=13;

-- Insert user data
INSERT INTO `users` (`id`, `name`, `email`, `password`, `created_at`) VALUES
(1, 'Raj Prajapati', 'raj@gmail.com', 'raj123', '2026-06-23 05:55:26'),
(2, 'Pramit Patel', 'pramit@gmail.com', 'passwprd2', '2026-06-23 05:55:26'),
(3, 'Aditya Kumar', 'aditya.kumar@example.com', 'password3', '2026-06-23 05:55:26'),
(4, 'Reyansh Singh', 'reyanash.singh@example.com', 'password4', '2026-06-23 05:55:26'),
(5, 'Arjun Joshi', 'arjun.joshi@example.com', 'password5', '2026-06-23 05:55:26'),
(6, 'Ishaan Verma', 'ishaan.verma@example.com', 'password6', '2026-06-23 05:55:26'),
(7, 'Sai Reddy', 'sai.reddy@example.com', 'password7', '2026-06-23 05:55:26'),
(8, 'Karan Malhotra', 'karan.malhotra@example.com', 'password8', '2026-06-23 05:55:26');
