-- --------------------------------------------------------
-- Host:                         127.0.0.1
-- Server version:               8.2.0 - MySQL Community Server - GPL
-- Server OS:                    Win64
-- HeidiSQL Version:             12.6.0.6765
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
  `action` varchar(50) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `did` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
  `ref_table` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL COMMENT 'voters, barangay',
  `ref_table_id` int DEFAULT NULL COMMENT 'row_id',
  `created_at` timestamp NULL DEFAULT (now()),
  `updated_at` timestamp NULL DEFAULT NULL ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `userid` (`userid`)
) ENGINE=InnoDB AUTO_INCREMENT=32 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- Dumping data for table encoding-db.audit_trail: ~23 rows (approximately)
DELETE FROM `audit_trail`;
INSERT INTO `audit_trail` (`id`, `userid`, `action`, `did`, `ref_table`, `ref_table_id`, `created_at`, `updated_at`) VALUES
	(1, 1, 'Encode', 'Encoded Jose Rizal as Top Coordinator on 2024-08-15 22:49:06', 'voters', 1, '2024-08-20 03:05:19', NULL),
	(2, 1, 'Encode', 'Encoded Andress Bonifacio as Coordinator on 2024-08-15 22:49:44', 'voters', 2, '2024-08-20 03:05:19', NULL),
	(3, 1, 'Encode', 'Encoded Juan Luna as Leader on 2024-08-15 22:50:11', 'voters', 3, '2024-08-20 03:05:19', NULL),
	(4, 1, 'Encode', 'Encoded Apolinario Mabini as Member on 2024-08-15 22:50:44', 'voters', 4, '2024-08-20 03:05:19', NULL),
	(5, 1, 'Encode', 'Encoded Camel Toe as Top Coordinator on 2024-08-16 00:58:09', 'voters', 5, '2024-08-20 03:05:19', NULL),
	(6, 1, 'Encode', 'Encoded Tarpo Lano as Top Coordinator on 2024-08-16 00:58:36', 'voters', 6, '2024-08-20 03:05:19', NULL),
	(7, 1, 'Encode', 'Encoded Julius Vistar as Coordinator on 2024-08-18 00:58:01', 'voters', 8, '2024-08-20 03:05:19', NULL),
	(8, 1, 'Encode', 'Encoded John Ramon Laserna as Leader on 2024-08-18 01:05:42', 'voters', 9, '2024-08-20 03:05:19', NULL),
	(9, 1, 'Encode', 'Encoded Joel Bergola as Leader on 2024-08-18 01:05:42', 'voters', 10, '2024-08-20 03:05:19', NULL),
	(10, 1, 'Encode', 'Encoded Brian Jay Lumauag as Member on 2024-08-18 01:07:40', 'voters', 11, '2024-08-20 03:05:19', NULL),
	(11, 1, 'Encode', 'Encoded Rex Romero as Member on 2024-08-18 01:07:40', 'voters', 12, '2024-08-20 03:05:19', NULL),
	(12, 1, 'Encode', 'Encoded Rodelin Tolentino as Member on 2024-08-18 01:07:40', 'voters', 13, '2024-08-20 03:05:19', NULL),
	(13, 1, 'Encode', 'Encoded Gyro Madrona as Member on 2024-08-18 01:07:40', 'voters', 14, '2024-08-20 03:05:19', NULL),
	(14, 1, 'Encode', 'Encoded Jayson John Quintanilla as Member on 2024-08-18 01:07:40', 'voters', 15, '2024-08-20 03:05:19', NULL),
	(15, 1, 'Encode', 'Encoded Gyro Madron as Member on 2024-08-18 23:33:23', 'voters', 16, '2024-08-20 03:05:19', NULL),
	(16, 1, 'Encode', 'Encoded Coordinator1 Coordinator1 as Coordinator on 2024-08-18 23:38:44', 'voters', 17, '2024-08-20 03:05:19', NULL),
	(17, 1, 'Encode', 'Encoded Coordinator2 Coordinator2 as Coordinator on 2024-08-18 23:38:44', 'voters', 18, '2024-08-20 03:05:19', NULL),
	(18, 1, 'Encode', 'Encoded Jonathan Mandia as Member on 2024-08-18 23:45:22', 'voters', 19, '2024-08-20 03:05:19', NULL),
	(19, 1, 'Encode', 'Encoded Helen Trayco as Member on 2024-08-18 23:58:56', 'voters', 20, '2024-08-20 03:05:19', NULL),
	(20, 1, 'Encode', 'Encoded Tarpo Lin as Coordinator on 2024-08-19 00:02:33', 'voters', 21, '2024-08-20 03:05:19', NULL),
	(21, 1, 'Encode', 'Encoded Apo Lakay as Coordinator on 2024-08-19 00:10:03', 'voters', 22, '2024-08-20 03:05:19', NULL),
	(22, 1, 'Encode', 'Encoded Member 1 Member 1 as Leader on 2024-08-19 00:13:10', 'voters', 23, '2024-08-20 03:05:19', NULL),
	(23, 1, 'Encode', 'Encoded Member 3 Member 3 as Leader on 2024-08-19 00:14:50', 'voters', 24, '2024-08-20 03:05:19', NULL);

