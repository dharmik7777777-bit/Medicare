import type { CapacitorConfig } from '@capacitor/cli'

const config: CapacitorConfig = {
  appId: 'com.medicare.app',
  appName: 'MediCare',
  webDir: 'dist',
  android: {
    backgroundColor: '#f0f9ff',
  },
  plugins: {
    SplashScreen: {
      launchAutoHide: false, // we hide it from src/native.js once the app has drawn
      backgroundColor: '#0b57c9',
      androidScaleType: 'CENTER_CROP',
      showSpinner: false,
    },
    StatusBar: {
      style: 'DARK', // light icons on the blue bar
      backgroundColor: '#0b57c9',
      overlaysWebView: false,
    },
  },
}

export default config
