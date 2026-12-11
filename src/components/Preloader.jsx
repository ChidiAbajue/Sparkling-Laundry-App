import { useEffect, useState } from 'react'

export default function Preloader({ onDone }) {
  const [leaving, setLeaving] = useState(false)
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) { onDone(); return }
    const fade = setTimeout(() => setLeaving(true), 1120)
    const done = setTimeout(onDone, 1400)
    return () => { clearTimeout(fade); clearTimeout(done) }
  }, [onDone])
  return <div className={`preloader ${leaving ? 'preloader--leaving' : ''}`} role="status" aria-label="Loading Sparkling Laundry">
    <div className="preloader-orb" />
    <svg className="washer" viewBox="0 0 240 270" aria-hidden="true">
      <rect x="25" y="8" width="190" height="240" rx="30" fill="#fff"/>
      <rect x="25" y="8" width="190" height="58" rx="30" fill="#155EEF"/>
      <rect x="25" y="38" width="190" height="28" fill="#155EEF"/>
      <circle cx="178" cy="36" r="11" fill="#fff" opacity=".95"/><circle cx="178" cy="36" r="5" fill="#67E8F9"/>
      <rect x="44" y="26" width="70" height="18" rx="9" fill="#0B3B9E"/><rect x="53" y="32" width="39" height="5" rx="2.5" fill="#93C5FD"/>
      <circle cx="120" cy="151" r="69" fill="#0B192C"/><circle cx="120" cy="151" r="57" fill="#DCEEFF" stroke="#155EEF" strokeWidth="6"/>
      <g className="washer-drum"><path d="M79 150c17-24 34-18 45-3s26 17 42-4c3 35-15 58-46 58-29 0-45-20-41-51Z" fill="#155EEF" opacity=".85"/><path d="m89 121 26-12 18 17-23 14Z" fill="#fff"/><path d="m127 164 25-11 14 20-27 13Z" fill="#67E8F9"/></g>
      <circle className="bubble b1" cx="60" cy="196" r="8" fill="#93C5FD" opacity=".6"/><circle className="bubble b2" cx="188" cy="180" r="6" fill="#67E8F9" opacity=".7"/><circle className="bubble b3" cx="71" cy="126" r="5" fill="#fff" opacity=".8"/>
      <rect x="75" y="232" width="90" height="5" rx="2.5" fill="#E2E8F0"/>
    </svg>
    <div className="preloader-brand">SPARKLING</div><p>Stay clean, stay sparkling.</p><div className="preloader-progress"><span /></div>
  </div>
}
