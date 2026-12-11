import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath, URL } from "node:url";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  server: {
    port: 5173,
    proxy: {
      "/api": "http://localhost:4000",
      "/images": {
        target: "http://127.0.0.1:8000",
        bypass: (req) => req.url?.startsWith("/images/cutouts/") ? req.url : undefined,
      },
    },
  },
});
