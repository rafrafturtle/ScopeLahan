# ScopeLahan

## 28 November 2026 — Unduhan preview tambahan benar-benar dijalankan

Atas instruksi pengguna untuk menjalankan, batch baru `config.preview-more-20261128.json` memakai seed **2026112801**, 20 posisi baru (10 per kelas), tanpa ID yang sama dengan CSV batch sebelumnya. QA tuning tetap, output terpisah `data/imagery/previews/more-20261128` dan metadata sejajar. Tidak menjalankan ulang atau menimpa profil tuned yang memakai posisi lama.

Hasil: **9 PNG tambahan** (2 label kandidat Mangrove, 7 Rice paddies), **11 posisi gagal**, sehingga galeri gabungan `data/imagery/previews/index.html` kini memuat **30 PNG**. Kesembilan frame berukuran 800×600 RGB, 10m, 8×6km, dari sembilan scene berbeda pada 2024. Semua hash, grid, fingerprint, dimensi dan decoding PNG diperiksa; 21 file lama diperiksa SHA dan tetap utuh. Ini jumlah berkas preview, bukan tambahan sembilan soal.

Percobaan scene mencatat **93 quality_rejected**, **40 asset_does_not_cover_full_crop**, dan 20 lolos SCL; sembilan scene dipilih untuk sembilan preview. Maksimum rejected keseluruhan pada sukses 0,7054%, invalid 0%, rejected pusat 1,0%, margin awan pusat 0,0417%. Filter tidak dilonggarkan. Jarak minimal 10km berlaku dalam batch, bukan jaminan terhadap semua batch sebelumnya.

Manifest, contact sheet, README, report dan ringkasan ada dalam folder batch. `tools/imagery/preview-more-20261128-results.json` menyimpan ringkasan dan referensi scene/hash yang dapat diversikan. Gallery/catalog gabungan menempatkan batch baru lebih dulu. Pemeriksaan visual baru bersifat awal; belum memverifikasi kelas ekologis atau menambahkan target/threshold ke permainan. Pool aktif tetap **7 citra**.

Reproduksi batch yang sama memakai cache terverifikasi:

```powershell
.\.venv-imagery\Scripts\python.exe tools/imagery/sample_glwd.py --config tools/imagery/config.preview-more-20261128.json
.\.venv-imagery\Scripts\python.exe tools/imagery/fetch_previews.py --config tools/imagery/config.preview-more-20261128.json
.\.venv-imagery\Scripts\python.exe tools/imagery/build_gallery.py --config tools/imagery/config.preview-more-20261128.json
```


Aplikasi pembelajaran berbahasa Indonesia untuk mahasiswa yang mempelajari identifikasi lahan basah melalui citra satelit. Navigasi materi, tujuan belajar, pengamatan petunjuk, dan pembahasan menjadi prioritas antarmuka.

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


## 28 November 2026 — Tuning pemilihan foto, toleransi kotak, dan pool tujuh citra

Pool baru berisi **7 citra sumber berbeda**, revisi `2026-11-28.1`: lima sebelumnya ditambah lengkung alur kiri dari glwd-33-r16640-c67315 dan perairan sudut kanan-bawah dari glwd-33-r17686-c68795. Keduanya memakai preview RGB 500×500 utuh tanpa perubahan warna/piksel. Ada **21 preview lokal**, lima di antaranya kini dipakai bersama dua citra NASA/USGS; 16 lainnya tidak otomatis menjadi soal. Label kandidat Rice paddies tidak digunakan untuk menetapkan sawah. Target baru diperiksa secara visual dengan dukungan kelas air WorldCover 2021, bukan sertifikasi ahli. Kandidat glwd-33-r17542-c68453 ditunda karena fitur linear belum cukup terkonfirmasi sebagai alur air. Metadata, hash, kotak, keputusan dan keterbatasan ada di `tools/imagery/additional_case_review-20261128.json`.

`reference-box-variants-v2` mengambil nilai minimum dari patokan pergeseran v1 dan enam probe geometri: empat pergeseran diagonal 12px pada lebar referensi 340px (dibatasi frame), serta kotak berpusat sama dengan lebar dan tinggi 0,8×/1,2× (digeser ke dalam bila melewati tepi citra). Tidak menjanjikan gabungan kesalahan posisi dan ukuran lolos. Penilaian tetap IoU numerik penuh dan klasifikasi terpisah. Ini tuning instruksional melalui probe sintetis, belum kalibrasi empiris pengguna/ahli. Frame/target/pilihan lima kasus lama tetap; assessment baru memakai revisi baru. Semua revisi 24 November tetap recoverable dengan threshold/hasil lamanya.

