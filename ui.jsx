import { useEffect, useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { useApp, today, fmtTime } from './store.jsx'

export function Frame({ className = 'from-white to-sky-100', children }) {
  return (
    <div className="flex min-h-[100dvh] justify-center bg-gradient-to-b from-sky-50 to-sky-100 sm:py-6">
      <div className={`relative flex min-h-[100dvh] w-full max-w-md flex-col overflow-hidden bg-gradient-to-b sm:min-h-[780px] sm:rounded-[2rem] sm:border sm:border-sky-100 sm:shadow-2xl ${className}`}>
        {children}
      </div>
    </div>
  )
}

export function Modal({ open, onClose, title, children }) {
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    const onBack = (e) => { e.preventDefault(); onClose() } // Android back button closes the popup
    window.addEventListener('keydown', onKey)
    window.addEventListener('mc:back', onBack)
    return () => { window.removeEventListener('keydown', onKey); window.removeEventListener('mc:back', onBack) }
  }, [open, onClose])
  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 p-4 sm:items-center" onClick={onClose}>
      <div className="card max-h-[85vh] w-full max-w-sm overflow-auto" onClick={(e) => e.stopPropagation()}>
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-lg font-bold">{title}</h3>
          <button aria-label="Close" onClick={onClose} className="-mr-2 flex items-center justify-center text-xl text-slate-400 hover:text-slate-600">✕</button>
        </div>
        {children}
      </div>
    </div>
  )
}

export function Logo({ size = 64 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <path d="M22 4h20v18h18v20H42v18H22V42H4V22h18z" fill="#0b57c9" />
      <path d="M12 32h10l4-8 6 16 5-10 3 2h12" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function ReminderAlert() {
  const { reminders, notif } = useApp()
  const hm = () => new Date().toTimeString().slice(0, 5)
  const [now, setNow] = useState(hm())
  const [dismissed, setDismissed] = useState([])
  useEffect(() => {
    const id = setInterval(() => setNow(hm()), 10000)
    return () => clearInterval(id)
  }, [])
  if (!notif) return null
  const due = reminders.filter((r) => r.on && r.takenDate !== today() && r.time === now && !dismissed.includes(r.id + now))
  return due.map((r) => (
    <div key={r.id} role="alert" className="mx-4 mt-3 flex items-center justify-between rounded-xl bg-amber-100 p-3 text-sm text-amber-900 shadow">
      <span>💊 Time to take <b>{r.name}</b> ({r.dose}) – {fmtTime(r.time)}</span>
      <button className="ml-2 px-2 font-bold" onClick={() => setDismissed([...dismissed, r.id + now])}>Dismiss</button>
    </div>
  ))
}

const NAV = [
  ['/home', '🏠', 'Home'],
  ['/appointments', '📅', 'Appointments'],
  ['/records', '📋', 'Records'],
  ['/profile', '👤', 'Profile'],
]

export function Shell({ title, back, nav, children }) {
  const navigate = useNavigate()
  return (
    <Frame>
      {title && (
        <header className="flex items-center gap-3 px-4 pt-5">
          {back && <button aria-label="Back" onClick={() => navigate(back)} className="-ml-2 flex items-center justify-center text-2xl">←</button>}
          <h1 className="flex-1 text-center text-lg font-bold" style={back ? { marginRight: '1.5rem' } : {}}>{title}</h1>
        </header>
      )}
      <ReminderAlert />
      <main className="flex-1 space-y-4 p-4 pb-6">{children}</main>
      {nav && (
        <nav className="sticky bottom-0 flex border-t border-sky-100 bg-white/95" aria-label="Main">
          {NAV.map(([to, icon, label]) => (
            <NavLink key={to} to={to} className={({ isActive }) => `flex min-h-[56px] flex-1 flex-col items-center justify-center py-2 text-center text-xs ${isActive ? 'font-bold text-brand' : 'text-slate-500'}`}>
              <div className="text-xl">{icon}</div>{label}
            </NavLink>
          ))}
        </nav>
      )}
    </Frame>
  )
}
