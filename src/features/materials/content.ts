export type SourceId = 'nasa-interpretation' | 'nasa-color' | 'nrcan' | 'ramsar'

export const sources: Record<SourceId, { title: string; publisher: string; url: string; note: string }> = {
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
  takeaway: string
  sections: { heading: string; body: string; points?: string[] }[]
  reflection: { question: string; answer: string }
  sourceIds: SourceId[]
}

export const materials: Material[] = [
  {
    slug: 'mengenal-citra-satelit', number: '01', title: 'Mengenal Citra Satelit', shortTitle: 'Citra satelit',
    description: 'Kenali cara citra merekam permukaan Bumi dan mengapa warnanya perlu dibaca dengan hati-hati.',
    takeaway: 'Citra adalah rekaman sensor. Mulai dengan memahami apa yang direkam, bukan langsung menebak objek.',
    sections: [
      { heading: 'Melihat Bumi dari sudut berbeda', body: 'Citra satelit menampilkan permukaan Bumi berdasarkan energi yang direkam sensor dari orbit. Objek terlihat dari atas, sehingga bentuk dan skalanya bisa berbeda dari pandangan sehari-hari.' },
      { heading: 'Citra satelit dan peta', body: 'Peta menyajikan informasi terpilih melalui simbol dan label. Citra memperlihatkan rekaman sensor yang perlu ditafsirkan. Keduanya dapat ditampilkan bersama, tetapi garis atau label pada peta bukan objek yang direkam sensor.' },
      { heading: 'Warna perlu konteks', body: 'Citra warna alami memakai kanal cahaya tampak. Citra warna semu dapat memadukan kanal lain, seperti inframerah. Karena itu, warna pada layar tidak selalu sama dengan warna yang dilihat mata.', points: ['Periksa keterangan kombinasi kanal sebelum menafsirkan warna.', 'Perhatikan skala dan detail yang masih dapat dibedakan.', 'Cari tanggal perekaman dan konteks lokasi jika tersedia.'] },
    ],
    reflection: { question: 'Apakah semua area hijau pada citra pasti merupakan jenis vegetasi yang sama?', answer: 'Tidak. Warna dipengaruhi kanal yang digunakan. Periksa juga bentuk, tekstur, pola, dan konteks sebelum menentukan kelas objek.' },
    sourceIds: ['nasa-color', 'nasa-interpretation'],
  },
  {
    slug: 'mengenal-lahan-basah', number: '02', title: 'Mengenal Lahan Basah', shortTitle: 'Lahan basah',
    description: 'Pahami keragaman lahan basah sebelum mencoba membedakan objek pada citra.',
    takeaway: 'Lahan basah mencakup lingkungan yang beragam. Satu warna atau satu bentuk tidak cukup untuk menetapkan jenisnya.',
    sections: [
      { heading: 'Lebih dari sekadar genangan', body: 'Konvensi Lahan Basah memakai cakupan yang luas: sungai, danau, rawa, lahan gambut, mangrove, hingga lahan basah buatan seperti sawah dan kolam ikan. Contoh ini membantu memahami cakupan istilah, bukan daftar kelas permainan yang sudah ditetapkan.' },
      { heading: 'Kenali konteksnya', body: 'Lahan basah dapat berada di pedalaman maupun pesisir. Air tidak selalu tampak sebagai permukaan terbuka yang mudah dikenali. Gunakan informasi lingkungan sekitar untuk menyusun dugaan, lalu periksa bukti pendukungnya.' },
      { heading: 'Empat calon objek pembelajaran', body: 'Sungai, rawa, mangrove, dan sawah sedang dipertimbangkan sebagai kategori awal ScopeLahan. Kategori dan contoh citranya masih perlu ditinjau sebelum digunakan untuk evaluasi.', points: ['Sungai: perhatikan alur dan hubungan dengan jaringan air.', 'Rawa: periksa konteks air, vegetasi, dan kondisi genangan.', 'Mangrove: periksa konteks pesisir dan bukti vegetasinya.', 'Sawah: periksa pola petak serta informasi penggunaan lahannya.'] },
    ],
    reflection: { question: 'Apakah pola petak saja membuktikan bahwa suatu area merupakan sawah?', answer: 'Belum. Pola petak adalah petunjuk, bukan bukti tunggal. Bandingkan petunjuk lain dan data pendukung sebelum memberi label.' },
    sourceIds: ['ramsar', 'nrcan'],
  },
  {
    slug: 'membaca-petunjuk-pada-citra', number: '03', title: 'Membaca Petunjuk pada Citra', shortTitle: 'Petunjuk visual',
    description: 'Gabungkan bentuk, warna, tekstur, dan hubungan antarobjek untuk menyusun identifikasi.',
    takeaway: 'Susun dugaan dari beberapa petunjuk yang saling mendukung. Bedakan pengamatan dari kesimpulan.',
    sections: [
      { heading: 'Amati sebelum memberi nama', body: 'Mulai dengan deskripsi yang dapat dilihat: memanjang, berkelok, gelap, atau berpetak. Setelah itu, susun dugaan kelas objek. Deskripsi visual dan identifikasi ekologis adalah dua hal berbeda.' },
      { heading: 'Gabungkan petunjuk', body: 'Interpretasi visual menggunakan beberapa unsur sekaligus. Tidak ada satu unsur yang selalu menentukan jawaban.', points: ['Rona dan warna: bandingkan terang-gelap serta keterangan kanal.', 'Bentuk dan ukuran: amati garis luar dan skala objek.', 'Tekstur dan pola: lihat kekasaran serta susunan berulang.', 'Bayangan dan asosiasi: periksa hubungan dengan objek sekitar.'] },
      { heading: 'Nyatakan yang belum pasti', body: 'Area gelap bisa menjadi dugaan awal badan air, tetapi bayangan juga dapat terlihat gelap. Cocokkan bentuk dan konteks. Jika bukti belum cukup, catat ketidakpastian dan cari informasi pendukung.' },
    ],
    reflection: { question: 'Mengapa objek yang berkelok dan gelap belum tentu dapat langsung disebut sungai?', answer: 'Bentuk dan rona baru dua petunjuk. Periksa keterhubungan alur, lingkungan sekitar, skala, serta keterangan citra untuk menguatkan dugaan.' },
    sourceIds: ['nrcan', 'nasa-interpretation'],
  },
]
