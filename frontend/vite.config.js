import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    // Dev proxy so the browser talks to one origin; backend defaults to :5001 (avoids macOS AirPlay on :5000)
    proxy: { "/api": process.env.VITE_API_PROXY || "http://127.0.0.1:5001" },
  },
});
