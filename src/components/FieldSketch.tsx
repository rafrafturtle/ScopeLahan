export function FieldSketch({ compact = false }: { compact?: boolean }) {
  return (
    <figure className={`field-sketch ${compact ? 'compact' : ''}`}>
      <div className="plate-header"><span>CATATAN PENGAMATAN</span><span>LEMBAR 01</span></div>
      <svg viewBox="0 0 520 370" role="img" aria-labelledby="sketch-title sketch-desc">
        <title id="sketch-title">Skema bentang dengan alur berkelok dan pola petak</title>
        <desc id="sketch-desc">Gambar konseptual untuk mengamati bentuk, pola, dan konteks. Tidak menggambarkan lokasi nyata.</desc>
        <defs>
          <pattern id="grid" width="26" height="26" patternUnits="userSpaceOnUse"><path d="M26 0H0V26" fill="none" stroke="currentColor" strokeOpacity=".09" strokeWidth="1" /></pattern>
          <pattern id="hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><path d="M0 0V7" stroke="currentColor" strokeOpacity=".16" strokeWidth="2" /></pattern>
        </defs>
        <rect width="520" height="370" fill="var(--sketch-paper)" />
        <rect width="520" height="370" fill="url(#grid)" />
        <g fill="none" stroke="var(--sketch-contour)" strokeWidth="1.2">
          <path d="M-20 60C65 0 172 18 204 98S139 219 188 284 323 346 314 395" />
          <path d="M-20 80C60 20 151 37 178 104S118 210 162 285 298 355 290 395" />
          <path d="M-20 103C50 48 131 53 151 109S93 206 139 289 271 359 263 395" />
          <path d="M-20 129C48 74 107 75 123 116S65 205 116 296 244 371 237 395" />
          <path d="M382-20C308 50 360 115 444 133S517 214 548 248" />
          <path d="M412-20C330 46 378 91 452 110S541 192 560 216" />
          <path d="M444-20C361 41 395 71 468 87S557 161 573 189" />
        </g>
        <g fill="var(--sketch-land)" stroke="var(--sketch-paper)" strokeWidth="5" transform="rotate(-14 370 246)">
          <rect x="293" y="197" width="62" height="53" /><rect x="355" y="197" width="75" height="53" /><rect x="430" y="197" width="60" height="53" />
          <rect x="293" y="250" width="62" height="62" /><rect x="355" y="250" width="75" height="62" /><rect x="430" y="250" width="60" height="62" />
          <rect x="293" y="197" width="197" height="115" fill="url(#hatch)" stroke="none" />
        </g>
        <path d="M244-25C179 28 295 75 261 117S174 141 185 183 303 213 271 259 192 308 231 395" fill="none" stroke="var(--sketch-bank)" strokeWidth="49" />
        <path d="M244-25C179 28 295 75 261 117S174 141 185 183 303 213 271 259 192 308 231 395" fill="none" stroke="var(--sketch-water)" strokeWidth="29" />
        <path d="M235-25C170 28 286 75 252 117S165 141 176 183 294 213 262 259 183 308 222 395" fill="none" stroke="var(--sketch-highlight)" strokeWidth="1.5" />
        <g fill="none" stroke="var(--sketch-ink)" strokeWidth="1.2">
          <circle cx="205" cy="174" r="6" /><path d="M199 174H90V148" /><circle cx="386" cy="259" r="6" /><path d="M392 259H462V335" />
          <path d="M18 43V18H43M477 18h25v25M18 327v25h25M477 352h25v-25" />
        </g>
        <g fill="var(--sketch-ink)" fontFamily="system-ui, sans-serif" fontSize="11" letterSpacing="1.5"><text x="65" y="138">BENTUK</text><text x="427" y="349">POLA</text></g>
        <g transform="translate(417 42)" fill="none" stroke="var(--sketch-ink)" strokeWidth="1.2"><circle r="22" /><path d="M0-16V16M-16 0H16M0-16l4 10-4-2-4 2Z" /></g>
      </svg>
      <figcaption><span className="sketch-dot" />Ilustrasi skematis, bukan citra satelit</figcaption>
    </figure>
  )
}