| Citra | Ambang baru (tampilan) |
| --- | --- |
| Mamoré | 54,2% |
| Tambak Mahakam | 53,4% |
| Cabang sungai Borneo | 56,2% |
| Vegetasi pesisir 103,57° BT | 64,0% (sebelumnya 72,5%) |
| Sarawak | 64,0% (sebelumnya 67,4%) |
| Lengkung alur kiri tambahan | 63,3% |
| Perairan sudut kanan-bawah tambahan | 63,6% |

Nilai penuh dan rekam input ada di `tools/imagery/assessment-calibration-20261128.json`. Seluruh foto tetap menolak kotak seluruh frame, setengah lebar target, dan kotak jauh pada probe pengujian. Nilai tidak berubah mengikuti viewport. Pembatasan urutan tiga foto berbeda, penyimpanan, schema, evaluator legacy dan review tetap.

Pengambilan foto: profil opt-in `tools/imagery/config.tuned-20261128.json` memakai kembali 20 posisi expanded yang sudah ada, 24 hasil katalog / maksimal 8 pembacaan SCL per posisi. Semua scene yang diperiksa diurutkan berdasarkan kualitas lokal, bukan berhenti pada pertama yang lolos. Filter lama 3% rejected dan 0,5% invalid tetap; pusat 60% lebar/tinggi dibatasi 1% rejected dan 1% mask awan/bayangan dengan margin dua piksel output. Kelas air 6 tetap diterima dan tidak dipenalti ranking. Ranking deterministik: rejected pusat, margin awan pusat, rejected/invalid keseluruhan, cloud scene, ID. RGB dibaca hanya untuk kandidat lolos, dengan fallback ke kandidat berikutnya bila pembacaan gagal. Status semua pemeriksaan dicatat; galeri menampilkan metrik pusat dan batas pemilihan.

Profil baru memakai konteks 8×6km / 800×600 pada 10m, tanpa upscaling. Output terpisah `data/imagery/previews/tuned-20261128` dan metadata sejajar, tidak menimpa batch lama. Pemilihan ini bukan deteksi kabut lengkap, validasi kelas, atau jaminan scene terbaik di luar batas pencarian. **Unduhan ulang Sentinel belum dijalankan**; pengguna sebelumnya memilih menjalankan pipeline sendiri. Hanya window peta pendukung publik untuk review dua tambahan dibaca pada sesi ini.

```powershell
.\.venv-imagery\Scripts\python.exe tools/imagery/fetch_previews.py --config tools/imagery/config.tuned-20261128.json
.\.venv-imagery\Scripts\python.exe tools/imagery/build_gallery.py --config tools/imagery/config.tuned-20261128.json
```

## Yang tersedia

