-- --------------------------------------------------------
-- Host:                         127.0.0.1
-- Server version:               8.3.0 - MySQL Community Server - GPL
-- Server OS:                    Win64
-- HeidiSQL Version:             12.8.0.6908
-- --------------------------------------------------------

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET NAMES utf8 */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;


-- Dumping database structure for encoding-db
DROP DATABASE IF EXISTS `encoding-db`;
CREATE DATABASE IF NOT EXISTS `encoding-db` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci */ /*!80016 DEFAULT ENCRYPTION='N' */;
USE `encoding-db`;

-- Dumping structure for table encoding-db.audit_trail
DROP TABLE IF EXISTS `audit_trail`;
CREATE TABLE IF NOT EXISTS `audit_trail` (
  `id` int NOT NULL AUTO_INCREMENT,
  `userid` int DEFAULT NULL,
  `did` varchar(150) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `ref_table` varchar(50) COLLATE utf8mb4_general_ci DEFAULT NULL COMMENT 'voters, barangay',
  `ref_table_id` int DEFAULT NULL COMMENT 'row_id',
  `created_at` timestamp NULL DEFAULT (now()),
  `updated_at` timestamp NULL DEFAULT NULL ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `userid` (`userid`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- Dumping data for table encoding-db.audit_trail: ~0 rows (approximately)
DELETE FROM `audit_trail`;

-- Dumping structure for table encoding-db.barangay
DROP TABLE IF EXISTS `barangay`;
CREATE TABLE IF NOT EXISTS `barangay` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(50) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `population` int DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT (now()),
  `updated_at` timestamp NULL DEFAULT NULL ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `id` (`id`),
  KEY `name` (`name`)
) ENGINE=InnoDB AUTO_INCREMENT=28 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- Dumping data for table encoding-db.barangay: ~27 rows (approximately)
DELETE FROM `barangay`;
INSERT INTO `barangay` (`id`, `name`, `population`, `created_at`, `updated_at`) VALUES
	(1, 'Bubog', NULL, '2024-08-14 16:38:41', NULL),
	(2, 'Cabatangan', NULL, '2024-08-14 16:38:41', NULL),
	(3, 'Concepcion', NULL, '2024-08-14 16:38:41', NULL),
	(4, 'Dos Hermanas', NULL, '2024-08-14 16:38:41', NULL),
	(5, 'Efigenio Lizares', NULL, '2024-08-14 16:38:41', NULL),
	(6, 'Katilingban', NULL, '2024-08-14 16:38:41', NULL),
	(7, 'Matab-ang', NULL, '2024-08-14 16:38:41', NULL),
	(8, 'San Fernando', NULL, '2024-08-14 16:38:41', NULL),
	(9, 'Zone 1 (Poblacion)', NULL, '2024-08-14 16:38:41', NULL),
	(10, 'Zone 10 (Poblacion)', NULL, '2024-08-14 16:38:41', NULL),
	(11, 'Zone 11 (Poblacion)', NULL, '2024-08-14 16:38:41', NULL),
	(12, 'Zone 12 (Poblacion)', NULL, '2024-08-14 16:38:41', NULL),
	(13, 'Zone 12-A (Poblacion)', NULL, '2024-08-14 16:38:41', NULL),
	(14, 'Zone 14 (Poblacion)', NULL, '2024-08-14 16:38:41', NULL),
	(15, 'Zone 14-A (Poblacion)', NULL, '2024-08-14 16:38:41', NULL),
	(16, 'Zone 14-B (Poblacion)', NULL, '2024-08-14 16:38:41', NULL),
	(17, 'Zone 15 (Poblacion)', NULL, '2024-08-14 16:38:41', NULL),
	(18, 'Zone 16 (Poblacion)', NULL, '2024-08-14 16:38:41', NULL),
	(19, 'Zone 2 (Poblacion)', NULL, '2024-08-14 16:38:41', NULL),
	(20, 'Zone 3 (Poblacion)', NULL, '2024-08-14 16:38:41', NULL),
	(21, 'Zone 4 (Poblacion)', NULL, '2024-08-14 16:38:41', NULL),
	(22, 'Zone 4-A (Poblacion)', NULL, '2024-08-14 16:38:41', NULL),
	(23, 'Zone 5 (Poblacion)', NULL, '2024-08-14 16:38:41', NULL),
	(24, 'Zone 6 (Poblacion)', NULL, '2024-08-14 16:38:41', NULL),
	(25, 'Zone 7 (Poblacion)', NULL, '2024-08-14 16:38:41', NULL),
	(26, 'Zone 8 (Poblacion)', NULL, '2024-08-14 16:38:41', NULL),
	(27, 'Zone 9 (Poblacion)', NULL, '2024-08-14 16:38:41', NULL);

-- Dumping structure for table encoding-db.category
DROP TABLE IF EXISTS `category`;
CREATE TABLE IF NOT EXISTS `category` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(50) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT (now()),
  `updated_at` timestamp NULL DEFAULT NULL ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `name` (`name`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- Dumping data for table encoding-db.category: ~4 rows (approximately)
DELETE FROM `category`;
INSERT INTO `category` (`id`, `name`, `created_at`, `updated_at`) VALUES
	(1, 'Top Coordinator', '2024-08-14 16:35:33', NULL),
	(2, 'Coordinator', '2024-08-14 16:35:41', NULL),
	(3, 'Leader', '2024-08-14 16:35:48', NULL),
	(4, 'Member', '2024-08-14 16:35:53', NULL);

-- Dumping structure for table encoding-db.users
DROP TABLE IF EXISTS `users`;
CREATE TABLE IF NOT EXISTS `users` (
  `id` int NOT NULL AUTO_INCREMENT,
  `lastname` varchar(20) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `firstname` varchar(20) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `middle` varchar(2) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `level` int DEFAULT NULL COMMENT '0 - superadmin, 1 - admin, 2 - encoder',
  `username` varchar(10) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `password` text COLLATE utf8mb4_general_ci,
  `created_at` timestamp NULL DEFAULT (now()),
  `update_at` timestamp NULL DEFAULT NULL ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY `id` (`id`),
  KEY `username` (`username`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- Dumping data for table encoding-db.users: ~0 rows (approximately)
DELETE FROM `users`;

-- Dumping structure for table encoding-db.voters
DROP TABLE IF EXISTS `voters`;
CREATE TABLE IF NOT EXISTS `voters` (
  `id` int NOT NULL AUTO_INCREMENT,
  `firstname` varchar(20) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `lastname` varchar(20) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `middle` varchar(10) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
  `brgy` int DEFAULT NULL,
  `category` int DEFAULT NULL,
  `top` int DEFAULT NULL,
  `coordinator` int DEFAULT NULL,
  `leader` int DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT (now()),
  `updated_at` timestamp NULL DEFAULT NULL ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `id` (`id`),
  UNIQUE KEY `unique_lastname_firstname` (`firstname`,`lastname`) USING BTREE,
  KEY `brgy_category_top_coordinator_leader` (`brgy`,`category`,`top`,`coordinator`,`leader`)
) ENGINE=InnoDB AUTO_INCREMENT=25 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- Dumping data for table encoding-db.voters: ~17 rows (approximately)
DELETE FROM `voters`;
INSERT INTO `voters` (`id`, `firstname`, `lastname`, `middle`, `brgy`, `category`, `top`, `coordinator`, `leader`, `created_at`, `updated_at`) VALUES
	(1, 'Jose', 'Rizal', 'P', 3, 1, NULL, NULL, NULL, '2024-08-15 14:49:06', NULL),
	(2, 'Andress', 'Bonifacio', 'A', 3, 2, 1, NULL, NULL, '2024-08-15 14:49:44', NULL),
	(3, 'Juan', 'Luna', 'W', 3, 3, 1, 2, NULL, '2024-08-15 14:50:11', NULL),
	(4, 'Apolinario', 'Mabini', 'O', 3, 4, 1, 2, 3, '2024-08-15 14:50:44', NULL),
	(5, 'Camel', 'Toe', 'E', 3, 1, NULL, NULL, NULL, '2024-08-15 16:58:09', NULL),
	(6, 'Tarpo', 'Lano', 'Y', 1, 1, NULL, NULL, NULL, '2024-08-15 16:58:36', NULL),
	(8, 'Julius', 'Vistar', 'J', 3, 2, 1, NULL, NULL, '2024-08-17 16:58:01', NULL),
	(9, 'John Ramon', 'Laserna', 'L', 3, 3, 1, 8, NULL, '2024-08-17 17:05:42', NULL),
	(10, 'Joel', 'Bergola', 'M', 3, 3, 1, 8, NULL, '2024-08-17 17:05:42', NULL),
	(11, 'Brian Jay', 'Lumauag', 'A', 3, 4, 1, 8, 9, '2024-08-17 17:07:40', NULL),
	(12, 'Rex', 'Romero', 'M', 3, 4, 1, 8, 9, '2024-08-17 17:07:40', NULL),
	(13, 'Rodelin', 'Tolentino', 'A', 3, 4, 1, 8, 9, '2024-08-17 17:07:40', NULL),
	(14, 'Gyro', 'Madrona', 'A', 3, 4, 1, 8, 9, '2024-08-17 17:07:40', NULL),
	(15, 'Jayson John', 'Quintanilla', 'A', 3, 4, 1, 8, 9, '2024-08-17 17:07:40', NULL),
	(16, 'Gyro', 'Madron', 'A', 3, 4, 1, 8, 9, '2024-08-18 15:33:23', NULL),
	(17, 'Coordinator1', 'Coordinator1', NULL, 1, 2, 6, NULL, NULL, '2024-08-18 15:38:44', NULL),
	(18, 'Coordinator2', 'Coordinator2', NULL, 1, 2, 6, NULL, NULL, '2024-08-18 15:38:44', NULL),
	(19, 'Jonathan', 'Mandia', 'L', 3, 4, 1, 8, 9, '2024-08-18 15:45:22', NULL),
	(20, 'Helen', 'Trayco', NULL, 3, 4, 1, 8, 10, '2024-08-18 15:58:56', NULL),
	(21, 'Tarpo', 'Lin', NULL, 1, 2, 6, NULL, NULL, '2024-08-18 16:02:33', NULL),
	(22, 'Apo', 'Lakay', NULL, 1, 2, 6, NULL, NULL, '2024-08-18 16:10:03', NULL),
	(23, 'Member 1', 'Member 1', 'L', 1, 3, 6, 22, NULL, '2024-08-18 16:13:10', NULL),
	(24, 'Member 3', 'Member 3', 'L', 1, 3, 6, 17, NULL, '2024-08-18 16:14:50', NULL);

/*!40103 SET TIME_ZONE=IFNULL(@OLD_TIME_ZONE, 'system') */;
/*!40101 SET SQL_MODE=IFNULL(@OLD_SQL_MODE, '') */;
/*!40014 SET FOREIGN_KEY_CHECKS=IFNULL(@OLD_FOREIGN_KEY_CHECKS, 1) */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40111 SET SQL_NOTES=IFNULL(@OLD_SQL_NOTES, 1) */;
