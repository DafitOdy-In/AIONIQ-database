/*
  Warnings:

  - You are about to drop the column `value` on the `data_current_kelembaban` table. All the data in the column will be lost.
  - You are about to drop the column `value` on the `data_current_nutrisi` table. All the data in the column will be lost.
  - You are about to drop the column `value` on the `data_current_ph` table. All the data in the column will be lost.
  - You are about to drop the column `value` on the `data_current_suhu` table. All the data in the column will be lost.
  - You are about to drop the column `value` on the `sensor_data_kelembaban` table. All the data in the column will be lost.
  - You are about to drop the column `value` on the `sensor_data_nutrisi` table. All the data in the column will be lost.
  - You are about to drop the column `value` on the `sensor_data_ph` table. All the data in the column will be lost.
  - You are about to drop the column `value` on the `sensor_data_suhu` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[sensor_id]` on the table `Data_Current_Kelembaban` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[sensor_id]` on the table `Data_Current_Nutrisi` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[sensor_id]` on the table `Data_Current_PH` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[sensor_id]` on the table `Data_Current_Suhu` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `kelembaban` to the `Data_Current_Kelembaban` table without a default value. This is not possible if the table is not empty.
  - Added the required column `sensor_id` to the `Data_Current_Kelembaban` table without a default value. This is not possible if the table is not empty.
  - Added the required column `nutrisi` to the `Data_Current_Nutrisi` table without a default value. This is not possible if the table is not empty.
  - Added the required column `sensor_id` to the `Data_Current_Nutrisi` table without a default value. This is not possible if the table is not empty.
  - Added the required column `ph` to the `Data_Current_PH` table without a default value. This is not possible if the table is not empty.
  - Added the required column `sensor_id` to the `Data_Current_PH` table without a default value. This is not possible if the table is not empty.
  - Added the required column `sensor_id` to the `Data_Current_Suhu` table without a default value. This is not possible if the table is not empty.
  - Added the required column `suhu` to the `Data_Current_Suhu` table without a default value. This is not possible if the table is not empty.
  - Added the required column `kelembaban` to the `Sensor_Data_Kelembaban` table without a default value. This is not possible if the table is not empty.
  - Added the required column `sensor_id` to the `Sensor_Data_Kelembaban` table without a default value. This is not possible if the table is not empty.
  - Added the required column `nutrisi` to the `Sensor_Data_Nutrisi` table without a default value. This is not possible if the table is not empty.
  - Added the required column `sensor_id` to the `Sensor_Data_Nutrisi` table without a default value. This is not possible if the table is not empty.
  - Added the required column `ph` to the `Sensor_Data_PH` table without a default value. This is not possible if the table is not empty.
  - Added the required column `sensor_id` to the `Sensor_Data_PH` table without a default value. This is not possible if the table is not empty.
  - Added the required column `sensor_id` to the `Sensor_Data_Suhu` table without a default value. This is not possible if the table is not empty.
  - Added the required column `suhu` to the `Sensor_Data_Suhu` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `data_current_kelembaban` DROP COLUMN `value`,
    ADD COLUMN `kelembaban` DOUBLE NOT NULL,
    ADD COLUMN `sensor_id` INTEGER NOT NULL;

-- AlterTable
ALTER TABLE `data_current_nutrisi` DROP COLUMN `value`,
    ADD COLUMN `nutrisi` DOUBLE NOT NULL,
    ADD COLUMN `sensor_id` INTEGER NOT NULL;

-- AlterTable
ALTER TABLE `data_current_ph` DROP COLUMN `value`,
    ADD COLUMN `ph` DOUBLE NOT NULL,
    ADD COLUMN `sensor_id` INTEGER NOT NULL;

-- AlterTable
ALTER TABLE `data_current_suhu` DROP COLUMN `value`,
    ADD COLUMN `sensor_id` INTEGER NOT NULL,
    ADD COLUMN `suhu` DOUBLE NOT NULL;

-- AlterTable
ALTER TABLE `sensor_data_kelembaban` DROP COLUMN `value`,
    ADD COLUMN `kelembaban` DOUBLE NOT NULL,
    ADD COLUMN `sensor_id` INTEGER NOT NULL;

-- AlterTable
ALTER TABLE `sensor_data_nutrisi` DROP COLUMN `value`,
    ADD COLUMN `nutrisi` DOUBLE NOT NULL,
    ADD COLUMN `sensor_id` INTEGER NOT NULL;

-- AlterTable
ALTER TABLE `sensor_data_ph` DROP COLUMN `value`,
    ADD COLUMN `ph` DOUBLE NOT NULL,
    ADD COLUMN `sensor_id` INTEGER NOT NULL;

-- AlterTable
ALTER TABLE `sensor_data_suhu` DROP COLUMN `value`,
    ADD COLUMN `sensor_id` INTEGER NOT NULL,
    ADD COLUMN `suhu` DOUBLE NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX `Data_Current_Kelembaban_sensor_id_key` ON `Data_Current_Kelembaban`(`sensor_id`);

-- CreateIndex
CREATE UNIQUE INDEX `Data_Current_Nutrisi_sensor_id_key` ON `Data_Current_Nutrisi`(`sensor_id`);

-- CreateIndex
CREATE UNIQUE INDEX `Data_Current_PH_sensor_id_key` ON `Data_Current_PH`(`sensor_id`);

-- CreateIndex
CREATE UNIQUE INDEX `Data_Current_Suhu_sensor_id_key` ON `Data_Current_Suhu`(`sensor_id`);

-- CreateIndex
CREATE INDEX `Sensor_Data_Kelembaban_sensor_id_idx` ON `Sensor_Data_Kelembaban`(`sensor_id`);

-- CreateIndex
CREATE INDEX `Sensor_Data_Kelembaban_timestamp_idx` ON `Sensor_Data_Kelembaban`(`timestamp`);

-- CreateIndex
CREATE INDEX `Sensor_Data_Nutrisi_sensor_id_idx` ON `Sensor_Data_Nutrisi`(`sensor_id`);

-- CreateIndex
CREATE INDEX `Sensor_Data_Nutrisi_timestamp_idx` ON `Sensor_Data_Nutrisi`(`timestamp`);

-- CreateIndex
CREATE INDEX `Sensor_Data_PH_sensor_id_idx` ON `Sensor_Data_PH`(`sensor_id`);

-- CreateIndex
CREATE INDEX `Sensor_Data_PH_timestamp_idx` ON `Sensor_Data_PH`(`timestamp`);

-- CreateIndex
CREATE INDEX `Sensor_Data_Suhu_sensor_id_idx` ON `Sensor_Data_Suhu`(`sensor_id`);

-- CreateIndex
CREATE INDEX `Sensor_Data_Suhu_timestamp_idx` ON `Sensor_Data_Suhu`(`timestamp`);

-- AddForeignKey
ALTER TABLE `Data_Current_Nutrisi` ADD CONSTRAINT `Data_Current_Nutrisi_sensor_id_fkey` FOREIGN KEY (`sensor_id`) REFERENCES `Sensor`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Data_Current_PH` ADD CONSTRAINT `Data_Current_PH_sensor_id_fkey` FOREIGN KEY (`sensor_id`) REFERENCES `Sensor`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Data_Current_Suhu` ADD CONSTRAINT `Data_Current_Suhu_sensor_id_fkey` FOREIGN KEY (`sensor_id`) REFERENCES `Sensor`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Data_Current_Kelembaban` ADD CONSTRAINT `Data_Current_Kelembaban_sensor_id_fkey` FOREIGN KEY (`sensor_id`) REFERENCES `Sensor`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Sensor_Data_Nutrisi` ADD CONSTRAINT `Sensor_Data_Nutrisi_sensor_id_fkey` FOREIGN KEY (`sensor_id`) REFERENCES `Sensor`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Sensor_Data_PH` ADD CONSTRAINT `Sensor_Data_PH_sensor_id_fkey` FOREIGN KEY (`sensor_id`) REFERENCES `Sensor`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Sensor_Data_Suhu` ADD CONSTRAINT `Sensor_Data_Suhu_sensor_id_fkey` FOREIGN KEY (`sensor_id`) REFERENCES `Sensor`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Sensor_Data_Kelembaban` ADD CONSTRAINT `Sensor_Data_Kelembaban_sensor_id_fkey` FOREIGN KEY (`sensor_id`) REFERENCES `Sensor`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
