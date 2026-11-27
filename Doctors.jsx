import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Shell } from '../ui.jsx'
import { DOCTORS } from '../store.jsx'

const CHIPS = ['All', 'General Physician', 'Cardiologist', 'Dermatologist']

export default function Doctors() {
  const [q, setQ] = useState('')
  const [chip, setChip] = useState('All')
  const list = DOCTORS.filter((d) => (chip === 'All' || d.spec === chip) && `${d.name} ${d.spec}`.toLowerCase().includes(q.trim().toLowerCase()))
  return (
    <Shell title="Find a Doctor" back="/home">
      <input className="input" placeholder="🔍 Search doctor or speciality..." value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search doctors" />
      <div className="flex gap-2 overflow-x-auto pb-1">
        {CHIPS.map((c) => <button key={c} onClick={() => setChip(c)} className={`chip ${chip === c ? 'chip-on' : ''}`}>{c}</button>)}
      </div>
      {list.length === 0 && <p className="py-10 text-center text-slate-500">No doctors found. Try another name or speciality.</p>}
      {list.map((d) => (
        <div key={d.id} className="card flex items-center gap-3">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-sky-100 text-3xl">{d.emoji}</div>
          <div className="flex-1">
            <p className="font-semibold">{d.name}</p>
            <p className="text-sm text-slate-500">{d.spec}</p>
            <p className="text-sm text-amber-500">★ {d.rating} <span className="text-slate-400">({d.patients} patients)</span></p>
          </div>
          <Link to={`/book/${d.id}`} className="btn-sm">Book</Link>
        </div>
      ))}
    </Shell>
  )
}
