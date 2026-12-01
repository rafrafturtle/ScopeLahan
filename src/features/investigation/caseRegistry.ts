import { practiceCases } from './case'
import type { PracticeCase } from './case'
import { coastalContextCase, coastalVegetationCase } from './reviewedCases'
import { contextCases } from './gameCases'
import { clearCases } from './clearCases'
import { assessedCases } from './assessedCases'
import { candidateCases } from './candidateCases'
import { tunedCases } from './tunedCases'

export interface CaseRef { id: string; revision: string }
export const caseRegistry: { exercise: PracticeCase; eligible: boolean; recoverable?: boolean; reason: string }[] = [
  ...practiceCases.map(exercise => ({ exercise, eligible: false, recoverable: true, reason: 'Frame lama dipertahankan untuk pemulihan dan tinjauan exact-revision; tidak diganti dengan frame baru.' })),
  ...contextCases.map(exercise => ({ exercise, eligible: false, recoverable: true, reason: 'Frame dan pilihan lama tetap untuk pemulihan run serta tinjauan; permainan baru memakai kasus dengan objek dan pilihan lebih berbeda.' })),
  ...clearCases.map(exercise => ({ exercise, eligible: false, recoverable: true, reason: 'Revisi dengan ambang global 0,50 tetap untuk rekaman lama.' })),
  ...assessedCases.map(exercise => ({ exercise, eligible: false, recoverable: true, reason: exercise.id === 'mahakam-junction-segment-01' ? 'Satu citra sumber dengan tambak Mahakam; dipertahankan untuk materi dan pemulihan, tidak dianggap foto berbeda pada pool baru.' : 'Ambang per kasus mengikuti toleransi penandaan referensi. Kebijakan instruksional awal, belum tervalidasi ahli atau uji pengguna.' })),
  ...candidateCases.map(exercise => ({ exercise, eligible: false, recoverable: true, reason: 'Target baru ditinjau secara instruksional, citra sumber berbeda, dengan ambang per kasus; belum ditinjau ahli.' })),
  ...tunedCases.map(exercise => ({ exercise, eligible: true, reason: 'Revisi toleransi ukuran dan pergeseran kotak, tanpa mengganti frame atau interpretasi; belum dikalibrasi dengan pengguna.' })),
  { exercise: coastalVegetationCase, eligible: false, reason: 'Frame crop lama disimpan sebagai arsip; tidak digunakan untuk jawaban baru.' },
  { exercise: coastalContextCase, eligible: false, reason: 'Target tetap 46 × 40 piksel sumber, sekitar 28 × 24 piksel pada mobile. Belum cukup jelas untuk permainan yang berakhir pada kesalahan pertama.' },
]
export const playableCases = caseRegistry.filter(item => item.eligible).map(item => item.exercise)
export const caseRef = (exercise: PracticeCase): CaseRef => ({ id: exercise.id, revision: exercise.revision })
export const resolveCase = (ref: CaseRef) => caseRegistry.find(item => item.exercise.id === ref.id && item.exercise.revision === ref.revision)?.exercise
