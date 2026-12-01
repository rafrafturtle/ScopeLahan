import type { PracticeCase } from './case'

export const expandedCases: PracticeCase[] = [
  {
    "id": "river-left-bend-2024-01",
    "revision": "2026-11-28.1",
    "title": "Lengkung alur di sisi kiri",
    "objective": "Bingkai objek sesuai petunjuk, lalu bedakan bentuk alami dari pola petak atau bangunan.",
    "instructions": "Bingkai ruas alur lebar di sisi kiri bagian bawah, mulai sekitar setengah tinggi citra sampai tepi bawah. Sertakan seluruh lengkung yang menjorok ke kanan, lalu kembali mendekati sisi kiri. Jangan membingkai petak luas di bagian tengah.",
    "nextObservation": "Perhatikan bentuk, tepian, dan keterhubungan objek; warna saja tidak cukup.",
    "image": {
      "path": "/images/cases/river-left-bend-2024-01.png",
      "width": 500,
      "height": 500,
      "alt": "Citra Sentinel-2 untuk pengamatan bentuk dan pola permukaan.",
      "sensor": "Sentinel-2B MSI, Level-2A",
      "assetUrl": "https://earth-search.aws.element84.com/v1/collections/sentinel-2-l2a/items/S2B_47PPS_20240215_0_L2A",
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
    "sourceArticle": "https://earth-search.aws.element84.com/v1/collections/sentinel-2-l2a/items/S2B_47PPS_20240215_0_L2A",
    "attribution": "Mengandung data Copernicus Sentinel 2024 yang dipotong; ESA / Uni Eropa. Katalog dan pemrosesan COG: Element 84 / Earth Search, melalui AWS.",
    "location": "Sekitar 100,48° BT, 14,66° LU",
    "acquiredOn": "2024-02-15",
    "usageReference": "https://registry.opendata.aws/sentinel-2-l2a-cogs/",
    "usageBasis": "Data terbuka Copernicus Sentinel dengan atribusi; lihat ketentuan penyedia. Tidak menyiratkan dukungan penyedia.",
    "options": [
      {
        "id": "forest",
        "label": "Hutan"
      },
      {
        "id": "river",
        "label": "Sungai / alur air"
      },
      {
        "id": "settlement",
        "label": "Permukiman"
      }
    ],
    "correctOptionId": "river",
    "target": {
      "x": 0.0,
      "y": 0.48,
      "width": 0.21,
      "height": 0.52
    },
    "explanation": "Pita air memiliki tepi yang menerus dan berkelok atau miring, berbeda dari pola petak maupun susunan bangunan di daratan. Kotak pembatas menyertakan sebagian tepian darat; tidak seluruh isi kotak berupa air.",
    "evidence": "Bentuk alur dan kontinuitas tepian diamati pada scene Sentinel-2 2024-02-15. Peta ESA WorldCover 2021 v200 memetakan kelas 80 (perairan permanen) pada alur yang bersangkutan. Tahun peta berbeda dari scene 2024; peta bukan verifikasi kondisi harian, nama sungai, atau tanaman pada petak sekitar.",
    "annotation": {
      "status": "Acuan instruksional disiapkan pengembang; belum ditinjau ahli.",
      "rationale": "Kotak (0,240,105,260) piksel pada preview 500×500. Sekitar 18.5% kotak bertumpang tindih kelas air WorldCover 2021; ini fraksi peta dalam kotak yang menyertakan darat, bukan akurasi lokal. Label asal GLWD Rice paddies tidak digunakan sebagai jawaban sawah.",
      "reviewedByExpert": false,
      "verifiedOn": "2026-11-28"
    }
  },
  {
    "id": "river-corner-2024-01",
    "revision": "2026-11-28.1",
    "title": "Perairan di sudut kanan-bawah",
    "objective": "Bingkai objek sesuai petunjuk, lalu bedakan bentuk alami dari pola petak atau bangunan.",
    "instructions": "Bingkai perairan cokelat lebar di sudut kanan-bawah. Ikuti tepi miring yang memisahkan air dari petak dan bangunan, lalu sertakan air sampai tepi kanan dan bawah citra. Jangan pilih jalur sempit yang melintasi petak di tengah.",
    "nextObservation": "Perhatikan bentuk, tepian, dan keterhubungan objek; warna saja tidak cukup.",
    "image": {
      "path": "/images/cases/river-corner-2024-01.png",
      "width": 500,
      "height": 500,
      "alt": "Citra Sentinel-2 untuk pengamatan bentuk dan pola permukaan.",
      "sensor": "Sentinel-2B MSI, Level-2A",
      "assetUrl": "https://earth-search.aws.element84.com/v1/collections/sentinel-2-l2a/items/S2B_48PXS_20240127_0_L2A",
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
    "sourceArticle": "https://earth-search.aws.element84.com/v1/collections/sentinel-2-l2a/items/S2B_48PXS_20240127_0_L2A",
    "attribution": "Mengandung data Copernicus Sentinel 2024 yang dipotong; ESA / Uni Eropa. Katalog dan pemrosesan COG: Element 84 / Earth Search, melalui AWS.",
    "location": "Sekitar 106,65° BT, 10,31° LU",
    "acquiredOn": "2024-01-27",
    "usageReference": "https://registry.opendata.aws/sentinel-2-l2a-cogs/",
    "usageBasis": "Data terbuka Copernicus Sentinel dengan atribusi; lihat ketentuan penyedia. Tidak menyiratkan dukungan penyedia.",
    "options": [
      {
        "id": "forest",
        "label": "Hutan"
      },
      {
        "id": "river",
        "label": "Sungai / alur air"
      },
      {
        "id": "settlement",
        "label": "Permukiman"
      }
    ],
    "correctOptionId": "river",
    "target": {
      "x": 0.72,
      "y": 0.68,
      "width": 0.28,
      "height": 0.32
    },
    "explanation": "Pita air memiliki tepi yang menerus dan berkelok atau miring, berbeda dari pola petak maupun susunan bangunan di daratan. Kotak pembatas menyertakan sebagian tepian darat; tidak seluruh isi kotak berupa air.",
    "evidence": "Bentuk alur dan kontinuitas tepian diamati pada scene Sentinel-2 2024-01-27. Peta ESA WorldCover 2021 v200 memetakan kelas 80 (perairan permanen) pada alur yang bersangkutan. Tahun peta berbeda dari scene 2024; peta bukan verifikasi kondisi harian, nama sungai, atau tanaman pada petak sekitar.",
    "annotation": {
      "status": "Acuan instruksional disiapkan pengembang; belum ditinjau ahli.",
      "rationale": "Kotak (360,340,140,160) piksel pada preview 500×500. Sekitar 40.0% kotak bertumpang tindih kelas air WorldCover 2021; ini fraksi peta dalam kotak yang menyertakan darat, bukan akurasi lokal. Label asal GLWD Rice paddies tidak digunakan sebagai jawaban sawah.",
      "reviewedByExpert": false,
      "verifiedOn": "2026-11-28"
    }
  }
]
