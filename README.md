# HIMASIF Universitas Bengkulu

Situs profil dan dashboard HIMASIF Universitas Bengkulu. Aplikasi memakai Next.js, Prisma, dan MySQL.

## Menjalankan secara lokal

Gunakan Node.js 24 dan MySQL 8, misalnya MySQL bawaan Laragon.

```sh
npm ci
npm run dev
```

Buka [localhost:3000](http://localhost:3000). Saat database belum dikonfigurasi, situs publik menampilkan konten dari kode.

## Mengaktifkan dashboard

1. Buat database MySQL berkarakter `utf8mb4` dan akun database dengan akses ke database tersebut.
2. Salin [.env.example](.env.example) ke `.env`, lalu isi `DATABASE_URL` dan `SITE_URL`. Gunakan encoding URL pada kata sandi MySQL yang mengandung karakter khusus.
3. Terapkan migrasi dengan `npm run db:migrate`.
4. Untuk akun baru, isi `ADMIN_EMAIL` dan `ADMIN_PASSWORD` dengan kata sandi 12–128 karakter, lalu jalankan `npm run admin:create`. Hapus `ADMIN_PASSWORD` dari `.env` setelah akun dibuat. Perintah ini hanya membuat akun baru. Akun lama tetap dapat masuk dengan kata sandinya.
5. Mulai situs dan masuk di [localhost:3000/login](http://localhost:3000/login).

Pada versi yang masih memakai CMS lama, cadangkan database sebelum migrasi. Migrasi memindahkan nama pengurus dan foto ke struktur baru, lalu menghapus tabel pengaturan statis. Jalankan `npx prisma generate` dan mulai ulang server setelah perubahan skema pada instalasi yang sudah berjalan.

## Mengelola konten

- **Pengurus** mengatur teks periode kepengurusan, nama BPI, dan nama kepala divisi. Saat berganti kepengurusan, simpan teks periode yang baru lalu perbarui nama dan foto di daftar yang sama. Buka halaman sunting untuk mengganti atau memotong foto utama maupun foto kedua ke format persegi. Galeri divisi dikelola terpisah dari foto kepala divisi.
- **Kegiatan** membuat, menyunting, menerbitkan, dan menghapus liputan. Foto diunggah lewat formulir kegiatan. Kegiatan di database baru dimulai dengan daftar kosong.
- Profil, visi dan misi, statistik, foto beranda, daftar divisi, SIMAKSIF, dan kontak dibaca dari [src/data/himasif.ts](src/data/himasif.ts).

## Pemeriksaan lokal

```sh
npm run lint
npm test
npm run build
npm start
```

Untuk produksi, gunakan HTTPS pada `SITE_URL`. URL situs juga mengaktifkan canonical URL, gambar Open Graph, dan sitemap.
