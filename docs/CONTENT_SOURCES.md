# Sumber dan status verifikasi

Pemeriksaan: **16 November 2026**. Bahasa produk adalah ringkasan/parafrasa Indonesia, bukan kutipan panjang. Rujukan mendukung materi konseptual; tidak membuktikan klasifikasi target yang belum dikurasi.

| Sumber | Penggunaan dalam materi | Status |
| --- | --- | --- |
| [NASA Earth Observatory — How to Interpret a Satellite Image: Five Tips and Strategies](https://science.nasa.gov/earth/earth-observatory/how-to-interpret-a-satellite-image/) | Ukuran, pola, warna, konteks; air tidak selalu mempunyai satu warna. Catatan 01 dan 03. | Halaman sumber dibuka; konsep diperiksa. |
| [NASA Earth Observatory — How to Interpret a False-Color Satellite Image](https://science.nasa.gov/earth/earth-observatory/how-to-interpret-a-false-color-satellite-image/) | Energi yang direkam sensor, kanal tampak dan inframerah, warna alami dan semu. Catatan 01. | Halaman sumber dibuka; konsep diperiksa. |
| [Natural Resources Canada — Elements of Visual Interpretation](https://prod-natural-resources.azure.cloud.nrcan-rncan.gc.ca/maps-tools-publications/satellite-elevation-air-photos/elements-visual-interpretation) | Rona, bentuk, ukuran, tekstur, pola, bayangan, asosiasi; sudut pandang dari atas. Catatan 02 dan 03. | Isi halaman sumber diperiksa, termasuk paragraf unsur interpretasi. |
| [Sekretariat Konvensi Lahan Basah — The Convention on Wetlands and its mission](https://www.ramsar.org/about/our-mission) | Cakupan luas: sungai, danau, rawa, gambut, mangrove, sawah, kolam ikan. Catatan 02. | **Terbatas:** ringkasan terindeks dari domain resmi diperiksa; pembukaan halaman penuh menghasilkan HTTP 403. Tidak mengklaim verifikasi penuh. |

## Batas klaim

- Perbedaan peta dan citra disajikan sebagai penjelasan pedagogis: simbol/label terpilih dibanding rekaman sensor. Peta dan citra dapat ditampilkan bersama.
- Petunjuk calon kategori pada catatan 02 adalah pertanyaan pengamatan awal, bukan aturan diagnosis ekologis. Jenis objek perlu bukti tambahan.
- Kalimat seperti “berkelok dan gelap” adalah deskripsi visual, bukan bukti pasti sungai atau kelas lahan basah tertentu.
- Tidak memuat angka luas, akurasi, efektivitas pembelajaran, atau klaim kausal yang belum diuji.
- IoU 0,50 berasal dari keputusan rancangan pengguna, bukan ambang ekologis yang ditetapkan referensi ini.
- Kurasi kasus, pemeriksaan ahli, dan validasi pembelajaran belum dilakukan.

## Gambar saat ini

`public/brand.svg` dan SVG di `src/components/FieldSketch.tsx` dibuat orisinal untuk proyek ini. Skema diberi label **“Ilustrasi skematis, bukan citra satelit”**. Tidak ada lokasi nyata, tanggal perekaman, kelas ekologis terverifikasi, atau kasus gameplay yang dinyatakan untuk skema tersebut. Tidak ada citra buatan AI maupun gambar satelit eksternal yang dibundel.

## Rekam citra di tahap berikutnya

Setiap citra yang akan dipakai harus mempunyai:

1. URL sumber, penyedia, izin/lisensi, atribusi dan ketentuan distribusi.
2. Lokasi dan dasar verifikasinya; jangan menebak koordinat.
3. Tanggal atau rentang perekaman yang tersedia. Jika tidak tersedia, nyatakan tidak diketahui; bedakan tanggal publikasi.
4. Sensor, kanal, resolusi jika tersedia, dimensi asli, dan riwayat pemotongan tanpa perubahan warna/proporsi.
5. Persegi panjang target dalam koordinat citra asli serta aturan anotasi dan unit target.
6. Bukti klasifikasi, peninjau, status verifikasi, ketidakpastian, dan penjelasan umpan balik.
7. Catatan uji IoU terutama untuk objek memanjang atau melengkung.

Belum ada rekam citra dibuat. Bila referensi lama diberikan kembali, target yang dimaksud adalah badan air gelap melengkung di kanan bawah, bukan jalan perkebunan; kelas ekologisnya belum terverifikasi.

## Bantuan prosedural

Skill Scientific Critical Thinking digunakan untuk memisahkan pengamatan, dugaan, dan klasifikasi terverifikasi. Referensi prosedural (bukan bukti ekologis): Kassis, T., Agarwal, V., He, Y., Patel, D., & Brueckner, A. M. (2026). *Scientific Agent Skills: A Library of Procedural Knowledge for Research Agents*. [arXiv:2609.00065](https://doi.org/10.48550/arXiv.2609.00065). Metadata dan versi terkini diperiksa pada rekam arXiv, 16 November 2026 (revisi 2 September 2026). Sumber pendidikan di atas adalah rujukan materi produk.
