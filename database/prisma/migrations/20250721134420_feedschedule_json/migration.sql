/*
  Warnings:

  - You are about to drop the column `duration` on the `feedschedule` table. All the data in the column will be lost.
  - You are about to drop the column `isActive` on the `feedschedule` table. All the data in the column will be lost.
  - You are about to drop the column `schedule` on the `feedschedule` table. All the data in the column will be lost.
  - You are about to drop the column `title` on the `feedschedule` table. All the data in the column will be lost.
  - Added the required column `malam` to the `FeedSchedule` table without a default value. This is not possible if the table is not empty.
  - Added the required column `pagi` to the `FeedSchedule` table without a default value. This is not possible if the table is not empty.
  - Added the required column `siang` to the `FeedSchedule` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `feedschedule` DROP COLUMN `duration`,
    DROP COLUMN `isActive`,
    DROP COLUMN `schedule`,
    DROP COLUMN `title`,
    ADD COLUMN `malam` JSON NOT NULL,
    ADD COLUMN `pagi` JSON NOT NULL,
    ADD COLUMN `siang` JSON NOT NULL,
    MODIFY `id` INTEGER NOT NULL AUTO_INCREMENT;
