export type SourceId = 'nasa-interpretation' | 'nasa-color' | 'nrcan' | 'ramsar' | 'mahakam' | 'nasa-usage' | 'epa-wetlands' | 'epa-types' | 'noaa-mangrove' | 'dcceew' | 'ramsar-types' | 'scopelahan-method'

export const sources: Record<SourceId, { title: string; publisher: string; url: string; note: string }> = {
  'ramsar-types': {
    title: 'Ramsar Classification System for Wetland Type — Appendix 4 (PDF, hlm. 155–157)', publisher: 'Environment Australia / DCCEEW',
    url: 'https://www.dcceew.gov.au/sites/default/files/documents/directory-appendix.pdf#page=21',
    note: 'Cetak ulang arsip Ramsar: sawah beririgasi dan kolam akuakultur sebagai contoh buatan. Bukan adopsi taksonomi final aplikasi atau klaim versi terbaru.',
  },
  'scopelahan-method': {
    title: 'Panduan penilaian latihan', publisher: 'ScopeLahan', url: '/penyelidikan',
    note: 'Aturan pembingkaian lokal aplikasi, bukan sumber ilmiah atau validasi ambang IoU.',
  },
  'epa-wetlands': {
    title: 'What is a Wetland?', publisher: 'U.S. Environmental Protection Agency',
    url: 'https://www.epa.gov/wetlands/what-wetland',
    note: 'Peran air, tanah, vegetasi, dan variasi musiman. Konsep umum, bukan penerapan definisi hukum AS di Indonesia.',
  },
  'epa-types': {
    title: 'Classification and Types of Wetlands', publisher: 'U.S. Environmental Protection Agency',
    url: 'https://www.epa.gov/wetlands/classification-and-types-wetlands',
    note: 'Contoh swamp dengan vegetasi berkayu; istilah ini tidak dipakai sebagai padanan tunggal semua rawa Indonesia.',
  },
  'noaa-mangrove': {
    title: 'What is a mangrove forest?', publisher: 'NOAA National Ocean Service',
    url: 'https://oceanservice.noaa.gov/facts/mangroves.html',
    note: 'Vegetasi mangrove dan lingkungan pesisir pasang surut.',
  },
  dcceew: {
    title: 'The Ramsar Convention on Wetlands', publisher: 'Australian DCCEEW',
    url: 'https://www.dcceew.gov.au/water/wetlands/ramsar',
    note: 'Penjelasan pemerintah mengenai cakupan Ramsar: alami/buatan, permanen/sementara, air mengalir/diam.',
  },
  mahakam: {
    title: 'Indonesia’s Mahakam Delta', publisher: 'NASA Earth Observatory',
    url: 'https://science.nasa.gov/earth/earth-observatory/indonesias-mahakam-delta-152391/',
    note: 'Sumber citra Landsat 9 OLI-2, tanggal perekaman 26 April 2022, kredit aset, serta konteks saluran distributari dan petak tambak.',
  },
  'nasa-usage': {
    title: 'NASA Images and Media Usage Guidelines', publisher: 'NASA',
    url: 'https://www.nasa.gov/nasa-brand-center/images-and-media/',
    note: 'Dasar penggunaan edukasi dengan atribusi. Kredit khusus aset Mahakam diperiksa; tidak ditemukan penanda hak cipta pihak ketiga.',
  },
  'nasa-interpretation': {
    title: 'How to Interpret a Satellite Image: Five Tips and Strategies',
    publisher: 'NASA Earth Observatory',
    url: 'https://science.nasa.gov/earth/earth-observatory/how-to-interpret-a-satellite-image/',
    note: 'Ukuran, pola, warna, dan konteks dalam interpretasi citra.',
  },
  'nasa-color': {
    title: 'How to Interpret a False-Color Satellite Image',
    publisher: 'NASA Earth Observatory',
    url: 'https://science.nasa.gov/earth/earth-observatory/how-to-interpret-a-false-color-satellite-image/',
    note: 'Sensor, kanal spektral, warna alami, dan warna semu.',
  },
  nrcan: {
    title: 'Elements of Visual Interpretation',
    publisher: 'Natural Resources Canada',
    url: 'https://prod-natural-resources.azure.cloud.nrcan-rncan.gc.ca/maps-tools-publications/satellite-elevation-air-photos/elements-visual-interpretation',
    note: 'Rona, bentuk, ukuran, tekstur, pola, bayangan, dan asosiasi.',
  },
  ramsar: {
    title: 'The Convention on Wetlands and its mission',
    publisher: 'Sekretariat Konvensi Lahan Basah',
    url: 'https://www.ramsar.org/about/our-mission',
    note: 'Cakupan lahan basah alami dan buatan. Ringkasan sumber terverifikasi; akses halaman penuh terbatas.',
  },
}

