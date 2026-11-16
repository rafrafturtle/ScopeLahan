# Keputusan ScopeLahan

## Dikonfirmasi

- Produk edukasi berbasis web, berbahasa Indonesia, untuk mahasiswa; perangkat utama laptop, mendukung tata letak seluler.
- Urutan pembelajaran: interpretasi dasar, jenis lahan basah, contoh beranotasi, latihan persegi panjang terpandu, tantangan identifikasi, ulasan hasil.
- Seleksi nantinya berbentuk persegi panjang dari gerakan seret; bukan poligon atau gambar bebas. Dukungan sentuh dan alternatif keyboard perlu disediakan.
- Ketepatan lokasi dan klasifikasi dievaluasi terpisah. Jawaban sepenuhnya benar mensyaratkan keduanya benar.
- **Ambang lokasi awal yang dapat dikonfigurasi: IoU ≥ 0,50.** Ini keputusan rancangan untuk fitur evaluasi mendatang; belum ada evaluator atau konfigurasi runtime karena gameplay belum diterapkan.
- IoU adalah luas irisan dibagi luas gabungan kotak pilihan dan acuan. Ambang harus dievaluasi dengan citra nyata; bentuk melengkung/memanjang dapat kurang terwakili kotak pembatas.
- Citra statis terkurasi, warna dan proporsi asli, tanpa API peta berbayar.
- React + TypeScript + Vite + React Router + plain CSS + npm lockfile. Backend sederhana; tanpa panel admin.
- Tema buku lapangan penyelidik lingkungan, light mode, warna aktual OKLCH. Referensi cokelat/krim/hijau/kuningan disesuaikan agar terbaca.
- Tahap ini lokal saja, tanpa deployment, push GitHub, kredensial, atau layanan eksternal.

## Asumsi provisional — belum disetujui

- Cakupan geografis: Indonesia.
- Kategori awal: sungai, rawa, mangrove, sawah. Kategori ini adalah calon objek belajar, bukan taksonomi ekologis yang saling eksklusif.
- Login Google melalui Supabase, disertai mode tamu. Belum ada autentikasi atau SDK Supabase.

## Rencana infrastruktur — belum terintegrasi

- Supabase Free untuk autentikasi dan kemajuan pengguna.
- Cloudflare Pages Free untuk frontend hasil build.
- Citra statis dibundel hanya jika izin penggunaannya memungkinkan.

## Pertanyaan terbuka

- Bobot skor akhir dan bentuk pelaporan: **belum ditentukan**.
- Bagaimana menguji ambang 0,50, variasi bentuk objek, dan kesepakatan anotator?
- Apa unit target (objek keseluruhan atau segmen), aturan kotak, serta bukti untuk kelas yang tumpang tindih?
- Sumber citra, lisensi, wilayah, tanggal, resolusi, dan jumlah kasus awal?
- Konfirmasi kategori, cakupan Indonesia, serta kebutuhan autentikasi/mode tamu.
- Peninjauan ahli materi dan uji pembelajaran mahasiswa belum dilaksanakan.

## Pilihan implementasi tahap pertama

- Lucide React untuk ikon SVG konsisten. Markah merek dan skema bentang dibuat orisinal.
- Font sistem sans dan serif: tanpa unduhan font atau akun eksternal.
- Navigasi seluler disclosure dalam alur dokumen, bukan overlay modal.
- Tidak menyimpan data atau kemajuan; tidak membuat kontrol akun palsu.
- TypeScript seri 6.0 dipilih untuk memenuhi batas peer `typescript-eslint` (<6.1.0). Tidak menggunakan pemaksaan peer dependency.
- Override `minimatch` ke seri 11 yang sudah ditambal untuk GHSA-g3hv-75wg-m249. Ini menyatukan versi lint tooling, termasuk dependensi transitif `@typescript-eslint/typescript-estree`. Hapus override bila upstream sudah memakai versi aman; lint dan instalasi bersih harus tetap lulus.