- `/`: halaman pengantar mandiri dengan citra nyata, petunjuk yang dapat dibuka, urutan belajar, contoh foto bentang, dan Masuk ke ScopeLahan. Aksi ini menuju ruang belajar, bukan login.
- `/beranda`: ruang belajar dengan Pelajari Materi, Mulai Penyelidikan, tiga bab berurutan bergambar, serta Lanjutkan Permainan hanya jika ada permainan aktif yang kompatibel. Brand dan Beranda di dalam aplikasi menuju rute ini.
- `/materi` dan tiga bab pada slug lama `/materi/:slug`, dengan Daftar Bab kontekstual, kelompok bab yang dapat dibuka, dan 10 subbab aktual dari satu sumber data bertipe. Tautan hash mendukung refresh/back/forward, fokus heading, dan offset header. Sorotan saat scroll tidak membuat riwayat navigasi atau completion belajar.
- Materi petunjuk visual memiliki contoh citra Mahakam dengan anotasi pembelajaran yang dibuka sengaja, satu per satu, serta tautan ke permainan penyelidikan.
- Ketiga bab diperkuat: sensor/kanal/skala dan peta; lahan basah serta variasi waktu; penggabungan petunjuk, pengamatan/inferensi, dan pembingkaian kotak. Tiap bab berakhir dengan ringkasan, tiga soal opsional, dan tindakan belajar berikutnya. Slug serta sepuluh ID subbab tetap.
- **Sembilan soal cek pemahaman**, enam bergambar memakai aset terverifikasi yang sudah ada. Native radio, Periksa Jawaban eksplisit, feedback beralasan, tautan subbab, Lanjut, retry, dan ringkasan tersedia. Satu anotasi contoh terpandu muncul setelah submit. Target khusus permainan lain tidak diajarkan ulang melalui soal.
- `/penyelidikan`: satu permainan acak. Mulai Penyelidikan, tandai objek, pilih klasifikasi, lalu Kirim Jawaban. Lokasi dan klasifikasi harus tepat agar permainan berlanjut. Benar mengunci jawaban dan membuka dialog Tepat dengan Lanjutkan atau Lihat pembahasan; kesalahan pertama membuka dialog Penyelidikan berakhir dengan pembahasan atau Main lagi. Escape menampilkan pembahasan tanpa mengubah hasil.
- Pool aktif **7 kasus / 7 citra sumber**: tambak Mahakam, lengkung Mamoré, cabang sungai Borneo, dua bidang vegetasi pesisir, lengkung alur kiri tambahan dan perairan sudut kanan-bawah tambahan. Urutan memakai Fisher–Yates tanpa pengulangan dalam tiap putaran, dengan jeda sedikitnya tiga citra sumber berbeda sebelum foto yang sama muncul lagi, termasuk lintas putaran. Dua potongan Mahakam tidak dihitung sebagai foto berbeda; alur Mahakam tetap tersedia untuk materi dan rekaman lama.
- Penghitung berasal dari jawaban aktual, tanpa timer, nyawa, peringkat atau nilai gabungan. Lokasi harus mencapai ambang IoU per foto dan klasifikasi sesuai kunci. Nilai penuh digunakan; input belum lengkap serta gangguan teknis bukan kesalahan pemain.
- Seleksi memakai Pointer Events atau empat kolom angka. Overlay pilihan/acuan baru tersedia setelah submit dan tidak mengubah hasil saat ditoggle. Setiap tantangan baru membersihkan seleksi, pilihan, error dan pointer state. Rute lama `/penyelidikan/latihan`, `/penyelidikan/sesi`, `/penyelidikan/pesisir` hanya mengalihkan ke rute kanonis, tanpa memulai atau mereset permainan.
- `/progres`: permainan acak dan arsip sesi tetap lama ditampilkan terpisah. Hasil asli memakai URL stabil; penghapusan dan penghentian aktif meminta konfirmasi.
- `/tentang`: tujuan belajar dan cara menggunakan ScopeLahan.
- `/kredit`: Kredit & Referensi lengkap; kredit ringkas yang diperlukan tetap di dekat gambar.
- Halaman 404, termasuk untuk slug materi yang tidak dikenal.
- Header merek cokelat, navigasi desktop ringkas dan menu seluler, fokus keyboard, pengurangan gerak, token warna OKLCH, serta skema SVG sebagai alat bantu belajar bentuk dan pola.
- Lima foto ilustratif berlisensi terbuka memperkenalkan sungai, lahan tergenang, mangrove, sawah, dan kolam budidaya. Foto terpisah dari citra satelit; kredit dan lisensi ada di dekat gambar dan halaman sumber. Foto bukan target evaluasi. Beralih contoh membantu membandingkan pengamatan dan konteks.

## Struktur

```text
src/components/          Shell, navigasi, dan skema bentang
src/features/materials/ Materi dan referensi bertipe
src/features/investigation/ Kasus, seleksi citra, geometri, state, dan latihan
public/images/          Potongan citra resmi yang dibundel lokal
src/pages/              Halaman pembelajaran
src/tokens.css          Token desain terpusat
src/styles.css          Tata letak dan interaksi responsif
tests/                  Rute, geometri, evaluasi, koordinat, dan state latihan
docs/                   Status, keputusan, dan sumber materi
```

## Batasan tahap ini

Tujuh kasus aktif memakai dua scene NASA/USGS dan lima scene Sentinel-2 berbeda. Target pesisir Sarawak baru berukuran 240×135 piksel; target kait lama 46×40 tetap dikecualikan. Target alur Mahakam tetap diajarkan dalam materi; pengulangan bukan penguasaan mandiri. Anotasi disiapkan pengembang dan belum ditinjau ahli. Asal aset, izin, crop dan ketidakpastian ada di [sumber materi](docs/CONTENT_SOURCES.md).

Target kait kecil pesisir Sentinel-2 lama tetap memiliki dukungan sumber instruksional, namun **dikecualikan dari pool**. Crop 120 × 115 sebelumnya membesar 6,43× pada desktop. Konteks utuh 500 × 500 dipertahankan bersama rekam sumber, tanpa menambah detail atau mengubah target 46 × 40. Pada mobile target hanya sekitar 28 × 24 piksel tampilan, belum cukup layak untuk permainan kesalahan pertama. Kedua kandidat sawah tetap membutuhkan bukti; tidak ada kasus padi baru.

