import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Frame, Logo, Modal } from '../ui.jsx'
import { InstallButton } from '../pwa.jsx'

export default function Welcome() {
  const navigate = useNavigate()
  const [info, setInfo] = useState(false)
  return (
    <Frame>
      <div className="flex flex-1 flex-col items-center px-6 pt-14 text-center">
        <Logo size={72} />
        <h1 className="mt-2 text-4xl font-extrabold text-brand-dark">MediCare</h1>
        <p className="mt-2 text-lg font-medium">Your Health, Our Priority <span className="text-red-500">♥</span></p>
        <svg viewBox="0 0 300 160" className="mt-8 w-full max-w-xs" aria-hidden="true">
          {[['#fcd9b6', '#4ea36a', 60], ['#f3e6d4', '#6b8fd6', 110], ['#f5dcc4', '#e8b94a', 160], ['#e9c7a6', '#e07a9a', 215], ['#fcd9b6', '#3c9bd6', 255]].map(([skin, shirt, x], i) => (
            <g key={i}>
              <circle cx={x} cy={55 + (i % 2) * 8} r="20" fill={skin} />
              <path d={`M${x - 26} 140 q0 -50 26 -50 q26 0 26 50z`} fill={shirt} />
            </g>
          ))}
          <path d="M120 150c0-25 15-45 30-45s30 20 30 45z" fill="#dbeafe" stroke="#0b57c9" strokeWidth="2" />
          <path d="M150 118v22M139 129h22" stroke="#0b57c9" strokeWidth="4" strokeLinecap="round" />
        </svg>
        <div className="mt-auto w-full space-y-3 pb-10 pt-8">
          <button className="btn" onClick={() => navigate('/login')}>Get Started →</button>
          <InstallButton className="btn-outline" />
          <button className="text-sm font-medium text-brand underline" onClick={() => setInfo(true)}>Learn More</button>
        </div>
      </div>
      <Modal open={info} onClose={() => setInfo(false)} title="About MediCare">
        <p className="text-sm text-slate-600">MediCare is a prototype health app. Book doctors, set medicine reminders, keep records and reach emergency help quickly.</p>
        <p className="mt-2 text-sm text-slate-600">All data stays in your browser. Nothing is sent anywhere.</p>
        <button className="btn mt-4" onClick={() => setInfo(false)}>Got it</button>
      </Modal>
    </Frame>
  )
}
