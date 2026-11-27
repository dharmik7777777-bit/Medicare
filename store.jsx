import { createContext, useContext, useEffect, useState } from 'react'

const Ctx = createContext(null)
export const useApp = () => useContext(Ctx)

// useState that mirrors itself into localStorage
function useLS(key, init) {
  const [v, setV] = useState(() => {
    try {
      const s = localStorage.getItem(key)
      if (s !== null) return JSON.parse(s)
    } catch { /* ignore broken data */ }
    return typeof init === 'function' ? init() : init
  })
  useEffect(() => {
    try { localStorage.setItem(key, JSON.stringify(v)) } catch { /* storage full/blocked */ }
  }, [key, v])
  return [v, setV]
}

/* ---------- helpers ---------- */
export const iso = (d) => {
  const x = new Date(d)
  return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`
}
export const today = () => iso(new Date())
export const addDays = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return iso(d) }
export const fmtDate = (s) => new Date(s + 'T00:00:00').toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' })
export const fmtTime = (hm) => {
  const [h, m] = hm.split(':').map(Number)
  return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h >= 12 ? 'PM' : 'AM'}`
}
export const toMin = (t) => {
  const [time, ap] = t.split(' ')
  let [h, m] = time.split(':').map(Number)
  if (ap === 'PM' && h !== 12) h += 12
  if (ap === 'AM' && h === 12) h = 0
  return h * 60 + m
}
export const validMobile = (m) => /^\d{10}$/.test(m)
export const TIMES = ['9:00 AM', '10:00 AM', '11:00 AM', '2:00 PM', '4:00 PM', '5:00 PM']

/* ---------- sample data ---------- */
export const DOCTORS = [
  { id: 1, name: 'Dr. Priya Sharma', spec: 'General Physician', rating: 4.8, patients: '5k+', emoji: '👩‍⚕️' },
  { id: 2, name: 'Dr. Rahul Mehta', spec: 'Dermatologist', rating: 4.7, patients: '3k+', emoji: '👨‍⚕️' },
  { id: 3, name: 'Dr. Neha Patel', spec: 'Cardiologist', rating: 4.9, patients: '4k+', emoji: '👩‍⚕️' },
  { id: 4, name: 'Dr. Amit Verma', spec: 'General Physician', rating: 4.6, patients: '2k+', emoji: '👨‍⚕️' },
  { id: 5, name: 'Dr. Sana Khan', spec: 'Dermatologist', rating: 4.8, patients: '3k+', emoji: '👩‍⚕️' },
  { id: 6, name: 'Dr. Vikram Joshi', spec: 'Cardiologist', rating: 4.7, patients: '6k+', emoji: '👨‍⚕️' },
  { id: 7, name: 'Dr. Anita Desai', spec: 'General Physician', rating: 4.5, patients: '1k+', emoji: '👩‍⚕️' },
  { id: 8, name: 'Dr. Karan Shah', spec: 'Cardiologist', rating: 4.6, patients: '2k+', emoji: '👨‍⚕️' },
]
export const HOSPITALS = [
  { name: 'City Care Hospital', dist: '1.2 km', phone: '079 5550 1001' },
  { name: 'Sunrise Multispeciality Hospital', dist: '2.8 km', phone: '079 5550 1002' },
  { name: 'Lifeline Emergency Centre', dist: '4.1 km', phone: '079 5550 1003' },
]
const seedAppts = () => [
  { id: 'seed1', docId: 2, docName: 'Dr. Rahul Mehta', spec: 'Dermatologist', date: addDays(-3), time: '11:00 AM', status: 'booked' },
]
const seedReminders = () => [
  { id: 'r1', name: 'Paracetamol', dose: '500 mg', time: '20:00', on: true, takenDate: '' },
]
const seedRecords = () => [
  { id: 'rec1', title: 'Blood Test Report', type: 'Reports', date: '2025-11-12', note: 'Routine check-up' },
  { id: 'rec2', title: 'X-Ray Report', type: 'Reports', date: '2025-09-15', note: '' },
  { id: 'rec3', title: 'Prescription – Dr. Priya Sharma', type: 'Prescriptions', date: '2025-11-01', note: 'Vitamin D3 once a week' },
  { id: 'rec4', title: 'Seasonal flu', type: 'History', date: '2025-08-20', note: 'Recovered in 5 days' },
]

/* ---------- provider ---------- */
export function AppProvider({ children }) {
  const [user, setUser] = useLS('mc_user', null)
  const [session, setSession] = useLS('mc_session', false)
  const [appts, setAppts] = useLS('mc_appts', seedAppts)
  const [reminders, setReminders] = useLS('mc_reminders', seedReminders)
  const [records, setRecords] = useLS('mc_records', seedRecords)
  const [health, setHealth] = useLS('mc_health', { blood: '', allergies: '' })
  const [notif, setNotif] = useLS('mc_notif', true)

  const loggedIn = session && !!user
  const t = today()
  const upcoming = appts
    .filter((a) => a.status === 'booked' && a.date >= t)
    .sort((a, b) => a.date.localeCompare(b.date) || toMin(a.time) - toMin(b.time))
  const medsDue = reminders.filter((r) => r.on && r.takenDate !== t).length

  const value = {
    user, setUser, loggedIn,
    login: () => setSession(true),
    logout: () => setSession(false),
    appts, setAppts, upcoming,
    reminders, setReminders, medsDue,
    records, setRecords,
    health, setHealth,
    notif, setNotif,
  }
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}
