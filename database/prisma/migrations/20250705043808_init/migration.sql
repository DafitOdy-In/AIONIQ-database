/*
  Warnings:

  - You are about to drop the column `kelembapan` on the `sensordata` table. All the data in the column will be lost.
  - You are about to drop the column `nutrisiAir` on the `sensordata` table. All the data in the column will be lost.
  - You are about to drop the column `suhuAir` on the `sensordata` table. All the data in the column will be lost.
  - Added the required column `kelembaban` to the `SensorData` table without a default value. This is not possible if the table is not empty.
  - Added the required column `nutrisi` to the `SensorData` table without a default value. This is not possible if the table is not empty.
  - Added the required column `suhu` to the `SensorData` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `sensordata` DROP COLUMN `kelembapan`,
    DROP COLUMN `nutrisiAir`,
    DROP COLUMN `suhuAir`,
    ADD COLUMN `kelembaban` DOUBLE NOT NULL,
    ADD COLUMN `nutrisi` DOUBLE NOT NULL,
    ADD COLUMN `suhu` DOUBLE NOT NULL;
