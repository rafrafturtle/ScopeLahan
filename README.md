# ScopeLahan

Ruang belajar berbahasa Indonesia untuk mahasiswa yang mempelajari identifikasi lahan basah melalui citra satelit. Identitas visualnya mengambil inspirasi dari buku lapangan seorang penyelidik lingkungan.

## Menjalankan secara lokal

Prasyarat: Node.js **22.12.0 atau lebih baru** dan npm. Tidak memerlukan akun, kredensial, database, atau konfigurasi lingkungan.

```sh
npm ci
npm run dev
```

Buka URL lokal yang dicetak Vite (biasanya `http://127.0.0.1:5173`). Jalankan dari direktori proyek ini, tanpa folder proyek tambahan.

```sh
npm run lint
npm run typecheck
npm test
npm run build
npm run preview
```

Preview menggunakan hasil `dist/` (biasanya `http://127.0.0.1:4173`). Dev dan preview mendukung pemuatan langsung rute React Router. Hosting statis di masa depan harus menyediakan fallback ke `index.html` untuk rute aplikasi. Build produksi tidak membutuhkan koneksi ke layanan eksternal.

## Yang tersedia

- Beranda dengan urutan Pelajari → Amati → Identifikasi → Evaluasi.
- `/materi` dan tiga halaman materi bertipe di `/materi/:slug`.
- `/penyelidikan`: alur latihan serta batasan pengembangan yang dijelaskan secara terbuka.
- `/tentang`: tujuan, referensi, dan status verifikasi.
- Halaman 404, termasuk untuk slug materi yang tidak dikenal.
- Navigasi desktop dan seluler, fokus keyboard, pengurangan gerak, token warna OKLCH, skema SVG orisinal.

## Struktur

```text
src/components/          Shell, navigasi, dan skema bentang
src/features/materials/ Materi dan referensi bertipe
src/pages/              Halaman pembelajaran
src/tokens.css          Token desain terpusat
src/styles.css          Tata letak dan interaksi responsif
tests/                  Pemeriksaan render rute dan tujuan tautan
docs/                   Status, keputusan, dan sumber materi
```

## Batasan tahap ini

Belum ada citra satelit kurasi, contoh beranotasi, seleksi interaktif, evaluasi jawaban, autentikasi, atau penyimpanan kemajuan. Semua gambar bentang adalah ilustrasi skematis yang diberi label, bukan bukti ilmiah atau lokasi nyata.

Cakupan Indonesia, kategori awal sungai/rawa/mangrove/sawah, serta Google melalui Supabase dan mode tamu masih provisional. IoU 0,50 adalah ambang lokasi awal yang perlu diuji; bobot skor belum ditentukan. Supabase Free dan Cloudflare Pages Free merupakan rencana infrastruktur, belum terintegrasi atau diprovisikan.

Lihat [status proyek](docs/PROJECT_STATUS.md), [keputusan](docs/DECISIONS.md), [sumber materi](docs/CONTENT_SOURCES.md), dan [panduan kontributor](AGENTS.md).
