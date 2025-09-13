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
CREATE DATABASE IF NOT EXISTS `encoding-db` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci */ /*!80016 DEFAULT ENCRYPTION='N' */;
USE `encoding-db`;

-- Dumping structure for table encoding-db.audit_trail
CREATE TABLE IF NOT EXISTS `audit_trail` (
  `id` int NOT NULL AUTO_INCREMENT,
  `userid` int DEFAULT NULL,
  `action` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
  `did` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
  `ref_table` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL COMMENT 'voters, barangay',
  `ref_table_id` int DEFAULT NULL COMMENT 'row_id',
  `created_at` timestamp NULL DEFAULT (now()),
  `updated_at` timestamp NULL DEFAULT NULL ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `userid` (`userid`)
) ENGINE=InnoDB AUTO_INCREMENT=76 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- Dumping data for table encoding-db.audit_trail: ~66 rows (approximately)
DELETE FROM `audit_trail`;
INSERT INTO `audit_trail` (`id`, `userid`, `action`, `did`, `ref_table`, `ref_table_id`, `created_at`, `updated_at`) VALUES
	(1, 3, 'Import', 'Imported Andres Del Rosario on ', 'voters', 43, '2024-10-15 10:45:47', NULL),
	(2, 3, 'Import', 'Imported Andres Salvador on ', 'voters', 29, '2024-10-15 10:45:47', NULL),
	(3, 3, 'Import', 'Imported Antonio Bautista on ', 'voters', 14, '2024-10-15 10:45:47', NULL),
	(4, 3, 'Import', 'Imported Antonio Castillo on ', 'voters', 3, '2024-10-15 10:45:47', NULL),
	(5, 3, 'Import', 'Imported Carlos Castillo on ', 'voters', 26, '2024-10-15 10:45:47', NULL),
	(6, 3, 'Import', 'Imported Carlos Del Rosario on ', 'voters', 47, '2024-10-15 10:45:47', NULL),
	(7, 3, 'Import', 'Imported Emilio Del Rosario on ', 'voters', 46, '2024-10-15 10:45:47', NULL),
	(8, 3, 'Import', 'Imported Filipinas Fernandez on ', 'voters', 42, '2024-10-15 10:45:47', NULL),
	(9, 3, 'Import', 'Imported Filipinas Mendoza on ', 'voters', 8, '2024-10-15 10:45:47', NULL),
	(10, 3, 'Import', 'Imported Gabriel Cruz on ', 'voters', 13, '2024-10-15 10:45:47', NULL),
	(11, 3, 'Import', 'Imported Gabriel De Leon on ', 'voters', 2, '2024-10-15 10:45:47', NULL),
	(12, 3, 'Import', 'Imported Gabriel Flores on ', 'voters', 28, '2024-10-15 10:45:47', NULL),
	(13, 3, 'Import', 'Imported Isabel Castillo on ', 'voters', 25, '2024-10-15 10:45:47', NULL),
	(14, 3, 'Import', 'Imported Isabel Fernandez on ', 'voters', 1, '2024-10-15 10:45:47', NULL),
	(15, 3, 'Import', 'Imported Isabel Pascual on ', 'voters', 10, '2024-10-15 10:45:47', NULL),
	(16, 3, 'Import', 'Imported Isabel Reyes on ', 'voters', 35, '2024-10-15 10:45:47', NULL),
	(17, 3, 'Import', 'Imported Jose Castillo on ', 'voters', 33, '2024-10-15 10:45:47', NULL),
	(18, 3, 'Import', 'Imported Juan Aquino on ', 'voters', 34, '2024-10-15 10:45:47', NULL),
	(19, 3, 'Import', 'Imported Juan Castillo on ', 'voters', 9, '2024-10-15 10:45:47', NULL),
	(20, 3, 'Import', 'Imported Juan Del Rosario on ', 'voters', 31, '2024-10-15 10:45:47', NULL),
	(21, 3, 'Import', 'Imported Juan Marquez on ', 'voters', 44, '2024-10-15 10:45:47', NULL),
	(22, 3, 'Import', 'Imported Juan Pascual on ', 'voters', 15, '2024-10-15 10:45:47', NULL),
	(23, 3, 'Import', 'Imported Lorenzo Del Rosario on ', 'voters', 4, '2024-10-15 10:45:47', NULL),
	(24, 3, 'Import', 'Imported Luz De Leon on ', 'voters', 23, '2024-10-15 10:45:47', NULL),
	(25, 3, 'Import', 'Imported Luz Del Rosario on ', 'voters', 39, '2024-10-15 10:45:47', NULL),
	(26, 3, 'Import', 'Imported Luz Fernandez on ', 'voters', 27, '2024-10-15 10:45:47', NULL),
	(27, 3, 'Import', 'Imported Luz Flores on ', 'voters', 32, '2024-10-15 10:45:47', NULL),
	(28, 3, 'Import', 'Imported Luz Garcia on ', 'voters', 41, '2024-10-15 10:45:47', NULL),
	(29, 3, 'Import', 'Imported Luz Marquez on ', 'voters', 12, '2024-10-15 10:45:47', NULL),
	(30, 3, 'Import', 'Imported Luz Reyes on ', 'voters', 30, '2024-10-15 10:45:47', NULL),
	(31, 3, 'Import', 'Imported Maria Bautista on ', 'voters', 36, '2024-10-15 10:45:47', NULL),
	(32, 3, 'Import', 'Imported Maria Castillo on ', 'voters', 6, '2024-10-15 10:45:47', NULL),
	(33, 3, 'Import', 'Imported Maria Reyes on ', 'voters', 45, '2024-10-15 10:45:47', NULL),
	(34, 3, 'Import', 'Imported Narcisa Marquez on ', 'voters', 5, '2024-10-15 10:45:47', NULL),
	(35, 3, 'Import', 'Imported Narcisa Rivera on ', 'voters', 18, '2024-10-15 10:45:47', NULL),
	(36, 3, 'Import', 'Imported Nena Rivera on ', 'voters', 19, '2024-10-15 10:45:47', NULL),
	(37, 3, 'Import', 'Imported Nena Torres on ', 'voters', 17, '2024-10-15 10:45:47', NULL),
	(38, 3, 'Import', 'Imported Pilar Pascual on ', 'voters', 16, '2024-10-15 10:45:47', NULL),
	(39, 3, 'Import', 'Imported Ramon Gonzales on ', 'voters', 38, '2024-10-15 10:45:47', NULL),
	(40, 3, 'Import', 'Imported Ramon Marquez on ', 'voters', 11, '2024-10-15 10:45:47', NULL),
	(41, 3, 'Import', 'Imported Rizalina Cruz on ', 'voters', 7, '2024-10-15 10:45:47', NULL),
	(42, 3, 'Import', 'Imported Rizalina Marquez on ', 'voters', 20, '2024-10-15 10:45:47', NULL),
	(43, 3, 'Import', 'Imported Rizalina Pascual on ', 'voters', 40, '2024-10-15 10:45:47', NULL),
	(44, 3, 'Import', 'Imported Rizalina Villanueva on ', 'voters', 22, '2024-10-15 10:45:47', NULL),
	(45, 3, 'Import', 'Imported Teodoro Domingo on ', 'voters', 37, '2024-10-15 10:45:47', NULL),
	(46, 3, 'Import', 'Imported Vicente Fernandez on ', 'voters', 24, '2024-10-15 10:45:47', NULL),
	(47, 3, 'Import', 'Imported Vicente Pascual on ', 'voters', 21, '2024-10-15 10:45:47', NULL),
	(48, 1, 'Assign', 'Assign Antonio Bautista as Top Coordinator on ', 'voters', 14, '2024-10-15 10:46:18', NULL),
	(49, 1, 'Assign', 'Assign Andres Del Rosario as Coordinator on ', 'voters', 43, '2024-10-15 10:46:39', NULL),
	(50, 1, 'Assign', 'Assign Isabel Fernandez as Coordinator on ', 'voters', 1, '2024-10-15 10:46:39', NULL),
	(51, 1, 'Assign', 'Assign Filipinas Fernandez as Family Leader on ', 'voters', 42, '2024-10-15 10:46:54', NULL),
	(52, 1, 'Assign', 'Assign Juan Castillo as Family Leader on ', 'voters', 9, '2024-10-15 10:48:32', NULL),
	(53, 1, 'Assign', 'Assign Isabel Castillo as Member on ', 'voters', 25, '2024-10-15 10:48:55', NULL),
	(54, 1, 'Encode', 'Encoded Isabel Castillo as Member on ', 'voters', 25, '2024-10-15 10:51:20', NULL),
	(55, 1, 'Encode', 'Encoded John Doe as Member on ', 'voters', 51, '2024-10-15 10:51:20', NULL),
	(56, 1, 'Encode', 'Encoded Jackie Chan as Member on ', 'voters', 53, '2024-10-15 10:56:50', NULL),
	(57, 1, 'Encode', 'Encoded Julius Vistar as Member on ', 'voters', 54, '2024-10-15 10:59:45', NULL),
	(60, 2, 'Encode', 'Encoded Jackie Chan as Member but marked as duplicate on', 'duplicate', 53, '2024-10-15 11:08:30', NULL),
	(61, 4, 'Assign', 'Assign Luz Garcia as Top Coordinator on ', 'voters', 41, '2024-10-15 18:27:04', NULL),
	(62, 4, 'Assign', 'Assign Narcisa Marquez as Coordinator on ', 'voters', 5, '2024-10-15 18:27:18', NULL),
	(63, 4, 'Assign', 'Assign Rizalina Marquez as Family Leader on ', 'voters', 20, '2024-10-15 18:27:32', NULL),
	(64, 4, 'Assign', 'Assign Rizalina Pascual as Member on ', 'voters', 40, '2024-10-15 18:28:32', NULL),
	(65, 4, 'Encode', 'Encoded Jackie Chan as Member on ', 'voters', 53, '2024-10-15 18:29:48', NULL),
	(66, 4, 'Encode', 'Encoded Sakie Tyan as Member on ', 'voters', 55, '2024-10-15 18:29:48', NULL),
	(67, 4, 'Encode', 'Encoded Flores Mayo as Member on ', 'voters', 57, '2024-10-15 18:32:03', NULL),
	(68, 4, 'Encode', 'Encoded Jackie Chan as Member on ', 'voters', 53, '2024-10-15 18:32:03', NULL),
	(69, 4, 'Encode', 'Encoded Jackie Chan as Member but marked as duplicate on', 'duplicate', 53, '2024-10-15 18:44:23', NULL),
	(70, 4, 'Encode', 'Encoded Rosil Castillo as Member on ', 'voters', 66, '2024-10-15 18:48:18', NULL),
	(71, 4, 'Encode', 'Encoded Isabel Castillo as Member but marked as duplicate on', 'duplicate', 25, '2024-10-15 18:48:18', NULL),
	(72, 4, 'Assign', 'Assign Pilar Pascual as Top Coordinator on ', 'voters', 16, '2024-10-15 19:14:32', NULL),
	(73, 4, 'Assign', 'Assign Vicente Pascual as Coordinator on ', 'voters', 21, '2024-10-15 19:14:48', NULL),
	(74, 4, 'Accept', 'Resolved the multiple entry data of voter Isabel Castillo on', 'duplicate', 25, '2024-10-15 20:03:49', NULL),
	(75, 4, 'Accept', 'Resolved the multiple entry data of voter Jackie Chan on', 'duplicate', 53, '2024-10-15 20:05:56', NULL);