Untuk seleksi tanpa menyeret, buka **Seleksi tanpa menyeret (keyboard / tombol)**, tekan **Buat kotak awal**, lalu atur empat kolom dengan Tab/angka/panah. Jawaban benar menunggu Lanjut; jawaban salah tidak dapat dilanjutkan. Main Lagi membuat run baru dengan hitungan nol. Hentikan permainan memerlukan konfirmasi dan direkam sebagai dihentikan, bukan salah. Draf/feedback dapat dipulihkan setelah refresh bila penyimpanan tersedia. Tidak ada autentikasi atau sinkronisasi akun.

Cakupan Indonesia tetap provisional; contoh Mamoré tidak menetapkan cakupan global. Kategori awal sungai/rawa/mangrove/sawah, serta Google melalui Supabase dan mode tamu masih provisional. IoU memakai ambang per foto yang masih perlu uji pengguna; kasus lama tetap 0,50; bobot skor belum ditentukan. Supabase Free dan Cloudflare Pages Free merupakan rencana infrastruktur, belum terintegrasi atau diprovisikan.

Lihat [status proyek](docs/PROJECT_STATUS.md), [keputusan](docs/DECISIONS.md), [sumber materi](docs/CONTENT_SOURCES.md), dan [panduan kontributor](AGENTS.md).

## Penyimpanan browser

Cek bab hanya berada di memori komponen. Jawaban bertahan ketika mengikuti hash penjelasan pada bab yang sama, lalu reset saat berganti bab atau memuat ulang. Retry pertanyaan menyimpan jawaban pertama dan jumlah submit pada putaran itu. Ringkasan membedakan jawaban pertama, jawaban terakhir, dan pertanyaan yang diulang. Ulangi cek bab memulai putaran berlabel pengulangan. Tidak ada nilai gabungan, catatan penguasaan, atau penyimpanan cek bab dalam riwayat penyelidikan.

Permainan baru memakai **scopelahan.game.v1**, envelope schema **1**, kind `random-first-error-v1`. Simpan satu active dan maksimal **20 terminal run** (salah atau dihentikan), terbaru dahulu. Setiap run menyimpan ID/timestamp, pool ID/revisi, queue konkret putaran saat ini, cycle/cursor/batas putaran, draf atau submitted state, cumulative streak/attempted, evaluation version dan status terminal. Fisher–Yates hanya dipanggil saat mulai atau Lanjut pada akhir putaran; refresh/render/toggle tidak mengacak ulang.

Rincian dibatasi **40 jawaban terakhir per run**, bernomor tantangan asli. Counter kumulatif tidak dipotong. Review menandai rincian sebagian dan tidak menyebutnya riwayat lengkap. Run bisa berlanjut lintas banyak putaran; completion salah bersifat idempotent, refresh feedback tidak menghitung dua kali, dan refresh game-over tidak mengaktifkan run lagi. `GameProvider` memproses callback terhadap active terbaru dan identitas tantangan agar event lama tidak mengubah tantangan baru.

Key **scopelahan.learning.v1**, schema **1**, tetap untuk arsip sesi tetap dua kasus. Tidak dikonversi, tidak diperluas pool-nya, dan tidak ditimpa run baru. Sesi lama selesai tetap dapat ditinjau di `/progres/:id` dan `/progres/:id/kasus/:caseId`; jawaban submitted dari sesi lama yang belum selesai dapat dibaca, sementara drafnya tetap disimpan dan tidak dilanjutkan sebagai game baru. Review run baru memakai `/progres/permainan/:id` dan `/progres/permainan/:id/tantangan/:challenge`. Case ID/revisi dan evaluasi lama tetap mengikat citra/koordinat lama.

Validasi runtime memeriksa geometri, pilihan, versi evaluator/hasil, tanggal, pool/queue unik dan revisi, cursor/phase/counts serta numbering window. Record/citra yang berubah tidak ditafsirkan ulang. JSON/envelope invalid tetap tidak ditimpa; data yang tidak terbaca dapat dihapus secara sengaja. Penghapusan permainan acak dan sesi lama memakai konfirmasi serta key masing-masing, tanpa menyentuh data lain.

Storage penuh/diblokir/gagal mempertahankan permainan di memori dengan status jujur. Perubahan tab lain menghentikan penulisan sampai Muat ulang rekaman; compare-before-write bukan transaksi lintas-tab. Penghapusan gagal tidak dilaporkan berhasil. Data browser bukan akun, backup permanen, atau sinkronisasi cloud.

## Ruang citra, pilihan, dan preview GLWD — 24 November 2026

