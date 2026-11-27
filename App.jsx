import { Navigate, Route, Routes } from 'react-router-dom'
import { useApp } from './store.jsx'
import { useAndroidBack } from './native.js'
import Welcome from './pages/Welcome.jsx'
import Auth from './pages/Auth.jsx'
import Home from './pages/Home.jsx'
import Doctors from './pages/Doctors.jsx'
import Book from './pages/Book.jsx'
import Appointments from './pages/Appointments.jsx'
import Reminders from './pages/Reminders.jsx'
import Records from './pages/Records.jsx'
import Emergency from './pages/Emergency.jsx'
import Profile from './pages/Profile.jsx'

function Protected({ children }) {
  const { loggedIn } = useApp()
  return loggedIn ? children : <Navigate to="/login" replace />
}

export default function App() {
  const { loggedIn } = useApp()
  useAndroidBack()
  const p = (el) => <Protected>{el}</Protected>
  return (
    <Routes>
      <Route path="/" element={<Welcome />} />
      <Route path="/login" element={loggedIn ? <Navigate to="/home" replace /> : <Auth />} />
      <Route path="/home" element={p(<Home />)} />
      <Route path="/doctors" element={p(<Doctors />)} />
      <Route path="/book/:id" element={p(<Book />)} />
      <Route path="/appointments" element={p(<Appointments />)} />
      <Route path="/reminders" element={p(<Reminders />)} />
      <Route path="/records" element={p(<Records />)} />
      <Route path="/emergency" element={p(<Emergency />)} />
      <Route path="/profile" element={p(<Profile />)} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