-- Dumping structure for table encoding-db.barangay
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

-- Dumping structure for table encoding-db.bu_entry
CREATE TABLE IF NOT EXISTS `bu_entry` (
  `id` int NOT NULL AUTO_INCREMENT,
  `firstname` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
  `lastname` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
  `middle` varchar(10) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
  `dob` date DEFAULT NULL,
  `precinct` varchar(10) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
  `brgy` int DEFAULT NULL,
  `category` int DEFAULT NULL,
  `top` int DEFAULT NULL,
  `coordinator` int DEFAULT NULL,
  `leader` int DEFAULT NULL,
  `assigned` int DEFAULT '0',
  `userid` int DEFAULT '0',
  `created_at` timestamp NULL DEFAULT (now()),
  `updated_at` timestamp NULL DEFAULT NULL ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`) USING BTREE,
  UNIQUE KEY `id` (`id`) USING BTREE,
  KEY `brgy_category_top_coordinator_leader` (`brgy`,`category`,`top`,`coordinator`,`leader`) USING BTREE
) ENGINE=InnoDB AUTO_INCREMENT=57 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci ROW_FORMAT=DYNAMIC;

-- Dumping data for table encoding-db.bu_entry: ~2 rows (approximately)
DELETE FROM `bu_entry`;
INSERT INTO `bu_entry` (`id`, `firstname`, `lastname`, `middle`, `dob`, `precinct`, `brgy`, `category`, `top`, `coordinator`, `leader`, `assigned`, `userid`, `created_at`, `updated_at`) VALUES
	(55, 'Isabel', 'Castillo', 'W', '1996-01-19', '53', 7, 4, 14, 43, 42, 0, 1, '2024-10-15 20:03:49', NULL),
	(56, 'Jackie', 'Chan', 'U', '2024-10-01', '123', 7, 4, 14, 1, 9, 0, 1, '2024-10-15 20:05:56', NULL);

-- Dumping structure for table encoding-db.category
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

-- Dumping structure for table encoding-db.duplicate
CREATE TABLE IF NOT EXISTS `duplicate` (
  `id` int NOT NULL AUTO_INCREMENT,
  `ref_id` int DEFAULT NULL,
  `firstname` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
  `lastname` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
  `middle` varchar(10) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
  `dob` date DEFAULT NULL,
  `precinct` varchar(10) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
  `brgy` int DEFAULT NULL,
  `category` int DEFAULT NULL,
  `top` int DEFAULT NULL,
  `coordinator` int DEFAULT NULL,
  `leader` int DEFAULT NULL,
  `status` int DEFAULT '0' COMMENT '0 default, 1 accepted, 2 denied, 3 canceled',
  `userid` int DEFAULT '0',
  `created_at` timestamp NULL DEFAULT (now()),
  `updated_at` timestamp NULL DEFAULT NULL ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`) USING BTREE,
  UNIQUE KEY `id` (`id`) USING BTREE,
  KEY `brgy_category_top_coordinator_leader` (`brgy`,`category`,`top`,`coordinator`,`leader`) USING BTREE,
  KEY `ref_id` (`ref_id`)
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci ROW_FORMAT=DYNAMIC;

-- Dumping data for table encoding-db.duplicate: ~3 rows (approximately)
DELETE FROM `duplicate`;
INSERT INTO `duplicate` (`id`, `ref_id`, `firstname`, `lastname`, `middle`, `dob`, `precinct`, `brgy`, `category`, `top`, `coordinator`, `leader`, `status`, `userid`, `created_at`, `updated_at`) VALUES
	(1, 53, 'Jackie', 'Chan', 'U', '2024-10-01', '123', 7, 4, 14, 43, 42, 1, 2, '2024-10-15 11:08:30', '2024-10-15 20:05:56'),
	(6, 53, 'Jackie', 'Chan', 'U', '2024-10-01', '123', 7, 4, 14, 43, 42, 1, 4, '2024-10-15 18:44:23', '2024-10-15 20:05:56'),
	(7, 25, 'Isabel', 'Castillo', 'W', '1996-01-19', '53', 7, 4, 14, 1, 9, 1, 4, '2024-10-15 18:48:18', '2024-10-15 20:08:09');