Ruang gambar desktop memakai kolom lebar dengan panel jawaban 300px dan jarak 20px. Frame aktif: alur Mahakam 900×650, Mamoré 800×600, tambak Mahakam 900×630. Batas intrinsik dipertahankan sesuai instruksi proyek terbaru; tidak ada perubahan warna atau penajaman. Kotak target tetap pada piksel sumber yang sama. Opsi kontras dibuat pada revisi **2026-11-24.1** dan kini memakai revisi **2026-11-24.2** dengan ambang per kasus, dengan perbandingan Sungai/Tambak budidaya, Hutan, Permukiman. Pilihan/frame lama tetap tersedia untuk record lama; key dan schema storage tetap.

Dialog hasil native mengelola fokus, Escape, latar inert dan pengurangan gerak. Membuka ulang atau refresh tidak mengevaluasi ulang, menambah hitungan, atau otomatis melanjutkan.

Batch foto yang diminta dari posisi dataset tersedia di [galeri preview GLWD](data/imagery/previews/glwd-20261124/index.html): **6 dari 10 lokasi**, 2 label kandidat Mangrove dan 4 Rice paddies. PNG asli 500×500 pada grid 10 m, cakupan 5×5 km, scene 2024. Empat lokasi tidak lolos QA. Buka [manifest](data/imagery/previews/glwd-20261124/preview_manifest.json) untuk koordinat, tanggal, scene, dan hash. Folder data diabaikan Git dan tetap lokal. Preview belum menjadi kasus atau kunci jawaban.

Untuk mereproduksi batch yang sama tanpa mengganti berkas lama:

```powershell
.\.venv-imagery\Scripts\python.exe tools/imagery/sample_glwd.py --config tools/imagery/config.preview-20261124.json
.\.venv-imagery\Scripts\python.exe tools/imagery/fetch_previews.py --config tools/imagery/config.preview-20261124.json
.\.venv-imagery\Scripts\python.exe tools/imagery/build_gallery.py --config tools/imagery/config.preview-20261124.json
```

Konfigurasi ini tidak mengubah konfigurasi awal, raw raster, dataset kandidat awal, atau keputusan review sebelumnya. Lihat [status verifikasi](docs/PROJECT_STATUS.md) untuk hasil uji dan keterbatasan.

## Penambahan foto dan threshold per kasus

Galeri gabungan: [21 preview GLWD](data/imagery/previews/index.html), dengan [koordinat/scene/metadata](data/imagery/previews/catalog.json). Batch tambahan mengambil 20 posisi berbeda dengan `config.preview-expanded-20261124.json`; 8 berhasil dan 12 tidak memperoleh scene yang sesuai dalam batas percobaan. Semua PNG dan laporan lama tetap. Satu gambar tampak berkabut meskipun lolos QA otomatis; tandanya ada di katalog. Jangan menganggap 21 preview sebagai 21 soal.

Ambang kasus aktif: **66,2%** alur Mahakam, **54,2%** Mamoré, **53,4%** tambak Mahakam. Patokan awal adalah IoU dari contoh pergeseran diagonal 12px pada citra referensi lebar 340px. Ini menyesuaikan toleransi terhadap ukuran kotak dalam citra, bukan luas hektare; ambang tidak berubah saat viewport berubah dan belum divalidasi lewat uji pengguna. Angka lengkap dipakai untuk evaluasi. Preview tanpa kotak target yang ditinjau memiliki threshold null, bukan otomatis 50%.

Evaluator baru `rectangle-iou-per-case-v2` menyimpan snapshot ID/revisi/threshold setiap kasus dalam pool. Revision .2 mempertahankan frame, target dan pilihan .1. Riwayat serta run lama tetap memakai evaluator v1 dan 0,50; schema/key penyimpanan tidak berubah dan tidak ada migrasi otomatis.

```powershell
.\.venv-imagery\Scripts\python.exe tools/imagery/sample_glwd.py --config tools/imagery/config.preview-expanded-20261124.json
.\.venv-imagery\Scripts\python.exe tools/imagery/fetch_previews.py --config tools/imagery/config.preview-expanded-20261124.json
.\.venv-imagery\Scripts\python.exe tools/imagery/build_gallery.py --config tools/imagery/config.preview-expanded-20261124.json
```

Permainan lama mempertahankan pool, urutan dan ambang tersimpannya. Di Penyelidikan, pilih **Gunakan foto terbaru**, lalu konfirmasi untuk mencatat run lama sebagai dihentikan dan memulai run baru. Riwayat tidak dihapus. Kebijakan jeda disimpan bersama konteks batas putaran; pemulihan tidak mengacak ulang.
