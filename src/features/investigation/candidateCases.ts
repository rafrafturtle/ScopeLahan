import type { PracticeCase } from './case'
import { referenceAssessment } from './scoring'

// Reviewed targets are separate from the older small coastal target and its saved revisions.
const candidates: PracticeCase[] = [
  {
    "id": "borneo-river-branch-2024-01",
    "revision": "2026-11-24.3",
    "title": "Alur terang di bagian bawah citra",
    "objective": "Bingkai objek sesuai petunjuk, lalu bedakan bentuk alami dari pola petak atau bangunan.",
    "instructions": "Bingkai cabang berwarna cokelat terang di bagian paling bawah: dari pertemuan alur dekat sudut kiri-bawah, ikuti lengkung ke kanan sampai ujung terang sebelum tepi kanan. Jangan sertakan alur gelap berkelok di tengah citra.",
    "nextObservation": "Perhatikan bentuk, tepian, dan keterhubungan objek; warna saja tidak cukup.",
    "image": {
      "path": "/images/cases/borneo-river-branch-2024-01.png",
      "width": 500,
      "height": 500,
      "alt": "Citra Sentinel-2 untuk pengamatan bentuk dan pola permukaan.",
      "sensor": "Sentinel-2B MSI, Level-2A",
      "assetUrl": "https://earth-search.aws.element84.com/v1/collections/sentinel-2-l2a/items/S2B_50NLL_20240325_0_L2A",
      "originalWidth": 500,
      "originalHeight": 500,
      "crop": {
        "x": 0,
        "y": 0,
        "width": 500,
        "height": 500
      },
      "transformation": "Preview 5 km, 500 × 500 piksel, 10 m/piksel. RGB warna alami penyedia; resampling bilinear hanya saat persiapan preview. Salinan PNG utuh, tanpa overlay, filter atau perubahan warna tambahan. Ukuran tampilan dibatasi ukuran intrinsik."
    },
    "sourceArticle": "https://earth-search.aws.element84.com/v1/collections/sentinel-2-l2a/items/S2B_50NLL_20240325_0_L2A",
    "attribution": "Mengandung data Copernicus Sentinel 2024 yang dipotong; ESA / Uni Eropa. Katalog dan pemrosesan COG: Element 84 / Earth Search, melalui AWS.",
    "location": "Borneo; sekitar 115,62° BT, 5,24° LU",
    "acquiredOn": "2024-03-25",
    "usageReference": "https://registry.opendata.aws/sentinel-2-l2a-cogs/",
    "usageBasis": "Data terbuka Copernicus Sentinel dengan atribusi; lihat ketentuan penyedia. Tidak menyiratkan dukungan penyedia.",
    "options": [
      {
        "id": "river",
        "label": "Sungai"
      },
      {
        "id": "settlement",
        "label": "Permukiman"
      },
      {
        "id": "pond",
        "label": "Petak tambak budidaya"
      }
    ],
    "correctOptionId": "river",
    "target": {
      "x": 0.17,
      "y": 0.85,
      "width": 0.6,
      "height": 0.15
    },
    "explanation": "Pita cokelat terang tersambung dengan alur besar dari kiri-bawah, berkelok dan dibatasi vegetasi. Bentuk serta keterhubungan alur mendukung interpretasi sungai, bukan barisan petak tambak atau bangunan. Kotak menyertakan vegetasi di antara lengkung; bukan seluruh area kotak berupa air.",
    "evidence": "ESA WorldCover 2021 v200, kelas 80. Peta 2021 berbeda tahun dari citra 2024. WorldCover juga memakai GMW dalam aturan bantu; bukan bukti lapangan independen. Kelas air pada alur hanya dukungan konteks; kotak memuat vegetasi dan tidak mengukur fraksi lahan basah.",
    "annotation": {
      "status": "Acuan instruksional disiapkan pengembang; belum ditinjau ahli.",
      "rationale": "Target baru pada preview utuh: (85, 425, 300, 75) piksel. Kotak pembatas menyertakan margin; bukan delineasi ekologis. ESA WorldCover 2021 v200, kelas 80. Peta 2021 berbeda tahun dari citra 2024. WorldCover juga memakai GMW dalam aturan bantu; bukan bukti lapangan independen. Kelas air pada alur hanya dukungan konteks; kotak memuat vegetasi dan tidak mengukur fraksi lahan basah.",
      "reviewedByExpert": false,
      "verifiedOn": "2026-11-24"
    }
  },
  {
    "id": "coastal-forest-10357-2024-01",
    "revision": "2026-11-24.3",
    "title": "Bidang vegetasi di bagian bawah citra",
    "objective": "Bingkai objek sesuai petunjuk, lalu bedakan bentuk alami dari pola petak atau bangunan.",
    "instructions": "Bingkai bidang vegetasi gelap di bagian bawah-tengah yang dipotong beberapa lengkung alur. Mulai sekitar satu per tujuh lebar citra dari kiri, tepat di bawah lengkung besar di tengah; akhiri sebelum petak dan bangunan di kanan-bawah. Sertakan lengkung-lengkung kecil di dalam bidang itu, bukan petak cokelat di bagian atas.",
    "nextObservation": "Perhatikan bentuk, tepian, dan keterhubungan objek; warna saja tidak cukup.",
    "image": {
      "path": "/images/cases/coastal-forest-10357-2024-01.png",
      "width": 500,
      "height": 500,
      "alt": "Citra Sentinel-2 untuk pengamatan bentuk dan pola permukaan.",
      "sensor": "Sentinel-2B MSI, Level-2A",
      "assetUrl": "https://earth-search.aws.element84.com/v1/collections/sentinel-2-l2a/items/S2B_48PUT_20240212_1_L2A",
      "originalWidth": 500,
      "originalHeight": 500,
      "crop": {
        "x": 0,
        "y": 0,
        "width": 500,
        "height": 500
      },
      "transformation": "Preview 5 km, 500 × 500 piksel, 10 m/piksel. RGB warna alami penyedia; resampling bilinear hanya saat persiapan preview. Salinan PNG utuh, tanpa overlay, filter atau perubahan warna tambahan. Ukuran tampilan dibatasi ukuran intrinsik."
    },
    "sourceArticle": "https://earth-search.aws.element84.com/v1/collections/sentinel-2-l2a/items/S2B_48PUT_20240212_1_L2A",
    "attribution": "Mengandung data Copernicus Sentinel 2024 yang dipotong; ESA / Uni Eropa. Katalog dan pemrosesan COG: Element 84 / Earth Search, melalui AWS.",
    "location": "Sekitar 103,57° BT, 11,17° LU",
    "acquiredOn": "2024-02-12",
    "usageReference": "https://registry.opendata.aws/sentinel-2-l2a-cogs/",
    "usageBasis": "Data terbuka Copernicus Sentinel dengan atribusi; lihat ketentuan penyedia. Tidak menyiratkan dukungan penyedia.",
    "options": [
      {
        "id": "mangrove",
        "label": "Vegetasi mangrove"
      },
      {
        "id": "settlement",
        "label": "Permukiman"
      },
      {
        "id": "pond",
        "label": "Petak tambak budidaya"
      }
    ],
    "correctOptionId": "mangrove",
    "target": {
      "x": 0.14,
      "y": 0.52,
      "width": 0.52,
      "height": 0.36
    },
    "explanation": "Bidang ini didominasi vegetasi rapat dengan alur berkelok, berbeda dari petak-petak terkelola di bagian atas citra. Interpretasi mangrove didukung kelas 95 ESA WorldCover 2021 pada lokasi target; warna hijau saja tidak menetapkan kelas vegetasinya.",
    "evidence": "ESA WorldCover 2021 v200, kelas 95. Peta 2021 berbeda tahun dari citra 2024. WorldCover juga memakai GMW dalam aturan bantu; bukan bukti lapangan independen. Sekitar 95.0% kotak bertumpang tindih kelas mangrove setelah alignment nearest-neighbor; ini fraksi peta, bukan akurasi lokal.",
    "annotation": {
      "status": "Acuan instruksional disiapkan pengembang; belum ditinjau ahli.",
      "rationale": "Target baru pada preview utuh: (70, 260, 260, 180) piksel. Kotak pembatas menyertakan margin; bukan delineasi ekologis. ESA WorldCover 2021 v200, kelas 95. Peta 2021 berbeda tahun dari citra 2024. WorldCover juga memakai GMW dalam aturan bantu; bukan bukti lapangan independen. Sekitar 95.0% kotak bertumpang tindih kelas mangrove setelah alignment nearest-neighbor; ini fraksi peta, bukan akurasi lokal.",
      "reviewedByExpert": false,
      "verifiedOn": "2026-11-24"
    }
  },
  {
    "id": "sarawak-coastal-forest-2024-02",
    "revision": "2026-11-24.3",
    "title": "Bidang vegetasi di tepi perairan",
    "objective": "Bingkai objek sesuai petunjuk, lalu bedakan bentuk alami dari pola petak atau bangunan.",
    "instructions": "Bingkai bidang vegetasi gelap di kanan-bawah: mulai sedikit di kanan pusat citra dan sedikit di bawah tengah, lalu bentangkan sampai mendekati sisi kanan dan tepian air di bawahnya. Jangan sertakan landasan terang di kiri-atas atau alur besar yang bermuara di kiri bidang.",
    "nextObservation": "Perhatikan bentuk, tepian, dan keterhubungan objek; warna saja tidak cukup.",
    "image": {
      "path": "/images/cases/sarawak-coastal-forest-2024-02.png",
      "width": 500,
      "height": 500,
      "alt": "Citra Sentinel-2 untuk pengamatan bentuk dan pola permukaan.",
      "sensor": "Sentinel-2B MSI, Level-2A",
      "assetUrl": "https://earth-search.aws.element84.com/v1/collections/sentinel-2-l2a/items/S2B_49NEC_20240719_0_L2A",
      "originalWidth": 500,
      "originalHeight": 500,
      "crop": {
        "x": 0,
        "y": 0,
        "width": 500,
        "height": 500
      },
      "transformation": "Preview 5 km, 500 × 500 piksel, 10 m/piksel. RGB warna alami penyedia; resampling bilinear hanya saat persiapan preview. Salinan PNG utuh, tanpa overlay, filter atau perubahan warna tambahan. Ukuran tampilan dibatasi ukuran intrinsik."
    },
    "sourceArticle": "https://earth-search.aws.element84.com/v1/collections/sentinel-2-l2a/items/S2B_49NEC_20240719_0_L2A",
    "attribution": "Mengandung data Copernicus Sentinel 2024 yang dipotong; ESA / Uni Eropa. Katalog dan pemrosesan COG: Element 84 / Earth Search, melalui AWS.",
    "location": "Pesisir Sarawak, Malaysia; sekitar 111,21° BT, 2,16° LU",
    "acquiredOn": "2024-07-19",
    "usageReference": "https://registry.opendata.aws/sentinel-2-l2a-cogs/",
    "usageBasis": "Data terbuka Copernicus Sentinel dengan atribusi; lihat ketentuan penyedia. Tidak menyiratkan dukungan penyedia.",
    "options": [
      {
        "id": "mangrove",
        "label": "Vegetasi mangrove"
      },
      {
        "id": "settlement",
        "label": "Permukiman"
      },
      {
        "id": "pond",
        "label": "Petak tambak budidaya"
      }
    ],
    "correctOptionId": "mangrove",
    "target": {
      "x": 0.44,
      "y": 0.49,
      "width": 0.48,
      "height": 0.27
    },
    "explanation": "Bidang vegetasi berada di tepi perairan pesisir dan berdekatan dengan saluran berkelok. GMW 2024 mendukung interpretasi mangrove di bidang ini. Kotak menyertakan tepian dan alur kecil; tidak setiap piksel di dalamnya dinyatakan mangrove.",
    "evidence": "Global Mangrove Watch v4.1.12, extent 2024, resolusi 30 m. ©Global Mangrove Watch. Produk tahunan bukan verifikasi pada hari citra; satu keluarga sumber dengan kelas mangrove GLWD. Sekitar 84.0% kotak bertumpang tindih kelas mangrove setelah alignment nearest-neighbor; ini fraksi peta, bukan akurasi lokal.",
    "annotation": {
      "status": "Acuan instruksional disiapkan pengembang; belum ditinjau ahli.",
      "rationale": "Target baru pada preview utuh: (220, 245, 240, 135) piksel. Kotak pembatas menyertakan margin; bukan delineasi ekologis. Global Mangrove Watch v4.1.12, extent 2024, resolusi 30 m. ©Global Mangrove Watch. Produk tahunan bukan verifikasi pada hari citra; satu keluarga sumber dengan kelas mangrove GLWD. Sekitar 84.0% kotak bertumpang tindih kelas mangrove setelah alignment nearest-neighbor; ini fraksi peta, bukan akurasi lokal.",
      "reviewedByExpert": false,
      "verifiedOn": "2026-11-24"
    }
  }
]
export const candidateCases = candidates.map(exercise => ({ ...exercise, locationAssessment: referenceAssessment(exercise) }))
