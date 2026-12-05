UPDATE `Member` AS member
JOIN `Period` AS period ON period.id = member.periodId
JOIN (
  SELECT 'M. Fakhriy Nugraha' AS name, 'fakhriy' AS file
  UNION ALL SELECT 'Yusuf Parmadi Wanza', 'yusuf'
  UNION ALL SELECT 'M. Farrel Reyza Akbar', 'farrel'
  UNION ALL SELECT 'Fiqih', 'fiqih'
  UNION ALL SELECT 'Fiqih Retsu Hamdani', 'fiqih'
  UNION ALL SELECT 'Ichsan Anggoro', 'ichsan'
  UNION ALL SELECT 'Setiana Nastiti', 'setiana'
  UNION ALL SELECT 'M. Irham Rabbani', 'irham'
  UNION ALL SELECT 'Muhammad Hafidzar', 'hafidzar'
) AS portrait ON portrait.name = member.name
SET member.name = IF(portrait.file = 'fiqih', 'Fiqih Retsu Hamdani', member.name),
    member.photo = CONCAT('/images/pengurus/', portrait.file, '-1.webp'),
    member.alternatePhoto = CONCAT('/images/pengurus/', portrait.file, '-2.webp')
WHERE period.label = '2025/2026';
