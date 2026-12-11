import React from 'react'
import { ReceiptText, UserRound } from 'lucide-react'

/** Shared editorial eyebrow used across customer and operations screens. */
export function Eyebrow({ children, inverse = false }) {
  return <p className={`text-[11px] font-extrabold uppercase tracking-[.2em] ${inverse ? 'text-cyan-200' : 'text-[#155EEF]'}`}>{children}</p>
}

/** Consistent interactive toggle with a visible state annotation. */
export function StateToggle({ checked, onChange, label }) {
  return <div className="flex items-center gap-3">
    <span className={`rounded-full px-2.5 py-1 text-[10px] font-extrabold tracking-wide ${checked ? 'bg-blue-100 text-[#155EEF]' : 'bg-slate-100 text-slate-500'}`}>{checked ? 'ON' : 'OFF'}</span>
    <button aria-label={`${checked ? 'Turn off' : 'Turn on'} ${label}`} role="switch" aria-checked={checked} onClick={() => onChange(!checked)} className={`relative h-8 w-14 rounded-full transition focus-visible:outline focus-visible:outline-3 focus-visible:outline-cyan-300 ${checked ? 'bg-[#155EEF]' : 'bg-slate-300'}`}>
      <span className={`absolute top-1 h-6 w-6 rounded-full bg-white shadow-md transition ${checked ? 'left-7' : 'left-1'}`} />
    </button>
  </div>
}

/** Persistent pitch control for demonstrating both sides of the order handshake. */
export function DemoModeSwitcher({ page, setPage }) {
  const admin = page === 'admin'
  return <div className="fixed bottom-4 right-4 z-40 flex max-w-[calc(100vw-2rem)] items-center rounded-full border border-white/70 bg-[#0B192C]/95 p-1.5 text-[11px] font-bold text-white shadow-[0_16px_50px_rgba(11,25,44,.35)] backdrop-blur-xl sm:bottom-5 sm:right-5 sm:text-xs">
    <button onClick={() => setPage('track')} className={`rounded-full px-2.5 py-2 transition active:scale-95 sm:px-4 sm:py-2.5 ${!admin ? 'bg-white text-[#0B192C]' : 'text-slate-300 hover:text-white'}`}><UserRound className="sm:mr-1 inline" size={14} /><span className="hidden sm:inline"> Customer View</span><span className="sm:hidden">Customer</span></button>
    <button onClick={() => setPage('admin')} className={`rounded-full px-2.5 py-2 transition active:scale-95 sm:px-4 sm:py-2.5 ${admin ? 'bg-[#155EEF] text-white' : 'text-slate-300 hover:text-white'}`}><ReceiptText className="sm:mr-1 inline" size={14} /><span className="hidden sm:inline"> Rider / Admin</span><span className="sm:hidden">Admin</span></button>
  </div>
}
