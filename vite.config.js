import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  build: {
    // The lazy loaded 3D scene chunk is intentionally large
    chunkSizeWarningLimit: 1000,
  },
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      manifest: {
        name: "Portfolio Jurgen van Fraeijenhove",
        short_name: "Portfolio",
        description: "Portfolio from Jurgen van Fraeijenhove",
        lang: "nl",
        theme_color: "#000000",
        background_color: "#ffffff",
        display: "standalone",
        start_url: "/",
        icons: [
          {
            src: "/logo-192.png",
            sizes: "192x192",
            type: "image/png",
          },
          {
            src: "/logo-512.png",
            sizes: "512x512",
            type: "image/png",
          },
        ],
      },
      workbox: {
        // The 3D scene (three.js) is large and optional: do not precache it,
        // cache it at runtime the first time it is actually used instead.
        globIgnores: ["**/HeadScene-*.js"],
        runtimeCaching: [
          {
            urlPattern: ({ url }) =>
              /\/assets\/HeadScene-.*\.js$/.test(url.pathname) ||
              url.pathname === "/HeadModel.glb",
            handler: "CacheFirst",
            options: {
              cacheName: "head-scene",
              expiration: { maxEntries: 5 },
              cacheableResponse: { statuses: [0, 200] },
            },
          },
        ],
      },
    }),
  ],
});
