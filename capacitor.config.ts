import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.disha.notes',
  appName: 'Notes',
  webDir: 'dist',
  backgroundColor: '#000000',
  server: {
    androidScheme: 'https',
  },
  plugins: {
    SplashScreen: {
      backgroundColor: '#000000',
      launchAutoHide: true,
      launchShowDuration: 0,
      showSpinner: false,
    },
    // Native Google sign-in; the Firebase JS SDK in the web layer stays the source of truth
    FirebaseAuthentication: {
      skipNativeAuth: true,
      providers: ['google.com'],
    },
  },
};

export default config;
