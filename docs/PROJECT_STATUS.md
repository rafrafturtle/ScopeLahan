# Status pengembangan ScopeLahan

**16 November 2026 — tahap pertama selesai: fondasi, identitas visual, navigasi, dan materi pengantar.**

## Sudah diterapkan

- Aplikasi React + TypeScript + Vite + React Router di direktori proyek langsung.
- npm lockfile; ESLint, pengecekan TypeScript, build produksi, dan tes rute.
- Shell dengan sidebar desktop serta disclosure navigasi seluler. State diperbarui, Escape menutup menu, fokus kembali ke tombol, dan pergantian halaman memfokuskan judul.
- Beranda dengan aksi materi dan pengantar penyelidikan serta urutan Pelajari → Amati → Identifikasi → Evaluasi.
- Daftar materi dan tiga catatan lengkap: Mengenal Citra Satelit, Mengenal Lahan Basah, Membaca Petunjuk pada Citra. Konten bertipe terpisah dari komponen; refleksi memakai disclosure HTML native.
- Pengantar penyelidikan yang menjelaskan rencana seleksi persegi panjang, klasifikasi, penjelasan hasil, serta batas tahap pengembangan.
- Tentang, referensi, status verifikasi, serta 404 untuk rute dan slug materi yang tidak dikenal.
- Token OKLCH, font sistem, ikon Lucide SVG, merek SVG orisinal, dan skema berlabel jelas. Tidak ada unduhan font/gambar atau layanan eksternal saat aplikasi berjalan.
- README, AGENTS, keputusan, sumber, serta status proyek ini.

## Pemeriksaan yang dijalankan

| Pemeriksaan | Hasil |
| --- | --- |
| Inspeksi direktori dan instruksi induk | Direktori kosong; tidak ditemukan AGENTS atau dokumentasi sebelumnya. Tidak ada Git repository sebelumnya. |
| Registry dan kompatibilitas | Versi stabil diperiksa. TypeScript 7 tidak kompatibel dengan peer lint tooling; seri 6.0 dipilih. Tidak memakai `--legacy-peer-deps`. |
| `npm ci` dari lockfile akhir | Lulus, 166 paket terpasang; audit instalasi: 0 kerentanan. |
| `npm ls minimatch` | Lulus; tooling memakai versi 11.0.8 yang ditambal melalui override. |
| `npm run lint` | Lulus, tanpa peringatan. |
| `npm run typecheck` | Lulus; diulang sebagai bagian build terakhir. |
| `npm test` | 2 tes lulus: render tujuh rute dan semua tujuan tautan internal; pemulihan rute/slug tidak dikenal. |
| `npm run build` | Lulus. JS sekitar 291,59 kB (gzip 92,70 kB), CSS sekitar 17,12 kB. |
| `npm run dev -- --port 5173 --strictPort` | Aplikasi berjalan dan HTTP 200 dikonfirmasi. Server pemeriksaan dihentikan setelah digunakan. |
| `npm run preview -- --port 4173 --strictPort` | Build produksi berjalan. Delapan URL langsung memberikan HTML SPA (HTTP 200); browser mengonfirmasi konten rute termasuk tampilan 404. |
| Navigasi browser | Aksi beranda, tautan materi, materi berikutnya, judul dokumen, pemuatan langsung tujuh rute, serta dua rute tidak dikenal diperiksa. |
| Navigasi seluler dan keyboard | Buka/tutup, `aria-expanded`, Escape, pengembalian fokus, tutup pada navigasi, pemilihan halaman yang sedang aktif, fokus H1 setelah pindah halaman, dan Enter pada refleksi diperiksa. |
| Tampilan responsif | Beranda desktop 1440×1000 dan laptop 1366×768; pengantar penyelidikan desktop; beranda/materi seluler 375×812; pemeriksaan lebar tablet 768×1024 dan lanskap 812×375. Tidak ditemukan overflow horizontal pada rute yang diuji. |
| Perbaikan dari pemeriksaan visual | Spasi judul dokumen, scrolling sidebar pada layar pendek, dan fokus saat memilih halaman aktif diperbaiki. Build akhir dimuat ulang dan diperiksa. |
| Kontras teks | Pasangan token utama diukur: teks/kertas 12,82:1; sekunder/kertas 6,64:1; hijau/kertas 6,73:1; teks tombol/hijau 7,16:1; teks sidebar/cokelat 7,05:1; sekunder sidebar 5,00:1; label skema 7,45:1. Cincin fokus/kertas 3,63:1. |
| Fokus tampak dan konsol | Outline tampak pada navigasi keyboard; tidak ada error/peringatan konsol pada sesi build produksi yang diperiksa. |
| Referensi | NASA dan Natural Resources Canada diperiksa; ringkasan resmi Ramsar diperiksa dengan keterbatasan HTTP 403 pada halaman penuh. Detail ada di CONTENT_SOURCES. |

Tes awal sempat mengikuti preload gambar sebagai tautan navigasi. Filter tes diperbaiki agar hanya mengikuti elemen anchor. Instalasi awal menemukan advisory transitif minimatch; override yang ditambal diterapkan dan instalasi bersih akhir bebas advisory. Hasil akhir di tabel menggantikan kegagalan awal tersebut.

Tangkapan layar pemeriksaan lokal disimpan di `.verification/desktop.jpg` dan `.verification/mobile.jpg`. Folder ini diabaikan Git. Server QA tidak diperlukan untuk build hasil `dist/` dan dihentikan setelah pemeriksaan.

## Batas verifikasi

- Browser yang diuji adalah Chromium di browser aplikasi. Belum diuji lintas browser, screen reader, perangkat sentuh fisik, atau penggunaan mahasiswa.
- Aturan `prefers-reduced-motion` diperiksa pada stylesheet; preferensi sistem tersebut tidak diemulasikan melalui browser. Tidak ada animasi berkelanjutan; transisi dinonaktifkan ketika preferensi aktif.
- Belum ada audit aksesibilitas formal. Nilai kontras di atas adalah pasangan token utama, bukan pernyataan sertifikasi WCAG seluruh aplikasi.
- Isi halaman penuh Ramsar belum dapat diperiksa karena HTTP 403. Teks produk dan dokumentasi menandai status terbatas.
- Tidak ada deployment, autentikasi, database, atau bukti efektivitas pembelajaran yang diuji atau diklaim.

## Pekerjaan berikutnya

1. Konfirmasi cakupan geografis dan kategori awal dengan pemilik produk/peninjau materi.
2. Kurasi satu citra berizin dengan rekam sumber, atribusi, lokasi, tanggal yang tersedia, metadata, batas target, bukti kelas, dan penjelasan. Jangan mengarang metadata.
3. Tampilkan satu contoh beranotasi, lalu bangun latihan persegi panjang terpandu dengan mouse, sentuh, dan alternatif keyboard.
4. Uji koordinat seleksi terhadap penskalaan citra, batas gambar, dan arah seret. Hitung IoU dalam koordinat gambar asli.
5. Evaluasi lokasi (ambang awal 0,50 yang dapat dikonfigurasi) dan klasifikasi terpisah. Periksa objek memanjang/melengkung serta aturan jawaban sepenuhnya benar. Bobot skor tetap terbuka.
6. Tambahkan tantangan identifikasi sesudah kasus terverifikasi. Autentikasi/kemajuan mengikuti kebutuhan fitur, bukan mendahului kurasi.

**Rekomendasi tahap berikutnya:** satu contoh citra terverifikasi dan satu latihan terarah yang utuh, sebelum menambah koleksi kasus atau integrasi layanan.
