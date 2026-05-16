import { defineConfig } from "@apps-in-toss/web-framework/config";

export default defineConfig({
  appName: "money-meonji",
  appType: "general",
  brand: {
    displayName: "돈 먹는 먼지",
    primaryColor: "#5B64F5",
    icon: "",
  },
  web: {
    host: "localhost",
    port: 5174,
    commands: {
      dev: "react-router dev --host 0.0.0.0 --port 5174",
      build: "react-router build",
    },
  },
  webViewProps: {
    type: "partner",
    bounces: false,
    pullToRefreshEnabled: false,
    overScrollMode: "never",
  },
  navigationBar: {
    withBackButton: true,
    withHomeButton: true,
  },
  permissions: [],
  outdir: "build/client",
});
