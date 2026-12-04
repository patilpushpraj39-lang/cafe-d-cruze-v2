import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  cloudflare: false,

  tanstackStart: {
    server: {
      preset: "vercel",
    },

    spa: {
      enabled: true,
      prerender: {
        outputPath: "/index.html",
      },
    },
  },

  vite: {
    base: process.env.VERCEL === "1" ? "/" : "/cafe-d-cruze-v2/",
  },
});
