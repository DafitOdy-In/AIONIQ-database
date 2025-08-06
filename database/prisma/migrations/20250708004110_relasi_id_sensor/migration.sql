/*
  Warnings:

  - You are about to drop the column `sensor_id` on the `data_current_kelembaban` table. All the data in the column will be lost.
  - You are about to drop the column `sensor_id` on the `data_current_nutrisi` table. All the data in the column will be lost.
  - You are about to drop the column `sensor_id` on the `data_current_ph` table. All the data in the column will be lost.
  - You are about to drop the column `sensor_id` on the `data_current_suhu` table. All the data in the column will be lost.
  - You are about to drop the column `sensor_id` on the `sensor_data_kelembaban` table. All the data in the column will be lost.
  - You are about to drop the column `sensor_id` on the `sensor_data_nutrisi` table. All the data in the column will be lost.
  - You are about to drop the column `sensor_id` on the `sensor_data_ph` table. All the data in the column will be lost.
  - You are about to drop the column `sensor_id` on the `sensor_data_suhu` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[id_sensor]` on the table `Data_Current_Kelembaban` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[id_sensor]` on the table `Data_Current_Nutrisi` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[id_sensor]` on the table `Data_Current_PH` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[id_sensor]` on the table `Data_Current_Suhu` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `id_sensor` to the `Data_Current_Kelembaban` table without a default value. This is not possible if the table is not empty.
  - Added the required column `id_sensor` to the `Data_Current_Nutrisi` table without a default value. This is not possible if the table is not empty.
  - Added the required column `id_sensor` to the `Data_Current_PH` table without a default value. This is not possible if the table is not empty.
  - Added the required column `id_sensor` to the `Data_Current_Suhu` table without a default value. This is not possible if the table is not empty.
  - Added the required column `id_sensor` to the `Sensor_Data_Kelembaban` table without a default value. This is not possible if the table is not empty.
  - Added the required column `id_sensor` to the `Sensor_Data_Nutrisi` table without a default value. This is not possible if the table is not empty.
  - Added the required column `id_sensor` to the `Sensor_Data_PH` table without a default value. This is not possible if the table is not empty.
  - Added the required column `id_sensor` to the `Sensor_Data_Suhu` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE `data_current_kelembaban` DROP FOREIGN KEY `Data_Current_Kelembaban_sensor_id_fkey`;

-- DropForeignKey
ALTER TABLE `data_current_nutrisi` DROP FOREIGN KEY `Data_Current_Nutrisi_sensor_id_fkey`;

-- DropForeignKey
ALTER TABLE `data_current_ph` DROP FOREIGN KEY `Data_Current_PH_sensor_id_fkey`;

-- DropForeignKey
ALTER TABLE `data_current_suhu` DROP FOREIGN KEY `Data_Current_Suhu_sensor_id_fkey`;

-- DropForeignKey
ALTER TABLE `sensor_data_kelembaban` DROP FOREIGN KEY `Sensor_Data_Kelembaban_sensor_id_fkey`;

-- DropForeignKey
ALTER TABLE `sensor_data_nutrisi` DROP FOREIGN KEY `Sensor_Data_Nutrisi_sensor_id_fkey`;

-- DropForeignKey
ALTER TABLE `sensor_data_ph` DROP FOREIGN KEY `Sensor_Data_PH_sensor_id_fkey`;

-- DropForeignKey
ALTER TABLE `sensor_data_suhu` DROP FOREIGN KEY `Sensor_Data_Suhu_sensor_id_fkey`;

-- DropIndex
DROP INDEX `Data_Current_Kelembaban_sensor_id_key` ON `data_current_kelembaban`;

-- DropIndex
DROP INDEX `Data_Current_Nutrisi_sensor_id_key` ON `data_current_nutrisi`;

-- DropIndex
DROP INDEX `Data_Current_PH_sensor_id_key` ON `data_current_ph`;

-- DropIndex
DROP INDEX `Data_Current_Suhu_sensor_id_key` ON `data_current_suhu`;

-- DropIndex
DROP INDEX `Sensor_Data_Kelembaban_sensor_id_idx` ON `sensor_data_kelembaban`;

-- DropIndex
DROP INDEX `Sensor_Data_Nutrisi_sensor_id_idx` ON `sensor_data_nutrisi`;

-- DropIndex
DROP INDEX `Sensor_Data_PH_sensor_id_idx` ON `sensor_data_ph`;

-- DropIndex
DROP INDEX `Sensor_Data_Suhu_sensor_id_idx` ON `sensor_data_suhu`;

-- AlterTable
ALTER TABLE `data_current_kelembaban` DROP COLUMN `sensor_id`,
    ADD COLUMN `id_sensor` INTEGER NOT NULL;

-- AlterTable
ALTER TABLE `data_current_nutrisi` DROP COLUMN `sensor_id`,
    ADD COLUMN `id_sensor` INTEGER NOT NULL;

-- AlterTable
ALTER TABLE `data_current_ph` DROP COLUMN `sensor_id`,
    ADD COLUMN `id_sensor` INTEGER NOT NULL;

-- AlterTable
ALTER TABLE `data_current_suhu` DROP COLUMN `sensor_id`,
    ADD COLUMN `id_sensor` INTEGER NOT NULL;

-- AlterTable
ALTER TABLE `sensor_data_kelembaban` DROP COLUMN `sensor_id`,
    ADD COLUMN `id_sensor` INTEGER NOT NULL;

-- AlterTable
ALTER TABLE `sensor_data_nutrisi` DROP COLUMN `sensor_id`,
    ADD COLUMN `id_sensor` INTEGER NOT NULL;

-- AlterTable
ALTER TABLE `sensor_data_ph` DROP COLUMN `sensor_id`,
    ADD COLUMN `id_sensor` INTEGER NOT NULL;

-- AlterTable
ALTER TABLE `sensor_data_suhu` DROP COLUMN `sensor_id`,
    ADD COLUMN `id_sensor` INTEGER NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX `Data_Current_Kelembaban_id_sensor_key` ON `Data_Current_Kelembaban`(`id_sensor`);

-- CreateIndex
CREATE UNIQUE INDEX `Data_Current_Nutrisi_id_sensor_key` ON `Data_Current_Nutrisi`(`id_sensor`);

-- CreateIndex
CREATE UNIQUE INDEX `Data_Current_PH_id_sensor_key` ON `Data_Current_PH`(`id_sensor`);

-- CreateIndex
CREATE UNIQUE INDEX `Data_Current_Suhu_id_sensor_key` ON `Data_Current_Suhu`(`id_sensor`);

-- CreateIndex
CREATE INDEX `Sensor_Data_Kelembaban_id_sensor_idx` ON `Sensor_Data_Kelembaban`(`id_sensor`);

-- CreateIndex
CREATE INDEX `Sensor_Data_Nutrisi_id_sensor_idx` ON `Sensor_Data_Nutrisi`(`id_sensor`);

-- CreateIndex
CREATE INDEX `Sensor_Data_PH_id_sensor_idx` ON `Sensor_Data_PH`(`id_sensor`);

-- CreateIndex
CREATE INDEX `Sensor_Data_Suhu_id_sensor_idx` ON `Sensor_Data_Suhu`(`id_sensor`);

-- AddForeignKey
ALTER TABLE `Data_Current_Nutrisi` ADD CONSTRAINT `Data_Current_Nutrisi_id_sensor_fkey` FOREIGN KEY (`id_sensor`) REFERENCES `Sensor`(`id_sensor`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Data_Current_PH` ADD CONSTRAINT `Data_Current_PH_id_sensor_fkey` FOREIGN KEY (`id_sensor`) REFERENCES `Sensor`(`id_sensor`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Data_Current_Suhu` ADD CONSTRAINT `Data_Current_Suhu_id_sensor_fkey` FOREIGN KEY (`id_sensor`) REFERENCES `Sensor`(`id_sensor`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Data_Current_Kelembaban` ADD CONSTRAINT `Data_Current_Kelembaban_id_sensor_fkey` FOREIGN KEY (`id_sensor`) REFERENCES `Sensor`(`id_sensor`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Sensor_Data_Nutrisi` ADD CONSTRAINT `Sensor_Data_Nutrisi_id_sensor_fkey` FOREIGN KEY (`id_sensor`) REFERENCES `Sensor`(`id_sensor`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Sensor_Data_PH` ADD CONSTRAINT `Sensor_Data_PH_id_sensor_fkey` FOREIGN KEY (`id_sensor`) REFERENCES `Sensor`(`id_sensor`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Sensor_Data_Suhu` ADD CONSTRAINT `Sensor_Data_Suhu_id_sensor_fkey` FOREIGN KEY (`id_sensor`) REFERENCES `Sensor`(`id_sensor`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Sensor_Data_Kelembaban` ADD CONSTRAINT `Sensor_Data_Kelembaban_id_sensor_fkey` FOREIGN KEY (`id_sensor`) REFERENCES `Sensor`(`id_sensor`) ON DELETE RESTRICT ON UPDATE CASCADE;
