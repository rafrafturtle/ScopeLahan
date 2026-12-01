import type { PracticeCase } from './case'
import { intersectionOverUnion, isRectangle, LOCATION_THRESHOLD } from './geometry'

export const CASE_EVALUATION_VERSION = 'rectangle-iou-per-case-v2'
export const caseThreshold = (exercise: PracticeCase) => exercise.locationAssessment?.threshold ?? LOCATION_THRESHOLD

export function referenceAssessment(exercise: PracticeCase): NonNullable<PracticeCase['locationAssessment']> {
  // Preserve this v1 policy for saved revisions; it is instructional, not empirically validated.
  const referenceImageWidth = 340, displacementPx = 12
  const dx = displacementPx / referenceImageWidth
  const dy = dx * exercise.image.width / exercise.image.height
  const { width, height } = exercise.target
  if (!isRectangle(exercise.target) || ![exercise.image.width, exercise.image.height].every(Number.isFinite)
    || exercise.image.width <= 0 || exercise.image.height <= 0 || dx >= width || dy >= height) throw new RangeError('Target too small for the reference marking tolerance')
  const intersection = (width - dx) * (height - dy)
  return { threshold: intersection / (2 * width * height - intersection), referenceImageWidth, displacementPx, policy: 'reference-displacement-v1' }
}

export function boxAssessment(exercise: PracticeCase): NonNullable<PracticeCase['locationAssessment']> {
  const reference = referenceAssessment(exercise), scaleTolerance = .20
  const target = exercise.target
  const centered = (scale: number) => {
    const width = Math.min(1, target.width * scale), height = Math.min(1, target.height * scale)
    return { x: Math.max(0, Math.min(1 - width, target.x + (target.width - width) / 2)),
      y: Math.max(0, Math.min(1 - height, target.y + (target.height - height) / 2)), width, height }
  }
  // Separate probes: size tolerance does not promise simultaneous size and position errors will pass.
  const dx = reference.displacementPx / reference.referenceImageWidth
  const dy = dx * exercise.image.width / exercise.image.height
  const shifted = [-1, 1].flatMap(sx => [-1, 1].map(sy => ({ ...target,
    x: Math.max(0, Math.min(1 - target.width, target.x + sx * dx)),
    y: Math.max(0, Math.min(1 - target.height, target.y + sy * dy)),
  })))
  const probes = [centered(1 - scaleTolerance), centered(1 + scaleTolerance), ...shifted]
  const threshold = Math.min(reference.threshold, ...probes.map(rect => intersectionOverUnion(rect, target)))
  return { ...reference, policy: 'reference-box-variants-v2', scaleTolerance, threshold }
}
