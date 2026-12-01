import { mahakamCase, mamoreCase } from '../investigation/case'
import { expandedCases } from '../investigation/expandedCases'
import { candidateCases } from '../investigation/candidateCases'
import { coastalContextCase } from '../investigation/reviewedCases'

export const satelliteCredits = [
  { id: 'citra-mahakam', exercise: mahakamCase },
  { id: 'citra-mamore', exercise: mamoreCase },
  { id: 'citra-pesisir', exercise: coastalContextCase },
  ...[...candidateCases, ...expandedCases].filter(exercise => exercise.sourceArticle !== coastalContextCase.sourceArticle).map(exercise => ({ id: `citra-${exercise.id}`, exercise })),
]