-- Dumping structure for table encoding-db.barangay
DROP TABLE IF EXISTS `barangay`;
CREATE TABLE IF NOT EXISTS `barangay` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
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
	(1, 'Bubog', 615, '2024-08-14 16:38:41', '2024-08-20 03:11:19'),
	(2, 'Cabatangan', 730, '2024-08-14 16:38:41', '2024-08-20 03:11:19'),
	(3, 'Concepcion', 307, '2024-08-14 16:38:41', '2024-08-20 03:11:19'),
	(4, 'Dos Hermanas', 444, '2024-08-14 16:38:41', '2024-08-20 03:11:19'),
	(5, 'Efigenio Lizares', 1098, '2024-08-14 16:38:41', '2024-08-20 03:11:19'),
	(6, 'Katilingban', 1358, '2024-08-14 16:38:41', '2024-08-20 03:11:19'),
	(7, 'Matab-ang', 696, '2024-08-14 16:38:41', '2024-08-20 03:11:19'),
	(8, 'San Fernando', 505, '2024-08-14 16:38:41', '2024-08-20 03:11:19'),
	(9, 'Zone 1 (Poblacion)', 240, '2024-08-14 16:38:41', '2024-08-20 03:11:19'),
	(10, 'Zone 10 (Poblacion)', 786, '2024-08-14 16:38:41', '2024-08-20 03:11:19'),
	(11, 'Zone 11 (Poblacion)', 409, '2024-08-14 16:38:41', '2024-08-20 03:11:19'),
	(12, 'Zone 12 (Poblacion)', 788, '2024-08-14 16:38:41', '2024-08-20 03:11:19'),
	(13, 'Zone 12-A (Poblacion)', 1213, '2024-08-14 16:38:41', '2024-08-20 03:11:19'),
	(14, 'Zone 14 (Poblacion)', 897, '2024-08-14 16:38:41', '2024-08-20 03:11:19'),
	(15, 'Zone 14-A (Poblacion)', 650, '2024-08-14 16:38:41', '2024-08-20 03:11:19'),
	(16, 'Zone 14-B (Poblacion)', 358, '2024-08-14 16:38:41', '2024-08-20 03:11:19'),
	(17, 'Zone 15 (Poblacion)', 940, '2024-08-14 16:38:41', '2024-08-20 03:11:19'),
	(18, 'Zone 16 (Poblacion)', 826, '2024-08-14 16:38:41', '2024-08-20 03:11:19'),
	(19, 'Zone 2 (Poblacion)', 1109, '2024-08-14 16:38:41', '2024-08-20 03:11:19'),
	(20, 'Zone 3 (Poblacion)', 267, '2024-08-14 16:38:41', '2024-08-20 03:11:19'),
	(21, 'Zone 4 (Poblacion)', 411, '2024-08-14 16:38:41', '2024-08-20 03:11:19'),
	(22, 'Zone 4-A (Poblacion)', 1052, '2024-08-14 16:38:41', '2024-08-20 03:11:19'),
	(23, 'Zone 5 (Poblacion)', 1227, '2024-08-14 16:38:41', '2024-08-20 03:11:19'),
	(24, 'Zone 6 (Poblacion)', 1477, '2024-08-14 16:38:41', '2024-08-20 03:11:19'),
	(25, 'Zone 7 (Poblacion)', 905, '2024-08-14 16:38:41', '2024-08-20 03:11:19'),
	(26, 'Zone 8 (Poblacion)', 1195, '2024-08-14 16:38:41', '2024-08-20 03:11:19'),
	(27, 'Zone 9 (Poblacion)', 457, '2024-08-14 16:38:41', '2024-08-20 03:11:19');

-- Dumping structure for table encoding-db.category
DROP TABLE IF EXISTS `category`;
CREATE TABLE IF NOT EXISTS `category` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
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

-- Dumping structure for table encoding-db.voters
DROP TABLE IF EXISTS `voters`;
CREATE TABLE IF NOT EXISTS `voters` (
  `id` int NOT NULL AUTO_INCREMENT,
  `firstname` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
  `lastname` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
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
) ENGINE=InnoDB AUTO_INCREMENT=26 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- Dumping data for table encoding-db.voters: ~24 rows (approximately)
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
	(24, 'Member 3', 'Member 3', 'L', 1, 3, 6, 17, NULL, '2024-08-18 16:14:50', NULL),
	(25, 'Riza', 'Malaga', NULL, 2, 1, NULL, NULL, NULL, '2024-08-20 08:12:24', NULL);

/*!40103 SET TIME_ZONE=IFNULL(@OLD_TIME_ZONE, 'system') */;
/*!40101 SET SQL_MODE=IFNULL(@OLD_SQL_MODE, '') */;
/*!40014 SET FOREIGN_KEY_CHECKS=IFNULL(@OLD_FOREIGN_KEY_CHECKS, 1) */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40111 SET SQL_NOTES=IFNULL(@OLD_SQL_NOTES, 1) */;
