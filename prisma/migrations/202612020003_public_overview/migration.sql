UPDATE Period AS starter
LEFT JOIN Period AS named ON named.label = '2025/2026'
SET starter.label = '2025/2026'
WHERE starter.label = 'Kepengurusan HIMASIF' AND named.id IS NULL;

UPDATE SiteProfile
SET motto = 'Mengabdi pada negeri, kembangkan teknologi'
WHERE id = 1 AND BINARY motto = 'Mengabdi pada negeri, kembangkan teknologi!';
