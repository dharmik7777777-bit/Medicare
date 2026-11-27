import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Shell } from '../ui.jsx'
import { DOCTORS, TIMES, addDays, fmtDate, useApp } from '../store.jsx'

export default function Book() {
  const { id } = useParams()
  const { appts, setAppts } = useApp()
  const doc = DOCTORS.find((d) => d.id === Number(id))
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [done, setDone] = useState(null)

  if (!doc) return <Shell title="Book Appointment" back="/doctors"><p className="py-10 text-center">Doctor not found. <Link className="text-brand underline" to="/doctors">Back to doctors</Link></p></Shell>

  const taken = (d, t) => appts.some((a) => a.docId === doc.id && a.date === d && a.time === t && a.status === 'booked')
  const days = Array.from({ length: 7 }, (_, i) => addDays(i))

  const confirm = () => {
    if (!date || !time || taken(date, time)) return
    const appt = { id: 'a' + Date.now(), docId: doc.id, docName: doc.name, spec: doc.spec, date, time, status: 'booked' }
    setAppts([...appts, appt])
    setDone(appt)
    setTime('')
  }

  return (
    <Shell title="Book Appointment" back="/doctors">
      <div className="card flex items-center gap-3">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-sky-100 text-3xl">{doc.emoji}</div>
        <div>
          <p className="font-semibold">{doc.name}</p>
          <p className="text-sm text-slate-500">{doc.spec}</p>
          <p className="text-sm text-amber-500">★ {doc.rating} <span className="text-slate-400">({doc.patients} patients)</span></p>
        </div>
      </div>
      {done && (
        <div role="status" className="rounded-xl bg-green-100 p-3 text-sm text-green-900">
          ✅ Booked with {done.docName} on {fmtDate(done.date)} at {done.time}.
          <div className="mt-2 flex gap-3 font-semibold"><Link to="/appointments" className="underline">View appointments</Link><Link to="/home" className="underline">Home</Link></div>
        </div>
      )}
      <div>
        <p className="mb-2 font-semibold">Select Date</p>
        <div className="flex gap-2 overflow-x-auto pb-1">
          {days.map((d) => {
            const dt = new Date(d + 'T00:00:00')
            return (
              <button key={d} onClick={() => { setDate(d); setTime('') }} className={`chip min-w-[64px] text-center ${date === d ? 'chip-on' : ''}`}>
                <div>{dt.toLocaleDateString('en-IN', { weekday: 'short' })}</div>
                <div className="text-xs">{dt.getDate()} {dt.toLocaleDateString('en-IN', { month: 'short' })}</div>
              </button>
            )
          })}
        </div>
      </div>
      <div>
        <p className="mb-2 font-semibold">Select Time</p>
        <div className="grid grid-cols-3 gap-2">
          {TIMES.map((t) => {
            const off = !!date && taken(date, t)
            return (
              <button key={t} disabled={!date || off} onClick={() => setTime(t)} className={`chip py-2.5 disabled:opacity-40 ${time === t ? 'chip-on' : ''} ${off ? 'line-through' : ''}`} title={off ? 'Already booked' : ''}>{t}</button>
            )
          })}
        </div>
        {!date && <p className="mt-2 text-sm text-slate-500">Pick a date first to see available slots.</p>}
      </div>
      <button className="btn" disabled={!date || !time} onClick={confirm}>Confirm Booking</button>
      {(!date || !time) && <p className="text-center text-sm text-slate-500">Choose both a date and a time to continue.</p>}
    </Shell>
  )
}
