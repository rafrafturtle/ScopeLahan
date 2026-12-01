import { useId, useRef, useState } from 'react'
import type { CSSProperties, PointerEvent } from 'react'
import { adjustRectangle, isIntentionalSelection, MIN_SELECTION_EDGE, pointFromClient, rectangleFromPoints } from './geometry'
import type { Point, Rectangle } from './geometry'

interface Props {
  src: string; width: number; height: number; alt: string
  value: Rectangle | null
  reference?: Rectangle
  disabled: boolean
  onChange: (value: Rectangle | null) => void
  onImageStatus: (status: 'ready' | 'error') => void
}

function boxStyle(rect: Rectangle): CSSProperties {
  return { left: `${rect.x * 100}%`, top: `${rect.y * 100}%`, width: `${rect.width * 100}%`, height: `${rect.height * 100}%` }
}

export function ImageSelection({ src, width, height, alt, value, reference, disabled, onChange, onImageStatus }: Props) {
  const image = useRef<HTMLImageElement>(null)
  const drag = useRef<{ id: number; start: Point; previous: Rectangle | null } | null>(null)
  const [draft, setDraft] = useState<Rectangle | null>(null)
  const [loaded, setLoaded] = useState(false)
  const [failed, setFailed] = useState(false)
  const [message, setMessage] = useState('')
  const [showUser, setShowUser] = useState(true)
  const [showReference, setShowReference] = useState(true)
  const controlsId = useId()
  const active = loaded && !failed && !disabled

  function point(event: PointerEvent<HTMLDivElement>) {
    const bounds = image.current?.getBoundingClientRect()
    return bounds ? pointFromClient(event.clientX, event.clientY, bounds) : null
  }

  function cancel(event: PointerEvent<HTMLDivElement>) {
    if (drag.current?.id !== event.pointerId) return
    const previous = drag.current.previous
    drag.current = null
    setDraft(null)
    onChange(previous)
    setMessage('Gerakan dibatalkan. Buat ulang seleksi atau gunakan kontrol keyboard.')
  }

  function start(event: PointerEvent<HTMLDivElement>) {
    if (!active || event.button !== 0 || !event.isPrimary || drag.current) return
    const startPoint = point(event)
    if (!startPoint) return
    event.preventDefault()
    event.currentTarget.setPointerCapture(event.pointerId)
    drag.current = { id: event.pointerId, start: startPoint, previous: value }
    setDraft(rectangleFromPoints(startPoint, startPoint))
    onChange(null)
    setMessage('')
  }

  function move(event: PointerEvent<HTMLDivElement>) {
    if (drag.current?.id !== event.pointerId) return
    const end = point(event)
    if (end) setDraft(rectangleFromPoints(drag.current.start, end))
  }

  function finish(event: PointerEvent<HTMLDivElement>) {
    if (drag.current?.id !== event.pointerId) return
    const end = point(event)
    const startPoint = drag.current.start
    drag.current = null
    setDraft(null)
    if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId)
    const rect = end ? rectangleFromPoints(startPoint, end) : null
    const bounds = image.current?.getBoundingClientRect()
    if (!rect || !bounds || !isIntentionalSelection(rect, bounds)) {
      onChange(null)
      setMessage('Kotak terlalu kecil. Seret lebih jauh atau gunakan seleksi tanpa menyeret.')
      return
    }
    onChange(rect)
    setMessage('Seleksi tersedia. Pilih klasifikasi atau sesuaikan kotaknya.')
  }

  const displayed = draft ?? value
  const fields: { field: keyof Rectangle; label: string }[] = [
    { field: 'x', label: 'Kiri (%)' }, { field: 'y', label: 'Atas (%)' },
    { field: 'width', label: 'Lebar (%)' }, { field: 'height', label: 'Tinggi (%)' },
  ]

  return (
    <div className="image-selection" style={{ maxWidth: width }}>
      <div className="image-frame">
        <div className="selection-surface" data-active={active} style={{ aspectRatio: `${width} / ${height}` }}
          role="group" aria-label="Area citra untuk seleksi" aria-describedby={`${controlsId}-help`}
          onPointerDown={start} onPointerMove={move} onPointerUp={finish}
          onPointerCancel={cancel} onLostPointerCapture={cancel}>
          <img ref={image} src={src} width={width} height={height} alt={alt} draggable={false}
            onDragStart={event => event.preventDefault()}
            onLoad={event => {
              const valid = event.currentTarget.naturalWidth === width && event.currentTarget.naturalHeight === height
              setLoaded(valid)
              setFailed(!valid)
              onImageStatus(valid ? 'ready' : 'error')
            }}
            onError={() => { setFailed(true); setLoaded(false); onImageStatus('error') }} />
          {!loaded && <div className="image-placeholder" role="status">{failed ? 'Citra gagal dimuat.' : 'Memuat citra satelit…'}</div>}
          {loaded && displayed && (!reference || showUser) && <div className="selection-box user-selection" style={boxStyle(displayed)} aria-hidden="true">{disabled && <span>Pilihanmu</span>}</div>}
          {loaded && reference && showReference && <div className="selection-box reference-selection" style={boxStyle(reference)} aria-hidden="true"><span>Area acuan</span></div>}
        </div>
      </div>
      <p id={`${controlsId}-help`} className="selection-help">{disabled ? 'Jawaban dikunci. Bandingkan pilihanmu dengan area acuan.' : 'Seret pada citra untuk membuat kotak. Kamu dapat menggambar ulang sebelum mengirim jawaban.'}</p>
      {reference && <div className="selection-legend"><span><i className="user-swatch" />Pilihanmu (garis putus-putus)</span><span><i className="reference-swatch" />Area acuan (garis utuh)</span></div>}
      {reference && <fieldset className="overlay-controls"><legend>Tampilan kotak</legend><label><input type="checkbox" checked={showUser} onChange={event => setShowUser(event.target.checked)} />Tampilkan Pilihanmu</label><label><input type="checkbox" checked={showReference} onChange={event => setShowReference(event.target.checked)} />Tampilkan Area acuan</label></fieldset>}
      <p className="selection-message" role="status">{disabled ? '' : message}</p>
      {!disabled && <>
        <button type="button" className="button secondary" disabled={!active || (!value && !draft)} onClick={() => { onChange(null); setMessage('Seleksi dihapus. Buat kotak baru.'); setDraft(null) }}>Ulangi seleksi</button>
        <section className="keyboard-selection" aria-labelledby={`${controlsId}-keyboard-heading`}><h3 id={`${controlsId}-keyboard-heading`}>Seleksi tanpa menyeret (keyboard / tombol)</h3>
          <p>Buat kotak awal, lalu tekan Tab untuk berpindah kolom. Ketik persentase atau gunakan tombol panah pada kolom angka. Kiri dan Atas memindahkan kotak; Lebar dan Tinggi mengubah ukurannya. Nilai dibatasi di dalam citra.</p>
          <button type="button" className="button secondary" disabled={!active} onClick={() => { onChange({ x: .25, y: .25, width: .3, height: .3 }); setMessage('Kotak awal dibuat. Atur posisi dan ukurannya pada empat kolom berikut.') }}>Buat kotak awal</button>
          {value && <fieldset className="coordinate-fields" disabled={!active}><legend>Posisi dan ukuran kotak</legend>
            {fields.map(({ field, label }) => <label key={field} htmlFor={`${controlsId}-${field}`}>{label}<input id={`${controlsId}-${field}`} type="number" step="0.01"
              min={field === 'width' || field === 'height' ? MIN_SELECTION_EDGE * 100 : 0}
              max={100 * (field === 'x' ? 1 - value.width : field === 'y' ? 1 - value.height : field === 'width' ? 1 - value.x : 1 - value.y)}
              value={Number((value[field] * 100).toFixed(2))}
              onChange={event => { if (event.target.value !== '') onChange(adjustRectangle(value, field, event.target.valueAsNumber / 100)) }} /></label>)}
          </fieldset>}
        </section>
      </>}
    </div>
  )
}
