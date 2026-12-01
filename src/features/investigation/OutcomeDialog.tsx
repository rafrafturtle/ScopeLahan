import { useEffect, useId, useRef } from 'react'
import { CircleCheck, CircleX } from 'lucide-react'
import type { Evaluation } from './geometry'

export function OutcomeDialog({ open, result, streak, onDismiss, onAdvance, onRestart }: {
  open: boolean; result: Evaluation | null; streak: number; onDismiss: () => void; onAdvance: () => void; onRestart: () => void
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const id = useId()
  const correct = result?.fullyCorrect === true
  const hasResult = result !== null
  useEffect(() => {
    const node = dialog.current
    if (open && hasResult && node && !node.open) node.showModal()
    return () => { if (node?.open) node.close() }
  }, [open, hasResult])
  function explain() {
    dialog.current?.close()
    onDismiss()
    const heading = document.getElementById('feedback-heading')
    heading?.focus({ preventScroll: true })
    heading?.scrollIntoView({ block: 'start', behavior: 'instant' })
  }
  function act(action: () => void) { dialog.current?.close(); onDismiss(); action() }
  const reason = result?.locationCorrect ? 'Lokasimu tepat. Jenis objeknya belum sesuai.' : result?.classificationCorrect ? 'Jenis objekmu tepat. Batas lokasinya belum sesuai.' : 'Lokasi dan jenis objeknya belum sesuai.'
  return <dialog ref={dialog} className={`outcome-dialog ${correct ? 'is-correct' : 'is-incorrect'}`} aria-labelledby={`${id}-title`} aria-describedby={`${id}-description`}
    onCancel={event => { event.preventDefault(); explain() }} onClose={onDismiss}
    onKeyDown={event => {
      if (event.key !== 'Tab') return
      const buttons = event.currentTarget.querySelectorAll<HTMLButtonElement>('button')
      const first = buttons[0], last = buttons[buttons.length - 1]
      if (event.shiftKey && event.target === first) { event.preventDefault(); last?.focus() }
      else if (!event.shiftKey && event.target === last) { event.preventDefault(); first?.focus() }
    }}>
    {result && <><div className="outcome-icon" aria-hidden="true">{correct ? <CircleCheck size={42} /> : <CircleX size={42} />}</div>
      <h2 id={`${id}-title`}>{correct ? 'Tepat! Jejakmu berlanjut.' : 'Penyelidikan berakhir.'}</h2>
      <p id={`${id}-description`}>{correct ? 'Lokasi dan jenis objekmu tepat. Siap mengamati tantangan berikutnya?' : `${reason} Permainan ini sudah selesai.`}</p>
      <p className="outcome-streak">Jawaban benar beruntun <strong>{streak}</strong></p>
      <div className="outcome-actions">{correct ? <><button autoFocus type="button" className="button primary" onClick={() => act(onAdvance)}>Lanjutkan</button><button type="button" className="button secondary" onClick={explain}>Lihat pembahasan</button></>
        : <><button autoFocus type="button" className="button primary" onClick={explain}>Lihat pembahasan</button><button type="button" className="button secondary" onClick={() => act(onRestart)}>Main lagi</button></>}</div>
    </>}
  </dialog>
}
