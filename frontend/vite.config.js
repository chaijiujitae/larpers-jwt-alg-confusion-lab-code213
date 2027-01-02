import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // AJOUT : les adresses /api sont envoyées à Express
  server: {
    proxy: {
      "/api": "http://localhost:3000",
    }
  }
})