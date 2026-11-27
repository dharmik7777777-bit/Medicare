import { useEffect, useState } from 'react'
import { isNative } from './native.js'

// beforeinstallprompt can fire before React mounts, so catch it at module load.
let deferred = null
const listeners = new Set()
const notify = () => listeners.forEach((fn) => fn())

const standalone = () =>
  window.matchMedia?.('(display-mode: standalone)').matches || window.navigator.standalone === true

if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault() // stop Chrome's mini-bar; we show our own button
    deferred = e
    notify()
  })
  window.addEventListener('appinstalled', () => {
    deferred = null
    notify()
  })
}

/** "Install App" button. Only renders while Chrome says the app can be installed. */
export function InstallButton({ className = 'btn' }) {
  const [, force] = useState(0)
  useEffect(() => {
    const fn = () => force((n) => n + 1)
    listeners.add(fn)
    return () => listeners.delete(fn)
  }, [])
  if (isNative || !deferred || standalone()) return null

  const install = async () => {
    const ev = deferred
    if (!ev) return
    ev.prompt()
    await ev.userChoice // 'accepted' | 'dismissed'; the prompt can only be used once
    deferred = null
    notify()
  }
  return <button type="button" className={className} onClick={install}>⬇ Install App</button>
}
