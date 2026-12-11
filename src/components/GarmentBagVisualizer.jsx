import { PackageCheck, Shirt, Sparkles } from 'lucide-react'

const categoryColors = {
  'Garments': '#155EEF',
  'Curtains & Duvets': '#67E8F9',
  'Shoes & Bags': '#0B192C',
  'Native & Formal': '#7C3AED',
  'Bedding': '#38BDF8',
  'Express Laundry': '#F59E0B',
  'Business Laundry': '#0F766E',
}

export default function GarmentBagVisualizer({ categories = [], quantity = 5, compact = false, status = 'packing' }) {
  const size = quantity > 15 ? 'XL' : quantity > 8 ? 'Large' : 'Medium'
  const fill = Math.min(82, 30 + quantity * 2.5)
  return <div className={`garment-bag ${compact ? 'garment-bag--compact' : ''}`} aria-label={`${size} laundry bag for ${quantity} items`}>
    <div className="garment-bag__visual" aria-hidden="true">
      <svg viewBox="0 0 210 190">
        <defs>
          <linearGradient id="bagFill" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#155EEF"/><stop offset="1" stopColor="#0B3B9E"/></linearGradient>
          <clipPath id="bagClip"><path d="M47 42h116l18 121c2 13-7 21-20 21H49c-13 0-22-8-20-21Z"/></clipPath>
        </defs>
        <path d="M47 42h116l18 121c2 13-7 21-20 21H49c-13 0-22-8-20-21Z" fill="#fff" stroke="#C9D8EC" strokeWidth="3"/>
        <g clipPath="url(#bagClip)"><rect className="garment-bag__fill" x="25" y={184-fill*1.45} width="165" height="145" fill="url(#bagFill)"/><path d="M24 133c34-18 56 13 88-2s48 4 80-12v72H24Z" fill="#67E8F9" opacity=".24"/></g>
        <path d="M70 47c0-32 70-32 70 0" fill="none" stroke="#0B192C" strokeWidth="9" strokeLinecap="round"/>
        <rect x="69" y="19" width="72" height="16" rx="8" fill="#fff" stroke="#C9D8EC" strokeWidth="2"/>
        <circle cx="105" cy="115" r="28" fill="rgba(255,255,255,.16)"/><path d="m91 115 10 10 20-24" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
        <g className="garment-bag__spark"><path d="m172 28 3 8 8 3-8 3-3 8-3-8-8-3 8-3Z" fill="#67E8F9"/><circle cx="37" cy="77" r="4" fill="#155EEF"/></g>
      </svg>
    </div>
    <div className="min-w-0 flex-1">
      <div className="flex items-center gap-2"><span className="rounded-full bg-blue-50 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#155EEF]">{status === 'ready' ? 'Protected & ready' : 'Live bag preview'}</span>{quantity > 5 && <span className="flex items-center gap-1 text-[10px] font-bold text-emerald-700"><PackageCheck size={13}/> Branded nylon</span>}</div>
      <h3 className="mt-2 text-lg font-extrabold text-[#0B192C]">{size} care bag · {quantity} items</h3>
      <div className="mt-2 flex flex-wrap gap-1.5">{categories.length ? categories.slice(0,4).map(category => <span key={category} className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-2 py-1 text-[10px] font-bold text-slate-600"><i className="h-2 w-2 rounded-full" style={{background: categoryColors[category] || '#155EEF'}}/>{category}</span>) : <span className="text-xs text-slate-500">Choose categories to prepare your bag.</span>}</div>
    </div>
  </div>
}