-- Dumping structure for table encoding-db.failed_jobs
CREATE TABLE IF NOT EXISTS `failed_jobs` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `uuid` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `connection` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `queue` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `payload` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `exception` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `failed_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `failed_jobs_uuid_unique` (`uuid`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dumping data for table encoding-db.failed_jobs: ~0 rows (approximately)
DELETE FROM `failed_jobs`;

-- Dumping structure for table encoding-db.migrations
CREATE TABLE IF NOT EXISTS `migrations` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
  `migration` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `batch` int NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dumping data for table encoding-db.migrations: ~4 rows (approximately)
DELETE FROM `migrations`;
INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES
	(1, '2014_10_12_000000_create_users_table', 1),
	(2, '2014_10_12_100000_create_password_reset_tokens_table', 1),
	(3, '2019_08_19_000000_create_failed_jobs_table', 1),
	(4, '2019_12_14_000001_create_personal_access_tokens_table', 1);

-- Dumping structure for table encoding-db.password_reset_tokens
CREATE TABLE IF NOT EXISTS `password_reset_tokens` (
  `email` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `token` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dumping data for table encoding-db.password_reset_tokens: ~0 rows (approximately)
DELETE FROM `password_reset_tokens`;

-- Dumping structure for table encoding-db.personal_access_tokens
CREATE TABLE IF NOT EXISTS `personal_access_tokens` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `tokenable_type` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `tokenable_id` bigint unsigned NOT NULL,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `token` varchar(64) COLLATE utf8mb4_unicode_ci NOT NULL,
  `abilities` text COLLATE utf8mb4_unicode_ci,
  `last_used_at` timestamp NULL DEFAULT NULL,
  `expires_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `personal_access_tokens_token_unique` (`token`),
  KEY `personal_access_tokens_tokenable_type_tokenable_id_index` (`tokenable_type`,`tokenable_id`)
) ENGINE=InnoDB AUTO_INCREMENT=129 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dumping data for table encoding-db.personal_access_tokens: ~109 rows (approximately)
DELETE FROM `personal_access_tokens`;
INSERT INTO `personal_access_tokens` (`id`, `tokenable_type`, `tokenable_id`, `name`, `token`, `abilities`, `last_used_at`, `expires_at`, `created_at`, `updated_at`) VALUES
	(1, 'App\\Models\\User', 1, 'api-token', '825f16d637e337a789952d4a72de3662a030374c9c5b29ea4d5d2411aa80a70f', '["*"]', NULL, NULL, '2024-08-20 06:44:52', '2024-08-20 06:44:52'),
	(2, 'App\\Models\\User', 2, 'api-token', '6fb8cb2920bafb04874dc73a09bd2cabe523518b1ab7b6f8d1cf87822dba6e38', '["*"]', NULL, NULL, '2024-08-20 06:59:55', '2024-08-20 06:59:55'),
	(3, 'App\\Models\\User', 2, 'api-token', '5c03e11a3611e7c945023f4e8548f0742ea8efe94ad30fb9cb26367dc1fb97e8', '["*"]', '2024-08-20 07:25:15', NULL, '2024-08-20 07:05:10', '2024-08-20 07:25:15'),
	(4, 'App\\Models\\User', 1, 'api-token', '50d19a13a5246461d22790a6c9c41c06d5b0365a95ae42d3bf51590e2988a60a', '["*"]', '2024-08-20 07:26:22', NULL, '2024-08-20 07:25:49', '2024-08-20 07:26:22'),
	(5, 'App\\Models\\User', 2, 'api-token', '610ea548e456fb09cf7bafa6c91cdc025722bde68fcfefe3af85c70e667e393f', '["*"]', '2024-08-20 08:14:15', NULL, '2024-08-20 07:26:36', '2024-08-20 08:14:15'),
	(6, 'App\\Models\\User', 2, 'api-token', '3c46008e0525ab240cf02198d393cffa9eae409dffdec48415c3b834ce3214ce', '["*"]', '2024-08-21 01:01:49', NULL, '2024-08-21 00:56:46', '2024-08-21 01:01:49'),
	(7, 'App\\Models\\User', 2, 'api-token', '6e9c3d645ff75cbb797c2e375a46b3010e476cd70661754a9f3fe02295ace7ee', '["*"]', '2024-08-21 02:48:48', NULL, '2024-08-21 02:26:24', '2024-08-21 02:48:48'),
	(8, 'App\\Models\\User', 2, 'api-token', '7921b544ebf300daa1b7e67ac1d0320dcfe22cf15031718bb1f64f6e0d48e738', '["*"]', NULL, NULL, '2024-08-24 06:09:27', '2024-08-24 06:09:27'),
	(9, 'App\\Models\\User', 3, 'api-token', '24844fcb4f584e4411f2e53dd32bf9222f7cc9cfe6a39b849e702a8f6acdc20a', '["*"]', NULL, NULL, '2024-08-24 06:16:48', '2024-08-24 06:16:48'),
	(10, 'App\\Models\\User', 1, 'api-token', 'd13eedf0371676115a9d383a2ed4f903100cf14b99a63e295a124b1644431dcf', '["*"]', NULL, NULL, '2024-08-24 06:16:57', '2024-08-24 06:16:57'),
	(11, 'App\\Models\\User', 3, 'api-token', '0d585db5da4c541806e33101b372dcbc21b5df3ce8de3323d98a943432a24657', '["*"]', NULL, NULL, '2024-08-24 06:17:09', '2024-08-24 06:17:09'),
	(12, 'App\\Models\\User', 3, 'api-token', '55624e6de4f16dba06e8fb3648584aedae90c412bfdb2c929cb6d646bbf38219', '["*"]', NULL, NULL, '2024-08-24 06:24:14', '2024-08-24 06:24:14'),
	(13, 'App\\Models\\User', 3, 'api-token', 'ef9f3f8ddfb12077e959bade1dfc75b2883d46a09003cc5e77a23b861f0060f1', '["*"]', NULL, NULL, '2024-08-24 06:26:11', '2024-08-24 06:26:11'),
	(14, 'App\\Models\\User', 2, 'api-token', 'ebe762f76508c14977466b8f5cba8ef94172f3ac755fb2c3f66bbf2411a98ea0', '["*"]', '2024-08-24 06:27:05', NULL, '2024-08-24 06:26:57', '2024-08-24 06:27:05'),
	(15, 'App\\Models\\User', 3, 'api-token', '12c16c41261386d8e5d2131ec8e127e5e51322126db6cc17379b522f13cebf23', '["*"]', NULL, NULL, '2024-08-24 06:27:18', '2024-08-24 06:27:18'),
	(16, 'App\\Models\\User', 1, 'api-token', '623d0f14990bbf3c77fcaef3612e129a799a5386d8b2164814f680304a1d1dc9', '["*"]', '2024-08-24 06:29:18', NULL, '2024-08-24 06:29:15', '2024-08-24 06:29:18'),
	(17, 'App\\Models\\User', 3, 'api-token', '7aa2bdf9f465d059f2209adea345aad54b40a5c45a4d5f3dc87e1e8b315d6a24', '["*"]', NULL, NULL, '2024-08-24 06:30:07', '2024-08-24 06:30:07'),
	(18, 'App\\Models\\User', 3, 'api-token', '586e96cb7b6c5caba4f3140b35642701e60ee75fc8a1c438b2694c9c64b01226', '["*"]', NULL, NULL, '2024-09-12 06:27:29', '2024-09-12 06:27:29'),
	(19, 'App\\Models\\User', 3, 'api-token', '64200ef2ef36c408d8421742ee2441c9a167cc7cdf66170b67b5e7c0b22d5abe', '["*"]', NULL, NULL, '2024-09-12 07:27:36', '2024-09-12 07:27:36'),
	(20, 'App\\Models\\User', 3, 'api-token', 'c34550d1b82344ba59c9138e8a21a0929acd64bea51f3989b725890af8b4f0a6', '["*"]', NULL, NULL, '2024-09-12 07:34:03', '2024-09-12 07:34:03'),
	(21, 'App\\Models\\User', 1, 'api-token', '2d5567a79507005f0311aa0b8e2f4aa1dbb158ac6c114b3092733081ede15cbb', '["*"]', '2024-09-12 07:37:39', NULL, '2024-09-12 07:36:20', '2024-09-12 07:37:39'),
	(22, 'App\\Models\\User', 3, 'api-token', '2253d2c6735f5c9ef9b5c3ac775d57f1872ffe5b5e4bdc2e5a7464b23ec487ac', '["*"]', NULL, NULL, '2024-09-12 07:37:43', '2024-09-12 07:37:43'),
	(23, 'App\\Models\\User', 3, 'api-token', '66df29fa5f4e6d0ee3056700765c4aee17618fb6ea09cf250411a29e7fa91b0a', '["*"]', NULL, NULL, '2024-09-12 07:44:54', '2024-09-12 07:44:54'),
	(24, 'App\\Models\\User', 3, 'api-token', '456d12761a2b7f016001e518661f9fc969b6b4db999fb75ed513f747f9e5bc60', '["*"]', NULL, NULL, '2024-09-12 18:39:23', '2024-09-12 18:39:23'),
	(25, 'App\\Models\\User', 1, 'api-token', 'ee3ddd0831ae936812a6815167caa6a6562de48fb1ad14c54e1338d048af7c37', '["*"]', '2024-09-12 18:56:10', NULL, '2024-09-12 18:53:34', '2024-09-12 18:56:10'),
	(26, 'App\\Models\\User', 3, 'api-token', '02d616ba5763d79b7e1604be808caf208711ef2c46108a74fa462c246d98d70c', '["*"]', NULL, NULL, '2024-09-12 18:56:25', '2024-09-12 18:56:25'),
	(27, 'App\\Models\\User', 1, 'api-token', 'd98b53d1c8fba4dfae4f87a1f6207405566fb0ca8af3c661bfb9e002fed5dcda', '["*"]', '2024-09-12 20:22:29', NULL, '2024-09-12 20:20:06', '2024-09-12 20:22:29'),
	(28, 'App\\Models\\User', 3, 'api-token', '4201a09629500cf372d817371809b8948b7f57fcf3351320822c851737b29cd0', '["*"]', NULL, NULL, '2024-09-12 20:23:03', '2024-09-12 20:23:03'),
	(29, 'App\\Models\\User', 1, 'api-token', 'e9641d2dabea3b255640c623fe7bd04480a2f36405e52c449c6474feca2dc636', '["*"]', '2024-09-12 21:56:06', NULL, '2024-09-12 21:34:58', '2024-09-12 21:56:06'),
	(30, 'App\\Models\\User', 3, 'api-token', '674cfc08c50cf65c4d9796fbc10404a6288924bbf51f20ed71415c9248ac0574', '["*"]', '2024-10-14 17:09:32', NULL, '2024-09-12 21:56:13', '2024-10-14 17:09:32'),
	(31, 'App\\Models\\User', 1, 'api-token', 'dd471995790733714506f97f8dde39d68b092d8c5691b4398a02e3145fd6e77d', '["*"]', '2024-09-12 23:54:38', NULL, '2024-09-12 23:38:33', '2024-09-12 23:54:38'),
	(32, 'App\\Models\\User', 1, 'api-token', 'e2d7713db5df4d91fd025e28e11a8892cbe0cfbcf0a392a22a2443009ad310ef', '["*"]', '2024-09-12 23:55:47', NULL, '2024-09-12 23:55:01', '2024-09-12 23:55:47'),
	(33, 'App\\Models\\User', 3, 'api-token', 'f1584dd8b51aa03f3fea2b0a9bbae14bcb9b35000eca2a817adf33b0062f6049', '["*"]', NULL, NULL, '2024-09-12 23:59:27', '2024-09-12 23:59:27'),
	(34, 'App\\Models\\User', 1, 'api-token', '85c66db5a9b02b127f2e2cf652e92d95401a42c12e1ec7897a7ce4ee4ff9e89a', '["*"]', '2024-09-13 00:05:58', NULL, '2024-09-13 00:00:40', '2024-09-13 00:05:58'),
	(35, 'App\\Models\\User', 2, 'api-token', 'd7b3dc17bdd06afdb15d00ea6738a0709dad00ae19752a2c92097bb4fa221dd3', '["*"]', '2024-09-13 00:06:24', NULL, '2024-09-13 00:06:20', '2024-09-13 00:06:24'),
	(36, 'App\\Models\\User', 3, 'api-token', 'e46191130c812f396734cd44400c555acee7276b462dcedf8b9b888ba0ee9154', '["*"]', NULL, NULL, '2024-09-13 00:06:44', '2024-09-13 00:06:44'),
	(37, 'App\\Models\\User', 1, 'api-token', '7ef5127a87d34371a5bb05a422d551ba302f63efe991bd3edb176f81dd3552b2', '["*"]', '2024-09-13 01:11:16', NULL, '2024-09-13 00:08:17', '2024-09-13 01:11:16'),
	(38, 'App\\Models\\User', 1, 'api-token', '96f8862d3475abf9e3439c10c9df837ea0a4729bd8afaf4b7e583034a2929e62', '["*"]', '2024-09-15 09:08:29', NULL, '2024-09-15 06:43:54', '2024-09-15 09:08:29'),
	(39, 'App\\Models\\User', 3, 'api-token', 'c8422d89bb30fc36a1289e8549977c84b706a7be80366580714eb7276b577535', '["*"]', '2024-09-15 09:17:08', NULL, '2024-09-15 09:09:47', '2024-09-15 09:17:08'),
	(40, 'App\\Models\\User', 1, 'api-token', '65afe79880d93afbe59f4d308a21fadce19cac9bd8bbaf7954001d8078c3b09c', '["*"]', '2024-09-15 11:10:23', NULL, '2024-09-15 09:17:18', '2024-09-15 11:10:23'),
	(41, 'App\\Models\\User', 1, 'api-token', 'deeaafdb50d05c2b8109ed98989267d1b324eca510a73d869d437d4a17de891d', '["*"]', '2024-09-15 18:43:43', NULL, '2024-09-15 18:01:30', '2024-09-15 18:43:43'),
	(42, 'App\\Models\\User', 1, 'api-token', '5fc82016dc85811427ffcdca1ae9060dd6eb9146d7f278e13fbd959f450573fc', '["*"]', '2024-09-15 18:45:39', NULL, '2024-09-15 18:45:37', '2024-09-15 18:45:39'),
	(43, 'App\\Models\\User', 3, 'api-token', '15d04129032df6a9d53d9a25888e83e5ddf9d6a6e80384acbef6afb9ba0409f6', '["*"]', NULL, NULL, '2024-09-15 21:57:48', '2024-09-15 21:57:48'),
	(44, 'App\\Models\\User', 1, 'api-token', '7cfa805db5fe21c7a77733cc09e234e507ac2069a11e6008d1578a2f0958f07c', '["*"]', '2024-09-15 22:16:09', NULL, '2024-09-15 22:15:53', '2024-09-15 22:16:09'),
	(45, 'App\\Models\\User', 3, 'api-token', '0f2a2694859ff76575a8180bf01487d034d1d7c0b3c67f086b20b0f1fa8da9c7', '["*"]', '2024-09-15 22:42:51', NULL, '2024-09-15 22:33:38', '2024-09-15 22:42:51'),
	(46, 'App\\Models\\User', 1, 'api-token', 'b7bb26e6ec9de19c3427395fa0ee7366a55c74dd96365dd76d58c5ece427cb48', '["*"]', '2024-09-15 22:54:20', NULL, '2024-09-15 22:49:28', '2024-09-15 22:54:20'),
	(47, 'App\\Models\\User', 3, 'api-token', '434cb8997ef3b486ee2715664f28f34f018deb4c26f02cf1343b9567bfd216a9', '["*"]', '2024-09-15 22:54:59', NULL, '2024-09-15 22:54:38', '2024-09-15 22:54:59'),
	(48, 'App\\Models\\User', 1, 'api-token', 'c5d3306db0a1f5394a661cd41859263dfbe4f9f1e6f287784777b08b6b325bad', '["*"]', '2024-09-15 23:03:20', NULL, '2024-09-15 22:55:09', '2024-09-15 23:03:20'),
	(49, 'App\\Models\\User', 3, 'api-token', '2a500702e29c3c84109f179910ae208ea5f609c909d81a8c4be753f1ed74c6a2', '["*"]', '2024-09-16 01:13:45', NULL, '2024-09-15 23:04:01', '2024-09-16 01:13:45'),
	(50, 'App\\Models\\User', 1, 'api-token', '936c92a638095711e37da5007f6f4d94f1fd6e7b847f0506b6e5d986e721f1a4', '["*"]', '2024-09-16 01:51:48', NULL, '2024-09-16 01:19:55', '2024-09-16 01:51:48'),
	(51, 'App\\Models\\User', 1, 'api-token', '000ef8ecf0079582bed232d8f453f38a25631232065191ae18c709460995ec3d', '["*"]', '2024-09-16 02:07:21', NULL, '2024-09-16 01:54:13', '2024-09-16 02:07:21'),
	(52, 'App\\Models\\User', 1, 'api-token', '5c8a7629718a308b23c8e36f8303e6ca5d4782a95b7795e2c393b02493d60647', '["*"]', '2024-09-16 08:08:29', NULL, '2024-09-16 07:37:56', '2024-09-16 08:08:29'),
	(53, 'App\\Models\\User', 1, 'api-token', 'c4bed09c55a6fc4f2c964359c14342b8b2d155103f8b58606d5aaf493752f0ef', '["*"]', '2024-09-16 17:42:32', NULL, '2024-09-16 08:09:55', '2024-09-16 17:42:32'),
	(54, 'App\\Models\\User', 3, 'api-token', '9631e0c9bef431374486bafe21ec9c46c00af4c197f2ba9142ee9abb67f19868', '["*"]', '2024-09-16 17:52:20', NULL, '2024-09-16 17:42:49', '2024-09-16 17:52:20'),
	(55, 'App\\Models\\User', 3, 'api-token', '1feab5a6b7dde317eb43be3c795e4f82171cd3c1916c8fc60230b7e1f04c90ca', '["*"]', '2024-09-16 17:53:44', NULL, '2024-09-16 17:52:40', '2024-09-16 17:53:44'),
	(56, 'App\\Models\\User', 1, 'api-token', 'e66b236c2ea2123547054b4bb8ebdadd5625f8ee8539f9de907cc61142627f8a', '["*"]', '2024-09-16 17:55:19', NULL, '2024-09-16 17:54:03', '2024-09-16 17:55:19'),
	(57, 'App\\Models\\User', 3, 'api-token', '9d296a7095701df3d9b4500f869ec80104e3029886c35e1c6c4748dac37fe4df', '["*"]', '2024-09-16 18:00:14', NULL, '2024-09-16 17:56:51', '2024-09-16 18:00:14'),
	(58, 'App\\Models\\User', 1, 'api-token', '788a646c374ded74810a04ca3e7b3e35910d21dfd8f81fafbbcb679faf98543a', '["*"]', '2024-09-16 18:02:42', NULL, '2024-09-16 18:00:22', '2024-09-16 18:02:42'),
	(59, 'App\\Models\\User', 1, 'api-token', '3702397ce49fc65d95677ef761d0aadebd1c4f65812e500a0f82f1dd9b8cee3f', '["*"]', '2024-09-17 05:50:57', NULL, '2024-09-17 05:40:35', '2024-09-17 05:50:57'),
	(60, 'App\\Models\\User', 3, 'api-token', 'a7215e6195562cd33721aa4a5d4ead66a4a3222de88cd4aac20ab76ad154ffd7', '["*"]', '2024-09-17 06:01:31', NULL, '2024-09-17 05:51:35', '2024-09-17 06:01:31'),
	(61, 'App\\Models\\User', 3, 'api-token', '0b484a18ba9f81106116ff5f75d4ccc6cfb1101c4f9aa22ab318e885d9786b4b', '["*"]', '2024-09-17 09:53:37', NULL, '2024-09-17 06:02:54', '2024-09-17 09:53:37'),
	(62, 'App\\Models\\User', 1, 'api-token', '1fbddaabd447b809ce117dabd92488daecd2d9ed7b587f418402d50da6bc01ae', '["*"]', NULL, NULL, '2024-09-17 10:18:17', '2024-09-17 10:18:17'),
	(63, 'App\\Models\\User', 3, 'api-token', '41b48ea54890de4d5647ec076169b92f2ed80f155769e512e7a4a8aff94ffa05', '["*"]', '2024-09-17 10:20:34', NULL, '2024-09-17 10:18:28', '2024-09-17 10:20:34'),
	(64, 'App\\Models\\User', 1, 'api-token', 'cc6e4f8a2b62aa7cf3f09cfd5ada1e0baf7974c634d4628078ac7455671ec212', '["*"]', '2024-09-17 10:22:39', NULL, '2024-09-17 10:20:46', '2024-09-17 10:22:39'),
	(65, 'App\\Models\\User', 3, 'api-token', 'c78c29386ef3993610a27ea392a62148d7dce277326167a7f60e4e5f312df7cb', '["*"]', '2024-09-17 10:28:15', NULL, '2024-09-17 10:24:08', '2024-09-17 10:28:15'),
	(66, 'App\\Models\\User', 1, 'api-token', '4c622b04d2d6174b51e56278cce77168e90197cbb605a14aef8ac1329203c194', '["*"]', NULL, NULL, '2024-09-17 10:31:33', '2024-09-17 10:31:33'),
	(67, 'App\\Models\\User', 2, 'api-token', 'b5064918633a0eeef3d4cd34745e869ca94fcb943e693652c07d8cf856c6d8ce', '["*"]', NULL, NULL, '2024-09-17 10:31:41', '2024-09-17 10:31:41'),
	(68, 'App\\Models\\User', 3, 'api-token', 'eac789538521d6f03100fc15ff0693fedc87497070f31aaacb28470a93267566', '["*"]', '2024-09-17 10:54:49', NULL, '2024-09-17 10:41:33', '2024-09-17 10:54:49'),
	(69, 'App\\Models\\User', 3, 'api-token', '32e9731db239d96cacdcf862c7c33f83b745433b7b25f3b07c2bef0c121ba58e', '["*"]', NULL, NULL, '2024-09-17 10:55:52', '2024-09-17 10:55:52'),
	(70, 'App\\Models\\User', 3, 'api-token', '668f667b9f48a4e7774ec5e2ed58e102a3e45c34818aa81ecdc9a0992669b18a', '["*"]', '2024-09-17 13:52:58', NULL, '2024-09-17 13:34:38', '2024-09-17 13:52:58'),
	(71, 'App\\Models\\User', 1, 'api-token', '5227503a916dc4151a5634458bc55ac97dce13d18e44a119633780ecbce40cc4', '["*"]', '2024-09-17 14:22:09', NULL, '2024-09-17 13:54:38', '2024-09-17 14:22:09'),
	(72, 'App\\Models\\User', 3, 'api-token', '7bce9d8724ebdb57465b070571c57ec0b364b269a92bb82f8cf84ac54e76440e', '["*"]', '2024-09-17 14:00:20', NULL, '2024-09-17 14:00:08', '2024-09-17 14:00:20'),
	(73, 'App\\Models\\User', 3, 'api-token', '68d7ba0ebff3fa63bfb285ad5cfe4b79549e7bdb209b080ff355c1c2831f4f38', '["*"]', '2024-09-17 14:57:52', NULL, '2024-09-17 14:22:20', '2024-09-17 14:57:52'),
	(74, 'App\\Models\\User', 3, 'api-token', '8d322be0639d4d407d0aa9ef3ebb3d5bd757afb38fe60c37f928d9a3959a90bf', '["*"]', '2024-09-17 15:05:20', NULL, '2024-09-17 15:04:11', '2024-09-17 15:05:20'),
	(75, 'App\\Models\\User', 3, 'api-token', '58b862bc5f3f1b1b6b192cf65fe8a38fffc2211c31d391f44579fec555055992', '["*"]', '2024-09-17 15:10:13', NULL, '2024-09-17 15:07:05', '2024-09-17 15:10:13'),
	(76, 'App\\Models\\User', 3, 'api-token', '877a9d6c252bf419d72b3ee560c94572fc7d0cd12084c02e5b499c231f563042', '["*"]', '2024-09-19 13:48:58', NULL, '2024-09-19 12:38:31', '2024-09-19 13:48:58'),
	(77, 'App\\Models\\User', 1, 'api-token', '65eca26de14525dfca5cf7cfb803dc0d28675d9a9505ef8b80f4f43eefab9dc1', '["*"]', '2024-09-19 14:03:46', NULL, '2024-09-19 13:51:04', '2024-09-19 14:03:46'),
	(78, 'App\\Models\\User', 3, 'api-token', 'af54457e7ab0355c91cb8f1d10669a6ec15b4175da1c6a91c6cbe3fd0a3d2f51', '["*"]', '2024-09-19 14:15:49', NULL, '2024-09-19 14:04:00', '2024-09-19 14:15:49'),
	(79, 'App\\Models\\User', 1, 'api-token', '66be884c12421facc4742576353155c0b8392d121df872793b1223830e8d6012', '["*"]', '2024-09-19 14:16:08', NULL, '2024-09-19 14:16:01', '2024-09-19 14:16:08'),
	(80, 'App\\Models\\User', 3, 'api-token', '31614f422683e35467885a3d6f0fe8896d23123b429126389a94a94434e2457f', '["*"]', '2024-09-20 15:25:27', NULL, '2024-09-20 15:23:49', '2024-09-20 15:25:27'),
	(81, 'App\\Models\\User', 3, 'api-token', 'f4019b2ef47c16a9fa85cae9a8904842841b5f218cbd198bf49f40d58dcca5cf', '["*"]', NULL, NULL, '2024-09-20 15:30:27', '2024-09-20 15:30:27'),
	(82, 'App\\Models\\User', 1, 'api-token', '94e2669cb06d38dde52fbb529ea91fdf604c087517f21534c54f96e7efe69e56', '["*"]', '2024-09-20 15:57:26', NULL, '2024-09-20 15:31:09', '2024-09-20 15:57:26'),
	(83, 'App\\Models\\User', 3, 'api-token', '441613d210e6d740781aa0505e0bbc2ddd98578ef95d548673fdb08ddd821f54', '["*"]', '2024-09-20 16:03:46', NULL, '2024-09-20 15:57:40', '2024-09-20 16:03:46'),
	(84, 'App\\Models\\User', 1, 'api-token', '05dd2a1e54232f93c1954515331a58409ae7ba7bef99f6607b839cdf81a84141', '["*"]', '2024-09-20 16:21:54', NULL, '2024-09-20 16:04:53', '2024-09-20 16:21:54'),
	(85, 'App\\Models\\User', 1, 'api-token', '8013ed9093590b9b20c74e22997dd25f6ffae714bb60278467d5544b727d380c', '["*"]', NULL, NULL, '2024-09-20 16:22:02', '2024-09-20 16:22:02'),
	(86, 'App\\Models\\User', 3, 'api-token', '27ad46eb1c106a71b4cbce0fec3852a61077554aa9bc8303bdf61ecf86320bd4', '["*"]', NULL, NULL, '2024-09-20 16:22:09', '2024-09-20 16:22:09'),
	(87, 'App\\Models\\User', 3, 'api-token', '6d4b1eeb4ab3118d8fccb64fe7ffd4556007ead3d265683e2276ff6dd062443b', '["*"]', NULL, NULL, '2024-09-20 16:23:26', '2024-09-20 16:23:26'),
	(88, 'App\\Models\\User', 3, 'api-token', 'a1941b6b247cc45dcd859f18a7acab050f2775c6ec92e0e70b5099e53d540529', '["*"]', '2024-09-20 16:25:25', NULL, '2024-09-20 16:23:29', '2024-09-20 16:25:25'),
	(89, 'App\\Models\\User', 1, 'api-token', 'a8e170c8f94c819a638f16643d6710c2ad6ac8660917f9a4c40a551f47a651d9', '["*"]', '2024-09-20 16:53:50', NULL, '2024-09-20 16:28:40', '2024-09-20 16:53:50'),
	(90, 'App\\Models\\User', 3, 'api-token', 'f26d2ac32ba65dfd958f6600c1f35e8695c7fb25972d96bec7723470ea55f067', '["*"]', '2024-09-20 16:54:09', NULL, '2024-09-20 16:54:03', '2024-09-20 16:54:09'),
	(91, 'App\\Models\\User', 1, 'api-token', 'd081ad411331ab13fca3b05eba1edf13c487467d84d3020fbb477967ed690f2b', '["*"]', '2024-09-20 17:08:25', NULL, '2024-09-20 16:54:20', '2024-09-20 17:08:25'),
	(92, 'App\\Models\\User', 3, 'api-token', '86c9a0b6904e2cdba05f77a4eb8d7745a4702f9261c1bdc4405695f8330207b8', '["*"]', '2024-09-20 17:09:19', NULL, '2024-09-20 17:09:13', '2024-09-20 17:09:19'),
	(93, 'App\\Models\\User', 1, 'api-token', '7e592d365177ea6fbfd9c7dc91161921aa42470196a69cac6356d984b78f872a', '["*"]', '2024-09-20 17:11:59', NULL, '2024-09-20 17:09:37', '2024-09-20 17:11:59'),
	(94, 'App\\Models\\User', 1, 'api-token', '3c86c899237ed2b419a2d02a7ec20df5e536468ac1a30de635e78def3648d821', '["*"]', '2024-09-20 17:14:13', NULL, '2024-09-20 17:12:53', '2024-09-20 17:14:13'),
	(95, 'App\\Models\\User', 1, 'api-token', '02f80dfd178d001b6c5b5050c00da01c1d6a3b24d76c9785e4656217f62981da', '["*"]', NULL, NULL, '2024-09-21 14:47:08', '2024-09-21 14:47:08'),
	(96, 'App\\Models\\User', 1, 'api-token', 'f04040037259a33358b9aa2689ffe4897089fcb636132c5f8901760e03c8335c', '["*"]', NULL, NULL, '2024-09-21 14:47:47', '2024-09-21 14:47:47'),
	(97, 'App\\Models\\User', 1, 'api-token', '92d272191a43933565705540a85b12f10aef2650f5d999de6ee88fb075e89bb6', '["*"]', NULL, NULL, '2024-09-21 14:49:22', '2024-09-21 14:49:22'),
	(98, 'App\\Models\\User', 1, 'api-token', '207ab0d00958e9bfe5c7c84621188428284b96ec4ca26c245a982461dfa05733', '["*"]', NULL, NULL, '2024-09-21 14:51:40', '2024-09-21 14:51:40'),
	(99, 'App\\Models\\User', 1, 'api-token', '0c3a34a3105b28d2806f5caef7306b6b756b81b727447e11f389ceca7203139f', '["*"]', NULL, NULL, '2024-09-21 14:55:34', '2024-09-21 14:55:34'),
	(100, 'App\\Models\\User', 1, 'api-token', '08baa24a204e3a5d934e05fa0cd1f07cc1a362ef7ddc5b45d3f1e2976f834231', '["*"]', NULL, NULL, '2024-09-21 14:55:49', '2024-09-21 14:55:49'),
	(101, 'App\\Models\\User', 1, 'api-token', 'a76766e3380b8177448f1b27ce5527f1c2e7818160705d56f0567ffdf0461a70', '["*"]', NULL, NULL, '2024-09-21 14:56:32', '2024-09-21 14:56:32'),
	(102, 'App\\Models\\User', 1, 'api-token', '4995f8c39b15d99c3ad2956537c603a6014d79015391dfd4fe1177765d22c8cc', '["*"]', NULL, NULL, '2024-09-21 14:57:18', '2024-09-21 14:57:18'),
	(103, 'App\\Models\\User', 1, 'api-token', '1cc920533796241f02c46a06b37d73b569c383ebc9dd27dc2f15063037553500', '["*"]', NULL, NULL, '2024-09-21 14:57:31', '2024-09-21 14:57:31'),
	(104, 'App\\Models\\User', 1, 'api-token', 'ff8437db8256dc9ca03271c604d3e962cb61af8f72aed696a0f876a6888b259b', '["*"]', '2024-09-21 15:09:58', NULL, '2024-09-21 15:03:40', '2024-09-21 15:09:58'),
	(105, 'App\\Models\\User', 3, 'api-token', '1019ae6971ccb75c305edf9c382d721e88ca2f7cb9dd1d802f220fea3f5fd724', '["*"]', NULL, NULL, '2024-09-21 15:29:26', '2024-09-21 15:29:26'),
	(106, 'App\\Models\\User', 1, 'api-token', 'b3fc22413cdafd80ecab917569c35c365944d5bed4f3b1a1e0b954ca9df7bafa', '["*"]', '2024-09-21 17:00:27', NULL, '2024-09-21 15:29:48', '2024-09-21 17:00:27'),
	(107, 'App\\Models\\User', 3, 'api-token', '7c7ac7b42c28ec27b49ffc1b719265f6bb4ce04a0d90a1fc16bb9ae38a9dd54f', '["*"]', '2024-09-21 17:02:44', NULL, '2024-09-21 17:00:35', '2024-09-21 17:02:44'),
	(108, 'App\\Models\\User', 1, 'api-token', '22928ab029eaac546d7e2134808fcf9cae2cdce691e646f49ffb2f90de38b809', '["*"]', '2024-10-14 16:58:20', NULL, '2024-09-21 17:02:54', '2024-10-14 16:58:20'),
	(109, 'App\\Models\\User', 3, 'api-token', '9a494a835e2e7ace9f48773d20d4b22c5280c31f78ec3c776ecb49cadbebd720', '["*"]', '2024-09-21 17:50:58', NULL, '2024-09-21 17:09:44', '2024-09-21 17:50:58'),
	(110, 'App\\Models\\User', 3, 'api-token', 'a900bc57595640994ef6cd3d6cc127b5a06f1d6d5f45a567b52a4aba19720ab7', '["*"]', '2024-09-23 09:37:05', NULL, '2024-09-23 08:54:48', '2024-09-23 09:37:05'),
	(111, 'App\\Models\\User', 3, 'api-token', '02b881173bf4c6df769c1bd3fdf7dd13ccef6c407c8c577e2aa7647e1deaec63', '["*"]', '2024-09-23 11:13:41', NULL, '2024-09-23 10:38:17', '2024-09-23 11:13:41'),
	(112, 'App\\Models\\User', 3, 'api-token', '17cd0de053e7b98283c216c27778ff4b24520ce5f413f8b734fb361762c479d3', '["*"]', '2024-10-14 13:51:23', NULL, '2024-10-08 06:34:09', '2024-10-14 13:51:23'),
	(113, 'App\\Models\\User', 1, 'api-token', '28f61d68e5249949a9585e62413964e70ffa58ad5fda7581f616c4b8876f0c7c', '["*"]', '2024-10-14 14:04:15', NULL, '2024-10-14 13:51:36', '2024-10-14 14:04:15'),
	(114, 'App\\Models\\User', 3, 'api-token', '3b7a78e73027aecaa5b0e84ca2213c3ca7f6eb044dd8ad4e192b0d5b2b38fcd5', '["*"]', '2024-10-14 14:04:37', NULL, '2024-10-14 14:04:26', '2024-10-14 14:04:37'),
	(115, 'App\\Models\\User', 1, 'api-token', 'b1227bfe58a1a118ab4686ab3b72b5f8ebc4e599df1b44ec1a8182e52726c389', '["*"]', '2024-10-15 04:45:16', NULL, '2024-10-14 14:04:56', '2024-10-15 04:45:16'),
	(116, 'App\\Models\\User', 3, 'api-token', '8eaaee20bd989e6cc335f7e7b191fefd3fc51a80fc262ed40032213cef371bb2', '["*"]', '2024-10-14 17:08:14', NULL, '2024-10-14 16:02:46', '2024-10-14 17:08:14'),
	(117, 'App\\Models\\User', 3, 'api-token', 'c3f29021bcdde63b6aeb784ea94eb85f244bd2e4c297d2a5d8e71c40ad1a3ce7', '["*"]', '2024-10-15 04:45:39', NULL, '2024-10-15 04:45:26', '2024-10-15 04:45:39'),
	(118, 'App\\Models\\User', 1, 'api-token', '333e2b58b2184ad5cdf5f62df65caa2e3757285c952c4d6e6530c31386ac2296', '["*"]', '2024-10-15 10:44:52', NULL, '2024-10-15 04:46:00', '2024-10-15 10:44:52'),
	(119, 'App\\Models\\User', 3, 'api-token', 'f14a870f637e680f2505a1f44c59b8a335088dd58bee731ce3b77d60fe4025a9', '["*"]', '2024-10-15 10:45:47', NULL, '2024-10-15 10:45:07', '2024-10-15 10:45:47'),
	(120, 'App\\Models\\User', 1, 'api-token', '5e895dba7aa42ef92e83106f736b22abd858525f95c56df005b6cdbf1d788c3e', '["*"]', '2024-10-15 10:59:48', NULL, '2024-10-15 10:46:03', '2024-10-15 10:59:48'),
	(121, 'App\\Models\\User', 3, 'api-token', '28a2b7e1767453802e0e16d40d22f135483b4084f0b6567d1f1b52fb13a62da4', '["*"]', '2024-10-15 11:01:19', NULL, '2024-10-15 10:47:50', '2024-10-15 11:01:19'),
	(122, 'App\\Models\\User', 2, 'api-token', '6f4de2fab323d94c1579f14b56d43e0e97c187a514feb8d9e6a27c216f202565', '["*"]', '2024-10-15 18:18:11', NULL, '2024-10-15 11:02:06', '2024-10-15 18:18:11'),
	(123, 'App\\Models\\User', 3, 'api-token', 'd7f2f762ce6c78332ea820eb1c651ed108d11111d1f63944f0d5907af394a433', '["*"]', '2024-10-15 11:02:32', NULL, '2024-10-15 11:02:28', '2024-10-15 11:02:32'),
	(124, 'App\\Models\\User', 4, 'api-token', '64f95389a48718bd26f1d7c8c5d6d40653fafc4611629aefcd838e2b396cc0b1', '["*"]', '2024-10-29 12:51:29', NULL, '2024-10-15 18:24:13', '2024-10-29 12:51:29'),
	(125, 'App\\Models\\User', 3, 'api-token', '141c5017603be8f0acdbbcf8a32f7f7bf7decb9dbc4d8db44db1589735e81f2b', '["*"]', '2024-10-15 20:07:48', NULL, '2024-10-15 18:24:57', '2024-10-15 20:07:48'),
	(126, 'App\\Models\\User', 3, 'api-token', '388787eab516e47ca952da84c220b74bfdc0e17048a151f2c8322057a28e79d6', '["*"]', '2024-10-29 12:52:38', NULL, '2024-10-29 12:52:22', '2024-10-29 12:52:38'),
	(127, 'App\\Models\\User', 4, 'api-token', '66e8d05bf75eb340c9865f8a9fca39e8fe010b30fc23a08b7082a02411961053', '["*"]', NULL, NULL, '2024-10-29 12:55:01', '2024-10-29 12:55:01'),
	(128, 'App\\Models\\User', 3, 'api-token', 'd9f97e9654349486625d99fe4a7be3f79777103178ab36c651bbb205c54222ed', '["*"]', '2024-10-29 12:57:42', NULL, '2024-10-29 12:57:29', '2024-10-29 12:57:42');

