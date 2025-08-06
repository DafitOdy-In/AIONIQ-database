-- CreateTable
CREATE TABLE `Data_Current_Amonia` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `amonia` DOUBLE NOT NULL,
    `timestamp` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `id_sensor` INTEGER NOT NULL,

    UNIQUE INDEX `Data_Current_Amonia_id_sensor_key`(`id_sensor`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Sensor_Data_Amonia` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `amonia` DOUBLE NOT NULL,
    `timestamp` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `id_sensor` INTEGER NOT NULL,

    INDEX `Sensor_Data_Amonia_id_sensor_idx`(`id_sensor`),
    INDEX `Sensor_Data_Amonia_timestamp_idx`(`timestamp`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `Data_Current_Amonia` ADD CONSTRAINT `Data_Current_Amonia_id_sensor_fkey` FOREIGN KEY (`id_sensor`) REFERENCES `Sensor`(`id_sensor`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Sensor_Data_Amonia` ADD CONSTRAINT `Sensor_Data_Amonia_id_sensor_fkey` FOREIGN KEY (`id_sensor`) REFERENCES `Sensor`(`id_sensor`) ON DELETE RESTRICT ON UPDATE CASCADE;
