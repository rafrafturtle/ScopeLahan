import type { SourceId } from './content'
import type { photos } from './visuals'

export const landscapeNotes: Record<keyof typeof photos, { description: string; examine: string; limit: string; sourceIds: SourceId[] }> = {
  river: {
    description: 'Sungai menyalurkan air melalui alur; sungai termasuk dalam cakupan luas lahan basah Ramsar.',
    examine: 'Telusuri bentuk memanjang, cabang, serta sambungan ke badan air lain.',
    limit: 'Bentuk permukaan tidak memberi kedalaman, kualitas air, atau debit tanpa data tambahan.',
    sourceIds: ['dcceew', 'nasa-interpretation'],
  },
  waterlogged: {
    description: 'Rawa mencakup lingkungan dengan tanah jenuh atau genangan dan vegetasi yang beragam. Sebagian rawa memiliki vegetasi berkayu, tetapi ciri itu tidak mewakili semua rawa di Indonesia.',
    examine: 'Cari hubungan air dan vegetasi, posisi rendah, serta perubahan antartanggal. Foto ini memperlihatkan air di sela tumbuhan.',
    limit: 'Foto lahan tergenang ini tidak menetapkan subtipe rawa, jenis tanah, atau durasi genangan. Area gelap pada citra saja tidak membuktikan rawa.',
    sourceIds: ['epa-wetlands', 'epa-types'],
  },
  mangrove: {
    description: 'Mangrove adalah kelompok pohon dan semak di zona pesisir pasang surut. Identitas contoh Sundarbans berasal dari keterangan sumber foto.',
    examine: 'Periksa posisi pesisir, kaitan dengan alur pasang surut, dan informasi vegetasi.',
    limit: 'Tutupan hijau juga dijumpai pada vegetasi lain; warna saja tidak menentukan mangrove atau jenis pohonnya.',
    sourceIds: ['noaa-mangrove'],
  },
  rice: {
    description: 'Sawah merupakan lahan budidaya padi. Ramsar memasukkan sawah beririgasi sebagai contoh lahan basah buatan, bukan seluruh pertanian.',
    examine: 'Bandingkan susunan petak, saluran, serta perubahan air dan tanaman antartanggal dengan informasi penggunaan lahan.',
    limit: 'Petak tidak membuktikan tanaman padi, genangan sepanjang tahun, atau bahwa semua lahan pertanian adalah lahan basah.',
    sourceIds: ['ramsar-types', 'epa-wetlands'],
  },
  ponds: {
    description: 'Kolam budidaya merupakan perairan yang dikelola untuk akuakultur. Pembatas petaknya sering membentuk pola tertutup dan berulang.',
    examine: 'Cari pembatas tertutup, pengulangan petak, serta hubungannya dengan jaringan air. Bandingkan dengan alur menerus.',
    limit: 'Pola petak saja tidak memastikan komoditas, salinitas, atau status operasional. Foto ini bukan lokasi target Mahakam.',
    sourceIds: ['mahakam', 'ramsar-types'],
  },
}
