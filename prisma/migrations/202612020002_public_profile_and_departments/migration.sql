ALTER TABLE Department
    ADD COLUMN slug VARCHAR(100) NULL,
    ADD COLUMN description TEXT NULL,
    ADD COLUMN photo VARCHAR(250) NULL,
    ADD UNIQUE INDEX Department_slug_key (slug);

-- Replace the original starter copy only. Preserve edits made in the CMS.

UPDATE SiteProfile SET description = 'HIMASIF adalah ruang bagi mahasiswa Sistem Informasi Universitas Bengkulu untuk mengembangkan potensi, menyampaikan aspirasi, dan berkarya bersama.'
WHERE id = 1 AND BINARY description = 'HIMASIF adalah himpunan mahasiswa Program Studi Sistem Informasi, Fakultas Teknik, Universitas Bengkulu. Di sini, mahasiswa mengembangkan kemampuan, membangun kebersamaan, dan berkontribusi melalui kegiatan akademik, organisasi, dan teknologi.';

UPDATE SiteProfile SET history = 'HIMASIF diresmikan pada 24 April 2018 di Universitas Bengkulu. Mahasiswa Sistem Informasi Fakultas Teknik membentuk himpunan ini sebagai wadah untuk belajar, mengembangkan kemampuan, dan menyalurkan aspirasi. Berlandaskan semangat kekeluargaan dan Tri Dharma Perguruan Tinggi, HIMASIF mendorong pengembangan teknologi informasi berbasis bisnis serta pengabdian kepada masyarakat.'
WHERE id = 1 AND BINARY history = 'Sebagai wadah mahasiswa Sistem Informasi, HIMASIF mempertemukan mahasiswa lintas angkatan untuk belajar dan berorganisasi bersama.';

UPDATE SiteProfile SET vision = 'Menjadikan HIMASIF sebagai organisasi yang kompeten, adaptif, kolaboratif, dan mewadahi pengembangan potensi anggota HIMASIF.'
WHERE id = 1 AND BINARY vision = 'Menjadi wadah bagi mahasiswa Sistem Informasi untuk mengembangkan kemampuan, menyampaikan aspirasi, dan berkarya bersama.';

UPDATE SiteProfile SET mission = JSON_ARRAY('Menumbuhkan rasa kekeluargaan antaranggota HIMASIF.', 'Menjadi wadah aspirasi bagi anggota HIMASIF.', 'Menjalin kerja sama dengan pihak internal dan eksternal HIMASIF.', 'Menyelenggarakan program kerja yang kreatif dan inovatif.', 'Meningkatkan kualitas HIMASIF di bidang ilmu pengetahuan dan teknologi.', 'Menyelenggarakan pengabdian kepada masyarakat di bidang sistem informasi.')
WHERE id = 1 AND mission = JSON_ARRAY('Mendukung pengembangan akademik, minat, dan keterampilan mahasiswa.', 'Membangun kerja sama antaranggota dan dengan organisasi lain.', 'Mewadahi aspirasi mahasiswa dan kegiatan pengabdian masyarakat.', 'Mengembangkan solusi digital yang menjawab kebutuhan organisasi.');

UPDATE Department SET slug = 'psdm', description = 'PSDM memetakan minat dan bakat anggota serta menyediakan ruang untuk mengembangkannya. Divisi ini mewadahi aspirasi akademik dan nonakademik, mempererat hubungan dengan alumni, dan mendorong kegiatan keilmuan di bidang teknologi informasi berbasis bisnis.'
WHERE name = 'PSDM' AND slug IS NULL;

UPDATE Member AS m JOIN Department AS d ON d.id = m.departmentId
SET m.role = 'Kepala Divisi'
WHERE d.slug = 'psdm' AND m.name = 'Farouq Mazka' AND m.role IS NULL;

UPDATE Department SET slug = 'kaderisasi', description = 'Kaderisasi mendampingi calon anggota baru dalam mengenal HIMASIF dan belajar berorganisasi. Divisi ini menjaga hubungan antara kader dan pengurus serta melanjutkan pendampingan setelah rangkaian kaderisasi formal selesai.'
WHERE name = 'Kaderisasi' AND slug IS NULL;

