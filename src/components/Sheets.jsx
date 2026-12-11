import { useState } from 'react'
import { MapPin, Save, Star, X } from 'lucide-react'

export function FeedbackSheet({ onClose, onSave }) {
  const [stars, setStars] = useState(5)
  const [review, setReview] = useState('')
  return <div className="sheet-backdrop" onMouseDown={onClose}><section role="dialog" aria-modal="true" aria-labelledby="feedback-title" onMouseDown={e=>e.stopPropagation()} className="app-sheet">
    <div className="sheet-grabber"/><div className="flex items-start justify-between"><div><p className="text-xs font-extrabold uppercase tracking-widest text-[#155EEF]">Verified order feedback</p><h2 id="feedback-title" className="mt-2 text-2xl font-extrabold">How did your laundry feel?</h2></div><button onClick={onClose} aria-label="Close feedback" className="grid h-11 w-11 place-items-center rounded-full bg-slate-100"><X size={19}/></button></div>
    <div className="mt-6 flex gap-2" role="radiogroup" aria-label="Rating">{[1,2,3,4,5].map(n=><button key={n} onClick={()=>setStars(n)} aria-label={`${n} stars`} aria-checked={stars===n} role="radio" className="grid h-11 w-11 place-items-center rounded-xl bg-amber-50"><Star size={23} className={n<=stars?'text-amber-400':'text-slate-300'} fill={n<=stars?'currentColor':'none'}/></button>)}</div>
    <label className="mt-6 block text-sm font-bold">Your review<textarea autoFocus value={review} onChange={e=>setReview(e.target.value)} rows="4" className="mt-2 w-full rounded-2xl border border-slate-200 bg-[#F7FAFF] p-4 font-normal outline-none focus:border-[#155EEF]" placeholder="What stood out about your care and delivery?"/></label>
    <button disabled={!review.trim()} onClick={()=>onSave({stars,review})} className="mt-5 flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl bg-[#155EEF] font-bold text-white disabled:opacity-40"><Save size={17}/>Publish verified review</button>
  </section></div>
}

export function ProfileEditSheet({ type, initialValue = '', onClose, onSave }) {
  const [value,setValue]=useState(initialValue)
  const address=type==='address'
  return <div className="sheet-backdrop" onMouseDown={onClose}><section role="dialog" aria-modal="true" aria-labelledby="edit-title" onMouseDown={e=>e.stopPropagation()} className="app-sheet"><div className="sheet-grabber"/><div className="flex items-start justify-between"><div><p className="text-xs font-extrabold uppercase tracking-widest text-[#155EEF]">Account details</p><h2 id="edit-title" className="mt-2 text-2xl font-extrabold">{address?'Add pickup address':'Laundry preferences'}</h2></div><button onClick={onClose} aria-label="Close editor" className="grid h-11 w-11 place-items-center rounded-full bg-slate-100"><X size={19}/></button></div><label className="mt-6 block text-sm font-bold">{address?'Hostel, lodge or home':'Care instructions'}{address?<input autoFocus value={value} onChange={e=>setValue(e.target.value)} className="mt-2 w-full rounded-2xl border border-slate-200 bg-[#F7FAFF] p-4 font-normal outline-none focus:border-[#155EEF]" placeholder="Enter a complete pickup address"/>:<textarea autoFocus value={value} onChange={e=>setValue(e.target.value)} rows="4" className="mt-2 w-full rounded-2xl border border-slate-200 bg-[#F7FAFF] p-4 font-normal outline-none focus:border-[#155EEF]" placeholder="Detergent, fragrance, folding or fabric notes"/>}</label><button disabled={!value.trim()} onClick={()=>onSave(value.trim())} className="mt-5 flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl bg-[#155EEF] font-bold text-white disabled:opacity-40"><Save size={17}/>Save {address?'address':'preferences'}</button></section></div>
}
