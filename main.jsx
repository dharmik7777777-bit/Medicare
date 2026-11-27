import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { registerSW } from 'virtual:pwa-register'
import App from './App.jsx'
import { AppProvider } from './store.jsx'
import { initNative, isNative } from './native.js'
import './pwa.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <AppProvider>
        <App />
      </AppProvider>
    </BrowserRouter>
  </React.StrictMode>
)

// Offline support: only in the browser/PWA. The Android app already bundles its files.
if (isNative) initNative()
else registerSW({ immediate: true })
