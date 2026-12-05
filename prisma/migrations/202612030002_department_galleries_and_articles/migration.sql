CREATE TABLE `DepartmentPhoto` (
  `id` VARCHAR(36) NOT NULL,
  `departmentId` VARCHAR(36) NOT NULL,
  `periodId` VARCHAR(36) NOT NULL,
  `src` VARCHAR(250) NOT NULL,
  `width` INTEGER NULL,
  `height` INTEGER NULL,
  `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  INDEX `DepartmentPhoto_periodId_departmentId_createdAt_idx`(`periodId`, `departmentId`, `createdAt`),
  PRIMARY KEY (`id`),
  CONSTRAINT `DepartmentPhoto_departmentId_fkey` FOREIGN KEY (`departmentId`) REFERENCES `Department`(`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `DepartmentPhoto_periodId_fkey` FOREIGN KEY (`periodId`) REFERENCES `Period`(`id`) ON DELETE CASCADE ON UPDATE CASCADE
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

ALTER TABLE `Activity` ADD COLUMN `body` MEDIUMTEXT NULL;

INSERT INTO `DepartmentPhoto` (`id`, `departmentId`, `periodId`, `src`)
SELECT UUID(), department.id, profile.activePeriodId, department.photo
FROM `Department` AS department
JOIN `SiteProfile` AS profile ON profile.id = 1 AND profile.activePeriodId IS NOT NULL
WHERE department.photo IS NOT NULL AND department.photo <> '';

UPDATE `Activity`
SET body = CONCAT_WS(CONCAT(CHAR(10), CHAR(10)),
  'Himpunan Mahasiswa Sistem Informasi Fakultas Teknik Universitas Bengkulu kembali menggelar Anniversary and Gathering of Information System (AGATIS) pada 2026. Rangkaian Dies Natalis ini mempertemukan peserta melalui kompetisi akademik dan nonakademik.',
  'Dalam kategori akademik, AGATIS membuka lomba poster, esai, dan rencana bisnis berskala internasional. Peserta juga dapat mengikuti turnamen Mobile Legends dan futsal.',
  'Turnamen futsal berlangsung pada 29–30 Agustus 2026 dan diikuti 16 tim dari berbagai daerah di Provinsi Bengkulu. UKM Bola FMIPA Universitas Bengkulu menempati peringkat ketiga. Universitas Bengkulu mendokumentasikan hasil tersebut dalam kabar prestasi mahasiswanya.')
WHERE title = 'AGATIS 2026' AND url = 'https://www.unib.ac.id/mahasiswa-fmipa-unib-torehkan-prestasi-di-tingkat-regional-nasional-dan-internasional/';

UPDATE `Activity`
SET body = CONCAT_WS(CONCAT(CHAR(10), CHAR(10)),
  'HIMASIF dan Program Studi Sistem Informasi Universitas Bengkulu mengangkat Business Intelligence dalam webinar pada 22 Juni 2022. Kegiatan ini menjadi bagian dari rangkaian AGATIS dengan fokus pada pemanfaatan data dalam pengambilan keputusan.',
  'Business Intelligence membantu mengubah data yang tersebar menjadi informasi yang bisa dipakai untuk menjawab pertanyaan. Laporan dan visualisasi, misalnya, dapat memudahkan pengguna membandingkan hasil antarperiode, melihat perubahan, dan menentukan hal yang perlu ditelusuri lebih lanjut.',
  'Bagi mahasiswa Sistem Informasi, topik ini mempertemukan kemampuan mengolah data dengan kebutuhan organisasi. Angka yang disajikan perlu memiliki konteks agar pembaca bisa memahami apa yang berubah dan mengapa perubahan itu perlu ditindaklanjuti.')
WHERE title = 'Webinar Business Intelligence' AND url = 'https://engineering.unib.ac.id/bis/video-post/';

UPDATE `Contact`
SET url = 'https://www.tiktok.com/@himasifunib_'
WHERE kind = 'tiktok';
