import type { Rectangle } from './geometry'

export interface PracticeCase {
  id: string
  revision: string
  title: string
  objective: string
  instructions: string
  nextObservation: string
  image: {
    path: string; width: number; height: number; alt: string; sensor: string
    assetUrl: string; originalWidth: number; originalHeight: number
    crop: { x: number; y: number; width: number; height: number }
    transformation: string
  }
  sourceArticle: string
  attribution: string
  location: string
  acquiredOn: string
  usageReference: string
  usageBasis: string
  options: { id: string; label: string }[]
  correctOptionId: string
  target: Rectangle
  locationAssessment?: { threshold: number; referenceImageWidth: number; displacementPx: number; policy: 'reference-displacement-v1' | 'reference-box-variants-v2'; scaleTolerance?: number }
  explanation: string
  evidence: string
  annotation: { status: string; rationale: string; reviewedByExpert: boolean; verifiedOn: string }
}

export const mahakamCase: PracticeCase = {
  id: 'mahakam-junction-segment-01',
  revision: '2026-11-16.1',
  title: 'Mengamati Delta Mahakam',
  objective: 'Bingkai satu ruas yang diminta, lalu gunakan bentuk dan keterhubungannya untuk memilih jenis objek.',
  instructions: 'Pilih ruas pita cokelat lebar yang miring dari simpang berbentuk Y di kiri-atas menuju simpang berikutnya di kanan-bawah, sebelum pulau sempit memanjang. Bingkai kedua ujung simpang beserta pita penghubungnya. Jangan pilih cabang vertikal di kiri atau seluruh gambar.',
  nextObservation: 'Lain kali, ikuti sambungan alur dari satu simpang ke simpang berikutnya sebelum membingkai ruasnya.',
  image: {
    path: '/images/mahakam-guided.png', width: 660, height: 480, sensor: 'Landsat 9 OLI-2',
    alt: 'Potongan citra Landsat Delta Mahakam untuk pengamatan bentang permukaan.',
    assetUrl: 'https://assets.science.nasa.gov/content/dam/science/esd/eo/images/imagerecords/152000/152391/mahakamdeltazm_oli2_20220426_lrg.jpg',
    originalWidth: 1394, originalHeight: 929,
    crop: { x: 60, y: 280, width: 660, height: 480 },
    transformation: 'Pemotongan piksel saja; disimpan sebagai PNG tanpa kompresi lossy tambahan. Tidak diubah warna, orientasi, atau proporsinya.',
  },
  sourceArticle: 'https://science.nasa.gov/earth/earth-observatory/indonesias-mahakam-delta-152391/',
  attribution: 'NASA Earth Observatory / Wanmei Liang, menggunakan data Landsat USGS.',
  location: 'Delta Mahakam, Kalimantan Timur, Indonesia',
  acquiredOn: '2022-04-26',
  usageReference: 'https://www.nasa.gov/nasa-brand-center/images-and-media/',
  usageBasis: 'Penggunaan edukasi/informasi dengan atribusi, tanpa menyiratkan dukungan NASA. Kredit aset menyebut NASA Earth Observatory dan data USGS; tidak ditemukan penanda hak cipta pihak ketiga pada aset ini.',
  options: [
    { id: 'pond', label: 'Petak tambak' },
    { id: 'distributary', label: 'Sungai / saluran distributari' },
    { id: 'road', label: 'Jalan darat' },
  ],
  correctOptionId: 'distributary',
  target: { x: 95 / 660, y: 95 / 480, width: 335 / 660, height: 265 / 480 },
  explanation: 'Ruas ini menyambungkan dua simpang dalam jaringan alur, bukan membentuk petak tertutup. Bentuk yang menerus dan bercabang mendukung identifikasi saluran distributari. Warna cokelat saja tidak cukup untuk menentukan kelas.',
  evidence: 'Artikel NASA menjelaskan saluran-saluran distributari pada citra Mahakam ini dan membedakannya dari petak tambak. Kesesuaian ruas lokal dengan konteks sumber ditafsirkan melalui inspeksi visual oleh pengembang.',
  annotation: {
    status: 'Acuan pembelajaran disiapkan pengembang; belum ditinjau ahli.',
    rationale: 'Kotak piksel (95,95)–(430,360) pada crop 660×480 mengurung pita diagonal dan kedua simpangnya. Margin menyertakan tepian simpang; sebagian daratan di dalam kotak tidak berarti seluruh kotak adalah air. Target adalah ruas lokal ini, bukan keseluruhan jaringan atau DAS.',
    reviewedByExpert: false,
    verifiedOn: '2026-11-16',
  },
}

