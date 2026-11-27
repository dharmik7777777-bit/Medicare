import { useState } from 'react'
import { Modal, Shell } from '../ui.jsx'
import { fmtDate, today, useApp } from '../store.jsx'

const TABS = ['Reports', 'Prescriptions', 'History']
const ICON = { Reports: '📄', Prescriptions: '💊', History: '🕘' }

export default function Records() {
  const { records, setRecords } = useApp()
  const [tab, setTab] = useState('Reports')
  const [open, setOpen] = useState(false)
  const [f, setF] = useState({ title: '', type: 'Reports', date: today(), note: '' })
  const [error, setError] = useState('')

  const list = records.filter((r) => r.type === tab).sort((a, b) => b.date.localeCompare(a.date))
  const add = (e) => {
    e.preventDefault()
    if (!f.title.trim() || !f.date) return setError('Enter a title and a date.')
    setRecords([...records, { id: 'rec' + Date.now(), ...f, title: f.title.trim(), note: f.note.trim() }])
    setTab(f.type)
    setOpen(false)
  }
  const start = () => { setF({ title: '', type: tab, date: today(), note: '' }); setError(''); setOpen(true) }

  return (
    <Shell title="Medical Records" nav>
      <div className="flex gap-2">
        {TABS.map((x) => <button key={x} onClick={() => setTab(x)} className={`chip flex-1 ${tab === x ? 'chip-on' : ''}`}>{x}</button>)}
      </div>
      {list.length === 0 && <p className="py-8 text-center text-slate-500">No {tab.toLowerCase()} yet. Add one below.</p>}
      {list.map((r) => (
        <div key={r.id} className="card flex items-start gap-3">
          <span className="text-2xl">{ICON[r.type]}</span>
          <div className="flex-1">
            <p className="font-semibold">{r.title}</p>
            <p className="text-sm text-slate-500">{fmtDate(r.date)}</p>
            {r.note && <p className="mt-1 text-sm text-slate-600">{r.note}</p>}
          </div>
          <button aria-label={`Delete ${r.title}`} className="text-lg" onClick={() => setRecords(records.filter((x) => x.id !== r.id))}>🗑️</button>
        </div>
      ))}
      <p className="rounded-xl bg-blue-50 p-3 text-center text-sm text-blue-800">🛡️ Your data is secure and private. It never leaves this browser.</p>
      <button className="btn" onClick={start}>Add Record</button>
      <Modal open={open} onClose={() => setOpen(false)} title="Add record">
        <form onSubmit={add} className="space-y-3" noValidate>
          <input className="input" placeholder="Title" value={f.title} onChange={(e) => setF({ ...f, title: e.target.value })} />
          <select className="input" value={f.type} onChange={(e) => setF({ ...f, type: e.target.value })} aria-label="Type">
            {TABS.map((x) => <option key={x}>{x}</option>)}
          </select>
          <input className="input" type="date" value={f.date} onChange={(e) => setF({ ...f, date: e.target.value })} aria-label="Date" />
          <textarea className="input" rows={2} placeholder="Note (optional)" value={f.note} onChange={(e) => setF({ ...f, note: e.target.value })} />
          {error && <p className="err">{error}</p>}
          <button className="btn" type="submit">Save record</button>
        </form>
      </Modal>
    </Shell>
  )
}
