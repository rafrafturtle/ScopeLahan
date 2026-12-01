import type { PracticeCase } from './case'
import { contextCases } from './gameCases'

// Options are versioned separately so saved answers retain their original choices.
export const clearCases: PracticeCase[] = contextCases.map(exercise => ({
  ...exercise, revision: '2026-11-24.1',
  ...(exercise.correctOptionId === 'pond' ? {
    image: { ...exercise.image, path: '/images/cases/mahakam-ponds-wide.png', width: 900, height: 630, crop: { x: 490, y: 220, width: 900, height: 630 } },
    target: { x: 240/900, y: 165/630, width: 205/900, height: 180/630 },
    instructions: 'Bingkai kelompok petak pada semenanjung di tengah gambar, tepat di atas pita cokelat yang melintang. Mulai dari petak memanjang terang di atas kelompok hingga petak gelap pada tepian bawah. Batas kanannya jalur lurus menuju titik terang di tepi air. Jangan sertakan air luas di kanan atau petak di seberang pita bawah.',
  } : {}),
  options: exercise.correctOptionId === 'pond'
    ? [{ id: 'pond', label: 'Tambak budidaya' }, { id: 'forest', label: 'Hutan' }, { id: 'settlement', label: 'Permukiman' }]
    : [{ id: 'forest', label: 'Hutan' }, { id: exercise.correctOptionId, label: 'Sungai' }, { id: 'settlement', label: 'Permukiman' }],
  annotation: { ...exercise.annotation, verifiedOn: '2026-11-24', rationale: `${exercise.correctOptionId === 'pond' ? 'Target sumber tetap (730,385,205,180), pada crop (490,220,900,630), sehingga kotak baru (240,165,205,180).' : exercise.annotation.rationale} Pilihan kini membandingkan bentuk yang jauh berbeda; unit target dan klasifikasi acuan tetap.` },
}))
