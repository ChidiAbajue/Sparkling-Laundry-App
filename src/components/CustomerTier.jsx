import { useEffect, useState } from 'react'
import { Sparkles, Star, Trophy, X } from 'lucide-react'

export const tierFor = (orders, items) => {
  if (orders >= 20 || items >= 200) return { name: 'Diamond Care', next: null, target: 200, color: 'from-cyan-500 to-blue-700' }
  if (orders >= 10 || items >= 100) return { name: 'Gold Care', next: 'Diamond Care', target: 200, color: 'from-amber-400 to-orange-600' }
  if (orders >= 5 || items >= 50) return { name: 'Silver Care', next: 'Gold Care', target: 100, color: 'from-slate-400 to-slate-700' }
  return { name: 'Fresh Starter', next: 'Silver Care', target: 50, color: 'from-blue-500 to-indigo-700' }
}

export default function CustomerTier({ orders, customerId = 'customer' }) {
  const completed = orders.filter(order => order.status === 'completed')
  const items = completed.reduce((sum, order) => sum + Number(order.qty || 0), 0)
  const tier = tierFor(completed.length, items)
  const progress = tier.next ? Math.min(100, Math.round(items / tier.target * 100)) : 100
  const [celebrate, setCelebrate] = useState(false)
  useEffect(() => {
    const key = `spk-tier-${customerId}`, previous = localStorage.getItem(key)
    if (previous && previous !== tier.name) { setCelebrate(true); document.documentElement.dataset.celebration = tier.name }
    localStorage.setItem(key, tier.name)
    if (!previous || previous === tier.name) return
    const timer = setTimeout(() => { setCelebrate(false); delete document.documentElement.dataset.celebration }, 6500)
    return () => { clearTimeout(timer); delete document.documentElement.dataset.celebration }
  }, [tier.name, customerId])
  return <>{celebrate&&<div className="fixed inset-0 z-[100] grid place-items-center bg-[#07111f]/70 p-5 backdrop-blur-md"><div className={`relative w-full max-w-md overflow-hidden rounded-[2rem] bg-gradient-to-br ${tier.color} p-8 text-center text-white shadow-2xl`}><button onClick={()=>setCelebrate(false)} className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-white/15" aria-label="Close tier celebration"><X size={18}/></button><Sparkles className="mx-auto" size={42}/><p className="mt-5 text-xs font-extrabold uppercase tracking-[.25em] text-white/75">New tier unlocked</p><h2 className="mt-3 text-4xl font-extrabold">{tier.name}</h2><p className="mt-3 leading-6 text-white/85">Thank you for trusting Sparkling with {items} clothes. Your Customer Hub has a limited celebration theme for this milestone.</p></div></div>}<section className={`tier-card relative overflow-hidden rounded-3xl bg-gradient-to-br ${tier.color} p-6 text-white shadow-soft`} data-tier={tier.name}>
    <Sparkles className="absolute -right-5 -top-5 h-28 w-28 text-white/10"/><div className="relative"><div className="flex items-start justify-between"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/15"><Trophy size={24}/></span><span className="rounded-full bg-white/15 px-3 py-1 text-[10px] font-extrabold uppercase tracking-widest">Customer tier</span></div><h2 className="mt-5 text-2xl font-extrabold">{tier.name}</h2><p className="mt-2 text-sm text-white/80">{completed.length} completed orders · {items} clothes cared for</p>{tier.next ? <><div className="mt-5 h-2 overflow-hidden rounded-full bg-white/20"><span className="block h-full rounded-full bg-white" style={{width:`${progress}%`}}/></div><p className="mt-2 text-xs font-semibold text-white/80">{Math.max(0,tier.target-items)} more items to reach {tier.next}</p></> : <p className="mt-5 flex items-center gap-2 text-sm font-bold"><Star size={17} fill="currentColor"/>You reached our highest care tier.</p>}</div>
  </section></>
}
