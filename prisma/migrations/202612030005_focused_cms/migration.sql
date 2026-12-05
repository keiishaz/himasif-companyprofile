-- Officer roles, division slugs and the active period are defined in source.
CREATE TABLE `Officer` (
  `period` VARCHAR(110) NOT NULL,
  `slot` VARCHAR(100) NOT NULL,
  `name` VARCHAR(110) NOT NULL,
  `photo` VARCHAR(250) NULL,
  `alternatePhoto` VARCHAR(250) NULL,
  PRIMARY KEY (`period`, `slot`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

INSERT INTO `Officer` (`period`, `slot`, `name`, `photo`, `alternatePhoto`)
SELECT period, slot, name, photo, alternatePhoto
FROM (
  SELECT candidates.*, ROW_NUMBER() OVER (
    PARTITION BY period, slot ORDER BY position, id
  ) AS candidate_rank
  FROM (
    SELECT p.label AS period,
           CASE WHEN m.departmentId IS NULL THEN m.role ELSE d.slug END AS slot,
           m.name, m.photo, m.alternatePhoto, m.position, m.id
    FROM `Member` m
    JOIN `Period` p ON p.id = m.periodId
    LEFT JOIN `Department` d ON d.id = m.departmentId
    WHERE m.departmentId IS NULL
       OR m.role = 'Kepala' OR m.role LIKE 'Kepala %'
  ) candidates
  WHERE slot IS NOT NULL AND slot <> ''
) ranked
WHERE candidate_rank = 1;

ALTER TABLE `DepartmentPhoto`
  ADD COLUMN `period` VARCHAR(110) NULL,
  ADD COLUMN `division` VARCHAR(100) NULL;

UPDATE `DepartmentPhoto` photo
JOIN `Department` d ON d.id = photo.departmentId
JOIN `Period` p ON p.id = photo.periodId
SET photo.period = p.label, photo.division = COALESCE(d.slug, d.id);

ALTER TABLE `DepartmentPhoto` DROP FOREIGN KEY `DepartmentPhoto_departmentId_fkey`;
ALTER TABLE `DepartmentPhoto` DROP FOREIGN KEY `DepartmentPhoto_periodId_fkey`;
ALTER TABLE `DepartmentPhoto`
  DROP INDEX `DepartmentPhoto_periodId_departmentId_createdAt_idx`,
  DROP COLUMN `departmentId`,
  DROP COLUMN `periodId`,
  MODIFY `period` VARCHAR(110) NOT NULL,
  MODIFY `division` VARCHAR(100) NOT NULL,
  ADD INDEX `DepartmentPhoto_period_division_createdAt_idx` (`period`, `division`, `createdAt`);

DROP TABLE `SiteProfile`, `Statistic`, `Application`, `Contact`, `HeroPhoto`;
DROP TABLE `Member`;
DROP TABLE `Department`, `Period`;
