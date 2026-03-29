import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "com.larpingcentral.app",
  appName: "Larping Central",
  webDir: "out",
  server: {
    androidScheme: "https",
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 2000,
      backgroundColor: "#07070a",
      showSpinner: false,
    },
    StatusBar: {
      style: "DARK",
      backgroundColor: "#07070a",
    },
  },
};

export default config;
