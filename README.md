# MediCare
React + Vite + Tailwind CSS + React Router. Front-end only, data in localStorage (keys start with `mc_`).
Now an installable PWA (vite-plugin-pwa) and an Android app (Capacitor).

## Everyday commands
    npm install          # once
    npm run dev          # develop at http://localhost:5173 (service worker is off in dev)
    npm run build        # production build into dist/
    npm run preview      # serve dist/ at http://localhost:4173 - test the PWA/install here

## Android (Capacitor)
    npx cap add android  # once - creates the android/ folder
    npm run cap:assets   # optional - makes launcher icon + splash from assets/
    npm run cap:sync     # build + copy the web app into android/
    npm run cap:open     # open in Android Studio, then Build > Build APK(s)

Debug APK: `android/app/build/outputs/apk/debug/app-debug.apk`
Full beginner guide: see BUILD_APK.md.

## Where things are
- `public/manifest.webmanifest`, `public/icons/*`, `public/apple-touch-icon.png` - PWA manifest + icons
- `vite.config.js` - vite-plugin-pwa (service worker that caches the app for offline use)
- `src/pwa.jsx` - the "Install App" button
- `src/native.js` - Android back button, status bar colour, splash screen
- `capacitor.config.ts` - appId com.medicare.app, webDir dist
- `assets/` - source images for the Android icon and splash