UPDATE Member AS m JOIN Department AS d ON d.id = m.departmentId
SET m.role = 'Kepala Divisi'
WHERE d.slug = 'kaderisasi' AND m.name = 'Fiqih' AND m.role IS NULL;

UPDATE Department SET slug = 'pengabdian-masyarakat', description = 'Divisi Pengabdian Masyarakat membawa pengetahuan sistem informasi ke tengah masyarakat melalui kegiatan sosial dan edukasi teknologi bagi pelajar di Bengkulu. Divisi ini turut mendorong pemanfaatan teknologi yang memperhatikan kebutuhan masyarakat dan lingkungan.'
WHERE name = 'Pengabdian Masyarakat' AND slug IS NULL;

UPDATE Member AS m JOIN Department AS d ON d.id = m.departmentId
SET m.role = 'Kepala Divisi'
WHERE d.slug = 'pengabdian-masyarakat' AND m.name = 'Ichsan Anggoro' AND m.role IS NULL;

UPDATE Department SET slug = 'medinfo', description = 'Media dan Informasi mengelola kanal komunikasi HIMASIF dan membuat konten visual, tulisan, serta audio. Divisi ini menyampaikan informasi kegiatan dan program kerja kepada anggota maupun masyarakat.'
WHERE name = 'Medinfo' AND slug IS NULL;

UPDATE Member AS m JOIN Department AS d ON d.id = m.departmentId
SET m.role = 'Kepala Divisi'
WHERE d.slug = 'medinfo' AND m.name = 'Setiana Nastiti' AND m.role IS NULL;

UPDATE Department SET slug = 'kesekretariatan', description = 'Kesekretariatan mengelola arsip, data organisasi, dan inventaris HIMASIF. Divisi ini membantu setiap bidang menjalankan administrasi, mencatat kegiatan, dan menyalurkan informasi yang dibutuhkan.'
WHERE name = 'Kesekretariatan' AND slug IS NULL;

UPDATE Member AS m JOIN Department AS d ON d.id = m.departmentId
SET m.role = 'Kepala Divisi'
WHERE d.slug = 'kesekretariatan' AND m.name = 'M. Irham Rabbani' AND m.role IS NULL;

UPDATE Department SET slug = 'kerohanian', description = 'Kerohanian menyelenggarakan kegiatan untuk mendukung kehidupan spiritual anggota sesuai keyakinan masing-masing. Divisi ini juga menjalin silaturahmi dengan organisasi kerohanian di dalam dan di luar Universitas Bengkulu.'
WHERE name = 'Kerohanian' AND slug IS NULL;

UPDATE Member AS m JOIN Department AS d ON d.id = m.departmentId
SET m.role = 'Kepala Divisi'
WHERE d.slug = 'kerohanian' AND m.name = 'Muhammad Hafidzar' AND m.role IS NULL;

INSERT INTO Member (id, name, role, periodId, position)
SELECT UUID(), 'M. Farrel Reyza Akbar', 'Bendahara Umum', p.id, 2
FROM Period AS p JOIN SiteProfile AS s ON s.id = 1
WHERE (p.id = s.activePeriodId OR p.label = 'Kepengurusan HIMASIF')
  AND EXISTS (SELECT 1 FROM Member AS m WHERE m.periodId = p.id AND m.departmentId IS NULL AND m.role = 'Ketua Umum' AND m.name = 'M. Fakhriy Nugraha')
  AND EXISTS (SELECT 1 FROM Member AS m WHERE m.periodId = p.id AND m.departmentId IS NULL AND m.role = 'Sekretaris Umum' AND m.name = 'Yusuf Parmadi Wanza')
  AND NOT EXISTS (SELECT 1 FROM Member AS m WHERE m.periodId = p.id AND m.departmentId IS NULL AND (m.role = 'Bendahara Umum' OR m.name = 'M. Farrel Reyza Akbar'))
ORDER BY (p.id = s.activePeriodId) DESC
LIMIT 1;