export interface Material {
  slug: string
  number: string
  title: string
  shortTitle: string
  description: string
  objectives: string[]
  takeaway: string
  thumbnail: 'satellite' | 'mangrove' | 'patterns'
  sections: { id: string; heading: string; body: string; paragraphs?: string[]; points?: string[]; visual?: 'perspective' | 'landscapes' | 'observation' | 'teaching' }[]
  sourceIds: SourceId[]
}

export const mahakamWalkthrough = {
  channel: {
    title: 'Alur yang terhubung',
    observation: 'Pita lebar tampak menerus dari simpang berbentuk Y di kiri atas ke simpang berikutnya di kanan bawah. Kedua ujungnya tersambung ke cabang lain.',
    inference: 'Bentuk memanjang dan sambungan antarcabang mendukung dugaan saluran distributari. Rona cokelat saja belum cukup untuk memberi nama objek.',
    source: 'Artikel NASA tentang Delta Mahakam menjelaskan jaringan saluran distributari pada citra ini. Kecocokan ruas kecil yang ditandai merupakan interpretasi visual pengembang.',
    frame: 'Kotak menyorot ruas beserta dua simpangnya agar hubungan alurnya terlihat. Kotak bukan batas air atau batas ekologis yang persis.',
  },
  ponds: {
    title: 'Petak yang berulang',
    observation: 'Di dekat alur tampak batas relatif lurus yang membentuk beberapa petak tertutup dengan ukuran dan arah yang berulang.',
    inference: 'Susunan petak mendukung dugaan kelompok tambak bila dibaca bersama konteks delta. Bentuknya berbeda dari pita yang terus menyambung ke cabang lain.',
    source: 'Artikel NASA membedakan petak tambak dari saluran pada Delta Mahakam. Citra tunggal tidak memastikan fungsi atau kondisi setiap petak saat ini.',
    frame: 'Kotak kecil menunjukkan area pembanding pola, bukan satu petak yang telah didelineasi atau target permainan yang terpisah.',
  },
} as const

