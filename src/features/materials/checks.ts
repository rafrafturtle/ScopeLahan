import type { SourceId } from './content'
import { satelliteVisual, photos } from './visuals'
import type { VisualAsset } from './visuals'
import { mahakamCase } from '../investigation/case'
import type { Rectangle } from '../investigation/geometry'

export interface KnowledgeQuestion {
  id: string
  chapterId: string
  sectionId: string
  objective: string
  prompt: string
  image?: VisualAsset
  options: { id: string; label: string }[]
  correctOptionId: string
  explanation: string
  sourceId: SourceId
  annotation?: { rectangle: Rectangle; label: string }
}

export const knowledgeQuestions: KnowledgeQuestion[] = [
  {
    id: 'citra-pengamatan', chapterId: 'mengenal-citra-satelit', sectionId: 'citra-dan-peta',
    objective: 'Membedakan rekaman permukaan dari informasi kartografis.',
    prompt: 'Pada citra tanpa label ini, informasi mana yang dapat diperiksa langsung dari tampilannya?', image: satelliteVisual,
    options: [
      { id: 'nama', label: 'Nama resmi setiap cabang sungai.' },
      { id: 'susunan', label: 'Susunan alur dan petak pada permukaan.' },
      { id: 'batas', label: 'Batas administrasi yang berlaku di delta.' },
    ], correctOptionId: 'susunan',
    explanation: 'Bentuk alur dan susunan petak terlihat dari atas. Nama serta batas administrasi memerlukan informasi peta atau sumber tambahan.', sourceId: 'nasa-interpretation',
  },
  {
    id: 'citra-kanal', chapterId: 'mengenal-citra-satelit', sectionId: 'citra-warna-dan-kanal',
    objective: 'Menjelaskan ketergantungan warna pada kanal tampilan.',
    prompt: 'Vegetasi tampak merah pada sebuah citra lain. Informasi apa yang paling langsung membantu menjelaskan warna itu?',
    options: [
      { id: 'tanggal', label: 'Tanggal perekaman saja untuk menentukan musim.' },
      { id: 'perbesaran', label: 'Tingkat perbesaran tampilan saat citra dibuka.' },
      { id: 'kanal', label: 'Kanal yang dipetakan ke merah, hijau, dan biru layar.' },
    ], correctOptionId: 'kanal',
    explanation: 'Penempatan kanal menentukan warna tampilan. Inframerah dekat dapat ditampilkan sebagai merah. Tanggal membantu konteks, tetapi tidak menjelaskan pemetaan warna.', sourceId: 'nasa-color',
  },
  {
    id: 'citra-detail', chapterId: 'mengenal-citra-satelit', sectionId: 'citra-warna-dan-kanal',
    objective: 'Menyesuaikan identifikasi dengan detail yang tersedia.',
    prompt: 'Petak terlihat, tetapi tanaman di dalamnya tidak terpisahkan. Apa tindakan yang paling tepat?',
    options: [
      { id: 'data', label: 'Batasi pengamatan pada pola petak dan cari data lebih rinci untuk tanaman.' },
      { id: 'zoom', label: 'Perbesar piksel sampai jenis tanaman dapat dipastikan dari tampilan itu.' },
      { id: 'umum', label: 'Gunakan jenis tanaman yang umum di wilayah itu sebagai identifikasi pasti.' },
    ], correctOptionId: 'data',
    explanation: 'Memperbesar tampilan tidak menambah rekaman baru. Pola petak dapat diamati, sedangkan jenis tanaman memerlukan detail atau bukti tambahan.', sourceId: 'nasa-interpretation',
  },
  {
    id: 'lahan-waktu', chapterId: 'mengenal-lahan-basah', sectionId: 'lahan-cakupan',
    objective: 'Membedakan kondisi sesaat dari durasi genangan.',
    prompt: 'Foto memperlihatkan air di sela vegetasi. Kesimpulan mana yang didukung foto ini?',
    image: photos.waterlogged,
    options: [
      { id: 'permanen', label: 'Area ini tergenang sepanjang tahun.' },
      { id: 'sesaat', label: 'Air terlihat saat foto diambil; durasi genangan perlu data waktu lain.' },
      { id: 'musiman', label: 'Area ini hanya tergenang pada musim hujan.' },
    ], correctOptionId: 'sesaat',
    explanation: 'Foto menunjukkan keadaan satu waktu. Genangan dapat permanen atau musiman; satu tampilan belum membedakan keduanya.', sourceId: 'epa-wetlands',
  },
  {
    id: 'lahan-mangrove', chapterId: 'mengenal-lahan-basah', sectionId: 'lahan-jenis-contoh',
    objective: 'Memilih bukti konteks untuk interpretasi mangrove.',
    prompt: 'Sumber mengidentifikasi foto ini sebagai mangrove. Untuk memeriksa dugaan mangrove pada citra lokasi lain, bukti mana paling membantu?', image: photos.mangrove,
    options: [
      { id: 'hijau', label: 'Kesamaan rona hijau dengan foto ini.' },
      { id: 'rapat', label: 'Tutupan vegetasi yang tampak rapat saja.' },
      { id: 'pesisir', label: 'Konteks pesisir pasang surut dan informasi vegetasi setempat.' },
    ], correctOptionId: 'pesisir',
    explanation: 'Mangrove terkait zona pesisir pasang surut. Rona hijau dan tutupan rapat juga dimiliki vegetasi lain; konteks serta data vegetasi menguatkan dugaan.', sourceId: 'noaa-mangrove',
  },
  {
    id: 'lahan-pertanian', chapterId: 'mengenal-lahan-basah', sectionId: 'lahan-jenis-contoh',
    objective: 'Membedakan contoh sawah dari seluruh kategori pertanian.',
    prompt: 'Sumber menyebut foto ini sawah. Apa yang masih perlu diperiksa ketika melihat petak serupa pada citra lain?', image: photos.rice,
    options: [
      { id: 'penggunaan', label: 'Penggunaan lahan dan kondisi airnya; tidak semua petak pertanian adalah lahan basah.' },
      { id: 'bentuk', label: 'Kesamaan bentuk petak sudah cukup untuk menetapkan sawah.' },
      { id: 'tanaman', label: 'Keberadaan tanaman sudah cukup untuk menetapkan lahan basah.' },
    ], correctOptionId: 'penggunaan',
    explanation: 'Sawah adalah contoh tertentu. Bentuk petak dan adanya tanaman belum menjelaskan penggunaan serta hidrologi setiap lahan pertanian.', sourceId: 'ramsar-types',
  },
  {
    id: 'petunjuk-sambungan', chapterId: 'membaca-petunjuk-pada-citra', sectionId: 'petunjuk-gabungan',
    objective: 'Menggabungkan bentuk dan keterhubungan pada contoh terpandu.',
    prompt: 'Perhatikan pita lebar diagonal di tengah contoh terpandu. Petunjuk mana paling mendukung pembacaan sebagai bagian jaringan alur?', image: satelliteVisual,
    options: [
      { id: 'rona', label: 'Rona cokelat yang berbeda dari vegetasi sekitar saja.' },
      { id: 'sambungan', label: 'Bentuk memanjang yang menyambung ke cabang pada kedua ujungnya.' },
      { id: 'lebar', label: 'Lebarnya dibandingkan petak di sekitarnya saja.' },
    ], correctOptionId: 'sambungan',
    explanation: 'Bentuk memanjang dan sambungan antarcabang memberi bukti bersama. Warna atau lebar saja tidak cukup. Keterhubungan alurnya mendukung interpretasi saluran.', sourceId: 'mahakam',
    annotation: { rectangle: mahakamCase.target, label: 'Telusuri sambungan kedua ujung' },
  },
  {
    id: 'petunjuk-pengamatan', chapterId: 'membaca-petunjuk-pada-citra', sectionId: 'petunjuk-amati-bentuk',
    objective: 'Memisahkan deskripsi tampilan dari inferensi.',
    prompt: 'Pernyataan mana berupa pengamatan visual, sebelum menetapkan jenis atau fungsi objek?', image: satelliteVisual,
    options: [
      { id: 'deskripsi', label: 'Ada batas relatif lurus yang membentuk petak berulang.' },
      { id: 'fungsi', label: 'Semua petak sedang digunakan untuk budidaya.' },
      { id: 'komoditas', label: 'Petak-petak itu menghasilkan jenis komoditas yang sama.' },
    ], correctOptionId: 'deskripsi',
    explanation: 'Bentuk batas dan pengulangannya dapat diamati. Fungsi, status penggunaan, dan komoditas memerlukan sumber lain. Pola ini membantu mengenali tambak, tetapi tidak menetapkan status semua petak saat ini.', sourceId: 'mahakam',
  },
  {
    id: 'petunjuk-kotak', chapterId: 'membaca-petunjuk-pada-citra', sectionId: 'petunjuk-contoh-pengamatan',
    objective: 'Menyiapkan ekspektasi seleksi kotak pada latihan.',
    prompt: 'Kotak latihan membingkai alur melengkung dan sebagian daratan sekitar. Bagaimana membacanya?',
    options: [
      { id: 'batas', label: 'Kotak menetapkan batas ekologis persis seluruh alur.' },
      { id: 'piksel', label: 'Semua piksel di dalam kotak memiliki kelas yang sama.' },
      { id: 'bingkai', label: 'Kotak membingkai bagian yang diminta; jenis objek tetap dinilai terpisah.' },
    ], correctOptionId: 'bingkai',
    explanation: 'Dalam rancangan latihan ScopeLahan, kotak adalah acuan pembingkaian. IoU membandingkan kotak; klasifikasi diperiksa terpisah. Ini bukan delineasi ekologis atau bukti penguasaan.', sourceId: 'scopelahan-method',
  },
]
