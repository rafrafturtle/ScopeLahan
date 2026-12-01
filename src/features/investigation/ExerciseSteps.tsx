import type { ExerciseState } from './state'

export function ExerciseSteps({ phase }: { phase: ExerciseState['phase'] }) {
  const current = phase === 'submitted' ? 3 : phase === 'selected' ? 2 : phase === 'ready' ? 1 : 0
  return <ol className="exercise-steps" aria-label="Langkah penyelidikan">{['Amati', 'Tandai', 'Identifikasi', 'Tinjau'].map((label, index) => <li key={label} aria-current={index === current ? 'step' : undefined} data-past={index < current}><span aria-hidden="true">0{index + 1}</span>{label}</li>)}</ol>
}
