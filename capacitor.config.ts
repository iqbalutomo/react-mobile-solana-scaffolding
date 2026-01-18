import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.example.reactmobilesolana',
  appName: 'React Mobile Solana Scaffolding',
  webDir: 'dist',
  server: {
    url: 'http://172.30.1.221:5173',
    cleartext: true,
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 0,
    },
  },
};

export default config;
