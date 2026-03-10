import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.justone.app',
  appName: 'JustOne',
  webDir: 'dist',
  server: {
    androidScheme: 'http', // Important !
    cleartext: true        // Autorise le HTTP non sécurisé
  }
};

export default config;
