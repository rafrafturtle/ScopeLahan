import { useState } from 'react'
import { ImageSelection } from './ImageSelection'
import type { PracticeCase } from './case'
import type { Rectangle } from './geometry'

interface Props {
  exercise: PracticeCase
  selection: Rectangle | null
  submitted: boolean
  attempt: number
  onChange: (value: Rectangle | null) => void
  onImageStatus: (status: 'ready' | 'error') => void
  onReload: () => void
}

export function CaseImage({ exercise, selection, submitted, attempt, onChange, onImageStatus, onReload }: Props) {
  const [failed, setFailed] = useState(false)
  return <section className="exercise-image" aria-labelledby="image-heading">
    <h2 id="image-heading">{submitted ? 'Bandingkan kedua kotak' : 'Amati dan tandai'}</h2>
    <ImageSelection key={`${exercise.id}-${attempt}`} src={exercise.image.path} width={exercise.image.width} height={exercise.image.height}
      alt={exercise.image.alt} value={selection} reference={submitted ? exercise.target : undefined} disabled={submitted}
      onChange={onChange} onImageStatus={status => { setFailed(status === 'error'); onImageStatus(status) }} />
    {failed && <button type="button" className="button secondary" onClick={() => { setFailed(false); onReload() }}>Muat ulang citra</button>}
  </section>
}
