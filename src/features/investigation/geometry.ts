export interface Rectangle { x: number; y: number; width: number; height: number }
export interface Point { x: number; y: number }
export const LOCATION_THRESHOLD = 0.50
export const MIN_SELECTION_EDGE = 0.02

export function isRectangle(value: unknown): value is Rectangle {
  if (!value || typeof value !== 'object') return false
  const r = value as Rectangle
  return [r.x, r.y, r.width, r.height].every(Number.isFinite)
    && r.x >= 0 && r.y >= 0 && r.width > 0 && r.height > 0
    && r.x + r.width <= 1 + 1e-10 && r.y + r.height <= 1 + 1e-10
}

export function intersectionOverUnion(a: unknown, b: unknown): number {
  if (!isRectangle(a) || !isRectangle(b)) return 0
  const intersection = Math.max(0, Math.min(a.x + a.width, b.x + b.width) - Math.max(a.x, b.x))
    * Math.max(0, Math.min(a.y + a.height, b.y + b.height) - Math.max(a.y, b.y))
  const union = a.width * a.height + b.width * b.height - intersection
  return union > 0 ? Math.min(1, intersection / union) : 0
}

export function pointFromClient(x: number, y: number, bounds: { left: number; top: number; width: number; height: number }): Point | null {
  if (![x, y, bounds.left, bounds.top, bounds.width, bounds.height].every(Number.isFinite)
    || bounds.width <= 0 || bounds.height <= 0) return null
  return {
    x: Math.max(0, Math.min(1, (x - bounds.left) / bounds.width)),
    y: Math.max(0, Math.min(1, (y - bounds.top) / bounds.height)),
  }
}

export function rectangleFromPoints(a: Point, b: Point): Rectangle {
  return { x: Math.min(a.x, b.x), y: Math.min(a.y, b.y), width: Math.abs(b.x - a.x), height: Math.abs(b.y - a.y) }
}

export function isIntentionalSelection(rect: Rectangle, display: { width: number; height: number }): boolean {
  return isRectangle(rect) && rect.width >= MIN_SELECTION_EDGE && rect.height >= MIN_SELECTION_EDGE
    && rect.width * display.width >= 6 && rect.height * display.height >= 6
}

export function adjustRectangle(rect: Rectangle, field: keyof Rectangle, value: number): Rectangle {
  if (!isRectangle(rect) || !Number.isFinite(value)) return rect
  const limits = {
    x: [0, 1 - rect.width], y: [0, 1 - rect.height],
    width: [MIN_SELECTION_EDGE, 1 - rect.x], height: [MIN_SELECTION_EDGE, 1 - rect.y],
  }
  const [min, max] = limits[field]
  return { ...rect, [field]: Math.max(min, Math.min(max, value)) }
}

export interface Evaluation {
  valid: boolean
  iou: number
  locationCorrect: boolean
  classificationCorrect: boolean
  fullyCorrect: boolean
}

export function evaluateAnswer(selection: unknown, target: unknown, choice: unknown, correctChoice: unknown, threshold = LOCATION_THRESHOLD): Evaluation {
  const valid = isRectangle(selection) && isRectangle(target)
    && Number.isFinite(threshold) && threshold > 0 && threshold <= 1
    && typeof choice === 'string' && choice.length > 0
    && typeof correctChoice === 'string' && correctChoice.length > 0
  const iou = valid ? intersectionOverUnion(selection, target) : 0
  const locationCorrect = valid && iou >= threshold
  const classificationCorrect = valid && choice === correctChoice
  return { valid, iou, locationCorrect, classificationCorrect, fullyCorrect: locationCorrect && classificationCorrect }
}