-- Dumping structure for table encoding-db.users
CREATE TABLE IF NOT EXISTS `users` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `level` int NOT NULL DEFAULT (0),
  `username` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `password` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `remember_token` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `users_username_unique` (`username`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dumping data for table encoding-db.users: ~3 rows (approximately)
DELETE FROM `users`;
INSERT INTO `users` (`id`, `name`, `level`, `username`, `password`, `remember_token`, `created_at`, `updated_at`) VALUES
	(1, 'Yna,G,Bustamante', 2, 'encoder1', '$2y$10$ahyiR29/A/ais6cqhRjN1OEp7zN8ZdtH8FA6jKn9bOgtqNeRLrTi2', NULL, '2024-08-20 05:55:11', '2024-08-20 06:07:00'),
	(2, 'Maria,,Labo', 2, 'encoder2', '$2y$10$5Vl5TwfNtHXpiJkrcViXzOS0fIA6iKim2FeiMmU6E4iU6Pjze35Oq', NULL, '2024-08-20 05:55:36', '2024-08-20 06:07:35'),
	(3, 'Julius,,Babao', 1, 'admin', '$2y$10$mIIPjJ5WBc8cWv3jYEjjDu0v2FEm2Syu2iVsGpFCbutdJ0C.f9CPS', NULL, NULL, NULL),
	(4, 'Myca,,Palaran', 2, 'encoder3', '$2y$10$pk7iLOwwIWY8Qa4XBN0o1eanSmb2cV0TI/7dKNnEWirjo/URBwdlW', NULL, '2024-10-15 18:23:52', NULL);

-- Dumping structure for table encoding-db.voters
CREATE TABLE IF NOT EXISTS `voters` (
  `id` int NOT NULL AUTO_INCREMENT,
  `firstname` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
  `lastname` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
  `middle` varchar(10) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
  `dob` date DEFAULT NULL,
  `precinct` varchar(10) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `brgy` int DEFAULT NULL,
  `category` int DEFAULT NULL,
  `top` int DEFAULT NULL,
  `coordinator` int DEFAULT NULL,
  `leader` int DEFAULT NULL,
  `assigned` int DEFAULT '0',
  `userid` int DEFAULT '0',
  `created_at` timestamp NULL DEFAULT (now()),
  `updated_at` timestamp NULL DEFAULT NULL ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `id` (`id`),
  KEY `brgy_category_top_coordinator_leader` (`brgy`,`category`,`top`,`coordinator`,`leader`)
) ENGINE=InnoDB AUTO_INCREMENT=67 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- Dumping data for table encoding-db.voters: ~52 rows (approximately)
DELETE FROM `voters`;
INSERT INTO `voters` (`id`, `firstname`, `lastname`, `middle`, `dob`, `precinct`, `brgy`, `category`, `top`, `coordinator`, `leader`, `assigned`, `userid`, `created_at`, `updated_at`) VALUES
	(1, 'Isabel', 'Fernandez', 'Y', '1972-08-06', '360', 7, 2, 14, NULL, NULL, 1, 0, '2024-10-15 10:45:47', '2024-10-15 10:46:39'),
	(2, 'Gabriel', 'De Leon', 'Y', '1936-11-19', '312', 3, NULL, NULL, NULL, NULL, 0, 0, '2024-10-15 10:45:47', NULL),
	(3, 'Antonio', 'Castillo', 'L', '1947-02-26', '85', 8, NULL, NULL, NULL, NULL, 0, 0, '2024-10-15 10:45:47', NULL),
	(4, 'Lorenzo', 'Del Rosario', 'V', '1982-09-07', '246', 8, NULL, NULL, NULL, NULL, 0, 0, '2024-10-15 10:45:47', NULL),
	(5, 'Narcisa', 'Marquez', 'L', '1945-10-24', '42', 2, 2, 41, NULL, NULL, 1, 4, '2024-10-15 10:45:47', '2024-10-15 18:27:18'),
	(6, 'Maria', 'Castillo', 'D', '1978-10-30', '104', 6, NULL, NULL, NULL, NULL, 0, 0, '2024-10-15 10:45:47', NULL),
	(7, 'Rizalina', 'Cruz', 'U', '1998-07-12', '131', 4, NULL, NULL, NULL, NULL, 0, 0, '2024-10-15 10:45:47', NULL),
	(8, 'Filipinas', 'Mendoza', 'V', '1955-10-27', '88', 6, NULL, NULL, NULL, NULL, 0, 0, '2024-10-15 10:45:47', NULL),
	(9, 'Juan', 'Castillo', 'E', '1999-08-15', '202', 7, 3, 14, 1, NULL, 1, 0, '2024-10-15 10:45:47', '2024-10-15 10:48:32'),
	(10, 'Isabel', 'Pascual', 'E', '1976-12-15', '411', 19, NULL, NULL, NULL, NULL, 0, 0, '2024-10-15 10:45:47', NULL),
	(11, 'Ramon', 'Marquez', 'C', '1957-10-28', '472', 20, NULL, NULL, NULL, NULL, 0, 0, '2024-10-15 10:45:47', NULL),
	(12, 'Luz', 'Marquez', 'R', '1939-08-19', '326', 8, NULL, NULL, NULL, NULL, 0, 0, '2024-10-15 10:45:47', NULL),
	(13, 'Gabriel', 'Cruz', 'J', '1966-01-28', '460', 20, NULL, NULL, NULL, NULL, 0, 0, '2024-10-15 10:45:47', NULL),
	(14, 'Antonio', 'Bautista', 'T', '1949-02-15', '303', 7, 1, NULL, NULL, NULL, 1, 0, '2024-10-15 10:45:47', '2024-10-15 10:46:18'),
	(15, 'Juan', 'Pascual', 'W', '2002-02-16', '184', 20, NULL, NULL, NULL, NULL, 0, 0, '2024-10-15 10:45:47', NULL),
	(16, 'Pilar', 'Pascual', 'C', '1970-10-25', '358', 7, 1, NULL, NULL, NULL, 1, 4, '2024-10-15 10:45:47', '2024-10-15 19:14:32'),
	(17, 'Nena', 'Torres', 'Y', '1953-10-12', '465', 8, NULL, NULL, NULL, NULL, 0, 0, '2024-10-15 10:45:47', NULL),
	(18, 'Narcisa', 'Rivera', 'V', '2000-01-26', '422', 9, NULL, NULL, NULL, NULL, 0, 0, '2024-10-15 10:45:47', NULL),
	(19, 'Nena', 'Rivera', 'B', '1943-02-18', '347', 2, NULL, NULL, NULL, NULL, 0, 0, '2024-10-15 10:45:47', NULL),
	(20, 'Rizalina', 'Marquez', 'C', '1968-01-03', '80', 2, 3, 41, 5, NULL, 1, 4, '2024-10-15 10:45:47', '2024-10-15 18:27:32'),
	(21, 'Vicente', 'Pascual', 'M', '2000-06-29', '176', 7, 2, 16, NULL, NULL, 1, 4, '2024-10-15 10:45:47', '2024-10-15 19:14:48'),
	(22, 'Rizalina', 'Villanueva', 'X', '1942-02-14', '122', 20, NULL, NULL, NULL, NULL, 0, 0, '2024-10-15 10:45:47', NULL),
	(23, 'Luz', 'De Leon', 'R', '1982-07-09', '307', 4, NULL, NULL, NULL, NULL, 0, 0, '2024-10-15 10:45:47', NULL),
	(24, 'Vicente', 'Fernandez', 'C', '1948-06-24', '295', 19, NULL, NULL, NULL, NULL, 0, 0, '2024-10-15 10:45:47', NULL),
	(25, 'Isabel', 'Castillo', 'W', '1996-01-19', '53', 7, 4, 14, 1, 9, 1, 1, '2024-10-15 10:45:47', '2024-10-15 20:03:49'),
	(26, 'Carlos', 'Castillo', 'K', '1966-01-30', '284', 3, NULL, NULL, NULL, NULL, 0, 0, '2024-10-15 10:45:47', NULL),
	(27, 'Luz', 'Fernandez', 'C', '1949-05-09', '61', 4, NULL, NULL, NULL, NULL, 0, 0, '2024-10-15 10:45:47', NULL),
	(28, 'Gabriel', 'Flores', 'J', '1976-03-21', '75', 4, NULL, NULL, NULL, NULL, 0, 0, '2024-10-15 10:45:47', NULL),
	(29, 'Andres', 'Salvador', 'X', '1945-02-07', '72', 6, NULL, NULL, NULL, NULL, 0, 0, '2024-10-15 10:45:47', NULL),
	(30, 'Luz', 'Reyes', 'I', '1986-11-16', '485', 4, NULL, NULL, NULL, NULL, 0, 0, '2024-10-15 10:45:47', NULL),
	(31, 'Juan', 'Del Rosario', 'Y', '1945-08-28', '177', 4, NULL, NULL, NULL, NULL, 0, 0, '2024-10-15 10:45:47', NULL),
	(32, 'Luz', 'Flores', 'F', '1998-08-20', '366', 6, NULL, NULL, NULL, NULL, 0, 0, '2024-10-15 10:45:47', NULL),
	(33, 'Jose', 'Castillo', 'K', '1968-11-19', '395', 8, NULL, NULL, NULL, NULL, 0, 0, '2024-10-15 10:45:47', NULL),
	(34, 'Juan', 'Aquino', 'P', '1949-10-30', '328', 8, NULL, NULL, NULL, NULL, 0, 0, '2024-10-15 10:45:47', NULL),
	(35, 'Isabel', 'Reyes', 'B', '2000-04-17', '317', 6, NULL, NULL, NULL, NULL, 0, 0, '2024-10-15 10:45:47', NULL),
	(36, 'Maria', 'Bautista', 'I', '1987-01-14', '287', 4, NULL, NULL, NULL, NULL, 0, 0, '2024-10-15 10:45:47', NULL),
	(37, 'Teodoro', 'Domingo', 'G', '1941-12-01', '88', 20, NULL, NULL, NULL, NULL, 0, 0, '2024-10-15 10:45:47', NULL),
	(38, 'Ramon', 'Gonzales', 'R', '1946-05-09', '129', 9, NULL, NULL, NULL, NULL, 0, 0, '2024-10-15 10:45:47', NULL),
	(39, 'Luz', 'Del Rosario', 'S', '1986-09-02', '151', 5, NULL, NULL, NULL, NULL, 0, 0, '2024-10-15 10:45:47', NULL),
	(40, 'Rizalina', 'Pascual', 'Q', '2003-12-25', '339', 2, 4, 41, 5, 20, 1, 4, '2024-10-15 10:45:47', '2024-10-15 18:28:32'),
	(41, 'Luz', 'Garcia', 'Y', '1983-12-22', '255', 2, 1, NULL, NULL, NULL, 1, 4, '2024-10-15 10:45:47', '2024-10-15 18:27:04'),
	(42, 'Filipinas', 'Fernandez', 'D', '1980-08-19', '16', 7, 3, 14, 43, NULL, 1, 1, '2024-10-15 10:45:47', '2024-10-15 10:55:30'),
	(43, 'Andres', 'Del Rosario', 'S', '1964-06-17', '121', 7, 2, 14, NULL, NULL, 1, 0, '2024-10-15 10:45:47', '2024-10-15 10:46:39'),
	(44, 'Juan', 'Marquez', 'Q', '1998-07-28', '31', 2, NULL, NULL, NULL, NULL, 0, 0, '2024-10-15 10:45:47', NULL),
	(45, 'Maria', 'Reyes', 'Y', '1984-12-17', '484', 2, NULL, NULL, NULL, NULL, 0, 0, '2024-10-15 10:45:47', NULL),
	(46, 'Emilio', 'Del Rosario', 'P', '1965-06-03', '269', 9, NULL, NULL, NULL, NULL, 0, 0, '2024-10-15 10:45:47', NULL),
	(47, 'Carlos', 'Del Rosario', 'R', '1977-05-19', '283', 20, NULL, NULL, NULL, NULL, 0, 0, '2024-10-15 10:45:47', NULL),
	(51, 'John', 'Doe', 'X', '2024-10-01', '123', 7, 4, 14, 1, 9, 1, 1, '2024-10-15 10:51:20', NULL),
	(53, 'Jackie', 'Chan', 'U', '2024-10-01', '123', 7, 4, 14, 43, 42, 1, 1, '2024-10-15 10:56:50', '2024-10-15 20:05:56'),
	(54, 'Julius', 'Vistar', 'J', '2024-10-01', '123', 7, 4, 14, 43, 42, 1, 1, '2024-10-15 10:59:45', NULL),
	(55, 'Sakie', 'Tyan', 'O', '2024-10-08', '543', 2, 4, 41, 5, 20, 1, 4, '2024-10-15 18:29:48', NULL),
	(57, 'Flores', 'Mayo', 'D', '2024-10-08', '456', 2, 4, 41, 5, 20, 1, 4, '2024-10-15 18:32:03', NULL),
	(66, 'Rosil', 'Castillo', 'I', '2024-10-01', '1', 7, 4, 14, 1, 9, 1, 4, '2024-10-15 18:48:18', NULL);

/*!40103 SET TIME_ZONE=IFNULL(@OLD_TIME_ZONE, 'system') */;
/*!40101 SET SQL_MODE=IFNULL(@OLD_SQL_MODE, '') */;
/*!40014 SET FOREIGN_KEY_CHECKS=IFNULL(@OLD_FOREIGN_KEY_CHECKS, 1) */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40111 SET SQL_NOTES=IFNULL(@OLD_SQL_NOTES, 1) */;
