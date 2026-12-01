import type { PracticeCase } from './case'

export const coastalVegetationCase: PracticeCase = {
  id: 'coastal-hook-vegetation-2024-01', revision: '2026-11-17.1',
  title: 'Vegetasi di dalam lengkung saluran',
  objective: 'Bingkai satu bidang vegetasi, lalu bedakan petunjuk visual dari dukungan peta tematik.',
  instructions: 'Bingkai bidang vegetasi gelap di dalam lengkung cokelat berbentuk kait di kiri-atas citra. Mulai dari puncak lengkung yang membulat sampai ujung kait di bawahnya; batas kanan mengikuti alur sempit yang turun. Sertakan tepian lengkung, bukan bidang vegetasi luas di kanan atau alur besar di bawah.',
  nextObservation: 'Gunakan bentuk saluran untuk membatasi bidang yang diminta. Identitas vegetasi perlu dukungan sumber, bukan warna hijau saja.',
  image: {
    path: '/images/cases/coastal-vegetation-20240719.png', width: 120, height: 115,
    alt: 'Potongan citra Sentinel-2 untuk pengamatan vegetasi dan pola saluran.',
    sensor: 'Sentinel-2B MSI, Level-2A',
    assetUrl: 'https://earth-search.aws.element84.com/v1/collections/sentinel-2-l2a/items/S2B_49NEC_20240719_0_L2A',
    originalWidth: 500, originalHeight: 500,
    crop: { x: 180, y: 175, width: 120, height: 115 },
    transformation: 'Dimensi asal di sini merujuk pada preview antara 5 km, 500 × 500 piksel, EPSG:32649, 10 m/piksel. Preview memakai RGB warna alami penyedia dengan resampling spasial bilinear; tidak ada stretch atau perubahan warna tambahan. Crop final hanya memotong piksel. Pembesaran tampilan tidak menambah detail. Tautan aset menunjuk rekam scene beserta aset sumbernya.',
  },
  sourceArticle: 'https://earth-search.aws.element84.com/v1/collections/sentinel-2-l2a/items/S2B_49NEC_20240719_0_L2A',
  attribution: 'Mengandung data Copernicus Sentinel 2024 yang dipotong; ESA / Uni Eropa. Katalog dan pemrosesan COG: Element 84 / Earth Search, melalui AWS.',
  location: 'Pesisir Sarawak, Malaysia; sekitar 111,21° BT, 2,16° LU', acquiredOn: '2024-07-19',
  usageReference: 'https://registry.opendata.aws/sentinel-2-l2a-cogs/',
  usageBasis: 'Data Sentinel tersedia bebas dan terbuka menurut registry penyedia dengan ketentuan Copernicus/Sentinel yang ditautkan di sana. Atribusi dipertahankan; tidak menyiratkan dukungan penyedia.',
  options: [{ id: 'rice', label: 'Petak sawah' }, { id: 'mangrove', label: 'Vegetasi mangrove' }, { id: 'settlement', label: 'Permukiman' }],
  correctOptionId: 'mangrove',
  target: { x: 25 / 120, y: 23 / 115, width: 46 / 120, height: 40 / 115 },
  explanation: 'Bidang vegetasi ini berada di bagian dalam lengkung saluran pada bentang pesisir. Tidak terlihat petak budidaya berulang atau susunan bangunan di dalam bidang yang diminta. Warna gelap tidak cukup untuk mengenali mangrove; interpretasi kelas didukung peta extent GMW tahun 2024 pada lokasi ini.',
  evidence: 'Global Mangrove Watch v4.1.12, tile GMW_N03E111_v4112_mng_ext.tif, band 40 (2024), memetakan vegetasi mangrove di sekitar target. ©Global Mangrove Watch. Data tematik beresolusi 30 m, bukan verifikasi lapangan atau keadaan tepat pada hari scene. GMW v3 juga menjadi sumber kelas mangrove GLWD; dukungan versi baru ini masih satu keluarga data, bukan konfirmasi independen dari seluruh lineage GLWD.',
  annotation: {
    status: 'Interpretasi instruksional berbasis sumber, disiapkan pengembang; belum ditinjau ahli.',
    rationale: 'Satu bidang vegetasi di dalam kait, bukan seluruh sel GLWD. Kotak final (25,23)–(71,63), setara (205,198)–(251,238) pada preview asal, mencakup margin saluran. Sekitar 77,4% area kotak bertumpang tindih kelas mangrove GMW setelah alignment nearest-neighbor; ini fraksi peta, bukan akurasi lokal. Kotak tidak menyatakan setiap piksel mangrove atau batas ekologis yang presisi.',
    reviewedByExpert: false, verifiedOn: '2026-11-17',
  },
}

// Preserve the original frame/revision; saved coordinates must never use another image.
export const reviewedCases = [coastalVegetationCase]

export const coastalContextCase: PracticeCase = {
  ...coastalVegetationCase, revision: '2026-11-17.2',
  instructions: 'Bingkai bidang vegetasi di dalam lengkung cokelat berbentuk kait, sedikit di kiri-atas pusat citra. Batas bawah mengikuti ujung kait dan batas kanan mengikuti alur sempit yang turun; jangan bingkai seluruh bentang pesisir.',
  image: { ...coastalVegetationCase.image, path: '/images/cases/coastal-context-20240719.png', width: 500, height: 500,
    crop: { x: 0, y: 0, width: 500, height: 500 },
    transformation: 'Preview 5 km, 500 × 500 piksel, 10 m/piksel, dipakai utuh tanpa perubahan piksel. RGB warna alami penyedia; resampling bilinear hanya pada tahap preview asal. Tidak ada filter, penajaman atau tambahan detail. Tampilan dibatasi maksimum ukuran intrinsik.',
  },
  target: { x: 205 / 500, y: 198 / 500, width: 46 / 500, height: 40 / 500 },
  annotation: { ...coastalVegetationCase.annotation,
    rationale: 'Frame konteks utuh; target yang sama persis (205,198,46,40) pada preview 500 × 500. Bukan target baru. Kelayakan untuk permainan kesalahan pertama belum disetujui karena target tetap kecil pada mobile; kasus dikecualikan dari pool aktif.',
  },
}
