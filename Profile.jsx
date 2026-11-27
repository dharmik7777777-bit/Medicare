import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Modal, Shell } from '../ui.jsx'
import { useApp, validMobile } from '../store.jsx'

const BLOOD = ['', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']

export default function Profile() {
  const { user, setUser, logout, health, setHealth, notif, setNotif } = useApp()
  const navigate = useNavigate()
  const [f, setF] = useState({ name: user.name, mobile: user.mobile })
  const [err, setErr] = useState({})
  const [saved, setSaved] = useState(false)
  const [modal, setModal] = useState(null) // 'health' | 'notif' | 'about'
  const [h, setH] = useState(health)

  const save = (e) => {
    e.preventDefault()
    const er = {}
    if (!f.name.trim()) er.name = 'Please enter your name.'
    if (!validMobile(f.mobile)) er.mobile = 'Mobile number must be exactly 10 digits.'
    setErr(er); setSaved(false)
    if (Object.keys(er).length) return
    setUser({ ...user, name: f.name.trim(), mobile: f.mobile })
    setSaved(true)
  }
  const doLogout = () => { logout(); navigate('/login') }
  const Item = ({ icon, label, onClick }) => (
    <button onClick={onClick} className="flex w-full items-center gap-3 border-b border-slate-100 py-3 text-left last:border-0"><span>{icon}</span><span className="flex-1">{label}</span><span className="text-slate-400">›</span></button>
  )

  return (
    <Shell title="My Profile" nav>
      <div className="text-center">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-sky-100 text-4xl">👤</div>
        <p className="mt-2 text-lg font-bold">{user.name}</p>
        <p className="text-sm text-slate-500">+91 {user.mobile}</p>
      </div>
      <form onSubmit={save} className="card space-y-3" noValidate>
        <p className="font-semibold">Edit profile</p>
        <div><input className="input" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} aria-label="Name" />{err.name && <p className="err">{err.name}</p>}</div>
        <div><input className="input" inputMode="numeric" maxLength={10} value={f.mobile} onChange={(e) => setF({ ...f, mobile: e.target.value.replace(/\D/g, '') })} aria-label="Mobile number" />{err.mobile && <p className="err">{err.mobile}</p>}</div>
        {saved && <p role="status" className="text-sm text-green-700">Profile updated.</p>}
        <button className="btn" type="submit">Save changes</button>
      </form>
      <div className="card py-1">
        <Item icon="🩺" label="My Health Profile" onClick={() => { setH(health); setModal('health') }} />
        <Item icon="🔔" label="Notifications" onClick={() => setModal('notif')} />
        <Item icon="ℹ️" label="About MediCare" onClick={() => setModal('about')} />
      </div>
      <button className="w-full rounded-xl bg-red-100 py-3 font-semibold text-red-700" onClick={doLogout}>Logout</button>

      <Modal open={modal === 'health'} onClose={() => setModal(null)} title="My Health Profile">
        <div className="space-y-3">
          <select className="input" value={h.blood} onChange={(e) => setH({ ...h, blood: e.target.value })} aria-label="Blood group">
            {BLOOD.map((b) => <option key={b} value={b}>{b || 'Blood group (not set)'}</option>)}
          </select>
          <textarea className="input" rows={3} placeholder="Allergies (e.g. penicillin, peanuts)" value={h.allergies} onChange={(e) => setH({ ...h, allergies: e.target.value })} />
          <button className="btn" onClick={() => { setHealth(h); setModal(null) }}>Save</button>
        </div>
      </Modal>
      <Modal open={modal === 'notif'} onClose={() => setModal(null)} title="Notifications">
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm">Show in-app alerts when a medicine reminder is due</p>
          <button role="switch" aria-checked={notif} aria-label="Reminder alerts" onClick={() => setNotif(!notif)} className={`h-7 w-12 shrink-0 rounded-full p-0.5 transition ${notif ? 'bg-brand' : 'bg-slate-300'}`}>
            <span className={`block h-6 w-6 rounded-full bg-white shadow transition ${notif ? 'translate-x-5' : ''}`} />
          </button>
        </div>
      </Modal>
      <Modal open={modal === 'about'} onClose={() => setModal(null)} title="About MediCare">
        <p className="text-sm text-slate-600">MediCare – Your Health, Our Priority. A front-end prototype (v1.0). All data is saved only in this browser.</p>
      </Modal>
    </Shell>
  )
}
