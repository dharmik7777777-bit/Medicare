# MediCare: beginner guide (PWA + Android APK)

All tools are free. No accounts, no API keys.

## 0. Install once
1. **Node.js 20 or newer (LTS)** from https://nodejs.org. Check: `node -v`
2. **Android Studio** from https://developer.android.com/studio. Open it once and accept the default setup
   (it installs the Android SDK and a Java JDK for you).

## 1. Install the project and build it
Open a terminal in the `medicare` folder, then run these in order:

    npm install
    npm run build

`npm run build` must finish with no red errors and creates a `dist/` folder.

## 2. Try the installable web app (PWA)
    npm run preview

Open http://localhost:4173 in Chrome. The "Install App" button appears on the first screen
(and Home). On a phone you need the site on **HTTPS**: upload the `dist/` folder to a free host such as
Netlify, Cloudflare Pages or Vercel, then open that link in Chrome on the phone and tap "Install App".

Check it: Chrome DevTools (F12) > **Application** > **Manifest** (look for "Installability" with no errors)
and **Service workers** (status "activated"). Tick **Offline** in the Network tab and reload: the app still opens.
Lighthouse: the separate "PWA" score was removed in Lighthouse 12, so use the Application panel above for
the PWA checks. Lighthouse still gives Performance / Accessibility / Best Practices scores.

## 3. Build the Android APK
Run these in order (the first two are only needed the first time):

    npx cap add android
    npm run cap:assets
    npm run cap:sync
    npm run cap:open

- `npx cap add android` creates the `android/` folder.
- `npm run cap:assets` makes the MediCare launcher icon and splash screen from the `assets/` folder.
  (Skip it if it errors; the app still works with default icons.)
- `npm run cap:sync` builds the web app and copies it into the Android project.
- `npm run cap:open` opens the project in Android Studio.

In **Android Studio**:
1. Wait for the bar at the bottom to finish ("Gradle sync" / indexing). The first time can take 5-10 minutes.
   If it asks to install an SDK or "Trust project", accept.
2. Menu: **Build > Build Bundle(s) / APK(s) > Build APK(s)**.
3. When a pop-up says "APK(s) generated successfully", click **locate**.

The file is here:

    medicare/android/app/build/outputs/apk/debug/app-debug.apk

(Command-line alternative: `cd android`, then `./gradlew assembleDebug` on Mac/Linux or `gradlew.bat assembleDebug` on Windows.)

## 4. Put it on your phone
- **Cable:** phone Settings > About phone > tap "Build number" 7 times > Developer options > turn on USB debugging.
  Plug in, then in Android Studio press the green Run button, or run `adb install app-debug.apk`.
- **No cable:** send `app-debug.apk` to the phone (Drive, WhatsApp, USB), tap it, and allow
  "Install unknown apps" for that app when asked.

## 5. After you change the code
    npm run cap:sync

then Build > Build APK(s) again.

## If something goes wrong
- `npm install` fails: check `node -v` is 20+.
- Android Studio says "JDK"/"SDK not found": File > Settings > Languages & Frameworks > Android SDK, install the suggested platform.
- Android Studio offers "Update Gradle / AGP": safe to accept.
- Header overlaps the status bar on a very new phone: tell me the Android version and I will adjust the safe-area padding.
