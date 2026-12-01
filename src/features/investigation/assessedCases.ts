import { clearCases } from './clearCases'
import { referenceAssessment } from './scoring'

export const assessedCases = clearCases.map(exercise => ({
  ...exercise, revision: '2026-11-24.2', locationAssessment: referenceAssessment(exercise),
}))
