import { useMemo, useState } from 'react'
import { Banknote, Clock3, PackageCheck, ReceiptText, Shirt, TrendingUp } from 'lucide-react'

const money = value => `₦${Number(value || 0).toLocaleString()}`
const dateOf = value => value?.toDate?.() || (value ? new Date(value) : null)
const orderValue = order => order.payment?.amount || (order.invoice || []).reduce((sum, line) => sum + (line.lineTotal ?? line.qty * line.price), 0) + (order.fee || 0) + (order.stain || 0) + (order.express || 0)
const periods = { '7d': 7, '30d': 30, '90d': 90, all: Infinity }

export default function BusinessAnalytics({ orders }) {
  const [period, setPeriod] = useState('30d')
  const report = useMemo(() => {
    const cutoff = periods[period] === Infinity ? null : new Date(Date.now() - periods[period] * 86400000)
    const filtered = orders.filter(order => { const date = dateOf(order.createdAt || order.created); return !cutoff || !date || date >= cutoff })
    const completed = filtered.filter(order => order.status === 'completed')
    const paid = filtered.filter(order => order.payment && ['processing', 'ready', 'completed'].includes(order.status))
    const pending = filtered.filter(order => order.status === 'invoiced' || (order.payment?.choice === 'Pay on Delivery' && order.status !== 'completed'))
    return {
      orders: filtered.length,
      completed: completed.length,
      clothes: completed.reduce((sum, order) => sum + Number(order.qty || 0), 0),
      bookedClothes: filtered.reduce((sum, order) => sum + Number(order.qty || 0), 0),
      revenue: paid.reduce((sum, order) => sum + orderValue(order), 0),
      pendingValue: pending.reduce((sum, order) => sum + orderValue(order), 0),
      pending,
      average: paid.length ? paid.reduce((sum, order) => sum + orderValue(order), 0) / paid.length : 0,
    }
  }, [orders, period])
  const cards = [
    ['Recorded revenue', money(report.revenue), `${report.completed} completed orders`, Banknote, 'bg-emerald-50 text-emerald-700'],
    ['Clothes washed', report.clothes.toLocaleString(), `${report.bookedClothes} items booked`, Shirt, 'bg-blue-50 text-blue-700'],
    ['Pending transactions', report.pending.length, money(report.pendingValue), Clock3, 'bg-amber-50 text-amber-700'],
    ['Average paid order', money(report.average), `${report.orders} total bookings`, TrendingUp, 'bg-violet-50 text-violet-700'],
  ]
  return <section className="rounded-[2rem] border border-slate-200 bg-white p-5 shadow-soft md:p-8">
    <div className="flex flex-wrap items-end justify-between gap-4"><div><p className="text-xs font-extrabold uppercase tracking-widest text-[#155EEF]">Business intelligence</p><h2 className="mt-2 text-3xl font-extrabold">Performance & records</h2><p className="mt-2 text-sm text-slate-500">Live calculations from synchronized orders, invoices and payments.</p></div><div className="flex rounded-xl bg-slate-100 p-1">{[['7d','7 days'],['30d','30 days'],['90d','90 days'],['all','All time']].map(([id,label])=><button key={id} onClick={()=>setPeriod(id)} className={`rounded-lg px-3 py-2 text-xs font-bold ${period===id?'bg-white text-[#155EEF] shadow-sm':'text-slate-500'}`}>{label}</button>)}</div></div>
    <div className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{cards.map(([label,value,note,Icon,tone])=><article key={label} className="rounded-2xl border border-slate-200 bg-white p-5"><span className={`grid h-11 w-11 place-items-center rounded-xl ${tone}`}><Icon size={21}/></span><p className="mt-5 text-xs font-bold uppercase tracking-wider text-slate-400">{label}</p><strong className="mt-2 block text-3xl font-extrabold">{value}</strong><small className="mt-2 block text-slate-500">{note}</small></article>)}</div>
    <div className="mt-7 rounded-2xl bg-slate-50 p-5"><div className="flex items-center justify-between"><div><h3 className="font-extrabold">Transactions requiring attention</h3><p className="mt-1 text-xs text-slate-500">Invoices awaiting settlement and Pay on Delivery orders not completed.</p></div><ReceiptText className="text-[#155EEF]"/></div><div className="mt-4 space-y-2">{report.pending.length ? report.pending.slice(0,8).map(order=><div key={order.id} className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-white p-4 text-sm"><div><b>{order.id}</b><small className="block text-slate-500">{order.name} · {order.qty} items</small></div><div className="text-right"><b>{money(orderValue(order))}</b><small className="block text-amber-700">{order.payment?.choice || 'Awaiting payment'}</small></div></div>) : <div className="rounded-xl bg-white p-6 text-center text-sm text-slate-500"><PackageCheck className="mx-auto mb-2 text-emerald-600"/>No pending transactions in this period.</div>}</div></div>
  </section>
}
