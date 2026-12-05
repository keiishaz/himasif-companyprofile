UPDATE `Contact`
SET url = 'https://youtube.com/@himasifunib?si=6LqlHU00Qs_wblNl',
    description = 'Video kegiatan mahasiswa sistem informasi'
WHERE kind = 'youtube'
  AND url = 'https://www.youtube.com/channel/UChfyf5c5HoImadXiS0Pcf3g'
  AND description = 'Video kegiatan dan karya mahasiswa';
