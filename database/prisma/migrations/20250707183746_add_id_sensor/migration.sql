/*
  Warnings:

  - You are about to drop the column `label` on the `sensor` table. All the data in the column will be lost.
  - You are about to drop the column `name` on the `sensor` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[id_sensor]` on the table `Sensor` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `id_sensor` to the `Sensor` table without a default value. This is not possible if the table is not empty.
  - Added the required column `sensor_name` to the `Sensor` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX `Sensor_name_key` ON `sensor`;

-- AlterTable
ALTER TABLE `sensor` DROP COLUMN `label`,
    DROP COLUMN `name`,
    ADD COLUMN `description` VARCHAR(191) NULL,
    ADD COLUMN `id_sensor` INTEGER NOT NULL,
    ADD COLUMN `sensor_name` VARCHAR(191) NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX `Sensor_id_sensor_key` ON `Sensor`(`id_sensor`);
