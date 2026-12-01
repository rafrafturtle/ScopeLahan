import { useId, useState } from 'react'
import { photos, satelliteVisual } from '../features/materials/visuals'
import type { VisualAsset } from '../features/materials/visuals'
import type { PracticeCase } from '../features/investigation/case'
import { landscapeNotes } from '../features/materials/landscapes'

export function VisualFigure({ asset, caption, eager = false }: { asset: VisualAsset; caption?: string; eager?: boolean }) {
  return <figure className={`visual-figure ${asset.kind === 'Citra satelit' ? 'satellite-figure' : ''}`}>
    <img src={asset.src} srcSet={asset.smallSrc ? `${asset.smallSrc} 480w, ${asset.src} ${asset.width}w` : undefined} sizes="(max-width: 760px) 90vw, 650px" width={asset.width} height={asset.height} alt={asset.alt} loading={eager ? 'eager' : 'lazy'} />
    {caption && <figcaption><span className="visual-caption">{caption}</span></figcaption>}
  </figure>
}
export function CaseThumbnail({ exercise }: { exercise: PracticeCase }) {
  return <figure className="case-thumbnail"><img src={exercise.image.path} width={exercise.image.width} height={exercise.image.height} alt="" loading="lazy" /></figure>
}
export function LandscapeExplorer({ lesson = false }: { lesson?: boolean }) {
  const [selected, setSelected] = useState<keyof typeof photos>('river')
  const imageId = useId()
  const photo = photos[selected]
  const note = landscapeNotes[selected]
  return <div className="landscape-explorer">
    <div className="example-switcher" role="group" aria-label="Pilih contoh bentang">{Object.entries(photos).map(([id, item]) => <button key={id} className="button secondary" type="button" aria-pressed={id === selected} aria-controls={imageId} onClick={() => setSelected(id as keyof typeof photos)}>{item.title}</button>)}</div>
    <div className="landscape-example" id={imageId}><VisualFigure asset={photo} caption={photo.location} /><div className="observation-prompt"><span className="eyebrow">Coba amati</span><h3>{photo.title}</h3><p>{lesson ? note.description : photo.prompt}</p>{lesson && <><p><strong>Pada citra:</strong> {note.examine}</p><p><strong>Batas kesimpulan:</strong> {note.limit}</p></>}<p className="small-print">Foto dan tantangan citra berasal dari lokasi terpisah. Tidak semua lahan pertanian atau perkebunan merupakan lahan basah.</p></div></div>
  </div>
}
export function PerspectiveExample() {
  return <div className="perspective-example"><VisualFigure asset={photos.river} caption="Dari permukaan: tepian sungai dan kota." /><VisualFigure asset={satelliteVisual} caption="Dari orbit: susunan alur dan petak pada delta. Lokasi dan tanggal berbeda dari foto di sebelah; bukan pasangan foto–citra yang berkoordinat." /></div>
}
