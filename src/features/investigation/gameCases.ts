import { mahakamCase, mamoreCase, mahakamPondsCase } from './case'
import type { PracticeCase } from './case'

export const contextCases: PracticeCase[] = [
  { ...mahakamCase, revision: '2026-11-17.1',
    instructions: 'Bingkai pita cokelat lebar yang miring di kiri-tengah, dari simpang Y di atas-kiri menuju simpang berikutnya di bawah-tengah. Akhiri sebelum pulau sempit memanjang. Sertakan kedua simpang dan pita penghubungnya, bukan cabang vertikal di kiri atau seluruh gambar.',
    image: { ...mahakamCase.image, path: '/images/cases/mahakam-channel-context.png', width: 900, height: 650, crop: { x: 0, y: 190, width: 900, height: 650 } },
    target: { x: 155/900, y: 185/650, width: 335/900, height: 265/650 },
    annotation: { ...mahakamCase.annotation, rationale: 'Target sumber tetap (155,375,335,265), pada frame baru crop (0,190,900,650). Hanya koordinat relatif frame berubah; unit ruas dan kunci tetap.' },
  },
  { ...mamoreCase, revision: '2026-11-17.1',
    instructions: 'Bingkai lengkung terang berbentuk U di kiri-atas, dari puncak membulat hingga dasar U. Sertakan kedua sisinya sampai bertemu pita terang utama di tengah-kiri. Jangan pilih lengkung kehijauan di bawahnya atau lengkung lain di kanan.',
    image: { ...mamoreCase.image, path: '/images/cases/mamore-context.png', width: 800, height: 600, crop: { x: 450, y: 330, width: 800, height: 600 } },
    target: { x: 155/800, y: 80/600, width: 180/800, height: 170/600 },
    annotation: { ...mamoreCase.annotation, rationale: 'Target sumber tetap (605,410,180,170), pada frame baru crop (450,330,800,600). Lengkung dan kedua sambungannya tetap unit yang sama.' },
  },
  { ...mahakamPondsCase, revision: '2026-11-17.1',
    instructions: 'Bingkai kelompok petak di kiri-tengah semenanjung bagian atas, tepat di atas pita cokelat yang melintang. Mulai dari petak memanjang terang di atas kelompok hingga petak gelap pada tepian bawah. Batas kanannya jalur lurus menuju titik terang di tepi air. Jangan sertakan air luas di kanan atau petak di seberang pita bawah.',
    explanation: 'Petak-petak tertutup dengan pembatas lurus dan berulang membantu mengenali kelompok tambak. Pola ini berbeda dari satu alur yang bercabang dan menerus.',
    image: { ...mahakamPondsCase.image, path: '/images/cases/mahakam-ponds-context.png', width: 650, height: 455, crop: { x: 550, y: 250, width: 650, height: 455 } },
    target: { x: 180/650, y: 135/455, width: 205/650, height: 180/455 },
    annotation: { ...mahakamPondsCase.annotation, rationale: 'Target sumber tetap (730,385,205,180), pada frame baru crop (550,250,650,455). Kelompok lokal yang diminta tidak diperluas menjadi seluruh kompleks.' },
  },
]
