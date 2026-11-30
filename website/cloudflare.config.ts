import { defineConfig } from "@cloudflare/config";

export default defineConfig({
  accountId: "9a6b4c94ccfb63dcab4a4f30da380f95",
  worker: {
    name: "horologium-app",
    compatibilityDate: "2026-11-30",
    domains: ["horologium.app", "www.horologium.app"],
    assets: {
      htmlHandling: "auto-trailing-slash",
      notFoundHandling: "404-page",
    },
    observability: {
      enabled: true,
      traces: { enabled: true },
    },
  },
});
