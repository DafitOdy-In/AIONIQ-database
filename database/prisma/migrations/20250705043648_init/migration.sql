/*
  Warnings:

  - You are about to drop the column `kelembapanAir` on the `sensordata` table. All the data in the column will be lost.
  - Added the required column `kelembapan` to the `SensorData` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `sensordata` DROP COLUMN `kelembapanAir`,
    ADD COLUMN `kelembapan` DOUBLE NOT NULL;
