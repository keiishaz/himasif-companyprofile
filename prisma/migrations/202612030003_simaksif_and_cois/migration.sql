START TRANSACTION;

UPDATE `Application`
SET url = 'https://simaksif.siunib.org/', updatedAt = CURRENT_TIMESTAMP(3)
WHERE id = 1 AND name = 'SIMAKSIF';

UPDATE `Activity`
SET title = 'COIS 2026',
    category = 'Kegiatan HIMASIF',
    description = 'COIS 2026 merupakan salah satu kegiatan HIMASIF Universitas Bengkulu.',
    body = NULL,
    date = NULL,
    url = NULL,
    updatedAt = CURRENT_TIMESTAMP(3)
WHERE title = 'Webinar Business Intelligence'
  AND url = 'https://engineering.unib.ac.id/bis/video-post/';

COMMIT;
