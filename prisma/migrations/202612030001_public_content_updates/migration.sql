START TRANSACTION;

UPDATE `Member` AS member
JOIN `Period` AS period ON period.id = member.periodId
JOIN `Department` AS department ON department.id = member.departmentId
SET member.photo = '/images/pengurus/farouq-1.webp',
    member.alternatePhoto = '/images/pengurus/farouq-2.webp'
WHERE period.label = '2025/2026'
  AND department.slug = 'psdm'
  AND member.name = 'Farouq Mazka';

UPDATE `Member` AS member
JOIN `Period` AS period ON period.id = member.periodId
JOIN `Department` AS department ON department.id = member.departmentId
SET member.name = 'Fiqih Restu Hamdani'
WHERE period.label = '2025/2026'
  AND department.slug = 'kaderisasi'
  AND member.name = 'Fiqih Retsu Hamdani';

UPDATE `Contact`
SET url = 'https://www.tiktok.com/@himasifunib_?is_from_webapp=1&sender_device=pc'
WHERE kind = 'tiktok';

UPDATE `Contact`
SET url = 'mailto:himasifftunib@gmail.com',
    description = 'himasifftunib@gmail.com'
WHERE kind = 'email';

COMMIT;
