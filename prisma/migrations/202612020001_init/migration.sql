-- CreateTable
CREATE TABLE `SiteProfile` (
    `id` INTEGER NOT NULL DEFAULT 1,
    `description` TEXT NOT NULL,
    `history` TEXT NOT NULL,
    `location` VARCHAR(180) NOT NULL,
    `motto` VARCHAR(180) NOT NULL,
    `vision` TEXT NOT NULL,
    `mission` JSON NOT NULL,
    `activePeriodId` VARCHAR(36) NULL,
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Statistic` (
    `id` VARCHAR(36) NOT NULL,
    `label` VARCHAR(100) NOT NULL,
    `value` INTEGER NOT NULL,
    `position` INTEGER NOT NULL DEFAULT 0,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Period` (
    `id` VARCHAR(36) NOT NULL,
    `label` VARCHAR(110) NOT NULL,

    UNIQUE INDEX `Period_label_key`(`label`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Department` (
    `id` VARCHAR(36) NOT NULL,
    `name` VARCHAR(100) NOT NULL,

    UNIQUE INDEX `Department_name_key`(`name`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Member` (
    `id` VARCHAR(36) NOT NULL,
    `name` VARCHAR(110) NOT NULL,
    `role` VARCHAR(100) NULL,
    `periodId` VARCHAR(36) NOT NULL,
    `departmentId` VARCHAR(36) NULL,
    `photo` VARCHAR(250) NULL,
    `alternatePhoto` VARCHAR(250) NULL,
    `position` INTEGER NOT NULL DEFAULT 0,

    INDEX `Member_periodId_position_idx`(`periodId`, `position`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Activity` (
    `id` VARCHAR(36) NOT NULL,
    `title` VARCHAR(140) NOT NULL,
    `category` VARCHAR(100) NOT NULL,
    `description` TEXT NOT NULL,
    `image` VARCHAR(250) NULL,
    `alt` VARCHAR(200) NULL,
    `url` VARCHAR(800) NULL,
    `date` DATE NULL,
    `position` INTEGER NOT NULL DEFAULT 0,
    `published` BOOLEAN NOT NULL DEFAULT false,
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `Activity_published_position_idx`(`published`, `position`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Application` (
    `id` INTEGER NOT NULL DEFAULT 1,
    `name` VARCHAR(70) NOT NULL,
    `description` TEXT NOT NULL,
    `url` VARCHAR(800) NULL,
    `screenshot` VARCHAR(250) NULL,
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Contact` (
    `kind` VARCHAR(30) NOT NULL,
    `name` VARCHAR(60) NOT NULL,
    `description` VARCHAR(180) NOT NULL,
    `url` VARCHAR(800) NULL,
    `position` INTEGER NOT NULL DEFAULT 0,

    PRIMARY KEY (`kind`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `HeroPhoto` (
    `slot` INTEGER NOT NULL,
    `label` VARCHAR(30) NOT NULL,
    `src` VARCHAR(250) NOT NULL,
    `alt` VARCHAR(200) NOT NULL,

    PRIMARY KEY (`slot`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `MediaAsset` (
    `id` VARCHAR(36) NOT NULL,
    `name` VARCHAR(140) NOT NULL,
    `content` MEDIUMBLOB NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Admin` (
    `id` VARCHAR(36) NOT NULL,
    `email` VARCHAR(254) NOT NULL,
    `passwordHash` VARCHAR(180) NOT NULL,

    UNIQUE INDEX `Admin_email_key`(`email`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Session` (
    `digest` CHAR(64) NOT NULL,
    `adminId` VARCHAR(36) NOT NULL,
    `expiresAt` DATETIME(3) NOT NULL,

    INDEX `Session_expiresAt_idx`(`expiresAt`),
    PRIMARY KEY (`digest`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `LoginWindow` (
    `bucket` INTEGER NOT NULL,
    `attempts` INTEGER NOT NULL,

    PRIMARY KEY (`bucket`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `SiteProfile` ADD CONSTRAINT `SiteProfile_activePeriodId_fkey` FOREIGN KEY (`activePeriodId`) REFERENCES `Period`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Member` ADD CONSTRAINT `Member_periodId_fkey` FOREIGN KEY (`periodId`) REFERENCES `Period`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Member` ADD CONSTRAINT `Member_departmentId_fkey` FOREIGN KEY (`departmentId`) REFERENCES `Department`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Session` ADD CONSTRAINT `Session_adminId_fkey` FOREIGN KEY (`adminId`) REFERENCES `Admin`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
