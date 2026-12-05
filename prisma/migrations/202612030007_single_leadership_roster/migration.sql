-- Keep edits from the active term and restore missing data from the original roster.
DELETE previous FROM `Officer` previous
JOIN `LeadershipSettings` settings ON settings.id = 1
LEFT JOIN `Officer` current ON current.period = settings.activePeriod AND current.slot = previous.slot
WHERE previous.period <> settings.activePeriod
  AND (previous.period <> '2025/2026' OR current.slot IS NOT NULL);

DELETE previous FROM `DepartmentPhoto` previous
JOIN `LeadershipSettings` settings ON settings.id = 1
LEFT JOIN `DepartmentPhoto` current ON current.period = settings.activePeriod AND current.division = previous.division
WHERE previous.period <> settings.activePeriod
  AND (previous.period <> '2025/2026' OR current.id IS NOT NULL);

ALTER TABLE `LeadershipSettings` ADD COLUMN `periodLabel` VARCHAR(110) NULL;
UPDATE `LeadershipSettings` settings
JOIN `LeadershipPeriod` period ON period.id = settings.activePeriod
SET settings.periodLabel = period.label;

ALTER TABLE `LeadershipSettings` DROP FOREIGN KEY `LeadershipSettings_activePeriod_fkey`;
ALTER TABLE `LeadershipSettings`
  DROP INDEX `LeadershipSettings_activePeriod_key`,
  DROP COLUMN `activePeriod`,
  MODIFY `periodLabel` VARCHAR(110) NOT NULL;

ALTER TABLE `Officer` DROP FOREIGN KEY `Officer_period_fkey`;
ALTER TABLE `Officer` DROP PRIMARY KEY, DROP COLUMN `period`, ADD PRIMARY KEY (`slot`);

ALTER TABLE `DepartmentPhoto` DROP FOREIGN KEY `DepartmentPhoto_period_fkey`;
ALTER TABLE `DepartmentPhoto`
  DROP INDEX `DepartmentPhoto_period_division_createdAt_idx`,
  DROP COLUMN `period`,
  ADD INDEX `DepartmentPhoto_division_createdAt_idx` (`division`, `createdAt`);

DROP TABLE `LeadershipPeriod`;
