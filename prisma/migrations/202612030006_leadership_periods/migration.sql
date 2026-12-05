CREATE TABLE `LeadershipPeriod` (
  `id` VARCHAR(110) NOT NULL,
  `label` VARCHAR(110) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE INDEX `LeadershipPeriod_label_key` (`label`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

INSERT INTO `LeadershipPeriod` (`id`, `label`)
SELECT period, period FROM (
  SELECT `period` FROM `Officer`
  UNION SELECT `period` FROM `DepartmentPhoto`
  UNION SELECT '2025/2026'
) existing_periods;

CREATE TABLE `LeadershipSettings` (
  `id` INTEGER NOT NULL,
  `activePeriod` VARCHAR(110) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE INDEX `LeadershipSettings_activePeriod_key` (`activePeriod`),
  CONSTRAINT `LeadershipSettings_activePeriod_fkey` FOREIGN KEY (`activePeriod`)
    REFERENCES `LeadershipPeriod` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

INSERT INTO `LeadershipSettings` (`id`, `activePeriod`) VALUES (1, '2025/2026');

ALTER TABLE `Officer` ADD CONSTRAINT `Officer_period_fkey` FOREIGN KEY (`period`)
  REFERENCES `LeadershipPeriod` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `DepartmentPhoto` ADD CONSTRAINT `DepartmentPhoto_period_fkey` FOREIGN KEY (`period`)
  REFERENCES `LeadershipPeriod` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;
