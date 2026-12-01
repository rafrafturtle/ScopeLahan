import { mahakamCase } from '../investigation/case'

export interface VisualAsset {
  src: string; width: number; height: number; alt: string; title: string
  kind: 'Foto ilustratif' | 'Citra satelit'
  creator: string; source: string; license: string; licenseUrl: string
  smallSrc?: string
}
const commons = 'https://commons.wikimedia.org/wiki/File:'
export const photos = {
  river: { src: '/photos/river-960.jpg', smallSrc: '/photos/river-480.jpg', width: 800, height: 532,
    title: 'Sungai', alt: 'Permukaan Sungai Mahakam dengan tepian kota Samarinda di seberangnya.', kind: 'Foto ilustratif',
    creator: 'Hidayat008', source: `${commons}Mahakam_at_Samarinda.jpg`, license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
    location: 'Mahakam di Samarinda, Indonesia', prompt: 'Ikuti permukaan air yang menerus. Tepian dan bangunan membantu membaca konteks ruangnya.' },
  waterlogged: { src: '/photos/waterlogged-960.jpg', smallSrc: '/photos/waterlogged-480.jpg', width: 960, height: 1280,
    title: 'Lahan tergenang', alt: 'Air di antara pepohonan dan tumbuhan pada lahan basah dekat Minnesota River.', kind: 'Foto ilustratif',
    creator: 'San906', source: `${commons}Surreal_swamp.jpg`, license: 'CC0 1.0', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    location: 'Bloomington, Minnesota, AS', prompt: 'Air tampak di sela vegetasi. Tidak semua air terlihat sebagai permukaan terbuka yang luas.' },
  mangrove: { src: '/photos/mangrove-960.jpg', smallSrc: '/photos/mangrove-480.jpg', width: 960, height: 643,
    title: 'Mangrove', alt: 'Deretan vegetasi mangrove Sundarbans di belakang tepian berlumpur dan air.', kind: 'Foto ilustratif',
    creator: 'Sayamindu Dasgupta', source: `${commons}Mangrove_forests.jpg`, license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/',
    location: 'Sundarbans, Bangladesh', prompt: 'Bandingkan vegetasi, tepian, dan air. Identitas mangrove didukung keterangan sumber, bukan warna hijau saja.' },
  rice: { src: '/photos/rice-960.jpg', smallSrc: '/photos/rice-480.jpg', width: 960, height: 640,
    title: 'Sawah', alt: 'Petak sawah di Indonesia pada foto yang diidentifikasi sumber sebagai rice field.', kind: 'Foto ilustratif',
    creator: 'Marc Veraart (Mark Veeraart pada Commons)', source: `${commons}Rice_Field_-_Indonesia.jpg`, license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
    location: 'Indonesia; lokasi rinci tidak disebut sumber', prompt: 'Amati pola petak dan tanaman. Sumber mengidentifikasi foto ini sebagai sawah; pola petak saja belum cukup.' },
  ponds: { src: '/photos/ponds-960.jpg', smallSrc: '/photos/ponds-480.jpg', width: 960, height: 506,
    title: 'Kolam budidaya', alt: 'Kolam budidaya ikan dengan pematang dan pepohonan di belakangnya.', kind: 'Foto ilustratif',
    creator: 'Alabama Extension / ACES / Justin Miller', source: `${commons}Fish_Farming_Ponds.jpg`, license: 'CC0 1.0', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    location: 'Contoh kolam budidaya dari Alabama Extension', prompt: 'Cari permukaan air dan pembatas kolam. Bandingkan petak tertutup dengan alur sungai yang menerus.' },
} satisfies Record<string, VisualAsset & { location: string; prompt: string }>

export const satelliteVisual: VisualAsset = {
  src: mahakamCase.image.path, width: mahakamCase.image.width, height: mahakamCase.image.height,
  alt: mahakamCase.image.alt, title: 'Delta Mahakam', kind: 'Citra satelit', creator: mahakamCase.attribution,
  source: mahakamCase.sourceArticle, license: 'Pedoman NASA', licenseUrl: mahakamCase.usageReference,
}
export const chapterVisuals = { satellite: satelliteVisual, mangrove: photos.mangrove, patterns: satelliteVisual }
