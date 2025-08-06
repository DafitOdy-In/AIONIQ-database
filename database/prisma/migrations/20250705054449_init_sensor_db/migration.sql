/*
  Warnings:

  - You are about to drop the `datacurrentkelembaban` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `datacurrentnutrisi` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `datacurrentph` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `datacurrentsuhu` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `sensordatakelembaban` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `sensordatanutrisi` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `sensordataph` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `sensordatasuhu` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropTable
DROP TABLE `datacurrentkelembaban`;

-- DropTable
DROP TABLE `datacurrentnutrisi`;

-- DropTable
DROP TABLE `datacurrentph`;

-- DropTable
DROP TABLE `datacurrentsuhu`;

-- DropTable
DROP TABLE `sensordatakelembaban`;

-- DropTable
DROP TABLE `sensordatanutrisi`;

-- DropTable
DROP TABLE `sensordataph`;

-- DropTable
DROP TABLE `sensordatasuhu`;

-- CreateTable
CREATE TABLE `Data_Current_PH` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `value` DOUBLE NOT NULL,
    `timestamp` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Data_Current_Suhu` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `value` DOUBLE NOT NULL,
    `timestamp` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Data_Current_Kelembaban` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `value` DOUBLE NOT NULL,
    `timestamp` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Data_Current_Nutrisi` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `value` DOUBLE NOT NULL,
    `timestamp` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Sensor_Data_PH` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `value` DOUBLE NOT NULL,
    `timestamp` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Sensor_Data_Suhu` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `value` DOUBLE NOT NULL,
    `timestamp` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Sensor_Data_Kelembaban` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `value` DOUBLE NOT NULL,
    `timestamp` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Sensor_Data_Nutrisi` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `value` DOUBLE NOT NULL,
    `timestamp` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
