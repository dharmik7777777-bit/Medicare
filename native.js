// Everything that only matters inside the Capacitor Android app.
// In a normal browser / installed PWA these are all harmless no-ops.
import { useEffect, useRef } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Capacitor } from '@capacitor/core'
import { App as CapApp } from '@capacitor/app'
import { StatusBar, Style } from '@capacitor/status-bar'
import { SplashScreen } from '@capacitor/splash-screen'

export const isNative = Capacitor.isNativePlatform()

const BRAND = '#0b57c9'
// Screens where the Android back button should leave the app
const ROOTS = ['/', '/home', '/login']

/** Call once after the first render: colours the status bar, then hides the splash. */
export async function initNative() {
  if (!isNative) return
  try {
    await StatusBar.setOverlaysWebView({ overlay: false })
    await StatusBar.setBackgroundColor({ color: BRAND })
    await StatusBar.setStyle({ style: Style.Dark }) // Dark = white icons/text
  } catch { /* plugin not available: ignore */ }
  try { await SplashScreen.hide({ fadeOutDuration: 250 }) } catch { /* ignore */ }
}

/** Android hardware/gesture back button: close popup -> go back -> exit on home. */
export function useAndroidBack() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const path = useRef(pathname)
  path.current = pathname

  useEffect(() => {
    if (!isNative) return
    let handle
    let cancelled = false
    CapApp.addListener('backButton', () => {
      // 1) an open popup gets the first chance to close itself
      const ev = new CustomEvent('mc:back', { cancelable: true })
      window.dispatchEvent(ev)
      if (ev.defaultPrevented) return
      // 2) on a top-level screen, leave the app
      if (ROOTS.includes(path.current)) return CapApp.exitApp()
      // 3) otherwise go back one screen (or to Home if there is nothing to go back to)
      if (window.history.length > 1) navigate(-1)
      else navigate('/home', { replace: true })
    }).then((h) => { if (cancelled) h.remove(); else handle = h })
    return () => { cancelled = true; if (handle) handle.remove() }
  }, [navigate])
}
