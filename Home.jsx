import { Link } from 'react-router-dom'
import { Shell } from '../ui.jsx'
import { InstallButton } from '../pwa.jsx'
import { useApp, fmtDate } from '../store.jsx'

const TILES = [
  ['/doctors', '🧑‍⚕️', 'Book Doctor'],
  ['/reminders', '💊', 'Medicine Reminder'],
  ['/records', '🗂️', 'Medical Records'],
  ['/emergency', '🚑', 'Emergency'],
]

export default function Home() {
  const { user, upcoming, medsDue } = useApp()
  const next = upcoming[0]
  return (
    <Shell nav>
      <div className="pt-2">
        <h1 className="text-xl font-bold">Hello, {user.name}!</h1>
        <p className="text-sm text-slate-600">Take care of your health today</p>
      </div>
      <div className="card bg-gradient-to-br from-blue-100 to-sky-50">
        <p className="font-semibold">Health at a Glance</p>
        <p className="mt-2 text-sm">📅 {next ? <>Next: <b>{next.docName}</b>, {fmtDate(next.date)} at {next.time}</> : 'No upcoming appointments'}</p>
        <p className="mt-1 text-sm">💊 {medsDue === 0 ? 'No medicines due today' : <><b>{medsDue}</b> medicine{medsDue > 1 ? 's' : ''} due today</>}</p>
      </div>
      <InstallButton className="btn-outline" />
      <div className="grid grid-cols-2 gap-3">
        {TILES.map(([to, icon, label]) => (
          <Link key={to} to={to} className={`card flex flex-col items-center gap-2 py-5 text-center font-semibold hover:shadow-xl ${to === '/emergency' ? 'bg-red-50 text-red-700' : ''}`}>
            <span className="text-3xl">{icon}</span>{label}
          </Link>
        ))}
      </div>
    </Shell>
  )
}
