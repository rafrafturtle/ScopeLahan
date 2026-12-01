import { assessedCases } from './assessedCases'
import { expandedCases } from './expandedCases'
import { candidateCases } from './candidateCases'
import { boxAssessment } from './scoring'

// Old revisions keep their exact frame, options and evaluator context for saved answers.
export const tunedCases = [...assessedCases.filter(exercise => exercise.id !== 'mahakam-junction-segment-01'), ...candidateCases, ...expandedCases]
  .map(exercise => ({ ...exercise, revision: '2026-11-28.1', locationAssessment: boxAssessment(exercise) }))
