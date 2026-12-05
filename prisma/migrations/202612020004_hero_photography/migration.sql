UPDATE `HeroPhoto`
SET `src` = '/images/hero/kolaborasi.webp',
    `alt` = 'Tiga anggota HIMASIF duduk bersama dengan laptop'
WHERE `slot` = 0 AND `src` = '/images/hero/kampus.webp';

UPDATE `HeroPhoto`
SET `src` = '/images/hero/inovasi.webp',
    `alt` = 'Mahasiswa mengenakan jaket biru bertuliskan HIMASIF'
WHERE `slot` = 1 AND `src` = '/images/hero/jaket.webp';

UPDATE `HeroPhoto`
SET `src` = '/images/hero/kontribusi.webp',
    `alt` = 'Anggota HIMASIF saling merangkul di bawah bendera himpunan'
WHERE `slot` = 2 AND `src` = '/images/hero/kebersamaan.webp';
