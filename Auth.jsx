import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Frame, Logo } from '../ui.jsx'
import { useApp, validMobile } from '../store.jsx'

export default function Auth() {
  const { user, setUser, login } = useApp()
  const navigate = useNavigate()
  const [tab, setTab] = useState('login')
  const [f, setF] = useState({ name: '', mobile: '', password: '' })
  const [errors, setErrors] = useState({})
  const [show, setShow] = useState(false)
  const [notice, setNotice] = useState('')

  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const switchTab = (t) => { setTab(t); setErrors({}); setNotice('') }

  const submit = (e) => {
    e.preventDefault()
    const er = {}
    if (tab === 'register' && !f.name.trim()) er.name = 'Please enter your name.'
    if (!validMobile(f.mobile)) er.mobile = 'Mobile number must be exactly 10 digits.'
    if (f.password.length < 6) er.password = 'Password must be at least 6 characters.'
    if (!Object.keys(er).length && tab === 'login') {
      if (!user) er.form = 'No account found. Please register first.'
      else if (user.mobile !== f.mobile || user.password !== f.password) er.form = 'Mobile number or password is incorrect.'
    }
    setErrors(er)
    if (Object.keys(er).length) return
    if (tab === 'register') {
      setUser({ name: f.name.trim(), mobile: f.mobile, password: f.password })
      setF({ name: '', mobile: '', password: '' })
      setTab('login')
      setNotice('Account created. Please log in.')
    } else {
      login()
      navigate('/home')
    }
  }

  return (
    <Frame>
      <div className="px-6 pt-10">
        <Logo size={44} />
        <h1 className="mt-3 text-2xl font-bold">{tab === 'login' ? 'Welcome Back!' : 'Create account'}</h1>
        <p className="text-slate-600">{tab === 'login' ? 'Sign in to continue' : 'Register to get started'}</p>
        <div className="mt-5 flex rounded-xl bg-sky-100 p-1">
          {['login', 'register'].map((t) => (
            <button key={t} type="button" onClick={() => switchTab(t)} className={`flex-1 rounded-lg py-2 font-semibold capitalize ${tab === t ? 'bg-brand text-white' : 'text-slate-600'}`}>{t}</button>
          ))}
        </div>
        {notice && <p role="status" className="mt-3 rounded-lg bg-green-100 p-2 text-sm text-green-800">{notice}</p>}
        <form onSubmit={submit} className="mt-4 space-y-3" noValidate>
          {tab === 'register' && (
            <div>
              <input className="input" placeholder="Full name" value={f.name} onChange={set('name')} autoComplete="name" />
              {errors.name && <p className="err">{errors.name}</p>}
            </div>
          )}
          <div>
            <input className="input" placeholder="Mobile number" inputMode="numeric" maxLength={10} value={f.mobile} onChange={(e) => setF({ ...f, mobile: e.target.value.replace(/\D/g, '') })} autoComplete="tel" />
            {errors.mobile && <p className="err">{errors.mobile}</p>}
          </div>
          <div>
            <div className="relative">
              <input className="input pr-14" type={show ? 'text' : 'password'} placeholder="Password" value={f.password} onChange={set('password')} autoComplete={tab === 'login' ? 'current-password' : 'new-password'} />
              <button type="button" onClick={() => setShow(!show)} className="absolute right-1 top-0 h-full px-3 text-sm font-semibold text-brand">{show ? 'Hide' : 'Show'}</button>
            </div>
            {errors.password && <p className="err">{errors.password}</p>}
          </div>
          {errors.form && <p role="alert" className="err">{errors.form}</p>}
          <button className="btn" type="submit">{tab === 'login' ? 'Login' : 'Register'}</button>
        </form>
        <button className="mt-5 w-full text-center text-sm text-brand underline" onClick={() => switchTab(tab === 'login' ? 'register' : 'login')}>
          {tab === 'login' ? "New here? Create an account" : 'Already registered? Log in'}
        </button>
      </div>
    </Frame>
  )
}
