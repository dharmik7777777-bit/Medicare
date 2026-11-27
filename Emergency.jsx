import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Frame, Modal } from '../ui.jsx'
import { HOSPITALS } from '../store.jsx'

export default function Emergency() {
  const navigate = useNavigate()
  const [hosp, setHosp] = useState(false)
  const [soon, setSoon] = useState(false)
  const row = 'flex w-full items-center gap-3 rounded-xl bg-white px-4 py-4 text-left font-semibold text-slate-800 shadow-md'
  return (
    <Frame className="from-red-500 to-red-600">
      <div className="flex flex-1 flex-col px-6 pt-14 text-center text-white">
        <div className="text-6xl">🚨</div>
        <h1 className="mt-3 text-2xl font-bold">Emergency Assistance</h1>
        <p className="mt-1">Need urgent help? Get immediate support.</p>
        <div className="mt-8 space-y-3">
          <a href="tel:108" className={row}><span className="text-2xl">📞</span>Call Emergency (108)</a>
          <button className={row} onClick={() => setHosp(true)}><span className="text-2xl">📍</span>Find Nearest Hospital</button>
          <button className={row} onClick={() => setSoon(true)}><span className="text-2xl">🆘</span>Share Location</button>
          {soon && <p role="status" className="rounded-lg bg-white/20 p-2 text-sm">Feature coming soon.</p>}
        </div>
        <button className="mt-auto mb-10 rounded-xl border border-white/60 bg-red-700/40 py-3 font-semibold" onClick={() => navigate('/home')}>Cancel</button>
      </div>
      <Modal open={hosp} onClose={() => setHosp(false)} title="Nearby hospitals (sample)">
        <ul className="space-y-3">
          {HOSPITALS.map((h) => (
            <li key={h.name} className="rounded-xl bg-red-50 p-3">
              <p className="font-semibold">{h.name}</p>
              <p className="text-sm text-slate-600">{h.dist} away · {h.phone}</p>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-xs text-slate-500">Sample data for the prototype.</p>
      </Modal>
    </Frame>
  )
}