export const mamoreCase: PracticeCase = {
  revision: '2026-11-16.1',
  id: 'mamore-bend-2014-01', title: 'Lengkung Rio Mamoré',
  objective: 'Gunakan bentuk dan keterhubungan untuk mengenali objek pada citra dari lokasi lain.',
  instructions: 'Bingkai lengkung terang berbentuk U di kiri-atas citra, dari puncak lengkung yang membulat sampai dasar U. Sertakan kedua sisinya hingga bertemu pita terang di tengah. Jangan pilih lengkung kehijauan di kanan-bawah atau seluruh gambar.',
  nextObservation: 'Telusuri kedua ujung lengkung. Periksa apakah keduanya masih tersambung dengan pita utama, bukan hanya mirip warnanya.',
  image: {
    path: '/images/mamore-bend.png', width: 520, height: 400, sensor: 'Landsat 8 OLI',
    alt: 'Potongan citra Landsat Rio Mamoré untuk pengamatan bentuk bentang.',
    assetUrl: 'https://assets.science.nasa.gov/content/dam/science/esd/eo/images/imagerecords/84000/84833/meanders_oli_2014194_lrg.jpg',
    originalWidth: 2000, originalHeight: 3000, crop: { x: 520, y: 380, width: 520, height: 400 },
    transformation: mahakamCase.image.transformation,
  },
  sourceArticle: 'https://science.nasa.gov/earth/earth-observatory/meandering-in-the-amazon-84833/',
  attribution: 'NASA Earth Observatory / Jesse Allen, menggunakan data Landsat USGS.',
  location: 'Rio Mamoré, cekungan Amazon', acquiredOn: '2014-07-13',
  usageReference: mahakamCase.usageReference,
  usageBasis: 'Pedoman NASA mengizinkan penggunaan edukasi/informasi dengan atribusi tanpa menyiratkan dukungan. Kredit khusus aset ini menyebut Jesse Allen, NASA Earth Observatory, dan Landsat USGS; tidak ditemukan penanda hak cipta pihak ketiga.',
  options: [{ id: 'lake', label: 'Danau terpisah' }, { id: 'river', label: 'Ruas sungai' }, { id: 'road', label: 'Jalan darat' }],
  correctOptionId: 'river',
  target: { x: 85 / 520, y: 30 / 400, width: 180 / 520, height: 170 / 400 },
  explanation: 'Lengkung terang ini menyambung dengan pita utama pada kedua ujungnya. Bentuk berkelok dan sambungan itu mendukung identifikasi ruas sungai, berbeda dari genangan yang terpisah.',
  evidence: 'Artikel NASA menyebut Rio Mamoré sebagai contoh sungai berkelok dan mengidentifikasi citra Landsat 8 tanggal 13 Juli 2014. Penempatan kotak pada lengkung lokal ditafsirkan pengembang dari piksel crop, bukan label piksel NASA. Tidak menyimpulkan arah atau kondisi aliran saat ini.',
  annotation: {
    status: mahakamCase.annotation.status, reviewedByExpert: false, verifiedOn: '2026-11-16',
    rationale: 'Crop final diperiksa sebelum anotasi. Kotak (85,30)–(265,200) membingkai U terang kiri-atas dan kedua sambungannya. Lengkung kehijauan kanan-bawah dikecualikan. Area di antara kedua sisi U tetap masuk kotak, bukan berarti semuanya air.',
  },
}

export const mahakamPondsCase: PracticeCase = {
  ...mahakamCase,
  id: 'mahakam-pond-group-01', title: 'Pola petak di Mahakam',
  objective: 'Bedakan pola petak tertutup dari objek yang menyambung sebagai satu alur.',
  instructions: 'Pilih kelompok petak di tengah citra, tepat di atas pita cokelat yang melintang di bawah. Bingkai dari petak memanjang terang di atas-tengah hingga petak gelap di tepian bawah. Batas kanannya adalah jalur lurus menuju titik terang di kanan-bawah. Jangan sertakan air luas di kanan.',
  nextObservation: 'Lain kali, periksa batas tertutup dan pengulangan petak. Bedakan pembatas lurus antarpetak dari alur bercabang.',
  image: {
    ...mahakamCase.image, path: '/images/mahakam-ponds.png', width: 400, height: 280,
    alt: 'Potongan lain citra Landsat Delta Mahakam untuk pengamatan pola bentang.',
    crop: { x: 650, y: 340, width: 400, height: 280 },
  },
  options: [{ id: 'river', label: 'Ruas sungai' }, { id: 'pond', label: 'Kelompok tambak budidaya' }, { id: 'road', label: 'Jalan darat' }],
  correctOptionId: 'pond', target: { x: 80 / 400, y: 45 / 280, width: 205 / 400, height: 180 / 280 },
  explanation: 'Objek tersusun sebagai petak-petak tertutup dengan pembatas yang relatif lurus dan berulang. Pembatas lurus dan berulang membantu mengenali kelompok tambak. Polanya berbeda dari satu pita bercabang yang menerus.',
  evidence: 'Artikel NASA Mahakam secara khusus menjelaskan blok tambak akuakultur berbentuk persegi panjang pada gambar detail. Kelompok lokal dipilih pengembang melalui inspeksi crop. Ini scene dan tanggal yang sama dengan contoh alur Mahakam pada materi, tetapi targetnya berbeda dan tidak saling tumpang tindih pada aset asli.',
  annotation: {
    ...mahakamCase.annotation,
    rationale: 'Crop (650,340,400,280) diperiksa sebelum menetapkan kotak (80,45)–(285,225). Kotak membingkai kelompok petak tengah di atas pita bawah dan di kiri jalur menuju titik terang pesisir. Tidak mengklaim setiap piksel kotak adalah air atau semua petak di delta bertipe sama.',
  },
}

export const practiceCases = [mahakamCase, mamoreCase, mahakamPondsCase]
export const sessionCases = [mamoreCase, mahakamPondsCase]
