import { useState } from 'react'
import { Modal, Shell } from '../ui.jsx'
import { fmtTime, today, useApp } from '../store.jsx'

const EMPTY = { name: '', dose: '', time: '08:00' }

export default function Reminders() {
  const { reminders, setReminders } = useApp()
  const [form, setForm] = useState(null) // null = closed
  const [editId, setEditId] = useState(null)
  const [error, setError] = useState('')
  const t = today()
  const sorted = [...reminders].sort((a, b) => a.time.localeCompare(b.time))

  const open = (r) => { setError(''); setEditId(r ? r.id : null); setForm(r ? { name: r.name, dose: r.dose, time: r.time } : EMPTY) }
  const save = (e) => {
    e.preventDefault()
    if (!form.name.trim() || !form.dose.trim() || !form.time) return setError('Enter the medicine name, dose and time.')
    if (editId) setReminders(reminders.map((r) => (r.id === editId ? { ...r, ...form, name: form.name.trim(), dose: form.dose.trim(), takenDate: '' } : r)))
    else setReminders([...reminders, { id: 'r' + Date.now(), ...form, name: form.name.trim(), dose: form.dose.trim(), on: true, takenDate: '' }])
    setForm(null)
  }
  const patch = (id, p) => setReminders(reminders.map((r) => (r.id === id ? { ...r, ...p } : r)))

  return (
    <Shell title="Medicine Reminder" back="/home">
      <div className="text-center text-5xl">⏰💊</div>
      <p className="text-center font-semibold">Never miss your medicine!</p>
      <h2 className="font-semibold">Today's medicines</h2>
      {sorted.length === 0 && <p className="py-6 text-center text-slate-500">No reminders yet. Add your first one below.</p>}
      {sorted.map((r) => {
        const taken = r.takenDate === t
        return (
          <div key={r.id} className={`card ${!r.on ? 'opacity-60' : ''}`}>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-semibold">{r.name} <span className="font-normal text-slate-500">· {r.dose}</span></p>
                <p className="text-sm text-slate-500">🕗 {fmtTime(r.time)} {taken && <span className="font-semibold text-green-600">✓ Taken</span>}</p>
              </div>
              <button role="switch" aria-checked={r.on} aria-label={`Turn ${r.on ? 'off' : 'on'} ${r.name}`} onClick={() => patch(r.id, { on: !r.on })} className={`h-7 w-12 rounded-full p-0.5 transition ${r.on ? 'bg-brand' : 'bg-slate-300'}`}>
                <span className={`block h-6 w-6 rounded-full bg-white shadow transition ${r.on ? 'translate-x-5' : ''}`} />
              </button>
            </div>
            <div className="mt-3 flex gap-2 text-sm">
              <button className="btn-sm flex-1 disabled:bg-slate-300" disabled={taken} onClick={() => patch(r.id, { takenDate: t })}>{taken ? 'Taken' : 'Mark as taken'}</button>
              <button className="rounded-lg border border-slate-200 px-3 py-1.5 font-semibold" onClick={() => open(r)}>Edit</button>
              <button className="rounded-lg border border-red-200 px-3 py-1.5 font-semibold text-red-600" onClick={() => setReminders(reminders.filter((x) => x.id !== r.id))}>Delete</button>
            </div>
          </div>
        )
      })}
      <button className="btn" onClick={() => open(null)}>Add Reminder</button>
      <Modal open={!!form} onClose={() => setForm(null)} title={editId ? 'Edit reminder' : 'Add reminder'}>
        {form && (
          <form onSubmit={save} className="space-y-3" noValidate>
            <input className="input" placeholder="Medicine name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            <input className="input" placeholder="Dose (e.g. 500 mg, 1 tablet)" value={form.dose} onChange={(e) => setForm({ ...form, dose: e.target.value })} />
            <input className="input" type="time" value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} aria-label="Time" />
            {error && <p className="err">{error}</p>}
            <button className="btn" type="submit">Save reminder</button>
          </form>
        )}
      </Modal>
    </Shell>
  )
}
