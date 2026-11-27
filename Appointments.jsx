import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Modal, Shell } from '../ui.jsx'
import { fmtDate, today, useApp } from '../store.jsx'

const badge = (a) => {
  if (a.status === 'cancelled') return ['Cancelled', 'bg-red-100 text-red-700']
  if (a.date < today()) return ['Completed', 'bg-green-100 text-green-700']
  return ['Upcoming', 'bg-blue-100 text-blue-700']
}

export default function Appointments() {
  const { appts, setAppts } = useApp()
  const [tab, setTab] = useState('Upcoming')
  const [view, setView] = useState(null)
  const [cancel, setCancel] = useState(null)
  const t = today()
  const sorted = [...appts].sort((a, b) => a.date.localeCompare(b.date))
  const list = tab === 'Upcoming' ? sorted.filter((a) => a.status === 'booked' && a.date >= t) : sorted.filter((a) => a.status !== 'booked' || a.date < t).reverse()

  const doCancel = () => {
    setAppts(appts.map((a) => (a.id === cancel.id ? { ...a, status: 'cancelled' } : a)))
    setCancel(null)
  }

  return (
    <Shell title="My Appointments" nav>
      <div className="flex rounded-xl bg-sky-100 p-1">
        {['Upcoming', 'Past'].map((x) => <button key={x} onClick={() => setTab(x)} className={`flex-1 rounded-lg py-2 font-semibold ${tab === x ? 'bg-brand text-white' : 'text-slate-600'}`}>{x}</button>)}
      </div>
      {list.length === 0 && (
        <div className="py-10 text-center text-slate-500">
          <p>No {tab.toLowerCase()} appointments.</p>
          {tab === 'Upcoming' && <Link to="/doctors" className="mt-2 inline-block font-semibold text-brand underline">Book a doctor</Link>}
        </div>
      )}
      {list.map((a) => {
        const [label, cls] = badge(a)
        return (
          <div key={a.id} className="card">
            <div className="flex items-start justify-between">
              <div>
                <p className="font-semibold">{a.docName}</p>
                <p className="text-sm text-slate-500">{a.spec}</p>
                <p className="mt-1 text-sm">📅 {fmtDate(a.date)}, {a.time}</p>
              </div>
              <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${cls}`}>{label}</span>
            </div>
            <div className="mt-3 flex gap-2">
              <button className="btn-sm flex-1" onClick={() => setView(a)}>View Details</button>
              {label === 'Upcoming' && <button className="flex-1 rounded-lg border border-red-300 bg-red-50 px-3 py-1.5 text-sm font-semibold text-red-700" onClick={() => setCancel(a)}>Cancel</button>}
            </div>
          </div>
        )
      })}
      <Modal open={!!view} onClose={() => setView(null)} title="Appointment details">
        {view && (
          <div className="space-y-1 text-sm">
            <p><b>Doctor:</b> {view.docName}</p>
            <p><b>Speciality:</b> {view.spec}</p>
            <p><b>Date:</b> {fmtDate(view.date)}</p>
            <p><b>Time:</b> {view.time}</p>
            <p><b>Status:</b> {badge(view)[0]}</p>
            <button className="btn mt-3" onClick={() => setView(null)}>Close</button>
          </div>
        )}
      </Modal>
      <Modal open={!!cancel} onClose={() => setCancel(null)} title="Cancel appointment?">
        {cancel && <p className="text-sm text-slate-600">Cancel your visit with {cancel.docName} on {fmtDate(cancel.date)} at {cancel.time}? The slot will become available again.</p>}
        <div className="mt-4 flex gap-2">
          <button className="btn-outline" onClick={() => setCancel(null)}>Keep it</button>
          <button className="w-full rounded-xl bg-red-600 px-4 py-3 font-semibold text-white" onClick={doCancel}>Yes, cancel</button>
        </div>
      </Modal>
    </Shell>
  )
}