export const materials: Material[] = [
  {
    slug: 'mengenal-citra-satelit', number: '01', title: 'Mengenal Citra Satelit', shortTitle: 'Citra satelit',
    thumbnail: 'satellite',
    description: 'Bedakan citra dengan peta dan pahami warna alami serta warna semu.',
    objectives: ['Menjelaskan sudut pandang dari orbit dan rekaman sensor.', 'Membedakan citra dari simbol serta label peta.', 'Menafsirkan warna dan detail sesuai kanal serta skala citra.'],
    takeaway: 'Citra merekam pengukuran sensor dari orbit; simbol dan nama peta adalah informasi tambahan. Baca warna sesuai kanal, dan batasi identifikasi pada detail yang tersedia.',
    sections: [
      { id: 'citra-sudut-pandang', heading: 'Melihat Bumi dari sudut berbeda', body: 'Dari orbit, alur dan petak tampak sebagai susunan ruang. Bandingkan foto tepian sungai dengan citra delta di bawah: pandangan dari atas memperlihatkan hubungan antarbentuk, sedangkan foto memperlihatkan tepian dari samping.', paragraphs: ['Sensor mengukur energi pada rentang panjang gelombang tertentu, disebut kanal. Nilai rekaman diolah menjadi piksel dan tampilan citra. Ini bukan pengamatan langsung semua sifat objek; jenis tumbuhan atau kondisi air masih memerlukan penafsiran. Kedua contoh di bawah berbeda lokasi dan tanggal.'], visual: 'perspective' },
      { id: 'citra-dan-peta', heading: 'Citra satelit dan peta', body: 'Peta memilih informasi lalu menyajikannya dengan simbol dan label. Pada citra Mahakam, kamu dapat mengamati bentuk alur, tetapi nama sungai atau batas administrasi memerlukan informasi tambahan. Garis batas pada peta tidak harus berupa garis yang tampak di permukaan.', paragraphs: ['Citra juga dapat menjadi latar peta berlabel. Bedakan bagian rekaman permukaan dari informasi kartografis yang ditambahkan.'], points: ['Amati bentuk dan hubungan ruang pada citra.', 'Gunakan legenda peta untuk memahami simbol; periksa sumber citra untuk memahami rekamannya.'] },
      { id: 'citra-warna-dan-kanal', heading: 'Warna perlu konteks', body: 'Tampilan warna alami menggabungkan kanal merah, hijau, dan biru. Tampilan warna semu memakai penempatan kanal yang berbeda, misalnya inframerah dekat pada warna merah layar. Vegetasi dapat tampak merah pada kombinasi itu; arti warna bergantung pada kombinasi yang dijelaskan sumber.', paragraphs: ['Tidak ada satu warna atau resolusi untuk semua citra satelit. Detail bergantung pada sensor dan skala: bentuk petak mungkin terlihat ketika tanaman di dalamnya tidak terpisahkan. Memperbesar tampilan hanya memperbesar piksel yang tersedia, bukan menambah pengukuran baru.'], points: ['Periksa kanal, tanggal, dan konteks lokasi sebelum memberi arti pada warna.', 'Periksa ukuran/detail yang tersedia sebelum menamai objek kecil.', 'Contoh Mahakam dipertahankan apa adanya. Tidak ada gambar warna semu buatan atau klaim kombinasi kanal yang tidak tercatat.'] },
    ],
    sourceIds: ['nasa-color', 'nasa-interpretation'],
  },
  {
    slug: 'mengenal-lahan-basah', number: '02', title: 'Mengenal Lahan Basah', shortTitle: 'Lahan basah',
    thumbnail: 'mangrove',
    description: 'Kenali cakupan lahan basah dan konteks yang perlu diperiksa saat mengidentifikasi objek.',
    objectives: ['Menjelaskan peran air dan perubahan kondisi lahan basah sepanjang waktu.', 'Membandingkan sungai, rawa, mangrove, sawah, dan kolam sebagai contoh belajar.', 'Memilih bukti tambahan sebelum menetapkan kelas bentang.'],
    takeaway: 'Lahan basah memiliki hubungan air, tanah, dan vegetasi yang dapat berubah menurut waktu. Bandingkan contoh alami/buatan dengan konteksnya; warna dan pola petak saja belum menetapkan kelas.',
    sections: [
      { id: 'lahan-cakupan', heading: 'Lebih dari sekadar genangan', body: 'Air di permukaan atau dekat permukaan tanah memengaruhi tanah dan vegetasi lahan basah. Cakupan Ramsar luas: sungai dan rawa hingga mangrove serta contoh buatan seperti sawah dan kolam ikan. Contoh ini tidak menjadi kelas yang saling eksklusif.', paragraphs: ['Kondisi dapat permanen atau musiman. Satu citra merekam satu waktu: air yang terlihat hari itu belum menjelaskan lama genangan, dan permukaan yang tampak kering belum cukup untuk meniadakan kondisi lahan basah. Bandingkan tanggal dan data lingkungan.'] },
      { id: 'lahan-konteks', heading: 'Kenali konteksnya', body: 'Pilih setiap contoh di bawah. Hubungkan deskripsi dengan apa yang terlihat pada foto, lalu baca petunjuk yang perlu dicari dari orbit dan batas kesimpulannya. Foto ilustratif tidak menggantikan citra atau survei lokasi.', visual: 'landscapes' },
      { id: 'lahan-jenis-contoh', heading: 'Jenis dan contoh untuk diamati', body: 'Pertanian adalah penggunaan lahan yang luas. Sawah beririgasi merupakan contoh yang dibahas dalam cakupan lahan basah buatan; kebun atau lahan pertanian lain tidak otomatis termasuk. Bentuk petak bukan bukti tunggal penggunaan lahan maupun kondisi basahnya.', points: ['Hijau saja tidak mengidentifikasi mangrove; periksa pesisir, pasang surut, dan informasi vegetasi.', 'Gelap saja tidak menetapkan rawa; periksa air, tanah, vegetasi, dan waktu pengamatan.', 'Latihan tersedia hanya untuk sungai/saluran dan tambak. Foto rawa, mangrove, serta sawah bukan kasus yang dapat dimainkan. Kategori global tetap terbuka.'] },
    ],
    sourceIds: ['dcceew', 'epa-wetlands', 'epa-types', 'noaa-mangrove', 'ramsar-types', 'ramsar', 'nrcan'],
  },
  {
    slug: 'membaca-petunjuk-pada-citra', number: '03', title: 'Membaca Petunjuk pada Citra', shortTitle: 'Petunjuk visual',
    thumbnail: 'patterns',
    description: 'Gunakan bentuk, warna, tekstur, dan pola untuk menyusun dugaan identifikasi.',
    objectives: ['Menggabungkan bentuk, keterhubungan, tekstur, pola, dan konteks.', 'Membedakan pengamatan, dugaan kelas, dan interpretasi yang didukung sumber.', 'Memahami kotak latihan sebagai pembingkaian objek, bukan batas ekologis.'],
    takeaway: 'Deskripsikan bentuk, sambungan, tekstur, dan pola sebelum menduga kelas. Cocokkan dengan konteks serta sumber; kotak latihan hanya membingkai objek, bukan batas ekologis.',
    sections: [
      { id: 'petunjuk-amati-bentuk', heading: 'Amati sebelum memberi nama', body: 'Perhatikan citra Mahakam tanpa penanda terlebih dahulu. Cari pita yang memanjang dan titik pertemuannya, lalu bandingkan dengan batas petak di sekitarnya. “Pita bercabang” adalah pengamatan bentuk; “saluran air” adalah dugaan kelas.', paragraphs: ['Citra memperlihatkan bentuk dan susunan ruang, tetapi tidak langsung memastikan fungsi setiap petak atau batas ekologisnya. Artikel sumber membantu menafsirkan jaringan saluran distributari dan kelompok tambak pada delta; penerapan pada bagian kecil yang ditandai tetap merupakan anotasi pembelajaran pengembang.'], visual: 'observation' },
      { id: 'petunjuk-gabungan', heading: 'Gabungkan petunjuk', body: 'Ikuti kedua ujung alur: apakah menyambung ke cabang lain atau dibatasi petak? Bandingkan dengan batas relatif lurus yang berulang. Keterhubungan dan susunan batas lebih membantu daripada warna cokelat sendirian.', points: ['Bentuk/ukuran: garis luar dan perbandingan skala.', 'Tekstur: variasi terang-gelap halus atau kasar di dalam area; berbeda dari pola, yaitu susunan objek berulang.', 'Konteks: kaitkan objek dengan jaringan air dan bentang sekitarnya.', 'Warna: gunakan keterangan kanal serta petunjuk lain; air dan bayangan sama-sama dapat terlihat gelap.'] },
      { id: 'petunjuk-ketidakpastian', heading: 'Nyatakan yang belum pasti', body: 'Jika warna mengarah pada air tetapi bentuk tidak jelas, jangan memaksa kepastian. Cari hubungan ke alur lain, keterangan kanal, tanggal lain, atau sumber lokasi. Petunjuk yang saling bertentangan adalah alasan memeriksa bukti tambahan.' },
      { id: 'petunjuk-contoh-pengamatan', heading: 'Contoh deteksi terpandu pada Mahakam', body: 'Buka penanda alur dan petak secara bergantian. Ikuti urutan pengamatan, dugaan, pemeriksaan sumber, lalu pembingkaian. Penanda hanya menyorot satu bagian untuk dibandingkan; warna dan piksel citra tidak diubah.', paragraphs: ['Pada permainan, kamu membingkai objek sesuai instruksi lalu memilih jenisnya. Ketepatan kotak dan klasifikasi dinilai terpisah. Kotak dapat menyertakan lingkungan sekitar; jawaban yang sesuai acuan tidak membuktikan bahwa semua piksel di dalamnya satu kelas atau bahwa kemampuan sudah dikuasai.'], visual: 'teaching' },
    ],
    sourceIds: ['nrcan', 'nasa-interpretation', 'mahakam'],
  },
]
