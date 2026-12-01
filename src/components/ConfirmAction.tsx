import { useId, useRef } from 'react'

export function ConfirmAction({ label, description, confirmLabel, onConfirm, disabled = false }: {
  label: string; description: string; confirmLabel: string; onConfirm: () => void; disabled?: boolean
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const id = useId()
  return <><button ref={trigger} type="button" className="button secondary" disabled={disabled} onClick={() => dialog.current?.showModal()}>{label}</button>
    <dialog ref={dialog} className="confirmation" aria-labelledby={`${id}-title`} aria-describedby={`${id}-description`}>
      <h2 id={`${id}-title`}>{label}?</h2><p id={`${id}-description`}>{description}</p>
      <div className="actions"><button type="button" className="button secondary" autoFocus onClick={() => { dialog.current?.close(); trigger.current?.focus() }}>Batal</button>
        <button type="button" className="button primary" onClick={() => { dialog.current?.close(); onConfirm() }}>{confirmLabel}</button></div>
    </dialog></>
}
